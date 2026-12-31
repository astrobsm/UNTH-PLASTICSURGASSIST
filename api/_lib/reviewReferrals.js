// ============================================================================
// Condition review → consult letters, MDT membership and weekly unit reviews
// (owner, 30 Dec 2026).
//
// While a condition review is written, its care plan drafts (in the encounter
// data): `referrals` — one consult letter per unit, the dietitian always — and
// `mealPlanDraft` — the 7-day meal plan. Nothing is sent while writing.
//
// When the review is SIGNED (a signer submits, or approves it from the queue)
// onReviewSigned() runs once and is idempotent per (encounter, unit):
//   1. each ticked consult → a delivered_consults row (source 'condition_review',
//      status 'delivered' = "letter written"); a second run updates the letter
//      instead of adding a row;
//   2. the unit joins the patient's MDT (mdt_patient_teams.specialties): an
//      append-and-merge by unit name that never removes a unit and never touches
//      patients.patient_type;
//   3. a weekly review of that unit starts on the patient's timeline
//      (mdt_unit_reviews; the weekly slots are derived on read, no cron);
//   4. the meal plan is saved to nutrition_meal_plans as pending_review for the
//      dietitians / consultants to approve, and every active dietitian gets a push.
//
// The app never sends a letter by itself: the doctor prints it or taps "Send on
// WhatsApp" (a wa.me link). Push notifications go only to staff accounts.
// ============================================================================

import crypto from 'crypto';
import { query as dbQuery } from './db.js';

export const REVIEW_REFERRALS_SOURCE = 'condition_review';
export const DIETETICS_UNIT = 'Dietetics and Nutrition';

// The exact statements in scripts/sql/2026-12-30_review_consults_mdt.sql — additive only.
export const REVIEW_REFERRALS_SQL = [
  `ALTER TABLE delivered_consults ADD COLUMN IF NOT EXISTS patient_id TEXT`,
  `ALTER TABLE delivered_consults ADD COLUMN IF NOT EXISTS encounter_id INTEGER`,
  `ALTER TABLE delivered_consults ADD COLUMN IF NOT EXISTS specialty TEXT`,
  `ALTER TABLE delivered_consults ADD COLUMN IF NOT EXISTS urgency TEXT`,
  `ALTER TABLE delivered_consults ADD COLUMN IF NOT EXISTS letter_text TEXT`,
  `ALTER TABLE delivered_consults ADD COLUMN IF NOT EXISTS source TEXT`,
  `CREATE INDEX IF NOT EXISTS idx_delivered_consults_encounter ON delivered_consults (encounter_id, specialty)`,
  `CREATE INDEX IF NOT EXISTS idx_delivered_consults_patient ON delivered_consults (patient_id)`,
  `CREATE TABLE IF NOT EXISTS mdt_unit_reviews (
    id SERIAL PRIMARY KEY,
    patient_id TEXT NOT NULL,
    unit TEXT NOT NULL,
    delivered_consult_id INTEGER,
    encounter_id INTEGER,
    start_date DATE NOT NULL DEFAULT CURRENT_DATE,
    status TEXT NOT NULL DEFAULT 'active',
    closed_at TIMESTAMPTZ,
    closed_reason TEXT,
    weeks JSONB NOT NULL DEFAULT '[]',
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
  )`,
  `CREATE UNIQUE INDEX IF NOT EXISTS uq_mdt_unit_reviews_active ON mdt_unit_reviews (patient_id, unit) WHERE status = 'active'`,
  `CREATE INDEX IF NOT EXISTS idx_mdt_unit_reviews_patient ON mdt_unit_reviews (patient_id)`,
];

// The delivered_consults table is normally created by the Consults module on its
// first request; created here too (same definition, IF NOT EXISTS) so signing a
// review before anyone has opened that module still works.
const DELIVERED_TABLE = `CREATE TABLE IF NOT EXISTS delivered_consults (
  id SERIAL PRIMARY KEY, consult_ref VARCHAR(40) UNIQUE NOT NULL,
  patient_name VARCHAR(255) NOT NULL, hospital_number VARCHAR(60),
  receiving_unit VARCHAR(180) NOT NULL, receiving_consultant VARCHAR(180),
  receiver_name VARCHAR(180) NOT NULL, receiver_phone VARCHAR(40) NOT NULL,
  receiver_role VARCHAR(80),
  written_by_user_id INTEGER, written_by_name VARCHAR(180),
  handwritten_image_url TEXT, ocr_raw_text TEXT, ocr_structured JSONB,
  consult_summary TEXT, delivered_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
  status VARCHAR(30) DEFAULT 'delivered',
  acknowledged_at TIMESTAMPTZ, response_received_at TIMESTAMPTZ, response_text TEXT,
  created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
)`;

let ensured = false;
/** Run the additive statements once per instance (each best-effort, like the other modules). */
export async function ensureReviewReferralTables(query = dbQuery) {
  if (ensured && query === dbQuery) return;
  for (const s of [DELIVERED_TABLE, ...REVIEW_REFERRALS_SQL]) {
    try { await query(s); } catch (e) { console.warn('review referrals: statement skipped:', e?.message || e); }
  }
  if (query === dbQuery) ensured = true;
}

// ── helpers ────────────────────────────────────────────────────────────────

const squash = (s) => String(s || '').toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]/g, '');
const nameOf = (u) => u?.full_name || u?.name || u?.username || null;
const URGENCIES = ['emergency', 'urgent', 'routine'];

/** Today in Nigeria (WAT, UTC+1) as YYYY-MM-DD. */
export function todayWat(now = new Date()) {
  return new Date(now.getTime() + 60 * 60 * 1000).toISOString().slice(0, 10);
}

function consultRef() {
  return `DC-${new Date().getFullYear()}-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
}

const unitKey = (s) => squash(typeof s === 'string' ? s : (s?.specialty_name || s?.unit_name || s?.name || ''));

/**
 * The MDT's co-managing units after a client push: everything the client sent,
 * plus any unit the server added from a signed review that the client's copy
 * does not have yet (an offline device pushing its whole list must not wipe a
 * unit added on signing). Keyed by unit name, so spelling twins collapse.
 */
export function mergeSpecialties(server, client) {
  const out = Array.isArray(client) ? [...client] : [];
  const have = new Set(out.map(unitKey).filter(Boolean));
  for (const s of Array.isArray(server) ? server : []) {
    if (!s || typeof s !== 'object' || s.added_from !== REVIEW_REFERRALS_SOURCE) continue;
    const k = unitKey(s);
    if (k && !have.has(k)) { out.push(s); have.add(k); }
  }
  return out;
}

/** Append one unit to a specialties list unless it is already there (by name). */
export function appendSpecialty(list, entry) {
  const cur = Array.isArray(list) ? list : [];
  return cur.some(s => unitKey(s) === unitKey(entry)) ? { list: cur, added: false } : { list: [...cur, entry], added: true };
}

const addDays = (iso, d) => {
  const t = new Date(`${iso}T00:00:00Z`);
  t.setUTCDate(t.getUTCDate() + d);
  return t.toISOString().slice(0, 10);
};
const isoDate = (v) => (v instanceof Date ? v.toISOString().slice(0, 10) : String(v || '').slice(0, 10));

/**
 * The weekly slots of a unit's review, derived from its start date: one every
 * 7 days from the day the unit was added, up to today plus the next one ahead.
 * Each slot is done / missed (recorded), overdue (past, nothing recorded), due
 * (today or within the coming week) or upcoming. Slots stop at the date the
 * unit signed off / closed, or the patient's discharge, whichever comes first.
 */
export function weeklySlots(review, { today = todayWat(), endDate = null, max = 104 } = {}) {
  const start = isoDate(review?.start_date);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(start)) return [];
  const closed = review?.status === 'closed' && review?.closed_at ? isoDate(review.closed_at) : null;
  const stops = [closed, endDate ? isoDate(endDate) : null].filter(Boolean).sort();
  const stop = stops[0] || null;
  const recorded = new Map((Array.isArray(review?.weeks) ? review.weeks : []).map(w => [isoDate(w.due_date), w]));
  const out = [];
  for (let k = 1; k <= max; k++) {
    const due = addDays(start, 7 * k);
    if (stop && due > stop) break;
    const w = recorded.get(due);
    let status;
    if (w && (w.status === 'done' || w.status === 'missed')) status = w.status;
    else if (due < today) status = 'overdue';
    else status = due === today ? 'due' : 'upcoming';
    out.push({ week: k, due_date: due, status, note: w?.note || null, by: w?.by_user || null, at: w?.at || null });
    if (due >= today) break; // show up to the next slot ahead
  }
  return out;
}

// ── the sign hook ──────────────────────────────────────────────────────────

async function patientInfo(query, patientId) {
  try {
    const r = await query(`SELECT first_name, last_name, hospital_number FROM patients WHERE id::text = $1`, [String(patientId)]);
    const p = r.rows[0];
    return { name: [p?.first_name, p?.last_name].filter(Boolean).join(' ') || 'Patient', hospitalNumber: p?.hospital_number || null };
  } catch {
    return { name: 'Patient', hospitalNumber: null };
  }
}

export async function dietitianUserIds(query = dbQuery) {
  try {
    const r = await query(
      `SELECT id FROM users WHERE role = 'dietitian' AND COALESCE(is_active, TRUE) AND is_approved IS NOT FALSE
         AND (app_id = 'psa' OR app_id IS NULL)`, []);
    return r.rows.map(u => String(u.id));
  } catch {
    return [];
  }
}

/** The consults the reviewer left ticked, cleaned. */
export function tickedConsults(data) {
  const list = Array.isArray(data?.referrals) ? data.referrals : [];
  const seen = new Set();
  const out = [];
  for (const c of list) {
    if (!c || c.include === false) continue;
    const unit = String(c.unit || '').trim().slice(0, 180);
    if (!unit || seen.has(squash(unit))) continue;
    seen.add(squash(unit));
    out.push({
      unit,
      urgency: URGENCIES.includes(c.urgency) ? c.urgency : 'routine',
      reason: String(c.reason || '').slice(0, 2000),
      letter: String(c.letter || '').slice(0, 20000),
      dietitian: !!c.dietitian || squash(unit) === squash(DIETETICS_UNIT),
    });
  }
  return out;
}

async function upsertDelivered(query, enc, c, ctx) {
  const signedLine = `\n\nSigned: ${ctx.signer || 'consultant'}, ${ctx.date}`;
  const letter = c.letter.includes('\nSigned: ') ? c.letter : `${c.letter}${signedLine}`;
  const summary = `${ctx.title}: ${c.reason}`.slice(0, 1000);
  const existing = await query(
    `SELECT id FROM delivered_consults WHERE encounter_id = $1 AND specialty = $2 ORDER BY id LIMIT 1`, [Number(enc.id), c.unit]);
  if (existing.rows[0]) {
    const id = existing.rows[0].id;
    await query(
      `UPDATE delivered_consults SET letter_text = $1, urgency = $2, consult_summary = $3, updated_at = CURRENT_TIMESTAMP WHERE id = $4`,
      [letter, c.urgency, summary, id]);
    return { id, created: false };
  }
  const r = await query(
    `INSERT INTO delivered_consults
       (consult_ref, patient_name, hospital_number, receiving_unit, receiver_name, receiver_phone,
        written_by_user_id, written_by_name, consult_summary, status,
        patient_id, encounter_id, specialty, urgency, letter_text, source)
     VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,'delivered',$10,$11,$12,$13,$14,$15) RETURNING id`,
    [consultRef(), ctx.patient.name, ctx.patient.hospitalNumber, c.unit, 'To be confirmed', 'To be confirmed',
     ctx.user?.id ?? null, ctx.signer, summary,
     String(enc.patient_id), Number(enc.id), c.unit, c.urgency, letter, REVIEW_REFERRALS_SOURCE]);
  const id = r.rows[0].id;
  try {
    await query(
      `INSERT INTO consult_status_history (consult_kind, consult_id, from_status, to_status, notes, actor_user_id, actor_name)
       VALUES ('delivered', $1, NULL, 'delivered', $2, $3, $4)`,
      [id, `Letter written when the ${ctx.title} was signed`, ctx.user?.id ?? null, ctx.signer]);
  } catch { /* the history table is created by the Consults module */ }
  return { id, created: true };
}

/** Add the unit to the patient's MDT: append-and-merge, never replace, never touch patient_type. */
export async function addUnitToMdt(query, enc, unit, ctx) {
  const pid = parseInt(String(enc.patient_id), 10);
  if (!Number.isFinite(pid)) return { added: false, reason: 'patient id is not numeric' };
  const entry = {
    id: `specialty_review_${enc.id}_${squash(unit).slice(0, 40)}`,
    specialty_name: unit, unit_name: unit, consultant_name: '', contact_phone: '', contact_email: '',
    notes: `Added when the ${ctx.title} was signed`,
    added_from: REVIEW_REFERRALS_SOURCE, encounter_id: Number(enc.id), added_at: new Date().toISOString(),
  };
  const cur = await query(`SELECT id, specialties FROM mdt_patient_teams WHERE patient_id = $1`, [pid]);
  if (!cur.rows[0]) {
    const ins = await query(
      `INSERT INTO mdt_patient_teams (patient_id, patient_name, hospital_number, primary_specialty, specialties, is_active)
       VALUES ($1, $2, $3, 'Plastic Surgery', $4, true) ON CONFLICT (patient_id) DO NOTHING RETURNING id`,
      [pid, ctx.patient.name, ctx.patient.hospitalNumber || '', JSON.stringify([entry])]);
    if (ins.rows[0]) return { added: true };
  }
  // The row exists (or another request created it just now): merge into it.
  const row = cur.rows[0] || (await query(`SELECT id, specialties FROM mdt_patient_teams WHERE patient_id = $1`, [pid])).rows[0];
  const { list, added } = appendSpecialty(row?.specialties, entry);
  if (added) {
    await query(`UPDATE mdt_patient_teams SET specialties = $1, is_active = true, updated_at = CURRENT_TIMESTAMP WHERE patient_id = $2`,
      [JSON.stringify(list), pid]);
  }
  return { added };
}

async function startUnitReview(query, enc, unit, deliveredId, startDate) {
  await query(
    `INSERT INTO mdt_unit_reviews (patient_id, unit, delivered_consult_id, encounter_id, start_date, status)
     VALUES ($1, $2, $3, $4, $5, 'active') ON CONFLICT DO NOTHING`,
    [String(enc.patient_id), unit, deliveredId, Number(enc.id), startDate]);
}

async function saveMealPlan(query, enc, draft, user) {
  if (!draft || !draft.plan || !Array.isArray(draft.plan.days) || !draft.plan.days.length) return null;
  const existing = await query(
    `SELECT id, status, solver FROM nutrition_meal_plans WHERE patient_id = $1 AND solver->>'encounter_id' = $2 ORDER BY id DESC LIMIT 1`,
    [String(enc.patient_id), String(enc.id)]);
  const solver = { ...(draft.solver && typeof draft.solver === 'object' ? draft.solver : {}), encounter_id: String(enc.id), source: REVIEW_REFERRALS_SOURCE };
  const row = existing.rows[0];
  if (row) {
    // A plan the dietitian amended, or sent back for changes, is theirs now: a re-run never resets it to the review's draft.
    const touched = !!(row.solver && (row.solver.amended_by_name || row.solver.review_return));
    if (['draft', 'pending_review'].includes(row.status) && !touched) {
      await query(`UPDATE nutrition_meal_plans SET targets = $1, plan = $2, solver = $3, version = version + 1, updated_at = CURRENT_TIMESTAMP WHERE id = $4`,
        [JSON.stringify(draft.targets || {}), JSON.stringify(draft.plan), JSON.stringify(solver), row.id]);
    }
    return { id: row.id, created: false };
  }
  const r = await query(
    `INSERT INTO nutrition_meal_plans (patient_id, status, targets, plan, solver, config_version, food_data_version, created_by, created_by_name, created_by_role)
     VALUES ($1, 'pending_review', $2, $3, $4, $5, $6, $7, $8, $9) RETURNING id`,
    [String(enc.patient_id), JSON.stringify(draft.targets || {}), JSON.stringify(draft.plan), JSON.stringify(solver),
     String(draft.config_version || 'unknown'), draft.food_data_version || null, user?.id ?? null, nameOf(user), user?.role ?? null]);
  return { id: r.rows[0].id, created: true };
}

/**
 * Everything a signed condition review creates. Idempotent; never throws (the
 * review is already signed) — failures are listed in `errors` for the caller
 * to log, and the "Create now" button on the care plan runs it again.
 */
export async function onReviewSigned(enc, user, { query = dbQuery, notify = null, ensureNutrition = null, now = new Date() } = {}) {
  const out = { consults: [], mdt: [], meal_plan: null, notified: 0, errors: [] };
  if (!enc || enc.status !== 'signed' || enc.encounter_type !== 'condition_review') return out;
  const data = enc.data || {};
  const ticked = tickedConsults(data);
  if (!ticked.length && !data.mealPlanDraft) return out;
  await ensureReviewReferralTables(query);
  const patient = await patientInfo(query, enc.patient_id);
  const title = String(enc.summary?.title || data.procedureLabel || 'condition review').slice(0, 120);
  const signer = enc.signed_by_name || nameOf(user);
  const date = todayWat(now);
  const ctx = { patient, title, signer, user, date };
  let dietitianNew = false;

  for (const c of ticked) {
    try {
      const d = await upsertDelivered(query, enc, c, ctx);
      out.consults.push({ unit: c.unit, id: d.id, created: d.created });
      if (c.dietitian && d.created) dietitianNew = true;
      try {
        const m = await addUnitToMdt(query, enc, c.unit, ctx);
        out.mdt.push({ unit: c.unit, added: m.added });
      } catch (e) { out.errors.push(`MDT ${c.unit}: ${e?.message || e}`); }
      try { await startUnitReview(query, enc, c.unit, d.id, date); } catch (e) { out.errors.push(`weekly review ${c.unit}: ${e?.message || e}`); }
    } catch (e) {
      out.errors.push(`${c.unit}: ${e?.message || e}`);
    }
  }

  if (data.mealPlanDraft) {
    try {
      if (ensureNutrition) await ensureNutrition();
      out.meal_plan = await saveMealPlan(query, enc, data.mealPlanDraft, user);
    } catch (e) { out.errors.push(`meal plan: ${e?.message || e}`); }
  }

  if (dietitianNew && notify) {
    try {
      const to = await dietitianUserIds(query);
      if (to.length) {
        const r = await notify(to, {
          title: 'New dietitian referral',
          body: `${patient.name} — ${title}`.slice(0, 200),
          url: `/patients/${encodeURIComponent(String(enc.patient_id))}?section=${encodeURIComponent(`condition:${data.procedureId || ''}`)}&review=${enc.id}`,
          tag: `dietitian-referral-${enc.id}`,
        });
        out.notified = r?.sent || 0;
      }
    } catch (e) { out.errors.push(`dietitian push: ${e?.message || e}`); }
  }
  return out;
}

// ── weekly unit reviews (API helpers) ──────────────────────────────────────

async function dischargeDate(query, patientId) {
  const pid = parseInt(String(patientId), 10);
  if (!Number.isFinite(pid)) return null;
  try {
    const r = await query(
      `SELECT status, discharge_date FROM admissions WHERE patient_id = $1 ORDER BY admission_date DESC NULLS LAST, id DESC LIMIT 1`, [pid]);
    const a = r.rows[0];
    return a && String(a.status || '').toLowerCase() === 'discharged' && a.discharge_date ? isoDate(new Date(a.discharge_date)) : null;
  } catch {
    return null;
  }
}

/** The patient's unit reviews, each with its weekly slots derived for today. */
export async function listUnitReviews(patientId, { query = dbQuery, today = todayWat() } = {}) {
  await ensureReviewReferralTables(query);
  const r = await query(`SELECT * FROM mdt_unit_reviews WHERE patient_id = $1 ORDER BY status, start_date DESC, id DESC`, [String(patientId)]);
  const discharged = await dischargeDate(query, patientId);
  return r.rows.map(row => {
    const endDate = discharged && discharged >= isoDate(row.start_date) ? discharged : null;
    return { ...row, start_date: isoDate(row.start_date), discharged_on: endDate, slots: weeklySlots(row, { today, endDate }) };
  });
}

/** Tick one week done (with a note) or missed. */
export async function markUnitReviewWeek(id, body, user, { query = dbQuery } = {}) {
  await ensureReviewReferralTables(query);
  const status = body?.status;
  if (!['done', 'missed'].includes(status)) return { status: 400, error: 'status must be done or missed' };
  const due = isoDate(body?.due_date);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(due)) return { status: 400, error: 'due_date is required (YYYY-MM-DD)' };
  const cur = (await query(`SELECT * FROM mdt_unit_reviews WHERE id = $1`, [Number(id)])).rows[0];
  if (!cur) return { status: 404, error: 'Not found' };
  if (!weeklySlots(cur, { today: '9999-12-31' }).some(s => s.due_date === due)) return { status: 400, error: 'That date is not one of this unit\'s weekly reviews' };
  const weeks = (Array.isArray(cur.weeks) ? cur.weeks : []).filter(w => isoDate(w.due_date) !== due);
  weeks.push({ due_date: due, status, note: String(body?.note || '').slice(0, 1000) || null, by_user: nameOf(user), by_user_id: user?.id ?? null, at: new Date().toISOString() });
  weeks.sort((x, y) => (x.due_date < y.due_date ? -1 : 1));
  const r = await query(`UPDATE mdt_unit_reviews SET weeks = $1, updated_at = CURRENT_TIMESTAMP WHERE id = $2 RETURNING *`, [JSON.stringify(weeks), cur.id]);
  return { status: 200, review: r.rows[0] };
}

/** The unit signed off (or the review is otherwise closed): weekly slots stop. */
export async function closeUnitReview(id, reason, user, { query = dbQuery } = {}) {
  await ensureReviewReferralTables(query);
  const text = String(reason || '').trim();
  if (text.length < 3) return { status: 400, error: 'Give a reason (e.g. "signed off by the unit")' };
  const r = await query(
    `UPDATE mdt_unit_reviews SET status = 'closed', closed_at = CURRENT_TIMESTAMP, closed_reason = $1, updated_at = CURRENT_TIMESTAMP
      WHERE id = $2 AND status = 'active' RETURNING *`, [`${text.slice(0, 480)} — ${nameOf(user) || 'staff'}`, Number(id)]);
  if (!r.rows[0]) return { status: 409, error: 'Already closed, or not found' };
  return { status: 200, review: r.rows[0] };
}

/** A delivered consult from a review was closed in the Consults module: its weekly review stops too. */
export async function closeUnitReviewForConsult(deliveredId, user, { query = dbQuery } = {}) {
  try {
    await ensureReviewReferralTables(query);
    await query(
      `UPDATE mdt_unit_reviews SET status = 'closed', closed_at = CURRENT_TIMESTAMP, closed_reason = $1, updated_at = CURRENT_TIMESTAMP
        WHERE delivered_consult_id = $2 AND status = 'active'`, [`Consult closed in the Consults module — ${nameOf(user) || 'staff'}`, Number(deliveredId)]);
  } catch (e) {
    console.warn('closeUnitReviewForConsult:', e?.message || e);
  }
}
