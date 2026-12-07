/**
 * Ward round list → admitted patients. Synthetic names, in the formats the
 * units' WhatsApp lists use (real patient names do not belong in the repo).
 */
import { describe, it, expect } from 'vitest';
import { parseWardList, shareUnits } from '../utils/wardListParser';
// @ts-ignore plain JS server module
import { nameTokens, matchScore, candidatesFor, isConsultAdmission, wordSimilarity } from '../../api/_lib/wardListMatch.js';

const LIST = `*PLASTIC SURGERY WARD ROUND LIST*

*WARD 10*
1. Adaeze Ngozi – B16 (Folder not available) – Discharged
2. Okafor Ifeoma – B7

*SCW*
1. Nwankwo Uche
2. Obi Amaka- Unit 2

*WARD 9*
3. Udeh Chioma – B17- Unit 2
4. Eze Joy discharged
5. Ani Emeka unit 2

*WARD 2*
3. Okeke Paul – B4 (Chinedu) unit 1
9. Patient's name not recalled – B14

*WARD 3*
1. Rev. Peter Obinna – B9, Unit 2
2. Agu Kelechi – B19 (No plan from our unit)
3. God'sgift Ekpe- Unit 2
4. Nnaji Obi- ward 3 unit 1

*WARD 1*
1. Mbah Jacinta-B8
2. Ugwu Ben - Bed 22, unit 2

*A&E Surg.*
1. Johnson Ade, Unit 2 DAMAd

*CHER/WARD 6A*
1. Ibe Chika`;

describe('reading the list', () => {
  const e = parseWardList(LIST);

  it('finds every patient line and skips the title', () => {
    expect(e).toHaveLength(17);
    expect(e[0].ward).toBe('Ward 10');
  });

  it('takes ward, bed, unit and notes from the line', () => {
    const okeke = e.find((x) => x.surname === 'Okeke')!;
    expect(okeke).toMatchObject({ ward: 'Ward 2', bed: 'B4'.slice(1), unit: 1, firstName: 'Paul', notes: ['Chinedu'] });
    expect(e.find((x) => x.surname === 'Udeh')).toMatchObject({ bed: '17', unit: 2, ward: 'Ward 9' });
    expect(e.find((x) => x.surname === 'Ugwu')).toMatchObject({ bed: '22', unit: 2 });
    expect(e.find((x) => x.surname === 'Mbah')).toMatchObject({ bed: '8', firstName: 'Jacinta' });
    expect(e.find((x) => x.surname === 'Obi')).toMatchObject({ ward: 'SCW', unit: 2, firstName: 'Amaka' });
  });

  it('a "ward 3 unit 1" inside the line is not part of the name', () => {
    expect(e.find((x) => x.surname === 'Nnaji')).toMatchObject({ name: 'Nnaji Obi', unit: 1 });
  });

  it('reads discharged, DAMA and unknown names', () => {
    expect(e.find((x) => x.surname === 'Adaeze')).toMatchObject({ status: 'discharged', notes: ['Folder not available'] });
    expect(e.find((x) => x.surname === 'Eze')!.status).toBe('discharged');
    expect(e.find((x) => x.surname === 'Johnson')).toMatchObject({ status: 'dama', unit: 2, ward: 'A&E Surg.' });
    expect(e.find((x) => x.status === 'name_unknown')).toMatchObject({ ward: 'Ward 2', bed: '14' });
  });

  it('keeps titles and apostrophes out of the way', () => {
    expect(e.find((x) => x.surname === 'Peter')).toMatchObject({ title: 'Rev', name: 'Peter Obinna', unit: 2 });
    expect(e.find((x) => /God/.test(x.surname))!.name).toBe("God'sgift Ekpe");
  });

  it('shares the patients with no unit equally, alternating, and leaves out those leaving', () => {
    const units = shareUnits(e);
    const shared = e.map((x, i) => ({ x, u: units[i] })).filter(({ x }) => !x.unit && x.status === 'admitted');
    const ones = shared.filter((s) => s.u === 1).length, twos = shared.filter((s) => s.u === 2).length;
    expect(Math.abs(ones - twos)).toBeLessThanOrEqual(1);
    expect(units[e.findIndex((x) => x.status === 'name_unknown')]).toBeNull();
    expect(units[e.findIndex((x) => x.surname === 'Okeke')]).toBe(1);
  });
});

describe('sharing the unplaced patients', () => {
  const A = { unit: null, status: 'admitted' as const };
  it('keeps patients in their current unit while the halves allow, and still splits equally', () => {
    // Four unplaced: three already in Unit 2, one new.
    const u = shareUnits([A, A, A, A], [2, 2, 2, null]);
    expect(u.filter((x) => x === 1)).toHaveLength(2);
    expect(u.filter((x) => x === 2)).toHaveLength(2);
    expect(u[0]).toBe(2); expect(u[1]).toBe(2);   // stayed
    expect(u[2]).toBe(1);                         // Unit 2's half was full
    expect(u[3]).toBe(1);
  });
  it('a unit on the list is never changed', () => {
    expect(shareUnits([{ unit: 2, status: 'admitted' }, A], [1, null])).toEqual([2, 1]);
  });
});

describe('matching names', () => {
  it('order and apostrophes do not matter', () => {
    expect(matchScore(nameTokens("God'sgift Ekpe"), nameTokens('Ekpe', 'Godsgift'))).toBe(100);
    expect(matchScore(nameTokens('Rev. Peter Obinna'), nameTokens('Obinna', 'Peter'))).toBe(100);
  });
  it('near spellings and extra names are "similar", not the same', () => {
    expect(wordSimilarity('mba', 'mbah')).toBe(0.8);
    const s = matchScore(nameTokens('Mba Benjamin'), nameTokens('Benjamin', 'Mbah'));
    expect(s).toBeGreaterThanOrEqual(70);
    expect(s).toBeLessThan(90);
    expect(matchScore(nameTokens('Okeke Paul'), nameTokens('Paul', 'Okeke', 'Chinedu'))).toBe(90);
  });
  it('offers candidates best first and leaves out unrelated names', () => {
    const patients = [
      { id: 1, first_name: 'Jacinta', last_name: 'Mbah' },
      { id: 2, first_name: 'Jacinta', last_name: 'Mba' },
      { id: 3, first_name: 'Grace', last_name: 'Okoro' },
    ];
    const c = candidatesFor('Mbah Jacinta', patients);
    expect(c.map((x: any) => x.patient.id)).toEqual([1, 2]);
    expect(c[0].score).toBe(100);
  });
  it('recognises consult admissions', () => {
    expect(isConsultAdmission({ notes: 'Auto-admitted from consult CR-1' })).toBe(true);
    expect(isConsultAdmission({ route_of_admission: 'referral' })).toBe(true);
    expect(isConsultAdmission({ hospital_number: 'CONSULT-CR-9' })).toBe(true);
    expect(isConsultAdmission({ notes: 'Elective', route_of_admission: 'clinic' })).toBe(false);
  });
});
