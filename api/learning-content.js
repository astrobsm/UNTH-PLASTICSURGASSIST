// ============================================================================
// What this learner is supposed to read, and be tested on.
//
// The CHAMBER import put 8,963 questions and 257 CME articles in this database,
// every one scoped to a rotation category, and level_curriculum already says
// which categories each level covers. Nothing read either. The content was
// present, mapped, and unreachable.
//
// This is the half that was missing: given whoever is asking, work out their
// level, turn that into a set of categories, and serve the articles and
// questions for it — with their own progress attached, so a learner opens the
// module and sees where they are rather than a list they have to search.
//
// One route for both kinds of learner. A student on Surgery 2 and a house
// officer read from the same library against different curricula; two endpoints
// would be two places for that mapping to drift.
// ============================================================================

import { query } from './_lib/db.js';
import { cors, authenticateRequest } from './_lib/auth.js';
import { normalizeLevel, getRequirements } from './_lib/traineeScoring.js';
import {
  drawQuestions, newDrawSeed, shuffleRow, toOriginalLetter, toDisplayedLetter, ensureCbtPapers, normaliseStem,
} from './_lib/questionDraw.js';

export default async function handler(req, res) {
  if (cors(req, res)) return;

  if (req.method !== 'GET' && req.method !== 'POST') {
    res.setHeader('Allow', ['GET', 'POST']);
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const auth = authenticateRequest(req, { allowStudents: true });
  if (!auth.authenticated) {
    return res.status(auth.status || 401).json({ error: 'Unauthorized', message: auth.error });
  }

  const isStudent = auth.user.sub_type === 'student' || auth.user.role === 'student';
  const learnerKind = isStudent ? 'student' : 'user';
  const learnerId = auth.user.id;

  try {
    const level = await levelFor(auth.user, isStudent);

    // A student who has not said which posting they are on gets no curriculum
    // rather than a guessed one. Handing a Surgery 1 student the Surgery 4
    // reading list is worse than showing nothing, because nothing prompts and
    // a wrong list does not.
    if (!level) {
      return res.status(200).json({
        levelKnown: false,
        needsLevel: true,
        message: 'Choose your surgery posting to see the material for it.',
        options: await surgeryLevels(),
      });
    }

    const categories = await categoriesFor(level);
    // What this person may open. Students read their own posting; the roles in
    // LIBRARY_BROWSE_ROLES browse every level's library (Surgery 1-4). Tests
    // and CBT papers stay on each person's own curriculum.
    const browseAll = !isStudent && LIBRARY_BROWSE_ROLES.includes(auth.user.role);
    const readable = browseAll ? await allCategories() : categories;
    const { action } = req.query;

    if (req.method === 'POST') {
      if (action !== 'submit-test') {
        return res.status(400).json({ error: 'Unknown action' });
      }
      return res.status(200).json(
        await markTest(req.body || {}, { learnerKind, learnerId, level, categories }),
      );
    }

    if (action === 'questions') {
      return res.status(200).json(await questionSet(req, categories, { learnerKind, learnerId }));
    }

    if (action === 'cbt-paper') {
      const paper = await cbtPaper(req, categories, { learnerKind, learnerId, level });
      return paper ? res.status(200).json(paper) : res.status(404).json({ error: 'No question bank at your level yet' });
    }

    if (action === 'article') {
      const article = await fullArticle(req.query.id, readable, learnerKind, learnerId);
      if (!article) {
        // Either it does not exist or it is not on this learner's curriculum.
        // Said the same way for both, so the endpoint cannot be used to
        // enumerate what exists at other levels.
        return res.status(404).json({ error: 'Article not found at your level' });
      }
      return res.status(200).json(article);
    }

    const [articles, counts] = await Promise.all([
      articlesFor(readable, learnerKind, learnerId),
      countsFor(readable),
    ]);

    return res.status(200).json({
      levelKnown: true,
      level,
      browseAll,
      categories: readable,
      requirements: getRequirements(isStudent ? `student_${level}` : level),
      totals: counts,
      articles,
    });
  } catch (error) {
    // A rejected submission is the caller's fault and says so; anything else is
    // ours and says nothing more than that it went wrong.
    if (error.status && error.status < 500) {
      return res.status(error.status).json({ error: error.message });
    }
    console.error('learning-content error:', error);
    return res.status(500).json({ error: 'Internal server error', message: error.message });
  }
}

// ---------------------------------------------------------------------------

/**
 * The level whose curriculum this learner follows.
 *
 * A student's is the posting they are on, and is null until they say. A
 * doctor's comes from their rotation or role, which is always known — nobody
 * signs in without one.
 */
async function levelFor(user, isStudent) {
  if (!isStudent) return normalizeLevel(user.training_level || user.role);

  const row = (await query(
    // Through to_jsonb so a database where no student has yet chosen a
    // posting (the column is added on first choice) reads "not set", not a 500.
    `SELECT to_jsonb(s)->>'surgery_level' AS surgery_level FROM students s WHERE id = $1`, [user.id],
  )).rows[0];
  return row?.surgery_level || null;
}

/** The surgery postings a student can be on, from the imported categories. */
async function surgeryLevels() {
  const rows = (await query(
    `SELECT level::text AS value, name, description, duration_weeks
     FROM rotation_categories WHERE is_active ORDER BY level`,
  )).rows;
  return rows.map((r) => ({
    value: r.value, label: r.name,
    description: r.description, weeks: r.duration_weeks,
  }));
}

/**
 * The categories a level covers.
 *
 * level_curriculum is the mapping an administrator edits. Where it says nothing
 * — a level nobody has configured — the category matching the level's own name
 * is used, so a new posting is not silently empty.
 */
const CURRICULUM_KEYS = {
  // level_curriculum is keyed by role; scoring names the stage.
  junior_resident: ['junior_resident', 'junior_registrar', 'registrar'],
  senior_resident: ['senior_resident', 'senior_registrar'],
};

export async function categoriesFor(level) {
  const key = level.startsWith('surgery_') ? `student_${level}` : level;
  const configured = (await query(
    // DISTINCT because several curriculum keys can name the same category.
    // Its ORDER BY must use the selected expression (the alias), or Postgres
    // rejects the query — which took the whole library down with a 500.
    `SELECT DISTINCT c.id, c.name, c.code, c.level::text AS level
     FROM level_curriculum lc
     JOIN rotation_categories c ON c.id = lc.category_id
     WHERE lc.training_level = ANY($1::text[]) AND c.is_active
     ORDER BY level`,
    [CURRICULUM_KEYS[key] || [key]],
  )).rows;
  if (configured.length) return configured;

  const direct = (await query(
    `SELECT id, name, code, level::text AS level
     FROM rotation_categories WHERE level::text = $1 AND is_active`,
    [level],
  )).rows;
  return direct;
}

/**
 * Roles that may open every level's CME library (Surgery 1-4), not only their
 * own curriculum. The owner opened it to every doctor grade on 25 Dec 2026;
 * students still read their own posting only.
 */
export const LIBRARY_BROWSE_ROLES = [
  'admin', 'super_admin', 'consultant', 'senior_registrar',
  'registrar', 'junior_registrar', 'house_officer',
];

/** Every active surgery category, for administrators browsing the library. */
export async function allCategories() {
  return (await query(
    `SELECT id, name, code, level::text AS level
     FROM rotation_categories WHERE is_active ORDER BY level`,
  )).rows;
}

/**
 * Articles tagged with this keyword are on every level's reading list, whatever
 * category they were filed under. Used for material every grade needs (the
 * wound care section): one copy, so a learner who moves level keeps their
 * progress on it, and no level sees it twice.
 */
export const ALL_LEVELS_KEYWORD = 'all_levels';

/** How much material exists at this level, for the progress denominators. */
export async function countsFor(categories) {
  const ids = categories.map((c) => c.id);
  if (!ids.length) return { articles: 0, questions: 0, selfAssessments: 0 };

  const row = (await query(
    `SELECT
       (SELECT COUNT(*) FROM cme_articles
         WHERE (category_id = ANY($1) OR $2 = ANY(keywords)) AND is_published)::int AS articles,
       (SELECT COUNT(*) FROM questions WHERE category_id = ANY($1) AND is_active)::int AS questions,
       (SELECT COUNT(*) FROM article_self_assessments sa
         JOIN cme_articles a ON a.id = sa.article_id
        WHERE a.category_id = ANY($1) OR $2 = ANY(a.keywords))::int AS self_assessments`,
    [ids, ALL_LEVELS_KEYWORD],
  )).rows[0];

  return {
    articles: row.articles,
    questions: row.questions,
    selfAssessments: row.self_assessments,
  };
}

/** The reading list, with this learner's own progress against each article. */
export async function articlesFor(categories, learnerKind, learnerId) {
  const ids = categories.map((c) => c.id);
  if (!ids.length) return [];

  return (await query(
    `SELECT a.id, a.title, a.subtitle, a.abstract, a.estimated_reading_minutes,
            a.cme_credits, a.difficulty_level::text AS difficulty,
            c.name AS category, t.name AS topic,
            (SELECT COUNT(*) FROM article_self_assessments sa WHERE sa.article_id = a.id)::int AS question_count,
            p.reading_completed, p.assessment_completed, p.assessment_score,
            p.is_fully_completed, p.reading_progress_percent, p.last_accessed_at
     FROM cme_articles a
     JOIN rotation_categories c ON c.id = a.category_id
     LEFT JOIN topics t ON t.id = a.topic_id
     LEFT JOIN learner_article_progress p
            ON p.article_id = a.id AND p.learner_kind = $2 AND p.learner_id = $3
     WHERE (a.category_id = ANY($1) OR $4 = ANY(a.keywords)) AND a.is_published
     ORDER BY c.level, t.order_index NULLS LAST, a.title`,
    [ids, learnerKind, learnerId, ALL_LEVELS_KEYWORD],
  )).rows;
}

/**
 * A set of questions for a test.
 *
 * Randomised per request and capped, because the pool at a given level runs to
 * thousands and a test is twenty-five. The correct answer is not sent: it is
 * checked on the server when the attempt is submitted, so a candidate reading
 * the network traffic learns nothing.
 */
async function questionSet(req, categories, { learnerKind, learnerId }) {
  const ids = categories.map((c) => c.id);
  const limit = Math.min(Math.max(Number(req.query.limit) || 25, 1), 100);
  const topicId = req.query.topicId || null;

  if (!ids.length) return { questions: [], total: 0 };

  // Unseen first, one row per stem, options shuffled for this draw. The seed
  // comes back with the answers so they can be mapped to the stored key.
  const drawSeed = newDrawSeed();
  const rows = await drawQuestions({ categoryIds: ids, learnerKind, learnerId, limit, topicId });

  return {
    drawSeed,
    questions: rows.map((q) => ({
      id: q.id,
      question: q.question_text,
      topic: q.topic,
      difficulty: q.difficulty,
      options: shuffleRow(q, drawSeed).options,
    })),
    total: rows.length,
  };
}

/**
 * This learner's own weekly CBT paper: drawn once from the bank (never a
 * question from their earlier papers or bank tests), kept, and returned the
 * same way if they open it again. Sent with its key, because the weekly CBT
 * runs and marks on the device so it can work offline.
 */
async function cbtPaper(req, categories, { learnerKind, learnerId, level }) {
  const ids = categories.map((c) => c.id);
  if (!ids.length) return null;
  const testNumber = Math.max(1, Math.min(200, Number(req.query.test) || 1));
  const cycle = Math.max(1, Math.min(50, Number(req.query.cycle) || 1));
  const count = Math.max(5, Math.min(50, Number(req.query.count) || 25));
  await ensureCbtPapers();

  let paper = (await query(
    `SELECT * FROM cbt_papers WHERE learner_kind = $1 AND learner_id = $2 AND level = $3 AND cycle = $4 AND test_number = $5`,
    [learnerKind, Number(learnerId), level, cycle, testNumber],
  )).rows[0];

  let rows;
  if (paper) {
    rows = (await query(
      `SELECT q.id, q.question_text, q.option_a, q.option_b, q.option_c, q.option_d, q.option_e,
              q.correct_option, q.explanation, t.name AS topic
         FROM questions q LEFT JOIN topics t ON t.id = q.topic_id
        WHERE q.id = ANY($1::uuid[])`,
      [paper.question_ids],
    )).rows;
    const order = new Map(paper.question_ids.map((id, i) => [String(id), i]));
    rows.sort((a, b) => order.get(String(a.id)) - order.get(String(b.id)));
  } else {
    rows = await drawQuestions({ categoryIds: ids, learnerKind, learnerId, limit: count, withKey: true });
    if (!rows.length) return null;
    const seed = newDrawSeed();
    paper = (await query(
      `INSERT INTO cbt_papers (learner_kind, learner_id, level, cycle, test_number, seed, question_ids, stems)
       VALUES ($1,$2,$3,$4,$5,$6,$7::uuid[],$8::text[])
       ON CONFLICT (learner_kind, learner_id, level, cycle, test_number) DO NOTHING
       RETURNING *`,
      [learnerKind, Number(learnerId), level, cycle, testNumber, seed, rows.map(r => r.id), rows.map(r => normaliseStem(r.question_text))],
    )).rows[0];
    if (!paper) return cbtPaper(req, categories, { learnerKind, learnerId, level }); // drawn concurrently elsewhere
  }

  return {
    source: 'bank',
    level, cycle, testNumber,
    questions: rows.map((q, i) => {
      const { options, correct } = shuffleRow(q, paper.seed);
      return {
        id: `bank:${q.id}`,
        questionNumber: i + 1,
        clinicalScenario: '',
        question: q.question_text,
        options,
        correctAnswer: correct,
        explanation: q.explanation || '',
        topic: q.topic || '',
        marks: 4,
      };
    }),
  };
}

// ---------------------------------------------------------------------------
// One article, whole.
// ---------------------------------------------------------------------------

/** Bullet lists arrive as one text block; this is how they were written. */
function bullets(text) {
  return String(text || '')
    .split(/\r?\n/)
    .map((l) => l.replace(/^\s*(?:[-*•●]|\d+[.)])\s*/, '').trim())
    .filter(Boolean);
}

/**
 * An imported article in the shape the CME viewer already renders.
 *
 * The viewer was built for the hand-written modules in medicalTrainingService,
 * and it is a good viewer: it tracks time per section, refuses to unlock the
 * self-assessment until the sections have actually been open, and reports the
 * sitting to the server. Rebuilding it for the imported articles would have
 * meant two readers, two reading trackers and two definitions of what counts as
 * having read something. So the article is mapped onto that shape here instead,
 * and one component renders both libraries.
 *
 * Scoped to the learner's own categories: an article outside their curriculum
 * is not found, so the id in the query string cannot reach another level's
 * material.
 */
export async function fullArticle(articleId, categories, learnerKind, learnerId) {
  const ids = categories.map((c) => c.id);
  if (!articleId || !ids.length) return null;
  if (!/^[0-9a-f-]{36}$/i.test(String(articleId))) return null;

  const meta = (await query(
    `SELECT a.id, a.title, a.subtitle, a.abstract, a.authors, a.cme_credits,
            a.estimated_reading_minutes, a.difficulty_level::text AS difficulty,
            a.category_id, c.name AS category, t.name AS topic
     FROM cme_articles a
     JOIN rotation_categories c ON c.id = a.category_id
     LEFT JOIN topics t ON t.id = a.topic_id
     WHERE a.id = $1 AND (a.category_id = ANY($2) OR $3 = ANY(a.keywords)) AND a.is_published`,
    [articleId, ids, ALL_LEVELS_KEYWORD],
  )).rows[0];
  if (!meta) return null;

  const [sections, refs, questions, progress] = await Promise.all([
    query(
      `SELECT section_type::text AS type, title, content
       FROM article_sections WHERE article_id = $1 ORDER BY section_order`,
      [articleId],
    ),
    query(
      `SELECT reference_number, citation, doi, url
       FROM article_references WHERE article_id = $1 ORDER BY reference_number`,
      [articleId],
    ),
    query(
      `SELECT id, question_number, question_text, option_a, option_b, option_c,
              option_d, option_e, correct_option, explanation
       FROM article_self_assessments WHERE article_id = $1 ORDER BY question_number`,
      [articleId],
    ),
    query(
      `SELECT reading_completed, assessment_completed, assessment_score,
              is_fully_completed, reading_progress_percent
       FROM learner_article_progress
       WHERE learner_kind = $1 AND learner_id = $2 AND article_id = $3`,
      [learnerKind, learnerId, articleId],
    ),
  ]);

  const byType = (t) => sections.rows.filter((s) => s.type === t);
  const joined = (t) => byType(t).map((s) => s.content).join('\n\n').trim();

  // The body proper. An article with no 'content' sections — a short one that
  // put everything in its introduction — would otherwise render as an empty
  // reader with a locked assessment, because the viewer counts sections read.
  let body = byType('content').map((s, i) => ({
    title: s.title || `Section ${i + 1}`,
    content: s.content,
  }));
  const introduction = joined('introduction');
  if (!body.length) {
    const only = introduction || meta.abstract || '';
    body = only ? [{ title: meta.title, content: only }] : [];
  }

  return {
    article: {
      // The viewer keys its per-section reading state off these.
      id: meta.id,
      moduleId: meta.category_id,
      title: meta.title,
      article: {
        title: meta.title,
        subtitle: meta.subtitle || undefined,
        overview: introduction || meta.abstract || '',
        learningObjectives: bullets(joined('learning_objectives')),
        sections: body,
        keyPoints: bullets(joined('key_points')),
        clinicalPearls: bullets(joined('clinical_pearls')),
        // The imported articles carry neither of these; the viewer hides an
        // empty list rather than showing an empty heading.
        examTips: [],
        commonMistakes: [],
        references: refs.rows.length
          ? refs.rows.map((r) => [r.citation, r.doi ? `doi:${r.doi}` : null, r.url]
              .filter(Boolean).join(' '))
          : bullets(joined('references')),
        selfAssessment: questions.rows.map((q) => {
          const options = [q.option_a, q.option_b, q.option_c, q.option_d, q.option_e]
            .filter((o) => o !== null && o !== undefined && String(o).trim() !== '');
          return {
            id: q.id,
            question: q.question_text,
            options,
            correctAnswer: 'ABCDE'.indexOf(String(q.correct_option).toUpperCase()),
            explanation: q.explanation,
          };
        }),
      },
    },
    meta: {
      categoryId: meta.category_id,
      category: meta.category,
      topic: meta.topic,
      authors: meta.authors,
      cmeCredits: meta.cme_credits,
      estimatedReadingMinutes: meta.estimated_reading_minutes,
      difficulty: meta.difficulty,
    },
    progress: progress.rows[0] || null,
  };
}

// ---------------------------------------------------------------------------
// Marking a test drawn from the bank.
// ---------------------------------------------------------------------------

/** The mark at which a test is a pass, matching the rotation threshold. */
const PASS_MARK = 70;

/**
 * Marks an attempt against the question bank and records it.
 *
 * The key never leaves the database until the paper is submitted: the question
 * set went out without it, and it is looked up here by id. A candidate reading
 * the network traffic sees their own questions and nothing else.
 *
 * Only questions on this learner's own curriculum are marked. Ids are taken
 * from the body, so without that filter a candidate could submit questions from
 * an easier level and have them counted.
 */
async function markTest(body, { learnerKind, learnerId, level, categories }) {
  const answers = body.answers && typeof body.answers === 'object' ? body.answers : null;
  if (!answers) throw Object.assign(new Error('answers is required'), { status: 400 });

  const ids = Object.keys(answers).filter((id) => /^[0-9a-f-]{36}$/i.test(id));
  if (!ids.length) throw Object.assign(new Error('no answers supplied'), { status: 400 });

  const categoryIds = categories.map((c) => c.id);
  const key = (await query(
    `SELECT q.id, q.correct_option, q.explanation, q.question_text,
            q.option_a, q.option_b, q.option_c, q.option_d, q.option_e,
            t.name AS topic
     FROM questions q
     LEFT JOIN topics t ON t.id = q.topic_id
     WHERE q.id = ANY($1::uuid[]) AND q.category_id = ANY($2) AND q.is_active`,
    [ids, categoryIds],
  )).rows;

  if (!key.length) {
    throw Object.assign(
      new Error('none of those questions are on your curriculum'), { status: 400 });
  }

  // A draw from questionSet shuffled the options; its seed maps the letters
  // the candidate saw back to the stored key, and the result is shown in the
  // order they saw.
  const seed = typeof body.drawSeed === 'string' && body.drawSeed ? body.drawSeed : null;
  let correct = 0;
  const marked = key.map((q) => {
    const shown = String(answers[q.id] ?? '').trim().toUpperCase();
    const given = seed ? toOriginalLetter(shown, seed, q.id) : shown;
    const isCorrect = given !== '' && given === String(q.correct_option).toUpperCase();
    if (isCorrect) correct += 1;
    return {
      id: q.id,
      question: q.question_text,
      topic: q.topic,
      options: seed ? shuffleRow(q, seed).options : { A: q.option_a, B: q.option_b, C: q.option_c, D: q.option_d, E: q.option_e },
      given: (seed ? shown : given) || null,
      correctOption: seed ? toDisplayedLetter(q.correct_option, seed, q.id) : String(q.correct_option).toUpperCase(),
      isCorrect,
      explanation: q.explanation,
      _given: given,
    };
  });

  const total = marked.length;
  const score = Math.round((correct / total) * 10000) / 100;
  const passed = score >= PASS_MARK;
  const durationSeconds = Number.isFinite(Number(body.durationSeconds))
    ? Math.max(0, Math.round(Number(body.durationSeconds))) : null;
  const started = body.startedAt ? new Date(body.startedAt) : null;

  const attempt = (await query(
    `INSERT INTO learner_test_attempts
       (learner_kind, learner_id, level, question_count, correct_count, score,
        passed, duration_seconds, started_at)
     VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9) RETURNING id, submitted_at`,
    [learnerKind, learnerId, level, total, correct, score, passed,
     durationSeconds, started && !isNaN(started.getTime()) ? started : null],
  )).rows[0];

  for (const m of marked) {
    await query(
      `INSERT INTO learner_test_answers (attempt_id, question_id, selected_option, is_correct)
       VALUES ($1,$2,$3,$4) ON CONFLICT (attempt_id, question_id) DO NOTHING`,
      [attempt.id, m.id, m._given || null, m.isCorrect],
    );
  }

  // Per-question statistics, which is what makes a bad question findable later.
  await query(
    `UPDATE questions SET times_used = COALESCE(times_used, 0) + 1 WHERE id = ANY($1::uuid[])`,
    [marked.map((m) => m.id)],
  );
  const rightOnes = marked.filter((m) => m.isCorrect).map((m) => m.id);
  if (rightOnes.length) {
    await query(
      `UPDATE questions SET times_correct = COALESCE(times_correct, 0) + 1
       WHERE id = ANY($1::uuid[])`,
      [rightOnes],
    );
  }

  for (const m of marked) delete m._given;

  return {
    attemptId: attempt.id,
    submittedAt: attempt.submitted_at,
    score, correct, total, passed, passMark: PASS_MARK,
    level,
    marked,
  };
}
