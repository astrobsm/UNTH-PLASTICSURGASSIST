// ============================================================================
// Consultant comments that reach someone (owner's request, 18 Dec 2026).
//
// A consultant's comment on a submitted encounter, investigation, clinical
// photograph or vital signs is shown on the dashboard of:
//   - the person who must act on it (recipients): whoever submitted the item;
//     when that person cannot be identified as exactly one staff account, the
//     patient's assigned house officer, registrar and senior registrar
//     (owner's choice) — so a comment is never lost;
//   - the people who follow it up (watchers): the comment's author and the
//     patient's assigned consultant.
// Lifecycle: open -> replied (recipient answers) -> closed (author/watcher).
// Each recipient also gets an app push (owner's choice); never WhatsApp/SMS.
// Columns are additive on consultant_comments (owner-approved 18 Dec).
// ============================================================================

import { hospitalNumberKey, KEY_SQL } from './hospitalNumber.js';

export const COMMENT_ALTERS = [
  `ALTER TABLE consultant_comments ADD COLUMN IF NOT EXISTS author_id TEXT`,
  `ALTER TABLE consultant_comments ADD COLUMN IF NOT EXISTS patient_id TEXT`,
  `ALTER TABLE consultant_comments ADD COLUMN IF NOT EXISTS patient_name TEXT`,
  `ALTER TABLE consultant_comments ADD COLUMN IF NOT EXISTS hospital_number TEXT`,
  `ALTER TABLE consultant_comments ADD COLUMN IF NOT EXISTS submitter_id TEXT`,
  `ALTER TABLE consultant_comments ADD COLUMN IF NOT EXISTS submitter_name TEXT`,
  `ALTER TABLE consultant_comments ADD COLUMN IF NOT EXISTS item_label TEXT`,
  `ALTER TABLE consultant_comments ADD COLUMN IF NOT EXISTS item_snapshot JSONB`,
  `ALTER TABLE consultant_comments ADD COLUMN IF NOT EXISTS recipient_ids TEXT[]`,
  `ALTER TABLE consultant_comments ADD COLUMN IF NOT EXISTS recipients_source TEXT`,
  `ALTER TABLE consultant_comments ADD COLUMN IF NOT EXISTS watcher_ids TEXT[]`,
  `ALTER TABLE consultant_comments ADD COLUMN IF NOT EXISTS seen_at TIMESTAMPTZ`,
  `ALTER TABLE consultant_comments ADD COLUMN IF NOT EXISTS seen_by_name TEXT`,
  `ALTER TABLE consultant_comments ADD COLUMN IF NOT EXISTS reply TEXT`,
  `ALTER TABLE consultant_comments ADD COLUMN IF NOT EXISTS replied_at TIMESTAMPTZ`,
  `ALTER TABLE consultant_comments ADD COLUMN IF NOT EXISTS replied_by TEXT`,
  `ALTER TABLE consultant_comments ADD COLUMN IF NOT EXISTS replied_by_name TEXT`,
  `ALTER TABLE consultant_comments ADD COLUMN IF NOT EXISTS closed_at TIMESTAMPTZ`,
  `ALTER TABLE consultant_comments ADD COLUMN IF NOT EXISTS closed_by_name TEXT`,
  `ALTER TABLE consultant_comments ADD COLUMN IF NOT EXISTS follow_up_of TEXT`,
  `CREATE INDEX IF NOT EXISTS idx_consultant_comments_open ON consultant_comments(closed_at, created_at)`,
];

const s = (v) => (v == null ? '' : String(v).trim());
const uniq = (xs) => [...new Set(xs.map(s).filter(Boolean))];

let commentTableEnsured = false;
/** The consultant_comments table and its additive columns (idempotent; once per warm instance). */
export async function ensureCommentTable(query) {
  if (commentTableEnsured) return;
  await query(`
    CREATE TABLE IF NOT EXISTS consultant_comments (
      id VARCHAR(100) PRIMARY KEY,
      entity_type VARCHAR(50) NOT NULL,
      entity_id VARCHAR(100) NOT NULL,
      comment TEXT NOT NULL,
      author_name VARCHAR(255),
      author_role VARCHAR(100),
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
    CREATE INDEX IF NOT EXISTS idx_consultant_comments_entity ON consultant_comments(entity_type, entity_id);
  `);
  for (const stmt of COMMENT_ALTERS) await query(stmt);
  commentTableEnsured = true;
}

// Everything but the copy of the item (that comes with ?id=).
export const COMMENT_LIST_COLS = `id, entity_type, entity_id, comment, author_id, author_name, author_role, created_at,
  patient_id, patient_name, hospital_number, submitter_id, submitter_name, item_label,
  recipient_ids, recipients_source, watcher_ids, seen_at, seen_by_name,
  reply, replied_at, replied_by, replied_by_name, closed_at, closed_by_name, follow_up_of`;

/**
 * Write one routed comment (the consultant-comments POST, and a review returned
 * from the approval queue). Returns { row, inserted, route }; the caller sends
 * the push, so each can word its own. A replayed offline save with the same id
 * is an update (inserted = false), not a new comment.
 */
export async function insertRoutedComment(query, b, user) {
  const nameOfUser = (u) => u?.full_name || u?.name || null;
  const id = b.id || `cc_${Date.now()}_${Math.random().toString(36).substring(2, 8)}`;
  const created_at = b.created_at || new Date().toISOString();
  const author_name = b.author_name || nameOfUser(user) || 'Unknown';
  const author_role = b.author_role || user?.role || '';
  const author_id = user?.id != null ? String(user.id) : null;
  const patient_id = b.patient_id || b.patientId || null;
  const hospital_number = b.hospital_number || b.hospitalNumber || null;
  const submitter_name = b.submitter_name || b.submitterName || null;

  const route = await routeComment(query, {
    authorId: author_id, submitterId: b.submitter_id || b.submitterId, submitterName: submitter_name,
    patientId: patient_id, hospitalNumber: hospital_number,
  });
  const snapshot = cleanSnapshot(b.item_snapshot || b.itemSnapshot);

  const result = await query(
    `INSERT INTO consultant_comments (id, entity_type, entity_id, comment, author_name, author_role, created_at,
        author_id, patient_id, patient_name, hospital_number, submitter_id, submitter_name, item_label, item_snapshot,
        recipient_ids, recipients_source, watcher_ids, follow_up_of)
     VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17,$18,$19)
     ON CONFLICT (id) DO UPDATE SET comment = EXCLUDED.comment
     RETURNING ${COMMENT_LIST_COLS}, (xmax = 0) AS inserted`,
    [id, b.entity_type || b.entityType, String(b.entity_id || b.entityId), String(b.comment || '').trim(), author_name, author_role, created_at,
      author_id, patient_id ? String(patient_id) : null, b.patient_name || b.patientName || null, hospital_number,
      route.submitterId, submitter_name, b.item_label || b.itemLabel || snapshot?.kind || null,
      snapshot ? JSON.stringify(snapshot) : null, route.recipients, route.source, route.watchers, b.follow_up_of || null]
  );
  const row = result.rows[0];
  const inserted = !!row.inserted;
  delete row.inserted;
  return { row, inserted, route };
}

/** A person's name as compared: no title, lower case, letters only, single spaces. */
export function personKey(name) {
  return s(name).toLowerCase()
    .replace(/^((dr|prof|professor|mr|mrs|ms|miss|nurse)\.?\s+)+/g, '')
    .replace(/[^a-z]+/g, ' ').trim();
}

/** The one active staff account whose name is this name, or null (none, or more than one). */
export async function findUserByName(query, name) {
  const key = personKey(name);
  if (!key || !key.includes(' ')) return null;
  const longest = key.split(' ').sort((a, b) => b.length - a.length)[0];
  const r = await query(
    `SELECT id, full_name FROM users WHERE COALESCE(is_active, TRUE) AND full_name ILIKE $1 LIMIT 50`,
    [`%${longest}%`]);
  const hits = r.rows.filter((u) => personKey(u.full_name) === key);
  return hits.length === 1 ? hits[0] : null;
}

/** The patient's current assigned team, or null. */
export async function patientTeam(query, patientId, hospitalNumber) {
  const hn = hospitalNumberKey(hospitalNumber);
  if (!s(patientId) && !hn) return null;
  const r = await query(
    `SELECT consultant_id, senior_registrar_id, registrar_id, house_officer_id
       FROM patient_assignments
      WHERE COALESCE(is_active, TRUE)
        AND (patient_id = $1 OR ($2::text <> '' AND ${KEY_SQL('hospital_number')} = $2))
      ORDER BY (patient_id = $1) DESC, updated_at DESC NULLS LAST LIMIT 1`,
    [s(patientId), hn]);
  return r.rows[0] || null;
}

/**
 * Who acts on the comment and who follows it up.
 * Returns { recipients, source: 'submitter' | 'team' | 'none', watchers, submitterId }.
 */
export async function routeComment(query, { authorId, submitterId, submitterName, patientId, hospitalNumber }) {
  const author = s(authorId);
  let submitter = s(submitterId);
  if (!submitter && s(submitterName)) {
    try { submitter = s((await findUserByName(query, submitterName))?.id); } catch { submitter = ''; }
  }
  let team = null;
  try { team = await patientTeam(query, patientId, hospitalNumber); } catch { team = null; }
  const consultant = s(team?.consultant_id);
  let recipients = []; let source = 'none';
  if (submitter && submitter !== author) {
    recipients = [submitter]; source = 'submitter';
  } else if (team) {
    recipients = uniq([team.house_officer_id, team.registrar_id, team.senior_registrar_id]).filter((id) => id !== author);
    source = recipients.length ? 'team' : 'none';
  }
  const watchers = uniq([author, consultant]).filter((id) => !recipients.includes(id));
  return { recipients, source, watchers, submitterId: submitter || null };
}

/** Keep the copy of the item small and plain: label, time, by, text, up to 40 fields, a photo ref. */
export function cleanSnapshot(snap) {
  if (!snap || typeof snap !== 'object') return null;
  const cut = (v, n) => s(v).slice(0, n);
  const fields = Array.isArray(snap.fields)
    ? snap.fields.slice(0, 40).map((f) => [cut(Array.isArray(f) ? f[0] : f?.label, 80), cut(Array.isArray(f) ? f[1] : f?.value, 300)])
      .filter(([k, v]) => k || v)
    : [];
  const out = {
    kind: cut(snap.kind, 60) || null,
    at: cut(snap.at, 40) || null,
    by: cut(snap.by, 120) || null,
    text: cut(snap.text, 6000) || null,
    fields,
    photo_ref: cut(snap.photo_ref, 200) || null,
  };
  return out.kind || out.text || fields.length || out.photo_ref ? out : null;
}

/**
 * Split a user's open comments into the dashboard sections:
 *   toAct    — I must answer (I am a recipient, no reply yet);
 *   replies  — answered, I follow it up (author or watcher): read and close;
 *   awaiting — sent by me / my patients, not answered yet.
 */
export function inboxSections(rows, userId) {
  const me = s(userId);
  const has = (xs) => Array.isArray(xs) && xs.map(s).includes(me);
  const toAct = []; const replies = []; const awaiting = [];
  for (const r of rows) {
    if (r.closed_at) continue;
    const follows = s(r.author_id) === me || has(r.watcher_ids);
    if (has(r.recipient_ids) && !r.replied_at) toAct.push(r);
    else if (follows && r.replied_at) replies.push(r);
    else if (follows) awaiting.push(r);
  }
  return { toAct, replies, awaiting };
}

/** May this user answer / close the comment? Admins may do both. */
export function permissions(row, user) {
  const me = s(user?.id);
  const admin = ['admin', 'super_admin'].includes(s(user?.role));
  const isRecipient = (row.recipient_ids || []).map(s).includes(me);
  const follows = s(row.author_id) === me || (row.watcher_ids || []).map(s).includes(me);
  return {
    canReply: !row.closed_at && (isRecipient || admin),
    canClose: !row.closed_at && (follows || admin),
    isRecipient,
  };
}
