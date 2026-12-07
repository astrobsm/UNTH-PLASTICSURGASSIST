/**
 * The analysis layer on synthetic consult rows: the test it chooses, what it
 * reports, the consult review, topic suggestions and the paper's results
 * digest. The statistics themselves are verified in researchStats.test.ts.
 */
import { describe, it, expect } from 'vitest';
import { runAnalysis, chooseTest, applyFilters, design, type Variable } from '../research/analysis';
import { runReview, suggestTopics, headline, dataProfile } from '../research/consultReview';
import { resultsDigest, statisticalMethods, vancouver, toCsv, paperToDocx, emptyPaper, pdfStatText } from '../research/paper';
// @ts-ignore plain JS server module
import { VARIABLES } from '../../api/_lib/consultResearch.js';

const vars = VARIABLES as Variable[];

// Deterministic pseudo-random numbers.
let seed = 7;
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const pick = <T,>(xs: T[]) => xs[Math.floor(rnd() * xs.length)];

const CATS = ['Burns', 'Diabetic foot disease', 'Trauma / acute soft tissue injury', 'Pressure injury', 'Soft tissue infection'];
const rows = Array.from({ length: 240 }, (_, i) => {
  const cat = CATS[i % CATS.length];
  const ooh = rnd() < 0.45;
  const urgency = pick(['emergency', 'urgent', 'routine']);
  // Out-of-hours consults wait longer, by construction.
  const review = Math.round((ooh ? 14 + rnd() * 30 : 2 + rnd() * 12) * 10) / 10;
  const age = cat === 'Pressure injury' ? 55 + Math.round(rnd() * 25) : cat === 'Burns' ? 5 + Math.round(rnd() * 30) : 20 + Math.round(rnd() * 45);
  const surgery = cat === 'Burns' || cat === 'Diabetic foot disease' ? rnd() < 0.75 : rnd() < 0.3;
  return {
    study_id: `C${String(i + 1).padStart(4, '0')}`, age, age_group: age < 18 ? '5–17' : age < 40 ? '18–39' : age < 60 ? '40–59' : '60+',
    sex: rnd() < 0.55 ? 'Male' : 'Female', referring_department: pick(['Accident & Emergency', 'Internal medicine', 'Orthopaedics', 'General surgery']),
    external_referral: rnd() < 0.2, source: 'Shared link (referring team)', urgency, category_label: cat, multiple_problems: rnd() < 0.2,
    month: `2026-${String(1 + (i % 11)).padStart(2, '0')}`, weekday: pick(['Monday', 'Tuesday', 'Saturday']), weekend: rnd() < 0.3, hour: Math.floor(rnd() * 24),
    out_of_hours: ooh, season: rnd() < 0.5 ? 'Rainy (Apr–Oct)' : 'Dry (Nov–Mar)', hours_to_review: review, reviewed: true, reviewed_within_24h: review <= 24,
    hours_to_close: review + 48, surgery_performed: surgery, length_of_stay_days: surgery ? 10 + Math.round(rnd() * 20) : 3 + Math.round(rnd() * 8),
    days_to_surgery: surgery ? Math.round(rnd() * 10) : null, outcome: rnd() < 0.05 ? 'Died' : 'Discharged home', died: rnd() < 0.05, admitted_under_unit: true,
  };
});

describe('choosing the test', () => {
  const V = (k: string) => vars.find((v) => v.key === k)!;
  it('categorical by categorical → crosstab', () => expect(chooseTest(rows, V('urgency'), [V('category_label')]).test).toBe('crosstab'));
  it('skewed continuous by two groups → Mann–Whitney', () => expect(chooseTest(rows, V('hours_to_review'), [V('out_of_hours')]).test).toBe('mann_whitney'));
  it('continuous by several groups → ANOVA or Kruskal–Wallis', () => expect(['anova', 'kruskal']).toContain(chooseTest(rows, V('age'), [V('category_label')]).test));
  it('yes/no outcome with several predictors → logistic regression', () => expect(chooseTest(rows, V('surgery_performed'), [V('age'), V('sex')]).test).toBe('logistic_regression'));
  it('one continuous variable → descriptives; one categorical → frequencies', () => {
    expect(chooseTest(rows, V('age'), []).test).toBe('descriptives');
    expect(chooseTest(rows, V('sex'), []).test).toBe('frequencies');
  });
});

describe('running analyses', () => {
  it('finds the built-in out-of-hours delay, and says why it chose the test', () => {
    const r = runAnalysis({ test: 'auto', outcome: 'hours_to_review', factors: ['out_of_hours'] }, rows, vars);
    expect(r.test).toBe('mann_whitney');
    expect(r.why).toMatch(/Mann–Whitney/);
    expect(r.text).toMatch(/significantly different/);
    expect(r.text).toMatch(/p < \.001/);
    expect(r.tables[0].rows).toHaveLength(2);
  });
  it('surgery differs by condition (crosstab with chi-square)', () => {
    const r = runAnalysis({ test: 'crosstab', outcome: 'surgery_performed', factors: ['category_label'] }, rows, vars);
    expect(r.n).toBe(240);
    expect(r.text).toMatch(/differed significantly/);
    expect(r.tables[1].rows[0][0]).toBe('Pearson chi-square');
  });
  it('logistic regression reports adjusted odds ratios with dummy-coded categories', () => {
    const r = runAnalysis({ test: 'logistic_regression', outcome: 'surgery_performed', factors: ['age', 'category_label'] }, rows, vars);
    const names = r.tables[1].rows.map((x) => x[0]);
    expect(names[0]).toBe('(Constant)');
    expect(names.some((n) => String(n).startsWith('Diagnostic category: '))).toBe(true);
    expect(r.tables[1].note).toMatch(/reference = /);
  });
  it('frequencies keep a declared order (urgency) and total 100%', () => {
    const r = runAnalysis({ test: 'frequencies', outcome: 'urgency' }, rows, vars);
    expect(r.tables[0].rows.slice(0, 3).map((x) => x[0])).toEqual(['emergency', 'urgent', 'routine']);
    expect(r.tables[0].rows[r.tables[0].rows.length - 1]).toEqual(['Total', 240, '100.0%', '', '']);
  });
  it('filters select cases', () => {
    expect(applyFilters(rows, [{ key: 'category_label', values: ['Burns'] }])).toHaveLength(48);
    const r = runAnalysis({ test: 'descriptives', outcome: 'age', filters: [{ key: 'category_label', values: ['Burns'] }] }, rows, vars);
    expect(r.n).toBe(48);
    expect(r.warnings[0]).toMatch(/Filtered: Diagnostic category = Burns/);
  });
  it('an impossible analysis explains itself', () => {
    expect(() => runAnalysis({ test: 'independent_t', outcome: 'age', factors: ['category_label'] }, rows, vars)).toThrow(/exactly two groups/);
  });
  it('dummy coding uses the commonest level as reference', () => {
    const d = design(rows, [vars.find((v) => v.key === 'sex')!]);
    expect(d.names).toEqual(['Sex: Female']);
  });
});

describe('consult review and topics', () => {
  it('runs every review question, or says why not', () => {
    const review = runReview(rows, vars);
    const outcomes = review.flatMap((s) => s.outcomes);
    expect(outcomes.length).toBeGreaterThan(25);
    for (const o of outcomes) expect(o.result || o.error, o.question).toBeTruthy();
    expect(outcomes.filter((o) => o.result).length).toBeGreaterThan(20);
  });
  it('headline figures', () => {
    const h = headline(rows);
    expect(h.n).toBe(240);
    expect(h.topCategory![1]).toBe(48);
  });
  it('suggests topics the data can answer, with their numbers', () => {
    const t = suggestTopics(rows, vars);
    expect(t.length).toBeGreaterThanOrEqual(6);
    expect(t.some((x) => /Burns/.test(x.title) && x.n === 48)).toBe(true);
    for (const x of t) expect(vars.some((v) => v.key === x.outcome), x.title).toBe(true);
  });
  it('the profile sent for more topics is aggregate only', () => {
    const p = JSON.stringify(dataProfile(rows, vars));
    expect(p).not.toMatch(/C0001/);
    expect(p).toContain('"recorded":240');
  });
});

describe('the paper', () => {
  const a = runAnalysis({ test: 'auto', outcome: 'hours_to_review', factors: ['out_of_hours'] }, rows, vars);
  it('the results digest numbers each table and carries the findings', () => {
    const d = resultsDigest([a], { n: 240, from: '2026-01-01', to: '2026-11-30' });
    expect(d).toMatch(/^Study population: 240 consults, 2026-01-01 to 2026-11-30/);
    expect(d).toContain('Table 1. ');
    expect(d).toContain(a.text);
    expect(statisticalMethods([a])).toMatch(/Mann–Whitney U test.*Shapiro–Wilk.*p < 0\.05/s);
  });
  it('the PDF spells out Greek statistics symbols its fonts cannot draw', () => {
    expect(pdfStatText('χ²(3, N = 160) = 36.23; η² = .12; Spearman ρ = .41; β')).toBe('chi-square(3, N = 160) = 36.23; eta-squared = .12; Spearman rho = .41; beta');
  });
  it('CSV escapes and writes Yes/No', () => {
    expect(toCsv([{ a: 'x, y', b: true, c: null }], ['a', 'b', 'c'])).toBe('a,b,c\r\n"x, y",Yes,');
  });
  it('Vancouver formatting matches the server', () => {
    expect(vancouver({ authors: ['Okoro AB'], title: 'X', journal: 'Burns', year: '2019', volume: '45' })).toBe('Okoro AB. X. Burns. 2019;45.');
  });
  it('exports a Word document', async () => {
    const blob = await paperToDocx({ ...emptyPaper(), title: 'Pattern of consults', sections: { abstract: 'Background: x', results: 'We found y.' }, analyses: [a], references: [{ authors: ['Okoro AB'], title: 'X', journal: 'Burns', year: '2019' }] });
    expect(blob.size).toBeGreaterThan(3000);
    const head = new Uint8Array(await blob.arrayBuffer()).slice(0, 2);
    expect(String.fromCharCode(...head)).toBe('PK'); // a .docx is a zip
  });
});
