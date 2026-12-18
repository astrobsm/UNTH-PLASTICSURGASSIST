import { describe, it, expect, vi, beforeEach } from 'vitest';

const saveOrQueue = vi.fn();
vi.mock('../services/apiClient', () => ({ apiClient: { saveOrQueue: (...a: any[]) => saveOrQueue(...a) } }));

import { HOME_UNIT, managingUnitsBody, saveManagingUnits } from '../services/managingUnits';

const patient = { id: 42, name: 'Test Patient', hospitalNumber: 'TST/0042' };

describe('managing units chosen at admission', () => {
  beforeEach(() => saveOrQueue.mockReset().mockResolvedValue({}));

  it('sends nothing for our own unit with no co-managing teams (keeps any existing MDT setup)', async () => {
    expect(managingUnitsBody(patient, HOME_UNIT, [])).toBeNull();
    expect(managingUnitsBody(patient, 'Plastic Surgery', [])).toBeNull();
    expect(await saveManagingUnits(null)).toBe(false);
    expect(saveOrQueue).not.toHaveBeenCalled();
  });

  it('records another primary unit as the managing unit', () => {
    expect(managingUnitsBody(patient, 'Neurosurgery', [])).toEqual({
      patient_id: 42, patient_type: 'consult', consulting_unit: 'Neurosurgery', specialties: [],
      patient_name: 'Test Patient', hospital_number: 'TST/0042',
    });
  });

  it('records co-managing units, without duplicates or the primary unit, in list spelling', () => {
    const b = managingUnitsBody(patient, HOME_UNIT, ['Physiotherapy', 'ICU', 'Physiotherapy', HOME_UNIT]);
    expect(b?.consulting_unit).toBe(HOME_UNIT);
    expect(b?.specialties).toEqual(['Physiotherapy', 'Intensive Care Unit (ICU)']);
  });

  it('saves through the same endpoint as the patient profile, queued when offline', async () => {
    const b = managingUnitsBody(patient, 'General Surgery', ['Dietetics and Nutrition']);
    expect(await saveManagingUnits(b)).toBe(true);
    expect(saveOrQueue).toHaveBeenCalledWith('/mdt/set-patient-type', b, 'POST');
  });
});
