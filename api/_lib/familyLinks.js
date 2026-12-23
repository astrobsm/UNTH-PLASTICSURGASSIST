// ============================================================================
// Family briefing links: the server side (migration 026, run by the owner).
//
// A doctor confirms consent and makes a link + 4-digit PIN for the family. The
// link shows a FROZEN copy made at that moment. Rules enforced HERE:
//   - only hashes of the token and PIN are stored;
//   - the copy has no photographs, no sensitive condition and no presenter
//     notes, and is marked audience 'family' (checked, not trusted);
//   - a correct PIN uses one of TWO openings (the table CHECKs max_views = 2;
//     the counter only moves in one guarded UPDATE, so it cannot pass 2);
//   - wrong PINs: same lockout as team links (5 in a row = 15 minutes, 15 in
//     all = withdrawn);
//   - a refusal never throws, so counters and the log row are kept;
//   - every open attempt is logged.
// ============================================================================
import {
  DEFAULT_DAYS, MAX_DAYS, copyProblem, hashToken, newToken, pinMatches, pinRecord, recordWrongPin, storedCopy, wrongPinOutcome,
} from './briefingLinks.js';

export const MAX_VIEWS = 2;

/** null when the frozen family copy may be stored, else the reason. */
export function familyCopyProblem(copy) {
  const p = copyProblem(copy);
  if (p) return p;
  if (copy.audience !== 'family') return 'bad_copy';
  if (copy.slides.some((s) => s.notes.length)) return 'has_notes';
  return null;
}

export async function createFamilyLink(q, { patientId, label, pin, days, consent, copy, user }) {
  const name = String(label ?? '').trim();
  if (consent !== true) return { ok: false, error: 'no_consent' };
  if (!patientId || !name || name.length > 120) return { ok: false, error: 'bad_label' };
  if (!/^\d{4}$/.test(String(pin ?? ''))) return { ok: false, error: 'bad_pin' };
  const d = days == null || days === '' ? DEFAULT_DAYS : Number(days);
  if (!Number.isInteger(d) || d < 1 || d > MAX_DAYS) return { ok: false, error: 'bad_days' };
  const problem = familyCopyProblem(copy);
  if (problem) return { ok: false, error: problem };
  const token = newToken();
  const { salt, hash } = pinRecord(pin);
  const frozen = { ...storedCopy(copy), audience: 'family' };
  const r = await q(
    `INSERT INTO briefing_family_links (token_hash, pin_salt, pin_hash, patient_id, label, consent_confirmed, copy, created_by, created_by_name, expires_at)
     VALUES ($1, $2, $3, $4, $5, TRUE, $6, $7, $8, now() + make_interval(days => $9))
     RETURNING id, expires_at, max_views`,
    [hashToken(token), salt, hash, String(patientId), name, JSON.stringify(frozen), user?.id ?? null, user?.name ?? null, d]);
  return { ok: true, id: r.rows[0].id, token, expires_at: r.rows[0].expires_at, max_views: r.rows[0].max_views };
}

/** Family links for one patient: never the token or PIN hashes, nor the copy. */
export async function listFamilyLinks(q, patientId) {
  const r = await q(
    `SELECT id, label, created_by_name, created_at, expires_at, max_views, views_used, failed_total, locked_until,
            revoked_at, revoked_by_name, revoke_reason, last_opened_at
       FROM briefing_family_links WHERE patient_id = $1 ORDER BY created_at DESC LIMIT 50`, [String(patientId)]);
  const now = Date.now();
  return {
    ok: true,
    links: r.rows.map((l) => ({
      ...l,
      status: l.revoked_at ? 'withdrawn'
        : new Date(l.expires_at).getTime() <= now ? 'expired'
          : l.views_used >= l.max_views ? 'used_up'
            : l.locked_until && new Date(l.locked_until).getTime() > now ? 'locked'
              : 'active',
    })),
  };
}

export async function revokeFamilyLink(q, { id, user }) {
  const r = await q(
    `UPDATE briefing_family_links SET revoked_at = now(), revoked_by = $2, revoked_by_name = $3, revoke_reason = 'withdrawn'
      WHERE id = $1 AND revoked_at IS NULL RETURNING id`, [Number(id), user?.id ?? null, user?.name ?? null]);
  return r.rows.length ? { ok: true } : { ok: false, error: 'not_found' };
}

const validToken = (t) => typeof t === 'string' && t.length >= 20 && t.length <= 100;

/** Why a link cannot be opened right now (before any PIN), or null. */
function closedReason(link) {
  if (!link) return { error: 'invalid' };
  if (link.revoked_at) return { error: 'withdrawn' };
  if (new Date(link.expires_at).getTime() <= Date.now()) return { error: 'expired' };
  if (link.views_used >= link.max_views) return { error: 'used_up' };
  if (link.locked_until && new Date(link.locked_until).getTime() > Date.now()) return { error: 'locked', locked_until: link.locked_until };
  return null;
}

async function findLink(q, token) {
  if (!validToken(token)) return null;
  const r = await q(`SELECT * FROM briefing_family_links WHERE token_hash = $1`, [hashToken(token)]);
  return r.rows[0] ?? null;
}

/** Before the PIN: may it be opened, and how many openings are left? Not logged, uses nothing. */
export async function familyStatus(q, { token }) {
  const link = await findLink(q, token);
  const closed = closedReason(link);
  if (closed) return { ok: false, ...closed };
  return { ok: true, needs_pin: true, views_left: link.max_views - link.views_used, expires_at: link.expires_at };
}

async function log(q, linkId, outcome, meta) {
  await q(`INSERT INTO briefing_family_link_log (link_id, outcome, ip, user_agent) VALUES ($1, $2, $3, $4)`,
    [linkId, outcome, meta?.ip ? String(meta.ip).slice(0, 100) : null, meta?.ua ? String(meta.ua).slice(0, 300) : null]);
}

/** The family opens the link with the PIN. A correct PIN uses one opening. Never throws on a refusal. */
export async function openFamilyLink(q, { token, pin, ip, ua }) {
  const meta = { ip, ua };
  const refuse = async (linkId, r) => { await log(q, linkId, r.error, meta); return { ok: false, ...r }; };
  const link = await findLink(q, token);
  const closed = closedReason(link);
  if (closed) return refuse(link?.id ?? null, closed);

  if (!pinMatches(pin, link.pin_salt, link.pin_hash)) {
    return refuse(link.id, wrongPinOutcome(await recordWrongPin(q, 'briefing_family_links', link.id)));
  }
  // One guarded statement: two correct PINs at once cannot both take the last opening.
  const u = await q(
    `UPDATE briefing_family_links SET views_used = views_used + 1, failed_streak = 0, last_opened_at = now()
      WHERE id = $1 AND views_used < max_views AND revoked_at IS NULL AND expires_at > now()
      RETURNING views_used, max_views, copy`, [link.id]);
  if (!u.rows[0]) return refuse(link.id, { error: 'used_up' });
  await log(q, link.id, 'opened', meta);
  return { ok: true, briefing: u.rows[0].copy, views_left: u.rows[0].max_views - u.rows[0].views_used, shared_at: link.created_at };
}
