/**
 * The standard every lecture-depth CME article must meet. Used by the test
 * suite and by whoever writes an article (run: npx vitest run src/test/deepArticles.test.ts).
 */
import type { CMEArticle } from '../../../services/medicalTrainingService';
import { normaliseMarkdown, parseBlocks } from '../../../components/training/slides/markdown';

export const DEEP_STANDARD = {
  mcqs: 25,
  options: 5,
  minWords: 5000,          // body text: overview + sections + subsections
  minSections: 8,
  minObjectives: 6,
  minKeyPoints: 10,
  minPearls: 6,
  minExamTips: 5,
  minMistakes: 5,
  minReferences: 6,
  minExplanationWords: 30,
  maxSameLetter: 8,        // no answer letter used more than 8 times in 25
};

const words = (t: string) => (t.trim() ? t.trim().split(/\s+/).length : 0);
const listLine = /^\s*([-•*]|\d{1,2}[.)])\s/;
const listLines = (t: string) => t.split('\n').filter(l => listLine.test(l)).length;

export function bodyWords(a: CMEArticle): number {
  let n = words(a.overview || '');
  for (const s of a.sections || []) {
    n += words(s.content || '');
    for (const sub of s.subsections || []) n += words(sub.content || '');
  }
  return n;
}

/** Every problem with the article, as readable sentences; empty when it meets the standard. */
export function articleProblems(a: CMEArticle): string[] {
  const S = DEEP_STANDARD;
  const p: string[] = [];
  const need = (ok: boolean, msg: string) => { if (!ok) p.push(msg); };

  need(!!a.title?.trim(), 'missing title');
  const bw = bodyWords(a);
  need(bw >= S.minWords, `body is ${bw} words; needs at least ${S.minWords}`);
  need((a.sections || []).length >= S.minSections, `${(a.sections || []).length} sections; needs at least ${S.minSections}`);
  need((a.learningObjectives || []).length >= S.minObjectives, `needs at least ${S.minObjectives} learning objectives`);
  need((a.keyPoints || []).length >= S.minKeyPoints, `needs at least ${S.minKeyPoints} key points`);
  need((a.clinicalPearls || []).length >= S.minPearls, `needs at least ${S.minPearls} clinical pearls`);
  need((a.examTips || []).length >= S.minExamTips, `needs at least ${S.minExamTips} exam tips`);
  need((a.commonMistakes || []).length >= S.minMistakes, `needs at least ${S.minMistakes} common mistakes`);
  need((a.references || []).length >= S.minReferences, `needs at least ${S.minReferences} references`);

  // Text must render as written: the slide reader repairs "flattened" Markdown
  // and would chop prose like "ages 5 - 15" or "day 3. The" into list items.
  const texts: [string, string][] = [['overview', a.overview || '']];
  for (const s of a.sections || []) {
    texts.push([s.title, s.content || '']);
    for (const sub of s.subsections || []) texts.push([`${s.title} / ${sub.title}`, sub.content || '']);
  }
  for (const [where, t] of texts) {
    const before = listLines(t.trim()), after = listLines(normaliseMarkdown(t));
    need(before === after, `"${where}": prose would be split into list items (use an en dash – for ranges, and do not end a sentence with a number followed by a capital)`);
    for (const b of parseBlocks(t)) {
      if (b.kind === 'heading') need(b.text.length <= 60, `"${where}": heading over 60 characters: ${b.text.slice(0, 40)}…`);
      if (b.kind === 'table') {
        const bad = b.rows.find(r => r.length !== b.header.length);
        need(!bad, `"${where}": a table row has ${bad?.length} cells but the header has ${b.header.length}`);
      }
    }
  }

  // Questions
  const qs = a.selfAssessment || [];
  need(qs.length === S.mcqs, `${qs.length} questions; needs exactly ${S.mcqs}`);
  const ids = new Set<string>(), stems = new Set<string>();
  const letters = [0, 0, 0, 0, 0];
  qs.forEach((q, i) => {
    const at = `question ${i + 1}`;
    need(!!q.id && !ids.has(q.id), `${at}: missing or duplicate id`); ids.add(q.id);
    const stem = (q.question || '').trim().toLowerCase();
    need(stem.length > 20 && !stems.has(stem), `${at}: missing, too short or duplicate stem`); stems.add(stem);
    need((q.options || []).length === S.options, `${at}: has ${(q.options || []).length} options; needs ${S.options} (A–E)`);
    const opts = (q.options || []).map(o => (o || '').trim().toLowerCase());
    need(new Set(opts).size === opts.length && opts.every(Boolean), `${at}: empty or repeated option`);
    need(Number.isInteger(q.correctAnswer) && q.correctAnswer >= 0 && q.correctAnswer < S.options, `${at}: correctAnswer must be 0–4`);
    if (q.correctAnswer >= 0 && q.correctAnswer < 5) letters[q.correctAnswer]++;
    need(words(q.explanation || '') >= S.minExplanationWords, `${at}: explanation under ${S.minExplanationWords} words`);
    need(!opts.some(o => /^(all|none) of the above/.test(o)), `${at}: no "all/none of the above" in single-best-answer questions`);
  });
  if (qs.length === S.mcqs) {
    need(Math.max(...letters) <= S.maxSameLetter, `answer letters are unbalanced (A–E used ${letters.join('/')} times)`);
  }
  return p;
}
