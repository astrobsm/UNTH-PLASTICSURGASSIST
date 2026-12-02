/**
 * "Complete Discharge" records the discharge and closes the admission — it
 * used to save nothing. And the /api/<x>/<id> paths the app calls must reach
 * their handlers on Vercel (six did not: closing an admission returned 404).
 */
import { describe, it, expect, vi, beforeEach } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';

const calls: Array<{ fn: string; url: string; body?: any; method?: string }> = [];
let summaryError: any = null;
vi.mock('../services/apiClient', () => ({
  apiClient: {
    get: vi.fn(async (url: string) => { calls.push({ fn: 'get', url }); return { admissions: [{ id: 42, admission_date: '2026-11-28', admitting_diagnosis: 'Ascending cellulitis' }] }; }),
    saveOrQueue: vi.fn(async (url: string, body: any, method = 'POST') => {
      calls.push({ fn: 'saveOrQueue', url, body, method });
      if (url === '/discharge-summaries' && summaryError) throw summaryError;
      return { ok: true };
    }),
  },
}));

import { completeDischarge, summaryBody } from '../services/dischargeCompletionService';

beforeEach(() => { calls.length = 0; summaryError = null; });

const plan = {
  discharge_type: 'home' as const, final_diagnosis: ['Necrotising fasciitis, left leg'], procedures_performed: ['Debridement x2', 'STSG'],
  hospital_course: 'Debrided twice, grafted, graft take 95%.', condition_on_discharge: 'Stable, ambulant',
  medications_on_discharge: [{ name: 'Amoxicillin', dosage: '500 mg', frequency: 'tds', duration: '5 days', instructions: '' }],
  follow_up_instructions: [{ clinic: 'Plastic surgery clinic', date: '2026-12-16', doctor: 'Dr Obi', instructions: 'Graft check' }],
  activity_restrictions: ['No swimming 3 weeks'], warning_signs: ['Fever', 'Graft discharge'], patient_counseled: true,
};

describe('completing a discharge', () => {
  it('records the summary for consultant approval, then closes the active admission', async () => {
    const out = await completeDischarge({ patientId: '7', patient: { first_name: 'Onovo', last_name: 'Ugwu', hospital_number: 'PT-23456' }, plan, preparedBy: 'Dr Douglas' });
    const summary = calls.find((c) => c.url === '/discharge-summaries')!;
    expect(summary.body).toMatchObject({
      patient_id: '7', admission_id: 42, status: 'pending_approval', primary_diagnosis: 'Necrotising fasciitis, left leg',
      patient_name: 'Onovo Ugwu', discharge_type: 'normal', discharging_doctor: 'Dr Douglas',
    });
    expect(summary.body.follow_up_instructions).toContain('Plastic surgery clinic · 2026-12-16 · Dr Obi · Graft check');
    const close = calls.find((c) => c.url === '/admissions/42')!;
    expect(close.method).toBe('PUT');
    expect(close.body).toMatchObject({ status: 'discharged', dischargeDiagnosis: 'Necrotising fasciitis, left leg' });
    expect(out).toMatchObject({ admissionId: 42, summaryRecorded: true, admissionClosed: true });
    // The summary is recorded before the admission is closed.
    expect(calls.findIndex((c) => c.url === '/discharge-summaries')).toBeLessThan(calls.findIndex((c) => c.url === '/admissions/42'));
  });

  it('a summary already on file still closes the admission', async () => {
    summaryError = Object.assign(new Error('[HTTP 400] exists'), { status: 400, data: { existingSummaryId: 9 } });
    const out = await completeDischarge({ patientId: '7', patient: {}, plan, preparedBy: 'Dr D' });
    expect(out.admissionClosed).toBe(true);
  });

  it('any other refusal stops before closing the admission', async () => {
    summaryError = Object.assign(new Error('[HTTP 403] no'), { status: 403 });
    await expect(completeDischarge({ patientId: '7', patient: {}, plan, preparedBy: 'Dr D' })).rejects.toThrow();
    expect(calls.some((c) => c.url === '/admissions/42')).toBe(false);
  });

  it('a death is recorded as deceased', () => {
    expect(summaryBody({ ...plan, discharge_type: 'death' }, { patientId: '7', admission: null, patient: {}, preparedBy: 'x', today: '2026-12-02' }).discharge_type).toBe('deceased');
  });
});

describe('routing', () => {
  const vercel = JSON.parse(fs.readFileSync(path.resolve(__dirname, '../../vercel.json'), 'utf8'));
  it.each(['admissions', 'blood-glucose', 'fluid-balance', 'lab-orders', 'surgeries', 'treatment-plans'])('/api/%s/<id> reaches its handler', (b) => {
    expect(vercel.rewrites).toContainEqual({ source: `/api/${b}/:path*`, destination: `/api/${b}` });
    const i = vercel.rewrites.findIndex((r: any) => r.source === `/api/${b}/:path*`);
    expect(i).toBeLessThan(vercel.rewrites.findIndex((r: any) => r.source === '/api/:path*'));
  });

  it('the Discharge section uses it, and no longer claims success for nothing', () => {
    const s = fs.readFileSync(path.resolve(__dirname, '../pages/PatientProfile.tsx'), 'utf8');
    expect(s).toContain('completeDischarge({');
    expect(s).not.toContain("alert('Discharge plan completed successfully!')");
  });
});
