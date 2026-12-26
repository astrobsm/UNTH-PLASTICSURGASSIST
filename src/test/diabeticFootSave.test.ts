/**
 * Limb salvage (diabetic foot): lab results start empty and a blank scores
 * nothing (never a made-up normal); "Save Assessment" saves the whole
 * assessment on the device and queues it for the server; a pulled server row
 * finds its local twin by sync_key and never overwrites a different record.
 */
import 'fake-indexeddb/auto';
import { describe, expect, it, vi } from 'vitest';

const queueAction = vi.fn(async () => {});
vi.mock('../db/syncService', () => ({ syncService: { queueAction: (...a: any[]) => (queueAction as any)(...a) } }));

import { buildDfAssessment, dfMissingResults, dfRequiredMissing, dfResults } from '../components/limbSalvage/DiabeticFootAssessmentForm';
import { diabeticFootService } from '../services/diabeticFootService';
import { db } from '../db/database';
import { dataSyncService } from '../services/dataSyncService';

/** The form's starting state for the fields the scores read (labs blank, as the form now starts). */
const blankForm = () => ({
  age: 55, gender: 'male', hasDiabetes: true, diabetesDuration: 5, smokingStatus: 'never',
  wagnerGrade: 2, texasGrade: 1, texasStage: 'B', wifiWound: 1, wifiIschemia: 0, wifiInfection: 1,
  hba1c: null, creatinine: null, bun: null, egfr: null, wbc: null, crp: null, procalcitonin: null, lactate: null, esr: null,
  temperature: 37, heartRate: 80, respiratoryRate: 16, systolicBP: 120, alteredMentation: false, crepitus: false,
  affectedSide: 'right', abiRight: 1.0, abiLeft: 1.0, waveformType: 'triphasic',
  xrayFindings: '', mriPerformed: false, mriFinding: 'negative', boneBiopsyPerformed: false, boneBiopsyResult: 'negative',
  probeToBone: false, visibleBone: false, ulcerDuration: 2, dialysisDependent: false,
  labStatus: { crp: 'requested', lactate: 'na' } as any, requestPriority: {}, requestOrders: {}, requestNote: '',
});

describe('blank results score nothing', () => {
  it('a missing WBC is not leucopenia, a missing eGFR is not kidney failure', () => {
    const r = dfResults(blankForm());
    const part = (n: string) => r.breakdown.find(b => b.category === n)!.score;
    expect(part('Renal Status')).toBe(0);
    expect(part('Sepsis Assessment')).toBe(0);
    expect(part('Comorbidities')).toBe(0);
    // Real results count.
    const r2 = dfResults({ ...blankForm(), wbc: 2.5, egfr: 25, crp: 140, hba1c: 11 });
    const p2 = (n: string) => r2.breakdown.find(b => b.category === n)!.score;
    expect(p2('Renal Status')).toBe(25);
    expect(p2('Sepsis Assessment')).toBe(5 + 15);
    expect(p2('Comorbidities')).toBe(15);
  });

  it('lists what was not provided, with its status', () => {
    const m = dfMissingResults(blankForm());
    expect(m.map(x => x.label)).toEqual(['HbA1c', 'Creatinine', 'BUN', 'WBC', 'CRP', 'Procalcitonin', 'Lactate', 'ESR', 'X-ray findings']);
    expect(m.find(x => x.field === 'crp')!.status).toBe('requested');
    expect(dfMissingResults({ ...blankForm(), hasDiabetes: false }).map(x => x.field)).not.toContain('hba1c');
  });

  it('blank vitals and ABI score nothing and are listed as not provided', () => {
    const f = { ...blankForm(), temperature: null, heartRate: null, respiratoryRate: null, systolicBP: null, abiRight: null, abiLeft: 0.45, affectedSide: 'right' };
    const r = dfResults(f);
    const part = (n: string) => r.breakdown.find(b => b.category === n)!.score;
    expect(part('Sepsis Assessment')).toBe(0);
    expect(part('Arterial Assessment')).toBe(0); // left ABI is low, but the right foot is affected
    expect(r.recommendations.join(' ')).not.toMatch(/limb ischemia|vascular assessment/i);
    expect(dfMissingResults(f).map(x => x.label)).toEqual(expect.arrayContaining(['Temperature', 'Heart rate', 'Respiratory rate', 'Systolic BP', 'ABI (right)']));
    // Real readings still count.
    const r2 = dfResults({ ...f, temperature: 39, heartRate: 110, systolicBP: 90, abiRight: 0.35 });
    const p2 = (n: string) => r2.breakdown.find(b => b.category === n)!.score;
    expect(p2('Sepsis Assessment')).toBe(2 * 5 + 10);
    expect(p2('Arterial Assessment')).toBe(40);
    const a = buildDfAssessment(f, '12', 'Dr Test');
    expect(a.sepsisAssessment.temperature).toBeNull();
    expect(a.arterialDoppler.affectedSideABI).toBeNull();
  });
});

describe('required before saving', () => {
  it('Wagner grade and affected side', () => {
    expect(dfRequiredMissing(blankForm())).toEqual([]);
    expect(dfRequiredMissing({ ...blankForm(), wagnerGrade: 0 })).toEqual([]); // grade 0 is a real answer
    expect(dfRequiredMissing({ ...blankForm(), wagnerGrade: null, affectedSide: '' }).map(m => [m.field, m.step]))
      .toEqual([['wagnerGrade', 2], ['affectedSide', 6]]);
  });
});

describe('dropdowns left on "not assessed"', () => {
  it('score nothing, are listed, and are saved as not assessed', () => {
    const f = { ...blankForm(), smokingStatus: '', wagnerGrade: null, texasGrade: null, texasStage: '', wifiWound: null, wifiIschemia: null, wifiInfection: null,
      affectedSide: '', abiRight: 0.3, abiLeft: 0.3, waveformType: '', mriPerformed: true, mriFinding: '', boneBiopsyPerformed: false, boneBiopsyResult: '' };
    const r = dfResults(f);
    const part = (n: string) => r.breakdown.find(b => b.category === n)!.score;
    expect(part('Arterial Assessment')).toBe(0); // no side chosen, so no affected-side ABI
    expect(part('Wagner Grade')).toBe(0);
    expect(part('WIfI Classification')).toBe(0);
    const labels = dfMissingResults(f).map(x => x.label);
    expect(labels).toEqual(expect.arrayContaining(['Wagner grade (not assessed)', 'Doppler waveform (not assessed)', 'Affected side (not assessed)', 'MRI finding (not assessed)', 'ABI (affected side not chosen)']));
    expect(labels).not.toContain('Bone biopsy result (not assessed)'); // biopsy not done
    const a = buildDfAssessment(f, '12', 'Dr Test');
    expect(a.wagnerGrade.grade).toBeNull();
    expect(a.arterialDoppler.waveformType).toBe('');
    expect(a.arterialDoppler.affectedSideABI).toBeNull();
    // Choosing values still scores.
    const r2 = dfResults({ ...f, affectedSide: 'left', waveformType: 'absent' });
    expect(r2.breakdown.find(b => b.category === 'Arterial Assessment')!.score).toBe(40 + 20);
  });
});

describe('Save Assessment', () => {
  it('builds the whole assessment, saves it on the device and queues it for the server', async () => {
    const a = buildDfAssessment({ ...blankForm(), wbc: 14 }, '12', 'Dr Test');
    expect(a.renalStatus.egfr).toBeNull();
    expect(a.sepsisAssessment.wbc).toBe(14);
    expect(a.osteomyelitis.xrayFindings).toBeNull();
    expect(a.riskCategory).toBe('low_risk_limb_salvage_likely');
    expect(a.assessmentData!.notProvided).toContain('CRP');

    const saved = await diabeticFootService.saveAssessment(a);
    expect(saved.id).toBeTruthy();
    expect(saved.syncKey).toMatch(/[0-9a-f-]{20,}/);
    const row = await db.diabetic_foot_assessments.get(Number(saved.id));
    expect(row.sync_key).toBe(saved.syncKey);
    expect(row.synced).toBe(false);
    expect(JSON.parse(row.renal_status).egfr).toBeNull();
    expect(queueAction).toHaveBeenCalledWith('create', 'diabetic_foot_assessments', Number(saved.id), expect.objectContaining({ sync_key: saved.syncKey, total_score: a.totalScore }));

    // Read back — from the device (JSON text) and as pulled from the server (objects).
    const [mine] = await diabeticFootService.getPatientAssessments('12');
    expect(mine.renalStatus.egfr).toBeNull();
    expect(mine.assessmentData!.notProvided).toContain('CRP');
    await db.diabetic_foot_assessments.put({ id: 900, patient_id: 12, assessment_date: '2026-12-25', renal_status: { egfr: 40 }, detailed_recommendations: ['x'], sync_key: 'srv-1', synced: true, created_at: '2026-12-25' });
    const both = await diabeticFootService.getPatientAssessments('12');
    expect(both.map(x => x.renalStatus.egfr).sort()).toEqual([40, null].sort());
  });
});

describe('pulling a server row back', () => {
  it('matches its local twin by sync_key, and never overwrites a different record that shares the id number', async () => {
    const table = db.diabetic_foot_assessments;
    await table.clear();
    const mineId = await table.add({ patient_id: '3', sync_key: 'k-mine', synced: true, total_score: 10 }) as number;
    const otherId = await table.add({ patient_id: '4', sync_key: 'k-other', synced: true, total_score: 20 }) as number;
    const find = (row: any) => (dataSyncService as any).findLocalItem(table, row);

    // The server copy of my record has a different id number.
    expect((await find({ id: 777, sync_key: 'k-mine' }))?.id).toBe(mineId);
    // A server record whose id equals my other local row's id is NOT that row.
    expect(await find({ id: otherId, sync_key: 'k-someone-else' })).toBeNull();
  });
});
