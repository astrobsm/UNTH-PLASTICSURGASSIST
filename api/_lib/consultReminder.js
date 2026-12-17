// ============================================================================
// Reminder consults: a patient referred again while the first consult is open.
//
// The first consult belongs to the unit and consultant on call the day it was
// first sent. Every later consult for the same patient, while that first one
// is still open, is recorded as a reminder to that same unit and consultant —
// not to whoever is on call now — and the first consult counts its reminders.
//
// Same patient (owner's choice, 16 Dec):
//   - by hospital number, ignoring case and punctuation (PT-123 = pt 123);
//   - when the new consult has no hospital number, or the earlier one had
//     none, by the same patient name alone, from any referring unit
//     (owner's change, 17 Dec: "CTU 3" and "Cardiothoracic" are one unit).
//     A one-word name ("Baby", "Unknown") is too thin to match on.
// A closed or cancelled first consult starts a fresh episode.
// ============================================================================

import { hospitalNumberKey, KEY_SQL } from './hospitalNumber.js';
import { OPEN_STATUSES } from './consultChase.js';

/** Additive columns on received_consults (owner-approved 16 Dec). */
export const REMINDER_ALTERS = [
  `ALTER TABLE received_consults ADD COLUMN IF NOT EXISTS first_consult_id INTEGER`,
  `ALTER TABLE received_consults ADD COLUMN IF NOT EXISTS reminder_number  INTEGER`,
  `ALTER TABLE received_consults ADD COLUMN IF NOT EXISTS reminder_count   INTEGER DEFAULT 0`,
  `ALTER TABLE received_consults ADD COLUMN IF NOT EXISTS last_reminder_at TIMESTAMPTZ`,
  `CREATE INDEX IF NOT EXISTS idx_received_consults_first ON received_consults(first_consult_id)`,
];

/** A name or unit as compared: lower case, letters and digits, single spaces. */
export function textKey(s) {
  return String(s ?? '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
}
const TEXT_KEY_SQL = (col) => `btrim(regexp_replace(lower(coalesce(${col}, '')), '[^a-z0-9]+', ' ', 'g'))`;

/** The name as matched when there is no hospital number, or '' if too thin (one word). */
export function nameKey(s) {
  const k = textKey(s);
  return k.includes(' ') ? k : '';
}

/**
 * The very first consult for this patient that is still open, or null.
 * Only first consults are candidates (a reminder is never the start of a
 * chain), and the consult being routed is left out.
 */
export async function findFirstOpenConsult(query, consult) {
  const exclude = consult?.id ?? -1;
  const hn = hospitalNumberKey(consult?.hospital_number);
  const base = `first_consult_id IS NULL AND status = ANY($1::text[]) AND id <> $2`;
  if (hn) {
    const r = await query(
      `SELECT * FROM received_consults WHERE ${base} AND ${KEY_SQL()} = $3
        ORDER BY created_at ASC, id ASC LIMIT 1`,
      [OPEN_STATUSES, exclude, hn]);
    if (r.rows[0]) return r.rows[0];
  }
  // Name alone, from any referring unit: only against consults that could be
  // the same person — no number on one side, or the same number on both.
  const name = nameKey(consult?.patient_name);
  if (!name) return null;
  const r = await query(
    `SELECT * FROM received_consults WHERE ${base}
        AND ${TEXT_KEY_SQL('patient_name')} = $3
        AND ($4::text = '' OR ${KEY_SQL()} = '' OR ${KEY_SQL()} = $4)
      ORDER BY created_at ASC, id ASC LIMIT 1`,
    [OPEN_STATUSES, exclude, name, hn]);
  return r.rows[0] || null;
}

/** Count one more reminder on the first consult; returns the new number. */
export async function countReminder(query, firstId) {
  const r = await query(
    `UPDATE received_consults
        SET reminder_count = COALESCE(reminder_count, 0) + 1, last_reminder_at = CURRENT_TIMESTAMP
      WHERE id = $1 RETURNING reminder_count`, [firstId]);
  return Number(r.rows[0]?.reminder_count) || 1;
}

/**
 * Link the reminder to the first consult and give it the first consult's
 * on-call team (the unit and consultant on call the day it was first sent).
 */
export async function linkReminder(query, reminderId, first, number) {
  // No team recorded on the first consult (no roster that day): link only;
  // the caller routes the reminder to today's on-call team instead.
  if (!first.oncall_assigned_at) {
    const r = await query(
      `UPDATE received_consults SET first_consult_id = $2, reminder_number = $3 WHERE id = $1 RETURNING *`,
      [reminderId, first.id, number]);
    return r.rows[0] || null;
  }
  const r = await query(
    `UPDATE received_consults r
        SET first_consult_id = f.id, reminder_number = $3,
            oncall_consultant_id = f.oncall_consultant_id, oncall_senior_registrar_id = f.oncall_senior_registrar_id,
            oncall_registrar_id = f.oncall_registrar_id, oncall_house_officer_id = f.oncall_house_officer_id,
            oncall_ho_ward_id = f.oncall_ho_ward_id, oncall_team = f.oncall_team,
            oncall_assigned_at = CURRENT_TIMESTAMP
       FROM received_consults f
      WHERE r.id = $1 AND f.id = $2 RETURNING r.*`,
    [reminderId, first.id, number]);
  return r.rows[0] || null;
}

const fmtDay = (d) => {
  const t = d ? new Date(d) : null;
  return t && !Number.isNaN(t.getTime())
    ? t.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'Africa/Lagos' }) : 'an earlier date';
};

/** The words for a reminder: the submitter's message, the history notes and the push title. */
export function reminderWording(first, number, responsible) {
  const day = fmtDay(first.created_at);
  const who = responsible?.consultant_name
    ? `${responsible.consultant_name}${responsible.unit_name ? ` (${responsible.unit_name})` : ''}` : 'the unit that received it';
  return {
    submitter: `This patient was already referred on ${day} (ref ${first.consult_ref}), and that consult is still open. `
      + `This has been recorded as reminder ${number}, sent to ${who}, who received the consult the first time. You will receive feedback at the phone number provided.`,
    reminderNote: `Reminder ${number} for ${first.consult_ref} (first sent ${day}): routed to the unit and consultant who received it the first time.`,
    firstNote: (ref) => `Reminder ${number} received (${ref}).`,
    pushTitle: (urgency) => `REMINDER ${number} — ${urgency} consult first sent ${day}`,
  };
}

// ── Catch-up for consults received before reminders existed ───────────────
// The same rules, applied in arrival order to every consult on record: a
// consult is a reminder of the earliest first consult for the same patient
// that was still open when it arrived. Links made at arrival are kept.

const ENDED = ['closed', 'cancelled'];

/** Was this first consult still open at time t (ms)? */
export function openAt(first, t) {
  if (!ENDED.includes(String(first.status))) return true;
  const end = first.closed_at || first.updated_at;
  return !!end && t < new Date(end).getTime();
}

/** The routing rule: same hospital number, else the same (two-word or longer) name from any unit, never across two numbers. */
export function samePatient(a, b) {
  const ha = hospitalNumberKey(a.hospital_number), hb = hospitalNumberKey(b.hospital_number);
  if (ha && hb && ha === hb) return true;
  if (ha && hb) return false;
  const na = nameKey(a.patient_name);
  return !!na && na === nameKey(b.patient_name);
}

/**
 * Chains of first consult + reminders, from every received consult.
 * Returns only chains that have reminders: [{ first, reminders: [{ consult, number }] }].
 */
export function planReminderChains(rows) {
  const sorted = [...rows].sort((a, b) => new Date(a.created_at) - new Date(b.created_at) || Number(a.id) - Number(b.id));
  const chains = [];
  const byFirst = new Map();
  for (const c of sorted) {
    const linked = c.first_consult_id != null && byFirst.get(String(c.first_consult_id));
    if (linked) { linked.members.push(c); continue; }
    const t = new Date(c.created_at).getTime();
    const chain = chains.find(ch => openAt(ch.first, t) && samePatient(c, ch.first));
    if (chain) { chain.members.push(c); continue; }
    const ch = { first: c, members: [] };
    chains.push(ch);
    byFirst.set(String(c.id), ch);
  }
  return chains.filter(ch => ch.members.length)
    .map(ch => ({ first: ch.first, reminders: ch.members.map((consult, i) => ({ consult, number: i + 1 })) }));
}
