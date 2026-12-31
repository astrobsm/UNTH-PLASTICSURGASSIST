// ============================================================================
// Photographic skin graft monitoring.
//
//   GET    /api/skin-grafts?patientId=…        episodes for a patient
//   GET    /api/skin-grafts/episode/:id        one episode, sites, series, alerts
//   GET    /api/skin-grafts/dashboard          every active episode, for the unit
//   POST   /api/skin-grafts                    create an episode
//   POST   /api/skin-grafts/site               add a recipient or donor site
//   POST   /api/skin-grafts/baseline           lock a site's baseline
//   POST   /api/skin-grafts/analyse            derive the numbers for one photograph
//   POST   /api/skin-grafts/plan               graft planning from a defect area
//   PUT    /api/skin-grafts/alert              acknowledge an alert
//   GET    /api/cron/donor-sites               Vercel Cron (CRON_SECRET): raise donor-site
//                                              alerts (overdue review, steroid stop date…)
//
// The photographs themselves are not handled here. A graft site IS a row in
// `wounds`, so capture, quality gating, calibration, segmentation, overlay
// rendering and clinician correction all go through the existing wound
// endpoints unchanged. This route reads those assessments and works out what
// they mean for a graft.
// ============================================================================

import { query } from './_lib/db.js';
import { cors, authenticateRequest } from './_lib/auth.js';
import {
  planGraft, closureFromBaseline, postoperativeDay, healingRate,
  classifyTrend, predictCompletion, assessComparability, deriveAlerts,
  donorSiteCycles, comparabilityChain,
  overdueFollowUp, donorReviewSchedule, donorTimelineMarkers, donorSiteAlerts,
} from './_lib/graftAnalysis.js';
import { cronAuthorised } from './_lib/clinicalEncounters.js';
import {
  recommendationsFor, GENERAL_HEALING_MEASURES,
} from './_lib/woundRecommendations.js';

const WRITE_ROLES = ['admin', 'consultant', 'senior_registrar', 'registrar', 'house_officer', 'nurse'];

export default async function handler(req, res) {
  if (cors(req, res)) return;

  // Vercel Cron: no user token, the CRON_SECRET bearer instead.
  {
    const u = new URL(req.url, `http://${req.headers.host}`);
    if (u.searchParams.get('sweep') === 'donor' || u.pathname.endsWith('/cron/donor-sites')) {
      if (!cronAuthorised(req)) return res.status(401).json({ error: 'Unauthorised' });
      try {
        return res.status(200).json(await donorSweep());
      } catch (e) {
        console.error('donor sweep error:', e);
        return res.status(500).json({ error: 'Internal server error' });
      }
    }
  }

  const auth = authenticateRequest(req);
  if (!auth.authenticated) {
    return res.status(auth.status || 401).json({ error: auth.error || 'Unauthorized' });
  }

  const url = new URL(req.url, `http://${req.headers.host}`);
  const parts = url.pathname.replace(/^\/api\/skin-grafts\/?/, '').split('/').filter(Boolean);
  const action = parts[0] || '';
  const method = req.method;

  try {
    await ensureSchema();

    if (method === 'GET') {
      if (action === 'dashboard') return await getDashboard(res);
      if (action === 'episode')   return await getEpisode(parts[1], res);
      return await listEpisodes(url.searchParams, res);
    }

    const mayWrite = WRITE_ROLES.includes(auth.user.role);
    if (!mayWrite) return res.status(403).json({ error: 'Not permitted to change graft records' });

    if (method === 'POST') {
      if (action === 'site')     return await addSite(req.body, auth.user, res);
      if (action === 'baseline') return await lockBaseline(req.body, auth.user, res);
      if (action === 'analyse')  return await analyseAssessment(req.body, auth.user, res);
      if (action === 'plan')     return await planFromDefect(req.body, res);
      if (!action)               return await createEpisode(req.body, auth.user, res);
    }

    if (method === 'PUT' && action === 'alert') {
      return await acknowledgeAlert(req.body, auth.user, res);
    }

    return res.status(404).json({ error: 'Unknown skin-graft route' });
  } catch (error) {
    console.error('skin-grafts error:', error);
    return res.status(500).json({ error: 'Internal server error', message: error.message });
  }
}

// ---------------------------------------------------------------------------

let schemaReady = false;
async function ensureSchema() {
  if (schemaReady) return;
  // Migration 016 is the source of truth; this only covers a deployment that
  // has the code before an operator has run it, so the first request does not
  // fail with "relation does not exist".
  try {
    await query(`
      CREATE TABLE IF NOT EXISTS skin_graft_episodes (
        id SERIAL PRIMARY KEY, patient_id INTEGER NOT NULL, surgery_id INTEGER,
        episode_label VARCHAR(160), graft_type VARCHAR(40), graft_thickness_mm DECIMAL(4,2),
        mesh_ratio VARCHAR(16), operation_date DATE, surgeon_id INTEGER,
        status VARCHAR(30) NOT NULL DEFAULT 'active', notes TEXT, created_by INTEGER,
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(), updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW())`);
  } catch (e) { console.warn('skin-grafts ensureSchema:', e.message); }
  schemaReady = true;
}

const num = (v) => (v === null || v === undefined || v === '' ? null : Number(v));
const round2 = (v) => (v == null ? null : Math.round(v * 100) / 100);

// ---------------------------------------------------------------------------
// Episodes
// ---------------------------------------------------------------------------

async function createEpisode(body, user, res) {
  const b = body || {};
  if (!b.patientId) return res.status(400).json({ error: 'patientId is required' });

  const r = await query(
    `INSERT INTO skin_graft_episodes
       (patient_id, surgery_id, episode_label, graft_type, graft_thickness_mm,
        mesh_ratio, operation_date, surgeon_id, notes, created_by)
     VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10) RETURNING *`,
    [b.patientId, b.surgeryId || null, b.episodeLabel || null, b.graftType || null,
     num(b.graftThicknessMm), b.meshRatio || '1:1', b.operationDate || null,
     b.surgeonId || user.id, b.notes || null, user.id],
  );
  return res.status(201).json({ episode: r.rows[0] });
}

async function listEpisodes(params, res) {
  const patientId = params.get('patientId');
  if (!patientId) return res.status(400).json({ error: 'patientId is required' });

  const r = await query(
    `SELECT e.*,
            (SELECT COUNT(*) FROM graft_sites s WHERE s.episode_id = e.id)::int AS site_count,
            (SELECT COUNT(*) FROM graft_alerts a
              WHERE a.episode_id = e.id AND a.acknowledged_at IS NULL)::int AS open_alerts
     FROM skin_graft_episodes e
     WHERE e.patient_id = $1 ORDER BY e.operation_date DESC NULLS LAST, e.id DESC`,
    [patientId],
  );
  return res.status(200).json({ episodes: r.rows });
}

/**
 * One episode in full: its sites, each site's photographic series, and what
 * that series means — rate, trend, prediction.
 */
async function getEpisode(id, res) {
  if (!id) return res.status(400).json({ error: 'episode id is required' });
  const out = await loadEpisode(id);
  if (!out) return res.status(404).json({ error: 'Episode not found' });
  return res.status(200).json(out);
}

/**
 * Builds the episode and raises any donor-site alert that is due (each once
 * per site). Shared by the episode read and the daily sweep.
 */
async function loadEpisode(id) {
  const episode = (await query('SELECT * FROM skin_graft_episodes WHERE id = $1', [id])).rows[0];
  if (!episode) return null;
  // For the printed outputs (case note, letters): the record's own name and number.
  try {
    const p = (await query('SELECT full_name, hospital_number, gender, date_of_birth FROM patients WHERE id = $1', [episode.patient_id])).rows[0];
    if (p) Object.assign(episode, { patient_name: p.full_name, hospital_number: p.hospital_number, patient_gender: p.gender, patient_dob: p.date_of_birth });
  } catch { /* outputs print with blanks for the name */ }

  const sites = (await query(
    `SELECT s.*, w.label AS wound_label, w.anatomical_location AS wound_location,
            w.latest_area_cm2, w.assessment_count
     FROM graft_sites s
     LEFT JOIN wounds w ON w.id = s.wound_id
     WHERE s.episode_id = $1 ORDER BY s.site_role, s.id`,
    [id],
  )).rows;

  // Signed donor site reviews: a clinician-recorded peel / blister, or
  // "closed, no dressing needed", joins that site's heal-peel-heal cycles.
  let donorReviews = [];
  if (sites.some((s) => s.site_role !== 'recipient')) {
    try {
      donorReviews = (await query(
        `SELECT id, data, signed_at, signed_by, signed_by_name, created_at FROM clinical_encounters
          WHERE patient_id = $1 AND encounter_type = 'condition_review' AND status = 'signed'
            AND data->>'procedureId' = 'donor_site'`,
        [String(episode.patient_id)],
      )).rows;
    } catch { donorReviews = []; }
  }

  // Swabs and biopsies requested from a donor site review (their results
  // must be read and acknowledged).
  let donorOrders = [];
  const donorSites = sites.filter((s) => s.site_role !== 'recipient');
  if (donorSites.length) {
    try {
      donorOrders = (await query(
        `SELECT id, test_name, ordered_at, completed_at FROM lab_orders
          WHERE patient_id = $1 AND clinical_notes ILIKE 'Donor site review%'
            AND (test_name ILIKE '%swab%' OR test_name ILIKE '%biopsy%')
          ORDER BY ordered_at`,
        [episode.patient_id],
      )).rows;
    } catch { donorOrders = []; }
  }
  // An order does not name the site: it belongs to the site of the latest
  // signed donor review, else the episode's first donor site.
  const latestLinked = donorReviewEvents(donorReviews, null, episode).filter((r) => r.siteId != null).pop();
  const orderSiteId = latestLinked && donorSites.some((s) => String(s.id) === String(latestLinked.siteId))
    ? String(latestLinked.siteId) : (donorSites[0] ? String(donorSites[0].id) : null);

  for (const site of sites) {
    site.series = await seriesFor(site, episode);
    const points = site.series
      .filter((p) => p.closurePct != null && p.day != null)
      .map((p) => ({ day: p.day, pct: p.closurePct, openAreaCm2: p.openAreaCm2 }));

    const kind = site.site_role === 'recipient' ? 'recipient' : 'donor';
    const donorBaseline = kind === 'donor' ? donorBaselineArea(site, site.series) : null;
    site.rate = healingRate(points, num(site.baseline_area_cm2));
    site.trend = classifyTrend(points, { kind, baselineAreaCm2: donorBaseline });
    // Heal-peel-heal: cycles, breakdowns and the closed intervals (donor only).
    const cyclePoints = site.series
      .filter((p) => p.day != null && (p.closurePct != null || p.openAreaCm2 != null))
      .map((p) => ({ day: p.day, pct: p.closurePct, openAreaCm2: p.openAreaCm2, scaleReliable: p.scaleReliable !== false }));
    site.donorCycles = kind === 'donor'
      ? donorSiteCycles([...cyclePoints, ...reviewFindingPoints(donorReviews, site, episode)], { baselineAreaCm2: donorBaseline })
      : null;
    if (kind === 'donor') {
      try {
        await donorExtras(site, episode, donorReviews, String(site.id) === orderSiteId ? donorOrders : []);
      } catch (e) {
        console.warn('donor site extras:', e.message);
      }
    }
    // Both kinds get a projection now. A donor site closes by epithelializing;
    // a recipient bed closes as the unhealed part of the graft takes or is
    // covered by advancing epithelium. Either way the clinician wants to know
    // when this wound will be finished with.
    site.prediction = predictCompletion(points, { kind, baselineAreaCm2: donorBaseline });

    const last = site.series[site.series.length - 1];
    site.overdue = last ? overdueFollowUp(last.capturedAt, new Date().toISOString()) : null;

    // What the measurements suggest doing. Advisory, and each item carries the
    // measurement behind it — see woundRecommendations.
    const daysSince = last
      ? Math.floor((Date.now() - new Date(last.capturedAt).getTime()) / 86400000)
      : null;
    site.recommendations = recommendationsFor({
      siteRole: site.site_role,
      postoperativeDay: last ? last.day : null,
      closurePct: last ? last.closurePct : null,
      composition: last ? last.composition : null,
      trend: site.trend,
      rate: site.rate,
      prediction: site.prediction,
      exceededBaseline: last ? !!last.exceededBaseline : false,
      daysSinceLastPhotograph: daysSince,
      imageQualityScore: last ? last.imageQualityScore : null,
      scaleReliable: last ? !!last.scaleReliable : true,
    });
  }

  const alerts = (await query(
    `SELECT * FROM graft_alerts WHERE episode_id = $1 ORDER BY created_at DESC LIMIT 100`, [id],
  )).rows;

  return { episode, sites, alerts, generalMeasures: GENERAL_HEALING_MEASURES };
}

/**
 * Donor site review schedule, curve markers and alerts (section 7). Alerts
 * are deduplicated by site: stored only when the site has no open alert of
 * the same code and has never had the same message (so a missed review makes
 * one reminder, and an acknowledged alert does not come back).
 */
async function donorExtras(site, episode, donorReviews, orders) {
  const events = donorReviewEvents(donorReviews, site, episode);
  const latestReview = events[events.length - 1] || null;
  const lastPhoto = site.series.length ? site.series[site.series.length - 1].capturedAt : null;
  const seen = [lastPhoto, latestReview && latestReview.date].filter(Boolean)
    .sort((a, b) => new Date(a) - new Date(b)).pop() || null;
  const now = new Date().toISOString();

  site.donorSchedule = episode.operation_date
    ? donorReviewSchedule({ operationDate: episode.operation_date, cycles: site.donorCycles, lastSeenAt: seen, now })
    : null;
  const orderRows = orders.map((o) => ({
    id: o.id,
    test: o.test_name,
    kind: /biopsy/i.test(o.test_name || '') ? 'biopsy' : 'swab',
    day: postoperativeDay(episode.operation_date, o.ordered_at),
    resultDay: o.completed_at ? postoperativeDay(episode.operation_date, o.completed_at) : null,
    completedAt: o.completed_at,
  }));
  // The latest signed review, for the case note and the dermatology letter.
  site.donorLatestReview = latestReview;
  site.donorMarkers = donorTimelineMarkers({ cycles: site.donorCycles, reviews: events, orders: orderRows });

  const found = donorSiteAlerts({
    cycles: site.donorCycles, schedule: site.donorSchedule, latestReview, reviews: events,
    results: orderRows.filter((o) => o.completedAt), now,
  });
  for (const al of found) {
    await query(
      `INSERT INTO graft_alerts (episode_id, site_id, severity, code, message)
       SELECT $1::int, $2::int, $3::varchar, $4::varchar, $5::text
       WHERE NOT EXISTS (
         SELECT 1 FROM graft_alerts
          WHERE site_id = $2::int AND code = $4::varchar
            AND (acknowledged_at IS NULL OR message = $5::text))`,
      [episode.id, site.id, al.severity, al.code, al.message],
    );
  }
}

/** Daily: every active episode with a donor site, so time-based alerts are raised unopened. */
async function donorSweep() {
  const ids = (await query(
    `SELECT DISTINCT e.id FROM skin_graft_episodes e
       JOIN graft_sites s ON s.episode_id = e.id AND s.site_role = 'donor'
      WHERE e.status = 'active' ORDER BY e.id LIMIT 500`,
  )).rows.map((r) => r.id);
  let done = 0;
  for (const id of ids) {
    try { await loadEpisode(id); done += 1; } catch (e) { console.warn('donor sweep episode', id, e.message); }
  }
  return { episodes: ids.length, swept: done };
}

/**
 * The photographic series for one site.
 *
 * Joins the graft-specific numbers onto the assessments that produced them, so
 * a caller gets the photograph, its quality, its calibration and what it meant
 * in one row.
 */
async function seriesFor(site, episode) {
  const rows = (await query(
    `SELECT a.id AS assessment_id, a.assessed_at, a.area_cm2, a.image_url, a.overlay_url,
            a.image_quality_score, a.scale_reliable, a.calibration_type, a.pixels_per_cm,
            a.ai_confidence, a.model_name, a.model_version,
            g.id AS analysis_id, g.postoperative_day, g.measured_area_cm2,
            g.areal_take_pct, g.open_area_cm2, g.viability_pct, g.epithelialized_pct,
            g.tissue_status, g.tissue_reason, g.comparable, g.comparability_reason,
            a.granulation_pct, a.slough_pct, a.necrotic_pct, a.epithelial_pct,
            a.tissue_source
     FROM wound_assessments a
     LEFT JOIN graft_site_analyses g ON g.assessment_id = a.id AND g.site_id = $2
     WHERE a.wound_id = $1
     ORDER BY a.assessed_at ASC`,
    [site.wound_id, site.id],
  )).rows;

  return rows.map((r) => ({
    assessmentId: r.assessment_id,
    analysisId: r.analysis_id,
    capturedAt: r.assessed_at,
    // Prefer the stored postoperative day; derive it where the analysis has
    // not been run, so a series is never blank merely for want of a join row.
    day: r.postoperative_day != null
      ? r.postoperative_day
      : postoperativeDay(episode.operation_date, r.assessed_at),
    openAreaCm2: num(r.open_area_cm2) ?? num(r.area_cm2),
    closurePct: num(r.areal_take_pct),
    imageUrl: r.image_url,
    overlayUrl: r.overlay_url,
    imageQualityScore: num(r.image_quality_score),
    scaleReliable: r.scale_reliable,
    calibrationType: r.calibration_type,
    // For showing two photographs side by side at the same scale.
    pixelsPerCm: num(r.pixels_per_cm),
    confidence: num(r.ai_confidence),
    modelName: r.model_name,
    modelVersion: r.model_version,
    tissueStatus: r.tissue_status || 'unavailable',
    tissueReason: r.tissue_reason,
    viabilityPct: num(r.viability_pct),
    epithelializedPct: num(r.epithelialized_pct),
    comparable: r.comparable,
    comparabilityReason: r.comparability_reason,
    // The traced surface composition, where the clinician drew one. Null
    // throughout when they did not, which the recommendation rules treat as
    // "not known" rather than "none present".
    composition: r.tissue_source === 'clinician' ? {
      granulation: num(r.granulation_pct),
      slough: num(r.slough_pct),
      necrotic: num(r.necrotic_pct),
      epithelial: num(r.epithelial_pct),
    } : null,
    tissueSource: r.tissue_source || 'none',
    // Breakdown past the original margin. Derived here rather than stored,
    // because it is a comparison against the site's locked baseline and that
    // baseline can be re-locked.
    exceededBaseline: num(site.baseline_area_cm2) > 0
      && num(r.open_area_cm2 ?? r.area_cm2) > num(site.baseline_area_cm2),
  }));
}

// ---------------------------------------------------------------------------
// Sites
// ---------------------------------------------------------------------------

async function addSite(body, user, res) {
  const b = body || {};
  if (!b.episodeId || !b.woundId || !b.siteRole) {
    return res.status(400).json({ error: 'episodeId, woundId and siteRole are required' });
  }
  if (!['recipient', 'donor'].includes(b.siteRole)) {
    return res.status(400).json({ error: "siteRole must be 'recipient' or 'donor'" });
  }

  const r = await query(
    `INSERT INTO graft_sites
       (episode_id, wound_id, site_role, site_label, anatomical_location, body_side, defect_area_cm2)
     VALUES ($1,$2,$3,$4,$5,$6,$7)
     ON CONFLICT (episode_id, wound_id) DO UPDATE
       SET site_label = EXCLUDED.site_label, updated_at = NOW()
     RETURNING *`,
    [b.episodeId, b.woundId, b.siteRole, b.siteLabel || null,
     b.anatomicalLocation || null, b.bodySide || null, num(b.defectAreaCm2)],
  );
  return res.status(201).json({ site: r.rows[0] });
}

/**
 * Fixes the denominator (§15).
 *
 * Once locked, the baseline is never recomputed. A later photograph cannot
 * redefine it — a graft that had lost half its area would otherwise measure
 * 100% take against its own shrunken self, and the failure would erase the
 * evidence of itself. Re-locking requires `force`, and is recorded.
 */
async function lockBaseline(body, user, res) {
  const b = body || {};
  if (!b.siteId || !b.assessmentId) {
    return res.status(400).json({ error: 'siteId and assessmentId are required' });
  }

  const site = (await query('SELECT * FROM graft_sites WHERE id = $1', [b.siteId])).rows[0];
  if (!site) return res.status(404).json({ error: 'Site not found' });

  if (site.baseline_locked && !b.force) {
    return res.status(409).json({
      error: 'This site already has a locked baseline',
      message: 'Graft take is measured against the baseline, so it cannot be silently replaced. '
             + 'Re-lock deliberately if the original baseline was wrong.',
      baselineAreaCm2: num(site.baseline_area_cm2),
      baselineAssessmentId: site.baseline_assessment_id,
    });
  }

  const a = (await query(
    'SELECT id, area_cm2, assessed_at, scale_reliable FROM wound_assessments WHERE id = $1 AND wound_id = $2',
    [b.assessmentId, site.wound_id],
  )).rows[0];
  if (!a) return res.status(400).json({ error: 'That assessment does not belong to this site' });
  if (!(Number(a.area_cm2) > 0)) {
    return res.status(400).json({ error: 'That assessment has no measured area to use as a baseline' });
  }
  // Every later take percentage is a ratio to this area, so it must come from
  // a photograph whose scale was actually established.
  if (a.scale_reliable === false) {
    return res.status(400).json({
      error: 'That photograph has no reliable scale',
      message: 'Lock the baseline on a photograph calibrated against the reference marker.',
    });
  }

  const r = await query(
    `UPDATE graft_sites
       SET baseline_area_cm2 = $2, baseline_assessment_id = $3,
           baseline_captured_at = $4, baseline_locked = TRUE, updated_at = NOW()
     WHERE id = $1 RETURNING *`,
    [b.siteId, a.area_cm2, a.id, a.assessed_at],
  );

  await audit(user, 'graft_baseline_locked', {
    siteId: b.siteId, assessmentId: a.id, areaCm2: Number(a.area_cm2), relocked: !!b.force,
  });

  return res.status(200).json({ site: r.rows[0] });
}

// ---------------------------------------------------------------------------
// The analysis of one photograph
// ---------------------------------------------------------------------------

/**
 * Turns a saved wound assessment into graft numbers.
 *
 * Called after the existing wound pipeline has measured and stored the
 * photograph. Everything here is derived from areas already measured; nothing
 * re-reads the image.
 */
async function analyseAssessment(body, user, res) {
  const b = body || {};
  if (!b.siteId || !b.assessmentId) {
    return res.status(400).json({ error: 'siteId and assessmentId are required' });
  }

  const site = (await query(
    `SELECT s.*, e.operation_date, e.id AS episode_id
     FROM graft_sites s JOIN skin_graft_episodes e ON e.id = s.episode_id
     WHERE s.id = $1`, [b.siteId],
  )).rows[0];
  if (!site) return res.status(404).json({ error: 'Site not found' });

  const a = (await query(
    `SELECT * FROM wound_assessments WHERE id = $1 AND wound_id = $2`,
    [b.assessmentId, site.wound_id],
  )).rows[0];
  if (!a) return res.status(400).json({ error: 'That assessment does not belong to this site' });

  // The previous photograph, for comparability and for the regression alert.
  const prev = (await query(
    `SELECT a.*, g.areal_take_pct, g.postoperative_day
     FROM wound_assessments a
     LEFT JOIN graft_site_analyses g ON g.assessment_id = a.id AND g.site_id = $3
     WHERE a.wound_id = $1 AND a.assessed_at < $2
     ORDER BY a.assessed_at DESC LIMIT 1`,
    [site.wound_id, a.assessed_at, site.id],
  )).rows[0] || null;

  const comparability = assessComparability(
    {
      scaleReliable: !!a.scale_reliable,
      imageQualityScore: num(a.image_quality_score),
      pixelsPerCm: num(b.pixelsPerCm),
    },
    prev ? {
      scaleReliable: !!prev.scale_reliable,
      imageQualityScore: num(prev.image_quality_score),
      pixelsPerCm: num(b.previousPixelsPerCm),
    } : null,
  );

  const day = postoperativeDay(site.operation_date, a.assessed_at);

  // A tracing, where the clinician drew one. Both outlines come from the same
  // photograph, so the proportion it gives needs no baseline at all — which
  // makes it the better of the two figures whenever it exists, and the only
  // one available for a site whose day-zero photograph was never taken.
  const traced = num(b.tracedTotalAreaCm2) > 0 && num(b.tracedRawAreaCm2) !== null
    ? {
      totalAreaCm2: num(b.tracedTotalAreaCm2),
      rawAreaCm2: num(b.tracedRawAreaCm2),
      healedPct: num(b.tracedHealedPct),
    }
    : null;

  // The open area: what the clinician traced as raw, or failing that what the
  // segmenter measured. The traced figure wins because it is adjudicated.
  const openArea = traced ? traced.rawAreaCm2 : Number(a.area_cm2);

  // Take against the locked baseline. Kept even when a tracing exists, so the
  // two methods can be compared and the automated one audited against the
  // clinician's. Without a baseline there is a measurement but no proportion.
  const closure = closureFromBaseline(num(site.baseline_area_cm2), openArea);

  // Which proportion the record should lead with.
  const closurePct = traced ? traced.healedPct : (closure.ok ? closure.closurePct : null);

  // A tracing is the clinician's own adjudication, so it is recorded as
  // 'clinician' — the same provenance the wound module uses for a corrected
  // outline, and never 'model', which stays reserved for a validated
  // classifier that does not yet exist.
  const tissueStatus = traced ? 'clinician' : (b.tissueStatus || 'unavailable');
  const tissueReason = traced
    ? `Traced by the clinician against the calibration marker: `
      + `${traced.totalAreaCm2} cm² total, ${traced.rawAreaCm2} cm² raw.`
    : (b.tissueReason
       || 'No validated tissue-classification model is registered on this deployment.');

  const saved = (await query(
    `INSERT INTO graft_site_analyses
       (site_id, assessment_id, postoperative_day, measured_area_cm2, areal_take_pct,
        open_area_cm2, viable_area_cm2, nonviable_area_cm2, viability_pct,
        epithelialized_pct, tissue_status, tissue_reason, comparable,
        comparability_reason, model_name, model_version, confidence)
     VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17)
     ON CONFLICT (site_id, assessment_id) DO UPDATE SET
       postoperative_day = EXCLUDED.postoperative_day,
       measured_area_cm2 = EXCLUDED.measured_area_cm2,
       areal_take_pct = EXCLUDED.areal_take_pct,
       open_area_cm2 = EXCLUDED.open_area_cm2,
       viable_area_cm2 = EXCLUDED.viable_area_cm2,
       nonviable_area_cm2 = EXCLUDED.nonviable_area_cm2,
       viability_pct = EXCLUDED.viability_pct,
       epithelialized_pct = EXCLUDED.epithelialized_pct,
       tissue_status = EXCLUDED.tissue_status,
       tissue_reason = EXCLUDED.tissue_reason,
       comparable = EXCLUDED.comparable,
       comparability_reason = EXCLUDED.comparability_reason
     RETURNING *`,
    [site.id, a.id, day,
     traced ? traced.totalAreaCm2 : Number(a.area_cm2),
     closurePct,
     openArea,
     // A recipient site's healed fraction is viable graft; a donor site's is
     // epithelialized skin. Only the column that means something is filled.
     traced && site.site_role === 'recipient'
       ? round2(traced.totalAreaCm2 - traced.rawAreaCm2) : null,
     traced && site.site_role === 'recipient' ? traced.rawAreaCm2 : null,
     traced && site.site_role === 'recipient' ? traced.healedPct : null,
     traced && site.site_role === 'donor' ? traced.healedPct : null,
     tissueStatus, tissueReason,
     comparability.comparable, comparability.reason,
     a.model_name, a.model_version, num(a.ai_confidence)],
  )).rows[0];

  // A photograph older than ones already measured (an old photo picked from
  // the record): the photographs after it now follow a different one, so
  // their comparison is redone. Trend and cycles are worked out afresh below
  // and on every read, so they need nothing stored.
  await recomputeLaterComparability(site, a);

  // The trend, over everything recorded so far including this photograph.
  const points = (await query(
    `SELECT postoperative_day AS day, areal_take_pct AS pct, open_area_cm2 AS open
     FROM graft_site_analyses
     WHERE site_id = $1 AND postoperative_day IS NOT NULL AND areal_take_pct IS NOT NULL
     ORDER BY postoperative_day`, [site.id],
  )).rows.map((r) => ({ day: Number(r.day), pct: Number(r.pct), openAreaCm2: num(r.open) }));

  const kind = site.site_role === 'recipient' ? 'recipient' : 'donor';
  const donorBaseline = kind === 'donor'
    ? donorBaselineArea(site, points.map((p) => ({ openAreaCm2: p.openAreaCm2 })))
    : null;
  const trend = classifyTrend(points, { kind, baselineAreaCm2: donorBaseline });
  const prediction = kind === 'donor' ? predictCompletion(points, { kind, baselineAreaCm2: donorBaseline }) : null;

  const alerts = deriveAlerts({
    siteRole: site.site_role,
    analysis: {
      closurePct,
      day,
      exceededBaseline: closure.ok ? closure.exceededBaseline : false,
      comparable: comparability.comparable,
      comparabilityReason: comparability.reason,
    },
    previousAnalysis: prev && prev.areal_take_pct != null
      ? { closurePct: Number(prev.areal_take_pct), day: prev.postoperative_day }
      : null,
    trend,
    prediction,
    quality: { blocking: num(a.image_quality_score) != null && num(a.image_quality_score) < 0.4 },
  });

  // An alert already open for this site is not raised again: re-analysing a
  // photograph (or the next visit showing the same problem) used to stack up
  // identical unacknowledged alerts.
  for (const al of alerts) {
    await query(
      `INSERT INTO graft_alerts (episode_id, site_id, analysis_id, severity, code, message)
       SELECT $1::int, $2::int, $3::int, $4::varchar, $5::varchar, $6::text
       WHERE NOT EXISTS (
         SELECT 1 FROM graft_alerts
          WHERE site_id = $2::int AND code = $5::varchar AND acknowledged_at IS NULL)`,
      [site.episode_id, site.id, saved.id, al.severity, al.code, al.message],
    );
  }

  return res.status(200).json({
    analysis: saved,
    traced,
    closurePct,
    closure,
    comparability,
    trend,
    prediction,
    alerts,
    day,
    baselineLocked: !!site.baseline_locked,
  });
}

// ---------------------------------------------------------------------------

async function planFromDefect(body, res) {
  const b = body || {};
  const plan = planGraft({
    defectAreaCm2: num(b.defectAreaCm2),
    coverageMarginPct: b.coverageMarginPct === undefined ? 5 : num(b.coverageMarginPct),
    meshRatio: b.meshRatio || '1:1',
  });
  if (!plan.ok) return res.status(400).json({ error: plan.reason });

  // Persisted against the site when one is named, so the plan the surgeon saw
  // is the plan the record shows.
  if (b.siteId) {
    await query(
      `UPDATE graft_sites
         SET defect_area_cm2 = $2, planned_coverage_cm2 = $3, planned_harvest_cm2 = $4, updated_at = NOW()
       WHERE id = $1`,
      [b.siteId, plan.defectAreaCm2, plan.plannedCoverageCm2, plan.plannedHarvestCm2],
    );
  }
  return res.status(200).json({ plan });
}

async function getDashboard(res) {
  const rows = (await query(
    `SELECT e.id, e.patient_id, e.episode_label, e.operation_date, e.status,
            e.graft_type, e.mesh_ratio,
            p.full_name AS patient_name, p.hospital_number,
            (SELECT COUNT(*) FROM graft_alerts a
              WHERE a.episode_id = e.id AND a.acknowledged_at IS NULL)::int AS open_alerts,
            (SELECT COUNT(*) FROM graft_sites s WHERE s.episode_id = e.id)::int AS site_count
     FROM skin_graft_episodes e
     LEFT JOIN patients p ON p.id = e.patient_id
     WHERE e.status = 'active'
     ORDER BY open_alerts DESC, e.operation_date DESC NULLS LAST
     LIMIT 200`,
  )).rows;
  return res.status(200).json({ episodes: rows });
}

async function acknowledgeAlert(body, user, res) {
  if (!body || !body.alertId) return res.status(400).json({ error: 'alertId is required' });
  const r = await query(
    `UPDATE graft_alerts SET acknowledged_by = $2, acknowledged_at = NOW()
     WHERE id = $1 AND acknowledged_at IS NULL RETURNING *`,
    [body.alertId, user.id],
  );
  if (!r.rows[0]) return res.status(404).json({ error: 'Alert not found or already acknowledged' });
  return res.status(200).json({ alert: r.rows[0] });
}

async function audit(user, action, details) {
  try {
    // Columns as audit_logs actually declares them: resource_type and
    // resource_id are NOT NULL, details is TEXT, and the column is `timestamp`
    // rather than created_at.
    await query(
      `INSERT INTO audit_logs
         (user_id, user_name, user_role, action, resource_type, resource_id, details)
       VALUES ($1,$2,$3,$4,'skin_graft',$5,$6)`,
      [String(user.id), user.name || user.fullName || null, user.role || null,
       action, String(details.siteId ?? details.episodeId ?? ''), JSON.stringify(details)],
    );
  } catch (e) {
    // An unrecorded audit line must not fail the clinical action it describes.
    console.warn('skin-graft audit:', e.message);
  }
}

// ---------------------------------------------------------------------------
// Donor-site helpers
// ---------------------------------------------------------------------------

/**
 * The area a donor site's breakdown is measured against: the recorded harvest
 * area when there is one, else the first measured open area (owner's choice,
 * 31 Dec 2026). The locked photographic baseline stands in for "first
 * measured" when it exists, because it was taken from the earliest photograph.
 */
/**
 * Points for donorSiteCycles from signed donor site reviews linked to this
 * site (answers.ds_time.graft_site_id): a peel or blister recorded by a
 * clinician is a breakdown at any size; "closed" with "no dressing needed"
 * is a durability confirmation. Dated by the examination date, else the
 * signing date.
 */
export function reviewFindingPoints(reviews, site, episode) {
  const out = [];
  for (const r of reviews || []) {
    const a = (r && r.data && r.data.answers) || {};
    const t = a.ds_time || {};
    const e = a.ds_exam || {};
    if (t.graft_site_id == null || String(t.graft_site_id) !== String(site.id)) continue;
    const when = typeof e.exam_date === 'string' && /^\d{4}-\d{2}-\d{2}/.test(e.exam_date) ? e.exam_date : (r.signed_at || r.created_at);
    const day = postoperativeDay(episode.operation_date, when);
    if (day == null) continue;
    const breakdown = e.peel_today === 'Yes';
    const closed = !breakdown && e.closed === 'Yes \u2014 closed today';
    if (!breakdown && !closed) continue;
    out.push({
      day,
      ...(breakdown ? { clinicianBreakdown: true } : {}),
      ...(closed ? { clinicianClosed: true, noDressing: e.dressing_needed === 'No \u2014 no dressing needed' } : {}),
      reviewId: r.id,
    });
  }
  return out;
}

/**
 * Signed donor site reviews as timeline events, oldest first. With a site,
 * only the reviews linked to it; without one, every review with its siteId.
 * Accepted treatment lines are the plan lines the clinician ticked.
 */
export function donorReviewEvents(reviews, site, episode) {
  const out = [];
  for (const r of reviews || []) {
    const d = (r && r.data) || {};
    const a = d.answers || {};
    const t = a.ds_time || {};
    const e = a.ds_exam || {};
    const w = a.ds_work || {};
    const siteId = t.graft_site_id == null ? null : String(t.graft_site_id);
    if (site && siteId !== String(site.id)) continue;
    const when = typeof e.exam_date === 'string' && /^\d{4}-\d{2}-\d{2}/.test(e.exam_date) ? e.exam_date : (r.signed_at || r.created_at);
    const date = when ? new Date(when).toISOString().slice(0, 10) : null;
    const red = Array.isArray((a.ds_red || {}).emergency) ? a.ds_red.emergency.filter((x) => !/^None/.test(x)) : [];
    out.push({
      reviewId: r.id,
      siteId,
      date,
      day: episode ? postoperativeDay(episode.operation_date, when) : null,
      redFlags: red,
      treatments: (Array.isArray(d.plan) ? d.plan : []).filter((l) => l && l.include && l.kind === 'treatment').map((l) => l.text),
      steroidStop: typeof w.steroid_stop === 'string' ? w.steroid_stop : '',
      biopsyTaken: typeof w.biopsy === 'string' && /^(Taken|Result)/.test(w.biopsy),
      // Results recorded on the review (for the letter and the unit audit).
      histology: typeof w.histology === 'string' ? w.histology : '',
      dif: typeof w.dif === 'string' ? w.dif : '',
      patch: typeof w.patch === 'string' ? w.patch : '',
      recordedBy: r.signed_by_name || null,
    });
  }
  return out.sort((x, y) => String(x.date).localeCompare(String(y.date)));
}

export function donorBaselineArea(site, series) {
  const harvest = num(site && site.defect_area_cm2);
  if (harvest != null && harvest > 0) return harvest;
  const locked = num(site && site.baseline_area_cm2);
  if (locked != null && locked > 0) return locked;
  const first = (series || []).find((p) => num(p && p.openAreaCm2) != null && num(p.openAreaCm2) > 0);
  return first ? num(first.openAreaCm2) : null;
}

/** Redo the comparison of every photograph of this site taken after `a`. */
async function recomputeLaterComparability(site, a) {
  const rows = (await query(
    `SELECT id, assessed_at, scale_reliable, image_quality_score
     FROM wound_assessments WHERE wound_id = $1`, [site.wound_id],
  )).rows;
  const after = new Date(a.assessed_at).getTime();
  const later = rows.filter((r) => new Date(r.assessed_at).getTime() > after);
  if (!later.length) return;
  const chain = comparabilityChain(rows.map((r) => ({
    id: r.id, assessedAt: r.assessed_at, scaleReliable: r.scale_reliable,
    imageQualityScore: num(r.image_quality_score),
  })));
  const laterIds = new Set(later.map((r) => r.id));
  for (const c of chain) {
    if (!laterIds.has(c.id)) continue;
    await query(
      `UPDATE graft_site_analyses SET comparable = $1, comparability_reason = $2
       WHERE site_id = $3 AND assessment_id = $4`,
      [c.comparable, c.reason, site.id, c.id],
    );
  }
}
