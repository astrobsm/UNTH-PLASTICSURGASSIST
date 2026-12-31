// WoundProgress Monitor API.
//
// First-class longitudinal wound tracking, layered over the app's existing
// wound suite without duplicating it: image analysis still happens client-side
// via aiWoundMeasurement + /api/ocr/wound-measure; this endpoint owns the
// wound IDENTITY (the `wounds` table) and its serial `wound_assessments`
// timeline, and computes the cross-wound monitor aggregate.
//
// Routes (single file, query-dispatched like api/call-duty-roster.js):
//   GET  /api/wounds?patientId=123            → wounds for a patient
//   GET  /api/wounds?action=monitor           → dashboard aggregate
//   GET  /api/wounds?action=timeline&woundId= → assessment timeline
//   POST /api/wounds                          → create a wound
//   POST /api/wounds?action=assess            → add an assessment
//   PATCH/DELETE /api/wounds?id=              → update / archive a wound
//   GET  /api/wounds?action=import-legacy      → preview importing old Wound Care records (admins)
//   POST /api/wounds?action=import-legacy      → import them (idempotent; originals untouched)
//
// Student tokens are rejected centrally in api/_lib/auth.js.
import { query, getPool } from './_lib/db.js';
import { cors, authenticateRequest } from './_lib/auth.js';

const CLINICAL_WRITE_ROLES = [
  'admin', 'super_admin', 'consultant', 'senior_registrar',
  'registrar', 'junior_registrar', 'house_officer',
  'intern', 'junior_resident', 'senior_resident',
];

const IMPORT_ROLES = ['admin', 'super_admin'];

// Below this fraction of area change between visits, a wound is "not moving".
const STAGNATION_THRESHOLD = 0.03;
const MS_PER_WEEK = 7 * 24 * 60 * 60 * 1000;

// Self-healing schema: create the tables on first use so the module works even
// before POST /api/init-db has been run. Mirrors init-db.js exactly. Guarded so
// it runs at most once per warm serverless instance.
let schemaReady = false;
async function ensureWoundTables() {
  if (schemaReady) return;
  await query(`
    CREATE TABLE IF NOT EXISTS wounds (
      id SERIAL PRIMARY KEY,
      patient_id INTEGER NOT NULL,
      hospital_number VARCHAR(100),
      label VARCHAR(160),
      wound_type VARCHAR(100),
      anatomical_location VARCHAR(160),
      body_side VARCHAR(20),
      etiology VARCHAR(160),
      stage VARCHAR(60),
      date_first_seen DATE,
      date_of_injury DATE,
      cause TEXT,
      status VARCHAR(30) NOT NULL DEFAULT 'active',
      baseline_area_cm2 DECIMAL(8,2),
      latest_area_cm2 DECIMAL(8,2),
      latest_assessment_at TIMESTAMPTZ,
      assessment_count INTEGER NOT NULL DEFAULT 0,
      healing_status VARCHAR(20) DEFAULT 'insufficient_data',
      healing_velocity_cm2_per_week DECIMAL(8,3),
      created_by INTEGER,
      created_at TIMESTAMPTZ DEFAULT NOW(),
      updated_at TIMESTAMPTZ DEFAULT NOW()
    );
    CREATE INDEX IF NOT EXISTS idx_wounds_patient ON wounds(patient_id);
    CREATE INDEX IF NOT EXISTS idx_wounds_status ON wounds(status);
    CREATE INDEX IF NOT EXISTS idx_wounds_updated ON wounds(updated_at);

    CREATE TABLE IF NOT EXISTS wound_assessments (
      id SERIAL PRIMARY KEY,
      wound_id INTEGER NOT NULL,
      patient_id INTEGER NOT NULL,
      assessed_by INTEGER,
      assessed_at TIMESTAMPTZ DEFAULT NOW(),
      length_cm DECIMAL(6,2), width_cm DECIMAL(6,2), depth_cm DECIMAL(6,2),
      area_cm2 DECIMAL(8,2), perimeter_cm DECIMAL(8,2),
      granulation_pct DECIMAL(5,2), slough_pct DECIMAL(5,2),
      necrotic_pct DECIMAL(5,2), epithelial_pct DECIMAL(5,2),
      exudate_amount VARCHAR(30), exudate_type VARCHAR(50),
      edges VARCHAR(120), periwound_skin VARCHAR(160),
      signs_of_infection JSONB DEFAULT '[]', pain_score INTEGER,
      healing_stage VARCHAR(60), push_score DECIMAL(5,2), bwat_score DECIMAL(5,2),
      clinical_description TEXT, ai_confidence DECIMAL(4,3) DEFAULT 0,
      ai_raw_response JSONB DEFAULT '{}', calibration_type VARCHAR(50) DEFAULT 'none',
      scale_reliable BOOLEAN DEFAULT FALSE, contour_cm JSONB DEFAULT '[]',
      image_url TEXT, overlay_url TEXT, approved_by INTEGER, approved_at TIMESTAMPTZ,
      notes TEXT, created_at TIMESTAMPTZ DEFAULT NOW(), updated_at TIMESTAMPTZ DEFAULT NOW(),
      -- Provenance. See add-wound-provenance-columns.sql for why each exists.
      ai_contour_cm JSONB, clinician_contour_cm JSONB, correction_reason TEXT,
      model_name VARCHAR(80), model_version VARCHAR(40), model_checksum VARCHAR(80),
      preprocessing_version VARCHAR(40),
      image_quality_score DECIMAL(4,3), image_quality_flags JSONB DEFAULT '[]',
      tissue_source VARCHAR(20) DEFAULT 'none',
      epithelialised_pct DECIMAL(5,2), residual_raw_pct DECIMAL(5,2),
      no_wound_detected BOOLEAN DEFAULT FALSE,
      bone_pct DECIMAL(5,2), foreign_body_pct DECIMAL(5,2)
    );
    CREATE INDEX IF NOT EXISTS idx_wound_assessments_wound ON wound_assessments(wound_id);
    CREATE INDEX IF NOT EXISTS idx_wound_assessments_patient ON wound_assessments(patient_id);
    CREATE INDEX IF NOT EXISTS idx_wound_assessments_date ON wound_assessments(assessed_at);
  `);

  // Existing deployments already have the table, so CREATE TABLE IF NOT EXISTS
  // above is a no-op for them and would leave the provenance columns missing.
  await query(`
    ALTER TABLE wound_assessments
      ADD COLUMN IF NOT EXISTS ai_contour_cm         JSONB,
      ADD COLUMN IF NOT EXISTS clinician_contour_cm  JSONB,
      ADD COLUMN IF NOT EXISTS correction_reason     TEXT,
      ADD COLUMN IF NOT EXISTS model_name            VARCHAR(80),
      ADD COLUMN IF NOT EXISTS model_version         VARCHAR(40),
      ADD COLUMN IF NOT EXISTS model_checksum        VARCHAR(80),
      ADD COLUMN IF NOT EXISTS preprocessing_version VARCHAR(40),
      ADD COLUMN IF NOT EXISTS image_quality_score   DECIMAL(4,3),
      ADD COLUMN IF NOT EXISTS image_quality_flags   JSONB DEFAULT '[]',
      ADD COLUMN IF NOT EXISTS tissue_source         VARCHAR(20) DEFAULT 'none',
      ADD COLUMN IF NOT EXISTS epithelialised_pct    DECIMAL(5,2),
      ADD COLUMN IF NOT EXISTS residual_raw_pct      DECIMAL(5,2),
      ADD COLUMN IF NOT EXISTS no_wound_detected     BOOLEAN DEFAULT FALSE;
  `);
  // Wound Monitor upgrade (approved 2026-12-02): additive, nullable columns
  // only — old assessments read exactly as before.
  await query(`
    ALTER TABLE wound_assessments
      ADD COLUMN IF NOT EXISTS tissue_types        JSONB,
      ADD COLUMN IF NOT EXISTS malodour            BOOLEAN,
      ADD COLUMN IF NOT EXISTS dressing_type       TEXT,
      ADD COLUMN IF NOT EXISTS dressing_frequency  VARCHAR(80),
      ADD COLUMN IF NOT EXISTS trace_px            JSONB,
      ADD COLUMN IF NOT EXISTS pixels_per_cm       DECIMAL(10,4),
      ADD COLUMN IF NOT EXISTS photos              JSONB,
      ADD COLUMN IF NOT EXISTS source_record_id    VARCHAR(120);
  `);
  // Exposed bone and foreign body, traced on the wound bed (approved by the
  // user 2026-12-16). Additive and nullable: older assessments read as
  // "not recorded", never as 0 %.
  await query(`
    ALTER TABLE wound_assessments
      ADD COLUMN IF NOT EXISTS bone_pct          DECIMAL(5,2),
      ADD COLUMN IF NOT EXISTS foreign_body_pct  DECIMAL(5,2);
  `);
  // Assessments saved between bbfb061 and these columns kept the figures in
  // the saved trace only. Copy them across; fills NULLs only, so it is safe
  // to run on every cold start and never overwrites an entered value.
  try {
    await query(`
      UPDATE wound_assessments
         SET bone_pct = COALESCE(bone_pct, NULLIF(trace_px->'composition'->>'bone', '')::numeric),
             foreign_body_pct = COALESCE(foreign_body_pct, NULLIF(trace_px->'composition'->>'foreign_body', '')::numeric)
       WHERE trace_px ? 'composition'
         AND ((bone_pct IS NULL AND trace_px->'composition' ? 'bone')
           OR (foreign_body_pct IS NULL AND trace_px->'composition' ? 'foreign_body'))
    `);
  } catch (e) { console.warn('wound bone/foreign body backfill skipped:', e.message); }
  await query(`ALTER TABLE wounds ADD COLUMN IF NOT EXISTS source_wound_id VARCHAR(120)`);
  for (const sql of [
    `CREATE UNIQUE INDEX IF NOT EXISTS uq_wounds_source ON wounds(source_wound_id) WHERE source_wound_id IS NOT NULL`,
    `CREATE UNIQUE INDEX IF NOT EXISTS uq_wound_assessments_source ON wound_assessments(source_record_id) WHERE source_record_id IS NOT NULL`,
  ]) { try { await query(sql); } catch (e) { console.warn('wound index skipped:', e.message); } }
  schemaReady = true;
}

export default async function handler(req, res) {
  if (cors(req, res)) return;

  const auth = authenticateRequest(req);
  if (!auth.authenticated) {
    return res.status(auth.status || 401).json({ error: auth.error });
  }

  try {
    await ensureWoundTables();
  } catch (e) {
    console.error('ensureWoundTables failed:', e.message);
    // Continue — the queries below will surface a clearer error if the table
    // genuinely does not exist.
  }

  const url = new URL(req.url, `http://${req.headers.host}`);
  const action = url.searchParams.get('action');

  try {
    switch (req.method) {
      case 'GET':
        if (action === 'monitor') return await getMonitor(res);
        if (action === 'import-legacy') {
          if (!IMPORT_ROLES.includes(auth.user.role)) return res.status(403).json({ error: 'Only administrators can import old wound records' });
          return res.status(200).json(await importLegacy({ dryRun: true, user: auth.user }));
        }
        if (action === 'timeline') return await getTimeline(url.searchParams, res);
        return await listWounds(url.searchParams, res);

      case 'POST':
        if (!CLINICAL_WRITE_ROLES.includes(auth.user.role)) {
          return res.status(403).json({ error: 'Insufficient permissions' });
        }
        if (action === 'assess') return await addAssessment(req.body, auth.user, res);
        if (action === 'import-legacy') {
          if (!IMPORT_ROLES.includes(auth.user.role)) return res.status(403).json({ error: 'Only administrators can import old wound records' });
          return res.status(200).json(await importLegacy({ dryRun: false, user: auth.user }));
        }
        return await createWound(req.body, auth.user, res);

      case 'PUT':
      case 'PATCH':
        if (!CLINICAL_WRITE_ROLES.includes(auth.user.role)) {
          return res.status(403).json({ error: 'Insufficient permissions' });
        }
        return await updateWound(url.searchParams, req.body, res);

      case 'DELETE':
        if (!['admin', 'super_admin', 'consultant'].includes(auth.user.role)) {
          return res.status(403).json({ error: 'Insufficient permissions' });
        }
        return await archiveWound(url.searchParams, res);

      default:
        return res.status(405).json({ error: 'Method not allowed' });
    }
  } catch (error) {
    console.error('wounds API error:', error);
    return res.status(500).json({ error: 'Internal server error', message: error.message });
  }
}

// ── Reads ────────────────────────────────────────────────────────────────

async function listWounds(searchParams, res) {
  const patientId = searchParams.get('patientId');
  if (!patientId) {
    return res.status(400).json({ error: 'patientId is required' });
  }
  const pid = parseInt(patientId, 10);
  if (Number.isNaN(pid)) return res.status(400).json({ error: 'Invalid patientId' });

  // Scars and keloids are excluded. They are stored as wounds so that they can
  // reuse the photography, calibration and tracing pipeline, but they are NOT
  // wounds clinically: a keloid does not epithelialize and does not close, so
  // area reduction, healing velocity and a projected closure date are
  // meaningless for it. They are followed in the scar & keloid monitor, which
  // asks the keloid questions instead — growing, active, responding, recurrent.
  const result = await query(
    `SELECT * FROM wounds w
     WHERE w.patient_id = $1
       AND NOT EXISTS (SELECT 1 FROM scar_cases s WHERE s.wound_id = w.id)
     ORDER BY status = 'active' DESC, updated_at DESC`,
    [pid]
  );
  return res.status(200).json({ wounds: result.rows });
}

async function getTimeline(searchParams, res) {
  const woundId = searchParams.get('woundId');
  if (!woundId) return res.status(400).json({ error: 'woundId is required' });
  const wid = parseInt(woundId, 10);
  if (Number.isNaN(wid)) return res.status(400).json({ error: 'Invalid woundId' });

  const result = await query(
    `SELECT a.*, u.full_name AS assessed_by_name
       FROM wound_assessments a LEFT JOIN users u ON u.id::text = a.assessed_by::text
      WHERE a.wound_id = $1 ORDER BY a.assessed_at DESC LIMIT 500`,
    [wid]
  );
  return res.status(200).json({ assessments: result.rows });
}

async function getMonitor(res) {
  // Aggregate over active wounds. The denormalised columns on `wounds`
  // (updated by recomputeWound) keep this a single scan, no N+1.
  const result = await query(
    `SELECT w.*, p.first_name, p.last_name, p.hospital_number AS patient_hospital_number
     FROM wounds w
     LEFT JOIN patients p ON p.id = w.patient_id
     WHERE (w.status = 'active' OR (w.status = 'healed' AND w.updated_at > NOW() - INTERVAL '90 days'))
       -- Keloids and scars belong in the scar monitor, not here: healing
       -- status is not a question a keloid answers.
       AND NOT EXISTS (SELECT 1 FROM scar_cases s WHERE s.wound_id = w.id)
     ORDER BY
       CASE
         WHEN w.status = 'healed' OR w.healing_status = 'healed' THEN 4
         WHEN w.healing_status = 'worsening' THEN 0
         WHEN w.healing_status = 'stagnant' THEN 1
         WHEN w.healing_status = 'improving' THEN 2
         ELSE 3
       END,
       w.updated_at DESC
     LIMIT 500`
  );
  const all = result.rows;
  const wounds = all.filter(w => w.status === 'active');

  const oneWeekAgo = new Date(Date.now() - MS_PER_WEEK).toISOString();
  const healedThisWeek = (await query(
    `SELECT COUNT(*)::int AS n FROM wounds WHERE status = 'healed' AND updated_at > $1`,
    [oneWeekAgo]
  )).rows[0].n;

  const velocities = wounds
    .map(w => (w.healing_velocity_cm2_per_week == null ? null : Number(w.healing_velocity_cm2_per_week)))
    .filter(v => v != null && Number.isFinite(v));

  return res.status(200).json({
    totalActive: wounds.length,
    improving: wounds.filter(w => w.healing_status === 'improving').length,
    stagnant: wounds.filter(w => w.healing_status === 'stagnant').length,
    worsening: wounds.filter(w => w.healing_status === 'worsening').length,
    healedThisWeek,
    avgVelocityCm2PerWeek: velocities.length
      ? velocities.reduce((s, v) => s + v, 0) / velocities.length
      : null,
    // Active wounds first by concern, then those healed in the last 90 days.
    wounds: all,
  });
}

// ── Writes ───────────────────────────────────────────────────────────────

async function createWound(body, user, res) {
  const patientId = parseInt(body?.patient_id, 10);
  if (Number.isNaN(patientId)) return res.status(400).json({ error: 'patient_id is required' });

  const patient = await query('SELECT id, hospital_number FROM patients WHERE id = $1', [patientId]);
  if (patient.rows.length === 0) return res.status(404).json({ error: 'Patient not found' });

  const result = await query(
    `INSERT INTO wounds
       (patient_id, hospital_number, label, wound_type, anatomical_location, body_side,
        etiology, stage, date_first_seen, date_of_injury, cause, status, created_by)
     VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,'active',$12)
     RETURNING *`,
    [
      patientId,
      body.hospital_number || patient.rows[0].hospital_number || null,
      body.label || null,
      body.wound_type || null,
      body.anatomical_location || null,
      body.body_side || null,
      body.etiology || null,
      body.stage || null,
      body.date_first_seen || null,
      body.date_of_injury || null,
      body.cause || null,
      user.id || null,
    ]
  );
  return res.status(201).json({ wound: result.rows[0] });
}

async function addAssessment(body, user, res) {
  const woundId = parseInt(body?.wound_id, 10);
  if (Number.isNaN(woundId)) return res.status(400).json({ error: 'wound_id is required' });

  const wound = await query('SELECT id, patient_id FROM wounds WHERE id = $1', [woundId]);
  if (wound.rows.length === 0) return res.status(404).json({ error: 'Wound not found' });
  const patientId = wound.rows[0].patient_id;

  // Idempotency. A device that saved this offline sends its capture id; when
  // the reply to an earlier send was lost, the retry gets the row already
  // saved instead of a duplicate. Stored in source_record_id under its own
  // prefix (the legacy import uses 'wcr:'), whose unique index also stops two
  // sends racing each other.
  const clientRef = captureRef(body?.client_ref);
  if (clientRef) {
    const prior = await savedCapture(clientRef, woundId);
    if (prior) return prior.conflict
      ? res.status(409).json({ error: 'This capture was saved against a different wound' })
      : res.status(200).json({ assessment: prior.row, replayed: true });
  }

  // Insert the assessment and recompute the wound's denormalised analytics in a
  // single transaction, so a reader never sees an assessment without its wound
  // summary updated (and a mid-way failure rolls both back).
  const client = await getPool().connect();
  try {
    await client.query('BEGIN');

    const inserted = await client.query(
      `INSERT INTO wound_assessments
         (wound_id, patient_id, assessed_by, assessed_at, length_cm, width_cm, depth_cm,
          area_cm2, perimeter_cm, granulation_pct, slough_pct, necrotic_pct, epithelial_pct,
          exudate_amount, exudate_type, edges, periwound_skin, signs_of_infection, pain_score,
          healing_stage, push_score, bwat_score, clinical_description, ai_confidence,
          ai_raw_response, calibration_type, scale_reliable, contour_cm, image_url, overlay_url,
          approved_by, approved_at, notes,
          ai_contour_cm, clinician_contour_cm, correction_reason,
          model_name, model_version, model_checksum, preprocessing_version,
          image_quality_score, image_quality_flags, tissue_source,
          epithelialised_pct, residual_raw_pct, no_wound_detected)
       VALUES ($1,$2,$3,COALESCE($4, NOW()),$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17,$18,
               $19,$20,$21,$22,$23,$24,$25,$26,$27,$28,$29,$30,$31,$32,$33,
               $34,$35,$36,$37,$38,$39,$40,$41,$42,$43,$44,$45,$46)
       RETURNING *`,
      [
        woundId, patientId, user.id || null, body.assessed_at || null,
        num(body.length_cm), num(body.width_cm), num(body.depth_cm), num(body.area_cm2),
        num(body.perimeter_cm), num(body.granulation_pct), num(body.slough_pct),
        num(body.necrotic_pct), num(body.epithelial_pct),
        body.exudate_amount || null, body.exudate_type || null, body.edges || null,
        body.periwound_skin || null, JSON.stringify(body.signs_of_infection || []),
        num(body.pain_score), body.healing_stage || null, num(body.push_score), num(body.bwat_score),
        body.clinical_description || null, num(body.ai_confidence) ?? 0,
        JSON.stringify(body.ai_raw_response || {}), body.calibration_type || 'none',
        body.scale_reliable === true, JSON.stringify(body.contour_cm || []),
        body.image_url || null, body.overlay_url || null,
        body.approved_by || user.id || null, body.approved_at || null, body.notes || null,

        // Provenance. The AI contour and the clinician's correction are kept
        // apart so an override never destroys what the automated pipeline
        // actually produced — that pairing is the audit trail, and it is also
        // the only training data this hospital can generate.
        JSON.stringify(body.ai_contour_cm || body.contour_cm || []),
        body.clinician_contour_cm ? JSON.stringify(body.clinician_contour_cm) : null,
        body.correction_reason || null,
        body.model_name || null, body.model_version || null,
        body.model_checksum || null, body.preprocessing_version || null,
        num(body.image_quality_score), JSON.stringify(body.image_quality_flags || []),
        // Defaults to 'none': percentages are not a measurement unless something
        // that has been validated produced them, or a clinician entered them.
        body.tissue_source || 'none',
        num(body.epithelialised_pct), num(body.residual_raw_pct),
        body.no_wound_detected === true,
      ]
    );

    // Wound Monitor fields (bedside chips, dressing, the saved trace and photo
    // calibration). Kept as a second statement so the long INSERT above —
    // shared with the scar and graft modules — is untouched.
    const extra = monitorExtras(body);
    let row = inserted.rows[0];
    if (clientRef) {
      row = (await client.query(
        'UPDATE wound_assessments SET source_record_id = $2 WHERE id = $1 RETURNING *', [row.id, clientRef],
      )).rows[0];
    }
    if (extra) {
      row = (await client.query(
        `UPDATE wound_assessments SET tissue_types = $2, malodour = $3, dressing_type = $4,
                dressing_frequency = $5, trace_px = $6, pixels_per_cm = $7, photos = $8,
                bone_pct = $9, foreign_body_pct = $10
          WHERE id = $1 RETURNING *`,
        [row.id, ...extra]
      )).rows[0];
    }

    await recomputeWound(client, woundId);
    await client.query('COMMIT');
    return res.status(201).json({ assessment: row });
  } catch (txErr) {
    await client.query('ROLLBACK').catch(() => {});
    // The same capture arrived twice at once: the other send won; return its row.
    if (clientRef && txErr?.code === '23505') {
      const prior = await savedCapture(clientRef, woundId);
      if (prior && !prior.conflict) return res.status(200).json({ assessment: prior.row, replayed: true });
    }
    throw txErr;
  } finally {
    client.release();
  }
}

/** 'capture:<id>' for a well-formed client capture id, else null. */
export function captureRef(v) {
  return typeof v === 'string' && /^[A-Za-z0-9_-]{8,100}$/.test(v) ? `capture:${v}` : null;
}

async function savedCapture(clientRef, woundId) {
  const r = await query('SELECT * FROM wound_assessments WHERE source_record_id = $1', [clientRef]);
  const row = r.rows[0];
  if (!row) return null;
  return { row, conflict: Number(row.wound_id) !== Number(woundId) };
}

/** The upgrade's extra assessment fields, or null when none were sent. */
export function monitorExtras(body) {
  const b = body || {};
  const has = ['tissue_types', 'malodour', 'dressing_type', 'dressing_frequency', 'trace_px', 'pixels_per_cm', 'photos',
    'bone_pct', 'foreign_body_pct']
    .some(k => b[k] !== undefined && b[k] !== null);
  const pct = (v) => { const n = num(v); return n == null ? null : Math.min(100, Math.max(0, n)); };
  if (!has) return null;
  const arr = (v) => (Array.isArray(v) ? v : null);
  return [
    arr(b.tissue_types) ? JSON.stringify(b.tissue_types.map(String).slice(0, 10)) : null,
    typeof b.malodour === 'boolean' ? b.malodour : null,
    b.dressing_type ? String(b.dressing_type).slice(0, 500) : null,
    b.dressing_frequency ? String(b.dressing_frequency).slice(0, 80) : null,
    b.trace_px && typeof b.trace_px === 'object' ? JSON.stringify(b.trace_px) : null,
    num(b.pixels_per_cm),
    arr(b.photos) ? JSON.stringify(b.photos.slice(0, 10)) : null,
    pct(b.bone_pct),
    pct(b.foreign_body_pct),
  ];
}

// ── Import old Wound Care records (admin) ───────────────────────────────
// The older Wound Care page saved standalone snapshots in wound_care_records.
// Records with the same patient, site and wound type become one monitored
// wound with a timeline. source_wound_id / source_record_id make a second run
// a no-op, and the originals are never modified. Sizes were free text, so
// length and width are taken only when written as "L x W"; no area is
// invented — those assessments sit on the timeline without counting towards
// the healing analytics.
export function legacyGroupKey(r) {
  const norm = (v) => String(v || '').trim().toLowerCase().replace(/\s+/g, ' ');
  return `wcr:${r.patient_id}:${norm(r.wound_location) || 'unspecified'}:${norm(r.wound_type) || 'unspecified'}`.slice(0, 120);
}
export function parseLegacySize(text) {
  const s = String(text || '').toLowerCase().replace(',', '.');
  const m = s.match(/(\d+(?:\.\d+)?)\s*(mm|cm)?\s*[x×*by]+\s*(\d+(?:\.\d+)?)\s*(mm|cm)?/);
  if (!m) return { length_cm: null, width_cm: null };
  const unit = m[2] || m[4] || 'cm';
  const k = unit === 'mm' ? 0.1 : 1;
  const a = parseFloat(m[1]) * k, b = parseFloat(m[3]) * k;
  return { length_cm: Math.round(Math.max(a, b) * 100) / 100, width_cm: Math.round(Math.min(a, b) * 100) / 100 };
}

async function importLegacy({ dryRun, user }) {
  let rows;
  try {
    rows = (await query(
      `SELECT r.* FROM wound_care_records r
        WHERE r.patient_id IS NOT NULL
          AND EXISTS (SELECT 1 FROM patients p WHERE p.id = r.patient_id)
        ORDER BY r.patient_id, COALESCE(r.recorded_at, r.created_at)`
    )).rows;
  } catch (e) {
    return { records: 0, wounds_to_create: 0, assessments_to_create: 0, already_imported: 0, note: 'No old Wound Care records table found.' };
  }
  const done = new Set((await query(
    `SELECT source_record_id FROM wound_assessments WHERE source_record_id LIKE 'wcr:%'`
  )).rows.map(r => r.source_record_id));
  const groups = new Map();
  for (const r of rows) {
    const key = legacyGroupKey(r);
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(r);
  }
  const existingWounds = new Map((await query(
    `SELECT id, source_wound_id FROM wounds WHERE source_wound_id LIKE 'wcr:%'`
  )).rows.map(w => [w.source_wound_id, w.id]));

  const pending = [...groups.entries()]
    .map(([key, list]) => [key, list.filter(r => !done.has(`wcr:${r.id}`))])
    .filter(([, list]) => list.length);
  const summary = {
    records: rows.length,
    already_imported: rows.length - pending.reduce((n, [, l]) => n + l.length, 0),
    wounds_to_create: pending.filter(([key]) => !existingWounds.has(key)).length,
    assessments_to_create: pending.reduce((n, [, l]) => n + l.length, 0),
  };
  if (dryRun) return { dryRun: true, ...summary };

  let woundsCreated = 0, assessmentsCreated = 0;
  for (const [key, list] of pending) {
    const client = await getPool().connect();
    try {
      await client.query('BEGIN');
      let woundId = existingWounds.get(key);
      if (!woundId) {
        const first = list[0];
        const w = await client.query(
          `INSERT INTO wounds (patient_id, label, wound_type, anatomical_location, stage, date_first_seen,
                               status, created_by, source_wound_id)
           SELECT $1, $2, $3, $4, $5, $6::date, 'active', $7, $8
           WHERE NOT EXISTS (SELECT 1 FROM wounds WHERE source_wound_id = $8)
           RETURNING id`,
          [first.patient_id,
            [first.wound_location, first.wound_type].filter(Boolean).join(' — ').slice(0, 160) || 'Imported wound',
            first.wound_type || null, first.wound_location || null, first.wound_stage || null,
            first.recorded_at || first.created_at || null, user.id || null, key]
        );
        woundId = w.rows[0]?.id ?? (await client.query(`SELECT id FROM wounds WHERE source_wound_id = $1`, [key])).rows[0]?.id;
        if (w.rows[0]) woundsCreated++;
        existingWounds.set(key, woundId);
      }
      for (const r of list) {
        const size = parseLegacySize(r.wound_size);
        const images = Array.isArray(r.images) ? r.images : [];
        const ref = images.map(i => (typeof i === 'string' ? i : i?.ref)).find(Boolean);
        const notes = [
          r.wound_size && `Size recorded as: ${r.wound_size}`,
          r.treatment_provided && `Treatment: ${r.treatment_provided}`,
          r.observations && `Observations: ${r.observations}`,
          r.next_dressing_date && `Next dressing: ${String(r.next_dressing_date).slice(0, 10)}`,
          'Imported from the old Wound Care record.',
        ].filter(Boolean).join('\n');
        const ins = await client.query(
          `INSERT INTO wound_assessments (wound_id, patient_id, assessed_by, assessed_at, length_cm, width_cm,
                                          healing_stage, dressing_type, image_url, notes, calibration_type,
                                          tissue_source, source_record_id)
           VALUES ($1,$2,$3,COALESCE($4, NOW()),$5,$6,$7,$8,$9,$10,'none','none',$11)
           ON CONFLICT DO NOTHING RETURNING id`,
          [woundId, r.patient_id, r.recorded_by || null, r.recorded_at || r.created_at || null,
            size.length_cm, size.width_cm, r.wound_stage || null, r.dressing_used || null,
            ref ? `/wound-images?ref=${encodeURIComponent(ref)}` : null, notes, `wcr:${r.id}`]
        );
        if (ins.rows[0]) assessmentsCreated++;
      }
      await recomputeWound(client, woundId);
      await client.query('COMMIT');
    } catch (e) {
      await client.query('ROLLBACK').catch(() => {});
      console.error('legacy wound import failed for', key, e.message);
    } finally {
      client.release();
    }
  }
  return { dryRun: false, ...summary, wounds_created: woundsCreated, assessments_created: assessmentsCreated };
}

async function updateWound(searchParams, body, res) {
  const id = parseInt(searchParams.get('id') || body?.id, 10);
  if (Number.isNaN(id)) return res.status(400).json({ error: 'id is required' });

  const allowed = ['label', 'wound_type', 'anatomical_location', 'body_side', 'etiology',
    'stage', 'date_first_seen', 'date_of_injury', 'cause', 'status'];
  const sets = [];
  const params = [];
  for (const key of allowed) {
    if (body[key] !== undefined) {
      params.push(body[key]);
      sets.push(`${key} = $${params.length}`);
    }
  }
  if (sets.length === 0) return res.status(400).json({ error: 'No fields to update' });
  params.push(id);
  const result = await query(
    `UPDATE wounds SET ${sets.join(', ')}, updated_at = NOW() WHERE id = $${params.length} RETURNING *`,
    params
  );
  if (result.rows.length === 0) return res.status(404).json({ error: 'Wound not found' });
  return res.status(200).json({ wound: result.rows[0] });
}

async function archiveWound(searchParams, res) {
  const id = parseInt(searchParams.get('id'), 10);
  if (Number.isNaN(id)) return res.status(400).json({ error: 'id is required' });
  // Soft archive, never a hard delete — the timeline is a clinical record.
  const result = await query(
    `UPDATE wounds SET status = 'archived', updated_at = NOW() WHERE id = $1 RETURNING id`,
    [id]
  );
  if (result.rows.length === 0) return res.status(404).json({ error: 'Wound not found' });
  return res.status(200).json({ message: 'Wound archived', id: result.rows[0].id });
}

// ── Analytics (mirrors src/services/woundMonitorService computeHealingAnalytics) ──

async function recomputeWound(client, woundId) {
  const rows = (await client.query(
    `SELECT assessed_at, area_cm2, scale_reliable
     FROM wound_assessments WHERE wound_id = $1 AND area_cm2 IS NOT NULL
     ORDER BY assessed_at ASC`,
    [woundId]
  )).rows;

  const series = rows
    .map(r => ({ t: new Date(r.assessed_at).getTime(), area: Number(r.area_cm2) }))
    .filter(p => Number.isFinite(p.t) && Number.isFinite(p.area));

  const count = series.length;
  let baseline = null, latest = null, latestAt = null, velocity = null, status = 'insufficient_data';

  if (count > 0) {
    baseline = series[0].area;
    latest = series[count - 1].area;
    latestAt = new Date(series[count - 1].t).toISOString();
  }

  if (count >= 2) {
    // Least-squares slope, area (cm²) vs time (weeks).
    const t0 = series[0].t;
    const xs = series.map(p => (p.t - t0) / MS_PER_WEEK);
    const ys = series.map(p => p.area);
    const n = xs.length;
    const mX = xs.reduce((s, v) => s + v, 0) / n;
    const mY = ys.reduce((s, v) => s + v, 0) / n;
    let numr = 0, den = 0;
    for (let i = 0; i < n; i++) { numr += (xs[i] - mX) * (ys[i] - mY); den += (xs[i] - mX) ** 2; }
    velocity = den === 0 ? 0 : numr / den;

    const pctReduction = baseline > 0 ? ((baseline - latest) / baseline) * 100 : 0;
    // Same rule as the screen (woundMonitorService.computeHealingAnalytics):
    // stalled when the last two or more visits each moved < 3 %.
    let streak = 0;
    for (let i = series.length - 1; i > 0; i--) {
      const prev = series[i - 1].area;
      const change = prev > 0 ? Math.abs(series[i].area - prev) / prev : (series[i].area === prev ? 0 : 1);
      if (change < STAGNATION_THRESHOLD) streak++; else break;
    }
    if (latest === 0) status = 'healed';
    else if (velocity > baseline * 0.01) status = 'worsening';
    else if (streak >= 2 || Math.abs(pctReduction) < STAGNATION_THRESHOLD * 100) status = 'stagnant';
    else if (velocity < 0) status = 'improving';
    else status = 'stagnant';
  } else if (count === 1 && latest === 0) {
    status = 'healed';
  }

  const woundStatus = status === 'healed' ? 'healed' : undefined;

  await client.query(
    `UPDATE wounds SET
       baseline_area_cm2 = $2,
       latest_area_cm2 = $3,
       latest_assessment_at = $4,
       assessment_count = $5,
       healing_status = $6,
       healing_velocity_cm2_per_week = $7,
       -- A healed wound whose latest photograph shows an open area again
       -- (a donor site that broke down) returns to the active list; its
       -- healed period stays in the assessment history.
       status = COALESCE($8, CASE WHEN status = 'healed' AND $3::numeric > 0 THEN 'active' ELSE status END),
       updated_at = NOW()
     WHERE id = $1`,
    // Two visits minutes apart give a slope of thousands of cm2 a week, which
    // overflowed DECIMAL(8,3) and failed the whole save (the outbox then
    // retried it forever). Store it within the column's range.
    [woundId, baseline, latest, latestAt, count, status,
      velocity == null ? null : Math.max(-99999, Math.min(99999, velocity)), woundStatus]
  );
}

function num(v) {
  if (v === undefined || v === null || v === '') return null;
  const n = Number(v);
  return Number.isFinite(n) ? n : null;
}
