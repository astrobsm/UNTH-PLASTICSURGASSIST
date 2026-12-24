/**
 * The wound care library script against a real Postgres with the CME library
 * schema (migration 010), and the library queries that must show the articles
 * at every level. Skipped unless WOUND_PG_URL points at a throwaway database:
 *
 *   docker run -d --name unth-wound-pg16 -e POSTGRES_PASSWORD=test -p 55631:5432 postgres:16
 *   WOUND_PG_URL=postgres://postgres:test@localhost:55631/postgres npx vitest run src/test/woundCmeLibraryDb.test.ts
 */
import { describe, it, expect, beforeAll, afterAll, vi } from 'vitest';
import { readFileSync } from 'fs';
import pg from 'pg';
import { woundLibrarySql, woundArticleId, libraryArticle } from '../data/cme/wound/librarySql';
import { WOUND_CARE_ENTRIES } from '../data/cme/wound';

// What the script inserts: the lecture-depth version where one exists.
const LIB = WOUND_CARE_ENTRIES.map(e => ({ key: e.key, article: libraryArticle(e.key, e.article) }));
const N = LIB.length;

const URL = process.env.WOUND_PG_URL;

// The library code's queries go through this test's own connection (the app's
// pool insists on SSL, which a local server does not offer).
const db = vi.hoisted(() => ({ client: null as null | { query: (...a: unknown[]) => Promise<unknown> } }));
vi.mock('../../api/_lib/db.js', () => ({
  query: (...a: unknown[]) => db.client!.query(...a),
  getPool: () => ({ end: async () => {} }),
}));
const SCHEMA = 'wound_cme_test';

describe.skipIf(!URL)('wound care CME library script (real Postgres)', () => {
  let client: pg.Client;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let lc: any;

  beforeAll(async () => {
    client = new pg.Client({ connectionString: URL });
    await client.connect();
    await client.query(`DROP SCHEMA IF EXISTS ${SCHEMA} CASCADE; CREATE SCHEMA ${SCHEMA}`);
    await client.query(`SET search_path TO ${SCHEMA}, public`);
    await client.query('CREATE TABLE users (id SERIAL PRIMARY KEY)');
    await client.query(readFileSync('database/migrations/010_chamber_content.sql', 'utf8'));
    await client.query(`
      INSERT INTO rotation_categories (name, code, level) VALUES
        ('Surgery 1', 'SURG1', 'surgery_1'), ('Surgery 2', 'SURG2', 'surgery_2'),
        ('Surgery 3', 'SURG3', 'surgery_3'), ('Surgery 4', 'SURG4', 'surgery_4');
      INSERT INTO level_curriculum (training_level, category_id)
        SELECT k, c.id FROM (VALUES ('house_officer','SURG1'), ('house_officer','SURG2'),
          ('junior_registrar','SURG2'), ('junior_registrar','SURG3'), ('registrar','SURG3'),
          ('senior_registrar','SURG3'), ('senior_registrar','SURG4'),
          ('student_surgery_4','SURG4')) v(k, code)
        JOIN rotation_categories c ON c.code = v.code;
      -- An ordinary article at Surgery 4 only, which other levels must NOT see.
      INSERT INTO topics (id, category_id, name) SELECT '11111111-1111-4111-8111-111111111111', id, 'Other' FROM rotation_categories WHERE code = 'SURG4';
      INSERT INTO cme_articles (id, topic_id, category_id, title)
        SELECT '22222222-2222-4222-8222-222222222222', '11111111-1111-4111-8111-111111111111', id, 'Surgery 4 only' FROM rotation_categories WHERE code = 'SURG4';
    `);
    db.client = client as unknown as typeof db.client;
    lc = await import('../../api/learning-content.js');
  }, 60_000);

  afterAll(async () => {
    if (client) {
      await client.query(`DROP SCHEMA IF EXISTS ${SCHEMA} CASCADE`);
      await client.end();
    }
  });

  it('inserts the five articles with their sections, references and questions', async () => {
    await client.query(woundLibrarySql());
    const r = (await client.query(`
      SELECT (SELECT COUNT(*) FROM cme_articles WHERE 'all_levels' = ANY(keywords))::int AS articles,
             (SELECT COUNT(*) FROM article_self_assessments sa JOIN cme_articles a ON a.id = sa.article_id
               WHERE 'all_levels' = ANY(a.keywords))::int AS questions,
             (SELECT COUNT(*) FROM article_references ar JOIN cme_articles a ON a.id = ar.article_id
               WHERE 'all_levels' = ANY(a.keywords))::int AS refs`)).rows[0];
    expect(r.articles).toBe(N);
    expect(r.questions).toBe(LIB.reduce((n, e) => n + e.article.selfAssessment.length, 0));
    expect(r.refs).toBe(LIB.reduce((n, e) => n + e.article.references.length, 0));
  });

  it('running it again adds nothing', async () => {
    const before = (await client.query('SELECT COUNT(*)::int AS n FROM article_sections')).rows[0].n;
    await client.query(woundLibrarySql());
    expect((await client.query('SELECT COUNT(*)::int AS n FROM cme_articles')).rows[0].n).toBe(N + 1);
    expect((await client.query('SELECT COUNT(*)::int AS n FROM article_sections')).rows[0].n).toBe(before);
  });

  it.each(['house_officer', 'junior_resident', 'senior_resident', 'surgery_4'])('%s sees every wound article, once each', async (level) => {
    const cats = await lc.categoriesFor(level);
    expect(cats.length).toBeGreaterThan(0);
    const list = await lc.articlesFor(cats, 'user', 1);
    const wound = list.filter((a: { id: string }) => a.id.startsWith('7a1d0c4e'));
    expect(wound.map((a: { title: string }) => a.title).sort()).toEqual(LIB.map(e => e.article.title).sort());
    const counts = await lc.countsFor(cats);
    expect(counts.articles).toBe(list.length);
  });

  it('other articles stay at their own level', async () => {
    const ho = await lc.articlesFor(await lc.categoriesFor('house_officer'), 'user', 1);
    expect(ho.some((a: { title: string }) => a.title === 'Surgery 4 only')).toBe(false);
    const sr = await lc.articlesFor(await lc.categoriesFor('senior_resident'), 'user', 1);
    expect(sr.some((a: { title: string }) => a.title === 'Surgery 4 only')).toBe(true);
  });

  it('opens in the reader with every section, the questions and the right answers', async () => {
    const cats = await lc.categoriesFor('house_officer');
    const src = LIB.find(e => e.key === 'wc-3')!.article;
    const out = await lc.fullArticle(woundArticleId('wc-3'), cats, 'user', 1);
    const a = out.article.article;
    expect(a.title).toBe(src.title);
    expect(a.overview).toBe(src.overview);
    expect(a.learningObjectives).toEqual(src.learningObjectives);
    expect(a.keyPoints).toEqual(src.keyPoints);
    expect(a.clinicalPearls).toEqual(src.clinicalPearls);
    expect(a.sections.map((s: { title: string }) => s.title)).toEqual([
      ...src.sections.map(s => s.title), 'Exam tips', 'Common mistakes to avoid',
    ]);
    const withSubs = src.sections.findIndex(x => x.subsections?.length);
    expect(a.sections[withSubs].content).toContain(`### ${src.sections[withSubs].subsections![0].title}`);
    expect(a.references).toEqual(src.references);
    expect(a.selfAssessment.map((q: { options: string[]; correctAnswer: number }) => q.options[q.correctAnswer]))
      .toEqual(src.selfAssessment.map(q => q.options[q.correctAnswer]));
  });
});
