/**
 * Results features ported from CAREBRIDGE (30 Dec 2026): the one eGFR,
 * results-aware prescribing rules, key trends and repeat-test clearing.
 * Synthetic data only.
 */
import { describe, it, expect } from 'vitest';
import { estimateEgfr, resolveEgfr, autoEgfrAnswer, egfrMissingText, ckdEpi2021Exact } from '../clinical/renal/egfr';
import { ckdEpi2021 } from '../services/clinicianAssistant/engine/modules/renal';
import { schwartz } from '../clinical/critical/calculations';
import { applyAutoEgfr, egfrSourceOf } from '../clinical/templates/autoEgfr';
import { recordsFromApi, type ResultRecord } from '../clinical/labs/resultSeries';
import { resultFacts, resultFlags, resultOverrideText, RESULTS_RULES_CONFIRMED_FROM_CAREBRIDGE, flagAgeText } from '../clinical/prescribing/resultRules';
import { keyTrendSeries } from '../clinical/labs/keyTrends';
import { pendingRepeats, repeatFromLine, repeatRequests, repeatDueOf } from '../clinical/labs/repeatRequests';

const NOW = new Date('2026-12-31T12:00:00Z');
const H = 3_600_000;
const D = 24 * H;
const rec = (id: string, hoursAgo: number, rows: Array<[string, string | number, string?]>): ResultRecord => ({
  id, t: NOW.getTime() - hoursAgo * H, rows: rows.map(([n, v, u]) => ({ test_name: n, result_value: String(v), unit: u ?? '' })),
});
const adult = { ageYears: 50, sex: 'male' as const };

describe('eGFR — one implementation', () => {
  it('CKD-EPI 2021 known value: woman 50 y, creatinine 1.0 mg/dL → 68.6', () => {
    expect(estimateEgfr({ creatinine: 1.0, creatinineUnit: 'mg/dL', ageYears: 50, sex: 'female' })).toMatchObject({ value: 68.6, method: 'CKD-EPI 2021' });
    // man 54 y, 250 µmol/L → 25.7 (the engine rounds to 26)
    expect(estimateEgfr({ creatinine: 250, creatinineUnit: 'umol/L', ageYears: 54, sex: 'm' }).value).toBe(25.7);
    expect(ckdEpi2021(250, 54, 'male')).toBe(26);
  });
  it('no sex → no adult figure; the engine no longer assumes male', () => {
    const e = estimateEgfr({ creatinine: 80, creatinineUnit: 'umol/L', ageYears: 40 });
    expect(e.value).toBeNull();
    expect(e.missing).toEqual(['sex']);
    expect(ckdEpi2021(80, 40, 'unspecified')).toBeNull();
    expect(ckdEpi2021Exact(1, 40, 'x' as any)).toBeNull();
  });
  it('under 18: bedside Schwartz with height; no height → no figure', () => {
    expect(estimateEgfr({ creatinine: 60, creatinineUnit: 'umol/L', ageYears: 8, sex: 'female' })).toMatchObject({ value: null, missing: ['height'] });
    const c = estimateEgfr({ creatinine: 60, creatinineUnit: 'umol/L', ageYears: 8, heightCm: 125 });
    expect(c.method).toBe('Bedside Schwartz');
    expect(c.value).toBeCloseTo(76.1, 1);
    expect(schwartz(125, 60)).toBe(76);
    expect(egfrMissingText(['creatinine', 'age'])).toBe('Needs creatinine and age');
  });
  it('a typed lab eGFR wins over the calculated one', () => {
    expect(resolveEgfr(55, { creatinine: 1, ageYears: 50, sex: 'female' })).toMatchObject({ value: 55, source: 'lab' });
    expect(resolveEgfr(null, { creatinine: 1, ageYears: 50, sex: 'female' })).toMatchObject({ value: 68.6, source: 'calculated' });
  });
  it('question lists: eGFR follows the creatinine until a lab eGFR is typed', () => {
    const a = autoEgfrAnswer(88.4, undefined, null, { ageYears: 50, sex: 'female' });
    expect(a).toMatchObject({ egfr: 68.6, source: 'calculated' });
    expect(autoEgfrAnswer(88.4, 40, 68.6, { ageYears: 50, sex: 'female' }).source).toBe('lab');
    const data: any = { answers: { tests: { creat: 88.4 } } };
    const next = applyAutoEgfr(data, 'tests', ['creat', 'egfr'], { ageYears: 50, sex: 'female' });
    expect(next.answers.tests.egfr).toBe(68.6);
    expect(egfrSourceOf(next, 'tests')).toBe('calculated');
    const typed = { ...next, answers: { tests: { creat: 120, egfr: 42 } } };
    expect(applyAutoEgfr(typed, 'tests', ['creat', 'egfr'], { ageYears: 50, sex: 'female' }).answers.tests.egfr).toBe(42);
    expect(applyAutoEgfr(data, 'tests', ['creat'], { ageYears: 50, sex: 'female' })).toBe(data);
  });
});

describe('results-aware prescribing (CAREBRIDGE rules)', () => {
  it('is flagged as confirmed for CAREBRIDGE only', () => {
    expect(RESULTS_RULES_CONFIRMED_FROM_CAREBRIDGE).toBe(true);
  });
  it('metformin: eGFR < 30 contraindicated, 30–44 review', () => {
    const f1 = resultFacts([rec('a', 24, [['eGFR', 25, 'mL/min/1.73m2']])], adult, NOW);
    const r1 = resultFlags(['Metformin 500 mg'], f1);
    expect(r1[0].severity).toBe('major');
    expect(r1[0].message).toMatch(/contraindicated below eGFR 30/);
    expect(flagAgeText(r1[0], NOW)).toBe('from yesterday');
    const f2 = resultFacts([rec('a', 72, [['eGFR', 38]])], adult, NOW);
    expect(resultFlags(['metformin'], f2)[0]).toMatchObject({ severity: 'caution' });
    expect(resultFlags(['metformin'], f2)[0].message).toMatch(/30–44/);
  });
  it('eGFR calculated from creatinine when the lab gives none; a missing creatinine is said, not assumed', () => {
    const f = resultFacts([rec('a', 5, [['Creatinine', 350, 'umol/L']])], adult, NOW);
    expect(f.egfr?.source).toBe('calculated');
    expect(resultFlags(['Enoxaparin 40 mg'], f)[0].message).toMatch(/LMWH accumulates below eGFR 30/);
    const none = resultFlags(['Gentamicin'], resultFacts([], adult, NOW));
    expect(none[0]).toMatchObject({ severity: 'info' });
    expect(none[0].message).toMatch(/No creatinine in the last 7 days/);
  });
  it('NSAIDs in acute kidney injury (creatinine 1.5× in 7 days)', () => {
    const f = resultFacts([rec('a', 96, [['Creatinine', 80]]), rec('b', 2, [['Creatinine', 170]])], adult, NOW);
    expect(f.aki).toBeTruthy();
    const r = resultFlags(['Diclofenac 50 mg'], f);
    expect(r[0].message).toMatch(/Avoid NSAIDs in acute kidney injury/);
  });
  it('potassium ≥ 5.5 with ACEi / spironolactone / K / trimethoprim; < 3.0 with digoxin or QT drugs', () => {
    const hi = resultFacts([rec('a', 3, [['Potassium', 6.2]])], adult, NOW);
    for (const d of ['Lisinopril', 'Spironolactone', 'Potassium chloride', 'Trimethoprim']) {
      expect(resultFlags([d], hi).some(x => x.id.startsWith('labrx:k-high'))).toBe(true);
    }
    expect(resultFlags(['Lisinopril'], hi).find(x => x.id.startsWith('labrx:k-high'))!.severity).toBe('major');
    const lo = resultFlags(['Digoxin', 'Ciprofloxacin', 'Ondansetron'], resultFacts([rec('a', 3, [['K', 2.8]])], adult, NOW));
    expect(lo.filter(x => x.id.startsWith('labrx:k-low'))).toHaveLength(3);
  });
  it('clotting: warfarin over range; heparin with platelets halving or < 50; anticoagulant before a booked op with INR > 1.5', () => {
    expect(resultFlags(['Warfarin'], resultFacts([rec('a', 3, [['INR', 4.2]])], adult, NOW))[0].message).toMatch(/above the usual warfarin range/);
    const fall = resultFacts([rec('a', 120, [['Platelets', 260]]), rec('b', 2, [['Platelets', 110]])], adult, NOW);
    expect(resultFlags(['Heparin 5000 units'], fall)[0].message).toMatch(/4Ts/);
    expect(resultFlags(['Enoxaparin'], resultFacts([rec('a', 2, [['Platelet count', 40]])], adult, NOW)).some(x => x.id.startsWith('labrx:plt-low'))).toBe(true);
    const op = resultFacts([rec('a', 2, [['INR', 1.9]])], { ...adult, surgeries: [{ scheduledDate: new Date(NOW.getTime() + 3 * D), status: 'scheduled' }] }, NOW);
    expect(resultFlags(['Clopidogrel'], op)[0].message).toMatch(/plan when Clopidogrel stops before theatre/);
  });
  it('liver and glucose', () => {
    const liver = resultFacts([rec('a', 2, [['ALT', 200, 'U/L']])], adult, NOW);
    expect(resultFlags(['Paracetamol 1 g'], liver)[0].message).toMatch(/paracetamol with liver injury/);
    expect(resultFlags(['Isoniazid'], liver)[0]).toMatchObject({ severity: 'major' });
    expect(resultFlags(['Methotrexate'], liver)[0].message).toMatch(/hepatotoxic/);
    const low = resultFacts([rec('a', 2, [['Glucose', 2.8, 'mmol/L']])], adult, NOW);
    expect(resultFlags(['Insulin (soluble)', 'Gliclazide'], low).filter(x => x.id.startsWith('labrx:glucose-low'))).toHaveLength(2);
    const high = resultFacts([rec('a', 2, [['Glucose', 16]])], adult, NOW);
    expect(resultFlags(['Dexamethasone 8 mg'], high)[0].message).toMatch(/raises glucose further/);
  });
  it('children get the BNF for Children line, topical routes are skipped, results older than 7 days are not used', () => {
    const child = resultFacts([rec('a', 2, [['eGFR', 25]])], { ageYears: 9, sex: 'female' }, NOW);
    expect(resultFlags(['Enoxaparin'], child)[0].message).toMatch(/BNF for Children/);
    expect(resultFlags([{ name: 'Ibuprofen gel', route: 'topical' }], resultFacts([rec('a', 2, [['eGFR', 20]])], adult, NOW))).toHaveLength(0);
    expect(resultFacts([rec('a', 10 * 24, [['Potassium', 6.5]])], adult, NOW).k).toBeUndefined();
  });
  it('the reason to continue is written for the prescription record', () => {
    const f = resultFlags(['Metformin'], resultFacts([rec('a', 24, [['eGFR', 25]])], adult, NOW));
    const text = resultOverrideText(f, { [f[0].id]: 'Renal team agreed, single dose' }, NOW);
    expect(text.Metformin).toMatch(/RESULT WARNING continued .*from yesterday.*Renal team agreed/);
  });
});

describe('key trends', () => {
  it('charts the key tests in canonical units, adds calculated eGFR, drops a gas potassium', () => {
    const records = recordsFromApi(
      [{ investigation_id: 1, result_date: '2026-12-29T08:00:00Z', test_name: 'Haemoglobin', result_value: '95', unit: 'g/L' },
        { investigation_id: 2, result_date: '2026-12-30T08:00:00Z', test_name: 'Creatinine', result_value: '1.2', unit: 'mg/dL' }],
      [{ id: 7, created_at: '2026-12-30T10:00:00Z', results: [{ test_name: 'pH', result_value: '7.31' }, { test_name: 'Potassium', result_value: '5.9' }] }],
    );
    const t = keyTrendSeries(records, { ageYears: 60, sex: 'female' });
    expect(t.find(s => s.key === 'hb')!.points[0].value).toBe(9.5);
    expect(t.find(s => s.key === 'creatinine')!.points[0].value).toBeCloseTo(106.08, 1);
    expect(t.find(s => s.key === 'egfr')!.points[0].calculated).toBe(true);
    expect(t.find(s => s.key === 'k')).toBeUndefined();
  });
});

describe('repeat tests', () => {
  it('a review line becomes a pre-filled request with its due time', () => {
    const s = repeatFromLine('Repeat electrolytes, urea and creatinine after 6–12 hours of correction, then daily until normal.', { title: 'E/U/Cr review', now: NOW })!;
    expect(s.tests.map(t => t.test)).toEqual(['Urea, electrolytes and creatinine']);
    expect(s.dueAt.getTime()).toBe(NOW.getTime() + 12 * H);
    expect(s.priority).toBe('urgent');
    expect(repeatFromLine('Recheck in 15 minutes', { title: 'x', contextCodes: ['glucose'], now: NOW })).toBeNull();
    expect(repeatFromLine('Give oral potassium', { title: 'x', now: NOW })).toBeNull();
  });
  it('clears when a newer result of that test is saved; overdue when past due', () => {
    const due = new Date(NOW.getTime() - 2 * H);
    const { requests, source } = repeatRequests([{ code: 'eucr', test: 'Urea, electrolytes and creatinine', category: 'kidney_function', resultKeys: ['na', 'k', 'urea', 'creatinine'] }], due, 'K 6.1');
    const order = { id: 11, patient_id: 5, test_name: requests[0].test, status: 'pending', ordered_at: new Date(NOW.getTime() - 20 * H).toISOString(),
      clinical_notes: `${source}: ${requests[0].fields.join(', ')}` };
    expect(repeatDueOf(order.clinical_notes)?.getTime()).toBe(due.getTime());
    const before = pendingRepeats([order], { '5': [rec('old', 30, [['Potassium', 6.1]])] }, NOW);
    expect(before).toHaveLength(1);
    expect(before[0]).toMatchObject({ overdue: true, reason: 'K 6.1' });
    expect(pendingRepeats([order], { '5': [rec('old', 30, [['Potassium', 6.1]]), rec('new', 1, [['Potassium', 5.0]])] }, NOW)).toHaveLength(0);
    expect(pendingRepeats([{ ...order, status: 'completed' }], {}, NOW)).toHaveLength(0);
    expect(pendingRepeats([{ ...order, clinical_notes: 'Plain request' }], {}, NOW)).toHaveLength(0);
  });
});
