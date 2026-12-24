/**
 * Doctors and administrators browse every level's CME library (Surgery 1 to 4);
 * students and other staff still get only their own curriculum.
 *
 *   WOUND_PG_URL=postgres://postgres:test@localhost:55632/postgres npx vitest run src/test/libraryAdminBrowse.test.ts
 */
import { describe, it, expect, beforeAll, afterAll, vi } from 'vitest';
import { readFileSync } from 'fs';
import pg from 'pg';
import { LIBRARY, libraryBatchSql } from '../data/cme/library/librarySql';

const URL = process.env.WOUND_PG_URL;
const SCHEMA = 'library_admin_browse_test';

const db = vi.hoisted(() => ({ client: null as null | { query: (...a: unknown[]) => Promise<unknown> } }));
vi.mock('../../api/_lib/db.js', () => ({
  query: (...a: unknown[]) => db.client!.query(...a),
  getPool: () => ({ end: async () => {} }),
}));
vi.mock('../../api/_lib/presence.js', () => ({ touchLastSeen: () => {} }));

import handler, { LIBRARY_BROWSE_ROLES } from '../../api/learning-content.js';
import { signToken } from '../../api/_lib/auth.js';

function call(role: string, query: Record<string, string> = {}) {
  const req: any = {
    method: 'GET', query, body: undefined,
    headers: { authorization: `Bearer ${signToken({ id: 1, role, email: 'someone@example.test' })}` },
  };
  const res: any = {
    statusCode: 200, body: undefined as any,
    status(c: number) { this.statusCode = c; return this; },
    json(b: unknown) { this.body = b; return this; },
    setHeader() {}, end() { return this; },
  };
  return Promise.resolve(handler(req, res)).then(() => res);
}

const SURG4_ARTICLE = LIBRARY.find(m => m.category === 'SURG4' && m.batch === 26)!.id;

it('every doctor grade and the administrators browse every level (owner, 25 Dec 2026)', () => {
  expect([...LIBRARY_BROWSE_ROLES].sort()).toEqual([
    'admin', 'consultant', 'house_officer', 'junior_registrar', 'registrar', 'senior_registrar', 'super_admin',
  ]);
});

describe.skipIf(!URL)('CME library: administrator view (real Postgres)', () => {
  let client: pg.Client;

  beforeAll(async () => {
    client = new pg.Client({ connectionString: URL });
    await client.connect();
    await client.query(`DROP SCHEMA IF EXISTS ${SCHEMA} CASCADE; CREATE SCHEMA ${SCHEMA}`);
    await client.query(`SET search_path TO ${SCHEMA}, public`);
    await client.query('CREATE TABLE users (id SERIAL PRIMARY KEY)');
    await client.query(readFileSync('database/migrations/010_chamber_content.sql', 'utf8'));
    for (const [code, id] of new Map(LIBRARY.map(m => [m.category, m.categoryId]))) {
      await client.query(`INSERT INTO rotation_categories (id, name, code, level) VALUES ($1, $2, $3, $4)`,
        [id, `Surgery ${code.slice(-1)}`, code, `surgery_${code.slice(-1)}`]);
    }
    await client.query(`INSERT INTO level_curriculum (training_level, category_id)
      SELECT 'house_officer', id FROM rotation_categories WHERE code IN ('SURG1', 'SURG2')`);
    db.client = client as unknown as typeof db.client;
    // A Surgery 1 batch and a Surgery 4 batch.
    await client.query(libraryBatchSql(1));
    await client.query(libraryBatchSql(26));
  }, 120_000);

  afterAll(async () => {
    if (client) {
      await client.query(`DROP SCHEMA IF EXISTS ${SCHEMA} CASCADE`);
      await client.end();
    }
  });

  it('administrators and every doctor grade see Surgery 1 to 4', async () => {
    for (const role of ['admin', 'super_admin', 'consultant', 'senior_registrar', 'registrar', 'junior_registrar', 'house_officer']) {
      const r = await call(role);
      expect(r.statusCode).toBe(200);
      expect(r.body.browseAll).toBe(true);
      expect(r.body.categories.map((c: any) => c.code)).toEqual(['SURG1', 'SURG2', 'SURG3', 'SURG4']);
      const cats = new Set(r.body.articles.map((a: any) => a.category));
      expect(cats).toEqual(new Set(['Surgery 1', 'Surgery 4']));
    }
  });

  it('a house officer can open a Surgery 4 article with its 25 questions', async () => {
    const r = await call('house_officer', { action: 'article', id: SURG4_ARTICLE });
    expect(r.statusCode).toBe(200);
    expect(r.body.article.article.selfAssessment).toHaveLength(25);
  });

  it('other staff (nursing, pharmacy, medical officer) still get their own curriculum only', async () => {
    for (const role of ['nursing', 'pharmacy', 'medical_officer']) {
      const r = await call(role);
      expect(r.body.browseAll, role).toBe(false);
      expect(r.body.articles.every((a: any) => a.category !== 'Surgery 4'), role).toBe(true);
      expect((await call(role, { action: 'article', id: SURG4_ARTICLE })).statusCode, role).toBe(404);
    }
  });
});
