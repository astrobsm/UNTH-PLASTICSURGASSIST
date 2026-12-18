/**
 * The five new bedside scores (STOP-BANG, airway, CFS, Morse, Waterlow), the
 * pending-results chase list, and the screens that record them.
 */
import React from 'react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import {
  scoreStopBang, scoreAirway, scoreFrailty, scoreMorse, scoreWaterlow, waterlowAgePoints, ageFrom, sexOf,
} from '../services/clinicalScores';
import {
  isOverdue, sortForChase, fromServer, chaseListText, waitingText, EXPECTED_TURNAROUND_HOURS,
} from '../components/labs/PendingResultsChase';

describe('STOP-BANG', () => {
  it('bands 0–2 low, 3–4 intermediate, 5–8 high', () => {
    expect(scoreStopBang({ snoring: true, ageOver50: true }).band).toBe('low');
    expect(scoreStopBang({ snoring: true, tired: true, ageOver50: true }).band).toBe('moderate');
    expect(scoreStopBang({ snoring: true, tired: true, observed: true, ageOver50: true, neckOver40: true }).score).toBe(5);
    expect(scoreStopBang({ snoring: true, tired: true, observed: true, pressure: true, bmiOver35: true, ageOver50: true, neckOver40: true, male: true }).score).toBe(8);
  });
  it('STOP 2 or more plus male, BMI > 35 or neck > 40 is high whatever the total', () => {
    const r = scoreStopBang({ snoring: true, pressure: true, male: true });
    expect(r.score).toBe(3);
    expect(r.band).toBe('high');
    expect(scoreStopBang({ snoring: true, pressure: true, ageOver50: true }).band).toBe('moderate');
  });
});

describe('Airway red flags', () => {
  it('any one flag, or Mallampati III–IV, calls the anaesthetist', () => {
    expect(scoreAirway({ mallampati: 2 }).band).toBe('low');
    expect(scoreAirway({ mallampati: 3 }).flags).toEqual(['Mallampati III']);
    const burns = scoreAirway({ neckFaceContracture: true, microstomia: true });
    expect(burns.band).toBe('high');
    expect(burns.flags).toHaveLength(2);
    expect(burns.actions[0]).toMatch(/Anaesthetist to review/);
  });
  it('a beard or poor teeth alone is noted, not a red flag', () => {
    expect(scoreAirway({ beard: true, poorDentition: true }).band).toBe('low');
  });
});

describe('Clinical Frailty Scale', () => {
  it('5–6 frail, 7+ severe, 4 very mild', () => {
    expect(scoreFrailty(3, 70).band).toBe('low');
    expect(scoreFrailty(4, 70).band).toBe('moderate');
    expect(scoreFrailty(5, 70).band).toBe('high');
    expect(scoreFrailty(7, 70).band).toBe('very_high');
    expect(scoreFrailty(undefined, 70).score).toBeNull();
  });
  it('warns that the scale is validated at 65 and over', () => {
    expect(scoreFrailty(5, 40).actions[0]).toMatch(/65 and over/);
    expect(scoreFrailty(5, 70).actions[0]).not.toMatch(/65 and over/);
  });
});

describe('Morse Fall Scale', () => {
  it('adds the published weights', () => {
    expect(scoreMorse({}).score).toBe(0);
    expect(scoreMorse({ historyOfFalling: true, secondaryDiagnosis: true, ambulatoryAid: 'furniture', ivAccess: true, gait: 'impaired', forgetsLimitations: true }).score).toBe(125);
    expect(scoreMorse({ ivAccess: true, gait: 'weak' }).score).toBe(30);
  });
  it('bands: under 25 low, 25–44 moderate, 45+ high', () => {
    expect(scoreMorse({ ivAccess: true }).band).toBe('low');
    expect(scoreMorse({ historyOfFalling: true }).band).toBe('moderate');
    expect(scoreMorse({ historyOfFalling: true, ivAccess: true }).band).toBe('high');
  });
});

describe('Waterlow', () => {
  it('age points by band', () => {
    expect([13, 14, 49, 50, 64, 65, 74, 75, 80, 81].map(waterlowAgePoints)).toEqual([0, 1, 1, 2, 2, 3, 3, 4, 4, 5]);
  });
  it('a fit young man scores low', () => {
    const r = scoreWaterlow({ build: 'average', skin: ['healthy'], sex: 'male', ageYears: 30, weightLoss: 'no', continence: 'continent', mobility: 'full' });
    expect(r.score).toBe(2);
    expect(r.band).toBe('low');
  });
  it('an elderly woman with a long flap operation is very high risk', () => {
    const r = scoreWaterlow({
      build: 'below', skin: ['tissue_paper', 'oedematous'], sex: 'female', ageYears: 78, weightLoss: 'unsure', eatingPoorly: true,
      continence: 'urine', mobility: 'bedbound', tissueMalnutrition: ['anaemia'], surgery: 'over6h',
    });
    // 3 + 2 + 2 + 4 + (2+1) + 1 + 4 + 2 + 8
    expect(r.score).toBe(29);
    expect(r.band).toBe('very_high');
    expect(r.actions).toContain('Malnutrition screen positive: refer to the dietitian');
  });
  it('bands at 10, 15 and 20', () => {
    expect(scoreWaterlow({ mobility: 'chairbound', surgery: 'over2h' }).band).toBe('moderate'); // 10
    expect(scoreWaterlow({ mobility: 'chairbound', surgery: 'over2h', neuroDeficit: 5 }).band).toBe('high'); // 15
    expect(scoreWaterlow({ mobility: 'chairbound', surgery: 'over2h', neuroDeficit: 5, sex: 'female', build: 'obese', smokingIgnored: true } as any).score).toBe(19);
    expect(scoreWaterlow({ mobility: 'chairbound', surgery: 'over6h', neuroDeficit: 6, sex: 'male' }).band).toBe('very_high'); // 20
  });
});

describe('patient helpers', () => {
  it('age from date of birth, sex from either field', () => {
    expect(ageFrom('1970-12-19', new Date('2026-12-18'))).toBe(55);
    expect(ageFrom('1970-12-18', new Date('2026-12-18'))).toBe(56);
    expect(ageFrom('not a date')).toBeNull();
    expect(sexOf({ gender: 'Female' })).toBe('female');
    expect(sexOf({ sex: 'M' })).toBe('male');
    expect(sexOf({})).toBeUndefined();
  });
});

describe('Pending results chase list', () => {
  const now = new Date('2026-12-18T12:00:00Z');
  const at = (h: number) => new Date(now.getTime() - h * 3_600_000).toISOString();
  const rows = [
    fromServer({ id: 1, patient_id: 5, first_name: 'Test', last_name: 'Ada', hospital_number: 'T-1', test_name: 'FBC', priority: 'urgent', status: 'pending', ordered_at: at(30), ward: 'Ward 6A', bed_number: 'W6A-2' }),
    fromServer({ id: 2, patient_id: 6, first_name: 'Test', last_name: 'Obi', hospital_number: 'T-2', test_name: 'Wound swab', priority: 'routine', status: 'collected', ordered_at: at(50) }),
    fromServer({ id: 3, patient_id: 7, first_name: 'Test', last_name: 'Eze', hospital_number: 'T-3', test_name: 'Clotting', priority: 'stat', status: 'pending', ordered_at: at(5) }),
    fromServer({ id: 4, patient_id: 8, first_name: 'Test', last_name: 'Uche', hospital_number: 'T-4', test_name: 'E/U/Cr', priority: 'routine', status: 'pending', ordered_at: at(100) }),
  ];
  it('overdue past the expected turnaround for its priority', () => {
    expect(EXPECTED_TURNAROUND_HOURS).toEqual({ stat: 4, urgent: 24, routine: 72 });
    expect(rows.map(r => isOverdue(r, now))).toEqual([true, false, true, true]);
  });
  it('overdue first, then the longest wait', () => {
    expect(sortForChase(rows, now).map(r => r.id)).toEqual(['4', '1', '3', '2']);
  });
  it('the copied list names ward and bed and flags what is overdue', () => {
    const text = chaseListText(rows, now);
    expect(text.split('\n')[1]).toMatch(/^1\. OVERDUE Test Uche \(T-4\): E\/U\/Cr \[routine, pending, waiting 4 days\]/);
    expect(text).toMatch(/2\. OVERDUE Test Ada \(T-1\) — Ward 6A bed W6A-2: FBC/);
    expect(text).toMatch(/4\. Test Obi .*waiting 2 days/);
  });
  it('wait as hours then days', () => {
    expect([0.5, 5, 47, 50].map(waitingText)).toEqual(['under an hour', '5 h', '47 h', '2 days']);
  });
});

// ── the screens ──
const { request, updateLabInvestigation, getRiskAssessments, createRiskAssessment } = vi.hoisted(() => ({
  request: vi.fn(), updateLabInvestigation: vi.fn(async () => ({})), getRiskAssessments: vi.fn(), createRiskAssessment: vi.fn(),
}));
vi.mock('../services/apiClient', () => ({ apiClient: { request, updateLabInvestigation, getRiskAssessments, createRiskAssessment } }));
vi.mock('../db/database', () => ({ db: { lab_investigations: { toArray: async () => [], update: async () => 1 } } }));
vi.mock('react-hot-toast', () => ({ default: { success: vi.fn(), error: vi.fn() } }));

import PendingResultsChase from '../components/labs/PendingResultsChase';
import RiskScoresPanel from '../components/riskScores/RiskScoresPanel';

describe('Pending results screen', () => {
  beforeEach(() => { request.mockReset(); updateLabInvestigation.mockClear(); });
  it('lists the open requests and marks one in', async () => {
    request.mockResolvedValue({ labOrders: [
      { id: 11, patient_id: 5, first_name: 'Test', last_name: 'Ada', hospital_number: 'T-1', test_name: 'FBC', priority: 'urgent', status: 'pending', ordered_at: new Date(Date.now() - 48 * 3_600_000).toISOString(), ward: 'Ward 6A', bed_number: 'W6A-2' },
      { id: 12, patient_id: 6, first_name: 'Test', last_name: 'Obi', hospital_number: 'T-2', test_name: 'Swab', priority: 'routine', status: 'pending', ordered_at: new Date().toISOString() },
    ] });
    render(<PendingResultsChase />);
    await waitFor(() => expect(screen.getAllByTestId('pending-item')).toHaveLength(2));
    expect(request).toHaveBeenCalledWith('/lab-orders?open=1');
    expect(screen.getByText(/1 overdue/)).toBeTruthy();
    fireEvent.click(screen.getByLabelText(/Admitted patients only/));
    expect(screen.getAllByTestId('pending-item')).toHaveLength(1);
    fireEvent.click(screen.getByText('Result in'));
    await waitFor(() => expect(updateLabInvestigation).toHaveBeenCalledWith('11', { status: 'completed' }));
    await waitFor(() => expect(screen.getByText('Nothing waiting.')).toBeTruthy());
  });
});

describe('Risk scores panel', () => {
  beforeEach(() => { getRiskAssessments.mockReset(); createRiskAssessment.mockReset(); });
  const patient = { id: 42, first_name: 'Test', last_name: 'Patient', hospital_number: 'T-42', sex: 'male', dob: '1960-01-01' };

  it('fills what the record knows, scores live, and saves a new row', async () => {
    getRiskAssessments.mockResolvedValue([]);
    createRiskAssessment.mockImplementation(async (b: any) => ({ id: 7, ...b, created_at: '2026-12-18T10:00:00Z' }));
    render(<MemoryRouter><RiskScoresPanel patient={patient} types={['stop_bang']} startOpen /></MemoryRouter>);
    // Male and over 50 are ticked from the record.
    expect((screen.getByLabelText(/^Male/) as HTMLInputElement).checked).toBe(true);
    expect((screen.getByLabelText(/Age over 50/) as HTMLInputElement).checked).toBe(true);
    fireEvent.click(screen.getByLabelText(/Snoring/));
    fireEvent.click(screen.getByLabelText(/^Pressure/));
    expect(screen.getByTestId('score-result').textContent).toMatch(/High risk of obstructive sleep apnoea — 4/);
    fireEvent.click(screen.getByText('Save score'));
    await waitFor(() => expect(createRiskAssessment).toHaveBeenCalled());
    const body = createRiskAssessment.mock.calls[0][0];
    expect(body).toMatchObject({ patient_id: '42', assessment_type: 'stop_bang', total_score: 4, risk_level: 'high' });
    expect(body.assessment_data).toMatchObject({ snoring: true, pressure: true, male: true, ageOver50: true });
    await waitFor(() => expect(screen.getByTestId('score-stop_bang').textContent).toMatch(/4 ·/));
  });

  it('a reassessment opens with the last answers', async () => {
    getRiskAssessments.mockResolvedValue([
      { id: 3, assessment_type: 'morse_falls', assessment_data: { historyOfFalling: true, gait: 'weak' }, total_score: 35, risk_level: 'moderate', created_at: '2026-12-17T08:00:00Z', assessed_by: 'Dr Test' },
      { id: 2, assessment_type: 'morse_falls', assessment_data: {}, total_score: 0, risk_level: 'low', created_at: '2026-12-10T08:00:00Z' },
    ]);
    render(<MemoryRouter><RiskScoresPanel patient={patient} types={['morse_falls']} /></MemoryRouter>);
    await waitFor(() => expect(screen.getByTestId('score-morse_falls').textContent).toMatch(/35 ·/));
    fireEvent.click(screen.getByText('Morse Fall Scale'));
    expect((screen.getByLabelText(/Fallen in the last 3 months/) as HTMLInputElement).checked).toBe(true);
    expect(screen.getByText(/Opened with the last answers \(Dr Test\)/)).toBeTruthy();
    expect(screen.getByTestId('score-result').textContent).toMatch(/Moderate risk of falls — 35/);
  });
});
