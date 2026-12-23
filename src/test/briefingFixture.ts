/**
 * The fictional patient the briefing tests share (Ada Testcase, TST/0007).
 * Includes HIV entries on purpose, so the sensitive-condition filter has
 * something to remove. No real patient or staff data.
 */
import { drugFacts, woundHealing } from '../services/briefing/sources';
import type { BriefingData } from '../services/briefing/data';

export const NOW = new Date('2026-12-20T09:00:00');
export const ROUND_NOTE = 'Wound edges pink, no pus. Patient mobilising with a frame.';
export const HIV_DX = 'Retroviral disease (HIV) on treatment';

export function record(over: Partial<BriefingData> = {}): BriefingData {
  return {
    patient: {
      id: 7, hospital_number: 'TST/0007', first_name: 'Ada', last_name: 'Testcase', dob: '1990-03-15', gender: 'Female',
      blood_group: 'O+', genotype: 'AA', allergies: ['Penicillin'], comorbidities: 'Type 2 diabetes, ' + HIV_DX,
      primary_diagnosis: 'Burn wound, left thigh',
    },
    admission: {
      id: 31, admission_date: '2026-12-10', admission_time: '14:30', ward_location: 'Ward 2', bed_number: 'W2-4',
      reasons_for_admission: 'Deep partial thickness burn needing excision and grafting',
      provisional_diagnosis: '12% TBSA flame burn', admitting_doctor: 'Dr Test House', admitting_consultant: 'Dr Test Consultant',
      assigned_unit: 'PS-UNIT-1', initial_management_plan: 'Dressings, analgesia, theatre on Monday', status: 'active',
    },
    mdt: { consulting_unit: 'Burns, Plastic and Reconstructive Surgery', specialties: ['Physiotherapy', 'Dietetics and Nutrition'] },
    team: [{ name: 'Dr Test Consultant', roleLabel: 'Consultant' }, { name: 'Dr Test Registrar', roleLabel: 'Registrar' }],
    problems: [
      { id: 1, label: 'Left thigh burn', status: 'active', created_at: '2026-12-10', last_review: { note: 'Granulating well', at: '2026-12-18', by: 'Dr Test Registrar' } },
      { id: 2, label: 'Hyperglycaemia', status: 'active', dangerous: true, created_at: '2026-12-11' },
    ],
    planItems: [{ id: 1, kind: 'investigation', text: 'Repeat FBC', priority: 'urgent', status: 'open' }],
    treatmentPlans: [{ id: 5, title: 'Burn excision and grafting', status: 'active', created_at: '2026-12-11', created_by_name: 'Dr Test Registrar',
      objectives: ['Wound closure within 3 weeks', 'Prevent infection'], planned_procedures: [{ name: 'Tangential excision and STSG', date: '2026-12-14', status: 'done' }] }],
    prescriptions: [
      { id: 1, medication_name: 'Ceftriaxone 1g', dosage: '1 g', route: 'IV', frequency: 'daily', status: 'active', prescribed_by: 'Dr Test House', prescribed_at: '2026-12-10T15:00:00' },
      { id: 2, prescribed_by: 'Dr Test House', prescribed_at: '2026-12-11T10:00:00', status: 'active', prescriptions: [{ medication_name: 'Paracetamol', dosage: '1 g', route: 'oral', frequency: '8 hourly' }, { medication_name: 'Tenofovir/Lamivudine/Dolutegravir', dosage: '1 tab', route: 'oral', frequency: 'daily' }] },
      { id: 3, medication_name: 'Metronidazole', dosage: '500 mg', status: 'discontinued', prescribed_at: '2026-12-10T15:00:00' },
    ],
    drugFacts,
    vitals: Array.from({ length: 80 }, (_, i) => ({ date: new Date(Date.parse('2026-12-10T16:00:00') + i * 3 * 3600_000).toISOString(), temperature: 36.5 + (i % 5) * 0.2, pulse: 80 + (i % 7), bp_systolic: 120, bp_diastolic: 75, respiratory_rate: 16, spo2: 98, recorded_by: 'Nurse Test' })),
    labOrders: [{ id: 1, test_name: 'FBC', priority: 'urgent', status: 'pending', ordered_by_name: 'Dr Test House', ordered_at: '2026-12-19T08:00:00' }],
    labResults: [
      { id: 'r1', test_name: 'Haemoglobin', result_value: '9.1', unit: 'g/dL', reference_range: '12-16', abnormal_flag: 'low', result_date: '2026-12-12' },
      { id: 'r2', test_name: 'Haemoglobin', result_value: '10.2', unit: 'g/dL', reference_range: '12-16', abnormal_flag: 'low', result_date: '2026-12-16' },
      { id: 'r3', test_name: 'HIV viral load', result_value: '40', unit: 'copies/mL', result_date: '2026-12-12' },
    ],
    surgeries: [
      { id: 1, procedure_name: 'Tangential excision and STSG', scheduled_date: '2026-12-14', actual_end_time: '2026-12-14T13:00:00', status: 'completed', primary_surgeon: 'Dr Test Consultant', post_op_notes: 'Graft secured with staples' },
      { id: 2, procedure_name: 'Graft check and redressing', scheduled_date: '2026-12-22', status: 'scheduled', primary_surgeon: 'Dr Test Registrar' },
    ],
    wounds: [{ id: 'w1', label: 'Left thigh burn', wound_type: 'burn', anatomical_location: 'thigh', body_side: 'left', status: 'active', date_first_seen: '2026-12-10' }],
    woundAssessments: [
      { id: 'a1', wound_id: 'w1', assessed_at: '2026-12-10T17:00:00', area_cm2: '120', granulation_pct: 20, slough_pct: 50, necrotic_pct: 30, dressing_type: 'Silver sulfadiazine', dressing_frequency: 'daily', assessed_by: 'Dr Test House', photoSrc: 'data:image/jpeg;base64,AAA', clinical_description: 'Mixed depth burn' },
      { id: 'a2', wound_id: 'w1', assessed_at: '2026-12-18T10:00:00', area_cm2: 80, granulation_pct: 80, epithelial_pct: 20, signs_of_infection: ['none'], dressing_type: 'Paraffin gauze', dressing_frequency: 'every 3 days', assessed_by: 'Dr Test Registrar', photoSrc: 'data:image/jpeg;base64,BBB' },
    ],
    woundHealing,
    photos: [{ ref: 'p1', src: 'data:image/jpeg;base64,CCC', caption: 'Donor site day 4', takenBy: 'Dr Test House', capturedAt: '2026-12-18T11:00:00' }],
    wardRounds: [{ id: 9, round_date: '2026-12-19', round_time: '08:30', round_type: 'consultant_round', reviewing_doctor: 'Dr Test Consultant', clinical_notes: ROUND_NOTE, follow_up_plan: 'Continue dressings', next_review_date: '2026-12-21' }],
    mdtDocs: [{ id: 3, team_name: 'Physiotherapy', documenter_name: 'Physio Test', content: 'Range of movement exercises twice daily', created_at: '2026-12-17T12:00:00' }],
    risks: [{ id: 1, assessment_type: 'dvt', total_score: 5, risk_level: 'high', assessed_at: '2026-12-10T18:00:00', assessed_by: 'Dr Test House' }],
    ...over,
  };
}
