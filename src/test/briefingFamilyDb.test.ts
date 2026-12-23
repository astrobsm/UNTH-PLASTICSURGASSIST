// @vitest-environment node
/**
 * Family briefing links against a REAL Postgres: migration 026 plus
 * api/_lib/familyLinks.js. Skipped unless BRIEFING_PG_URL points at a
 * throwaway server (see briefingLinksDb.test.ts). Fictional data only.
 */
import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import { readFileSync } from 'fs';
import { join } from 'path';
import pg from 'pg';
import { createFamilyLink, familyStatus, listFamilyLinks, openFamilyLink, revokeFamilyLink, familyCopyProblem } from '../../api/_lib/familyLinks.js';

const URL = process.env.BRIEFING_PG_URL;
const MIG = join(__dirname, '../../database/migrations');
const up = readFileSync(join(MIG, '026_briefing_family_links.up.sql'), 'utf8');
const down = readFileSync(join(MIG, '026_briefing_family_links.down.sql'), 'utf8');

const copy = (over: Record<string, unknown> = {}) => ({
  v: 1, setting: 'ward', audience: 'family', patientName: 'Ada Testcase', where: 'Ward 2, bed 4', builtAt: '2026-12-20T09:00:00.000Z',
  slides: [
    { id: 'title', section: 'title', title: 'Ada Testcase', blocks: [], notes: [] },
    { id: 'medicines', section: 'medicines', title: 'Medicines', blocks: [{ kind: 'bullets', items: ['Ceftriaxone 1 g IV daily'] }], notes: [] },
  ],
  ...over,
});
const staff = { id: 7, name: 'Dr Test Registrar' };
const make = (q: any, over: Record<string, unknown> = {}) =>
  createFamilyLink(q, { patientId: '101', label: 'Mrs Testcase (sister)', pin: '4821', days: 7, consent: true, copy: copy(), user: staff, ...over });

describe.skipIf(!URL)('family briefing links on a real Postgres', () => {
  let admin: pg.Client; let c: pg.Client; let dbName: string;
  const q = (sql: string, params?: unknown[]) => c.query(sql, params as any[]);
  const logCount = async (id: number | null) => (await q(
    id == null ? `SELECT count(*)::int AS n FROM briefing_family_link_log WHERE link_id IS NULL` : `SELECT count(*)::int AS n FROM briefing_family_link_log WHERE link_id = $1`,
    id == null ? [] : [id])).rows[0].n;

  beforeAll(async () => {
    admin = new pg.Client({ connectionString: URL }); await admin.connect();
    dbName = `briefing_f_${Date.now()}`;
    await admin.query(`CREATE DATABASE ${dbName}`);
    for (const r of ['anon', 'authenticated']) {
      const e = await admin.query(`SELECT 1 FROM pg_roles WHERE rolname = $1`, [r]);
      // The two DB test files run at once and may race to create it.
      if (!e.rows.length) await admin.query(`CREATE ROLE ${r} NOLOGIN`).catch((err) => { if (!['42710', '23505'].includes(err.code)) throw err; });
    }
    c = new pg.Client({ connectionString: URL.replace(/\/[^/]*$/, `/${dbName}`) }); await c.connect();
    await q(`ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON TABLES TO anon, authenticated`);
    await q(`GRANT USAGE ON SCHEMA public TO anon, authenticated`);
    await q(up);
    await q(up); // idempotent
  });
  afterAll(async () => {
    await c?.end();
    if (admin && dbName) { await admin.query(`DROP DATABASE IF EXISTS ${dbName}`); await admin.end(); }
  });

  it('the anonymous API roles cannot read or write the tables', async () => {
    for (const role of ['anon', 'authenticated']) {
      for (const t of ['briefing_family_links', 'briefing_family_link_log']) {
        await q(`SET ROLE ${role}`);
        try {
          await expect(q(`SELECT * FROM ${t}`)).rejects.toThrow(/permission denied/);
          await expect(q(`INSERT INTO ${t} DEFAULT VALUES`)).rejects.toThrow(/permission denied/);
        } finally { await q(`RESET ROLE`); }
      }
    }
  });

  it('opens twice and is refused the third time; status uses nothing', async () => {
    const made = await make(q);
    expect(made).toMatchObject({ ok: true, max_views: 2 });
    expect(await familyStatus(q, { token: made.token })).toMatchObject({ ok: true, needs_pin: true, views_left: 2 });
    expect(await familyStatus(q, { token: made.token })).toMatchObject({ views_left: 2 });
    const first: any = await openFamilyLink(q, { token: made.token, pin: '4821', ip: '10.0.0.2', ua: 'test' });
    expect(first).toMatchObject({ ok: true, views_left: 1 });
    expect(first.briefing).toMatchObject({ audience: 'family', patientName: 'Ada Testcase' });
    expect(await familyStatus(q, { token: made.token })).toMatchObject({ views_left: 1 });
    expect(await openFamilyLink(q, { token: made.token, pin: '4821' })).toMatchObject({ ok: true, views_left: 0 });
    expect(await openFamilyLink(q, { token: made.token, pin: '4821' })).toEqual({ ok: false, error: 'used_up' });
    expect(await familyStatus(q, { token: made.token })).toEqual({ ok: false, error: 'used_up' });
    const logged = (await q(`SELECT outcome FROM briefing_family_link_log WHERE link_id = $1 ORDER BY id`, [made.id])).rows.map((r: any) => r.outcome);
    expect(logged).toEqual(['opened', 'opened', 'used_up']);
    expect((await listFamilyLinks(q, '101') as any).links.find((l: any) => l.id === made.id).status).toBe('used_up');
  });

  it('two correct PINs at the same moment cannot take more than the two openings', async () => {
    const made = await make(q);
    const others = await Promise.all([1, 2, 3].map(async () => {
      const cc = new pg.Client({ connectionString: URL!.replace(/\/[^/]*$/, `/${dbName}`) }); await cc.connect();
      try { return await openFamilyLink((s: string, p?: unknown[]) => cc.query(s, p as any[]), { token: made.token, pin: '4821' }); }
      finally { await cc.end(); }
    }));
    expect(others.filter((r: any) => r.ok)).toHaveLength(2);
    expect(others.filter((r: any) => !r.ok).map((r: any) => r.error)).toEqual(['used_up']);
    expect((await q(`SELECT views_used FROM briefing_family_links WHERE id = $1`, [made.id])).rows[0].views_used).toBe(2);
  });

  it('5 wrong PINs lock for 15 minutes, 15 withdraw; a wrong PIN uses no opening; every refusal is logged', async () => {
    const made = await make(q);
    const tries: any[] = [];
    for (let i = 0; i < 5; i++) tries.push(await openFamilyLink(q, { token: made.token, pin: '0000' }));
    expect(tries.slice(0, 4).map((t) => t.tries_left)).toEqual([4, 3, 2, 1]);
    expect(tries[4].error).toBe('locked');
    expect(((await openFamilyLink(q, { token: made.token, pin: '4821' })) as any).error).toBe('locked');
    expect(await familyStatus(q, { token: made.token })).toMatchObject({ ok: false, error: 'locked' });
    await q(`UPDATE briefing_family_links SET locked_until = NULL WHERE id = $1`, [made.id]);
    expect(await openFamilyLink(q, { token: made.token, pin: '4821' })).toMatchObject({ ok: true, views_left: 1 });
    for (let i = 0; i < 10; i++) {
      const r: any = await openFamilyLink(q, { token: made.token, pin: '9999' });
      if (r.error === 'locked') await q(`UPDATE briefing_family_links SET locked_until = NULL WHERE id = $1`, [made.id]);
    }
    const row = (await q(`SELECT failed_total, revoke_reason, views_used FROM briefing_family_links WHERE id = $1`, [made.id])).rows[0];
    expect(row).toEqual({ failed_total: 15, revoke_reason: 'too_many_wrong_pins', views_used: 1 });
    expect(((await openFamilyLink(q, { token: made.token, pin: '4821' })) as any).error).toBe('withdrawn');
    // 5 wrong + locked + opened + 10 wrong + withdrawn = 18 log rows.
    expect(await logCount(made.id)).toBe(18);
  });

  it('refuses junk, withdrawn and expired links, and logs junk too', async () => {
    const before = await logCount(null);
    expect(await openFamilyLink(q, { token: 'z'.repeat(43), pin: '1234' })).toEqual({ ok: false, error: 'invalid' });
    expect(await familyStatus(q, { token: 'z'.repeat(43) })).toEqual({ ok: false, error: 'invalid' });
    expect(await logCount(null)).toBe(before + 1); // status is not an attempt; open is
    const w = await make(q);
    expect(await revokeFamilyLink(q, { id: w.id, user: staff })).toEqual({ ok: true });
    expect(((await openFamilyLink(q, { token: w.token, pin: '4821' })) as any).error).toBe('withdrawn');
    const e = await make(q);
    await q(`UPDATE briefing_family_links SET expires_at = created_at - interval '1 minute' WHERE id = $1`, [e.id]);
    expect(((await openFamilyLink(q, { token: e.token, pin: '4821' })) as any).error).toBe('expired');
  });

  it('needs consent, a 4-digit PIN, at most 30 days, and a frozen copy with no photos, sensitive terms or notes', async () => {
    expect(await make(q, { consent: false })).toEqual({ ok: false, error: 'no_consent' });
    expect(await make(q, { consent: 'yes' })).toEqual({ ok: false, error: 'no_consent' });
    expect(await make(q, { pin: '123' })).toEqual({ ok: false, error: 'bad_pin' });
    expect(await make(q, { days: 31 })).toEqual({ ok: false, error: 'bad_days' });
    expect(await make(q, { copy: copy({ audience: undefined }) })).toEqual({ ok: false, error: 'bad_copy' });
    expect(await make(q, { copy: copy({ slides: [{ id: 't', section: 'title', title: 'Ada', blocks: [], notes: ['Introduce the patient'] }] }) })).toEqual({ ok: false, error: 'has_notes' });
    expect(await make(q, { copy: copy({ slides: [{ id: 'p', section: 'photos', title: 'Photos', blocks: [{ kind: 'photos', photos: [] }], notes: [] }] }) })).toEqual({ ok: false, error: 'has_photos' });
    expect(await make(q, { copy: copy({ slides: [{ id: 'd', section: 'diagnosis', title: 'Diagnosis', blocks: [{ kind: 'bullets', items: ['HIV'] }], notes: [] }] }) })).toEqual({ ok: false, error: 'sensitive' });
    expect(familyCopyProblem(copy())).toBeNull();
  });

  it('the table itself holds the rules: two openings, consent, 30 days, append-only log', async () => {
    const base = `INSERT INTO briefing_family_links (token_hash, pin_salt, pin_hash, patient_id, label, consent_confirmed, copy, expires_at, max_views, views_used)`;
    await expect(q(`${base} VALUES ('a', 's', 'p', '1', 'x', TRUE, '{}', now() + interval '1 day', 3, 0)`)).rejects.toThrow(/two_openings/);
    await expect(q(`${base} VALUES ('b', 's', 'p', '1', 'x', TRUE, '{}', now() + interval '1 day', 2, 3)`)).rejects.toThrow(/briefing_family_links_views/);
    await expect(q(`${base} VALUES ('c', 's', 'p', '1', 'x', FALSE, '{}', now() + interval '1 day', 2, 0)`)).rejects.toThrow(/consent_confirmed/);
    await expect(q(`${base} VALUES ('d', 's', 'p', '1', 'x', TRUE, '{}', now() + interval '31 days', 2, 0)`)).rejects.toThrow(/max_30_days/);
    await expect(q(`UPDATE briefing_family_link_log SET outcome = 'opened'`)).rejects.toThrow(/append-only/);
    await expect(q(`DELETE FROM briefing_family_link_log`)).rejects.toThrow(/append-only/);
  });

  it('the staff list never returns the token or PIN hashes, nor the copy', async () => {
    const made = await make(q, { label: 'Brother' });
    const shown = (await listFamilyLinks(q, '101') as any).links.find((l: any) => l.id === made.id);
    expect(shown).toMatchObject({ label: 'Brother', status: 'active', views_used: 0, max_views: 2 });
    for (const k of ['token_hash', 'pin_hash', 'pin_salt', 'copy']) expect(shown).not.toHaveProperty(k);
  });

  it('the down migration removes everything and the up migration runs again', async () => {
    await q(down);
    expect((await q(`SELECT to_regclass('briefing_family_links') AS t`)).rows[0].t).toBeNull();
    await q(up);
    expect((await q(`SELECT to_regclass('briefing_family_links') AS t`)).rows[0].t).toBe('briefing_family_links');
  });
});
