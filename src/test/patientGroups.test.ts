import { describe, it, expect } from 'vitest';
import { admissionUnit, inpatientMap, inView, groupByWard, sortByName, NO_WARD } from '../utils/patientGroups';

const cfg = {
  current_units: [
    { key: 'u1', name: 'Unit A', consultant_ids: ['c1'] },
    { key: 'u2', name: 'Unit B', consultant_ids: ['c2'] },
  ],
};
const consultants = [{ id: 'c1', full_name: 'Prof Ada Obi' }, { id: 'c2', full_name: 'Dr Chike Eze' }];

const P = (id: string, first: string, last: string, hospital_number = '') => ({ id, first_name: first, last_name: last, hospital_number });

describe('patient groups', () => {
  it('reads the unit from the admission, or from the admitting consultant', () => {
    expect(admissionUnit({ assigned_unit: 'PS-UNIT-2' }, cfg)).toBe(1);
    expect(admissionUnit({ admitting_unit: 'Unit A' }, cfg)).toBe(0);
    expect(admissionUnit({ admitting_consultant: 'c2' }, cfg)).toBe(1);
    expect(admissionUnit({ admitting_consultant: 'Dr. Ada Obi' }, cfg, consultants)).toBe(0);
    expect(admissionUnit({ admitting_consultant: 'Someone Else' }, cfg, consultants)).toBeNull();
    expect(admissionUnit({}, cfg)).toBeNull();
  });

  it('in-patients have an active admission (matched by id or hospital number); the rest are out-patients', () => {
    const patients = [P('1', 'Bola', 'Ade'), P('2', 'Chidi', 'Okafor', 'UN-77'), P('3', 'Emeka', 'Nwosu')];
    const map = inpatientMap(patients, [
      { patient_id: 1, ward_location: 'Ward 5', assigned_unit: 'PS-UNIT-1', status: 'active' },
      { patient_id: 999, hospital_number: ' un-77 ', ward_location: 'Ward 2', assigned_unit: 'PS-UNIT-2', status: 'active' },
      { patient_id: 3, ward_location: 'Ward 5', status: 'discharged' },
    ], cfg);
    expect([...map.keys()].sort()).toEqual(['1', '2']);
    expect(map.get('2')).toEqual({ unit: 1, ward: 'Ward 2' });
    expect(inView('outpatients', map.get('3'))).toBe(true);
    expect(inView('inpatients', map.get('3'))).toBe(false);
    expect(inView('unit1', map.get('1'))).toBe(true);
    expect(inView('unit2', map.get('1'))).toBe(false);
    expect(inView('all', undefined)).toBe(true);
  });

  it('the most recent active admission decides the ward and unit', () => {
    const map = inpatientMap([P('1', 'A', 'B')], [
      { patient_id: '1', ward_location: 'Old Ward', assigned_unit: 'PS-UNIT-1', status: 'active', admission_date: '2026-11-01' },
      { patient_id: '1', ward_location: 'New Ward', assigned_unit: 'PS-UNIT-2', status: 'active', admission_date: '2026-12-01' },
    ], cfg);
    expect(map.get('1')).toEqual({ unit: 1, ward: 'New Ward' });
  });

  it('groups by ward A–Z (unrecorded ward last), names A–Z within each ward', () => {
    const patients = [P('1', 'zainab', 'Musa'), P('2', 'Amaka', 'Obi'), P('3', 'Bayo', 'Ola'), P('4', 'Ngozi', 'Ike'), P('5', 'Ifeanyi', 'Udo')];
    const map = inpatientMap(patients, [
      { patient_id: '1', ward_location: 'Ward 10' },
      { patient_id: '2', ward_location: 'Ward 10' },
      { patient_id: '3', ward_location: 'Ward 2' },
      { patient_id: '4', ward_location: '' },
      { patient_id: '5', ward_location: 'Burns Unit' },
    ], cfg);
    const groups = groupByWard(patients, map);
    expect(groups.map((g) => g.ward)).toEqual(['Burns Unit', 'Ward 2', 'Ward 10', NO_WARD]);
    expect(groups[2].patients.map((p) => p.first_name)).toEqual(['Amaka', 'zainab']);
  });

  it('sorts names case-insensitively', () => {
    expect(sortByName([P('1', 'emeka', 'B'), P('2', 'Ada', 'C'), P('3', 'Chioma', 'A')]).map((p) => p.id)).toEqual(['2', '3', '1']);
  });
});
