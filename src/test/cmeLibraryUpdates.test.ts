/**
 * The admin "CME updates" button (api/cme-library-updates.js): it runs the
 * committed batch scripts on the server so the owner no longer pastes them
 * into the Supabase editor.
 *
 * The file checks always run. The database checks need a throwaway Postgres:
 *   WOUND_PG_URL=postgres://postgres:test@localhost:55632/postgres npx vitest run src/test/cmeLibraryUpdates.test.ts
 */
import { describe, it, expect, beforeAll, afterAll, vi } from 'vitest';
import { readFileSync, readdirSync } from 'fs';
import pg from 'pg';
import { LIBRARY } from '../data/cme/library/librarySql';
import { WOUND_CARE_ENTRIES } from '../data/cme/wound';
import { woundArticleId } from '../data/cme/wound/librarySql';

const URL = process.env.WOUND_PG_URL;
const SCHEMA = 'cme_updates_test';

type Q = (...a: unknown[]) => Promise<any>;
const db = vi.hoisted(() => ({ client: null as null | { query: Q }, second: null as null | { query: Q } }));
vi.mock('../../api/_lib/db.js', () => ({
  query: (...a: unknown[]) => db.client!.query(...a),
  getPool: () => ({
    connect: async () => {
      const c = db.client as any;
      return { query: c.query.bind(c), on: c.on.bind(c), off: c.off.bind(c), release: () => {} };
    },
  }),
}));

// Sign-in records "last seen"; that write is not what these tests are about.
vi.mock('../../api/_lib/presence.js', () => ({ touchLastSeen: () => {} }));

import handler, { parseBatch, listBatches, applyBatch, CME_UPDATE_ROLES } from '../../api/cme-library-updates.js';
import { signToken } from '../../api/_lib/auth.js';

const DIR = 'database/content/library';

function call(method: string, role?: string, body?: unknown) {
  const req: any = { method, headers: {}, body, query: {} };
  if (role) req.headers.authorization = `Bearer ${signToken({ id: 1, role, email: 'admin@example.test' })}`;
  const res: any = {
    statusCode: 200, body: undefined as any, headers: {} as Record<string, unknown>,
    status(c: number) { this.statusCode = c; return this; },
    json(b: unknown) { this.body = b; return this; },
    setHeader(k: string, v: unknown) { this.headers[k] = v; },
    end() { return this; },
  };
  return Promise.resolve(handler(req, res)).then(() => res);
}

describe('CME library updates: reading the committed scripts', () => {
  const files = readdirSync(DIR).filter(f => /^batch-\d{2}\.sql$/.test(f));

  it('finds every committed batch script', () => {
    expect(listBatches().map(b => b.file)).toEqual([...files].sort());
  });

  it('reads every article of every script, with its id and content tag', () => {
    for (const f of files) {
      const sql = readFileSync(`${DIR}/${f}`, 'utf8');
      const blocks = (sql.match(/^DO \$cme\$/gm) || []).length;
      const arts = parseBatch(sql);
      expect(arts.length, f).toBe(blocks);
      for (const a of arts) {
        expect(a.tag, f).toMatch(/^deep:[0-9a-f]{12}$/);
        expect(a.title.length, f).toBeGreaterThan(3);
      }
      const n = Number(/\d+/.exec(f)![0]);
      const want = n === 0
        ? WOUND_CARE_ENTRIES.map(e => woundArticleId(e.key))
        : LIBRARY.filter(m => m.batch === n).map(m => m.id);
      expect(arts.map(a => a.id).sort(), f).toEqual([...want].sort());
    }
  });

  it('is limited to administrators', () => {
    expect(CME_UPDATE_ROLES).toEqual(['admin', 'super_admin']);
  });
});

describe('CME library updates: who may use it', () => {
  it('refuses a request with no sign-in', async () => {
    expect((await call('GET')).statusCode).toBe(401);
    expect((await call('POST', undefined, { batch: 1 })).statusCode).toBe(401);
  });

  it('refuses a consultant (only administrators may clear learners\' old answers)', async () => {
    const r = await call('POST', 'consultant', { batch: 1 });
    expect(r.statusCode).toBe(403);
  });

  it('refuses a batch number that is not a whole number', async () => {
    expect((await call('POST', 'admin', { batch: '../x' })).statusCode).toBe(400);
    expect((await call('POST', 'admin', { batch: -1 })).statusCode).toBe(400);
  });

  it('refuses a batch that has no script', async () => {
    const r = await applyBatch(99);
    expect(r.status).toBe(404);
  });
});

describe.skipIf(!URL)('CME library updates: applying a batch (real Postgres)', () => {
  let client: pg.Client;
  let other: pg.Client;

  beforeAll(async () => {
    client = new pg.Client({ connectionString: URL });
    other = new pg.Client({ connectionString: URL });
    await client.connect();
    await other.connect();
    await client.query(`DROP SCHEMA IF EXISTS ${SCHEMA} CASCADE; CREATE SCHEMA ${SCHEMA}`);
    await client.query(`SET search_path TO ${SCHEMA}, public`);
    await client.query('CREATE TABLE users (id SERIAL PRIMARY KEY)');
    await client.query(readFileSync('database/migrations/010_chamber_content.sql', 'utf8'));
    const cats = new Map(LIBRARY.map(m => [m.category, m.categoryId]));
    for (const [code, id] of cats) {
      await client.query(`INSERT INTO rotation_categories (id, name, code, level) VALUES ($1, $2, $3, $4)`,
        [id, code, code, `surgery_${code.slice(-1)}`]);
    }
    db.client = client as unknown as typeof db.client;
  }, 60_000);

  afterAll(async () => {
    if (client) {
      await client.query(`DROP SCHEMA IF EXISTS ${SCHEMA} CASCADE`);
      await client.end();
    }
    if (other) await other.end();
  });

  it('shows a batch as waiting, applies it, then shows it as applied', async () => {
    const before = (await call('GET', 'admin')).body.batches.find((b: any) => b.batch === 1);
    expect(before.done).toBe(false);
    expect(before.missing).toBe(before.articles);

    const r = await call('POST', 'super_admin', { batch: 1 });
    expect(r.statusCode, JSON.stringify(r.body)).toBe(200);
    expect(r.body.table).toHaveLength(8);
    for (const row of r.body.table) {
      expect(Number(row.questions)).toBe(25);
      expect(row.lecture_depth).toBe(true);
    }
    expect(r.body.notices.length).toBe(8);

    const after = (await call('GET', 'admin')).body.batches.find((b: any) => b.batch === 1);
    expect(after).toMatchObject({ done: true, current: 8, missing: 0 });
  }, 60_000);

  it('applying the same batch again changes nothing', async () => {
    const r = await call('POST', 'admin', { batch: 1 });
    expect(r.statusCode).toBe(200);
    expect(r.body.notices.every((n: string) => n.startsWith('Unchanged'))).toBe(true);
    for (const row of r.body.table) expect(Number(row.version)).toBe(1);
  }, 60_000);

  it('refuses to run while another update holds the lock, and changes nothing', async () => {
    await other.query('BEGIN');
    await other.query('SELECT pg_advisory_xact_lock(72411)');
    try {
      const r = await call('POST', 'admin', { batch: 2 });
      expect(r.statusCode).toBe(409);
      const n = await client.query(`SELECT COUNT(*)::int AS n FROM cme_articles WHERE id = ANY($1::uuid[])`,
        [LIBRARY.filter(m => m.batch === 2).map(m => m.id)]);
      expect(n.rows[0].n).toBe(0);
    } finally {
      await other.query('ROLLBACK');
    }
    // The failed run left the connection usable.
    const ok = await call('POST', 'admin', { batch: 2 });
    expect(ok.statusCode).toBe(200);
  }, 60_000);
});
