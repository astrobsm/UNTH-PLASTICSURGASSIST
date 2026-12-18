// Consultant Comments API endpoint for Vercel serverless.
// Lets clinicians attach comments to an entity (investigation, encounter,
// clinical_image, vital_signs, ward_round). The client (src/utils/clinicalUtils.ts)
// POSTs a comment and GETs by ?entityType=&entityId=, with a localStorage fallback.
//
// Since 18 Dec each new comment is routed to the person who must act on it and
// shown on their dashboard (see _lib/commentRouting.js):
//   GET  ?inbox=1                    -> { toAct, replies, awaiting } for the signed-in user
//   GET  ?id=<id>                    -> { comment, thread, permissions }
//   POST ?action=seen&id=<id>        -> recipient opened it
//   POST ?action=reply&id=<id>       -> { reply }  recipient answers
//   POST ?action=close&id=<id>       -> author / watcher closes it
//   POST ?action=follow-up&id=<id>   -> { comment } author asks again (new comment, same routing)
import { query } from './_lib/db.js';
import { cors, authenticateRequest } from './_lib/auth.js';
import { notifyUsers } from './_lib/notify.js';
import {
  COMMENT_ALTERS, routeComment, cleanSnapshot, inboxSections, permissions,
} from './_lib/commentRouting.js';

export default async function handler(req, res) {
  if (cors(req, res)) return;

  const auth = authenticateRequest(req);
  if (!auth.authenticated) {
    return res.status(401).json({ error: auth.error });
  }

  const { method } = req;
  const url = new URL(req.url, `http://${req.headers.host}`);
  const sp = url.searchParams;

  try {
    await ensureTable();

    switch (method) {
      case 'GET':
        if (sp.get('inbox')) return await getInbox(auth.user, res);
        if (sp.get('id') && !sp.get('entityType')) return await getOne(sp.get('id'), auth.user, res);
        return await listComments(sp, res);
      case 'POST': {
        const action = sp.get('action');
        const body = typeof req.body === 'string' ? safeParse(req.body) : (req.body || {});
        if (!action) return await createComment(body, auth.user, res);
        const id = sp.get('id');
        if (!id) return res.status(400).json({ error: 'id is required' });
        if (action === 'seen') return await markSeen(id, auth.user, res);
        if (action === 'reply') return await reply(id, body, auth.user, res);
        if (action === 'close') return await close(id, auth.user, res);
        if (action === 'follow-up') return await followUp(id, body, auth.user, res);
        return res.status(400).json({ error: `Unknown action ${action}` });
      }
      case 'DELETE': {
        const id = sp.get('id');
        if (!id) return res.status(400).json({ error: 'id is required' });
        return await deleteComment(id, res);
      }
      default:
        return res.status(405).json({ error: 'Method not allowed' });
    }
  } catch (error) {
    console.error('Consultant Comments API error:', error);
    return res.status(500).json({ error: 'Internal server error', message: error.message });
  }
}

let tableEnsured = false;
async function ensureTable() {
  if (tableEnsured) return;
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
  tableEnsured = true;
}

// Everything but the copy of the item (that comes with ?id=).
const LIST_COLS = `id, entity_type, entity_id, comment, author_id, author_name, author_role, created_at,
  patient_id, patient_name, hospital_number, submitter_id, submitter_name, item_label,
  recipient_ids, recipients_source, watcher_ids, seen_at, seen_by_name,
  reply, replied_at, replied_by, replied_by_name, closed_at, closed_by_name, follow_up_of`;

async function listComments(searchParams, res) {
  const entityType = searchParams.get('entityType');
  const entityId = searchParams.get('entityId');
  if (!entityType || !entityId) {
    return res.status(400).json({ error: 'entityType and entityId are required' });
  }
  const result = await query(
    `SELECT ${LIST_COLS}
       FROM consultant_comments
      WHERE entity_type = $1 AND entity_id = $2
      ORDER BY created_at DESC
      LIMIT 500`,
    [entityType, String(entityId)]
  );
  return res.status(200).json({ comments: result.rows });
}

const itemTitle = (row) => `${row.item_label || 'record'}${row.patient_name ? ` — ${row.patient_name}` : ''}`;
const nameOf = (user) => user?.full_name || user?.name || null;

async function createComment(b, user, res) {
  const entity_type = b.entity_type || b.entityType;
  const entity_id = b.entity_id || b.entityId;
  const comment = (b.comment || '').trim();
  if (!entity_type || !entity_id || !comment) {
    return res.status(400).json({ error: 'entity_type, entity_id and comment are required' });
  }
  const id = b.id || `cc_${Date.now()}_${Math.random().toString(36).substring(2, 8)}`;
  const created_at = b.created_at || new Date().toISOString();
  const author_name = b.author_name || nameOf(user) || 'Unknown';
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
     RETURNING ${LIST_COLS}, (xmax = 0) AS inserted`,
    [id, entity_type, String(entity_id), comment, author_name, author_role, created_at,
      author_id, patient_id ? String(patient_id) : null, b.patient_name || b.patientName || null, hospital_number,
      route.submitterId, submitter_name, b.item_label || b.itemLabel || snapshot?.kind || null,
      snapshot ? JSON.stringify(snapshot) : null, route.recipients, route.source, route.watchers, b.follow_up_of || null]
  );
  const row = result.rows[0];
  // A replayed offline save is an update, not a new comment: tell nobody twice.
  if (row.inserted && route.recipients.length) {
    await notifyUsers(route.recipients, {
      title: `Consultant comment: ${itemTitle(row)}`,
      body: `${author_name}: ${comment.slice(0, 160)}`,
      url: `/?comment=${encodeURIComponent(row.id)}`,
      tag: `comment-${row.id}`,
    });
  }
  delete row.inserted;
  return res.status(201).json(row);
}

async function loadRow(id) {
  const r = await query(`SELECT ${LIST_COLS}, item_snapshot FROM consultant_comments WHERE id = $1`, [String(id)]);
  return r.rows[0] || null;
}

async function getInbox(user, res) {
  const me = String(user?.id ?? '');
  const r = await query(
    `SELECT ${LIST_COLS} FROM consultant_comments
      WHERE closed_at IS NULL AND created_at > NOW() - INTERVAL '90 days'
        AND ($1 = ANY(recipient_ids) OR $1 = ANY(watcher_ids) OR author_id = $1)
      ORDER BY created_at DESC LIMIT 200`,
    [me]);
  return res.status(200).json(inboxSections(r.rows, me));
}

async function getOne(id, user, res) {
  const row = await loadRow(id);
  if (!row) return res.status(404).json({ error: 'Comment not found' });
  const thread = await query(
    `SELECT ${LIST_COLS} FROM consultant_comments WHERE entity_type = $1 AND entity_id = $2 ORDER BY created_at ASC LIMIT 100`,
    [row.entity_type, row.entity_id]);
  return res.status(200).json({ comment: row, thread: thread.rows, permissions: permissions(row, user) });
}

async function markSeen(id, user, res) {
  const row = await loadRow(id);
  if (!row) return res.status(404).json({ error: 'Comment not found' });
  if (permissions(row, user).isRecipient && !row.seen_at) {
    await query(`UPDATE consultant_comments SET seen_at = CURRENT_TIMESTAMP, seen_by_name = $2 WHERE id = $1 AND seen_at IS NULL`,
      [row.id, nameOf(user)]);
  }
  return res.status(200).json({ ok: true });
}

async function reply(id, body, user, res) {
  const text = String(body?.reply || '').trim();
  if (!text) return res.status(400).json({ error: 'Write a reply first' });
  const row = await loadRow(id);
  if (!row) return res.status(404).json({ error: 'Comment not found' });
  if (!permissions(row, user).canReply) return res.status(403).json({ error: 'Only the person this comment was sent to can reply' });
  const name = nameOf(user) || 'Unknown';
  const r = await query(
    `UPDATE consultant_comments SET reply = $2, replied_at = CURRENT_TIMESTAMP, replied_by = $3, replied_by_name = $4,
            seen_at = COALESCE(seen_at, CURRENT_TIMESTAMP), seen_by_name = COALESCE(seen_by_name, $4)
      WHERE id = $1 RETURNING ${LIST_COLS}`,
    [row.id, text, String(user?.id ?? ''), name]);
  const followers = [...new Set([row.author_id, ...(row.watcher_ids || [])].filter(Boolean))]
    .filter((x) => x !== String(user?.id ?? ''));
  await notifyUsers(followers, {
    title: `Reply to your comment: ${itemTitle(row)}`,
    body: `${name}: ${text.slice(0, 160)}`,
    url: `/?comment=${encodeURIComponent(row.id)}`,
    tag: `comment-${row.id}`,
  });
  return res.status(200).json(r.rows[0]);
}

async function close(id, user, res) {
  const row = await loadRow(id);
  if (!row) return res.status(404).json({ error: 'Comment not found' });
  if (!permissions(row, user).canClose) return res.status(403).json({ error: 'Only the consultant who commented can close it' });
  const r = await query(
    `UPDATE consultant_comments SET closed_at = CURRENT_TIMESTAMP, closed_by_name = $2 WHERE id = $1 RETURNING ${LIST_COLS}`,
    [row.id, nameOf(user)]);
  return res.status(200).json(r.rows[0]);
}

async function followUp(id, body, user, res) {
  const text = String(body?.comment || '').trim();
  if (!text) return res.status(400).json({ error: 'Write the follow-up comment first' });
  const row = await loadRow(id);
  if (!row) return res.status(404).json({ error: 'Comment not found' });
  if (!permissions(row, user).canClose) return res.status(403).json({ error: 'Only the consultant who commented can follow it up' });
  // The old comment is done; the follow-up goes to the same people with the same copy of the item.
  await query(`UPDATE consultant_comments SET closed_at = CURRENT_TIMESTAMP, closed_by_name = $2 WHERE id = $1 AND closed_at IS NULL`,
    [row.id, nameOf(user)]);
  return createComment({
    entity_type: row.entity_type, entity_id: row.entity_id, comment: text,
    patient_id: row.patient_id, patient_name: row.patient_name, hospital_number: row.hospital_number,
    submitter_id: row.submitter_id, submitter_name: row.submitter_name,
    item_label: row.item_label, item_snapshot: row.item_snapshot, follow_up_of: row.id,
  }, user, res);
}

async function deleteComment(id, res) {
  await query(`DELETE FROM consultant_comments WHERE id = $1`, [id]);
  return res.status(200).json({ success: true });
}

function safeParse(s) {
  try { return JSON.parse(s); } catch { return {}; }
}
