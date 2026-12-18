/**
 * Consultant comments reach someone: the submitter (by id, or by a name that
 * is exactly one staff account), else the patient's assigned team; the author
 * and the patient's consultant follow it up. Owner's choices, 18 Dec.
 */
import { describe, it, expect } from 'vitest';
import { personKey, findUserByName, routeComment, inboxSections, permissions, cleanSnapshot } from '../../api/_lib/commentRouting.js';
import { fromServerFormat } from '../services/wardRoundsService';
import { encounterSnapshot, encounterSubmitter, investigationSnapshot, investigationSubmitter, photoSnapshot, vitalsSnapshot, vitalsSubmitter, wardRoundSnapshot, wardRoundSubmitter, dischargeSnapshot, dischargeSubmitter, treatmentPlanSnapshot, treatmentPlanSubmitter } from '../utils/commentSnapshot';

const USERS = [
  { id: 2, full_name: 'Dr Test Houseofficer' }, { id: 5, full_name: 'Dr Same Name' }, { id: 6, full_name: 'Same Name' },
];
const TEAM = { consultant_id: '7', senior_registrar_id: '4', registrar_id: '3', house_officer_id: '2' };
function fakeQuery({ team = TEAM as any } = {}) {
  return async (sql: string, params: any[]) => {
    if (/FROM users/.test(sql)) {
      const needle = String(params[0]).replace(/%/g, '').toLowerCase();
      return { rows: USERS.filter(u => u.full_name.toLowerCase().includes(needle)) };
    }
    if (/FROM patient_assignments/.test(sql)) return { rows: team ? [team] : [] };
    throw new Error('unexpected ' + sql);
  };
}

describe('who a comment goes to', () => {
  it('names compare without titles, case or punctuation', () => {
    expect(personKey('Dr. TEST  houseofficer')).toBe('test houseofficer');
    expect(personKey('Prof. Dr Ada Obi-Eze')).toBe('ada obi eze');
  });

  it('a name matches only when exactly one active account has it, and never a one-word name', async () => {
    expect((await findUserByName(fakeQuery(), 'test houseofficer'))?.id).toBe(2);
    expect(await findUserByName(fakeQuery(), 'Same Name')).toBeNull();
    expect(await findUserByName(fakeQuery(), 'Houseofficer')).toBeNull();
  });

  it('goes to the submitter; the author and the patient consultant follow it', async () => {
    const r = await routeComment(fakeQuery(), { authorId: '1', submitterName: 'Test Houseofficer', patientId: 'p1' });
    expect(r).toEqual({ recipients: ['2'], source: 'submitter', watchers: ['1', '7'], submitterId: '2' });
  });

  it("falls back to the patient's house officer, registrar and senior registrar", async () => {
    const r = await routeComment(fakeQuery(), { authorId: '1', submitterName: 'Same Name', patientId: 'p1' });
    expect(r.source).toBe('team');
    expect(r.recipients).toEqual(['2', '3', '4']);
  });

  it("a consultant's comment on their own entry goes to the team, never to themself", async () => {
    const r = await routeComment(fakeQuery(), { authorId: '3', submitterId: '3', patientId: 'p1' });
    expect(r.source).toBe('team');
    expect(r.recipients).toEqual(['2', '4']);
  });

  it('nobody to send it to: it stays on the author card', async () => {
    const r = await routeComment(fakeQuery({ team: null }), { authorId: '1', patientId: 'p1' });
    expect(r).toMatchObject({ recipients: [], source: 'none', watchers: ['1'] });
  });
});

describe('dashboard sections and permissions', () => {
  const base = { author_id: '1', recipient_ids: ['2'], watcher_ids: ['1', '7'], closed_at: null };
  it('splits into for-action, replies and waiting; closed ones drop out', () => {
    const rows = [
      { ...base, id: 'a', replied_at: null },
      { ...base, id: 'b', replied_at: '2026-12-18' },
      { ...base, id: 'c', closed_at: '2026-12-18' },
    ];
    expect(Object.fromEntries(Object.entries(inboxSections(rows, '2')).map(([k, v]: any) => [k, v.map((x: any) => x.id)])))
      .toEqual({ toAct: ['a'], replies: [], awaiting: [] });
    expect(Object.fromEntries(Object.entries(inboxSections(rows, '7')).map(([k, v]: any) => [k, v.map((x: any) => x.id)])))
      .toEqual({ toAct: [], replies: ['b'], awaiting: ['a'] });
  });

  it('only the recipient replies; only the author or a watcher closes; admins may do both', () => {
    expect(permissions(base, { id: 2 })).toMatchObject({ canReply: true, canClose: false });
    expect(permissions(base, { id: 1 })).toMatchObject({ canReply: false, canClose: true });
    expect(permissions(base, { id: 9, role: 'registrar' })).toMatchObject({ canReply: false, canClose: false });
    expect(permissions(base, { id: 9, role: 'admin' })).toMatchObject({ canReply: true, canClose: true });
    expect(permissions({ ...base, closed_at: 'x' }, { id: 2 }).canReply).toBe(false);
  });

  it('keeps the copy of the item small', () => {
    const s = cleanSnapshot({ kind: 'Progress note', text: 'x'.repeat(9000), fields: Array.from({ length: 60 }, (_, i) => [`k${i}`, i]) });
    expect(s.text.length).toBe(6000);
    expect(s.fields.length).toBe(40);
    expect(cleanSnapshot({})).toBeNull();
  });
});

describe('copies of the submitted item', () => {
  it('encounter: text from the SOAP note, double-stringified or not', () => {
    const s = encounterSnapshot({ _type: 'ward_round', soap: JSON.stringify(JSON.stringify({ note: 'Wound clean' })), author: 'Dr A B', created_at: '2026-12-18' });
    expect(s).toMatchObject({ kind: 'Ward round', text: 'Wound clean', by: 'Dr A B' });
    expect(encounterSubmitter({ created_by: 12, author: 'Dr A B' })).toEqual({ submitterId: '12', submitterName: 'Dr A B' });
  });

  it('investigation: results as fields, submitter id only from a lab order', () => {
    const s = investigationSnapshot({ test_name: 'FBC', results: [{ test_name: 'Hb', result_value: 9.1, unit: 'g/dL', flag: 'L' }], completed_at: '2026-12-18' });
    expect(s.kind).toBe('Investigation result');
    expect(s.fields).toEqual([['Hb', '9.1 g/dL (L)']]);
    expect(investigationSubmitter({ ordered_by: 3, ordered_by_name: 'Dr R' })).toEqual({ submitterId: '3', submitterName: 'Dr R' });
    expect(investigationSubmitter({ _type: 'upload', uploaded_by: 'Dr U V' })).toEqual({ submitterId: null, submitterName: 'Dr U V' });
  });

  it('photograph keeps its ref; vitals list what was recorded', () => {
    expect(photoSnapshot({ ref: 'r1', caption: 'Sacral sore', takenBy: 'Dr P Q' })).toMatchObject({ photo_ref: 'r1', text: 'Sacral sore' });
    const v = vitalsSnapshot({ temperature: 38.1, bp_systolic: 100, bp_diastolic: 60, date: '2026-12-18', recorded_by: 'Dr N M (OCR)' });
    expect(v.fields).toEqual([['Temperature', '38.1 °C'], ['Blood pressure', '100/60 mmHg']]);
    expect(vitalsSubmitter({ recorded_by: 'Dr N M (OCR)' })).toBe('Dr N M');
  });

  it('ward round: documentation as text, vitals as fields, the documenting account first', () => {
    const s = wardRoundSnapshot({
      round_date: new Date('2026-12-18T08:00:00Z'), reviewing_doctor: 'Dr Test HO', chief_complaint: 'Pain at graft site',
      clinical_notes: 'Graft 90% take', assessment_notes: 'Graft 90% take', follow_up_plan: 'Dress on day 5',
      new_medications: [{ name: 'Paracetamol', dose: '1 g', frequency: 'tds' }], progress_status: 'improved', temperature: 37.4, bp_systolic: 120, bp_diastolic: 80,
    });
    expect(s.kind).toBe('Ward round');
    expect(s.at).toBe('2026-12-18T08:00:00.000Z');
    expect(s.text).toBe('Complaint: Pain at graft site\nNotes: Graft 90% take\nNew medications: Paracetamol 1 g tds\nFollow-up: Dress on day 5');
    expect(s.fields).toEqual([['Status', 'improved'], ['Temperature', '37.4 °C'], ['Blood pressure', '120/80 mmHg']]);
    expect(wardRoundSubmitter({ user_id: '12', reviewing_doctor: 'Dr Test HO' })).toEqual({ submitterId: '12', submitterName: 'Dr Test HO' });
    expect(wardRoundSubmitter({ reviewing_doctor: 'Dr Test HO' })).toEqual({ submitterId: null, submitterName: 'Dr Test HO' });
  });

  it('a ward round read from the server keeps the account that documented it', () => {
    expect(fromServerFormat({ id: 7, patient_id: 412, round_date: '2026-12-18', user_id: 12, findings: '{}' }).user_id).toBe('12');
    expect(fromServerFormat({ id: 7, patient_id: 412, round_date: '2026-12-18', findings: '{}' }).user_id).toBeUndefined();
  });

  it('discharge: summary and instructions as text, key facts as fields, the preparing account first', () => {
    const d = {
      id: 4, prepared_by: 12, prepared_by_name: 'Dr Test HO', discharging_doctor: 'Dr Test HO', patient_name: 'Test Patient',
      admission_date: '2026-12-01', discharge_date: '2026-12-18', length_of_stay_days: 17, discharge_status: 'improved',
      discharge_destination: 'home', final_diagnosis: 'Healed STSG left leg', wound_care_instructions: 'Moisturise twice daily',
      medications_on_discharge: [{ medication: 'Paracetamol', dosage: '1 g', frequency: 'tds', duration: '5 days' }],
    };
    const s = dischargeSnapshot(d);
    expect(s.kind).toBe('Discharge');
    expect(s.by).toBe('Dr Test HO');
    expect(s.text).toBe('Final diagnosis: Healed STSG left leg\nMedications: Paracetamol 1 g tds for 5 days\nWound care: Moisturise twice daily');
    expect(s.fields).toEqual([['Admitted', '1 Dec 2026'], ['Discharged', '18 Dec 2026'], ['Length of stay', '17 days'], ['Status', 'improved'], ['Destination', 'home']]);
    expect(dischargeSubmitter(d)).toEqual({ submitterId: '12', submitterName: 'Dr Test HO' });
    expect(dischargeSubmitter({ created_by: 'Dr Local Only' })).toEqual({ submitterId: null, submitterName: 'Dr Local Only' });
  });

  it('treatment plan: lists as text (stored as JSON or arrays), the creating account first', () => {
    const plan = {
      id: 3, diagnosis: 'Post-burn contracture right elbow', status: 'active', treatment_type: 'surgical', created_by: 12, created_by_name: 'Dr Test Registrar',
      objectives: JSON.stringify(['Full extension']), procedures: [{ name: 'Z-plasty', notes: 'GA' }],
      medications: JSON.stringify([{ name: 'Ceftriaxone', dose: '1 g', route: 'IV', frequency: 'daily' }]), investigations: '[]',
      follow_up_schedule: [{ description: 'Clinic in 2 weeks' }],
    };
    const s = treatmentPlanSnapshot(plan);
    expect(s.kind).toBe('Treatment plan');
    expect(s.by).toBe('Dr Test Registrar');
    expect(s.text).toBe('Diagnosis: Post-burn contracture right elbow\nObjectives: Full extension\nProcedures: Z-plasty — GA\nMedications: Ceftriaxone 1 g IV daily\nFollow-up: Clinic in 2 weeks');
    expect(s.fields).toEqual([['Status', 'active'], ['Type', 'surgical']]);
    expect(treatmentPlanSubmitter(plan)).toEqual({ submitterId: '12', submitterName: 'Dr Test Registrar' });
    expect(treatmentPlanSubmitter({ created_by: 'Dr Local Only' })).toEqual({ submitterId: null, submitterName: 'Dr Local Only' });
    expect(treatmentPlanSnapshot({ created_by: 12 }).by).toBeNull();
  });
});
