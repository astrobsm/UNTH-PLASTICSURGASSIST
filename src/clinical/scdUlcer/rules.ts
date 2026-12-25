/**
 * Sickle cell leg ulcer care — the arithmetic and safety gates.
 *
 * Source: the unit's "Sickle cell leg ulcer care assistant" protocol,
 * version 1.0 (24 December 2026, review after 1 February 2027), supplied by
 * the owner on 25 December 2026. Every threshold below is quoted from it;
 * nothing here is invented. Where the protocol says "ask the clinician", the
 * functions return no number and a reason instead.
 *
 * Evidence labels follow the protocol:
 *   [SCD] evidence from sickle cell patients
 *   [General] borrowed from other wounds or general guidelines
 *   [Judgement] expert or clinical judgement
 */

import { childEnergy, childProtein, hollidaySegar, maternalExtras, OBSTETRIC_SIGNOFF, PAEDIATRIC_SIGNOFF } from '../nutrition/ageBands';

/**
 * Children and pregnancy/breastfeeding: the protocol (rule 7) gives no
 * numbers. Owner's decision 25 Dec 2026: show the all-ages engine's targets,
 * marked for specialist confirmation. These do not come from the protocol.
 */
export const SCD_AGE_BAND_NOTE = 'From the all-ages nutrition engine, not the protocol';

export const SCD_PROTOCOL_VERSION = 'Sickle cell leg ulcer protocol v1.0 (24 Dec 2026; review after 1 Feb 2027)';

export type Basis = '[SCD]' | '[General]' | '[Judgement]';

const r1 = (x: number) => Math.round(x * 10) / 10;

// ── Size ────────────────────────────────────────────────────────────────

/** Area = length × width in cm² (the protocol's method; use the same one every time). */
export function ulcerArea(lengthCm: number | null | undefined, widthCm: number | null | undefined): number | null {
  if (!(Number(lengthCm) > 0) || !(Number(widthCm) > 0)) return null;
  return r1(Number(lengthCm) * Number(widthCm));
}

/** % reduction = (first area − current area) ÷ first area × 100. Negative = larger. */
export function pctReduction(firstArea: number | null | undefined, currentArea: number | null | undefined): number | null {
  if (!(Number(firstArea) > 0) || currentArea == null || !Number.isFinite(Number(currentArea))) return null;
  return Math.round(((Number(firstArea) - Number(currentArea)) / Number(firstArea)) * 100);
}

/** Ulcers under 8 cm² or under 9 weeks old have better odds of healing [SCD]. */
export function sizePrognosis(area: number | null, weeks: number | null): { better: boolean; text: string } | null {
  if (area == null && weeks == null) return null;
  const small = area != null && area < 8;
  const young = weeks != null && weeks < 9;
  if (small || young) return { better: true, text: `${small ? 'Under 8 cm²' : ''}${small && young ? ' and ' : ''}${young ? `${small ? 'under' : 'Under'} 9 weeks old` : ''}: better odds of healing [SCD]` };
  return { better: false, text: `${area != null ? `${area} cm²` : 'Size not provided'}${weeks != null ? `, ${weeks} weeks old` : ''}: not in the better-odds group (under 8 cm² or under 9 weeks) [SCD]. Refer early [Judgement]` };
}

// ── ABPI and compression ────────────────────────────────────────────────

/** ABPI = higher ankle pressure ÷ higher arm pressure, for each leg. */
export function abpiFrom(ankleSystolics: (number | null | undefined)[], armSystolics: (number | null | undefined)[]): number | null {
  const ankle = Math.max(...ankleSystolics.map(Number).filter(x => x > 0), 0);
  const arm = Math.max(...armSystolics.map(Number).filter(x => x > 0), 0);
  if (!ankle || !arm) return null;
  return Math.round((ankle / arm) * 100) / 100;
}

export type CompressionLevel = 'none_urgent' | 'none_refer' | 'full' | 'unreliable' | 'not_measured';
export interface CompressionAdvice { level: CompressionLevel; text: string; tone: 'ok' | 'warn' | 'danger' | 'info'; allowsFull: boolean; allowsAny: boolean }

/** The protocol's ABPI table [General]. */
export function compressionAdvice(abpi: number | null | undefined): CompressionAdvice {
  if (abpi == null || !Number.isFinite(Number(abpi)) || Number(abpi) <= 0) {
    return { level: 'not_measured', text: 'ABPI not measured — do not recommend strong compression', tone: 'warn', allowsFull: false, allowsAny: false };
  }
  const v = Number(abpi);
  if (v < 0.5) return { level: 'none_urgent', text: `ABPI ${v} (below 0.5) — no compression; urgent vascular referral`, tone: 'danger', allowsFull: false, allowsAny: false };
  if (v < 0.8) return { level: 'none_refer', text: `ABPI ${v} (0.5–0.79) — no strong compression; vascular referral; reduced compression only on specialist advice`, tone: 'warn', allowsFull: false, allowsAny: false };
  if (v <= 1.3) return { level: 'full', text: `ABPI ${v} (0.8–1.3) — strong compression generally suitable if the clinical picture agrees: aim 30–40 mmHg at the ankle (multilayer, changed once or twice weekly); start at 20–30 mmHg if pain limits it`, tone: 'ok', allowsFull: true, allowsAny: true };
  return { level: 'unreliable', text: `ABPI ${v} (above 1.3) — unreliable; obtain toe pressure or waveforms before any compression`, tone: 'warn', allowsFull: false, allowsAny: false };
}

// ── Progress status (section 8) ─────────────────────────────────────────

export type ProgressStatus = 'green' | 'amber' | 'red';
export interface ProgressInput {
  firstArea: number | null;
  previousArea: number | null;
  currentArea: number | null;
  weeksSinceFirst: number | null;
  painControlled: boolean | null;   // rest pain controlled
  painWorse?: boolean;
  newInfection: boolean;
  anyRedFlag: boolean;
  targetsMissed?: boolean;
}
export interface ProgressResult { status: ProgressStatus; reasons: string[]; fromFirst: number | null; fromPrevious: number | null }

/**
 * Green: shrinking, pain controlled, no infection.
 * Amber: under about 40% smaller at 4 weeks, no change over 2 visits, or targets missed.
 * Red: larger, new infection signs, worse pain, or any red flag.
 * The 40% figure is a general venous-ulcer rule of thumb, not an SCD standard [General].
 */
export function progressStatus(i: ProgressInput): ProgressResult {
  const fromFirst = pctReduction(i.firstArea, i.currentArea);
  const fromPrevious = pctReduction(i.previousArea, i.currentArea);
  const red: string[] = [];
  if (i.anyRedFlag) red.push('a red flag is present');
  if (i.newInfection) red.push('new infection signs');
  if (i.painWorse) red.push('pain is worse');
  if ((fromPrevious != null && fromPrevious < 0) || (fromFirst != null && fromFirst < 0)) red.push('the ulcer is larger');
  if (red.length) return { status: 'red', reasons: red, fromFirst, fromPrevious };
  const amber: string[] = [];
  if (i.weeksSinceFirst != null && i.weeksSinceFirst >= 4 && fromFirst != null && fromFirst < 40) amber.push(`only ${fromFirst}% smaller after ${i.weeksSinceFirst} weeks (under about 40% at 4 weeks) [General]`);
  if (fromPrevious === 0) amber.push('no change since the previous visit');
  if (i.targetsMissed) amber.push('nutrition or fluid targets missed');
  if (i.painControlled === false) amber.push('pain not controlled');
  if (amber.length) return { status: 'amber', reasons: amber, fromFirst, fromPrevious };
  const shrinking = (fromPrevious != null && fromPrevious > 0) || (fromPrevious == null && fromFirst != null && fromFirst > 0);
  if (!shrinking) return { status: 'amber', reasons: [fromFirst == null && fromPrevious == null ? 'no earlier measurement to compare with — baseline only' : 'not shrinking'], fromFirst, fromPrevious };
  return { status: 'green', reasons: ['shrinking, pain controlled, no infection'], fromFirst, fromPrevious };
}

export const STATUS_RESPONSE: Record<ProgressStatus, string> = {
  green: 'Continue the same plan',
  amber: 'Repeat the evaluation (section 6) and fix the cause',
  red: 'Same-day clinician review',
};

// ── Who may be given numbers ───────────────────────────────────────────

export interface Eligibility { adult: boolean; pregnantOrBreastfeeding: boolean; ok: boolean; reason: string | null }
export function numbersAllowed(ageYears: number | null | undefined, pregnancy: string | null | undefined): Eligibility {
  const adult = ageYears == null ? true : ageYears >= 18;
  const pb = /pregnant|breastfeed/i.test(String(pregnancy || '')) && !/^not /i.test(String(pregnancy || ''));
  const reason = !adult ? 'Under 18 — no calculated doses or targets; specialist input' : pb ? 'Pregnant or breastfeeding — no calculated doses or targets; specialist input' : null;
  return { adult, pregnantOrBreastfeeding: pb, ok: adult && !pb, reason };
}

// ── Nutrition (section 9) ──────────────────────────────────────────────

export type KidneyStatus = 'normal' | 'disease' | 'unknown';
export interface NutritionInput {
  weightKg: number | null;
  heightCm?: number | null;
  ageYears?: number | null;
  pregnancy?: string | null;
  kidney: KidneyStatus;
  egfr?: number | null;
  albuminuria?: boolean;
  littleIntakeOver5Days?: boolean;
  rapidMajorWeightLoss?: boolean;
  ironOverload?: boolean;
  g6pdDeficient?: boolean;
  sex?: 'male' | 'female' | null;
}
export interface NutritionTargets {
  kcal: { low: number; high: number; plan: number; arithmetic: string } | null;
  protein: { low: number; high: number; plan: number; arithmetic: string; raised: boolean } | null;
  bmi: number | null;
  warnings: string[];
  /** Why there are no numbers, when there are none. */
  withheld: string | null;
  /** A meal plan may be generated (energy and protein both set). */
  canPlanMeals: boolean;
  /** Set for children and pregnancy/breastfeeding: the targets need specialist confirmation. */
  specialist?: string | null;
}

/** Sickle cell disease raises resting energy 10–20% in studies (Singhal 1993, Buchowski 2002); no guideline gives a figure. */
export const SCD_CHILD_ENERGY_UPLIFT = { plan: 1.1, high: 1.2 };

export function kidneyStatusOf(answer: string | null | undefined, egfr: number | null | undefined, albuminuria?: boolean): KidneyStatus {
  if (/^yes/i.test(String(answer || '')) || (egfr != null && egfr > 0 && egfr < 60) || albuminuria) return 'disease';
  if (/^no/i.test(String(answer || '')) || (egfr != null && egfr >= 60)) return 'normal';
  return 'unknown';
}

export function nutritionTargets(i: NutritionInput): NutritionTargets {
  const warnings: string[] = [];
  const w = Number(i.weightKg) > 0 ? Number(i.weightKg) : null;
  const h = Number(i.heightCm) > 0 ? Number(i.heightCm) : null;
  const bmi = w && h ? r1(w / Math.pow(h / 100, 2)) : null;
  const elig = numbersAllowed(i.ageYears, i.pregnancy);
  if (bmi != null && bmi < 16 || i.littleIntakeOver5Days || i.rapidMajorWeightLoss) warnings.push('Refeeding syndrome risk (BMI below 16, very little intake for more than 5 days, or rapid major weight loss) — supervised feeding');
  if (bmi != null && bmi >= 30) warnings.push(`BMI ${bmi}: ask the clinician or dietitian which weight to use for the calculations`);
  if (i.ironOverload) warnings.push('Iron overload: no iron or vitamin C supplements without advice; do not cut protein foods without a dietitian');
  if (i.g6pdDeficient) warnings.push('G6PD deficient: avoid fava (broad) beans — ordinary Nigerian brown and white beans are different');
  if (!w) return { kcal: null, protein: null, bmi, warnings, withheld: elig.ok ? 'Weight not provided — targets are per kg; weigh the patient' : `${elig.reason} — and no weight recorded`, canPlanMeals: false };
  const minor = !elig.adult;
  if (minor && (i.ageYears == null || i.ageYears < 1)) return { kcal: null, protein: null, bmi, warnings, withheld: 'Under 1 year — specialist plan', canPlanMeals: false };
  const specialist = minor ? PAEDIATRIC_SIGNOFF : elig.pregnantOrBreastfeeding ? OBSTETRIC_SIGNOFF : null;
  const pregnancyText = String(i.pregnancy || '');
  const maternal = elig.pregnantOrBreastfeeding ? maternalExtras({ pregnant: /pregnant/i.test(pregnancyText), lactating: /breastfeed/i.test(pregnancyText) }) : null;
  let kcal: NonNullable<NutritionTargets['kcal']>;
  if (minor) {
    const fao = childEnergy({ ageYears: i.ageYears, sex: i.sex ?? null }, w).find(o => o.id === 'fao_child');
    if (!fao) return { kcal: null, protein: null, bmi, warnings, withheld: elig.reason, canPlanMeals: false };
    const u = SCD_CHILD_ENERGY_UPLIFT;
    kcal = { low: fao.value, high: Math.round(fao.value * u.high), plan: Math.round(fao.value * u.plan),
      arithmetic: `${fao.method} = ${fao.value} kcal/day (FAO/WHO/UNU 2004); +10–20% for sickle cell [Judgement] = ${fao.value}–${Math.round(fao.value * u.high)} kcal/day. ${SCD_AGE_BAND_NOTE}` };
    if (!i.sex) warnings.push('Sex not recorded — boys’ energy values used');
  } else {
    const add = maternal?.kcal ?? 0;
    kcal = { low: Math.round(w * 30) + add, high: Math.round(w * 35) + add, plan: Math.round(w * 32.5) + add,
      arithmetic: `${w} kg × 30–35 kcal/kg = ${Math.round(w * 30)}–${Math.round(w * 35)} kcal/day${maternal ? ` + ${add} kcal (${maternal.label}, FAO/WHO/UNU 2004). ${SCD_AGE_BAND_NOTE}` : ''}` };
  }
  if (specialist) warnings.push(specialist);
  if (i.kidney === 'disease') {
    warnings.push('Kidney disease, eGFR below 60 or albuminuria: no raised protein target — dietitian or nephrology advice, including potassium and phosphate');
    return { kcal, protein: null, bmi, warnings, withheld: null, canPlanMeals: false, specialist };
  }
  if (i.kidney === 'unknown') {
    warnings.push('Kidney function unknown: balanced meals without a raised protein target until the creatinine / eGFR result is back');
    return { kcal, protein: null, bmi, warnings, withheld: null, canPlanMeals: false, specialist };
  }
  let protein: NonNullable<NutritionTargets['protein']>;
  if (minor) {
    const p = childProtein({ ageYears: i.ageYears, sex: i.sex ?? null }, w, true)!;
    protein = { low: p.low, high: p.high, plan: p.value, arithmetic: `${w} kg × ${p.perKg} g/kg = ${p.value} g/day (${p.method}). ${SCD_AGE_BAND_NOTE}`, raised: true };
  } else {
    const add = maternal?.proteinG ?? 0;
    protein = { low: Math.round(w * 1.25 + add), high: Math.round(w * 1.5 + add), plan: Math.round(w * 1.375 + add),
      arithmetic: `${w} kg × 1.25–1.5 g/kg = ${Math.round(w * 1.25)}–${Math.round(w * 1.5)} g/day${maternal ? ` + ${add} g (${maternal.label}, WHO 2007)` : ''}, over 3 meals and 1–2 snacks`, raised: true };
  }
  return { kcal, protein, bmi, warnings, withheld: null, canPlanMeals: true, specialist };
}

// ── Hydration (section 10) ─────────────────────────────────────────────

/** Total daily fluid by weight, Children's Hospital of Philadelphia table (consensus, not trials) [General]. */
export const CHOP_FLUID_TABLE: { kg: number; low: number; high: number }[] = [
  { kg: 45, low: 2.0, high: 3.0 },
  { kg: 55, low: 2.3, high: 3.4 },
  { kg: 65, low: 2.5, high: 3.8 },
  { kg: 75, low: 2.8, high: 4.1 },
];

export interface FluidInput {
  weightKg: number | null;
  ageYears?: number | null;
  pregnancy?: string | null;
  /** Any of: heart failure, pulmonary hypertension with fluid overload, advanced kidney disease / dialysis, low sodium, generalised oedema, existing restriction. */
  restrictionReasons: string[];
  usualLitres?: number | null;
}
export interface FluidTarget {
  low: number; high: number; start: number;
  arithmetic: string;
  cups250: number; bottles500: number;
  vsUsual: string | null;
  /** Set for children and pregnancy/breastfeeding: needs specialist confirmation. */
  specialist?: string | null;
}
export interface FluidResult { target: FluidTarget | null; withheld: string | null }

/** Children under 45 kg: Holliday–Segar maintenance to 1.5 × maintenance for sickle cell [Judgement]. */
export const SCD_CHILD_FLUID_HIGH = 1.5;

export function fluidTarget(i: FluidInput): FluidResult {
  const elig = numbersAllowed(i.ageYears, i.pregnancy);
  if (i.restrictionReasons.length) return { target: null, withheld: `Do not set a target — ask the clinician for an individual limit (${i.restrictionReasons.join(', ')})` };
  const w = Number(i.weightKg) > 0 ? Number(i.weightKg) : null;
  if (!w) return { target: null, withheld: 'Weight not provided — the fluid range is read from body weight' };
  const usual0 = Number(i.usualLitres) > 0 ? Number(i.usualLitres) : null;
  const specialist = !elig.adult ? PAEDIATRIC_SIGNOFF : elig.pregnantOrBreastfeeding ? OBSTETRIC_SIGNOFF : null;
  if (!elig.adult && (i.ageYears == null || i.ageYears < 1)) return { target: null, withheld: 'Under 1 year — specialist plan' };
  if (!elig.adult && w < 45) {
    const hs = hollidaySegar(w) / 1000;
    const low = r1(hs), high = r1(hs * SCD_CHILD_FLUID_HIGH);
    const vsUsual = usual0 == null ? null : usual0 >= low ? `Drinks about ${usual0} L now — at or above the starting level; keep it there` : `Drinks about ${usual0} L now — ${r1(low - usual0)} L short; increase gradually`;
    return { target: { low, high, start: low, arithmetic: `${w} kg: Holliday–Segar maintenance ${low} L/day (100/50/20 mL/kg) to ${SCD_CHILD_FLUID_HIGH} × maintenance ${high} L/day for sickle cell [Judgement]. ${SCD_AGE_BAND_NOTE}`,
      cups250: Math.ceil((low * 1000) / 250), bottles500: Math.ceil((low * 1000) / 500), vsUsual, specialist }, withheld: null };
  }
  if (w < 45 || w > 75) return { target: null, withheld: `Weight ${w} kg is outside the 45–75 kg table — ask the clinician to set the target` };
  const t = CHOP_FLUID_TABLE;
  let lo = t[0], hi = t[t.length - 1];
  for (let k = 0; k < t.length - 1; k++) if (w >= t[k].kg && w <= t[k + 1].kg) { lo = t[k]; hi = t[k + 1]; break; }
  const f = hi.kg === lo.kg ? 0 : (w - lo.kg) / (hi.kg - lo.kg);
  const low = r1(lo.low + f * (hi.low - lo.low));
  const high = r1(lo.high + f * (hi.high - lo.high));
  const arithmetic = lo.kg === w || hi.kg === w
    ? `${w} kg: ${low}–${high} L/day from the table`
    : `${w} kg lies between ${lo.kg} kg (${lo.low}–${lo.high} L) and ${hi.kg} kg (${hi.low}–${hi.high} L): ${lo.low} + ${f.toFixed(2)} × ${r1(hi.low - lo.low)} = ${low} L; ${lo.high} + ${f.toFixed(2)} × ${r1(hi.high - lo.high)} = ${high} L`;
  // Start at the lower end, and step up gradually from what the patient drinks now.
  const usual = Number(i.usualLitres) > 0 ? Number(i.usualLitres) : null;
  const start = low;
  const vsUsual = usual == null ? null
    : usual >= low ? `Drinks about ${usual} L now — already within or above the starting level; keep it there`
      : `Drinks about ${usual} L now — ${r1(low - usual)} L short of the starting level; increase gradually (about one extra 250 mL cup a day each few days), not all at once`;
  if (elig.pregnantOrBreastfeeding) {
    const extra = /breastfeed/i.test(String(i.pregnancy || '')) ? 0.7 : 0.3;
    const lo2 = r1(low + extra), hi2 = r1(high + extra);
    return { target: { low: lo2, high: hi2, start: lo2, arithmetic: `${arithmetic}; + ${extra} L for ${extra > 0.5 ? 'breastfeeding' : 'pregnancy'} (EFSA 2010). ${SCD_AGE_BAND_NOTE}`,
      cups250: Math.ceil((lo2 * 1000) / 250), bottles500: Math.ceil((lo2 * 1000) / 500), vsUsual, specialist }, withheld: null };
  }
  return { target: { low, high, start, arithmetic, cups250: Math.ceil((start * 1000) / 250), bottles500: Math.ceil((start * 1000) / 500), vsUsual, specialist }, withheld: null };
}

/** Spread the cups from waking to evening, never a large volume at once. */
export function cupSchedule(cups: number, wake = 6, sleep = 21): { time: string; cups: number }[] {
  if (!(cups > 0)) return [];
  const slots = Math.min(cups, 8);
  const span = sleep - 1 - wake; // last cup an hour before bed
  const out: { time: string; cups: number }[] = [];
  let left = cups;
  for (let k = 0; k < slots; k++) {
    const hour = wake + Math.round((span * k) / Math.max(1, slots - 1));
    const c = Math.ceil(left / (slots - k));
    left -= c;
    out.push({ time: `${String(hour).padStart(2, '0')}:00`, cups: c });
  }
  return out;
}

// ── Red flags (section 4) ──────────────────────────────────────────────

export const SYSTEMIC_RED_FLAGS = [
  'Rigors', 'Confusion', 'Chest pain', 'Breathlessness', 'New weakness, facial droop or speech change', 'Severe headache', 'Seizure',
  'Painful erection lasting over 2 hours', 'Severe uncontrolled crisis', 'Symptomatic anaemia',
] as const;
export const LIMB_RED_FLAGS = [
  'Rapidly spreading redness', 'Crepitus', 'Pain out of proportion', 'Cold, pale or blue foot', 'New rest pain', 'Gangrene',
  'New one-sided leg swelling or calf pain', 'Exposed bone', 'Raised, fungating or easily bleeding edge',
] as const;

export interface RedFlagInput {
  tempC?: number | null; systolic?: number | null; respRate?: number | null; spo2?: number | null;
  systemic: string[]; limb: string[];
  abpi?: number | null; hb?: number | null; baselineHb?: number | null; deepUlcer?: boolean;
}
export interface RedFlag { finding: string; action: string }

export function redFlags(i: RedFlagInput): RedFlag[] {
  const out: RedFlag[] = [];
  const s = new Set(i.systemic || []), l = new Set(i.limb || []);
  const sepsis: string[] = [];
  if ((i.tempC ?? 0) >= 38) sepsis.push(`temperature ${i.tempC} °C`);
  if (s.has('Rigors')) sepsis.push('rigors');
  if (s.has('Confusion')) sepsis.push('confusion');
  if (i.systolic != null && i.systolic > 0 && i.systolic <= 90) sepsis.push(`systolic ${i.systolic} mmHg`);
  if ((i.respRate ?? 0) >= 22) sepsis.push(`respiratory rate ${i.respRate}`);
  if (sepsis.length) out.push({ finding: sepsis.join(', '), action: 'Urgent medical assessment for sepsis — functional asplenia raises the risk' });
  const nec = ['Rapidly spreading redness', 'Crepitus', 'Pain out of proportion'].filter(x => l.has(x));
  if (nec.length) out.push({ finding: nec.join(', '), action: 'Emergency surgical review for necrotising infection' });
  const isch = ['Cold, pale or blue foot', 'New rest pain', 'Gangrene'].filter(x => l.has(x));
  if (i.abpi != null && i.abpi > 0 && i.abpi < 0.5) isch.push(`ABPI ${i.abpi}`);
  if (isch.length) out.push({ finding: isch.join(', '), action: 'Urgent vascular referral. No compression' });
  if (l.has('New one-sided leg swelling or calf pain')) out.push({ finding: 'New one-sided leg swelling or calf pain', action: 'Assess for deep vein thrombosis before compressing' });
  const chest = ['Chest pain', 'Breathlessness'].filter(x => s.has(x));
  if (i.spo2 != null && i.spo2 > 0 && i.spo2 < 94) chest.push(`SpO₂ ${i.spo2}%`);
  if (chest.length) out.push({ finding: chest.join(', '), action: 'Emergency assessment for acute chest syndrome or pulmonary embolism' });
  const neuro = ['New weakness, facial droop or speech change', 'Severe headache', 'Seizure'].filter(x => s.has(x));
  if (neuro.length) out.push({ finding: neuro.join(', '), action: 'Emergency stroke pathway' });
  const emerg = ['Painful erection lasting over 2 hours', 'Severe uncontrolled crisis'].filter(x => s.has(x));
  if (emerg.length) out.push({ finding: emerg.join(', '), action: 'Emergency care' });
  const anaemia: string[] = [];
  if (s.has('Symptomatic anaemia')) anaemia.push('symptomatic anaemia');
  if (i.hb != null && i.baselineHb != null && i.hb > 0 && i.baselineHb > 0 && i.baselineHb - i.hb >= 2) anaemia.push(`Hb ${i.hb} g/dL, ${r1(i.baselineHb - i.hb)} g/dL below the usual ${i.baselineHb}`);
  if (anaemia.length) out.push({ finding: anaemia.join(', '), action: 'Same-day haematology advice' });
  if (l.has('Exposed bone') || ((i.tempC ?? 0) >= 38 && i.deepUlcer)) out.push({ finding: l.has('Exposed bone') ? 'Exposed bone' : 'Fever with a deep ulcer', action: 'Same-day assessment for osteomyelitis' });
  if (l.has('Raised, fungating or easily bleeding edge')) out.push({ finding: 'Raised, fungating or easily bleeding edge', action: 'Urgent biopsy pathway' });
  return out;
}
