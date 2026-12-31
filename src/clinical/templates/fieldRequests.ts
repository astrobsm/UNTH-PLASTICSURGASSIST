/**
 * "Not available" and "Request" beside value fields in the templated reviews.
 *
 * A value the clinician does not have is never guessed: the field stays blank
 * and a status is kept BESIDE the answers (data.fieldStatus), so scores, rules
 * and plans still see "not provided". "Request" is offered only on fields that
 * map to a real laboratory or imaging test; at the end of the review the
 * requested tests become lab orders (one per test, deduplicated — Hb and the
 * lymphocyte count are one full blood count) and print on the request form.
 *
 * Bedside measures (ABPI, capillary glucose, weight, pain…) can be marked
 * "Not available" but have no Request button: they are done on the ward or in
 * clinic, not sent to the laboratory.
 */
import type { Question } from '../clerking/types';
import { isVisible } from '../clerking/engine';
import type { ClinicalTemplate, TemplateData } from './types';
import { SPECIMEN_CHECKLIST } from '../donorSite/rules';

export type FieldStatus = 'na' | 'requested';
export type RequestType = 'lab' | 'imaging';

export interface RequestableTest {
  /** Test name as it appears on the lab order and the request form. */
  test: string;
  /** lab_orders.test_type (labService LabCategory). */
  category: string;
  type: RequestType;
  /** Printed with the test on the request form (e.g. a biopsy's specimen checklist). */
  checklist?: string[];
}

const lab = (test: string, category = 'biochemistry'): RequestableTest => ({ test, category, type: 'lab' });
const img = (test: string): RequestableTest => ({ test, category: 'imaging', type: 'imaging' });

const FBC = lab('Full blood count (FBC)', 'hematology');
const EUCR = lab('Urea, electrolytes and creatinine', 'kidney_function');
const LDH = lab('Lactate dehydrogenase (LDH)');
const GLUCOSE = lab('Random blood glucose');

/** Number fields that are laboratory results, by question id. */
export const NUMBER_TESTS: Record<string, RequestableTest> = {
  hb: FBC, hb_burn: FBC, hb_post: FBC, hct: FBC, lymph: FBC, wbc: FBC,
  esr: lab('Erythrocyte sedimentation rate (ESR)', 'hematology'),
  retic: lab('Reticulocyte count', 'hematology'),
  hbf: lab('Haemoglobin electrophoresis with HbF', 'hematology'),
  albumin: lab('Serum albumin', 'liver_function'),
  bili: lab('Serum bilirubin', 'liver_function'),
  ldh: LDH,
  creat: EUCR, egfr: EUCR, na: EUCR,
  crp: lab('C-reactive protein (CRP)'),
  ferritin: lab('Serum ferritin'),
  hba1c: lab('HbA1c', 'endocrinology'),
  rbs: GLUCOSE, glucose: GLUCOSE,
  zinc: lab('Serum zinc'),
  vitd: lab('25-hydroxy vitamin D', 'endocrinology'),
  cd4: lab('CD4 count', 'immunology'),
  lactate: lab('Serum lactate'),
};

/**
 * Select fields that record whether a test was done, by `id|label` (ids such
 * as "imaging" and "xray" mean different tests in different templates).
 * "Request" shows while the field is blank or "Not done".
 */
export const SELECT_TESTS: Record<string, RequestableTest> = {
  'xray|X-ray of the limb': img('X-ray of the affected limb'),
  'xray|Hand X-ray': img('Hand X-ray'),
  'xray_p|Hand X-ray': img('Hand X-ray'),
  'xray|Foot X-ray': img('Foot X-ray'),
  'urine_alb|Urine albumin': lab('Urine albumin:creatinine ratio', 'kidney_function'),
  'duplex|Venous duplex': img('Venous duplex ultrasound of the leg'),
  'renal_us|Renal ultrasound (VACTERL)': img('Renal ultrasound'),
  'spine|Spine X-ray (VACTERL)': img('Spine X-ray'),
  'mri|MRI brain and spine (neurocutaneous melanosis screening)': img('MRI brain and spine'),
  'echo|Echocardiogram (Holt–Oram, VACTERL)': img('Echocardiogram'),
  'fbc|Full blood count (TAR: platelets)': FBC,
  'ldh|LDH': LDH,
  'bed_swab|Bed swab / bacterial load': lab('Quantitative wound swab (M/C/S)', 'microbiology'),
  'imaging|CT / MRI of skull and brain': img('CT skull (bone windows) ± MRI brain'),
  'staging|Staging imaging': img('Staging CT chest, abdomen and pelvis'),
  'imaging|MRI': img('MRI of the soft-tissue mass'),
  'imaging|Imaging': img('X-ray of the affected hand / foot'),
  'imaging_va|Imaging': img('Doppler ultrasound of the vascular anomaly'),
  'imaging_c|Imaging': img('Ultrasound of the lesion'),
  // Condition reviews (src/clinical/conditions).
  'doppler|Arterial Doppler / ABPI': img('Arterial Doppler ultrasound of the lower limbs with ABPI and toe pressures'),
  'culture|Deep tissue / bone culture': lab('Deep tissue / bone culture (M/C/S)', 'microbiology'),
  'blood_cx|Blood cultures': lab('Blood cultures', 'microbiology'),
  'osteo_img|Imaging for osteomyelitis': img('Plain X-ray ± MRI of the bone under the pressure injury (osteomyelitis)'),
  'bone_bx|Bone biopsy': lab('Bone biopsy — histology and culture', 'microbiology'),
  'us|Ultrasound of the tendon': img('Ultrasound of the injured tendon'),
  'us|Ultrasound of the hand': img('Ultrasound of the hand (collection / flexor sheath)'),
  'culture|Pus / tissue culture': lab('Pus / tissue culture (M/C/S)', 'microbiology'),
  // Donor site review: one request, three specimens, the checklist printed with it.
  'biopsy|Donor site biopsy (3 specimens)': { ...lab('Donor site biopsy — 3 specimens (H&E / PAS, immunofluorescence, culture)', 'histopathology'), checklist: SPECIMEN_CHECKLIST },
};

/**
 * Number fields that are history, plan or counts rather than a measurement or
 * result: "Not available" makes no sense for them.
 */
const NOT_A_MEASUREMENT = new Set([
  'admissions', 'age_mo', 'age_wk', 'age_y', 'baseline_area', 'crises', 'days', 'distance', 'duration_mo', 'duration_wk',
  'fu_weeks', 'hours', 'injections', 'margin', 'n_ulcers', 'next_weeks', 'npwt_pressure', 'pack_years', 'pod', 'prev_area', 'prev_ulcers',
  'resection_est', 'standing', 'usual_fluid', 'weeks', 'weeks_since_first', 'lrinec', 'day', 'open_wk', 'n_breakdowns',
]);

const answered = (v: any) => v !== undefined && v !== null && v !== '' && !(Array.isArray(v) && v.length === 0);
const notDone = (v: any) => typeof v === 'string' && /^not done/i.test(v);

export const statusKey = (sectionId: string, questionId: string) => `${sectionId}.${questionId}`;

/** The test a field can request, or null. Capillary (bedside) glucose is not a lab test. */
export function requestableFor(q: Question): RequestableTest | null {
  if (q.type === 'number') return /capillary/i.test(q.label) ? null : NUMBER_TESTS[q.id] || null;
  if (q.type === 'select') return SELECT_TESTS[`${q.id}|${q.label}`] || null;
  return null;
}

/** Whether a field gets the "Not available" chip. */
export const canMarkNotAvailable = (q: Question) => q.type === 'number' && !NOT_A_MEASUREMENT.has(q.id);

/** Whether the Request chip is offered for this value (blank, or a select still "Not done"). */
export const requestOpen = (q: Question, v: any) => !answered(v) || (q.type === 'select' && notDone(v));

/**
 * A real value replaces the status: a result has arrived. A select set back to
 * "Not done" keeps its request.
 */
export const valueClearsStatus = (v: any) => answered(v) && !notDone(v);

/** Effective status of one field: a status on a field that now holds a result no longer applies. */
export function fieldStatus(q: Question, sectionId: string, v: any, status: TemplateData['fieldStatus']): FieldStatus | undefined {
  const s = status?.[statusKey(sectionId, q.id)];
  if (!s) return undefined;
  if (s === 'requested') return requestableFor(q) && requestOpen(q, v) ? 'requested' : undefined;
  return !answered(v) && canMarkNotAvailable(q) ? 'na' : undefined;
}

export interface RequestItem extends RequestableTest {
  /** The fields that asked for it (labels), and their status keys. */
  fields: string[];
  keys: string[];
  priority: 'routine' | 'urgent';
  /** The lab order made for it, once created ("queued" while offline). */
  orderId?: string | number;
}

/** Every requested test in the review, one per test, in template order. */
export function collectRequests(t: ClinicalTemplate, data: TemplateData): RequestItem[] {
  const out = new Map<string, RequestItem>();
  for (const s of t.sections) {
    const sa = data.answers[s.id] || {};
    for (const q of s.questions) {
      if (!isVisible(q, sa) || fieldStatus(q, s.id, sa[q.id], data.fieldStatus) !== 'requested') continue;
      const test = requestableFor(q)!;
      const have = out.get(test.test);
      const key = statusKey(s.id, q.id);
      if (have) { if (!have.fields.includes(q.label)) have.fields.push(q.label); have.keys.push(key); continue; }
      out.set(test.test, {
        ...test, fields: [q.label], keys: [key],
        priority: data.requestPriority?.[test.test] === 'urgent' ? 'urgent' : 'routine',
        orderId: data.requestOrders?.[test.test],
      });
    }
  }
  return [...out.values()];
}

/** Labels marked "Not available" and "Requested", for the note and the PDF. */
export function statusSummary(t: ClinicalTemplate, data: TemplateData): { notAvailable: string[]; requested: string[] } {
  const notAvailable: string[] = [];
  const requested: string[] = [];
  for (const s of t.sections) {
    const sa = data.answers[s.id] || {};
    for (const q of s.questions) {
      if (!isVisible(q, sa)) continue;
      const st = fieldStatus(q, s.id, sa[q.id], data.fieldStatus);
      if (st === 'na') notAvailable.push(q.label);
      else if (st === 'requested') requested.push(q.label);
    }
  }
  return { notAvailable, requested };
}

/** Is this required field documented — a value, or a "Not available" / "Requested" status? */
export function documented(q: Question, sectionId: string, sa: Record<string, any>, status: TemplateData['fieldStatus']): boolean {
  return answered(sa[q.id]) || !!fieldStatus(q, sectionId, sa[q.id], status);
}
