// @vitest-environment node
/**
 * Team briefing links against a REAL Postgres: migration 025 plus the server
 * rules in api/_lib/briefingLinks.js. Skipped unless BRIEFING_PG_URL points at
 * a throwaway server, e.g.
 *   docker run -d --name t -e POSTGRES_PASSWORD=test -p 55621:5432 postgres:16
 *   BRIEFING_PG_URL=postgres://postgres:test@localhost:55621/postgres npx vitest run src/test/briefingLinksDb.test.ts
 * Each run makes (and drops) its own database. Fictional data only.
 */
import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import { readFileSync } from 'fs';
import { join } from 'path';
import pg from 'pg';
import { createLink, listLinks, openLink, publishCopy, revokeLink, copyProblem } from '../../api/_lib/briefingLinks.js';

const URL = process.env.BRIEFING_PG_URL;
const MIG = join(__dirname, '../../database/migrations');
const up = readFileSync(join(MIG, '025_briefing_team_links.up.sql'), 'utf8');
const down = readFileSync(join(MIG, '025_briefing_team_links.down.sql'), 'utf8');

const copy = (extra: Record<string, unknown> = {}, slides?: unknown[]) => ({
  v: 1, setting: 'ward', patientName: 'Ada Testcase', where: 'Ward 2, bed 4', builtAt: '2026-12-20T09:00:00.000Z',
  slides: slides ?? [
    { id: 'title', section: 'title', title: 'Ada Testcase', blocks: [], notes: [] },
    { id: 'medicines', section: 'medicines', title: 'Medicines', blocks: [{ kind: 'bullets', items: ['Ceftriaxone 1 g IV daily'] }], notes: ['Confirm the next dose is in stock'] },
  ],
  ...extra,
});
const staff = { id: 7, name: 'Dr Test Registrar' };

describe.skipIf(!URL)('team briefing links on a real Postgres', () => {
  let admin: pg.Client; let c: pg.Client; let dbName: string;
  const q = (sql: string, params?: unknown[]) => c.query(sql, params as any[]);

  beforeAll(async () => {
    admin = new pg.Client({ connectionString: URL }); await admin.connect();
    dbName = `briefing_t_${Date.now()}`;
    await admin.query(`CREATE DATABASE ${dbName}`);
    // Supabase's public API roles, so the REVOKE block is exercised.
    for (const r of ['anon', 'authenticated']) {
      const e = await admin.query(`SELECT 1 FROM pg_roles WHERE rolname = $1`, [r]);
      // The two DB test files run at once and may race to create it.
      if (!e.rows.length) await admin.query(`CREATE ROLE ${r} NOLOGIN`).catch((err) => { if (!['42710', '23505'].includes(err.code)) throw err; });
    }
    c = new pg.Client({ connectionString: URL.replace(/\/[^/]*$/, `/${dbName}`) }); await c.connect();
    await q(`CREATE TABLE admissions (id SERIAL PRIMARY KEY, patient_id INTEGER, admission_date TIMESTAMP, discharge_date TIMESTAMP, status VARCHAR(50))`);
    // Supabase grants new tables to its API roles by default; mimic that.
    await q(`ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON TABLES TO anon, authenticated`);
    await q(`GRANT USAGE ON SCHEMA public TO anon, authenticated`);
    await q(up);
    await q(up); // idempotent
    await q(`INSERT INTO admissions (patient_id, admission_date, status) VALUES (101, now() - interval '3 days', 'admitted')`);
  });
  afterAll(async () => {
    await c?.end();
    if (admin && dbName) { await admin.query(`DROP DATABASE IF EXISTS ${dbName}`); await admin.end(); }
  });

  it('the anonymous API roles cannot read or write any of the tables', async () => {
    for (const role of ['anon', 'authenticated']) {
      for (const t of ['patient_briefings', 'briefing_team_links', 'briefing_link_log']) {
        await q(`SET ROLE ${role}`);
        try {
          await expect(q(`SELECT * FROM ${t}`)).rejects.toThrow(/permission denied/);
          await expect(q(`INSERT INTO ${t} DEFAULT VALUES`)).rejects.toThrow(/permission denied/);
        } finally { await q(`RESET ROLE`); }
      }
    }
  });

  it('a correct PIN opens the copy; an unchanged copy is not sent again', async () => {
    const made = await createLink(q, { patientId: '101', label: 'Ward 2 nurses', pin: '4821', days: 7, copy: copy(), user: staff });
    expect(made).toMatchObject({ ok: true, ends_at_discharge: true });
    const opened: any = await openLink(q, { token: made.token, pin: '4821', ip: '10.0.0.1', ua: 'test' });
    expect(opened.ok).toBe(true);
    expect(opened.briefing.slides.map((s: any) => s.id)).toEqual(['title', 'medicines']);
    expect(opened.briefing.patientName).toBe('Ada Testcase');
    const again: any = await openLink(q, { token: made.token, pin: '4821', since: opened.published_at });
    expect(again).toMatchObject({ ok: true, unchanged: true });
  });

  it('only hashes are stored, and the staff list never returns them', async () => {
    const made = await createLink(q, { patientId: '101', label: 'Theatre nurses', pin: '1357', copy: copy(), user: staff });
    const row = (await q(`SELECT * FROM briefing_team_links WHERE id = $1`, [made.id])).rows[0];
    expect(JSON.stringify(row)).not.toContain(made.token);
    expect(row.pin_hash).not.toContain('1357');
    const list: any = await listLinks(q, '101');
    const shown = list.links.find((l: any) => l.id === made.id);
    expect(shown).toMatchObject({ label: 'Theatre nurses', status: 'active' });
    for (const k of ['token_hash', 'pin_hash', 'pin_salt']) expect(shown).not.toHaveProperty(k);
  });

  it('5 wrong PINs in a row lock the link for 15 minutes, and the lock counts against everyone', async () => {
    const made = await createLink(q, { patientId: '101', label: 'Lock test', pin: '2468', copy: copy(), user: staff });
    const tries: number[] = [];
    for (let i = 0; i < 4; i++) tries.push(((await openLink(q, { token: made.token, pin: '0000' })) as any).tries_left);
    expect(tries).toEqual([4, 3, 2, 1]);
    const fifth: any = await openLink(q, { token: made.token, pin: '0000' });
    expect(fifth.error).toBe('locked');
    const mins = (new Date(fifth.locked_until).getTime() - Date.now()) / 60000;
    expect(mins).toBeGreaterThan(14); expect(mins).toBeLessThanOrEqual(15);
    // Even the right PIN is refused while locked.
    expect(((await openLink(q, { token: made.token, pin: '2468' })) as any).error).toBe('locked');
    // After the lock passes, the right PIN works again with a fresh streak.
    await q(`UPDATE briefing_team_links SET locked_until = now() - interval '1 second' WHERE id = $1`, [made.id]);
    expect(((await openLink(q, { token: made.token, pin: '2468' })) as any).ok).toBe(true);
    expect(((await openLink(q, { token: made.token, pin: '9999' })) as any).tries_left).toBe(4);
  });

  it('15 wrong PINs in all withdraw the link; every refused attempt is still logged', async () => {
    const made = await createLink(q, { patientId: '101', label: 'Withdraw test', pin: '8642', copy: copy(), user: staff });
    let last: any;
    for (let i = 0; i < 15; i++) {
      last = await openLink(q, { token: made.token, pin: '1111' });
      if (last.error === 'locked') await q(`UPDATE briefing_team_links SET locked_until = NULL WHERE id = $1`, [made.id]);
    }
    expect(last.error).toBe('withdrawn');
    const row = (await q(`SELECT revoke_reason, failed_total FROM briefing_team_links WHERE id = $1`, [made.id])).rows[0];
    expect(row).toEqual({ revoke_reason: 'too_many_wrong_pins', failed_total: 15 });
    expect(((await openLink(q, { token: made.token, pin: '8642' })) as any).error).toBe('withdrawn');
    const logged = (await q(`SELECT outcome, count(*)::int AS n FROM briefing_link_log WHERE link_id = $1 GROUP BY outcome ORDER BY outcome`, [made.id])).rows;
    expect(logged.reduce((n: number, r: any) => n + r.n, 0)).toBe(16);
  });

  it('refuses junk, withdrawn, expired and ended links', async () => {
    expect(await openLink(q, { token: 'x'.repeat(43), pin: '1234' })).toEqual({ ok: false, error: 'invalid' });
    expect(await openLink(q, { token: 'short', pin: '1234' })).toEqual({ ok: false, error: 'invalid' });
    const junkLogged = (await q(`SELECT count(*)::int AS n FROM briefing_link_log WHERE link_id IS NULL AND outcome = 'invalid'`)).rows[0].n;
    expect(junkLogged).toBe(2);

    const w = await createLink(q, { patientId: '101', label: 'Withdrawn', pin: '1212', copy: copy(), user: staff });
    expect(await revokeLink(q, { id: w.id, user: staff })).toEqual({ ok: true });
    expect(((await openLink(q, { token: w.token, pin: '1212' })) as any).error).toBe('withdrawn');

    const e = await createLink(q, { patientId: '101', label: 'Expired', pin: '3434', copy: copy(), user: staff });
    await q(`UPDATE briefing_team_links SET expires_at = created_at - interval '1 minute' WHERE id = $1`, [e.id]);
    expect(((await openLink(q, { token: e.token, pin: '3434' })) as any).error).toBe('expired');

    // Discharge ends the link (the right PIN is still needed to learn that).
    await q(`INSERT INTO admissions (patient_id, admission_date, status) VALUES (202, now(), 'admitted')`);
    const d = await createLink(q, { patientId: '202', label: 'Discharge test', pin: '5656', copy: copy(), user: staff });
    expect(((await openLink(q, { token: d.token, pin: '5656' })) as any).ok).toBe(true);
    await q(`UPDATE admissions SET discharge_date = now(), status = 'discharged' WHERE patient_id = 202`);
    expect(((await openLink(q, { token: d.token, pin: '0000' })) as any).error).toBe('wrong_pin');
    expect(((await openLink(q, { token: d.token, pin: '5656' })) as any).error).toBe('ended');
    expect(((await listLinks(q, '202')) as any).links[0].status).toBe('ended');
    // Readmission is a new admission: the old link stays ended.
    await q(`INSERT INTO admissions (patient_id, admission_date, status) VALUES (202, now(), 'admitted')`);
    expect(((await openLink(q, { token: d.token, pin: '5656' })) as any).error).toBe('ended');
  });

  it('a clinic patient (not admitted) gets a link that ends only by expiry or withdrawal', async () => {
    const made = await createLink(q, { patientId: '303', label: 'Clinic nurse', pin: '7878', copy: copy({ outpatient: true }), user: staff });
    expect(made).toMatchObject({ ok: true, ends_at_discharge: false });
    expect(((await openLink(q, { token: made.token, pin: '7878' })) as any).briefing.outpatient).toBe(true);
  });

  it('publishing stores only a changed, photo-free, sensitive-free copy, and only while a link is live', async () => {
    expect(await publishCopy(q, { patientId: '404', copy: copy(), user: staff })).toEqual({ ok: true, stored: false, reason: 'no_links' });
    expect((await q(`SELECT 1 FROM patient_briefings WHERE patient_id = '404'`)).rows).toHaveLength(0);

    const made = await createLink(q, { patientId: '404', label: 'Publish test', pin: '9090', copy: copy(), user: staff });
    expect(((await publishCopy(q, { patientId: '404', copy: copy(), user: staff })) as any).stored).toBe(false); // unchanged
    const changed = copy({}, [
      { id: 'title', section: 'title', title: 'Ada Testcase', blocks: [], notes: [] },
      { id: 'medicines', section: 'medicines', title: 'Medicines', blocks: [{ kind: 'bullets', items: ['Ceftriaxone 1 g IV daily', 'Paracetamol 1 g oral 8 hourly'] }], notes: [] },
    ]);
    expect(((await publishCopy(q, { patientId: '404', copy: changed, user: staff })) as any).stored).toBe(true);
    const seen: any = await openLink(q, { token: made.token, pin: '9090' });
    expect(seen.briefing.slides[1].blocks[0].items).toHaveLength(2);

    const photo = copy({}, [{ id: 'p', section: 'photos', title: 'Photos', blocks: [{ kind: 'photos', photos: [{ src: 'data:image/png;base64,AAAA', caption: 'Day 1' }] }], notes: [] }]);
    expect(await publishCopy(q, { patientId: '404', copy: photo, user: staff })).toEqual({ ok: false, error: 'has_photos' });
    const hiv = copy({}, [{ id: 'd', section: 'diagnosis', title: 'Diagnosis', blocks: [{ kind: 'bullets', items: ['Retroviral disease on TLD'] }], notes: [] }]);
    expect(await publishCopy(q, { patientId: '404', copy: hiv, user: staff })).toEqual({ ok: false, error: 'sensitive' });
    const heading = copy({}, [{ id: 'd', section: 'labs', title: 'Labs', blocks: [{ kind: 'table', head: ['CD4', 'Date'], rows: [['350', '1 Dec']] }], notes: [] }]);
    expect(await publishCopy(q, { patientId: '404', copy: heading, user: staff })).toEqual({ ok: false, error: 'sensitive' });
    // Extra fields a device sends are not stored.
    await publishCopy(q, { patientId: '404', copy: { ...changed, where: 'Ward 3', ref: 'TST/0007', secret: 'x' }, user: staff });
    const stored = (await q(`SELECT copy FROM patient_briefings WHERE patient_id = '404'`)).rows[0].copy;
    expect(stored).not.toHaveProperty('secret'); expect(stored).not.toHaveProperty('ref');
  });

  it('refuses copies over 600 KB, links over 30 days and bad PINs', async () => {
    const big = copy({}, [{ id: 'b', section: 'course', title: 'Course', blocks: [{ kind: 'bullets', items: ['x'.repeat(620 * 1024)] }], notes: [] }]);
    expect(copyProblem(big)).toBe('too_large');
    expect(await createLink(q, { patientId: '101', label: 'Too long', pin: '1234', days: 31, copy: copy(), user: staff })).toEqual({ ok: false, error: 'bad_days' });
    expect(await createLink(q, { patientId: '101', label: 'Bad pin', pin: '12a4', copy: copy(), user: staff })).toEqual({ ok: false, error: 'bad_pin' });
    await expect(q(`INSERT INTO briefing_team_links (token_hash, pin_salt, pin_hash, patient_id, label, expires_at) VALUES ('h', 's', 'p', '1', 'x', now() + interval '31 days')`))
      .rejects.toThrow(/briefing_team_links_max_30_days/);
    await expect(q(`INSERT INTO patient_briefings (patient_id, copy, content_hash) VALUES ('big', $1, 'h')`, [JSON.stringify({ s: 'x'.repeat(620 * 1024) })]))
      .rejects.toThrow(/patient_briefings_copy_size/);
  });

  it('the attempt log is append-only', async () => {
    await expect(q(`UPDATE briefing_link_log SET outcome = 'opened'`)).rejects.toThrow(/append-only/);
    await expect(q(`DELETE FROM briefing_link_log`)).rejects.toThrow(/append-only/);
  });

  it('the down migration removes everything and the up migration runs again', async () => {
    await q(down);
    expect((await q(`SELECT to_regclass('briefing_team_links') AS t`)).rows[0].t).toBeNull();
    await q(up);
    expect((await q(`SELECT to_regclass('briefing_team_links') AS t`)).rows[0].t).toBe('briefing_team_links');
  });
});
