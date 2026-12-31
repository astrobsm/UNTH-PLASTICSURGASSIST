/**
 * Pre-op readiness card (CAREBRIDGE #304/#306 rules, awaiting UNTH consultant
 * confirmation). Fictional patients and values only.
 */
import { describe, expect, it } from 'vitest';
import {
  CAREBRIDGE_RULES_LABEL, PREOP_CHECKS_UNTH_CONFIRMED, PREOP_CHECK_RULES, asaNumber, isUpcoming, preopChecks, resultWindow,
  type PreopBooking, type PreopChecksInput,
} from '../clinical/preop/preopChecks';
import type { LabRecord } from '../clinical/preop/labPoints';

const DAY = 86_400_000;
const NOW = new Date('2026-12-31T09:00:00Z');
const ago = (d: number) => new Date(NOW.getTime() - d * DAY).toISOString();
const ahead = (d: number) => new Date(NOW.getTime() + d * DAY).toISOString();
let seq = 0;
const lab = (at: string, rows: Array<[string, string, string?]>, name = 'Results', status = 'completed'): LabRecord => ({
  id: `lab-${++seq}`, test_name: name, status, ordered_at: at, completed_at: at,
  results: rows.map(([test_name, result_value, unit]) => ({ test_name, result_value, ...(unit ? { unit } : {}) })),
});
const goodBloods = (at = ago(2)) => lab(at, [
  ['Haemoglobin', '14.2', 'g/dL'], ['Potassium', '4.2', 'mmol/L'], ['Creatinine', '80', 'umol/L'], ['INR', '1.1'],
]);
const booking = (over: Partial<PreopBooking> = {}): PreopBooking => ({
  id: 'bk-1', patient_id: 'pt-fictional-1', scheduled_date: ahead(3), case_category: 'major', is_emergency: false, status: 'scheduled', ...over,
});
const adult = { date_of_birth: '1980-05-01', gender: 'male', medical_history: '' };
const run = (over: Partial<PreopChecksInput> = {}) => preopChecks({ booking: booking(), patient: adult, labRecords: [goodBloods()], now: NOW, ...over });
const check = (r: ReturnType<typeof preopChecks>, id: string) => r.checks.find(c => c.id === id)!;

describe('pre-op readiness: rules and label', () => {
  it('carries the CAREBRIDGE label and stays draft until a UNTH consultant confirms', () => {
    expect(CAREBRIDGE_RULES_LABEL).toBe('Rules as confirmed for CAREBRIDGE 30 Dec 2026 — awaiting UNTH consultant confirmation');
    expect(PREOP_CHECKS_UNTH_CONFIRMED).toBe(false);
    expect(run().draft).toBe(true);
  });

  it('copies the CAREBRIDGE thresholds exactly', () => {
    expect(PREOP_CHECK_RULES).toMatchObject({
      recentDaysMajor: 7, recentDaysMinorWell: 30, hba1cDays: 90, hbTransfuseSurgery: 8, hbTransfuseBleeding: 9,
      inrMax: 1.5, kLow: 3.0, kHigh: 5.5, hba1cMax: 8.5, glucoseLow: 4.0, glucoseHigh: 11.0, egfrCheckBelow: 30, egfrStopBelow: 15,
    });
  });
});

describe('pre-op readiness: results', () => {
  it('reads good recent results as OK, with the value and date', () => {
    const r = run();
    expect(check(r, 'hb')).toMatchObject({ status: 'ok' });
    expect(check(r, 'hb').detail).toMatch(/Hb 14\.2 g\/dL on 29 Dec/);
    expect(check(r, 'k').status).toBe('ok');
    expect(check(r, 'inr').status).toBe('ok');
    expect(check(r, 'egfr').detail).toMatch(/calculated from creatinine/);
  });

  it('flags Hb below the surgical transfusion level (8 g/dL) as not ready', () => {
    const r = run({ labRecords: [lab(ago(1), [['Hb', '7.6', 'g/dL'], ['K', '4.0', 'mmol/L'], ['Creatinine', '80', 'umol/L'], ['INR', '1.0']])] });
    expect(check(r, 'hb').status).toBe('stop');
    expect(check(r, 'hb').detail).toMatch(/below 8 g\/dL, the transfusion level with surgery/);
    expect(r.ready).toBe(false);
    expect(r.tone).toBe('red');
    expect(r.toSort).toContain('Haemoglobin');
  });

  it('uses 9 g/dL when active bleeding is recorded; a low Hb above the level is amber', () => {
    const rows = lab(ago(1), [['Hb', '8.6', 'g/dL']]);
    expect(check(run({ labRecords: [rows], activeBleeding: true }), 'hb').status).toBe('stop');
    expect(check(run({ labRecords: [rows] }), 'hb').status).toBe('check');
  });

  it('flags potassium outside 3.0–5.5 and INR above 1.5', () => {
    const r = run({ labRecords: [lab(ago(1), [['Hb', '12', 'g/dL'], ['Potassium', '5.9', 'mmol/L'], ['Creatinine', '80', 'umol/L'], ['INR', '1.7']])] });
    expect(check(r, 'k').status).toBe('stop');
    expect(check(r, 'inr').status).toBe('stop');
    const low = run({ labRecords: [lab(ago(1), [['Potassium', '2.9', 'mmol/L']])] });
    expect(check(low, 'k').status).toBe('stop');
    const edge = run({ labRecords: [lab(ago(1), [['Potassium', '3.0', 'mmol/L'], ['INR', '1.5']])] });
    expect(check(edge, 'k').status).toBe('ok');
    expect(check(edge, 'inr').status).toBe('ok');
  });

  it('prefers a lab potassium over a blood gas one', () => {
    const r = run({ labRecords: [lab(ago(1), [['Potassium', '6.1', 'mmol/L']], 'ABG'), lab(ago(2), [['Potassium', '4.4', 'mmol/L']], 'E/U/Cr')] });
    expect(check(r, 'k').status).toBe('ok');
    const gasOnly = run({ labRecords: [lab(ago(1), [['Potassium', '4.1', 'mmol/L']], 'ABG')] });
    expect(check(gasOnly, 'k').detail).toMatch(/blood gas/);
  });

  it('never reads a missing or too-old result as normal', () => {
    const r = run({ labRecords: [goodBloods(ago(9))] });
    expect(check(r, 'hb').status).toBe('not_done');
    expect(check(r, 'hb').detail).toMatch(/older than 7 days: repeat it before theatre/);
    const none = run({ labRecords: [] });
    expect(check(none, 'k').detail).toMatch(/No potassium on record/);
    expect(none.ready).toBe(false);
  });

  it('allows 30-day results for a minor elective operation in a well patient (ASA 1–2)', () => {
    const b = booking({ case_category: 'minor' });
    expect(resultWindow(b, 2).days).toBe(30);
    expect(resultWindow(b, 3).days).toBe(7);
    expect(resultWindow(b, null)).toMatchObject({ days: 7, why: /ASA not recorded/ });
    expect(resultWindow(booking({ case_category: 'minor', is_emergency: true }), 1).days).toBe(7);
    expect(resultWindow(booking({ case_category: 'intermediate' }), 1).days).toBe(7);
    const r = run({ booking: b, labRecords: [goodBloods(ago(20))], assessments: [{ asa_class: 'ASA II', fitness_for_surgery: 'Fit', assessed_at: ago(3) }] });
    expect(check(r, 'hb').status).toBe('ok');
    expect(r.window.days).toBe(30);
  });

  it('reads ASA as a number', () => {
    expect(asaNumber('ASA 2')).toBe(2);
    expect(asaNumber('III')).toBe(3);
    expect(asaNumber('')).toBeNull();
  });

  it('eGFR: a reported value wins when newest; below 30 amber, below 15 red; no figure without age', () => {
    const rep = run({ labRecords: [lab(ago(1), [['eGFR', '25', 'mL/min/1.73m2']])] });
    expect(check(rep, 'egfr')).toMatchObject({ status: 'check' });
    expect(check(rep, 'egfr').detail).toMatch(/reported/);
    expect(check(run({ labRecords: [lab(ago(1), [['eGFR', '12', 'mL/min/1.73m2']])] }), 'egfr').status).toBe('stop');
    const noAge = run({ patient: { gender: 'male' }, labRecords: [lab(ago(1), [['Creatinine', '90', 'umol/L']])] });
    expect(check(noAge, 'egfr').status).toBe('check');
    expect(check(noAge, 'egfr').detail).toMatch(/age not recorded/);
  });

  it('asks for glucose and HbA1c only with diabetes, and holds an elective case above 8.5%', () => {
    const plain = run();
    expect(check(plain, 'glucose').status).toBe('na');
    expect(check(plain, 'hba1c').status).toBe('na');
    const dm = { ...adult, medical_history: 'Type 2 diabetes mellitus' };
    const missing = run({ patient: dm });
    expect(check(missing, 'glucose').status).toBe('not_done');
    expect(check(missing, 'hba1c').status).toBe('not_done');
    const high = run({ patient: dm, labRecords: [goodBloods(), lab(ago(20), [['HbA1c', '9.1', '%'], ['FBS', '12.5', 'mmol/L']])] });
    expect(check(high, 'hba1c').status).toBe('stop');
    expect(check(high, 'hba1c').detail).toMatch(/Optimise diabetes control before this elective operation/);
    const emerg = run({ booking: booking({ is_emergency: true }), patient: dm, labRecords: [goodBloods(), lab(ago(20), [['HbA1c', '9.1', '%']])] });
    expect(check(emerg, 'hba1c').status).toBe('check');
  });

  it('glucose below 4.0 is red, above 11.0 amber', () => {
    const dm = { ...adult, medical_history: 'DM' };
    expect(check(run({ patient: dm, labRecords: [lab(ago(1), [['Glucose', '3.6', 'mmol/L']])] }), 'glucose').status).toBe('stop');
    expect(check(run({ patient: dm, labRecords: [lab(ago(1), [['Glucose', '13.2', 'mmol/L']])] }), 'glucose').status).toBe('check');
  });

  it('counts metformin or insulin as diabetes for the glucose check', () => {
    const r = run({ medications: [{ medication_name: 'Metformin 500 mg', status: 'active' }] });
    expect(check(r, 'glucose').status).toBe('not_done');
  });

  it('asks for INR in an intermediate case only with an anticoagulant or liver disease', () => {
    const plain = run({ booking: booking({ case_category: 'intermediate' }), labRecords: [lab(ago(1), [['Hb', '12', 'g/dL']])] });
    expect(check(plain, 'inr').status).toBe('na');
    const liver = run({ booking: booking({ case_category: 'intermediate' }), patient: { ...adult, medical_history: 'Chronic liver disease' }, labRecords: [lab(ago(1), [['Hb', '12', 'g/dL']])] });
    expect(check(liver, 'inr').status).toBe('not_done');
  });
});

describe('pre-op readiness: records', () => {
  it('fitness: unfit / optimise is red, fit is green, none is missing', () => {
    expect(check(run({ assessments: [{ fitness_for_surgery: 'Optimise first', assessed_at: ago(1) }] }), 'fitness').status).toBe('stop');
    expect(check(run({ assessments: [{ fitness_for_surgery: 'Fit for surgery', assessed_at: ago(1), assessed_by: 'Dr Fictional' }] }), 'fitness').status).toBe('ok');
    expect(check(run({ assessments: [{ fitness_for_surgery: 'Fit with precautions', assessed_at: ago(1) }] }), 'fitness').status).toBe('check');
    expect(check(run(), 'fitness').status).toBe('not_done');
    expect(check(run({ planning: { checklist: { anaesthesia_review_done: true } } }), 'fitness').status).toBe('check');
    // An old assessment not tied to this booking does not count.
    expect(check(run({ assessments: [{ fitness_for_surgery: 'Fit', assessed_at: ago(45) }] }), 'fitness').status).toBe('not_done');
    expect(check(run({ assessments: [{ fitness_for_surgery: 'Fit', assessed_at: ago(45), surgery_booking_id: 'bk-1' }] }), 'fitness').status).toBe('ok');
  });

  it('consent: uploaded or ticked is OK, otherwise missing', () => {
    expect(check(run({ planning: { consent_document: 'data:image/png;base64,AAA' } }), 'consent').status).toBe('ok');
    expect(check(run({ planning: { checklist: { consent_obtained: true } } }), 'consent').status).toBe('ok');
    expect(check(run(), 'consent').status).toBe('not_done');
  });

  it('needs fasting instructions given to the patient', () => {
    expect(check(run({ planning: { checklist: { preop_instructions_given: true } } }), 'fasting').status).toBe('ok');
    expect(check(run({ assessments: [{ fasting_status: 'NBM from midnight', assessed_at: ago(1) }] }), 'fasting').status).toBe('check');
    expect(check(run(), 'fasting').status).toBe('not_done');
  });

  it('needs blood for a major operation: requested is amber, available or cross-matched is OK', () => {
    expect(check(run(), 'blood').status).toBe('not_done');
    expect(check(run({ booking: booking({ needs_blood_transfusion: true, blood_units_requested: 2 }) }), 'blood').status).toBe('check');
    expect(check(run({ planning: { checklist: { blood_available: true } } }), 'blood').status).toBe('ok');
    expect(check(run({ labRecords: [goodBloods(), lab(ago(1), [['Blood group', 'O Rh D positive']], 'Group & Cross-match')] }), 'blood').status).toBe('ok');
    expect(check(run({ booking: booking({ case_category: 'minor' }) }), 'blood').status).toBe('na');
  });

  it('flags a blood thinner still active close to the operation, and accepts a withheld one', () => {
    const r = run({ booking: booking({ scheduled_date: ahead(3) }), medications: [{ medication_name: 'Warfarin 5 mg', status: 'active' }] });
    expect(check(r, 'medicines').status).toBe('check');
    expect(check(r, 'medicines').detail).toMatch(/stop 5 days before; INR the day before/);
    const far = run({ booking: booking({ scheduled_date: ahead(20) }), medications: [{ medication_name: 'Clopidogrel 75 mg', status: 'active' }] });
    expect(check(far, 'medicines').status).toBe('ok');
    expect(check(far, 'medicines').detail).toMatch(/stop 7 days before/);
    const held = run({ medications: [{ medication_name: 'Rivaroxaban', status: 'active', instructions: 'Withheld for theatre' }] });
    expect(check(held, 'medicines')).toMatchObject({ status: 'ok', detail: 'Rivaroxaban: withheld.' });
    const doacLowEgfr = run({ labRecords: [lab(ago(1), [['eGFR', '40', 'mL/min/1.73m2']])], medications: [{ medication_name: 'Apixaban', status: 'active' }] });
    expect(check(doacLowEgfr, 'medicines').detail).toMatch(/3 days if eGFR below 50/);
    const metformin = run({ medications: [{ medication_name: 'Metformin', status: 'active' }] });
    expect(check(metformin, 'medicines').detail).toMatch(/omit on the day of the operation/);
    const aspirin = run({ medications: [{ medication_name: 'Aspirin 75 mg', status: 'active' }] });
    expect(check(aspirin, 'medicines').status).toBe('check');
  });

  it('lists tests still waiting', () => {
    const r = run({ labRecords: [goodBloods(), { id: 'p1', test_name: 'Clotting profile', status: 'pending', ordered_at: ago(1), results: null }] });
    expect(check(r, 'repeats').status).toBe('check');
    expect(check(r, 'repeats').detail).toMatch(/Clotting profile requested/);
  });

  it('a repeat test past its due time is red; one still due is amber', () => {
    const over = run({ pendingRepeats: [{ orderId: 'r1', test: 'Potassium', dueAt: NOW.getTime() - 5 * 3_600_000, overdue: true }] });
    expect(check(over, 'repeats')).toMatchObject({ status: 'stop' });
    expect(check(over, 'repeats').detail).toMatch(/Potassium overdue by 5 h/);
    const due = run({ pendingRepeats: [{ orderId: 'r2', test: 'INR', dueAt: NOW.getTime() + 3 * 3_600_000, overdue: false }] });
    expect(check(due, 'repeats')).toMatchObject({ status: 'check' });
    expect(check(due, 'repeats').detail).toMatch(/INR due in 3 h/);
  });

  it('never blocks: amber items alone leave the case ready, and nothing is refused', () => {
    const r = run({
      booking: booking({ case_category: 'minor' }),
      assessments: [{ asa_class: 2, fitness_for_surgery: 'Fit with precautions', fasting_status: 'NBM 6 h', assessed_at: ago(1) }],
      planning: { checklist: { consent_obtained: true } },
    });
    expect(r.checks.some(c => c.status === 'check')).toBe(true);
    expect(r.ready).toBe(true);
    expect(r.tone).toBe('amber');
  });

  it('gives no adult doses for a child', () => {
    const r = run({ patient: { date_of_birth: '2019-03-01', gender: 'female' }, labRecords: [lab(ago(1), [['Hb', '7.0', 'g/dL']])] });
    expect(check(r, 'hb').detail).toMatch(/BNF for Children/);
    expect(r.checks.map(c => c.detail).join(' ')).not.toMatch(/\d+\s*mg\b/);
  });

  it('keeps booked operations from yesterday onwards, not done or cancelled ones', () => {
    expect(isUpcoming({ status: 'scheduled', scheduled_date: ahead(2) }, NOW)).toBe(true);
    expect(isUpcoming({ status: 'scheduled', scheduled_date: ago(0.5) }, NOW)).toBe(true);
    expect(isUpcoming({ status: 'scheduled', scheduled_date: ago(3) }, NOW)).toBe(false);
    expect(isUpcoming({ status: 'completed', scheduled_date: ahead(2) }, NOW)).toBe(false);
    expect(isUpcoming({ status: 'cancelled', scheduled_date: ahead(2) }, NOW)).toBe(false);
  });

  it('is green when everything is in place', () => {
    const r = run({
      labRecords: [goodBloods(), lab(ago(1), [['Blood group', 'A+']], 'Group and cross-match')],
      assessments: [{ fitness_for_surgery: 'Fit', asa_class: 1, assessed_at: ago(1), surgery_booking_id: 'bk-1' }],
      planning: { checklist: { consent_obtained: true, preop_instructions_given: true } },
    });
    expect(r.toSort).toEqual([]);
    expect(r.tone).toBe('green');
  });
});
