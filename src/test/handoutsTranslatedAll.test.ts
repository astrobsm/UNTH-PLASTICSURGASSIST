/**
 * Every condition review's handout in Igbo and Pidgin, checked against the
 * English over many synthetic assessments (random answers to the review's own
 * questions, at several ages):
 *  - same title / section / line structure as the English for the same answers;
 *  - no English line leaking through untranslated;
 *  - every number (dose, time, count, percentage) in each translated line is
 *    exactly the numbers in the English line;
 *  - the draft-translation notice on top.
 * English stays the clinical source of truth. Synthetic data only.
 */
import 'fake-indexeddb/auto';
import { describe, expect, it } from 'vitest';
import { ageProfile } from '../clinical/templates/paediatric';
import { buildTemplate } from '../clinical/templates/engine';
import type { Answers } from '../clinical/templates/types';
import { CONDITIONS } from '../clinical/conditions';
import type { ConditionHandout, ConditionReviewDef } from '../clinical/conditions/types';
import { HANDOUT_DRAFT_NOTICE, HANDOUT_DRAFT_NOTICE_EN, HANDOUT_LANGS } from '../clinical/conditions/handoutLanguages';

const AGES = [0, 2, 6, 10, 14, 17, 30, 70];
const RUNS = 120;
const NUMBERS = [0, 0.3, 0.5, 0.8, 1, 2, 3, 5, 8, 12, 20, 35, 60];

function rng(seed: number) {
  let t = seed >>> 0;
  return () => {
    t += 0x6d2b79f5;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

/** A random but plausible set of answers to the review's questions. */
function randomAnswers(def: ConditionReviewDef, ageYears: number, seed: number): Answers {
  const r = rng(seed);
  const t = buildTemplate('condition_review', def.id, { ageYears });
  const a: Answers = {};
  for (const s of t.sections) {
    const sec: Record<string, any> = {};
    for (const q of s.questions) {
      if (r() < 0.25) continue;
      const opts = q.options || [];
      if (q.type === 'select' && opts.length) sec[q.id] = opts[Math.floor(r() * opts.length)];
      else if (q.type === 'multiselect' && opts.length) sec[q.id] = opts.filter(() => r() < 0.3);
      else if (q.type === 'number') sec[q.id] = NUMBERS[Math.floor(r() * NUMBERS.length)];
      else if (q.type === 'text' || q.type === 'textarea') sec[q.id] = r() < 0.5 ? 'Synthword' : '';
    }
    a[s.id] = sec;
  }
  return a;
}

const digits = (s: string) => (s.match(/\d+(?:[.,]\d+)?/g) || []).sort().join('|');

function check(def: ConditionReviewDef, en: ConditionHandout, tr: ConditionHandout, lang: 'ig' | 'pcm', problems: Set<string>) {
  const where = `${def.id} [${lang}]`;
  if (tr.lang !== lang) problems.add(`${where}: lang not set`);
  if (JSON.stringify(tr.draftNotice) !== JSON.stringify([HANDOUT_DRAFT_NOTICE_EN, HANDOUT_DRAFT_NOTICE[lang]])) problems.add(`${where}: draft notice missing`);
  const pairs: [string, string][] = [[en.title, tr.title]];
  if (tr.sections.length !== en.sections.length) { problems.add(`${where}: ${tr.sections.length} sections, English has ${en.sections.length}`); return; }
  en.sections.forEach((s, i) => {
    const t = tr.sections[i];
    pairs.push([s.title, t.title]);
    if (t.lines.length !== s.lines.length) { problems.add(`${where} "${s.title}": ${t.lines.length} lines, English has ${s.lines.length}`); return; }
    s.lines.forEach((l, j) => pairs.push([l, t.lines[j]]));
  });
  for (const [e, t] of pairs) {
    if (!t || !t.trim()) problems.add(`${where} EMPTY: ${e}`);
    else if (t === e) problems.add(`${where} UNTRANSLATED: ${e}`);
    else if (digits(t) !== digits(e)) problems.add(`${where} NUMBERS DIFFER: ${e}  =>  ${t}`);
  }
}

describe('every condition handout is offered in English, Igbo and Pidgin', () => {
  it('all registered reviews list the three languages', () => {
    for (const d of CONDITIONS) {
      if (!d.handout) continue;
      expect(d.handoutLangs, d.id).toEqual(HANDOUT_LANGS);
    }
  });
});

describe('translated handouts match the English (random synthetic assessments)', () => {
  for (const def of CONDITIONS.filter(d => d.handout)) {
    it(def.id, () => {
      const problems = new Set<string>();
      let built = 0;
      for (const ageYears of AGES) {
        const age = ageProfile(ageYears);
        for (let i = 0; i < RUNS; i++) {
          const a = randomAnswers(def, ageYears, ageYears * 1000 + i + 1);
          const en = def.handout!(a, age, 'en');
          if (!en) continue;
          built++;
          if (en.draftNotice || en.lang) problems.add(`${def.id}: English handout carries a translation marker`);
          for (const lang of ['ig', 'pcm'] as const) check(def, en, def.handout!(a, age, lang)!, lang, problems);
        }
      }
      expect(built, `${def.id}: no handout was built from random answers`).toBeGreaterThan(20);
      expect([...problems].sort(), [...problems].sort().join('\n')).toEqual([]);
    });
  }
});
