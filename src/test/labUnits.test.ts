import { describe, it, expect } from 'vitest';
import {
  LAB_FIELDS, buildFillCandidates, guessUnit, hasUnitChoice, labSpecFor, nameMatches, optionFor, preTicked, recogniseUnit,
  reportedAs, rowsFromLabResults, rowsFromUploads, toFieldValue, unitKey,
} from '../clinical/labUnits';
import { buildTemplate, emptyTemplateData, templateNarrative } from '../clinical/templates/engine';
import { PROCEDURES } from '../clinical/templates/procedures';
import { REVIEW_KINDS } from '../clinical/templates/types';
import { CONDITIONS } from '../clinical/conditions';
import { SCD_ULCER_ID } from '../clinical/templates/scdUlcerReview';
import { toAnalyte } from '../services/clinicianAssistant/analyteMapping';

const spec = (id: string) => LAB_FIELDS[id];
const conv = (id: string, v: number, unit: string) => toFieldValue(spec(id), v, optionFor(spec(id), unit)!);

describe('lab unit conversion', () => {
  it('converts the common report units to the field unit', () => {
    expect(conv('creat', 1.2, 'mg/dL')).toBe(106);
    expect(conv('glucose', 180, 'mg/dL')).toBe(10);
    expect(conv('hb', 105, 'g/L')).toBe(10.5);
    expect(conv('albumin', 3.2, 'g/dL')).toBe(32);
    expect(conv('crp', 4.5, 'mg/dL')).toBe(45);
    expect(conv('wbc', 12500, 'cells/mm³')).toBe(12.5);
    expect(conv('lactate', 36, 'mg/dL')).toBe(4);
    expect(conv('na', 140, 'mEq/L')).toBe(140);
    expect(conv('bili', 2, 'mg/dL')).toBe(34);
    expect(conv('hct', 0.38, 'L/L')).toBe(38);
    expect(conv('vitd', 20, 'ng/mL')).toBe(50);
  });

  it('converts HbA1c mmol/mol to % on the IFCC–NGSP master equation', () => {
    expect(conv('hba1c', 53, 'mmol/mol')).toBe(7);
    expect(conv('hba1c', 75, 'mmol/mol')).toBe(9);
    const o = optionFor(spec('hba1c'), 'mmol/mol')!;
    expect(Math.round(o.fromField(7))).toBe(53);
  });

  it('recognises printed spellings and refuses units it does not know', () => {
    expect(recogniseUnit(spec('creat'), 'umol/L')?.unit).toBe('µmol/L');
    expect(recogniseUnit(spec('creat'), 'mg/dl (calc)')?.unit).toBe('mg/dL');
    expect(recogniseUnit(spec('wbc'), 'x10^9/L')?.unit).toBe('×10⁹/L');
    expect(recogniseUnit(spec('wbc'), '10*3/uL')?.unit).toBe('×10⁹/L');
    expect(recogniseUnit(spec('wbc'), '/cumm')?.unit).toBe('cells/mm³');
    expect(recogniseUnit(spec('hba1c'), 'mmol/mol')?.unit).toBe('mmol/mol');
    expect(recogniseUnit(spec('hba1c'), '%')?.unit).toBe('%');
    expect(recogniseUnit(spec('creat'), 'g/L')).toBeNull();
    expect(recogniseUnit(spec('creat'), '')).toBeNull();
  });

  it('guesses a missing unit only when one reading is plausible', () => {
    expect(guessUnit(spec('creat'), 1.4)?.unit).toBe('mg/dL');
    expect(guessUnit(spec('creat'), 120)?.unit).toBe('µmol/L');
    expect(guessUnit(spec('hba1c'), 8.2)?.unit).toBe('%');
    expect(guessUnit(spec('hba1c'), 64)?.unit).toBe('mmol/mol');
    // CRP 30 could be mg/L or mg/dL — no guess.
    expect(guessUnit(spec('crp'), 30)).toBeNull();
  });

  it('matches test names without mistaking near neighbours', () => {
    expect(nameMatches(spec('creat'), 'Serum creatinine')).toBe(true);
    expect(nameMatches(spec('creat'), 'Creatinine clearance')).toBe(false);
    expect(nameMatches(spec('lactate'), 'Lactate dehydrogenase')).toBe(false);
    expect(nameMatches(spec('ldh'), 'Lactate dehydrogenase')).toBe(true);
    expect(nameMatches(spec('hb'), 'HbA1c')).toBe(false);
    expect(nameMatches(spec('hba1c'), 'HbA1c')).toBe(true);
    expect(nameMatches(spec('hba1c'), 'Glycated haemoglobin')).toBe(true);
    expect(nameMatches(spec('lymph'), 'Lymphocytes %')).toBe(false);
    expect(nameMatches(spec('cd4'), 'CD4 count')).toBe(true);
    expect(nameMatches(spec('cd4'), 'CD4 %')).toBe(false);
  });

  it('the engine no longer halves an electrolyte reported in mEq/L', () => {
    expect(toAnalyte('Sodium', '140', 'mEq/L').analyte?.value).toBe(140);
    expect(toAnalyte('Potassium', '4.2', 'mEq/L').analyte?.value).toBe(4.2);
    expect(toAnalyte('Bicarbonate', '24', 'meq/l').analyte?.value).toBe(24);
    // Calcium is divalent: mEq/L still halves.
    expect(toAnalyte('Calcium', '4.6', 'mEq/L').analyte?.value).toBe(2.3);
  });
});

describe('every lab field in every review has a unit spec', () => {
  const templates = [
    ...PROCEDURES.flatMap(p => REVIEW_KINDS.map(k => k.kind).filter(k => k !== 'wound_review' && k !== 'condition_review').map(k => buildTemplate(k, p.id))),
    buildTemplate('wound_review', null),
    buildTemplate('wound_review', SCD_ULCER_ID),
    ...CONDITIONS.map(c => buildTemplate('condition_review', c.id)),
    ...[2, 10].flatMap(age => CONDITIONS.map(c => buildTemplate('condition_review', c.id, { ageYears: age }))),
  ];
  const LAB_IDS = new Set(['creat', 'rbs', 'glucose', 'hb', 'hb_burn', 'hb_post', 'albumin', 'crp', 'wbc', 'lymph', 'lactate', 'na', 'bili', 'ferritin', 'hba1c', 'hct', 'vitd', 'zinc', 'cd4', 'egfr', 'esr', 'ldh', 'retic', 'hbf']);

  it('finds a spec whose field unit is the question unit', () => {
    const missing: string[] = [];
    let seen = 0;
    for (const t of templates) for (const s of t.sections) for (const q of s.questions) {
      if (q.type !== 'number' || !LAB_IDS.has(q.id)) continue;
      seen++;
      if (!labSpecFor(q)) missing.push(`${t.id}/${s.id}.${q.id} (${q.unit})`);
    }
    expect(seen).toBeGreaterThan(20);
    expect(missing).toEqual([]);
  });

  it('a non-lab field with a lab-like id is left alone', () => {
    expect(labSpecFor({ id: 'na', type: 'number', unit: 'mm' })).toBeNull();
    expect(labSpecFor({ id: 'creat', type: 'select' })).toBeNull();
    expect(hasUnitChoice(labSpecFor({ id: 'egfr', type: 'number', unit: 'mL/min/1.73m²' }))).toBe(false);
    expect(hasUnitChoice(labSpecFor({ id: 'creat', type: 'number', unit: 'µmol/L' }))).toBe(true);
    expect(unitKey('× 10⁹/L')).toBe(unitKey('×10⁹/L'));
  });
});

describe('fill candidates', () => {
  const fields = [
    { section: 'labs', question: { id: 'creat', label: 'Creatinine', type: 'number', unit: 'µmol/L' } },
    { section: 'labs', question: { id: 'hba1c', label: 'HbA1c', type: 'number', unit: '%' } },
    { section: 'labs', question: { id: 'wbc', label: 'White cell count', type: 'number', unit: '× 10⁹/L' } },
    { section: 'labs', question: { id: 'crp', label: 'CRP', type: 'number', unit: 'mg/L' } },
    { section: 'labs', question: { id: 'albumin', label: 'Serum albumin', type: 'number', unit: 'g/L' } },
  ];

  it('takes the latest result, recognises its unit and converts it', () => {
    const rows = rowsFromLabResults([
      { test_name: 'Creatinine', result_value: '90', unit: 'umol/L', result_date: '2026-12-01' },
      { test_name: 'Creatinine', result_value: '1.5', unit: 'mg/dL', result_date: '2026-12-20' },
      { test_name: 'HbA1c', result_value: '64', unit: 'mmol/mol', result_date: '2026-12-10' },
      { test_name: 'WBC', result_value: '14,200', unit: 'cells/mm3', result_date: '2026-12-20' },
      { test_name: 'CRP', result_value: '12', unit: 'mg/furlong', result_date: '2026-12-20' },
      { test_name: 'Albumin', result_value: '28', unit: '', result_date: '2026-12-20' },
    ]);
    const c = Object.fromEntries(buildFillCandidates(fields, rows).map(x => [x.questionId, x]));
    expect(c.creat.fieldValue).toBe(133);
    expect(c.creat.rawValue).toBe(1.5);
    expect(c.creat.unitStatus).toBe('recognised');
    expect(preTicked(c.creat)).toBe(true);
    expect(c.hba1c.fieldValue).toBe(8);
    expect(c.wbc.fieldValue).toBe(14.2);
    expect(c.crp.unitStatus).toBe('unknown');
    expect(c.crp.fieldValue).toBeNull();
    expect(preTicked(c.crp)).toBe(false);
    expect(c.albumin.unitStatus).toBe('guessed');
    expect(c.albumin.fieldValue).toBe(28);
    expect(preTicked(c.albumin)).toBe(false);
  });

  it('reads uploaded results stored as JSON text, and skips bounds like "< 5"', () => {
    const rows = rowsFromUploads([
      { created_at: '2026-12-21', results: JSON.stringify({ results: [{ test_name: 'Serum creatinine', result_value: '2.0', unit: 'mg/dL' }, { test_name: 'CRP', result_value: '< 5', unit: 'mg/L' }] }) },
    ]);
    const list = buildFillCandidates(fields, rows);
    expect(list.map(x => x.questionId)).toEqual(['creat']);
    expect(list[0].fieldValue).toBe(177);
  });

  it('uses a scan-resolved analyte key rather than re-matching the label', () => {
    const list = buildFillCandidates(fields, [{ testName: 'Bilirubin (total)', value: 9, unit: 'g/dL', origin: 'Scanned report', analyteKey: 'albumin' }]);
    expect(list[0]?.questionId).toBe('albumin');
    expect(list[0]?.fieldValue).toBe(90);
    expect(list[0]?.implausible).toBe(true);
  });
});

describe('the note records the unit the report used', () => {
  it('appends "reported as" when the unit differs', () => {
    expect(reportedAs({ unit: 'mg/dL', entered: 1.2 }, 'µmol/L')).toBe(' (reported as 1.2 mg/dL)');
    expect(reportedAs({ unit: '×10⁹/L', entered: 8 }, '× 10⁹/L')).toBe('');
    const t = buildTemplate('condition_review', CONDITIONS[0].id);
    const s = t.sections.find(x => x.questions.some(q => q.id === 'creat'))!;
    const data = { ...emptyTemplateData(t), answers: { [s.id]: { creat: 106 } }, labUnits: { [`${s.id}.creat`]: { unit: 'mg/dL', entered: 1.2 } } };
    expect(templateNarrative(t, data, { patientLabel: 'Test Patient', author: 'Dr Test' })).toContain('Creatinine: 106 µmol/L (reported as 1.2 mg/dL)');
  });
});

describe('fields held in another unit of the test (Limb Salvage)', () => {
  it('rebases creatinine onto mg/dL with µmol/L as the alternative', () => {
    const s = labSpecFor({ id: 'creatinine', type: 'number', unit: 'mg/dL' })!;
    expect(s.options[0].unit).toBe('mg/dL');
    expect(toFieldValue(s, 106, optionFor(s, 'µmol/L')!)).toBe(1.2);
    expect(s.decimals).toBe(2);
    expect(guessUnit(s, 1.2)?.unit).toBe('mg/dL');
    expect(guessUnit(s, 110)?.unit).toBe('µmol/L');
  });

  it('BUN: urea mmol/L converts, and "mg/dL" follows the test name', () => {
    const s = labSpecFor({ id: 'bun', type: 'number', unit: 'mg/dL' })!;
    expect(toFieldValue(s, 7, optionFor(s, 'mmol/L (urea)')!)).toBe(20);
    const fields = [{ section: 'df', question: { id: 'bun', label: 'BUN', type: 'number', unit: 'mg/dL' } }];
    const urea = buildFillCandidates(fields, [{ testName: 'Serum urea', value: 43, unit: 'mg/dL', origin: 'Lab result', date: '2026-12-20' }]);
    expect(urea[0].option?.unit).toBe('mg/dL (urea)');
    expect(urea[0].fieldValue).toBe(20);
    const bun = buildFillCandidates(fields, [{ testName: 'BUN', value: 20, unit: 'mg/dL', origin: 'Lab result', date: '2026-12-20' }]);
    expect(bun[0].option?.unit).toBe('mg/dL (BUN)');
    expect(bun[0].fieldValue).toBe(20);
    const si = buildFillCandidates(fields, [{ testName: 'Urea', value: 7.1, unit: 'mmol/L', origin: 'Lab result', date: '2026-12-20' }]);
    expect(si[0].fieldValue).toBe(20);
  });

  it('every Limb Salvage lab field has a spec in its own unit', () => {
    for (const [id, unit] of [['hba1c', '%'], ['creatinine', 'mg/dL'], ['bun', 'mg/dL'], ['wbc', '×10⁹/L'], ['crp', 'mg/L'], ['procalcitonin', 'ng/mL'], ['lactate', 'mmol/L'], ['esr', 'mm/hr']]) {
      expect(labSpecFor({ id, type: 'number', unit }), id).not.toBeNull();
    }
  });
});
