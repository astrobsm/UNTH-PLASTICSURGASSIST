/**
 * Every lecture-depth CME article (src/data/cme/deep/articles) meets the
 * standard in src/data/cme/deep/validate.ts, belongs to a real topic, and
 * builds into slides with one self-test slide per question.
 */
import { describe, it, expect } from 'vitest';
import type { CMEArticle } from '../services/medicalTrainingService';
import { HOUSE_OFFICER_MODULES, JUNIOR_RESIDENT_MODULES, SENIOR_RESIDENT_MODULES } from '../services/medicalTrainingService';
import { articleProblems, DEEP_STANDARD } from '../data/cme/deep/validate';
import { articleKey, deepArticleKeys, withDeepArticle } from '../data/cme/deep';
import { buildSlides } from '../components/training/slides/buildSlides';

const FILES = import.meta.glob<{ default: CMEArticle }>('../data/cme/deep/articles/*.ts', { eager: true });
const ARTICLES = Object.entries(FILES).map(([p, m]) => [p.replace(/^.*\/|\.ts$/g, ''), m.default] as const);
const TOPICS = [...HOUSE_OFFICER_MODULES, ...JUNIOR_RESIDENT_MODULES, ...SENIOR_RESIDENT_MODULES].flatMap(m => m.topics);
const KEYS = new Set(TOPICS.map(t => articleKey(t.id)));

describe('lecture-depth CME articles', () => {
  it('the registry finds the same files', () => {
    expect(deepArticleKeys()).toEqual(ARTICLES.map(([k]) => k).sort());
  });

  if (!ARTICLES.length) it.skip('no rewritten articles yet', () => {});

  describe.each(ARTICLES)('%s', (key, article) => {
    it('belongs to a unit-module topic', () => {
      expect(KEYS.has(key)).toBe(true);
    });
    it('meets the standard', () => {
      expect(articleProblems(article)).toEqual([]);
    });
    it('builds slides with a self-test slide per question, before the references', () => {
      const slides = buildSlides(article);
      const mcq = slides.filter(s => s.kind === 'mcq');
      expect(mcq).toHaveLength(DEEP_STANDARD.mcqs);
      expect(slides[slides.length - 1].kind).toBe('references');
    });
  });

  it('opens a topic with its rewrite and level-prefixed question ids', async () => {
    if (!ARTICLES.length) return;
    const [key] = ARTICLES[0];
    const topic = TOPICS.find(t => articleKey(t.id) === key)!;
    const opened = await withDeepArticle(topic);
    expect(opened.article.selfAssessment).toHaveLength(DEEP_STANDARD.mcqs);
    expect(opened.article.selfAssessment[0].id.startsWith(`${topic.id}:`)).toBe(true);
  });
});

describe('the standard itself', () => {
  it('rejects a short article with four-option questions', () => {
    const thin = TOPICS[0].article;
    const problems = articleProblems(thin);
    expect(problems.some(p => /words; needs at least/.test(p))).toBe(true);
    expect(problems.some(p => /needs exactly 25/.test(p))).toBe(true);
  });
});
