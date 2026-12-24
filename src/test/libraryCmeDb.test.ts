/**
 * The CME library update scripts against a real Postgres with the library
 * schema (migration 010). Skipped unless WOUND_PG_URL points at a throwaway
 * database:
 *
 *   docker run -d --name unth-wound-pg16 -e POSTGRES_PASSWORD=test -p 55631:5432 postgres:16
 *   WOUND_PG_URL=postgres://postgres:test@localhost:55631/postgres npx vitest run src/test/libraryCmeDb.test.ts
 *
 * What matters: an old article is replaced, learners' answers to its old
 * questions are cleared (owner's decision, 24 Dec 2026) but their progress and
 * scores stay, running a script twice never touches answers to the new
 * questions, and a missing article (and its topic) is added.
 */
import { describe, it, expect, beforeAll, afterAll, vi } from 'vitest';
import { readFileSync } from 'fs';
import pg from 'pg';
import { LAST_BATCH, LIBRARY, batchReady, libraryBatchSql, libraryRewrite } from '../data/cme/library/librarySql';
import { WOUND_CARE_ENTRIES } from '../data/cme/wound';
import { libraryArticle, woundArticleId, woundLibrarySql } from '../data/cme/wound/librarySql';

const URL = process.env.WOUND_PG_URL;
const SCHEMA = 'library_cme_test';

const db = vi.hoisted(() => ({ client: null as null | { query: (...a: unknown[]) => Promise<unknown> } }));
vi.mock('../../api/_lib/db.js', () => ({
  query: (...a: unknown[]) => db.client!.query(...a),
  getPool: () => ({ end: async () => {} }),
}));

const WC1 = woundArticleId('wc-1');
const OLD_WC1 = WOUND_CARE_ENTRIES.find(e => e.key === 'wc-1')!.article;
const NEW_WC1 = libraryArticle('wc-1', OLD_WC1);

describe.skipIf(!URL)('CME library update scripts (real Postgres)', () => {
  let client: pg.Client;
  const one = async (sql: string, p: unknown[] = []) => (await client.query(sql, p)).rows[0];

  beforeAll(async () => {
    client = new pg.Client({ connectionString: URL });
    await client.connect();
    await client.query(`DROP SCHEMA IF EXISTS ${SCHEMA} CASCADE; CREATE SCHEMA ${SCHEMA}`);
    await client.query(`SET search_path TO ${SCHEMA}, public`);
    await client.query('CREATE TABLE users (id SERIAL PRIMARY KEY)');
    await client.query(readFileSync('database/migrations/010_chamber_content.sql', 'utf8'));
    // The categories with the ids the manifest carries, as the import made them.
    const cats = new Map(LIBRARY.map(m => [m.category, m.categoryId]));
    for (const [code, id] of cats) {
      await client.query(`INSERT INTO rotation_categories (id, name, code, level) VALUES ($1, $2, $3, $4)`,
        [id, code, code, `surgery_${code.slice(-1)}`]);
    }
    await client.query(`INSERT INTO level_curriculum (training_level, category_id)
      SELECT 'house_officer', id FROM rotation_categories WHERE code IN ('SURG1', 'SURG2')`);
    db.client = client as unknown as typeof db.client;
  }, 60_000);

  afterAll(async () => {
    if (client) {
      await client.query(`DROP SCHEMA IF EXISTS ${SCHEMA} CASCADE`);
      await client.end();
    }
  });

  it('replaces an old article, clearing old answers but keeping progress and score', async () => {
    // Old wc-1 with its short text, a learner part-way through it with a score.
    await client.query(woundLibrarySql());
    await client.query(`DELETE FROM cme_articles WHERE id <> $1`, [WC1]);
    await client.query(`DELETE FROM article_self_assessments WHERE article_id = $1`, [WC1]);
    await client.query(`INSERT INTO article_self_assessments (article_id, question_number, question_text, option_a, option_b, option_c, option_d, correct_option, explanation)
      VALUES ($1, 1, 'Old question', 'a', 'b', 'c', 'd', 'A', 'Old explanation')`, [WC1]);
    const sec = await one(`SELECT id FROM article_sections WHERE article_id = $1 ORDER BY section_order LIMIT 1`, [WC1]);
    const prog = await one(`INSERT INTO learner_article_progress (learner_kind, learner_id, article_id, reading_completed, current_section_id, assessment_score, is_fully_completed, cme_credits_earned)
      VALUES ('user', 7, $1, true, $2, 80, true, 1.0) RETURNING id`, [WC1, sec.id]);
    const q = await one(`SELECT id FROM article_self_assessments WHERE article_id = $1`, [WC1]);
    await client.query(`INSERT INTO learner_assessment_answers (progress_id, question_id, selected_option, is_correct) VALUES ($1, $2, 'A', true)`, [prog.id, q.id]);

    await client.query(libraryBatchSql(0));

    const a = await one(`SELECT title, version, keywords FROM cme_articles WHERE id = $1`, [WC1]);
    expect(a.title).toBe(NEW_WC1.title);
    expect(a.version).toBe(2);
    expect(a.keywords).toContain('all_levels');
    expect(a.keywords.some((k: string) => k.startsWith('deep:'))).toBe(true);
    expect((await one(`SELECT COUNT(*)::int n FROM article_self_assessments WHERE article_id = $1`, [WC1])).n).toBe(25);
    expect((await one(`SELECT COUNT(*)::int n FROM learner_assessment_answers`)).n).toBe(0);
    const p = await one(`SELECT reading_completed, current_section_id, assessment_score::float s, is_fully_completed, cme_credits_earned::float c FROM learner_article_progress WHERE id = $1`, [prog.id]);
    expect(p).toEqual({ reading_completed: true, current_section_id: null, s: 80, is_fully_completed: true, c: 1 });
  });

  it('adds the wound articles that were missing', async () => {
    const n = (await one(`SELECT COUNT(*)::int n FROM cme_articles WHERE 'all_levels' = ANY(keywords)`)).n;
    expect(n).toBe(WOUND_CARE_ENTRIES.length);
  });

  it('running it again leaves answers to the new questions alone', async () => {
    const prog = await one(`SELECT id FROM learner_article_progress LIMIT 1`);
    const q = await one(`SELECT id FROM article_self_assessments WHERE article_id = $1 AND question_number = 1`, [WC1]);
    await client.query(`INSERT INTO learner_assessment_answers (progress_id, question_id, selected_option, is_correct) VALUES ($1, $2, 'B', false)`, [prog.id, q.id]);
    await client.query(libraryBatchSql(0));
    expect((await one(`SELECT COUNT(*)::int n FROM learner_assessment_answers`)).n).toBe(1);
    expect((await one(`SELECT version FROM cme_articles WHERE id = $1`, [WC1])).version).toBe(2);
  });

  it('opens in the library reader with 25 five-option questions', async () => {
    const lc = await import('../../api/learning-content.js');
    const cats = await lc.categoriesFor('house_officer');
    const out = await lc.fullArticle(WC1, cats, 'user', 7);
    expect(out.article.article.title).toBe(NEW_WC1.title);
    expect(out.article.article.selfAssessment).toHaveLength(25);
    expect(out.article.article.selfAssessment.every((x: { options: string[] }) => x.options.length === 5)).toBe(true);
  });

  const ready = Array.from({ length: LAST_BATCH }, (_, i) => i + 1).filter(batchReady);
  it.each(ready)('batch %i adds its articles, with their topics, to a database that lacks them', async (b) => {
    await client.query(libraryBatchSql(b));
    for (const m of LIBRARY.filter(x => x.batch === b)) {
      const r = await one(`SELECT a.title, (SELECT COUNT(*)::int FROM article_self_assessments s WHERE s.article_id = a.id) q
        FROM cme_articles a JOIN topics t ON t.id = a.topic_id WHERE a.id = $1`, [m.id]);
      expect(r).toEqual({ title: libraryRewrite(m.id)!.title, q: 25 });
    }
  });

  it('skips an article whose category this database does not have', async () => {
    if (!ready.length) return;
    const m = LIBRARY.find(x => x.batch === ready[0])!;
    await client.query(`DELETE FROM cme_articles WHERE category_id = $1`, [m.categoryId]);
    await client.query(`DELETE FROM topics WHERE category_id = $1`, [m.categoryId]);
    await client.query(`DELETE FROM level_curriculum WHERE category_id = $1`, [m.categoryId]);
    await client.query(`DELETE FROM rotation_categories WHERE id = $1`, [m.categoryId]);
    await client.query(libraryBatchSql(ready[0]));
    expect((await one(`SELECT COUNT(*)::int n FROM cme_articles WHERE id = $1`, [m.id])).n).toBe(0);
  });
});
