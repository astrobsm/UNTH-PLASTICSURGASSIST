/**
 * Lecture-depth rewrites of the CME library (the 257 articles imported from
 * CHAMBER, plus the wound care articles) as owner-run UPDATE scripts.
 *
 * The library lives in the database (migration 010), so a rewrite in code
 * reaches readers only when its script is run in the Supabase SQL editor.
 * scripts/library-cme-sql.ts writes one script per batch to
 * database/content/library/, and a test fails if any of them is stale.
 *
 * Batch 0 is the wound care section, whose rewrites live in
 * src/data/cme/deep/articles/wc-*.ts. Batches 1–33 are the imported articles,
 * numbered in manifest.json and rewritten in ./articles/<article id>.ts.
 *
 * What a script does to each article, in one transaction:
 *   - Already holding this exact text (its 'deep:<hash>' keyword matches):
 *     nothing. Running a script twice never touches learners' new answers.
 *   - Present with older text: replaced. The owner decided (24 Dec 2026) that
 *     learners' answers to the OLD questions are cleared. Reading progress,
 *     completion, recorded scores and credits stay on learner_article_progress.
 *     current_section_id is cleared first, because it references
 *     article_sections with no cascade and would block the delete.
 *   - Missing: inserted, with its topic if the topic is missing too.
 *     The Surgery 4 articles are missing from a database imported once (their
 *     topics come from later seed files), so this also fills that gap.
 *   - Its category missing: skipped with a notice.
 *
 * NOT imported by the app: the library is read from the database.
 */
import type { CMEArticle } from '../../../services/medicalTrainingService';
import manifest from './manifest.json';
import { WOUND_CARE_ENTRIES } from '../wound';
import { ALL_LEVELS_KEYWORD, WOUND_TOPIC_ID, childRowsSql, libraryArticle, lit, readingMinutes, woundArticleId } from '../wound/librarySql';

export interface LibraryManifestEntry {
  id: string; category: string; categoryId: string; topicId: string; topic: string;
  title: string; subtitle: string | null; difficulty: string; credits: number; authors: string | null; batch: number;
  /** A duplicate of another article in the same category: it gets that article's lecture (owner, 24 Dec 2026). */
  sharesWith?: string;
}
interface TopicRow { id: string; categoryId: string; name: string; description: string | null; orderIndex: number | null }

export const LIBRARY: LibraryManifestEntry[] = manifest.articles as LibraryManifestEntry[];
const TOPICS = new Map((manifest.topics as TopicRow[]).map(t => [t.id, t]));
export const LAST_BATCH = Math.max(...LIBRARY.map(a => a.batch));

const FILES = import.meta.glob<{ default: CMEArticle }>('./articles/*.ts', { eager: true });
const SHARES = new Map(LIBRARY.filter(m => m.sharesWith).map(m => [m.id, m.sharesWith!]));
/**
 * The rewrite of a library article, or undefined while it has none. A
 * duplicate (manifest sharesWith) gets the lecture written for the article it
 * duplicates: the owner chose one shared lecture over near-identical copies.
 */
export const libraryRewrite = (id: string): CMEArticle | undefined =>
  FILES[`./articles/${id}.ts`]?.default ?? (SHARES.has(id) ? FILES[`./articles/${SHARES.get(id)}.ts`]?.default : undefined);
export const libraryRewriteIds = () => Object.keys(FILES).map(p => p.replace(/^.*\/|\.ts$/g, '')).sort();

/** A short, stable fingerprint of an article's text (FNV-1a, two seeds). */
export function contentHash(a: CMEArticle): string {
  const s = JSON.stringify(a);
  const fnv = (seed: number) => {
    let h = seed >>> 0;
    for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; }
    return h.toString(16).padStart(8, '0');
  };
  return fnv(0x811c9dc5) + fnv(0x01000193).slice(0, 4);
}

interface Entry {
  id: string; article: CMEArticle;
  /** SQL expression for the category of a NEW row; NULL when this database lacks it. */
  category: string;
  topic: { id: string; category: string; name: string; description: string | null; orderIndex: number };
  insert: { subtitle: string | null; authors: string; credits: number; difficulty: string; keywords: string[] };
}

/** The category if this database has it, else NULL. */
const catById = (id: string) => `(SELECT id FROM rotation_categories WHERE id = ${lit(id)})`;

function batchEntries(batch: number): Entry[] {
  if (batch === 0) {
    const cat = `(SELECT id FROM rotation_categories WHERE code = 'SURG2')`;
    return WOUND_CARE_ENTRIES.map(e => ({
      id: woundArticleId(e.key), article: libraryArticle(e.key, e.article), category: cat,
      topic: { id: WOUND_TOPIC_ID, category: cat, name: 'Wound Care and Chronic Ulcers',
        description: 'Wound care, wound classification, chronic leg ulcers, ulcer phases and time in wound healing', orderIndex: 0 },
      insert: { subtitle: null, authors: 'UNTH Department of Plastic Surgery', credits: 1.0, difficulty: 'medium', keywords: [ALL_LEVELS_KEYWORD, 'wound care'] },
    }));
  }
  return LIBRARY.filter(m => m.batch === batch).map(m => {
    const article = libraryRewrite(m.id);
    if (!article) throw new Error(`Batch ${batch}: ${m.id} ("${m.title}") has no rewrite yet`);
    const t = TOPICS.get(m.topicId);
    return {
      id: m.id, article, category: catById(m.categoryId),
      topic: { id: m.topicId, category: catById(t?.categoryId ?? m.categoryId), name: t?.name ?? m.topic, description: t?.description ?? null, orderIndex: t?.orderIndex ?? 0 },
      insert: { subtitle: m.subtitle, authors: m.authors || 'UNTH Surgery Department', credits: m.credits || 1.0, difficulty: m.difficulty || 'medium', keywords: [] },
    };
  });
}

/** True when every article in the batch has its rewrite. */
export const batchReady = (batch: number) =>
  batch === 0 || LIBRARY.filter(m => m.batch === batch).every(m => libraryRewrite(m.id));

const TAG = '$cme$';

function entrySql(e: Entry, i: number): string {
  const id = lit(e.id), a = e.article, hash = `deep:${contentHash(a)}`;
  const arr = (xs: string[]) => (xs.length ? `ARRAY[${xs.map(lit).join(', ')}]::text[]` : `'{}'::text[]`);
  return `
-- ${i + 1}. ${a.title}
DO ${TAG}
DECLARE
  fresh BOOLEAN;
  cleared INTEGER;
BEGIN
  IF EXISTS (SELECT 1 FROM cme_articles WHERE id = ${id} AND keywords @> ARRAY[${lit(hash)}]::text[]) THEN
    RAISE NOTICE 'Unchanged (already current): %', ${lit(a.title)};
    RETURN;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM cme_articles WHERE id = ${id}) AND ${e.category} IS NULL THEN
    RAISE NOTICE 'Skipped (its category is not in this database): %', ${lit(a.title)};
    RETURN;
  END IF;

  INSERT INTO topics (id, category_id, name, description, order_index)
  SELECT ${lit(e.topic.id)}, ${e.topic.category}, ${lit(e.topic.name)}, ${lit(e.topic.description)}, ${e.topic.orderIndex}
  WHERE NOT EXISTS (SELECT 1 FROM cme_articles WHERE id = ${id})
  ON CONFLICT DO NOTHING;
  INSERT INTO cme_articles (id, topic_id, category_id, title, subtitle, authors, cme_credits, difficulty_level, keywords)
  VALUES (${id}, ${lit(e.topic.id)}, ${e.category}, ${lit(a.title)}, ${lit(e.insert.subtitle)}, ${lit(e.insert.authors)},
          ${e.insert.credits}, ${lit(e.insert.difficulty)}, ${arr(e.insert.keywords)})
  ON CONFLICT (id) DO NOTHING;
  fresh := FOUND;

  SELECT COUNT(*) INTO cleared FROM learner_assessment_answers
   WHERE question_id IN (SELECT id FROM article_self_assessments WHERE article_id = ${id});
  UPDATE learner_article_progress SET current_section_id = NULL
   WHERE article_id = ${id} AND current_section_id IS NOT NULL;
  DELETE FROM learner_assessment_answers
   WHERE question_id IN (SELECT id FROM article_self_assessments WHERE article_id = ${id});
  DELETE FROM article_self_assessments WHERE article_id = ${id};
  DELETE FROM article_sections WHERE article_id = ${id};
  DELETE FROM article_references WHERE article_id = ${id};

  UPDATE cme_articles SET
    title = ${lit(a.title)},
    abstract = ${lit(a.overview)},
    estimated_reading_minutes = ${readingMinutes(a)},
    version = CASE WHEN fresh THEN 1 ELSE COALESCE(version, 1) + 1 END,
    keywords = ARRAY(SELECT k FROM unnest(COALESCE(keywords, '{}'::text[])) k WHERE k NOT LIKE 'deep:%') || ARRAY[${lit(hash)}]::text[],
    updated_at = CURRENT_TIMESTAMP
  WHERE id = ${id};
${childRowsSql(id, a)}
  IF fresh THEN
    RAISE NOTICE 'Added: %', ${lit(a.title)};
  ELSE
    RAISE NOTICE 'Replaced: % (% old answer(s) cleared)', ${lit(a.title)}, cleared;
  END IF;
END
${TAG};
`;
}

export function libraryBatchSql(batch: number): string {
  const entries = batchEntries(batch);
  const body = entries.map(entrySql).join('');
  if (entries.some(e => JSON.stringify(e.article).includes(TAG))) throw new Error('Article text contains the dollar-quote tag');
  const label = batch === 0 ? 'wound care section' : `batch ${batch} of ${LAST_BATCH}`;
  const ids = entries.map(e => lit(e.id)).join(', ');
  return `-- ============================================================================
-- CME library: lecture-depth articles, ${label} (${entries.length} article(s)).
--
-- GENERATED by scripts/library-cme-sql.ts from src/data/cme. Do not edit by
-- hand; change the articles and regenerate.
--
-- Run the whole file once in the Supabase SQL editor. For each article:
--   * already current             -> left alone (safe to run again)
--   * present with the old text   -> replaced; learners' answers to the OLD
--                                    questions are cleared, while reading
--                                    progress, completion and scores are kept
--   * missing                     -> added
-- All or nothing: if any statement fails, nothing changes.
-- The table at the end shows each article's state afterwards.
-- ============================================================================

BEGIN;
${body}
COMMIT;

SELECT a.title,
       (SELECT COUNT(*) FROM article_sections s WHERE s.article_id = a.id) AS sections,
       (SELECT COUNT(*) FROM article_self_assessments q WHERE q.article_id = a.id) AS questions,
       a.version,
       EXISTS (SELECT 1 FROM unnest(a.keywords) k WHERE k LIKE 'deep:%') AS lecture_depth
  FROM cme_articles a
 WHERE a.id IN (${ids})
 ORDER BY a.title;
`;
}

export const batchFileName = (batch: number) => `batch-${String(batch).padStart(2, '0')}.sql`;
