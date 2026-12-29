import { describe, it, expect } from 'vitest';
import { buildDischargeDraft, drugKey, nextClinicDate, uniqueLines, type DischargeSources } from '../clinical/discharge/dischargeDraft';
import { summaryBody } from '../services/dischargeCompletionService';

const today = new Date('2026-12-29T10:00:00');

const base = (): DischargeSources => ({
  patient: { id: 7, first_name: 'Test', last_name: 'Patient', hospital_number: 'PT-000007', comorbidities: 'Type 2 diabetes mellitus' },
  admission: { id: 11, admission_date: '2026-12-15', route_of_admission: 'Emergency', reasons_for_admission: 'right foot ulcer', provisional_diagnosis: 'Diabetic foot ulcer', team_consultant_name: 'Dr Consultant A', status: 'active' },
  encounters: [
    // Older review of the same kind: superseded.
    { id: 1, encounter_type: 'condition_review', status: 'signed', created_at: '2026-12-16T09:00:00', signed_at: '2026-12-16T10:00:00',
      summary: { template: 'condition_review:dfu', title: 'Diabetic foot ulcer review', diagnosis: 'Old wording' }, data: { procedureId: 'dfu', medications: [] } },
    { id: 2, encounter_type: 'condition_review', status: 'signed', created_at: '2026-12-27T09:00:00', signed_at: '2026-12-27T10:00:00',
      summary: { template: 'condition_review:dfu', title: 'Diabetic foot ulcer review', diagnosis: 'Right diabetic foot ulcer, Wagner 2', impression: 'Granulating, infection settling' },
      data: { procedureId: 'dfu', medications: [
        { pack: 'diabetic', name: 'Tabs Vitamin C', dosage: '500 mg', route: 'Oral', frequency: 'daily', duration: '3 weeks', notes: '', include: true },
        { pack: 'added', name: 'Unticked thing', dosage: '', route: '', frequency: '', duration: '', notes: '', include: false },
        { pack: 'vte', name: 'Enoxaparin', dosage: '40 mg', route: 'SC', frequency: 'daily', duration: '', notes: '' },
      ] } },
    // Before this admission: ignored.
    { id: 3, encounter_type: 'condition_review', status: 'signed', created_at: '2026-10-01T09:00:00',
      summary: { template: 'condition_review:burns', title: 'Burns review', diagnosis: 'Old burn' }, data: {} },
    // Entered in error: ignored.
    { id: 4, encounter_type: 'wound_review', status: 'entered_in_error', created_at: '2026-12-28T09:00:00', summary: { title: 'Wound review', diagnosis: 'Wrong patient' }, data: {} },
  ],
  problems: [{ label: 'Hypertension', status: 'active' }, { label: 'Anaemia', status: 'resolved' }],
  planItems: [{ kind: 'investigation', text: 'Repeat foot X-ray', status: 'open' }],
  prescriptions: [
    { id: 1, status: 'active', prescribed_at: '2026-12-20', prescriptions: [
      { medication_name: 'Paracetamol', dosage: '1 g', route: 'Oral', frequency: '8 hourly' },
      { medication_name: 'Ceftriaxone', dosage: '1 g', route: 'IV', frequency: 'daily' },
    ] },
    { id: 2, status: 'discontinued', medication_name: 'Metronidazole', dosage: '500 mg', route: 'IV', prescribed_at: '2026-12-16' },
    { id: 3, status: 'active', medication_name: 'Tabs Paracetamol', dosage: '1 g', prescribed_at: '2026-12-18' },
  ],
  surgeries: [
    { procedure_name: 'Wound debridement', status: 'completed', scheduled_date: '2026-12-17' },
    { procedure_name: 'Split skin graft', status: 'completed', scheduled_date: '2026-12-22' },
    { procedure_name: 'Old operation', status: 'completed', scheduled_date: '2026-06-01' },
    { procedure_name: 'Booked flap', status: 'scheduled', scheduled_date: '2027-01-05' },
  ],
  scribePlans: [{ status: 'approved', approved_plan: { followUp: ['Endocrinology review'] } }],
  labOrders: [{ test_name: 'Wound swab culture', status: 'pending', ordered_at: '2026-12-26' }, { test_name: 'FBC', status: 'completed', ordered_at: '2026-12-26' }],
  vitals: [
    { temperature: 37.9, pulse: 100, date: '2026-12-20' },
    { temperature: 36.8, pulse: 82, bp_systolic: 128, bp_diastolic: 78, spo2: 98, date: '2026-12-29T07:00:00' },
  ],
  today,
});

describe('discharge draft', () => {
  const d = buildDischargeDraft(base());

  it('takes diagnoses from the latest review, active problems and the admission', () => {
    expect(d.final_diagnosis).toEqual(['Right diabetic foot ulcer, Wagner 2', 'Hypertension', 'Diabetic foot ulcer']);
    expect(d.final_diagnosis.join()).not.toMatch(/Old wording|Old burn|Wrong patient|Anaemia/);
  });

  it('lists only operations done during this admission', () => {
    expect(d.procedures_performed).toEqual(['Wound debridement (17 Dec 2026)', 'Split skin graft (22 Dec 2026)']);
  });

  it('builds medicines from active prescriptions and review medicines, deduplicated, injectables unticked', () => {
    const names = d.medications.map((m) => m.name);
    expect(names).toEqual(['Paracetamol', 'Ceftriaxone', 'Tabs Vitamin C', 'Enoxaparin']);
    const by = Object.fromEntries(d.medications.map((m) => [m.name, m]));
    expect(by.Paracetamol.include).toBe(true);
    expect(by.Ceftriaxone.include).toBe(false);
    expect(by.Ceftriaxone.hold).toMatch(/injection/);
    expect(by.Enoxaparin.include).toBe(false);
    expect(by.Enoxaparin.hold).toMatch(/DVT/);
    expect(by['Tabs Vitamin C']).toMatchObject({ include: true, duration: '3 weeks', source: 'Diabetic foot ulcer review' });
  });

  it('suggests the next clinic visit with what it is for', () => {
    expect(d.follow_up).toHaveLength(1);
    const f = d.follow_up[0];
    expect(f.date).toBe(nextClinicDate(today, 7));
    expect(['2027-01-05', '2027-01-06']).toContain(f.date); // first Tue/Wed clinic a week on
    expect(f.doctor).toBe('Dr Consultant A');
    expect(f.instructions).toMatch(/Wound review/);
    expect(f.instructions).toMatch(/Graft and donor-site check/);
    expect(f.instructions).toMatch(/Endocrinology review/);
    expect(f.instructions).toMatch(/Results to review: Wound swab culture/);
    expect(f.instructions).not.toMatch(/FBC/);
    expect(f.instructions).toMatch(/Repeat foot X-ray/);
  });

  it('drafts restrictions and warning signs for the conditions present', () => {
    expect(d.activity_restrictions.join('\n')).toMatch(/offloading/);
    expect(d.activity_restrictions.join('\n')).toMatch(/graft dressing dry/);
    expect(d.warning_signs[0]).toMatch(/Fever/);
    expect(d.warning_signs.join('\n')).toMatch(/Blood glucose/);
    expect(d.warning_signs.join('\n')).not.toMatch(/blood thinner/); // enoxaparin unticked
    expect(d.dietary_advice).toMatch(/Diabetic diet/);
    expect(d.activity_restrictions.join('\n')).not.toMatch(/splint/);
  });

  it('writes the course and a short condition from the record', () => {
    expect(d.hospital_course).toMatch(/^Admitted on 15 Dec 2026 via Emergency with right foot ulcer\./);
    expect(d.hospital_course).toMatch(/Diabetic foot ulcer review \(27 Dec 2026, signed\): Granulating, infection settling/);
    expect(d.hospital_course).toMatch(/Length of stay: 14 days/);
    expect(d.condition_on_discharge).toBe('Stable — T 36.8 °C, P 82, BP 128/78, SpO₂ 98%');
    expect(d.condition_on_discharge.length).toBeLessThanOrEqual(100);
    expect(d.sources.join(' ')).toMatch(/Admission 15 Dec 2026/);
  });

  it('copes with an empty record', () => {
    const e = buildDischargeDraft({ ...base(), admission: null, encounters: [], problems: [], planItems: [], prescriptions: [], surgeries: [], scribePlans: [], labOrders: [], vitals: [], patient: { id: 1 } });
    expect(e.final_diagnosis).toEqual([]);
    expect(e.medications).toEqual([]);
    expect(e.follow_up).toEqual([]);
    expect(e.condition_on_discharge).toBe('Stable, fit for discharge');
    expect(e.warning_signs.length).toBeGreaterThan(0);
  });

  it('helpers', () => {
    expect(drugKey('Tabs Paracetamol 1 g')).toBe('paracetamol');
    expect(drugKey('Inj. Ceftriaxone')).toBe('ceftriaxone');
    expect(uniqueLines(['A b', 'a  B.', '', 'c'])).toEqual(['A b', 'c']);
  });
});

describe('discharge summary body', () => {
  it('records the new fields and keeps the condition within its column', () => {
    const long = 'Stable '.repeat(20);
    const b = summaryBody({
      final_diagnosis: ['DFU'], discharge_summary: 'Short summary', hospital_course: 'Course',
      follow_up_instructions: [{ clinic: 'Plastic Surgery clinic', date: '2027-01-05', doctor: 'Dr A', instructions: 'Wound review' }],
      wound_care_instructions: 'Daily dressing', dietary_advice: 'Diabetic diet', condition_on_discharge: long, authorized_by: 'Dr A',
    }, { patientId: '7', admission: { id: 11 }, patient: {}, preparedBy: 'Dr B', today: '2026-12-29' });
    expect(b.follow_up_date).toBe('2027-01-05');
    expect(b.follow_up_clinic).toBe('Plastic Surgery clinic');
    expect(b.wound_care_instructions).toBe('Daily dressing');
    expect(b.dietary_advice).toBe('Diabetic diet');
    expect(b.condition_at_discharge.length).toBeLessThanOrEqual(100);
    expect(b.notes).toMatch(/Condition at discharge: Stable/);
    expect(b.hospital_course).toBe('Short summary\n\nCourse');
    expect(b.discharging_consultant).toBe('Dr A');
  });
});
