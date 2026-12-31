/**
 * Pre-op readiness card: one ready / not-ready answer per booked operation
 * from the patient's latest results and safety records. Ported from
 * CAREBRIDGE #304/#306 (surgery/journey/preopChecks.ts).
 *
 * It FLAGS and never blocks: nothing here is read by the booking, the theatre
 * slate or the WHO checklist. Pure: preopChecksData.ts loads the records.
 *
 * Reuses, rather than repeats:
 *   - the lab review's reader (labs/labReview via preop/labPoints): the same
 *     names, units and impossible-value rejections as the Review & plan sheet;
 *   - the app's eGFR (CKD-EPI 2021 adults, bedside Schwartz children) when the
 *     lab gave none;
 *   - the booking (case category, emergency flag, blood requested, consent),
 *     the booking checklist (surgery planning) and the anaesthetic
 *     pre-operative assessment (ASA, fitness, fasting);
 *   - the current prescriptions, and lab requests still waiting.
 *
 * Result age (CAREBRIDGE owner rule): within 7 days for major, intermediate or
 * emergency surgery, or for any patient not recorded as well; within 30 days
 * for a minor elective operation in a well patient (ASA 1–2). HbA1c: 90 days.
 * A missing or too-old result is "not done", never read as normal. Children:
 * no doses are given anywhere on the card.
 *
 * Thresholds, stop times and wording: as confirmed for CAREBRIDGE on 30 Dec
 * 2026, awaiting UNTH consultant confirmation (PREOP_CHECKS_UNTH_CONFIRMED).
 */
import { ckdEpi2021 } from '../../services/clinicianAssistant/engine/modules/renal';
import { schwartz } from '../critical/calculations';
import { labPoints, pointsOf, recordTime, rowsOf, type LabPoint, type LabRecord } from './labPoints';

/** The label every card and test shows until a UNTH consultant confirms the rules. */
export const CAREBRIDGE_RULES_LABEL = 'Rules as confirmed for CAREBRIDGE 30 Dec 2026 — awaiting UNTH consultant confirmation';

/** False until a UNTH consultant confirms the CAREBRIDGE rules for use here. */
export const PREOP_CHECKS_UNTH_CONFIRMED = false;

export const PREOP_CHECK_RULES = {
  /** Results must be this recent for major, intermediate or emergency surgery (days). */
  recentDaysMajor: 7,
  /** …or this recent for a minor elective operation in a well patient (ASA 1–2). */
  recentDaysMinorWell: 30,
  /** HbA1c covers about three months. */
  hba1cDays: 90,
  /** Hb below this (g/dL) with surgery: the transfusion level (CAREBRIDGE labReview hbTransfuseBelowAtRisk). */
  hbTransfuseSurgery: 8,
  /** …or below this when actively bleeding (hbTransfuseBelowActiveBleeding). */
  hbTransfuseBleeding: 9,
  /** INR above this: not ready. */
  inrMax: 1.5,
  /** Potassium outside this range: not ready. */
  kLow: 3.0,
  kHigh: 5.5,
  /** HbA1c above this (%): optimise before ELECTIVE surgery (the clerking threshold). */
  hba1cMax: 8.5,
  /** Glucose (mmol/L): below = not ready; above = to check. */
  glucoseLow: 4.0,
  glucoseHigh: 11.0,
  /** eGFR (mL/min/1.73m²): below = to check (medicines, contrast, fluids); below the second = not ready. */
  egfrCheckBelow: 30,
  egfrStopBelow: 15,
  /** Blood bookings count from this many days before the operation. */
  bloodBookingDays: 14,
  /** A fitness assessment not tied to the operation counts if this recent (days). */
  fitnessDays: 30,
  /** Lab requests still waiting count if made within this many days. */
  pendingRequestDays: 30,
} as const;

export type PreopCheckId =
  | 'hb' | 'k' | 'egfr' | 'inr' | 'glucose' | 'hba1c'
  | 'fitness' | 'consent' | 'fasting' | 'blood' | 'medicines' | 'repeats';

/** ok = fine; check = amber, to look at; stop = red, not ready; not_done = missing; na = not needed for this case. */
export type PreopCheckStatus = 'ok' | 'check' | 'stop' | 'not_done' | 'na';

export interface PreopCheck {
  id: PreopCheckId;
  label: string;
  status: PreopCheckStatus;
  detail: string;
}

export interface PreopChecks {
  bookingId: string;
  /** Ready = nothing red and nothing missing (amber items are shown, not counted). */
  ready: boolean;
  /** Red when anything is red or missing, amber when only amber items remain, green otherwise. */
  tone: 'red' | 'amber' | 'green';
  checks: PreopCheck[];
  /** Labels of the red and missing items. */
  toSort: string[];
  /** Days a result may be old for this case, and why. */
  window: { days: number; why: string };
  /** True until the rules are confirmed for UNTH. */
  draft: boolean;
}

/** A booked operation (surgeries row as the booking register maps it). */
export interface PreopBooking {
  id: string | number;
  patient_id?: string | number;
  scheduled_date?: string | Date | null;
  date?: string | Date | null;
  case_category?: string | null;
  is_emergency?: boolean | null;
  urgency?: string | null;
  needs_blood_transfusion?: boolean | null;
  blood_units_requested?: number | null;
  consent_obtained?: boolean | null;
  is_diabetic?: boolean | null;
  status?: string | null;
  procedure_name?: string | null;
  pre_op_notes?: string | null;
}

export interface PreopPatient {
  date_of_birth?: string | null;
  gender?: string | null;
  medical_history?: string | null;
  primary_diagnosis?: string | null;
  secondary_diagnoses?: string[] | string | null;
  comorbidities?: string[] | null;
}

export interface PreopMedication {
  medication_name?: string;
  drug_name?: string;
  name?: string;
  route?: string;
  instructions?: string;
  status?: string;
}

/** The anaesthetic / pre-operative assessment (preoperative_assessments). */
export interface PreopAssessment {
  surgery_booking_id?: string | number | null;
  asa_class?: string | number | null;
  fitness_for_surgery?: string | null;
  fasting_status?: string | null;
  preop_instructions?: string | null;
  consent_document?: string | null;
  blood_available?: boolean | null;
  assessed_by?: string | null;
  assessed_at?: string | Date | null;
}

/** The booking checklist (surgery_planning). */
export interface PreopPlanning {
  checklist?: Partial<Record<'consent_obtained' | 'preop_instructions_given' | 'blood_available' | 'anaesthesia_review_done', boolean>>;
  consent_document?: string | null;
  needs_blood_transfusion?: boolean | null;
  blood_units_requested?: number | null;
  current_medications?: Array<{ drug_name?: string; name?: string; route?: string }>;
  notes?: string | null;
}

export interface PreopChecksInput {
  booking: PreopBooking;
  patient?: PreopPatient | null;
  /** The patient's lab requests and results (lab_orders rows, investigation uploads). */
  labRecords: LabRecord[];
  /** Current prescriptions (status active; others are read as stopped). */
  medications?: PreopMedication[];
  assessments?: PreopAssessment[];
  planning?: PreopPlanning | null;
  /** Repeat tests requested from the results review and still waiting (labs/repeatRequests.pendingRepeats). */
  pendingRepeats?: Array<{ orderId?: string; test: string; dueAt: number; overdue: boolean }>;
  /** Latest height (cm), for a child's eGFR. */
  heightCm?: number | null;
  /** Recorded active bleeding (raises the Hb threshold to 9). */
  activeBleeding?: boolean | null;
  now?: Date;
}

const D = 86_400_000;
const R = PREOP_CHECK_RULES;
const ms = (v: unknown) => { if (v == null || v === '') return NaN; const t = v instanceof Date ? v.getTime() : new Date(String(v)).getTime(); return Number.isFinite(t) ? t : NaN; };
const dateText = (t: number) => new Date(t).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
const rnd = (n: number, dp = 1) => { const f = 10 ** dp; return Math.round(n * f) / f; };
const ageYearsOf = (dob: unknown, now: number): number | null => {
  const t = ms(dob);
  if (!Number.isFinite(t) || t > now) return null;
  return (now - t) / (365.25 * D);
};
const sexOf = (g: unknown): 'male' | 'female' | null => {
  const s = String(g ?? '').trim().toLowerCase();
  if (s === 'f' || s.startsWith('female') || s === 'woman') return 'female';
  if (s === 'm' || s.startsWith('male') || s === 'man') return 'male';
  return null;
};

/** ASA class as a number (1–6), or null. */
export function asaNumber(v: unknown): number | null {
  const m = /([1-6])/.exec(String(v ?? '').replace(/^\s*asa\s*/i, ''));
  if (!m) {
    const roman: Record<string, number> = { i: 1, ii: 2, iii: 3, iv: 4, v: 5, vi: 6 };
    const r = /\b(vi|iv|v|iii|ii|i)\b/i.exec(String(v ?? '').replace(/^\s*asa\s*/i, ''));
    return r ? roman[r[1].toLowerCase()] : null;
  }
  return Number(m[1]);
}

const isEmergency = (b: PreopBooking) => b.is_emergency === true || /emergenc/i.test(String(b.urgency ?? ''));
const categoryOf = (b: PreopBooking) => String(b.case_category ?? '').trim().toLowerCase();

/** The result-age window for this case, and the reason in words. */
export function resultWindow(booking: PreopBooking, asa: number | null): { days: number; why: string } {
  const cat = categoryOf(booking);
  if (isEmergency(booking)) return { days: R.recentDaysMajor, why: 'emergency operation' };
  if (cat !== 'minor') return { days: R.recentDaysMajor, why: `${(cat || 'major').replace('_', ' ')} operation` };
  if (typeof asa !== 'number') return { days: R.recentDaysMajor, why: 'minor operation, ASA not recorded (treated as not well)' };
  if (asa <= 2) return { days: R.recentDaysMinorWell, why: `minor elective operation, ASA ${asa}` };
  return { days: R.recentDaysMajor, why: `minor operation, ASA ${asa}` };
}

const DIABETES_RE = /diabet|\bdm\b|t1dm|t2dm|iddm|niddm/i;
const LIVER_RE = /cirrho|liver disease|hepatic|hepatitis/i;

// ── Blood thinners and metformin ────────────────────────────────────────────

type DrugClass = 'vka' | 'clopidogrel' | 'prasugrel' | 'ticagrelor' | 'dabigatran' | 'doac' | 'lmwh' | 'heparin' | 'aspirin' | 'metformin';
const DRUG_CLASSES: Array<[DrugClass, RegExp, string]> = [
  ['vka', /\b(warfarin|acenocoumarol|coumadin|marevan)\b/i, 'Warfarin'],
  ['clopidogrel', /\b(clopidogrel|plavix)\b/i, 'Clopidogrel'],
  ['prasugrel', /\bprasugrel\b/i, 'Prasugrel'],
  ['ticagrelor', /\b(ticagrelor|brilinta)\b/i, 'Ticagrelor'],
  ['dabigatran', /\b(dabigatran|pradaxa)\b/i, 'Dabigatran'],
  ['doac', /\b(apixaban|rivaroxaban|edoxaban|eliquis|xarelto|lixiana)\b/i, 'DOAC'],
  ['lmwh', /\b(enoxaparin|clexane|dalteparin|fragmin|tinzaparin|lmwh|low molecular weight heparin)\b/i, 'Low molecular weight heparin'],
  ['heparin', /\b(unfractionated heparin|heparin)\b/i, 'Heparin'],
  ['aspirin', /\b(aspirin|acetylsalicylic|cardiprin|ecotrin)\b/i, 'Aspirin'],
  ['metformin', /\b(metformin|glucophage)\b/i, 'Metformin'],
];
export function drugClassOf(name: string): { cls: DrugClass; label: string } | null {
  for (const [cls, re, label] of DRUG_CLASSES) if (re.test(name)) return { cls, label };
  return null;
}
const ANTICOAG: DrugClass[] = ['vka', 'doac', 'dabigatran', 'lmwh', 'heparin'];
const DIABETES_DRUG = /\b(metformin|glucophage|insulin|actrapid|mixtard|lantus|glargine|novomix|humulin|glibenclamide|daonil|gliclazide|glimepiride|glipizide)\b/i;

/** CAREBRIDGE STOP_GUIDE, verbatim (owner-confirmed 30 Dec 2026). */
const STOP_GUIDE: Array<{ test: (cls: DrugClass, route: string) => boolean; days: (egfr: number | null) => number; how: string }> = [
  { test: c => c === 'vka', days: () => 5, how: 'stop 5 days before; INR the day before; bridging as the surgeon decides' },
  { test: c => c === 'clopidogrel' || c === 'prasugrel', days: () => 7, how: 'stop 7 days before unless the cardiologist or surgeon says to continue' },
  { test: c => c === 'ticagrelor', days: () => 5, how: 'stop 5 days before unless the cardiologist or surgeon says to continue' },
  { test: c => c === 'dabigatran', days: e => (e != null && e < 50 ? 4 : 2), how: 'stop 2 days before (4 days if eGFR below 50)' },
  { test: c => c === 'doac', days: e => (e != null && e < 50 ? 3 : 2), how: 'stop 2 days before (3 days if eGFR below 50)' },
  { test: c => c === 'lmwh', days: () => 1, how: 'last dose the day before (24 hours for a treatment dose, 12 hours for a preventive dose)' },
  { test: c => c === 'heparin', days: () => 0, how: 'an infusion stops 4–6 hours before' },
  { test: c => c === 'aspirin', days: () => -1, how: 'usually continued: decide with the surgeon' },
  { test: c => c === 'metformin', days: () => 0, how: 'omit on the day of the operation' },
];

const HELD_RE = /\b(withheld|withhold|held|on hold|suspended)\b/i;
const ACTIVE_STATUS = (s?: string) => !s || /^(active|ongoing|current|running)$/i.test(s.trim());
const medName = (m: PreopMedication | { drug_name?: string; name?: string }) =>
  String((m as PreopMedication).medication_name || m.drug_name || m.name || '').trim();

// ── Results ─────────────────────────────────────────────────────────────────

function latest(points: LabPoint[], since: number, exclude?: (p: LabPoint) => boolean): LabPoint | undefined {
  const inWindow = points.filter(p => p.t >= since && !(exclude && exclude(p)));
  return inWindow[inWindow.length - 1];
}
function lastEver(points: LabPoint[]): LabPoint | undefined { return points[points.length - 1]; }

/** "Not done" text: none on record, or the last one is too old. */
function notDone(label: string, points: LabPoint[], days: number, now: number): string {
  const last = lastEver(points);
  if (!last) return `No ${label} on record: request it before theatre.`;
  const age = Math.floor((now - last.t) / D);
  return `Last ${label} ${rnd(last.value, 1)} on ${dateText(last.t)} (${age} days ago), older than ${days} days: repeat it before theatre.`;
}

const GAS_RE = /\b(abg|vbg|blood gas|arterial gas|venous gas)\b/i;
const CROSSMATCH_RE = /cross\s*-?\s*match|group\s*(and|&)\s*(save|cross|screen)|blood\s*group(ing)?|\bg\s*&\s*s\b|\bgxm\b/i;
const PENDING_STATUS = /^(pending|ordered|requested|collected|processing|in_progress|in progress|sent)$/i;

export function preopChecks(input: PreopChecksInput): PreopChecks {
  const { booking } = input;
  const now = (input.now ?? new Date()).getTime();
  const assessments = [...(input.assessments ?? [])].sort((a, b) => (ms(b.assessed_at) || 0) - (ms(a.assessed_at) || 0));
  const forThis = assessments.filter(a => a.surgery_booking_id != null && String(a.surgery_booking_id) === String(booking.id));
  const recentAssessment = (forThis[0] ?? assessments.find(a => !a.surgery_booking_id && now - ms(a.assessed_at) <= R.fitnessDays * D)) ?? null;
  const asa = asaNumber(recentAssessment?.asa_class ?? assessments[0]?.asa_class);
  const window = resultWindow(booking, asa);
  const since = now - window.days * D;
  const sex = sexOf(input.patient?.gender);
  const age = ageYearsOf(input.patient?.date_of_birth, now);
  const child = age == null || age < 18;
  const secondary = input.patient?.secondary_diagnoses;
  const conditions = [
    input.patient?.medical_history, input.patient?.primary_diagnosis,
    ...(Array.isArray(secondary) ? secondary : [secondary]), ...(input.patient?.comorbidities ?? []),
  ].filter(Boolean).join(' ');
  const records = input.labRecords ?? [];
  const points = labPoints(records, { age: age == null ? null : Math.floor(age), sex });
  const gasRecord = new Set(records.filter(r => GAS_RE.test(`${r.test_name ?? ''} ${r.test_type ?? ''}`)).map(r => String(r.id ?? '')));
  const by = (key: string) => pointsOf(points, key);
  const checks: PreopCheck[] = [];
  const add = (c: PreopCheck) => checks.push(c);
  const at = (p: LabPoint) => dateText(p.t);
  const cat = categoryOf(booking);
  const major = cat === 'major' || cat === 'super_major';
  const emergency = isEmergency(booking);

  // ── Medicines (read once: INR and glucose need them) ───────────────────────
  const meds = (input.medications ?? []).filter(m => medName(m));
  const activeMeds = meds.filter(m => ACTIVE_STATUS(m.status));
  const homeMeds = (input.planning?.current_medications ?? []).filter(m => medName(m) && !activeMeds.some(a => medName(a).toLowerCase() === medName(m).toLowerCase()));
  const allNames = [...activeMeds.map(medName), ...homeMeds.map(medName)];
  const onAnticoagulant = allNames.some(n => { const c = drugClassOf(n); return !!c && ANTICOAG.includes(c.cls); });
  const onDiabetesDrug = allNames.some(n => DIABETES_DRUG.test(n));

  // ── Hb ─────────────────────────────────────────────────────────────────────
  {
    const s = by('hb');
    const p = latest(s, since);
    if (!p) add({ id: 'hb', label: 'Haemoglobin', status: 'not_done', detail: notDone('Hb', s, window.days, now) });
    else {
      const threshold = input.activeBleeding === true ? R.hbTransfuseBleeding : R.hbTransfuseSurgery;
      const low = p.low;
      if (p.value < threshold) {
        add({ id: 'hb', label: 'Haemoglobin', status: 'stop', detail: `Hb ${rnd(p.value)} g/dL on ${at(p)}: below ${threshold} g/dL, the transfusion level with surgery. Correct it and book blood before theatre${child ? '; any transfusion by weight with the paediatric team (BNF for Children)' : ''}.` });
      } else if (low != null && p.value < low) {
        add({ id: 'hb', label: 'Haemoglobin', status: 'check', detail: `Hb ${rnd(p.value)} g/dL on ${at(p)}: low (below ${low}) but above the transfusion level. Look for the cause; book blood for a major operation.` });
      } else {
        add({ id: 'hb', label: 'Haemoglobin', status: 'ok', detail: `Hb ${rnd(p.value)} g/dL on ${at(p)}.` });
      }
    }
  }

  // ── Potassium (the lab's first; a blood gas only when there is no other) ────
  {
    const s = by('k');
    const lab = latest(s, since, p => gasRecord.has(p.recordId));
    const anyK = latest(s, since);
    const p = lab ?? anyK;
    const note = !lab && anyK ? ' (blood gas)' : '';
    if (!p) add({ id: 'k', label: 'Potassium', status: 'not_done', detail: notDone('potassium', s, window.days, now) });
    else if (p.value < R.kLow || p.value > R.kHigh) {
      add({ id: 'k', label: 'Potassium', status: 'stop', detail: `K ${rnd(p.value)} mmol/L${note} on ${at(p)}: outside ${R.kLow}–${R.kHigh}. Correct it (see the results review) and repeat before theatre.` });
    } else add({ id: 'k', label: 'Potassium', status: 'ok', detail: `K ${rnd(p.value)} mmol/L${note} on ${at(p)}.` });
  }

  // ── Kidney: the lab's eGFR when newest, else calculated from creatinine ─────
  let egfrValue: number | null = null;
  {
    const eLab = latest(by('egfr'), since);
    const cr = latest(by('creatinine'), since);
    const useLab = !!eLab && (!cr || eLab.t >= cr.t);
    if (useLab) egfrValue = eLab!.value;
    else if (cr) {
      const missing: string[] = [];
      let e: number | null = null;
      if (age == null) missing.push('age');
      else if (age >= 18) {
        if (!sex) missing.push('sex');
        else e = ckdEpi2021(cr.value, age, sex);
      } else if (!(input.heightCm && input.heightCm > 0)) missing.push('height');
      else e = schwartz(input.heightCm, cr.value);
      if (e != null && Number.isFinite(e)) egfrValue = Math.round(e);
      else {
        add({ id: 'egfr', label: 'Kidney function (eGFR)', status: 'check', detail: `Creatinine ${rnd(cr.value, 0)} µmol/L on ${at(cr)}; eGFR not worked out (${missing.join(', ') || 'details'} not recorded). Read the creatinine against the normal range.` });
      }
    }
    const t = useLab ? eLab!.t : cr?.t;
    if (egfrValue != null && t != null) {
      const src = useLab ? 'reported' : 'calculated from creatinine';
      if (egfrValue < R.egfrStopBelow) add({ id: 'egfr', label: 'Kidney function (eGFR)', status: 'stop', detail: `eGFR ${egfrValue} (${src}) on ${dateText(t)}: kidney failure range. Discuss with the renal team and anaesthetist before theatre.` });
      else if (egfrValue < R.egfrCheckBelow) add({ id: 'egfr', label: 'Kidney function (eGFR)', status: 'check', detail: `eGFR ${egfrValue} (${src}) on ${dateText(t)}: review kidney-cleared medicines, contrast and fluids.` });
      else add({ id: 'egfr', label: 'Kidney function (eGFR)', status: 'ok', detail: `eGFR ${egfrValue} (${src}) on ${dateText(t)}.` });
    } else if (!checks.some(c => c.id === 'egfr')) {
      add({ id: 'egfr', label: 'Kidney function (eGFR)', status: 'not_done', detail: notDone('creatinine', by('creatinine'), window.days, now) });
    }
  }

  // ── INR: needed for major or emergency surgery, an anticoagulant or liver disease ──
  {
    const s = by('inr');
    const p = latest(s, since);
    const needed = major || emergency || onAnticoagulant || LIVER_RE.test(conditions);
    if (!p) {
      add(needed
        ? { id: 'inr', label: 'INR (clotting)', status: 'not_done', detail: notDone('INR', s, window.days, now) }
        : { id: 'inr', label: 'INR (clotting)', status: 'na', detail: 'Not needed: minor or intermediate elective operation, no anticoagulant, no liver disease recorded.' });
    } else if (p.value > R.inrMax) {
      add({ id: 'inr', label: 'INR (clotting)', status: 'stop', detail: `INR ${rnd(p.value)} on ${at(p)}: above ${R.inrMax}. Find the cause and correct it (see the clotting review); repeat before theatre.` });
    } else add({ id: 'inr', label: 'INR (clotting)', status: 'ok', detail: `INR ${rnd(p.value)} on ${at(p)}.` });
  }

  // ── Glucose and HbA1c (diabetes recorded, on a diabetes medicine, or a value on record) ──
  const diabetic = DIABETES_RE.test(conditions) || onDiabetesDrug || booking.is_diabetic === true;
  {
    const s = by('glucose');
    const p = latest(s, since);
    if (!p) {
      add(diabetic
        ? { id: 'glucose', label: 'Blood glucose', status: 'not_done', detail: notDone('glucose', s, window.days, now) }
        : { id: 'glucose', label: 'Blood glucose', status: 'na', detail: 'Not needed: no diabetes or diabetes medicine recorded.' });
    } else if (p.value < R.glucoseLow) {
      add({ id: 'glucose', label: 'Blood glucose', status: 'stop', detail: `Glucose ${rnd(p.value)} mmol/L on ${at(p)}: low. Treat it and find the cause before theatre.` });
    } else if (p.value > R.glucoseHigh) {
      add({ id: 'glucose', label: 'Blood glucose', status: 'check', detail: `Glucose ${rnd(p.value)} mmol/L on ${at(p)}: high. Plan glucose control for the operation day (target 6–10).` });
    } else add({ id: 'glucose', label: 'Blood glucose', status: 'ok', detail: `Glucose ${rnd(p.value)} mmol/L on ${at(p)}.` });
  }
  {
    const s = by('hba1c');
    const p = latest(s, now - R.hba1cDays * D);
    const elective = !emergency;
    if (!diabetic && !p) add({ id: 'hba1c', label: 'HbA1c', status: 'na', detail: 'Not needed: no diabetes recorded.' });
    else if (!elective && !p) add({ id: 'hba1c', label: 'HbA1c', status: 'na', detail: 'Not needed before an emergency operation.' });
    else if (!p) add({ id: 'hba1c', label: 'HbA1c', status: 'not_done', detail: notDone('HbA1c', s, R.hba1cDays, now) });
    else if (p.value > R.hba1cMax && elective) {
      add({ id: 'hba1c', label: 'HbA1c', status: 'stop', detail: `HbA1c ${rnd(p.value)}% on ${at(p)}: above ${R.hba1cMax}%. Optimise diabetes control before this elective operation.` });
    } else if (p.value > R.hba1cMax) {
      add({ id: 'hba1c', label: 'HbA1c', status: 'check', detail: `HbA1c ${rnd(p.value)}% on ${at(p)}: above ${R.hba1cMax}%; tight glucose control around the operation.` });
    } else add({ id: 'hba1c', label: 'HbA1c', status: 'ok', detail: `HbA1c ${rnd(p.value)}% on ${at(p)}.` });
  }

  // ── Fitness and anaesthetic review ─────────────────────────────────────────
  {
    const label = 'Fitness / anaesthetic review';
    const a = recentAssessment;
    const ticked = input.planning?.checklist?.anaesthesia_review_done === true;
    const verdict = String(a?.fitness_for_surgery ?? '').trim();
    const whoBy = a?.assessed_by ? ` by ${a.assessed_by}` : '';
    const when = a && Number.isFinite(ms(a.assessed_at)) ? ` on ${dateText(ms(a.assessed_at))}` : '';
    if (a && /unfit|not\s+fit|optimi[sz]|postpone|defer|cancel|^no$|^false$/i.test(verdict)) {
      add({ id: 'fitness', label, status: 'stop', detail: `Fitness: ${verdict}${when}${whoBy}.` });
    } else if (a && /precaution|caution|high\s*risk|conditional|with\s+care/i.test(verdict)) {
      add({ id: 'fitness', label, status: 'check', detail: `Fitness: ${verdict}${when}${whoBy}.` });
    } else if (a && /fit|clear|proceed|^yes$|^true$/i.test(verdict)) {
      add({ id: 'fitness', label, status: 'ok', detail: `Fitness: ${verdict}${when}${whoBy}.` });
    } else if (a) {
      add({ id: 'fitness', label, status: 'check', detail: `Pre-operative assessment${when}${whoBy}, but no fitness decision recorded.` });
    } else if (ticked) {
      add({ id: 'fitness', label, status: 'check', detail: 'Anaesthetic review ticked in the booking checklist, but no pre-operative assessment on record for this operation.' });
    } else {
      add({ id: 'fitness', label, status: 'not_done', detail: 'No surgical fitness or anaesthetic assessment for this operation.' });
    }
  }

  // ── Consent ───────────────────────────────────────────────────────────────
  {
    const doc = !!input.planning?.consent_document;
    const ticked = input.planning?.checklist?.consent_obtained === true || booking.consent_obtained === true || !!recentAssessment?.consent_document;
    if (doc) add({ id: 'consent', label: 'Signed consent', status: 'ok', detail: 'Signed consent uploaded with the booking.' });
    else if (ticked) add({ id: 'consent', label: 'Signed consent', status: 'ok', detail: 'Consent recorded as obtained.' });
    else add({ id: 'consent', label: 'Signed consent', status: 'not_done', detail: 'Not signed: no consent recorded for this operation.' });
  }

  // ── Fasting instructions given ─────────────────────────────────────────────
  {
    const given = input.planning?.checklist?.preop_instructions_given === true;
    const written = !!String(recentAssessment?.fasting_status ?? '').trim() || !!String(recentAssessment?.preop_instructions ?? '').trim();
    if (given) add({ id: 'fasting', label: 'Fasting instructions', status: 'ok', detail: 'Pre-operative (fasting) instructions recorded as given in the booking checklist.' });
    else if (written) add({ id: 'fasting', label: 'Fasting instructions', status: 'check', detail: 'Written, but not recorded as given to the patient: give them and tick "Pre-op instructions given" in the booking checklist.' });
    else add({ id: 'fasting', label: 'Fasting instructions', status: 'not_done', detail: 'No fasting instructions recorded: write them in the pre-operative assessment and give them to the patient.' });
  }

  // ── Blood booked (major surgery, or Hb below the transfusion level) ─────────
  {
    const hbStop = checks.find(c => c.id === 'hb')?.status === 'stop';
    const needed = major || hbStop;
    const opAt = ms(booking.scheduled_date ?? booking.date);
    const from = (Number.isFinite(opAt) ? opAt : now) - R.bloodBookingDays * D;
    const xm = records.filter(r => CROSSMATCH_RE.test(`${r.test_name ?? ''} ${r.test_type ?? ''}`) && (ms(r.ordered_at ?? r.created_at) >= from || recordTime(r) >= from));
    const xmDone = xm.find(r => rowsOf(r.results).length > 0 || /^(completed|resulted)$/i.test(String(r.status ?? '')));
    const available = input.planning?.checklist?.blood_available === true || recentAssessment?.blood_available === true;
    const requested = booking.needs_blood_transfusion === true || (Number(booking.blood_units_requested) || 0) > 0
      || input.planning?.needs_blood_transfusion === true || xm.length > 0;
    const units = Number(booking.blood_units_requested ?? input.planning?.blood_units_requested) || 0;
    if (available) add({ id: 'blood', label: 'Blood booked', status: 'ok', detail: `Blood recorded as available${units ? ` (${units} unit${units === 1 ? '' : 's'} requested)` : ''}.` });
    else if (xmDone) add({ id: 'blood', label: 'Blood booked', status: 'ok', detail: `Grouped and cross-matched${Number.isFinite(recordTime(xmDone)) ? ` on ${dateText(recordTime(xmDone))}` : ''}.` });
    else if (requested) add({ id: 'blood', label: 'Blood booked', status: 'check', detail: `Requested${units ? ` (${units} unit${units === 1 ? '' : 's'})` : ''}, not yet cross-matched: chase the blood bank.` });
    else if (!needed) add({ id: 'blood', label: 'Blood booked', status: 'na', detail: 'Not needed: not a major operation and Hb above the transfusion level.' });
    else add({ id: 'blood', label: 'Blood booked', status: 'not_done', detail: `No blood request for this ${hbStop ? 'patient (Hb below the transfusion level)' : 'major operation'}: group and cross-match.` });
  }

  // ── Anticoagulants, antiplatelets and metformin: stopped in time? ───────────
  {
    const opAt = ms(booking.scheduled_date ?? booking.date);
    const notes: string[] = [];
    let worst: PreopCheckStatus = 'ok';
    const seen = new Set<string>();
    for (const m of [...meds, ...homeMeds]) {
      const name = medName(m);
      const c = drugClassOf(name);
      if (!c) continue;
      const g = STOP_GUIDE.find(x => x.test(c.cls, String(m.route ?? '')));
      if (!g) continue;
      const k = name.toLowerCase();
      if (seen.has(k)) continue;
      seen.add(k);
      const status = (m as PreopMedication).status;
      if (!ACTIVE_STATUS(status) || HELD_RE.test(String((m as PreopMedication).instructions ?? ''))) { notes.push(`${name}: withheld.`); continue; }
      const days = g.days(egfrValue);
      if (days < 0) { notes.push(`${name}: ${g.how}.`); if (worst === 'ok') worst = 'check'; continue; }
      const stopBy = Number.isFinite(opAt) ? opAt - days * D : NaN;
      const due = Number.isFinite(stopBy) && now >= stopBy - D;
      notes.push(`${name}: still active; ${g.how}${Number.isFinite(stopBy) && days > 0 ? ` (by ${dateText(stopBy)})` : ''}.`);
      if (due) worst = 'check';
    }
    if (!notes.length) add({ id: 'medicines', label: 'Blood thinners and metformin', status: 'ok', detail: 'None on the current medicines.' });
    else add({ id: 'medicines', label: 'Blood thinners and metformin', status: worst, detail: notes.join(' ') });
  }

  // ── Repeat tests and other lab requests still waiting ─────────────────────
  {
    const repeats = input.pendingRepeats ?? [];
    const repeatIds = new Set(repeats.map(r => String(r.orderId ?? '')));
    const waiting = records.filter(r => PENDING_STATUS.test(String(r.status ?? '').trim()) && !rowsOf(r.results).length
      && !repeatIds.has(String(r.id ?? '')) && now - ms(r.ordered_at ?? r.created_at) <= R.pendingRequestDays * D);
    const span = (x: number) => { const h = Math.round(Math.abs(x) / 3_600_000); return h < 48 ? `${h} h` : `${Math.round(Math.abs(x) / D)} days`; };
    const parts = [
      ...repeats.map(r => (r.dueAt < now ? `${r.test} overdue by ${span(r.dueAt - now)}` : `${r.test} due in ${span(r.dueAt - now)}`)),
      ...waiting.map(r => {
        const t = ms(r.ordered_at ?? r.created_at);
        return `${r.test_name || r.test_type || 'Test'}${Number.isFinite(t) ? ` requested ${dateText(t)}` : ''}${/stat|urgent/i.test(String(r.urgency ?? '')) ? ' (urgent)' : ''}`;
      }),
    ];
    if (!parts.length) add({ id: 'repeats', label: 'Repeat tests waiting', status: 'ok', detail: 'None waiting.' });
    else add({ id: 'repeats', label: 'Repeat tests waiting', status: repeats.some(r => r.overdue || r.dueAt < now) ? 'stop' : 'check', detail: parts.join('; ') + '.' });
  }

  const toSort = checks.filter(c => c.status === 'stop' || c.status === 'not_done').map(c => c.label);
  const tone: PreopChecks['tone'] = toSort.length ? 'red' : checks.some(c => c.status === 'check') ? 'amber' : 'green';
  return { bookingId: String(booking.id), ready: toSort.length === 0, tone, checks, toSort, window, draft: !PREOP_CHECKS_UNTH_CONFIRMED };
}

/** Booked and still to happen (or today): the operations the card is for. */
export function isUpcoming(b: Pick<PreopBooking, 'status' | 'scheduled_date' | 'date'>, now: Date = new Date()): boolean {
  if (/^(completed|cancelled|canceled|in[-_ ]progress|postponed|done)$/i.test(String(b.status ?? ''))) return false;
  const t = ms(b.scheduled_date ?? b.date);
  return !Number.isFinite(t) || t >= now.getTime() - D;
}
