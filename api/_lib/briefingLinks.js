// ============================================================================
// Team briefing links: the server side.
//
// A signed-in doctor makes a link + 4-digit PIN for someone without an account.
// The holder sees the patient's briefing, read-only. Rules enforced HERE, never
// by the browser:
//   - only hashes of the link token and PIN are stored;
//   - 5 wrong PINs in a row lock the link for 15 minutes, 15 in all withdraw it;
//   - a refused attempt never throws, so its counters and log row are kept;
//   - every attempt is logged (when, outcome, IP, browser);
//   - the link ends at discharge, at expiry (max 30 days) or when withdrawn;
//   - a stored copy may hold no photographs and no sensitive condition
//     (the device removes them; the server refuses a copy that still has any).
//
// Every function takes `q(sql, params) -> { rows }` so the tests can run them
// against a real Postgres. The tables come from migration 025, run by the owner.
// ============================================================================
import crypto from 'crypto';
import { mentionsSensitive } from './briefingSensitive.js';

export const MAX_COPY_BYTES = 600 * 1024;
export const STREAK_LIMIT = 5;
export const LOCK_MINUTES = 15;
export const TOTAL_LIMIT = 15;
export const DEFAULT_DAYS = 7;
export const MAX_DAYS = 30;
const ACTIVE_ADMISSION = '^(active|admitted|current|in[_ ]?patient)$';
const BLOCK_KINDS = new Set(['bullets', 'steps', 'kv', 'table', 'callout', 'chart']);

export const hashToken = (token) => crypto.createHash('sha256').update(String(token)).digest('hex');
export const newToken = () => crypto.randomBytes(32).toString('base64url');
const hashPin = (pin, salt) => crypto.scryptSync(String(pin), salt, 32).toString('hex');
export function pinRecord(pin) {
  const salt = crypto.randomBytes(16).toString('hex');
  return { salt, hash: hashPin(pin, salt) };
}
export function pinMatches(pin, salt, hash) {
  if (!/^\d{4}$/.test(String(pin ?? ''))) return false;
  const a = Buffer.from(hashPin(pin, salt), 'hex');
  const b = Buffer.from(String(hash), 'hex');
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

/**
 * A wrong PIN, counted in ONE statement so two at once both count: 5 in a row
 * lock the link for 15 minutes (and start a fresh streak), 15 in all withdraw
 * it. `table` is one of the two link tables, never user input.
 */
export async function recordWrongPin(q, table, id) {
  if (table !== 'briefing_team_links' && table !== 'briefing_family_links') throw new Error('unknown link table');
  const u = await q(
    `UPDATE ${table} SET
       failed_total = failed_total + 1,
       failed_streak = CASE WHEN failed_streak + 1 >= $2 THEN 0 ELSE failed_streak + 1 END,
       locked_until = CASE WHEN failed_streak + 1 >= $2 THEN now() + make_interval(mins => $3) ELSE locked_until END,
       revoked_at = CASE WHEN failed_total + 1 >= $4 THEN now() ELSE revoked_at END,
       revoke_reason = CASE WHEN failed_total + 1 >= $4 THEN 'too_many_wrong_pins' ELSE revoke_reason END
     WHERE id = $1
     RETURNING failed_streak, failed_total, locked_until, revoked_at`,
    [id, STREAK_LIMIT, LOCK_MINUTES, TOTAL_LIMIT]);
  return u.rows[0];
}

/** What a wrong PIN leads to, given the counters recordWrongPin returned. */
export function wrongPinOutcome(c) {
  if (c.revoked_at) return { error: 'withdrawn' };
  if (c.locked_until && new Date(c.locked_until).getTime() > Date.now()) return { error: 'locked', locked_until: c.locked_until };
  return { error: 'wrong_pin', tries_left: STREAK_LIMIT - c.failed_streak };
}

/** Table missing = migration 025 (or 026) not run yet. */
export const notSetUp = (e) => e?.code === '42P01';

/**
 * Checks a copy a device wants to store. Returns null when it may be stored,
 * else the reason. The copy must already be photo-free and sensitive-free.
 */
export function copyProblem(copy) {
  if (!copy || typeof copy !== 'object' || copy.v !== 1) return 'bad_copy';
  if (typeof copy.patientName !== 'string' || !Array.isArray(copy.slides) || !copy.slides.length || copy.slides.length > 300) return 'bad_copy';
  if (Buffer.byteLength(JSON.stringify(copy), 'utf8') > MAX_COPY_BYTES) return 'too_large';
  const texts = [];
  for (const s of copy.slides) {
    if (!s || typeof s.id !== 'string' || typeof s.title !== 'string' || !Array.isArray(s.blocks) || !Array.isArray(s.notes)) return 'bad_copy';
    for (const b of s.blocks) {
      if (b?.kind === 'photos') return 'has_photos';
      if (!BLOCK_KINDS.has(b?.kind)) return 'bad_copy';
    }
    if (JSON.stringify(s).includes('data:image')) return 'has_photos';
    // Every string on the slide, wherever it sits (title, headings, rows, notes).
    JSON.stringify(s, (k, v) => { if (typeof v === 'string' && k !== 'id' && k !== 'section' && k !== 'kind' && k !== 'tone') texts.push(v); return v; });
  }
  if (texts.some((t) => mentionsSensitive(t))) return 'sensitive';
  return null;
}

/** What is stored and served: the deck's own fields only, nothing extra a device sends. */
export function storedCopy(copy) {
  return {
    v: 1, setting: 'ward', outpatient: !!copy.outpatient,
    patientName: String(copy.patientName), where: String(copy.where ?? ''),
    builtAt: String(copy.builtAt ?? ''), slides: copy.slides,
  };
}
const contentHash = (c) => crypto.createHash('sha256').update(JSON.stringify([c.patientName, c.where, c.slides])).digest('hex');

async function currentAdmissionId(q, patientId) {
  const r = await q(
    `SELECT id FROM admissions
      WHERE patient_id::text = $1 AND discharge_date IS NULL AND lower(coalesce(status, '')) ~ $2
      ORDER BY admission_date DESC NULLS LAST, id DESC LIMIT 1`,
    [String(patientId), ACTIVE_ADMISSION]);
  return r.rows[0]?.id ?? null;
}

async function activeLinkCount(q, patientId) {
  const r = await q(
    `SELECT count(*)::int AS n FROM briefing_team_links
      WHERE patient_id = $1 AND revoked_at IS NULL AND expires_at > now()`, [String(patientId)]);
  return r.rows[0].n;
}

async function storeCopy(q, patientId, copy, user) {
  const c = storedCopy(copy);
  const hash = contentHash(c);
  const admissionId = await currentAdmissionId(q, patientId);
  const r = await q(
    `INSERT INTO patient_briefings (patient_id, admission_id, copy, content_hash, published_by, published_by_name, published_at)
     VALUES ($1, $2, $3, $4, $5, $6, now())
     ON CONFLICT (patient_id) DO UPDATE
       SET admission_id = EXCLUDED.admission_id, copy = EXCLUDED.copy, content_hash = EXCLUDED.content_hash,
           published_by = EXCLUDED.published_by, published_by_name = EXCLUDED.published_by_name, published_at = now()
       WHERE patient_briefings.content_hash IS DISTINCT FROM EXCLUDED.content_hash
     RETURNING published_at`,
    [String(patientId), admissionId, JSON.stringify(c), hash, user?.id ?? null, user?.name ?? null]);
  return { stored: r.rows.length > 0, published_at: r.rows[0]?.published_at ?? null };
}

/** A staff device publishes its current copy. Stored only while the patient has a live link. */
export async function publishCopy(q, { patientId, copy, user }) {
  if (!patientId) return { ok: false, error: 'bad_request' };
  if (!(await activeLinkCount(q, patientId))) return { ok: true, stored: false, reason: 'no_links' };
  const problem = copyProblem(copy);
  if (problem) return { ok: false, error: problem };
  return { ok: true, ...(await storeCopy(q, patientId, copy, user)) };
}

/** Make a link. Returns the token ONCE; only its hash is kept. */
export async function createLink(q, { patientId, label, pin, days, copy, user }) {
  const name = String(label ?? '').trim();
  if (!patientId || !name || name.length > 120) return { ok: false, error: 'bad_label' };
  if (!/^\d{4}$/.test(String(pin ?? ''))) return { ok: false, error: 'bad_pin' };
  const d = days == null || days === '' ? DEFAULT_DAYS : Number(days);
  if (!Number.isInteger(d) || d < 1 || d > MAX_DAYS) return { ok: false, error: 'bad_days' };
  const problem = copyProblem(copy);
  if (problem) return { ok: false, error: problem };
  const token = newToken();
  const { salt, hash } = pinRecord(pin);
  const admissionId = await currentAdmissionId(q, patientId);
  const r = await q(
    `INSERT INTO briefing_team_links (token_hash, pin_salt, pin_hash, patient_id, admission_id, label, created_by, created_by_name, expires_at)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, now() + make_interval(days => $9))
     RETURNING id, expires_at, admission_id`,
    [hashToken(token), salt, hash, String(patientId), admissionId, name, user?.id ?? null, user?.name ?? null, d]);
  await storeCopy(q, patientId, copy, user);
  return { ok: true, id: r.rows[0].id, token, expires_at: r.rows[0].expires_at, ends_at_discharge: r.rows[0].admission_id != null };
}

const LIST_COLUMNS = `id, label, created_by_name, created_at, expires_at, admission_id, failed_total, locked_until,
  revoked_at, revoked_by_name, revoke_reason, open_count, last_opened_at`;

/** Links for one patient, newest first. Never the token or PIN hashes. */
export async function listLinks(q, patientId) {
  const r = await q(`SELECT ${LIST_COLUMNS} FROM briefing_team_links WHERE patient_id = $1 ORDER BY created_at DESC LIMIT 50`, [String(patientId)]);
  const p = await q(`SELECT published_at FROM patient_briefings WHERE patient_id = $1`, [String(patientId)]);
  const admissionId = await currentAdmissionId(q, patientId);
  const now = Date.now();
  const links = r.rows.map((l) => ({
    ...l,
    status: l.revoked_at ? 'withdrawn'
      : new Date(l.expires_at).getTime() <= now ? 'expired'
        : l.admission_id != null && l.admission_id !== admissionId ? 'ended'
          : l.locked_until && new Date(l.locked_until).getTime() > now ? 'locked'
            : 'active',
  }));
  return { ok: true, links, published_at: p.rows[0]?.published_at ?? null };
}

export async function revokeLink(q, { id, user }) {
  const r = await q(
    `UPDATE briefing_team_links SET revoked_at = now(), revoked_by = $2, revoked_by_name = $3, revoke_reason = 'withdrawn'
      WHERE id = $1 AND revoked_at IS NULL RETURNING id`, [Number(id), user?.id ?? null, user?.name ?? null]);
  return r.rows.length ? { ok: true } : { ok: false, error: 'not_found' };
}

async function log(q, linkId, outcome, meta) {
  await q(`INSERT INTO briefing_link_log (link_id, outcome, ip, user_agent) VALUES ($1, $2, $3, $4)`,
    [linkId, outcome, meta?.ip ? String(meta.ip).slice(0, 100) : null, meta?.ua ? String(meta.ua).slice(0, 300) : null]);
}

/**
 * Someone without an account opens a link. Never throws on a refusal: the
 * counters and the log row must survive. `since` = the published_at the viewer
 * already shows; an unchanged copy is not sent (or logged) again.
 */
export async function openLink(q, { token, pin, since, ip, ua }) {
  const meta = { ip, ua };
  const refuse = async (linkId, error, extra = {}) => { await log(q, linkId, error, meta); return { ok: false, error, ...extra }; };
  if (typeof token !== 'string' || token.length < 20 || token.length > 100) return refuse(null, 'invalid');
  const r = await q(`SELECT * FROM briefing_team_links WHERE token_hash = $1`, [hashToken(token)]);
  const link = r.rows[0];
  if (!link) return refuse(null, 'invalid');
  if (link.revoked_at) return refuse(link.id, 'withdrawn');
  if (new Date(link.expires_at).getTime() <= Date.now()) return refuse(link.id, 'expired');
  if (link.locked_until && new Date(link.locked_until).getTime() > Date.now()) return refuse(link.id, 'locked', { locked_until: link.locked_until });

  if (!pinMatches(pin, link.pin_salt, link.pin_hash)) {
    const c = await recordWrongPin(q, 'briefing_team_links', link.id);
    const { error, ...extra } = wrongPinOutcome(c);
    return refuse(link.id, error, extra);
  }

  await q(`UPDATE briefing_team_links SET failed_streak = 0 WHERE id = $1 AND failed_streak <> 0`, [link.id]);
  if (link.admission_id != null && (await currentAdmissionId(q, link.patient_id)) !== link.admission_id) return refuse(link.id, 'ended');
  const b = await q(`SELECT copy, published_at FROM patient_briefings WHERE patient_id = $1`, [link.patient_id]);
  if (!b.rows[0]) return refuse(link.id, 'not_published');
  const publishedAt = b.rows[0].published_at;
  if (since && new Date(since).getTime() === new Date(publishedAt).getTime()) return { ok: true, unchanged: true, published_at: publishedAt };
  await q(`UPDATE briefing_team_links SET open_count = open_count + 1, last_opened_at = now() WHERE id = $1`, [link.id]);
  await log(q, link.id, 'opened', meta);
  return { ok: true, briefing: b.rows[0].copy, published_at: publishedAt, label: link.label, expires_at: link.expires_at };
}
