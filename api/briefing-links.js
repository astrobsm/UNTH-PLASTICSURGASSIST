// ============================================================================
// Read-only team briefing links (see api/_lib/briefingLinks.js for the rules).
//
// Signed-in staff:
//   GET  /api/briefing-links?patientId=…        links for a patient (no secrets)
//   POST /api/briefing-links?action=create      { patientId, label, pin, days, copy } -> token (shown once)
//   POST /api/briefing-links?action=publish     { patientId, copy }   stored only while a link is live
//   POST /api/briefing-links?action=revoke      { id }
//   GET  /api/briefing-links?patientId=…&kind=family   family links (no secrets, no copy)
//   POST /api/briefing-links?action=family-create      { patientId, label, pin, days, consent, copy } -> token (shown once)
//   POST /api/briefing-links?action=family-revoke      { id }
// Anyone holding a link (no account):
//   POST /api/briefing-links?action=open           { token, pin, since } -> { ok, briefing, published_at } | { ok:false, error }
//   POST /api/briefing-links?action=family-status  { token }      -> { ok, needs_pin, views_left } (uses nothing)
//   POST /api/briefing-links?action=family-open    { token, pin } -> { ok, briefing, views_left } (uses one opening)
//
// The tables come from database/migrations/025 (team) and 026 (family), which
// the owner runs. Until then those calls answer 503 "not_set_up".
// ============================================================================
import { query } from './_lib/db.js';
import { cors, authenticateRequest } from './_lib/auth.js';
import { createLink, listLinks, notSetUp, openLink, publishCopy, revokeLink } from './_lib/briefingLinks.js';
import { createFamilyLink, familyStatus, listFamilyLinks, openFamilyLink, revokeFamilyLink } from './_lib/familyLinks.js';

const q = (sql, params) => query(sql, params);

export default async function handler(req, res) {
  if (cors(req, res)) return;
  res.setHeader('Cache-Control', 'no-store');
  const action = String(req.query?.action ?? '');
  const body = req.body || {};
  try {
    const ip = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim() || req.socket?.remoteAddress || null;
    const ua = req.headers['user-agent'];
    if (req.method === 'POST' && action === 'open') {
      return res.status(200).json(await openLink(q, { token: body.token, pin: body.pin, since: body.since, ip, ua }));
    }
    if (req.method === 'POST' && action === 'family-status') {
      return res.status(200).json(await familyStatus(q, { token: body.token }));
    }
    if (req.method === 'POST' && action === 'family-open') {
      return res.status(200).json(await openFamilyLink(q, { token: body.token, pin: body.pin, ip, ua }));
    }

    const auth = authenticateRequest(req);
    if (!auth.authenticated) return res.status(auth.status || 401).json({ error: auth.error });
    const user = auth.user;

    if (req.method === 'GET') {
      const patientId = req.query?.patientId;
      if (!patientId) return res.status(400).json({ error: 'patientId is required' });
      if (req.query?.kind === 'family') return res.status(200).json(await listFamilyLinks(q, patientId));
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
    if (req.method === 'POST' && action === 'family-create') {
      const r = await createFamilyLink(q, { patientId: body.patientId, label: body.label, pin: body.pin, days: body.days, consent: body.consent, copy: body.copy, user });
      return res.status(r.ok ? 201 : 400).json(r);
    }
    if (req.method === 'POST' && action === 'family-revoke') {
      const r = await revokeFamilyLink(q, { id: body.id, user });
      return res.status(r.ok ? 200 : 404).json(r);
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
