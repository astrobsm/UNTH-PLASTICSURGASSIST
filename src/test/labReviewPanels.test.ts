import { describe, expect, it } from 'vitest';
import { hasReviewableTests, labReviewText, reviewLabRows, type LabRow } from '../clinical/labs/labReview';

// Synthetic report values in the formats local laboratories print.
const who = { age: 45, sex: 'female' as const, weightKg: 60 };
const card = (rv: ReturnType<typeof reviewLabRows>, key: string) => rv.corrections.find(c => c.key === key)!;
const panel = (rv: ReturnType<typeof reviewLabRows>, key: string) => rv.panels.find(p => p.key === key)!;
const val = (rv: ReturnType<typeof reviewLabRows>, key: string) => rv.values.find(v => v.key === key)!;

describe('lab review — liver function and serum proteins', () => {
  const LFT: LabRow[] = [
    { test_name: 'T. BIL', result_value: '45', unit: 'umol/L', reference_range: '3 - 17' },
    { test_name: 'D. BIL', result_value: '32', unit: 'umol/L', reference_range: '0 - 5' },
    { test_name: 'ALT (SGPT)', result_value: '180', unit: 'U/L', reference_range: '0 - 40' },
    { test_name: 'AST (SGOT)', result_value: '150', unit: 'U/L', reference_range: '0 - 40' },
    { test_name: 'ALP', result_value: '120', unit: 'U/L', reference_range: '40 - 130' },
    { test_name: 'T. PROTEIN', result_value: '82', unit: 'g/L', reference_range: '60 - 80' },
    { test_name: 'ALBUMIN', result_value: '24', unit: 'g/L', reference_range: '35 - 50' },
  ];

  it('reads the abbreviations and derives globulin and the A/G ratio', () => {
    expect(hasReviewableTests(LFT)).toBe(true);
    const rv = reviewLabRows(LFT, who);
    expect(val(rv, 'bilirubinTotal').value).toBe(45);
    expect(val(rv, 'bilirubinDirect').status).toBe('high');
    expect(val(rv, 'totalProtein').value).toBe(82);
    expect(val(rv, 'globulin').value).toBe(58);
    expect(val(rv, 'globulin').status).toBe('high');
    expect(val(rv, 'ag_ratio').value).toBe(0.41);
    expect(val(rv, 'albumin').target).toBe(42.5);
  });

  it('albumin deficit explains why infusion cannot correct it, and gives the protein need', () => {
    const rv = reviewLabRows(LFT, who);
    const c = card(rv, 'albumin');
    expect(c.kind).toBe('deficit');
    const calc = c.calculation.join(' ');
    // 18.5 × 2.4 L ÷ 0.4 = 111 g → 6 bottles
    expect(calc).toContain('≈ 111 g');
    expect(calc).toMatch(/6 bottles/);
    expect(calc).toContain('= 90 g of protein');
    expect(c.plan.join(' ')).toMatch(/not to correct the number/);
  });

  it('transaminases, conjugated bilirubin and the R ratio', () => {
    const rv = reviewLabRows(LFT, who);
    expect(card(rv, 'transaminases').calculation.join(' ')).toMatch(/4\.5 × the upper limit/);
    expect(card(rv, 'bilirubin').calculation.join(' ')).toMatch(/Conjugated fraction = 32 ÷ 45 = 71% — mostly conjugated/);
    const p = panel(rv, 'liver').pattern.join(' ');
    expect(p).toMatch(/R ratio .* = 4\.9 — mixed/);
    expect(card(rv, 'globulin').plan.join(' ')).toMatch(/myeloma/);
    expect(panel(rv, 'proteins').pattern.join(' ')).toMatch(/below 1/);
    expect(labReviewText(rv)).toContain('LIVER FUNCTION');
  });
});

describe('lab review — clotting profile', () => {
  const COAG: LabRow[] = [
    { test_name: 'PT', result_value: '22', unit: 'sec', reference_range: '11 - 14' },
    { test_name: 'INR', result_value: '2.1', unit: '', reference_range: '0.8 - 1.2' },
    { test_name: 'KCCT', result_value: '48', unit: 'sec', reference_range: '25 - 35' },
    { test_name: 'Fibrinogen', result_value: '0.9', unit: 'g/L', reference_range: '2 - 4' },
  ];
  it('INR, APTT (KCCT) and fibrinogen with weight-based products', () => {
    const rv = reviewLabRows(COAG, who);
    expect(val(rv, 'aptt').value).toBe(48);
    const inr = card(rv, 'inr');
    expect(inr.calculation.join(' ')).toContain('FFP 15 mL/kg = 900 mL');
    expect(inr.target).toMatch(/INR ≤ 1\.5/);
    expect(inr.plan.join(' ')).toMatch(/vitamin K 10 mg IV/);
    expect(card(rv, 'aptt').plan.join(' ')).toMatch(/heparin/);
    const fib = card(rv, 'fibrinogen');
    // (3 − 0.9) × 2.4 = 5.04 g → 26 units; 1 per 10 kg = 6
    expect(fib.calculation.join(' ')).toMatch(/≈ 5 g ≈ 26 units/);
    expect(fib.calculation.join(' ')).toContain('= 6 units');
    expect(rv.alerts.some(a => /Fibrinogen 0\.9/.test(a))).toBe(true);
    const p = panel(rv, 'clotting');
    expect(p.pattern.join(' ')).toMatch(/common pathway/);
    expect(p.actions.join(' ')).toMatch(/INR 2\.1 ✗/);
  });
});

describe('lab review — glucose and HbA1c', () => {
  it('fasting glucose uses the fasting range; HbA1c in mmol/mol is converted', () => {
    const rv = reviewLabRows([
      { test_name: 'FBS', result_value: '9.8', unit: 'mmol/L' },
      { test_name: 'HbA1c', result_value: '75', unit: 'mmol/mol' },
    ], who);
    const g = val(rv, 'glucose');
    expect(g.label).toBe('Glucose (fasting)');
    expect(g.high).toBe(5.5);
    expect(g.status).toBe('high');
    expect(card(rv, 'glucose').calculation.join(' ')).toContain('= 18–30 units a day');
    expect(val(rv, 'hba1c').value).toBe(9);
    const a = card(rv, 'hba1c');
    expect(a.urgency).toBe('urgent');
    expect(a.plan.join(' ')).toMatch(/defer ELECTIVE surgery/);
    expect(panel(rv, 'glucose').pattern.join(' ')).toMatch(/sickle cell/);
    // HbA1c must not be read as haemoglobin.
    expect(rv.values.some(v => v.key === 'hb')).toBe(false);
  });

  it('hypoglycaemia is an alert with a treatment', () => {
    const rv = reviewLabRows([{ test_name: 'Random blood sugar', result_value: '2.6', unit: 'mmol/L' }], who);
    expect(rv.alerts[0]).toMatch(/hypoglycaemia/);
    expect(card(rv, 'glucose').urgency).toBe('emergency');
  });
});

describe('lab review — calcium (albumin-corrected), magnesium, phosphate', () => {
  it('corrects calcium for albumin and builds weight-based replacement', () => {
    const rv = reviewLabRows([
      { test_name: 'Calcium', result_value: '1.85', unit: 'mmol/L', reference_range: '2.20 - 2.60' },
      { test_name: 'Albumin', result_value: '25', unit: 'g/L', reference_range: '35 - 50' },
      { test_name: 'Mg', result_value: '0.45', unit: 'mmol/L', reference_range: '0.70 - 1.00' },
      { test_name: 'Phosphate', result_value: '0.30', unit: 'mmol/L', reference_range: '0.80 - 1.45' },
    ], who);
    expect(val(rv, 'calcium_corr').value).toBe(2.15);
    const ca = card(rv, 'calcium');
    // 0.2 × 60 × 0.25 = 3 mmol ≈ 13 mL
    expect(ca.calculation.join(' ')).toContain('≈ 3 mmol ≈ 13 mL of 10% calcium gluconate');
    expect(ca.plan[0]).toMatch(/Replace magnesium FIRST/);
    expect(card(rv, 'magnesium').urgency).toBe('urgent');
    expect(card(rv, 'phosphate').calculation.join(' ')).toContain('0.32 mmol/kg = 19 mmol');
    expect(card(rv, 'phosphate').plan.join(' ')).toMatch(/REFEEDING/);
  });

  it('high calcium gets measures', () => {
    const rv = reviewLabRows([{ test_name: 'Calcium', result_value: '3.3', unit: 'mmol/L', reference_range: '2.2-2.6' }], who);
    const c = card(rv, 'calcium');
    expect(c.kind).toBe('excess');
    expect(c.urgency).toBe('urgent');
    expect(c.plan.join(' ')).toMatch(/zoledronic acid/);
  });
});

describe('lab review — blood gas', () => {
  const ABG: LabRow[] = [
    { test_name: 'pH', result_value: '7.21', unit: '' },
    { test_name: 'pCO2', result_value: '28', unit: 'mmHg' },
    { test_name: 'pO2', result_value: '85', unit: 'mmHg' },
    { test_name: 'HCO3', result_value: '11', unit: 'mmol/L' },
    { test_name: 'BE', result_value: '-15', unit: 'mmol/L' },
    { test_name: 'Lactate', result_value: '5.2', unit: 'mmol/L' },
    { test_name: 'Na', result_value: '138', unit: 'mmol/L' },
    { test_name: 'Cl', result_value: '104', unit: 'mmol/L' },
  ];
  it('classifies the acid–base disorder and builds the bicarbonate and fluid numbers', () => {
    const rv = reviewLabRows(ABG, who);
    const p = panel(rv, 'gas').pattern.join(' ');
    expect(p).toMatch(/Metabolic acidosis/);
    expect(p).toMatch(/Anion gap 23/);
    expect(p).toMatch(/Delta ratio/);
    const ph = card(rv, 'ph');
    expect(ph.urgency).toBe('urgent');
    expect(ph.calculation.join(' ')).toContain('0.3 × 60 × 15 ≈ 270 mmol');
    expect(card(rv, 'lactate').calculation.join(' ')).toContain('= 1800 mL');
    expect(rv.alerts.some(a => /Lactate 5\.2/.test(a))).toBe(true);
  });

  it('a pH on its own is not read as a blood gas, and a urinalysis does not open the review', () => {
    const rv = reviewLabRows([{ test_name: 'pH', result_value: '6.0', unit: '' }], who);
    expect(rv.corrections.length).toBe(0);
    expect(rv.alerts.length).toBe(0);
    expect(hasReviewableTests([{ test_name: 'pH', result_value: '6.0' }])).toBe(false);
    expect(hasReviewableTests([
      { test_name: 'Glucose', result_value: 'Negative' }, { test_name: 'Nitrite', result_value: 'Negative' }, { test_name: 'pH', result_value: '6.0' },
    ])).toBe(false);
    expect(hasReviewableTests([{ test_name: 'CA 125', result_value: '40' }])).toBe(false);
  });
});

describe('lab review — inflammatory markers and LRINEC', () => {
  it('CRP and ESR measures; LRINEC when all six values are present', () => {
    const rv = reviewLabRows([
      { test_name: 'CRP', result_value: '180', unit: 'mg/L', reference_range: '< 6' },
      { test_name: 'ESR', result_value: '95', unit: 'mm/hr', reference_range: '0 - 20' },
      { test_name: 'WBC', result_value: '18', unit: '10^9/L', reference_range: '4 - 10' },
      { test_name: 'HGB', result_value: '10.5', unit: 'g/dL', reference_range: '12 - 16' },
      { test_name: 'Sodium', result_value: '132', unit: 'mmol/L', reference_range: '135 - 145' },
      { test_name: 'Creatinine', result_value: '150', unit: 'umol/L', reference_range: '45 - 90' },
      { test_name: 'Glucose', result_value: '12', unit: 'mmol/L' },
    ], who);
    expect(card(rv, 'crp').plan.join(' ')).toMatch(/day 2–3/);
    expect(card(rv, 'esr').plan[0]).toMatch(/OSTEOMYELITIS/);
    const p = panel(rv, 'inflammation').pattern.join(' ');
    // 4 + 1 + 2 + 2 + 2 + 1 = 12
    expect(p).toMatch(/LRINEC score 12/);
    expect(rv.alerts.some(a => /LRINEC 12/.test(a))).toBe(true);
  });
});
