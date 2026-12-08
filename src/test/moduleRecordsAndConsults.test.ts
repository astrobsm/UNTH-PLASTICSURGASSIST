import { describe, it, expect, vi, beforeEach } from 'vitest';
import { belongsTo } from '../components/patient/ModuleRecordSections';

vi.mock('../services/consultsModuleService', () => ({ listReceived: vi.fn() }));
import { listReceived } from '../services/consultsModuleService';
import { countUnseen, refreshNewConsults, markConsultsSeen, readSeenMaxId } from '../services/newConsultsWatch';

describe('belongsTo — matching a module record to the patient on the profile', () => {
  const p = { id: '12', altIds: [12, 'srv-9'], hospitalNumber: 'UN/001' };

  it('matches the profile id, any other id, or the hospital number', () => {
    expect(belongsTo({ patient_id: '12' }, p)).toBe(true);
    expect(belongsTo({ patientId: 'srv-9' }, p)).toBe(true);
    expect(belongsTo({ patient_id: 'other', hospital_number: ' un/001 ' }, p)).toBe(true);
    expect(belongsTo({ patient_hospital_number: 'UN/001' }, p)).toBe(true);
  });

  it('does not match another patient, or blank ids against a blank hospital number', () => {
    expect(belongsTo({ patient_id: '13', hospital_number: 'UN/002' }, p)).toBe(false);
    expect(belongsTo({ patient_id: '', hospital_number: '' }, { id: '5', hospitalNumber: '' })).toBe(false);
  });
});

describe('new consults', () => {
  beforeEach(() => localStorage.clear());

  it('counts only consults newer than the last one seen', () => {
    expect(countUnseen([5, 7, 9], 0)).toBe(3);
    expect(countUnseen([5, 7, 9], 7)).toBe(1);
    expect(countUnseen([], 3)).toBe(0);
  });

  it('opening the Consults page marks every waiting consult seen', async () => {
    vi.mocked(listReceived).mockResolvedValue({ total: 2, page: 1, per_page: 100, consults: [{ id: 41 }, { id: 44 }] } as any);
    await refreshNewConsults();
    await markConsultsSeen();
    expect(readSeenMaxId()).toBe(44);
    expect(listReceived).toHaveBeenCalledWith({ status: 'received', per_page: 100 }, { freshRead: true });
  });
});
