import { describe, expect, it } from 'vitest';
import { labReviewText, parseRange, reviewLabRows, type LabRow } from '../clinical/labs/labReview';

// Values from a real-format report; no patient details.
const FBC: LabRow[] = [
  { test_name: 'MCH', result_value: '25.3', unit: 'pg', reference_range: '27—34' },
  { test_name: 'RDW-CV', result_value: '32.8', unit: '%', reference_range: '11—16' },
  { test_name: 'RDW-SD', result_value: '90.5', unit: 'fL', reference_range: '35—56' },
  { test_name: 'RBC', result_value: '2.88', unit: '10^12/L', reference_range: '3.5—5.5' },
  { test_name: 'PLT', result_value: '264', unit: '10^9/L', reference_range: '100—300' },
  { test_name: 'WBC', result_value: '16.92', unit: '10^9/L', reference_range: '4—10' },
  { test_name: 'HGB', result_value: '7.4', unit: 'g/dL', reference_range: '11—16' },
  { test_name: 'BAS%', result_value: '0.2', unit: '%', reference_range: '0—1' },
  { test_name: 'EOS%', result_value: '—', unit: '%', reference_range: '0.5—5' },
  { test_name: 'MON%', result_value: '5.7', unit: '%', reference_range: '3—12' },
  { test_name: 'NEU%', result_value: '78.2', unit: '%', reference_range: '50—70' },
  { test_name: 'MCV', result_value: '74.1', unit: 'fL', reference_range: '80—100' },
  { test_name: 'MCHC', result_value: '34.8', unit: 'g/dL', reference_range: '32—36' },
  { test_name: 'LYM%', result_value: '15.9', unit: '%', reference_range: '20—40' },
  { test_name: 'HCT', result_value: '21.4', unit: '%', reference_range: '37—54' },
];
const EUCR: LabRow[] = [
  { test_name: 'Bicarbonate', result_value: '24', unit: 'mmol/l', reference_range: '22—30' },
  { test_name: 'Chloride', result_value: '87', unit: 'mmol/l', reference_range: '96—110' },
  { test_name: 'Potassium', result_value: '2.7', unit: 'mmol/l', reference_range: '3.5—5' },
  { test_name: 'Sodium', result_value: '110', unit: 'mmol/l', reference_range: '135—145' },
  { test_name: 'Urea', result_value: '12', unit: 'mg/dl', reference_range: '< 40' },
  { test_name: 'Creatinine', result_value: '-0.9', unit: 'mg/dl', reference_range: '< 1.6' },
];
const who = { age: 45, sex: 'female' as const, weightKg: 60 };

describe('lab review — midpoint targets', () => {
  it('reads printed ranges, including em-dashes and one-sided limits', () => {
    expect(parseRange('11—16')).toEqual({ low: 11, high: 16 });
    expect(parseRange('< 40')).toEqual({ high: 40 });
    expect(parseRange('')).toBeNull();
  });

  it('electrolytes: deficits to the midpoint with safe day-1 limits', () => {
    const rv = reviewLabRows(EUCR, who);
    const na = rv.values.find(v => v.key === 'na')!;
    expect(na.target).toBe(140);
    expect(na.status).toBe('low');
    const naC = rv.corrections.find(c => c.key === 'na')!;
    // TBW 60 × 0.5 = 30 L; 30 × (140 − 110) = 900 mmol
    expect(naC.calculation.join(' ')).toContain('= 900 mmol');
    expect(naC.limits[0]).toContain('8 mmol/L'); // low K = high risk
    expect(naC.urgency).toBe('emergency');
    const kC = rv.corrections.find(c => c.key === 'k')!;
    expect(rv.values.find(v => v.key === 'k')!.target).toBe(4.25);
    // (4.25 − 2.7) / 0.3 × 100 = 517 → 520
    expect(kC.calculation[0]).toContain('520 mmol');
    expect(kC.plan[0]).toContain('10 mmol/h');
    const clC = rv.corrections.find(c => c.key === 'cl')!;
    // 0.2 × 60 × (103 − 87) = 192
    expect(clC.calculation[0]).toContain('= 192 mmol');
    expect(rv.corrections.some(c => c.key === 'hco3')).toBe(false);
    // Negative creatinine is a misread, never used.
    expect(rv.checks.some(c => /Creatinine.*physically possible/.test(c))).toBe(true);
    // Na 110 − (87 + 24) = −1 → suspect sample.
    expect(rv.checks.some(c => /Anion gap/.test(c))).toBe(true);
    expect(naC.plan[0]).toMatch(/repeat the sample/i);
    expect(rv.alerts.some(a => /Sodium 110/.test(a))).toBe(true);
    expect(rv.renal!.pattern.join(' ')).toMatch(/losses/);
  });

  it('full blood count: iron-deficiency picture, neutrophilia and the Hb deficit', () => {
    const rv = reviewLabRows(FBC, who);
    const hb = rv.values.find(v => v.key === 'hb')!;
    expect(hb.target).toBe(13.5);
    const text = rv.fbc!.pattern.join(' ');
    expect(text).toMatch(/Severe microcytic hypochromic anaemia/);
    expect(text).toMatch(/iron deficiency/);
    expect(text).toMatch(/Mentzer.*25\.7/);
    expect(text).toMatch(/neutrophilia \(neutrophils 13\.2/);
    expect(text).toMatch(/ratio = 13\.2 ÷ 2\.7 = 4\.9/);
    expect(text).toMatch(/Platelets normal/);
    const hbC = rv.corrections.find(c => c.key === 'hb')!;
    // 60 × 6.1 × 2.4 + 500 = 1378
    expect(hbC.calculation.join(' ')).toContain('≈ 1378 mg');
    expect(hbC.plan[0]).toMatch(/not to the midpoint/);
    expect(rv.values.find(v => v.key === 'rdw_sd')!.status).toBe('high');
    expect(rv.values.find(v => v.key === 'hct')!.status).toBe('low');
    expect(rv.fbc!.actions.join(' ')).toMatch(/source of infection/);
    expect(labReviewText(rv)).toContain('FULL BLOOD COUNT');
  });

  it('asks for the weight instead of guessing it', () => {
    const rv = reviewLabRows(EUCR, { age: null, sex: null, weightKg: null });
    expect(rv.checks.some(c => /weight/.test(c))).toBe(true);
    expect(rv.corrections.find(c => c.key === 'na')!.calculation[0]).toMatch(/Enter the weight/);
  });

  it('high potassium gets measures, not a deficit', () => {
    const rv = reviewLabRows([{ test_name: 'Potassium', result_value: '6.8', unit: 'mmol/L', reference_range: '3.5-5.0' }], who);
    const c = rv.corrections.find(x => x.key === 'k')!;
    expect(c.kind).toBe('excess');
    expect(c.plan.join(' ')).toMatch(/calcium gluconate/);
    expect(rv.alerts[0]).toMatch(/life-threatening/);
  });
});
