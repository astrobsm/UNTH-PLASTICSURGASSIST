/**
 * The wound care articles as an insert script for the CME library
 * (cme_articles and its child tables, migration 010).
 *
 * The unit modules read the articles straight from the code; the library reads
 * them from the database. Generating the script from the same objects keeps
 * the two copies identical. scripts/wound-cme-sql.ts writes the result to
 * database/content/wound_care_cme.sql, and a test fails if that file is stale.
 *
 * The script only adds. An article whose id already exists is skipped whole, so
 * running it twice changes nothing and learner progress is never touched. A
 * later correction to the text needs its own update script.
 *
 * The articles are tagged ALL_LEVELS_KEYWORD so the library shows them at
 * every level (api/learning-content.js). The category they are filed under
 * only satisfies the foreign key.
 */
import type { CMEArticle } from '../../../services/medicalTrainingService';
import { WOUND_CARE_ENTRIES } from './index';

// Where a lecture-depth rewrite exists, a NEW library row gets that version.
// (Rows already in the library are skipped by this script; changing them
// needs an update script.)
const DEEP = import.meta.glob<{ default: CMEArticle }>('../deep/articles/wc-*.ts', { eager: true });
export const libraryArticle = (key: string, base: CMEArticle): CMEArticle =>
  DEEP[`../deep/articles/${key}.ts`]?.default ?? base;

/** Must match ALL_LEVELS_KEYWORD in api/learning-content.js. */
export const ALL_LEVELS_KEYWORD = 'all_levels';

export const WOUND_TOPIC_ID = '7a1d0c4e-5b2f-4c3a-9e10-000000000100';
/** wc-1 → …0101, wc-6 → …0106. Fixed per key, never by position. */
export const woundArticleId = (key: string) => `7a1d0c4e-5b2f-4c3a-9e10-00000000010${key.replace('wc-', '')}`;

export const lit = (s: string | null | undefined) => (s == null ? 'NULL' : `'${String(s).replace(/'/g, "''")}'`);
const list = (items: string[]) => items.map(i => `- ${i}`).join('\n');
const words = (a: CMEArticle) => JSON.stringify(a).split(/\s+/).length;
/** Reading time as the library shows it. */
export const readingMinutes = (a: CMEArticle) => Math.max(10, Math.round(words(a) / 200));

/** The article body as the library stores it: one row per section, subsections as ### headings. */
export function librarySections(a: CMEArticle) {
  const rows: { type: string; title: string | null; content: string }[] = [
    { type: 'introduction', title: 'Overview', content: a.overview },
    { type: 'learning_objectives', title: 'Learning objectives', content: list(a.learningObjectives) },
  ];
  for (const s of a.sections) {
    const parts = [s.content.trim()];
    for (const sub of s.subsections || []) parts.push(`### ${sub.title}\n\n${sub.content.trim()}`);
    rows.push({ type: 'content', title: s.title, content: parts.join('\n\n') });
  }
  // The library has no section type for these two, so they are read as the
  // last two sections of the body.
  if (a.examTips.length) rows.push({ type: 'content', title: 'Exam tips', content: list(a.examTips) });
  if (a.commonMistakes.length) rows.push({ type: 'content', title: 'Common mistakes to avoid', content: list(a.commonMistakes) });
  rows.push({ type: 'key_points', title: 'Key points', content: list(a.keyPoints) });
  rows.push({ type: 'clinical_pearls', title: 'Clinical pearls', content: list(a.clinicalPearls) });
  return rows;
}

/** The INSERTs for an article's sections, references and questions (id is an SQL literal). */
export function childRowsSql(id: string, a: CMEArticle): string {
  const sections = librarySections(a)
    .map((s, n) => `      (${id}, '${s.type}', ${n + 1}, ${lit(s.title)}, ${lit(s.content)})`)
    .join(',\n');
  const refs = a.references.map((r, n) => `      (${id}, ${n + 1}, ${lit(r)})`).join(',\n');
  const qs = a.selfAssessment.map((q, n) => {
    const [oa, ob, oc, od, oe] = q.options;
    return `      (${id}, ${n + 1}, ${lit(q.question)}, ${lit(oa)}, ${lit(ob)}, ${lit(oc)}, ${lit(od)}, ${lit(oe ?? null)}, '${'ABCDE'[q.correctAnswer]}', ${lit(q.explanation)})`;
  }).join(',\n');
  return `    INSERT INTO article_sections (article_id, section_type, section_order, title, content) VALUES
${sections};
    INSERT INTO article_references (article_id, reference_number, citation) VALUES
${refs};
    INSERT INTO article_self_assessments (article_id, question_number, question_text, option_a, option_b,
                                          option_c, option_d, option_e, correct_option, explanation) VALUES
${qs};
`;
}

function articleSql({ key, article: a }: { key: string; article: CMEArticle }, i: number): string {
  const id = lit(woundArticleId(key));
  return `
  -- ${i + 1}. ${a.title}
  IF NOT EXISTS (SELECT 1 FROM cme_articles WHERE id = ${id}) THEN
    INSERT INTO cme_articles (id, topic_id, category_id, title, abstract, authors, cme_credits,
                              estimated_reading_minutes, difficulty_level, keywords)
    VALUES (${id}, ${lit(WOUND_TOPIC_ID)}, cat, ${lit(a.title)}, ${lit(a.overview)},
            'UNTH Department of Plastic Surgery', 1.0, ${readingMinutes(a)}, 'medium',
            ARRAY['${ALL_LEVELS_KEYWORD}', 'wound care']);
${childRowsSql(id, a)}    added := added + 1;
  END IF;
`;
}

export function woundLibrarySql(): string {
  const entries = WOUND_CARE_ENTRIES.map(e => ({ key: e.key, article: libraryArticle(e.key, e.article) }));
  const body = entries.map(articleSql).join('');
  if (body.includes('$wound$')) throw new Error('Article text contains the dollar-quote tag');
  return `-- ============================================================================
-- Wound care and chronic ulcers: CME articles for the CME library.
--
-- GENERATED from src/data/cme/wound by scripts/wound-cme-sql.ts. Do not edit
-- by hand; change the articles and regenerate.
--
-- Adds only. Each article is skipped if its id already exists, so running this
-- twice is harmless and no learner progress is touched. Tagged '${ALL_LEVELS_KEYWORD}' so
-- every level sees them (api/learning-content.js).
-- ============================================================================

BEGIN;

DO $wound$
DECLARE
  cat UUID;
  added INTEGER := 0;
BEGIN
  -- Filed under Surgery 2 if it exists, else the first active category. The
  -- category only satisfies the foreign key; the tag decides who sees them.
  SELECT id INTO cat FROM rotation_categories WHERE code = 'SURG2' AND is_active;
  IF cat IS NULL THEN
    SELECT id INTO cat FROM rotation_categories WHERE is_active ORDER BY level, code LIMIT 1;
  END IF;
  IF cat IS NULL THEN
    RAISE EXCEPTION 'No rotation categories found: the CME library (migration 010) is not installed';
  END IF;

  INSERT INTO topics (id, category_id, name, description, order_index)
  VALUES (${lit(WOUND_TOPIC_ID)}, cat, 'Wound Care and Chronic Ulcers',
          'Wound care, wound classification, chronic leg ulcers, ulcer phases and time in wound healing', 0)
  ON CONFLICT (id) DO NOTHING;
${body}
  RAISE NOTICE 'Wound care CME: % article(s) added, % already present', added, ${entries.length} - added;
END
$wound$;

COMMIT;
`;
}
