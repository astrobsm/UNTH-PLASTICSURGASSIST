/**
 * Short names for the units a plan line can refer to, and the helper the
 * review definitions use to mark a line as a referral:
 *
 *   { domain: …, text: 'Vascular surgery referral', referrals: refer(UNIT.vascular) }
 *   { …, referrals: refer(UNIT.ophthalmology, 'emergency') }
 *
 * Every value is the canonical spelling in src/config/specialties.ts (a test
 * checks it), so a consult letter, the Consults module and the MDT all name
 * the unit the same way.
 */
import type { PlanReferral, ReferralUrgency } from '../templates/types';

export const UNIT = {
  vascular: 'Vascular Surgery',
  ophthalmology: 'Ophthalmology',
  ent: 'ENT (Ear, Nose and Throat)',
  physio: 'Physiotherapy',
  occupational: 'Occupational Therapy',
  dermatology: 'Dermatology',
  rheumatology: 'Rheumatology',
  genetics: 'Clinical Genetics',
  radiotherapy: 'Clinical Oncology (Radiotherapy)',
  oncology: 'Medical Oncology',
  immunology: 'Immunology',
  urogynaecology: 'Urogynaecology',
  gynaecology: 'Obstetrics and Gynaecology',
  endocrinology: 'Endocrinology',
  paedEndocrinology: 'Paediatric Endocrinology',
  haematology: 'Haematology',
  psychiatry: 'Psychiatry',
  psychology: 'Clinical Psychology',
  socialWork: 'Medical Social Work',
  orthotics: 'Prosthetics and Orthotics',
  speech: 'Speech and Language Therapy',
  audiology: 'Audiology',
  orthodontics: 'Orthodontics',
  neurosurgery: 'Neurosurgery',
  urology: 'Urology',
  orthopaedics: 'Orthopaedics and Trauma',
  generalSurgery: 'General Surgery',
  gastro: 'Gastroenterology and Hepatology',
  icu: 'Intensive Care Unit (ICU)',
  anaesthesia: 'Anaesthesia',
  paediatrics: 'General Paediatrics',
  rehab: 'Physical Medicine and Rehabilitation',
  interventionalRadiology: 'Interventional Radiology',
  dietetics: 'Dietetics and Nutrition',
  woundNursing: 'Wound Care and Stoma Nursing',
  infectious: 'Infectious Diseases',
  histopathology: 'Histopathology',
} as const;

export const DIETETICS_UNIT = UNIT.dietetics;

/** Mark a plan line (or a differential's work-up) as a referral to these units. */
export function refer(...args: (string | ReferralUrgency)[]): PlanReferral[] {
  const urgencies: string[] = ['emergency', 'urgent', 'routine'];
  const last = args[args.length - 1];
  const urgency = urgencies.includes(last) ? (last as ReferralUrgency) : undefined;
  const units = (urgency ? args.slice(0, -1) : args) as string[];
  return units.map(unit => (urgency ? { unit, urgency } : { unit }));
}
