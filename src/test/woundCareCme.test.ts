import { describe, it, expect } from 'vitest';
import {
  HOUSE_OFFICER_MODULES, JUNIOR_RESIDENT_MODULES, SENIOR_RESIDENT_MODULES, medicalTrainingService,
} from '../services/medicalTrainingService';
import { WOUND_CARE_ARTICLES } from '../data/cme/wound';
import { normaliseMarkdown, parseBlocks } from '../components/training/slides/markdown';
import { buildSlides } from '../components/training/slides/buildSlides';
import { readFileSync } from 'fs';
import { woundLibrarySql, ALL_LEVELS_KEYWORD } from '../data/cme/wound/librarySql';
import { ALL_LEVELS_KEYWORD as API_KEYWORD } from '../../api/learning-content.js';

const ALL = [...HOUSE_OFFICER_MODULES, ...JUNIOR_RESIDENT_MODULES, ...SENIOR_RESIDENT_MODULES];

/** Every piece of Markdown in an article, with where it came from. */
function texts(a: (typeof WOUND_CARE_ARTICLES)[number]) {
  const out: [string, string][] = [['overview', a.overview]];
  for (const s of a.sections) {
    out.push([s.title, s.content]);
    for (const sub of s.subsections || []) out.push([`${s.title} / ${sub.title}`, sub.content]);
  }
  return out;
}

const listLine = /^\s*([-•*]|\d{1,2}[.)])\s/;
const countListLines = (t: string) => t.split('\n').filter(l => listLine.test(l)).length;

describe('wound care CME section', () => {
  it('appears once at every level with every wound article', () => {
    for (const level of ['house_officer', 'junior_resident', 'senior_resident'] as const) {
      const mods = medicalTrainingService.getModulesByLevel(level).filter(m => /Wound Care and Chronic Ulcers/.test(m.title));
      expect(mods).toHaveLength(1);
      expect(mods[0].topics.map(t => t.title)).toEqual(WOUND_CARE_ARTICLES.map(a => a.title));
    }
    expect(JUNIOR_RESIDENT_MODULES[JUNIOR_RESIDENT_MODULES.length - 1].title).toBe('Section 8: Wound Care and Chronic Ulcers');
  });

  it('keeps module, topic and question ids unique across all levels', () => {
    const moduleIds = ALL.map(m => m.id);
    expect(new Set(moduleIds).size).toBe(moduleIds.length);
    const topicIds = ALL.flatMap(m => m.topics.map(t => t.id));
    expect(new Set(topicIds).size).toBe(topicIds.length);
    const qIds = ALL.flatMap(m => m.topics.flatMap(t => t.article.selfAssessment.map(q => q.id)));
    expect(new Set(qIds).size).toBe(qIds.length);
  });

  it('covers the requested subjects', () => {
    const all = JSON.stringify(WOUND_CARE_ARTICLES);
    for (const term of ['Non-specific', 'Specific ulcers', 'Neoplastic', 'Marjolin', 'Buruli',
      'Extension', 'Transition', 'Repair', 'Indolent', 'tensile', 'golden period', 'NPIAP', 'Wagner', 'Tissue management', 'Moisture balance', 'Epithelial (edge) advancement']) {
      expect(all).toContain(term);
    }
  });

  it.each(WOUND_CARE_ARTICLES.map(a => [a.title, a] as const))('%s has a sound self-assessment', (_t, a) => {
    expect(a.selfAssessment.length).toBeGreaterThanOrEqual(5);
    for (const q of a.selfAssessment) {
      expect(q.options.length).toBe(4);
      expect(q.correctAnswer).toBeGreaterThanOrEqual(0);
      expect(q.correctAnswer).toBeLessThan(q.options.length);
      expect(q.explanation.length).toBeGreaterThan(20);
    }
    expect(a.references.length).toBeGreaterThan(2);
  });

  // The reader re-inserts line breaks it thinks were lost: a spaced hyphen
  // before a capital becomes a bullet, "3. Word" a numbered item. Prose that
  // happens to match would be chopped into stray list items on screen.
  it.each(WOUND_CARE_ARTICLES.map(a => [a.title, a] as const))('%s renders without stray list items', (_t, a) => {
    for (const [where, text] of texts(a)) {
      expect({ where, lists: countListLines(normaliseMarkdown(text)) })
        .toEqual({ where, lists: countListLines(text.trim()) });
    }
  });

  it.each(WOUND_CARE_ARTICLES.map(a => [a.title, a] as const))('%s tables keep their columns', (_t, a) => {
    for (const [where, text] of texts(a)) {
      for (const b of parseBlocks(text)) {
        if (b.kind !== 'table') continue;
        for (const r of b.rows) expect({ where, cells: r.length }).toEqual({ where, cells: b.header.length });
      }
    }
  });

  it('keeps a numbered item on one line with its bold label, even as the first line', () => {
    const md = '1. **History:** onset.\n2. **Examine:** site.';
    expect(normaliseMarkdown(md)).toBe(md);
    // The ordinary rule still applies to prose.
    expect(normaliseMarkdown('A sentence. **Oral Iron:** next')).toBe('A sentence.\n**Oral Iron:** next');
  });

  it('the committed CME library script matches the articles (regenerate: npx vite-node scripts/wound-cme-sql.ts)', () => {
    const committed = readFileSync('database/content/wound_care_cme.sql', 'utf8').replace(/\r\n/g, '\n');
    expect(committed).toBe(woundLibrarySql());
    expect(ALL_LEVELS_KEYWORD).toBe(API_KEYWORD);
  });

  it('builds slides for every article', () => {
    for (const a of WOUND_CARE_ARTICLES) {
      const slides = buildSlides(a);
      expect(slides.filter(s => s.kind === 'section').length).toBeGreaterThanOrEqual(a.sections.length);
    }
  });
});
