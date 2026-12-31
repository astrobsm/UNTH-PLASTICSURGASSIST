/**
 * Antibiotic stewardship (CAREBRIDGE #305 rules, awaiting UNTH consultant
 * confirmation): culture against the drug, IV to oral, stop / review dates,
 * surgical prophylaxis beyond 24 hours. Fictional patients and values only.
 */
import { describe, expect, it } from 'vitest';
import {
  ABX_INDICATIONS, ABX_RULES, ABX_STEWARDSHIP_UNTH_CONFIRMED, CAREBRIDGE_RULES_LABEL, abxFacts, abxFlags, abxLinesOf, abxReviewState,
  abxWardItems, antibioticOf, courseDays, defaultReviewAt, isCourseOver, latestCulture, readAbxTags, stripAbxTags, writeAbxTags,
  type AbxFactsInput, type AbxLine,
} from '../clinical/prescribing/antibioticRules';
import type { LabRecord } from '../clinical/preop/labPoints';

const H = 3_600_000;
const DAY = 24 * H;
const NOW = new Date('2026-12-31T10:00:00Z');
const ago = (days: number) => new Date(NOW.getTime() - days * DAY).toISOString();
const hoursAgo = (h: number) => new Date(NOW.getTime() - h * H);
let seq = 0;
const lab = (at: string, rows: Array<[string, string, string?]>, name = 'Results'): LabRecord => ({
  id: `lab-abx-${++seq}`, test_name: name, status: 'completed', ordered_at: at, completed_at: at,
  results: rows.map(([test_name, result_value, unit]) => ({ test_name, result_value, ...(unit ? { unit } : {}) })),
});
const swab = (at: string, organism: string, sensitive: string, resistant: string) => lab(at, [
  ['Organism(s) isolated', organism], ['Sensitive to', sensitive], ['Resistant to', resistant],
], 'Wound swab M/C/S');

const facts = (over: Partial<AbxFactsInput> = {}) => abxFacts({ labRecords: [], temperatures: [], recordText: '', ageYears: 45, ...over }, NOW);
const line = (name: string, route: string, startedHoursAgo: number, extra: Partial<AbxLine> = {}): AbxLine =>
  ({ lineId: `rx-${name}`, name, route, frequency: '8 hourly', startedAt: hoursAgo(startedHoursAgo), ...extra });
const temps = (...vals: number[]) => vals.map((v, i) => ({ at: NOW.getTime() - (i + 1) * 4 * H, value: v }));

describe('antibiotic stewardship: which medicines, and the label', () => {
  it('knows systemic antibiotics (and local brands), not antifungals or topical use', () => {
    expect(antibioticOf('Ceftriaxone', 'IV')?.key).toBe('ceftriaxone');
    expect(antibioticOf('Rocephin 1g', 'IV')?.key).toBe('ceftriaxone');
    expect(antibioticOf('Flucloxacillin 500 mg', 'oral')?.key).toBe('flucloxacillin');
    expect(antibioticOf('Ampiclox 500 mg', 'oral')?.key).toBe('flucloxacillin');
    expect(antibioticOf('Flagyl', 'oral')?.key).toBe('metronidazole');
    expect(antibioticOf('Fluconazole', 'oral')).toBeUndefined();
    expect(antibioticOf('Paracetamol', 'oral')).toBeUndefined();
    expect(antibioticOf('Fusidic acid', 'topical')).toBeUndefined();
  });

  it('carries the CAREBRIDGE label and stays draft until a UNTH consultant confirms', () => {
    expect(ABX_STEWARDSHIP_UNTH_CONFIRMED).toBe(false);
    expect(CAREBRIDGE_RULES_LABEL).toMatch(/Rules as confirmed for CAREBRIDGE 30 Dec 2026 — awaiting UNTH consultant confirmation/);
    expect(ABX_RULES).toMatchObject({ cultureDays: 30, ivSwitchFromHours: 48, ivReviewHours: 72, afebrileBelow: 37.8, afebrileHours: 24, afebrileMinReadings: 2, markerDays: 7, prophylaxisHours: 24 });
  });
});

describe('antibiotic stewardship: culture against the drug', () => {
  const culture = swab(ago(2), 'Staphylococcus aureus', 'Clindamycin, Doxycycline, Co-trimoxazole', 'Amoxicillin, Ciprofloxacin');

  it('reads the newest culture of the last 30 days', () => {
    const c = latestCulture([culture, swab(ago(40), 'Pseudomonas aeruginosa', 'Ceftazidime', 'Ceftriaxone')], NOW)!;
    expect(c.recordId).toBe(String(culture.id));
    expect(c.organisms[0].name).toMatch(/Staphylococcus aureus/);
    expect(latestCulture([swab(ago(40), 'Pseudomonas aeruginosa', 'Ceftazidime', 'Ceftriaxone')], NOW)).toBeUndefined();
  });

  it('reads a culture typed as report text in one result row', () => {
    const typed = lab(ago(1), [['Wound swab culture', 'Heavy growth of Klebsiella pneumoniae. Sensitive to: meropenem, gentamicin. Resistant to: ceftriaxone, ciprofloxacin.']], 'Wound Swab Culture');
    const fs = abxFlags([line('Ceftriaxone', 'IV', 10)], facts({ labRecords: [typed] }));
    expect(fs[0]?.severity).toBe('major');
  });

  it('a drug the organism is resistant to is red and names sensitive options', () => {
    const fs = abxFlags([line('Ciprofloxacin', 'oral', 30)], facts({ labRecords: [culture] }));
    expect(fs).toHaveLength(1);
    expect(fs[0]).toMatchObject({ rule: 'culture', severity: 'major' });
    expect(fs[0].message).toMatch(/grew Staphylococcus aureus, resistant to Ciprofloxacin/);
    expect(fs[0].message).toMatch(/Sensitive options in the formulary: .*(Clindamycin|Doxycycline|Co-trimoxazole)/i);
  });

  it('a drug the organism is sensitive to raises nothing; one not tested is a note', () => {
    expect(abxFlags([line('Clindamycin', 'oral', 30)], facts({ labRecords: [culture] }))).toHaveLength(0);
    const fs = abxFlags([line('Metronidazole', 'oral', 30)], facts({ labRecords: [culture] }));
    expect(fs).toHaveLength(1);
    expect(fs[0].severity).toBe('info');
    expect(fs[0].message).toMatch(/was not tested/);
  });

  it('MRSA is resistant to every beta-lactam even when the lab did not list it', () => {
    const mrsa = swab(ago(1), 'MRSA', 'Vancomycin, Doxycycline', 'Flucloxacillin');
    const fs = abxFlags([line('Ceftriaxone', 'IV', 10)], facts({ labRecords: [mrsa] }));
    expect(fs[0].severity).toBe('major');
    expect(fs[0].message).toMatch(/MRSA: resistant to beta-lactams/);
  });

  it('a child gets the BNF for Children line, no adult dose', () => {
    const fs = abxFlags([line('Ciprofloxacin', 'oral', 30)], facts({ labRecords: [culture], ageYears: 6 }));
    expect(fs[0].action).toMatch(/BNF for Children/);
    expect(`${fs[0].message} ${fs[0].action}`).not.toMatch(/\d+\s*mg\b/);
  });

  it('one flag id per culture, rule and line', () => {
    const a = abxFlags([line('Ciprofloxacin', 'oral', 30)], facts({ labRecords: [culture] }))[0];
    const b = abxFlags([line('Ciprofloxacin', 'oral', 30)], facts({ labRecords: [culture] }))[0];
    expect(a.id).toBe(b.id);
    expect(a.id).toMatch(/^abx-r-/);
  });
});

describe('antibiotic stewardship: IV to oral', () => {
  const crpFalling = [lab(ago(3), [['CRP', '180', 'mg/L']]), lab(ago(0.5), [['CRP', '60', 'mg/L']])];

  it('prompts a switch at 48 hours when afebrile 24 h and CRP falling', () => {
    const fs = abxFlags([line('Ceftriaxone', 'IV', 50)], facts({ labRecords: crpFalling, temperatures: temps(37.1, 36.9, 37.0) }));
    expect(fs).toHaveLength(1);
    expect(fs[0].severity).toBe('caution');
    expect(fs[0].message).toMatch(/on IV for 2 days\. Criteria met: no fever for 24 hours \(highest 37\.1 °C\) and CRP 180 → 60\. Consider switching to oral/);
    expect(fs[0].action).toMatch(/improving and can eat and absorb/);
  });

  it('not before 48 hours, not with a fever, not with a rising marker', () => {
    expect(abxFlags([line('Ceftriaxone', 'IV', 40)], facts({ labRecords: crpFalling, temperatures: temps(37.0, 37.0) }))).toHaveLength(0);
    expect(abxFlags([line('Ceftriaxone', 'IV', 50)], facts({ labRecords: crpFalling, temperatures: temps(38.2, 37.0) }))).toHaveLength(0);
    const rising = [lab(ago(3), [['CRP', '60', 'mg/L']]), lab(ago(0.5), [['CRP', '150', 'mg/L']])];
    expect(abxFlags([line('Ceftriaxone', 'IV', 50)], facts({ labRecords: rising, temperatures: temps(37.0, 37.0) }))).toHaveLength(0);
  });

  it('needs at least two temperatures in the last 24 hours', () => {
    expect(facts({ temperatures: temps(37.0) }).afebrile).toBeNull();
    expect(facts({ temperatures: temps(37.0, 36.8) }).afebrile).toMatchObject({ ok: true, readings: 2 });
  });

  it('at 72 hours with criteria not known, a note says what is missing (never assumed)', () => {
    const fs = abxFlags([line('Ceftriaxone', 'IV', 80)], facts());
    expect(fs).toHaveLength(1);
    expect(fs[0].severity).toBe('info');
    expect(fs[0].message).toMatch(/Not yet known: temperatures of the last 24 hours \(at least two\) and a repeat WBC or CRP/);
  });

  it('a deep infection keeps IV: a note, no switch prompt', () => {
    for (const text of ['Chronic osteomyelitis of the tibia', 'Necrotising fasciitis of the thigh', 'Infective endocarditis']) {
      const fs = abxFlags([line('Ceftriaxone', 'IV', 80)], facts({ labRecords: crpFalling, temperatures: temps(37.0, 37.0), recordText: text }));
      expect(fs).toHaveLength(1);
      expect(fs[0].severity).toBe('info');
      expect(fs[0].message).toMatch(/IV continues for/);
    }
  });

  it('oral options come from the culture', () => {
    const culture = swab(ago(2), 'Staphylococcus aureus', 'Clindamycin, Doxycycline', 'Amoxicillin');
    const fs = abxFlags([line('Vancomycin', 'IV', 60)], facts({ labRecords: [...crpFalling, culture], temperatures: temps(37.0, 36.8) }));
    const sw = fs.find(f => /Consider switching/.test(f.message))!;
    expect(sw.message).toMatch(/Oral options the culture is sensitive to: .*(Clindamycin|Doxycycline)/i);
  });
});

describe('antibiotic stewardship: surgical prophylaxis', () => {
  it('beyond 24 hours is amber; a stat dose or under 24 h is not', () => {
    const fs = abxFlags([line('Ceftriaxone', 'IV', 30, { indication: 'surgical_prophylaxis' })], facts());
    expect(fs.find(f => /prophylaxis running for 30 hours/.test(f.message))).toMatchObject({ severity: 'caution', rule: 'prophylaxis' });
    expect(abxFlags([line('Ceftriaxone', 'IV', 30, { indication: 'surgical_prophylaxis', frequency: 'stat' })], facts())).toHaveLength(0);
    expect(abxFlags([line('Ceftriaxone', 'IV', 20, { indication: 'surgical_prophylaxis' })], facts())).toHaveLength(0);
  });

  it('is recognised from the instructions too', () => {
    const fs = abxFlags([line('Cefuroxime', 'IV', 30, { instructions: 'Prophylaxis at induction' })], facts());
    expect(fs.some(f => /surgical prophylaxis/.test(f.message))).toBe(true);
  });

  it('a recorded reason turns the amber into a note', () => {
    const fs = abxFlags([line('Ceftriaxone', 'IV', 30, { indication: 'surgical_prophylaxis', reason: 'contaminated wound, treating infection' })], facts());
    expect(fs[0]).toMatchObject({ severity: 'info' });
    expect(fs[0].message).toMatch(/continued with a reason: contaminated wound/);
  });
});

describe('antibiotic stewardship: stop / review date', () => {
  it('defaults by indication from the start of the course', () => {
    const start = new Date('2026-12-28T08:00:00Z');
    expect(defaultReviewAt('cellulitis', start).toISOString()).toBe('2027-01-02T08:00:00.000Z');
    expect(defaultReviewAt('osteomyelitis', start).getTime() - start.getTime()).toBe(42 * DAY);
    expect(defaultReviewAt('surgical_prophylaxis', start).getTime() - start.getTime()).toBe(DAY);
    expect(ABX_INDICATIONS.find(i => i.key === 'open_fracture')?.days).toBe(3);
  });

  it('reads the course from the duration', () => {
    expect(courseDays('5 days')).toBe(5);
    expect(courseDays('7/7')).toBe(7);
    expect(courseDays('2 weeks')).toBe(14);
    expect(courseDays('1/52')).toBe(7);
    expect(courseDays('', 'stat')).toBe(0);
    expect(courseDays('until review')).toBeNull();
  });

  it('a readable course is the stop date; otherwise missing until set; overdue once passed', () => {
    const end = new Date(NOW.getTime() + 2 * DAY);
    expect(abxReviewState({ courseAssumed: false, courseEndsAt: end }, NOW)).toEqual({ state: 'course', at: end });
    expect(abxReviewState({ courseAssumed: true, courseEndsAt: NOW }, NOW)).toEqual({ state: 'missing' });
    expect(abxReviewState({ courseAssumed: true, courseEndsAt: NOW, reviewAt: '2027-01-04', indication: 'cellulitis' }, NOW).state).toBe('set');
    expect(abxReviewState({ courseAssumed: true, courseEndsAt: NOW, reviewAt: '2026-12-29' }, NOW).state).toBe('overdue');
  });

  it('keeps the review date, indication and reason as a tag in the instructions', () => {
    const s = writeAbxTags('Give after food', { reviewAt: '2027-01-04', indication: 'cellulitis' });
    expect(s).toBe('Give after food [Abx review 2027-01-04 · cellulitis]');
    const s2 = writeAbxTags(s, { reason: 'treating [infected] wound' });
    expect(readAbxTags(s2)).toEqual({ reviewAt: '2027-01-04', indication: 'cellulitis', reason: 'treating infected wound' });
    expect(stripAbxTags(s2)).toBe('Give after food');
    expect(readAbxTags(writeAbxTags(s2, { reviewAt: '2027-01-08' })).reviewAt).toBe('2027-01-08');
  });

  it('reads running antibiotics from the prescriptions, with their tags', () => {
    const rows = [
      { id: 11, patient_id: 'pt-f1', medication_name: 'Ceftriaxone 1g', route: 'IV', frequency: 'daily', duration: '', instructions: '[Abx review 2026-12-30 · wound_infection]', status: 'active', prescribed_at: ago(4) },
      { id: 12, patient_id: 'pt-f1', medication_name: 'Paracetamol', route: 'oral', status: 'active', prescribed_at: ago(1) },
      { id: 13, patient_id: 'pt-f1', medication_name: 'Metronidazole', route: 'IV', status: 'discontinued', prescribed_at: ago(1) },
      { id: 14, patient_id: 'pt-f1', medication_name: 'Cefuroxime', route: 'IV', duration: '3 days', status: 'active', prescribed_at: ago(5) },
    ];
    const lines = abxLinesOf(rows, NOW);
    expect(lines.map(l => l.lineId)).toEqual(['11', '14']);
    expect(lines[0]).toMatchObject({ reviewAt: '2026-12-30', indication: 'wound_infection', courseAssumed: true });
    expect(isCourseOver(lines[1], NOW)).toBe(true);
  });
});

describe('antibiotic stewardship: the ward round', () => {
  it('lists overdue reviews and prophylaxis beyond 24 hours, not finished or withheld lines', () => {
    const rows = [
      { id: 1, patient_id: 'pt-f2', medication_name: 'Ceftriaxone', route: 'IV', instructions: '[Abx review 2026-12-30 · cellulitis]', status: 'active', prescribed_at: ago(6) },
      { id: 2, patient_id: 'pt-f2', medication_name: 'Cefuroxime', route: 'IV', frequency: '8 hourly', instructions: '[Abx review 2027-01-01 · surgical_prophylaxis]', status: 'active', prescribed_at: ago(2) },
      { id: 3, patient_id: 'pt-f2', medication_name: 'Gentamicin', route: 'IV', instructions: '[Abx review 2026-12-29 · other]', status: 'held', prescribed_at: ago(6) },
      { id: 4, patient_id: 'pt-f2', medication_name: 'Cefuroxime', route: 'IV', frequency: '8 hourly', instructions: 'prophylaxis [Abx reason: open fracture, wound not closed]', status: 'active', prescribed_at: ago(2) },
    ];
    const items = abxWardItems(abxLinesOf(rows, NOW), NOW);
    expect(items.map(i => i.kind)).toEqual(['overdue', 'prophylaxis']);
    expect(items[0].text).toBe('Ceftriaxone: review overdue');
    expect(items[1].text).toBe('Cefuroxime: prophylaxis > 24 h');
  });
});
