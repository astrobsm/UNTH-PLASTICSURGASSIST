/**
 * Briefing phase 2: the loader maps the app's services into BriefingData
 * (failing soft, source by source), and the slideshow keeps its place by
 * slide id when the deck is rebuilt. Fictional patient only.
 */
import 'fake-indexeddb/auto';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, act } from '@testing-library/react';

const api = vi.hoisted(() => ({
  get: vi.fn(),
  getAdmissions: vi.fn(),
  getPrescriptions: vi.fn(),
  getSurgeries: vi.fn(),
  getRiskAssessments: vi.fn(),
  getPatientTransfers: vi.fn(),
}));
vi.mock('../services/apiClient', () => ({ apiClient: api, default: api }));
vi.mock('../services/patientService', () => ({
  patientService: { getPatient: vi.fn(async (id: string) => (id === '404' ? null : { id: 7, hospital_number: 'TST/0007', first_name: 'Ada', last_name: 'Testcase' })) },
}));
vi.mock('../services/clinicalEncounterService', () => ({
  clinicalEncounterService: { list: vi.fn(async () => ({ problems: [{ id: 1, label: 'Left thigh burn', status: 'active' }], plan_items: [], encounters: [] })) },
}));
vi.mock('../services/scribe/scribePlanService', () => ({
  scribePlanService: {
    forPatient: vi.fn(async () => ({
      plans: [{
        id: 4, status: 'approved', reviewed_by_name: 'Dr Test Consultant', reviewed_at: '2026-12-12',
        approved_plan: {
          problems: [{ problem: 'Burn', source: 'x', goals: [{ text: 'Closure', why: 'not shown' }], investigations: [], treatment: [{ text: 'Dressings' }], monitoring: [], referrals: [] }],
          comorbidities: [], general: [{ heading: 'Nutrition', items: [{ text: 'High protein diet' }] }], carriedOver: [], dischargeCriteria: ['Graft taken'], followUp: [], cautions: [], basis: [],
        },
        plan: null,
      }],
    })),
  },
}));
vi.mock('../services/treatmentPlanningService', () => ({ treatmentPlanningService: { getPatientTreatmentPlans: vi.fn(async () => []) } }));
vi.mock('../services/labService', () => ({ labService: { getLabResults: vi.fn(async () => { throw new Error('offline'); }) } }));
vi.mock('../services/skinGraftService', () => ({ skinGraftService: { episodesFor: vi.fn(async () => ({ episodes: [] })) } }));
vi.mock('../services/bloodTransfusionService', () => ({ bloodTransfusionService: { getPatientTransfusions: vi.fn(async () => []) } }));
vi.mock('../services/wardRoundsService', () => ({ wardRoundsService: { getPatientWardRounds: vi.fn(async () => []) } }));
vi.mock('../services/medicalTeamService', () => ({ medicalTeamService: { getPatientMedicalTeamFromAPI: vi.fn(async () => [{ name: 'Dr Test Consultant', roleLabel: 'Consultant', role: 'consultant' }]) } }));
vi.mock('../services/nutritionService', () => ({ nutritionService: { patient: vi.fn(async () => null) } }));
const wound = vi.hoisted(() => ({
  listWounds: vi.fn(async () => [{ id: 'w1', label: 'Left thigh burn' }]),
  getWoundTimeline: vi.fn(async () => [
    { id: 'a1', assessed_at: '2026-12-10T10:00:00', area_cm2: 100, image_url: '/wound-images?ref=img-1' },
    { id: 'a2', assessed_at: '2026-12-11T10:00:00', area_cm2: 90, image_url: null },
  ]),
}));
vi.mock('../services/woundMonitorService', async (orig) => ({ ...(await orig<object>()), ...wound }));
const resolve = vi.hoisted(() => vi.fn(async (ref: string) => `blob:${ref}`));
vi.mock('../services/woundImageSync', () => ({ resolveWoundImageUrl: resolve }));
vi.mock('../services/clinicalPhotoService', () => ({
  listClinicalPhotos: vi.fn(async () => [{ ref: 'ph-1', caption: 'Donor site', takenBy: 'Dr Test House', capturedAt: '2026-12-12' }, { ref: 'ph-gone', caption: '' }]),
  photoUrl: vi.fn(async (ref: string) => (ref === 'ph-gone' ? null : `blob:${ref}`)),
}));

import { loadBriefingData, rowsOf, currentAdmission, parseSoap, scribePlanText } from '../services/briefing/load';
import { buildBriefing } from '../services/briefing/buildBriefing';
import { BriefingDeck } from '../components/briefing/BriefingDeck';
import type { Briefing } from '../services/briefing/types';

beforeEach(() => {
  api.get.mockImplementation(async (url: string) => {
    if (url.startsWith('/mdt/patient-info/')) return { patient_type: 'consult', consulting_unit: 'General Surgery', mdt_team: { specialties: '["Physiotherapy"]' } };
    if (url.startsWith('/progress-notes')) return { notes: [{ id: 1, date: '2026-12-11', soap: JSON.stringify(JSON.stringify({ subjective: 'Pain better' })) }] };
    if (url.startsWith('/vital-signs')) return { vitals: [{ date: '2026-12-11', pulse: 88 }] };
    if (url.startsWith('/lab-orders')) throw new Error('500');
    return { entries: [] };
  });
  api.getAdmissions.mockResolvedValue([
    { id: 1, status: 'discharged', admission_date: '2026-10-01', discharge_date: '2026-10-09' },
    { id: 2, status: 'active', admission_date: '2026-12-10', ward_location: 'Ward 2' },
  ]);
  api.getPrescriptions.mockResolvedValue({ prescriptions: [] });
  api.getSurgeries.mockResolvedValue([]);
  api.getRiskAssessments.mockResolvedValue([]);
  api.getPatientTransfers.mockResolvedValue([]);
});

describe('briefing loader helpers', () => {
  it('rowsOf reads arrays and envelopes', () => {
    expect(rowsOf([1, 2])).toEqual([1, 2]);
    expect(rowsOf({ entries: [3] })).toEqual([3]);
    expect(rowsOf(null)).toEqual([]);
  });
  it('currentAdmission picks the open admission, or none for a clinic patient', () => {
    expect(currentAdmission([{ id: 1, status: 'discharged' }, { id: 2, status: 'active', admission_date: '2026-12-10' }])?.id).toBe(2);
    expect(currentAdmission([{ id: 1, status: 'active', discharge_date: '2026-12-01' }])).toBeNull();
    expect(currentAdmission([])).toBeNull();
  });
  it('parseSoap handles double-encoded JSON and plain text', () => {
    expect(parseSoap(JSON.stringify(JSON.stringify({ plan: 'Dress daily' })))).toEqual({ plan: 'Dress daily' });
    expect(parseSoap('Free text note')).toEqual({ note: 'Free text note' });
    expect(parseSoap(null)).toBeNull();
  });
  it('scribePlanText keeps the plan’s own words and leaves out the reasons', () => {
    const text = scribePlanText({
      problems: [{ problem: 'Burn', source: 's', goals: [{ text: 'Closure', why: 'WHY' }], investigations: [], treatment: [{ text: 'Dressings' }], monitoring: [], referrals: [] }],
      comorbidities: [], general: [], carriedOver: [], dischargeCriteria: ['Graft taken'], followUp: [], cautions: [], basis: ['basis line'],
    });
    expect(text).toBe('Burn. Goals: Closure. Treatment: Dressings.\nDischarge criteria: Graft taken.');
    expect(text).not.toContain('WHY');
    expect(text).not.toContain('basis line');
  });
});

describe('loadBriefingData', () => {
  it('maps every source and names the ones that failed', async () => {
    const { data, missing } = await loadBriefingData('7');
    expect(missing.sort()).toEqual(['lab requests', 'lab results']);
    expect(data.admission?.id).toBe(2);
    expect(data.mdt).toMatchObject({ consulting_unit: 'General Surgery', specialties: ['Physiotherapy'] });
    expect(data.team).toEqual([{ name: 'Dr Test Consultant', roleLabel: 'Consultant', role: 'consultant' }]);
    expect(data.progressNotes?.[0].soap).toEqual({ subjective: 'Pain better' });
    expect(data.scribePlans?.[0].approved_plan).toContain('Goals: Closure');
    expect(data.vitals).toHaveLength(1);
    // Wound photographs resolved from their stored ref; one without a photo stays without.
    expect(data.woundAssessments?.map((a) => [a.wound_id, a.photoSrc])).toEqual([['w1', 'blob:img-1'], ['w1', null]]);
    // A photograph that cannot be fetched is left out, not shown broken.
    expect(data.photos?.map((p) => p.src)).toEqual(['blob:ph-1']);
    // The deck builds from it.
    const b = buildBriefing(data, new Date('2026-12-20T09:00:00'));
    expect(b.slides[0].id).toBe('title');
    expect(b.outpatient).toBeFalsy();
  });
  it('reuses resolved image URLs on the next refresh', async () => {
    resolve.mockClear();
    await loadBriefingData('7');
    await loadBriefingData('7');
    expect(resolve.mock.calls.filter(([r]) => r === 'img-1').length).toBeLessThanOrEqual(1);
  });
  it('a clinic patient (no open admission) gets a clinic briefing', async () => {
    api.getAdmissions.mockResolvedValue([{ id: 1, status: 'discharged', discharge_date: '2026-10-09' }]);
    const { data } = await loadBriefingData('7');
    expect(data.admission).toBeNull();
    expect(buildBriefing(data, new Date('2026-12-20T09:00:00')).outpatient).toBe(true);
  });
  it('throws only when the patient is not found', async () => {
    await expect(loadBriefingData('404')).rejects.toThrow('Patient not found');
  });
});

function deck(ids: string[], built = new Date('2026-12-20T09:15:00')): Briefing {
  return {
    setting: 'ward', patientName: 'Ada Testcase', where: 'Ward 2', builtAt: built,
    slides: ids.map((id) => ({ id, section: 'reviews', title: `Slide ${id}`, blocks: [{ kind: 'bullets', items: [id] }], notes: [`note ${id}`] })),
  };
}

describe('BriefingDeck', () => {
  it('stays on the same slide (by id) when the deck is rebuilt', () => {
    const onClose = vi.fn();
    const { rerender } = render(<BriefingDeck briefing={deck(['a', 'b', 'c'])} onClose={onClose} />);
    fireEvent.keyDown(window, { key: 'ArrowRight' });
    fireEvent.keyDown(window, { key: 'ArrowRight' });
    expect(screen.getByTestId('slide-counter').textContent).toBe('3 / 3');
    // Two slides appear before "c".
    rerender(<BriefingDeck briefing={deck(['a', 'x', 'y', 'b', 'c'], new Date('2026-12-20T09:16:00'))} onClose={onClose} />);
    expect(screen.getByTestId('slide-counter').textContent).toBe('5 / 5');
    expect(screen.getByTestId('briefing-updated').textContent).toContain('Updated 09:16');
    // The slide it was on is gone: it stays at the same place.
    rerender(<BriefingDeck briefing={deck(['a', 'x', 'y'])} onClose={onClose} />);
    expect(screen.getByTestId('slide-counter').textContent).toBe('3 / 3');
  });

  it('swipes left and right', () => {
    render(<BriefingDeck briefing={deck(['a', 'b', 'c'])} onClose={() => undefined} />);
    const stage = screen.getByTestId('briefing-stage');
    act(() => {
      fireEvent.touchStart(stage, { touches: [{ clientX: 300, clientY: 100 }] });
      fireEvent.touchEnd(stage, { changedTouches: [{ clientX: 100, clientY: 110 }] });
    });
    expect(screen.getByTestId('slide-counter').textContent).toBe('2 / 3');
    act(() => {
      fireEvent.touchStart(stage, { touches: [{ clientX: 100, clientY: 100 }] });
      fireEvent.touchEnd(stage, { changedTouches: [{ clientX: 300, clientY: 100 }] });
    });
    expect(screen.getByTestId('slide-counter').textContent).toBe('1 / 3');
  });

  it('a shared copy hides presenter notes', () => {
    render(<BriefingDeck briefing={deck(['a'])} onClose={() => undefined} hideNotes note="Published 10:42" />);
    expect(screen.queryByTestId('notes-toggle')).toBeNull();
    fireEvent.keyDown(window, { key: 'n' });
    expect(screen.queryByTestId('briefing-notes')).toBeNull();
    expect(screen.getByTestId('briefing-updated').textContent).toContain('Published 10:42');
  });
});
