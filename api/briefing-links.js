// ============================================================================
// Read-only team briefing links (see api/_lib/briefingLinks.js for the rules).
//
// Signed-in staff:
//   GET  /api/briefing-links?patientId=…        links for a patient (no secrets)
//   POST /api/briefing-links?action=create      { patientId, label, pin, days, copy } -> token (shown once)
//   POST /api/briefing-links?action=publish     { patientId, copy }   stored only while a link is live
//   POST /api/briefing-links?action=revoke      { id }
// Anyone holding a link (no account):
//   POST /api/briefing-links?action=open        { token, pin, since } -> { ok, briefing, published_at } | { ok:false, error }
//
// The tables come from database/migrations/025_briefing_team_links.up.sql,
// which the owner runs. Until then every call answers 503 "not_set_up".
// ============================================================================
import { query } from './_lib/db.js';
import { cors, authenticateRequest } from './_lib/auth.js';
import { createLink, listLinks, notSetUp, openLink, publishCopy, revokeLink } from './_lib/briefingLinks.js';

const q = (sql, params) => query(sql, params);

export default async function handler(req, res) {
  if (cors(req, res)) return;
  res.setHeader('Cache-Control', 'no-store');
  const action = String(req.query?.action ?? '');
  const body = req.body || {};
  try {
    if (req.method === 'POST' && action === 'open') {
      const ip = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim() || req.socket?.remoteAddress || null;
      const result = await openLink(q, { token: body.token, pin: body.pin, since: body.since, ip, ua: req.headers['user-agent'] });
      return res.status(200).json(result);
    }

    const auth = authenticateRequest(req);
    if (!auth.authenticated) return res.status(auth.status || 401).json({ error: auth.error });
    const user = auth.user;

    if (req.method === 'GET') {
      const patientId = req.query?.patientId;
      if (!patientId) return res.status(400).json({ error: 'patientId is required' });
      return res.status(200).json(await listLinks(q, patientId));
    }
    if (req.method === 'POST' && action === 'create') {
      const r = await createLink(q, { patientId: body.patientId, label: body.label, pin: body.pin, days: body.days, copy: body.copy, user });
      return res.status(r.ok ? 201 : 400).json(r);
    }
    if (req.method === 'POST' && action === 'publish') {
      const r = await publishCopy(q, { patientId: body.patientId, copy: body.copy, user });
      return res.status(r.ok ? 200 : 400).json(r);
    }
    if (req.method === 'POST' && action === 'revoke') {
      const r = await revokeLink(q, { id: body.id, user });
      return res.status(r.ok ? 200 : 404).json(r);
    }
    return res.status(405).json({ error: 'Method not allowed' });
  } catch (e) {
    if (notSetUp(e)) return res.status(503).json({ ok: false, error: 'not_set_up' });
    console.error('briefing-links failed:', e);
    return res.status(500).json({ ok: false, error: 'server_error' });
  }
}
