// Trackers and the outcome audit (unit request 31 Dec 2026). READ-ONLY: this
// endpoint writes nothing and changes no schema. Every view reads records the
// app already keeps; the rules live in pure modules so they are tested alone.
//
//   GET /api/trackers?view=wounds[&patientId=]  active wounds + their measured areas
//                                                (rules: src/clinical/trackers/healingTracker.ts)
//   GET /api/trackers?view=followups             reviews, discharge follow-ups, clinic appointments,
//                                                visits and inpatients (rules: followUpTracker.ts)
//   GET /api/trackers?view=audit&from=YYYY-MM&to=YYYY-MM
//                                                monthly activity, wound outcomes, complications —
//                                                HOSPITAL NUMBERS ONLY (api/_lib/outcomeAudit.js);
//                                                consultants and administrators
//   GET /api/trackers?view=donor_audit&from=YYYY-MM&to=YYYY-MM
//                                                donor sites per month, % healed by day 21, % with a
//                                                breakdown, causes found — counts only (api/_lib/donorAudit.js);
//                                                consultants and administrators
//   GET /api/trackers?view=consumables[&patientId=&days=]
//                                                without patientId: patients with recent theatre /
//                                                shopping-list records; with it: the recorded
//                                                consumables and drugs (src/clinical/trackers/consumablesBill.ts)
//
// Student tokens are rejected centrally in api/_lib/auth.js.
import { query } from './_lib/db.js';
import { cors, authenticateRequest } from './_lib/auth.js';
import { buildOutcomeAudit } from './_lib/outcomeAudit.js';
import { buildDonorAudit } from './_lib/donorAudit.js';
import { reviewFindingPoints, donorReviewEvents, donorBaselineArea } from './skin-grafts.js';

export const AUDIT_ROLES = ['consultant', 'admin', 'super_admin'];

/** First query that succeeds (newer schema first, then a fallback); null when every one fails. */
async function firstOk(sqls, params, label, missing) {
  for (const sql of sqls) {
    try { return (await query(sql, params)).rows; } catch (e) { console.warn(`trackers ${label}:`, e.message); }
  }
  if (missing) missing.push(label);
  return [];
}

const isInt = (v) => /^\d+$/.test(String(v ?? ''));

export default async function handler(req, res) {
  if (cors(req, res)) return;
  const auth = authenticateRequest(req);
  if (!auth.authenticated) return res.status(auth.status || 401).json({ error: auth.error });
  if (req.method !== 'GET') return res.status(405).json({ error: 'Method not allowed' });

  const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
  const view = url.searchParams.get('view');
  try {
    if (view === 'wounds') return res.status(200).json(await woundsView(url.searchParams));
    if (view === 'followups') return res.status(200).json(await followUpsView());
    if (view === 'audit') {
      if (!AUDIT_ROLES.includes(auth.user?.role)) return res.status(403).json({ error: 'The outcome audit is for consultants and administrators' });
      const period = auditPeriod(url.searchParams);
      if (!period) return res.status(400).json({ error: 'from and to must be YYYY-MM, from before to, at most 24 months' });
      return res.status(200).json(await auditView(period));
    }
    if (view === 'donor_audit') {
      if (!AUDIT_ROLES.includes(auth.user?.role)) return res.status(403).json({ error: 'The donor site audit is for consultants and administrators' });
      const period = auditPeriod(url.searchParams);
      if (!period) return res.status(400).json({ error: 'from and to must be YYYY-MM, from before to, at most 24 months' });
      return res.status(200).json(await donorAuditView(period));
    }
    if (view === 'consumables') return res.status(200).json(await consumablesView(url.searchParams));
    return res.status(400).json({ error: 'view must be wounds, followups, audit or consumables' });
  } catch (error) {
    console.error('trackers API error:', error);
    return res.status(500).json({ error: 'Internal server error' });
  }
}

// ── Wound healing tracker ────────────────────────────────────────────────

async function woundsView(sp) {
  const patientId = sp.get('patientId');
  if (patientId != null && !isInt(patientId)) return { wounds: [], assessments: [] };
  const missing = [];
  // The whole unit: active wounds. One patient: everything not archived (the card shows healed ones too).
  const where = patientId ? `w.patient_id = $1 AND w.status <> 'archived'` : `w.status = 'active'`;
  const params = patientId ? [Number(patientId)] : [];
  const cols = `w.id, w.patient_id, w.label, w.wound_type, w.anatomical_location, w.body_side, w.status, w.created_at,
                p.first_name, p.last_name, p.hospital_number`;
  // Scars and keloids are tracked in the scar monitor (they never "heal"); graft
  // sites in Skin Graft Monitoring — both are left out, as on the Wound Monitor.
  const wounds = await firstOk([
    `SELECT ${cols} FROM wounds w LEFT JOIN patients p ON p.id = w.patient_id
      WHERE ${where}
        AND NOT EXISTS (SELECT 1 FROM scar_cases s WHERE s.wound_id = w.id)
        AND NOT EXISTS (SELECT 1 FROM graft_sites g WHERE g.wound_id = w.id)
      ORDER BY w.updated_at DESC LIMIT 500`,
    `SELECT ${cols} FROM wounds w LEFT JOIN patients p ON p.id = w.patient_id
      WHERE ${where}
        AND NOT EXISTS (SELECT 1 FROM scar_cases s WHERE s.wound_id = w.id)
      ORDER BY w.updated_at DESC LIMIT 500`,
    `SELECT ${cols} FROM wounds w LEFT JOIN patients p ON p.id = w.patient_id
      WHERE ${where} ORDER BY w.updated_at DESC LIMIT 500`,
  ], params, 'wounds', missing);
  if (!wounds.length) return { wounds: [], assessments: [], unavailable: missing };
  const ids = wounds.map(w => Number(w.id));
  const assessments = await firstOk([
    `SELECT a.id, a.wound_id, a.assessed_at, a.area_cm2, a.length_cm, a.width_cm,
            (COALESCE(a.image_url, '') <> ''
              OR (jsonb_typeof(to_jsonb(a)->'photos') = 'array' AND jsonb_array_length(to_jsonb(a)->'photos') > 0)) AS has_photo
       FROM wound_assessments a WHERE a.wound_id = ANY($1::int[])
      ORDER BY a.assessed_at ASC`,
  ], [ids], 'wound assessments', missing);
  return { wounds, assessments, unavailable: missing };
}

// ── Follow-up tracker ────────────────────────────────────────────────────

async function followUpsView() {
  const missing = [];
  const reviews = await firstOk([
    `SELECT e.id, e.patient_id, e.encounter_type AS kind, e.status, e.created_at AS at,
            e.data->>'procedureId' AS procedure_id,
            COALESCE(NULLIF(e.summary->>'title', ''), NULLIF(e.data->>'procedureLabel', ''), e.encounter_type) AS label,
            e.data->'answers'->'discharge'->>'fu_weeks' AS fu_weeks,
            e.data->'answers'->'outcome'->>'next_weeks' AS next_weeks,
            e.data->'answers'->'outcome'->>'next' AS next
       FROM clinical_encounters e
      WHERE e.encounter_type IN ('postop_review', 'procedure_follow_up', 'condition_review')
        AND e.status IN ('signed', 'pending_review')
        AND e.created_at > NOW() - INTERVAL '400 days'`,
  ], [], 'reviews', missing);
  const encounterVisits = await firstOk([
    `SELECT id, patient_id, created_at AS at FROM clinical_encounters
      WHERE status <> 'entered_in_error' AND created_at > NOW() - INTERVAL '500 days'`,
  ], [], 'encounters', missing);
  const woundVisits = await firstOk([
    `SELECT patient_id, assessed_at AS at FROM wound_assessments WHERE assessed_at > NOW() - INTERVAL '500 days'`,
  ], [], 'wound visits', missing);
  const discharges = await firstOk([
    `SELECT id, patient_id, discharge_date, follow_up_date, follow_up_clinic, status
       FROM discharge_summaries
      WHERE follow_up_date IS NOT NULL
        AND follow_up_date > NOW() - INTERVAL '120 days' AND follow_up_date < NOW() + INTERVAL '30 days'`,
  ], [], 'discharge summaries', missing);
  const appointments = await firstOk([
    `SELECT a.id, a.patient_number, a.patient_name, a.phone_number, a.appointment_date, a.status, a.doctor_assigned,
            to_jsonb(a)->>'checked_in_at' AS checked_in_at, to_jsonb(a)->>'completed_at' AS completed_at,
            to_jsonb(a)->>'category' AS category, p.id AS patient_id
       FROM clinic_appointments a LEFT JOIN patients p ON p.hospital_number = a.patient_number
      WHERE a.appointment_date >= CURRENT_DATE - 120 AND a.appointment_date <= CURRENT_DATE + 30`,
  ], [], 'clinic appointments', missing);
  const inpatients = await firstOk([
    `SELECT DISTINCT patient_id FROM admissions
      WHERE discharge_date IS NULL AND COALESCE(lower(status), 'active') NOT IN ('discharged', 'deceased', 'transferred', 'cancelled')`,
  ], [], 'admissions', missing);

  const ids = new Set();
  for (const r of [...reviews, ...discharges, ...appointments]) if (r.patient_id != null && isInt(r.patient_id)) ids.add(Number(r.patient_id));
  const patients = ids.size ? await firstOk([
    `SELECT id, first_name, last_name, hospital_number, phone FROM patients WHERE id = ANY($1::int[])`,
  ], [[...ids]], 'patients', missing) : [];

  return {
    reviews,
    discharges,
    appointments,
    visits: [...encounterVisits, ...woundVisits.map(v => ({ patient_id: v.patient_id, at: v.at }))],
    inpatients: inpatients.map(r => String(r.patient_id)),
    patients,
    unavailable: missing,
  };
}

// ── Outcome audit ────────────────────────────────────────────────────────

export function auditPeriod(sp) {
  const from = sp.get('from');
  const to = sp.get('to');
  const ok = (v) => typeof v === 'string' && /^\d{4}-(0[1-9]|1[0-2])$/.test(v);
  if (!ok(from) || !ok(to) || from > to) return null;
  const [fy, fm] = from.split('-').map(Number);
  const [ty, tm] = to.split('-').map(Number);
  if ((ty - fy) * 12 + (tm - fm) > 23) return null;
  const end = tm === 12 ? `${ty + 1}-01-01` : `${ty}-${String(tm + 1).padStart(2, '0')}-01`;
  return { from, to, start: `${from}-01`, end };
}

/** The months of a period, 'YYYY-MM', in order. */
export function monthsOf(period) {
  const out = [];
  let [y, m] = period.from.split('-').map(Number);
  const [ty, tm] = period.to.split('-').map(Number);
  while (y < ty || (y === ty && m <= tm)) {
    out.push(`${y}-${String(m).padStart(2, '0')}`);
    m += 1; if (m > 12) { m = 1; y += 1; }
  }
  return out;
}

async function donorAuditView(period) {
  const missing = [];
  // Counts only: no name, hospital number or photograph is selected.
  const siteRows = await firstOk([
    `SELECT s.id, s.defect_area_cm2, s.baseline_area_cm2, e.operation_date, e.patient_id
       FROM graft_sites s JOIN skin_graft_episodes e ON e.id = s.episode_id
      WHERE s.site_role = 'donor' AND e.operation_date >= $1 AND e.operation_date < $2`,
  ], [period.start, period.end], 'donor sites', missing);
  const ids = siteRows.map((r) => r.id);
  const pointRows = ids.length ? await firstOk([
    `SELECT g.site_id, g.postoperative_day AS day, g.areal_take_pct AS pct, g.open_area_cm2 AS open, a.scale_reliable
       FROM graft_site_analyses g JOIN wound_assessments a ON a.id = g.assessment_id
      WHERE g.site_id = ANY($1::int[]) AND g.postoperative_day IS NOT NULL`,
  ], [ids], 'donor photographs', missing) : [];
  const patientIds = [...new Set(siteRows.map((r) => String(r.patient_id)))];
  const reviewRows = patientIds.length ? await firstOk([
    `SELECT id, patient_id, data, signed_at, signed_by_name, created_at FROM clinical_encounters
      WHERE encounter_type = 'condition_review' AND status = 'signed'
        AND data->>'procedureId' = 'donor_site' AND patient_id = ANY($1::text[])`,
  ], [patientIds], 'donor site reviews', missing) : [];

  const num = (v) => (v == null || v === '' ? null : Number(v));
  const sites = [];
  const reviews = [];
  for (const s of siteRows) {
    const episode = { operation_date: s.operation_date };
    const series = pointRows.filter((p) => p.site_id === s.id)
      .map((p) => ({ day: Number(p.day), pct: num(p.pct), openAreaCm2: num(p.open), scaleReliable: p.scale_reliable !== false }));
    const mine = reviewRows.filter((r) => String(r.patient_id) === String(s.patient_id));
    sites.push({
      siteId: s.id,
      operationDate: s.operation_date ? new Date(s.operation_date).toISOString().slice(0, 10) : null,
      baselineAreaCm2: donorBaselineArea(s, series),
      points: [...series, ...reviewFindingPoints(mine, s, episode)],
    });
    for (const ev of donorReviewEvents(mine, s, episode)) reviews.push({ siteId: s.id, date: ev.date, histology: ev.histology, dif: ev.dif, patch: ev.patch });
  }
  return { ...buildDonorAudit({ sites, reviews, months: monthsOf(period) }), period, unavailable: missing };
}

async function auditView(period) {
  const missing = [];
  const P = [period.start, period.end];
  // Hospital numbers only: no query below selects a name, phone or address.
  const admissions = await firstOk([
    `SELECT a.id, a.patient_id, a.admission_date, a.discharge_date, a.status,
            COALESCE(p.hospital_number, to_jsonb(a)->>'hospital_number') AS hospital_number
       FROM admissions a LEFT JOIN patients p ON p.id::text = a.patient_id::text
      WHERE (a.admission_date >= $1::date - 31 AND a.admission_date < $2::date)
         OR (a.discharge_date >= $1::date - 31 AND a.discharge_date < $2::date)`,
  ], P, 'admissions', missing);
  const surgeries = await firstOk([
    `SELECT s.id, s.patient_id, s.scheduled_date AS date, s.procedure_name, to_jsonb(s)->>'is_emergency' AS is_emergency,
            p.hospital_number
       FROM surgeries s LEFT JOIN patients p ON p.id::text = s.patient_id::text
      WHERE s.scheduled_date >= $1::date AND s.scheduled_date < $2::date AND s.scheduled_date <= NOW()
        AND COALESCE(lower(s.status), '') NOT IN ('cancelled', 'rescheduled', 'postponed')`,
  ], P, 'theatre bookings', missing);
  const procedures = await firstOk([
    `SELECT pr.id, pr.patient_id, pr.procedure_date AS date, pr.procedure_name, pr.complications,
            (pr.surgery_id IS NOT NULL OR COALESCE(to_jsonb(pr)->>'booking_id', '') <> '') AS linked,
            COALESCE(NULLIF(pr.hospital_number, ''), p.hospital_number) AS hospital_number
       FROM procedures pr LEFT JOIN patients p ON p.id::text = pr.patient_id::text
      WHERE pr.procedure_date >= $1::date AND pr.procedure_date < $2::date
        AND COALESCE(lower(pr.status), '') NOT IN ('cancelled', 'rescheduled', 'postponed', 'scheduled')`,
  ], P, 'operation records', missing);
  const reviews = await firstOk([
    `SELECT e.id, e.patient_id, e.encounter_type AS kind, e.created_at AS at,
            e.data->'answers'->'wound'->>'infection' AS ssi,
            e.data->'answers'->'discharge'->>'disposition' AS disposition,
            e.data->'answers'->'interval'->'complications' AS complications,
            p.hospital_number
       FROM clinical_encounters e LEFT JOIN patients p ON p.id::text = e.patient_id
      WHERE e.status IN ('signed', 'pending_review') AND e.created_at >= $1::date AND e.created_at < $2::date`,
  ], P, 'reviews', missing);
  const discharges = await firstOk([
    `SELECT d.id, d.patient_id, d.discharge_date, d.discharge_type,
            COALESCE(NULLIF(d.hospital_number, ''), p.hospital_number) AS hospital_number
       FROM discharge_summaries d LEFT JOIN patients p ON p.id::text = d.patient_id
      WHERE d.discharge_date >= $1::date AND d.discharge_date < $2::date`,
  ], P, 'discharge summaries', missing);
  const wounds = await firstOk([
    `SELECT w.id, w.patient_id, w.status, w.created_at,
            CASE WHEN w.status = 'healed' THEN w.updated_at END AS healed_at,
            (SELECT MIN(a.assessed_at) FROM wound_assessments a WHERE a.wound_id = w.id) AS first_assessed_at,
            p.hospital_number
       FROM wounds w LEFT JOIN patients p ON p.id = w.patient_id
      WHERE w.status IN ('active', 'healed')
        AND NOT EXISTS (SELECT 1 FROM scar_cases s WHERE s.wound_id = w.id)`,
    `SELECT w.id, w.patient_id, w.status, w.created_at,
            CASE WHEN w.status = 'healed' THEN w.updated_at END AS healed_at,
            NULL AS first_assessed_at, p.hospital_number
       FROM wounds w LEFT JOIN patients p ON p.id = w.patient_id
      WHERE w.status IN ('active', 'healed')`,
  ], [], 'wounds', missing);
  const grafts = await firstOk([
    `SELECT g.site_id, a.assessed_at, g.areal_take_pct AS take_pct, a.patient_id, p.hospital_number
       FROM graft_site_analyses g
       JOIN wound_assessments a ON a.id = g.assessment_id
       LEFT JOIN patients p ON p.id = a.patient_id
      WHERE a.assessed_at >= $1::date AND a.assessed_at < $2::date
        AND (g.postoperative_day IS NULL OR g.postoperative_day >= 5)`,
  ], P, 'graft analyses', missing);

  const operations = [
    ...surgeries.map(s => ({ ...s, counted: true })),
    ...procedures.map(p => ({ ...p, counted: !p.linked })),
  ];
  return buildOutcomeAudit({ from: period.from, to: period.to, admissions, operations, reviews, discharges, wounds, grafts, unavailable: missing });
}

// ── Consumables cost ─────────────────────────────────────────────────────

async function consumablesView(sp) {
  const missing = [];
  const patientId = sp.get('patientId');
  const days = Math.min(365, Math.max(7, Number(sp.get('days')) || 60));
  if (!patientId) {
    const rows = await firstOk([
      `SELECT p.id AS patient_id, p.first_name, p.last_name, p.hospital_number, MAX(x.at) AS last_at
         FROM (
           SELECT s.patient_id::text AS pid, s.scheduled_date AS at FROM surgeries s
            WHERE s.scheduled_date > NOW() - make_interval(days => $1::int) AND s.scheduled_date < NOW() + INTERVAL '14 days'
           UNION ALL
           SELECT l.patient_id::text, l.created_at FROM shopping_lists l WHERE l.created_at > NOW() - make_interval(days => $1::int)
         ) x JOIN patients p ON p.id::text = x.pid
        GROUP BY p.id, p.first_name, p.last_name, p.hospital_number
        ORDER BY MAX(x.at) DESC LIMIT 200`,
    ], [days], 'recent theatre patients', missing);
    return { patients: rows, unavailable: missing };
  }
  if (!isInt(patientId)) return { items: [], operations: [], prices: {}, unavailable: [] };
  const pid = Number(patientId);
  const patient = (await firstOk([`SELECT id, first_name, last_name, hospital_number FROM patients WHERE id = $1`], [pid], 'patient', missing))[0] || null;
  const hn = patient?.hospital_number || '';
  const D = days;

  const lists = await firstOk([
    `SELECT id, category, items, created_at FROM shopping_lists
      WHERE (patient_id = $1::text OR ($2::text <> '' AND hospital_number = $2::text)) AND created_at > NOW() - make_interval(days => $3::int)
      ORDER BY created_at DESC`,
  ], [String(pid), hn, D], 'shopping lists', missing);
  const surgeries = await firstOk([
    `SELECT id, procedure_name, scheduled_date, status, required_equipment FROM surgeries
      WHERE patient_id::text = $1 AND scheduled_date > NOW() - make_interval(days => $2::int)
        AND COALESCE(lower(status), '') NOT IN ('cancelled')
      ORDER BY scheduled_date DESC`,
  ], [String(pid), D], 'theatre bookings', missing);
  const procedures = await firstOk([
    `SELECT id, procedure_name, procedure_date, implants_used,
            to_jsonb(pr)->'postoperative_note'->>'medications' AS postop_medications
       FROM procedures pr
      WHERE patient_id::text = $1 AND procedure_date > NOW() - make_interval(days => $2::int)
        AND COALESCE(lower(status), '') NOT IN ('cancelled')
      ORDER BY procedure_date DESC`,
  ], [String(pid), D], 'operation records', missing);
  const prescriptions = await firstOk([
    `SELECT id, medication_name, dosage, frequency, duration, route, created_at FROM prescriptions
      WHERE patient_id::text = $1 AND created_at > NOW() - make_interval(days => $2::int)
        AND COALESCE(lower(status), 'active') NOT IN ('cancelled', 'discontinued', 'entered_in_error')
      ORDER BY created_at DESC`,
  ], [String(pid), D], 'prescriptions', missing);

  const parse = (v) => {
    if (Array.isArray(v)) return v;
    if (typeof v === 'string' && v.trim().startsWith('[')) { try { return JSON.parse(v); } catch { return []; } }
    if (typeof v === 'string' && v.trim()) return v.split(/\r?\n|,|;/).map(s => s.trim()).filter(Boolean);
    return [];
  };
  const items = [];
  for (const l of lists) for (const it of parse(l.items)) {
    if (it && typeof it === 'object' && it.name) items.push({ name: String(it.name), quantity: it.quantity ?? 1, unit: it.defaultUnit || it.unit || null, kind: 'consumable', source: 'Shopping list', date: l.created_at });
  }
  for (const s of surgeries) for (const it of parse(s.required_equipment)) {
    const name = typeof it === 'string' ? it : it?.name || it?.item;
    if (name) items.push({ name: String(name), quantity: (typeof it === 'object' && it?.quantity) || 1, unit: null, kind: 'consumable', source: 'Theatre equipment', date: s.scheduled_date });
  }
  for (const p of procedures) {
    for (const it of parse(p.implants_used)) {
      const name = typeof it === 'string' ? it : it?.name || it?.item;
      if (name) items.push({ name: String(name), quantity: (typeof it === 'object' && it?.quantity) || 1, unit: null, kind: 'consumable', source: 'Implant', date: p.procedure_date });
    }
  }
  for (const rx of prescriptions) {
    items.push({ name: [rx.medication_name, rx.dosage].filter(Boolean).join(' '), quantity: 1, unit: null, kind: 'drug', source: 'Prescription', date: rx.created_at });
  }

  return {
    patient: patient ? { id: patient.id, name: [patient.first_name, patient.last_name].filter(Boolean).join(' '), hospital_number: patient.hospital_number } : null,
    items,
    // The medicines line of each post-operative note is free text: the client splits it and marks it "check".
    postopMedicineText: procedures.filter(p => p.postop_medications).map(p => ({ procedure: p.procedure_name, date: p.procedure_date, text: p.postop_medications })),
    operations: [
      ...surgeries.map(s => ({ kind: 'booking', name: s.procedure_name, date: s.scheduled_date, status: s.status })),
      ...procedures.map(p => ({ kind: 'operation note', name: p.procedure_name, date: p.procedure_date })),
    ],
    // No price list exists in UNTH (no formulary prices, no tariff table): every line starts "price missing".
    prices: {},
    priceSource: null,
    unavailable: missing,
  };
}
