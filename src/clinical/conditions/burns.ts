/**
 * Burns review (condition review).
 *
 * Mirrors the burns review the owner confirmed for CAREBRIDGE on 27 Dec 2026
 * (ISBI Practice Guidelines 2016 / 2018, ATLS 10th, ABA / ABLS 2018):
 *   - major burn = 15% TBSA or more in adults, 10% or more in children;
 *   - resuscitation fluids by ATLS 10th, timed from the burn: 2 mL/kg/%TBSA at
 *     14 years and over, 3 mL/kg/%TBSA under 14, 4 mL/kg/%TBSA for high-voltage
 *     electrical injury; children of 30 kg or less also get dextrose-containing
 *     maintenance (Holliday–Segar) on top; titrated hourly to urine output
 *     (adult 0.5, child 1, pigmented urine 1–1.5 mL/kg/h); fluid creep above
 *     250 mL/kg in 24 hours (Ivy index);
 *   - inhalation injury, carbon monoxide, escharotomy, electrical and chemical
 *     injury, first aid, intent and safeguarding (NICE CG89 alerting features);
 *   - dressings by depth, silver sulfadiazine for deep burns with its checks
 *     (sulfonamide allergy, infants under 2 months, pregnancy), no prophylactic
 *     systemic antibiotics, burn wound infection, grafting of areas that will
 *     not heal by about 3 weeks, burns-unit referral, nutrition, scars;
 *   - the ICD-10 extent code (T31 burns / T32 corrosions) from %TBSA.
 * The arithmetic reuses services/burnCareService (the ATLS rate on Parkland
 * timing, the child and major-burn thresholds, ABSI and its Tobiasen bands,
 * revised Baux, the burn-centre disposition, urine-output targets and rate
 * adjustments, the Lund–Browder chart) and the
 * Holliday–Segar maintenance from clinical/critical/calculations.
 *
 * Everything else here is content confirmed by the owner 30 Dec 2026: the red-flag
 * wording, shock and other-injury prompts, the ABSI (Tobiasen 1982, computed
 * by burnCareService), tetanus immunoglobulin, VTE floor for a major burn, the differentials
 * and the treatment checklist.
 */
import { ans, has, multi, n, note, num, sel, text } from '../templates/common';
import type { Answers, FlagRule, PlanRule, ScoreDef, TemplateSection } from '../templates/types';
import type { InfectionKind, PainSeverity, VteBand } from '../prescribing/quickPacks';
import type { AgeProfile } from '../templates/paediatric';
import { LUND_BROWDER_CHART, burnCareService, type BurnMechanism } from '../../services/burnCareService';
import { hollidaySegar } from '../critical/calculations';
import type { BundleItem, ConditionHandout, ConditionReviewDef, Differential, HandoutLang } from './types';
import { finishHandout, handoutT, HANDOUT_LANGS } from './handoutLanguages';
import { refer, UNIT } from './referralUnits';

export const BURNS_ID = 'burns';

const RED = 'bu_red', BURN = 'bu_burn', AIR = 'bu_air', FLUID = 'bu_fluid', PT = 'bu_pt', CARE = 'bu_care';

const BASIS = 'ISBI Practice Guidelines for Burn Care, Part 1 (2016) and Part 2 (2018); ATLS 10th edition; ABA / ABLS 2018';
const ATLS = 'ATLS 10th edition';

export const BU_EMERGENCY = [
  'Airway at risk: hoarse voice, stridor, burns inside the mouth, soot in the mouth or sputum',
  'Breathing restricted by a deep burn around the chest or neck',
  'Deep burn all round a limb or finger: pale, cold, numb or tense beyond it',
  'Shock: cold hands and feet, fast weak pulse, low blood pressure',
  'Confused or drowsy after smoke in an enclosed space (carbon monoxide)',
  'Other injuries: fall, blast or road crash',
];

const MECHANISMS = [
  'Flame', 'Scald (hot liquid or steam)', 'Contact with a hot object', 'Flash / explosion (gas cylinder, petrol, kerosene)',
  'Electrical — low voltage (under 1000 V, household)', 'Electrical — high voltage (1000 V or more) or lightning',
  'Chemical (acid or alkali)', 'Friction', 'Radiation / sunburn',
];
const SCALD_AGENTS = ['Hot drink (tea, pap, coffee)', 'Hot food (soup, stew)', 'Hot cooking oil', 'Hot bath water', 'Other hot water or liquid', 'Steam'];
export const DEPTHS = [
  'Redness only (superficial, first degree)',
  'Superficial partial thickness (blisters, pink, moist, very painful)',
  'Deep partial thickness (blotchy red or white, slow refill, less feeling)',
  'Full thickness (white, brown or black, leathery, painless)',
];
const SPECIAL = [
  'Face or neck', 'Eyes or eyelids', 'Ears', 'Hands', 'Feet', 'Perineum or genitalia', 'Over a major joint (axilla, elbow, knee)',
  'All the way round a limb or finger (circumferential)', 'All the way round the chest, abdomen or neck (circumferential)',
];
const LIMBS = ['Right arm', 'Left arm', 'Right leg', 'Left leg'];
const NAI = [
  'Story does not fit the burn or the child\'s development',
  'Unexplained delay in seeking care',
  'Immersion pattern (glove or stocking, sharp tide-lines, flexures or buttocks spared)',
  'Patterned contact burn (iron, cigarette) or a burn in a protected area',
  'Other injuries or previous unexplained injuries',
  'Lack of supervision or neglect',
  'Any other concern about safety or care (e.g. a disclosure)',
];
const INFECTION = [
  'None — clean wound, no spreading redness',
  'Spreading redness, swelling or pus around the burn (cellulitis)',
  'Wound changing colour, graft or healing lost, or the patient is unwell (fever, fast pulse, confusion)',
];
const HEALING = ['Within 2 weeks', 'In 2–3 weeks', 'Not within 3 weeks (deep dermal or full thickness)', 'Not yet clear — reassess at 48–72 hours'];
const SCAR = ['Not yet healed', 'Flat and soft', 'Raised, red, firm or itchy (hypertrophic)', 'Tight across a joint (contracture)', 'Breaks down or ulcerates (unstable scar)'];

const list = (a: Answers, s: string, q: string): string[] => (Array.isArray(ans(a, s, q)) ? ans(a, s, q) : []).filter((x: string) => x !== 'None' && x !== 'Nothing');

// ── sections ────────────────────────────────────────────────────────────

export const burnsSections = (): TemplateSection[] => [
  {
    id: RED, title: 'Red flags — check first',
    subtitle: 'Airway, breathing, circulation. Any of these: senior review now.',
    questions: [
      multi('emergency', 'Life- or limb-threatening findings', ['None', ...BU_EMERGENCY], { required: true, redFlags: BU_EMERGENCY }),
      num('temp', 'Temperature', '°C', { required: true }),
      num('hr', 'Heart rate', '/min', { required: true }),
      num('sbp', 'Systolic blood pressure', 'mmHg'),
      num('rr', 'Respiratory rate', '/min'),
      num('spo2', 'Oxygen saturation', '%', { hint: 'Reads falsely normal with carbon monoxide' }),
      sel('avpu', 'Conscious level (AVPU)', ['Alert', 'Responds to voice', 'Responds to pain', 'Unresponsive'], { required: true, redFlags: ['Responds to pain', 'Unresponsive'] }),
    ],
  },
  {
    id: BURN, title: 'The burn',
    subtitle: 'Depth declares itself by 48–72 hours: correct the %TBSA and depth then.',
    questions: [
      sel('mechanism', 'How the burn happened', MECHANISMS, { required: true, redFlags: [MECHANISMS[5]] }),
      sel('scald_agent', 'What scalded', SCALD_AGENTS, { showIf: { q: 'mechanism', in: [MECHANISMS[1]] } }),
      sel('intent', 'Circumstances', ['Accidental — consistent history', 'Assault (including acid attack)', 'Self-inflicted', 'Not clear'], { required: true, redFlags: ['Self-inflicted'] }),
      num('hours_since', 'Hours since the burn', 'hours', { required: true, hint: 'For a later review give days × 24. The fluid plan is timed from the burn, not from arrival.' }),
      sel('first_aid', 'First aid', ['Cool running water for about 20 minutes', 'Cool water for less than 20 minutes', 'None', 'Ice'], { redFlags: ['Ice'] }),
      multi('applied', 'Put on the burn before coming', ['Nothing', 'Toothpaste, palm oil, raw egg or honey from home', 'Herbs or traditional medicine', 'Kerosene, petrol or dung'], { redFlags: ['Kerosene, petrol or dung'] }),
      num('tbsa', 'Total burn area (partial plus full thickness)', '% TBSA', { required: true, hint: 'Lund–Browder chart on the Burns page (a child\'s head is larger and legs smaller). Redness only is not counted. The patient\'s palm with fingers is about 1%.' }),
      num('deep_pct', 'Deep partial-thickness part', '% TBSA'),
      num('ft_pct', 'Full-thickness part', '% TBSA'),
      multi('depths', 'Depths present', DEPTHS, { required: true }),
      multi('special', 'Special areas', ['None', ...SPECIAL], { required: true, redFlags: SPECIAL.slice(7) }),
      multi('limbs', 'Limbs with a burn', ['None', ...LIMBS]),
      sel('healing_expected', 'Expected healing of the deepest areas', HEALING, { required: true }),
      sel('trajectory', 'Since the last review', ['First review', 'Healing as expected', 'Not healed by about 3 weeks', 'Worse (deeper, infected or graft lost)', 'Healed'], { required: true, redFlags: ['Worse (deeper, infected or graft lost)'] }),
    ],
  },
  {
    id: AIR, title: 'Inhalation, escharotomy and electrical injury',
    questions: [
      sel('inhalation', 'Inhalation injury', ['No features', 'Suspected (enclosed space, facial burns, singed nasal hair, soot, hoarse voice)', 'Confirmed (bronchoscopy, or intubated for it)'], { required: true, redFlags: ['Suspected (enclosed space, facial burns, singed nasal hair, soot, hoarse voice)', 'Confirmed (bronchoscopy, or intubated for it)'] }),
      sel('airway', 'Airway now', ['Own airway, no concern', 'Own airway — anaesthetist watching closely', 'Intubated']),
      num('cohb', 'Carboxyhaemoglobin', '%', { hint: 'Above 10%, or any level with headache or confusion, is significant' }),
      sel('escharotomy', 'Escharotomy', ['Not needed — circulation and breathing adequate', 'Needed — circulation beyond the burn or breathing compromised', 'Done'], { required: true, redFlags: ['Needed — circulation beyond the burn or breathing compromised'] }),
      sel('ecg', 'ECG (electrical injury)', ['Not done', 'Normal, no loss of consciousness', 'Abnormal, arrhythmia or loss of consciousness'], { redFlags: ['Abnormal, arrhythmia or loss of consciousness'] }),
      sel('compartments', 'Muscle compartments of the burned limbs', ['Soft', 'Tense, or pain on passive stretch'], { redFlags: ['Tense, or pain on passive stretch'] }),
    ],
  },
  {
    id: FLUID, title: 'Fluids and urine output',
    subtitle: 'Weight is taken from the nutrition section. Fluids are titrated to the urine output, not the formula.',
    questions: [
      sel('route', 'Fluids now', ['Drinking — no IV needed', 'IV resuscitation running', 'IV maintenance only']),
      sel('catheter', 'Urinary catheter', ['Not needed', 'In place', 'Needed — not yet in']),
      num('uo', 'Urine output over the last hours', 'mL/kg/h'),
      sel('urine_colour', 'Urine colour', ['Clear or yellow', 'Dark red or brown (pigment)'], { redFlags: ['Dark red or brown (pigment)'] }),
      num('fluid_given', 'Crystalloid given since the burn', 'mL'),
      num('hb', 'Haemoglobin', 'g/dL'),
      num('creat', 'Creatinine', 'µmol/L'),
      num('k', 'Potassium', 'mmol/L'),
      num('lactate', 'Lactate', 'mmol/L'),
      num('glucose', 'Blood glucose', 'mmol/L'),
      num('ck', 'Creatine kinase', 'U/L'),
    ],
  },
  {
    id: PT, title: 'The patient',
    questions: [
      sel('dm', 'Diabetes', ['No', 'Type 2', 'Type 1', 'Unknown'], { required: true }),
      multi('history', 'Other conditions', ['None', 'Epilepsy (burned during a fit)', 'Heart failure', 'Kidney disease', 'Sickle cell disease', 'HIV', 'Pregnant or possibly pregnant', 'Mental illness or substance use']),
      sel('tetanus', 'Tetanus immunisation', ['Up to date (booster within 10 years)', 'Not up to date or not known', 'Never immunised', 'Given today'], { required: true }),
      multi('safeguarding_burn', 'Features suggesting a non-accidental burn (child, elder or dependent adult)', ['None', ...NAI], { required: true, redFlags: NAI }),
      text('allergies', 'Allergies', { required: true, placeholder: 'None known, or list them (e.g. sulphonamide — rash)' }),
      note('meds', 'All current medicines', { required: true }),
    ],
  },
  {
    id: CARE, title: 'Wound care, pain and the plan',
    questions: [
      sel('wound_infection', 'Signs of burn wound infection', INFECTION, { required: true, redFlags: [INFECTION[2]] }),
      num('pain', 'Pain at rest', '/10', { required: true }),
      num('pain_dressing', 'Pain at dressing change', '/10'),
      sel('setting', 'Where the burn is managed', ['Outpatient / dressing clinic', 'Ward', 'Burns unit or ICU']),
      sel('surgery', 'Surgical plan', ['Not yet decided — depth declares by 48–72 hours', 'Heal with dressings', 'Early excision and grafting (first week)', 'Graft once granulating', 'Flap cover (exposed tendon, bone or joint)', 'Amputation discussed', 'Comfort care'], { required: true }),
      sel('scar', 'Healed skin and scars', SCAR, { redFlags: ['Breaks down or ulcerates (unstable scar)'] }),
      sel('garment', 'Pressure garment', ['Not needed yet', 'Worn about 23 hours a day', 'Worn part of the day', 'Needed but not available or affordable']),
    ],
  },
];

// ── derived findings ─────────────────────────────────────────────────────

const mech = (a: Answers): string => String(ans(a, BURN, 'mechanism') || '');
export const tbsaOf = (a: Answers) => n(a, BURN, 'tbsa');
const ftOf = (a: Answers) => n(a, BURN, 'ft_pct');
const hoursOf = (a: Answers) => n(a, BURN, 'hours_since');
const weightOf = (a: Answers) => { const w = n(a, 'nutrition', 'weight'); return w != null && w > 0 ? w : null; };
const emergency = (a: Answers) => list(a, RED, 'emergency');
const special = (a: Answers) => list(a, BURN, 'special');
const depths = (a: Answers) => list(a, BURN, 'depths');
const history = (a: Answers) => list(a, PT, 'history');
const electrical = (a: Answers) => mech(a).startsWith('Electrical');
const highVoltage = (a: Answers) => mech(a) === MECHANISMS[5];
const chemical = (a: Answers) => mech(a) === MECHANISMS[6];
const inhalation = (a: Answers) => /^(Suspected|Confirmed)/.test(String(ans(a, AIR, 'inhalation') || ''));
const pigment = (a: Answers) => has(a, FLUID, 'urine_colour', 'Dark red or brown (pigment)');
const circumferential = (a: Answers) => special(a).some(s => s.startsWith('All the way round'));
const escharotomyNeeded = (a: Answers) => has(a, AIR, 'escharotomy', 'Needed — circulation beyond the burn or breathing compromised')
  || emergency(a).includes(BU_EMERGENCY[1]) || emergency(a).includes(BU_EMERGENCY[2]);
const airwayRisk = (a: Answers) => emergency(a).includes(BU_EMERGENCY[0]);
const coPoisoning = (a: Answers) => (n(a, AIR, 'cohb') ?? 0) > 10 || emergency(a).includes(BU_EMERGENCY[4]);
const shock = (a: Answers) => emergency(a).includes(BU_EMERGENCY[3]);
const naiFeatures = (a: Answers) => list(a, PT, 'safeguarding_burn');
const invasive = (a: Answers) => has(a, CARE, 'wound_infection', INFECTION[2]);
const cellulitis = (a: Answers) => has(a, CARE, 'wound_infection', INFECTION[1]);
const deep = (a: Answers) => (n(a, BURN, 'deep_pct') ?? 0) > 0 || (ftOf(a) ?? 0) > 0 || depths(a).some(d => /^(Deep|Full)/.test(d));
const hasDm = (a: Answers) => ['Type 2', 'Type 1'].includes(ans(a, PT, 'dm'));
const ckd = (a: Answers) => history(a).includes('Kidney disease') || (n(a, FLUID, 'creat') ?? 0) > 150;
const pregnant = (a: Answers) => history(a).includes('Pregnant or possibly pregnant');
const healed = (a: Answers) => has(a, BURN, 'trajectory', 'Healed');
const legsBurned = (a: Answers) => list(a, BURN, 'limbs').some(l => /leg/.test(l)) || special(a).includes('Feet');

/** Child for burn fluids (ATLS 10th, owner-confirmed): under 14; age unknown, 30 kg or less. */
export const isFluidChild = (ageYears: number | null, weightKg: number | null) => burnCareService.isBurnChild(weightKg, ageYears);
/** Major burn (owner decision): 15% TBSA or more in adults, 10% or more in children. */
export const majorBurn = (a: Answers, ageYears: number | null) => (tbsaOf(a) ?? 0) >= burnCareService.majorBurnThreshold(weightOf(a), ageYears);
/** Resuscitation window: a major burn under 48 hours old, or the age of the burn not recorded. */
export const resuscitating = (a: Answers, ageYears: number | null) => majorBurn(a, ageYears) && !healed(a) && ((hoursOf(a) ?? 0) < 48);

export interface BurnFluidPlan {
  mlPerKg: number;
  total24h: number;
  first8h: number;
  next16h: number;
  /** mL/h now if none has been given yet (null when the hours since the burn are unknown, 0 past 24 h). */
  rateNow: number | null;
  /** Children 30 kg or less: dextrose maintenance on top (Holliday–Segar), mL/h. */
  maintenanceMlPerHour: number | null;
  urineTarget: string;
}

/**
 * The ATLS 10th starting volume (owner-confirmed rates) and first-8-hour
 * timing, straight from burnCareService.calculateParklandFormula (whose
 * default rate is the ATLS one) — the same numbers as the burn care module
 * and the clinician-assistant calculator.
 */
export function burnFluidPlan(weightKg: number, tbsa: number, ageYears: number | null, hoursSince: number | null, hv: boolean, pigmentUrine = false): BurnFluidPlan {
  const child = isFluidChild(ageYears, weightKg);
  const mlPerKg = burnCareService.atlsMlPerKg(weightKg, ageYears, hv);
  const pk = burnCareService.calculateParklandFormula(weightKg, tbsa, new Date(0), new Date(Math.max(0, hoursSince ?? 0) * 3600000), ageYears, { highVoltage: hv });
  const total24h = pk.totalVolume24h;
  const maint = weightKg <= 30 ? hollidaySegar(weightKg) : null;
  const uo = burnCareService.urineOutputTarget(weightKg, ageYears, { pigment: pigmentUrine, highVoltage: hv });
  return {
    mlPerKg, total24h, first8h: Math.round(total24h / 2), next16h: total24h - Math.round(total24h / 2),
    rateNow: hoursSince == null ? null : pk.currentRate,
    maintenanceMlPerHour: maint != null ? Math.round(maint / 24) : null,
    urineTarget: hv || pigmentUrine ? `${uo.min}–${uo.max} mL/kg/h until the urine is clear of pigment` : child ? `${uo.min} mL/kg/h (child)` : `${uo.min} mL/kg/h (adult)`,
  };
}

const fluidText = (a: Answers, age: number | null): string => {
  const w = weightOf(a)!, t = tbsaOf(a)!, hrs = hoursOf(a);
  const p = burnFluidPlan(w, t, age, hrs, highVoltage(a), pigment(a));
  const timing = hrs == null
    ? `${p.first8h} mL in the first 8 hours FROM THE TIME OF THE BURN (record the time of the burn), then ${p.next16h} mL over the next 16 hours (${Math.round(p.next16h / 16)} mL/h)`
    : hrs < 8
      ? `${p.first8h} mL is due in the first 8 hours from the burn, of which ${Math.round((8 - hrs) * 10) / 10} h remain: give what is still owed of it (${p.first8h} mL minus fluid already given) over those hours — about ${p.rateNow} mL/h if none has been given — then ${p.next16h} mL over the next 16 hours (${Math.round(p.next16h / 16)} mL/h)`
      : hrs < 24
        ? `the first-8-hour window has passed (${hrs} h since the burn): give the rest of the 24-hour volume (${p.total24h} mL minus fluid already given) over the remaining ${Math.round((24 - hrs) * 10) / 10} h`
        : `beyond the first 24 hours (${hrs} h since the burn): the formula no longer applies — maintenance plus evaporative losses, with colloid by the unit protocol`;
  return `IV Hartmann's (Ringer's lactate), ${ATLS} ${p.mlPerKg} mL/kg/%TBSA${highVoltage(a) ? ' (high-voltage electrical)' : isFluidChild(age, w) ? ' (child under 14)' : ' (14 and over)'}: ${p.total24h} mL in 24 h (${w} kg × ${t}%). ${timing}.`
    + (p.maintenanceMlPerHour != null ? ` Plus, separately, maintenance with dextrose (e.g. 5% dextrose in Hartmann's or 0.45% saline) at about ${p.maintenanceMlPerHour} mL/h (Holliday–Segar), checking glucose.` : '')
    + ` A starting estimate only: titrate hourly to urine output ${p.urineTarget}.`;
};

/**
 * Tobiasen ABSI: female 1, male 0 — burnCareService.calculateABSI, the same
 * score the burn care module shows. Sex unknown gives a range, never an assumption.
 */
export function absiOf(ageYears: number, sex: 'male' | 'female' | null, tbsa: number, inh: boolean, ft: boolean): { min: number; max: number } {
  const score = (s: 'male' | 'female') => burnCareService.calculateABSI(ageYears, s, tbsa, ft, inh).totalScore;
  return sex ? { min: score(sex), max: score(sex) } : { min: score('male'), max: score('female') };
}
const absiBand = (s: number): { band: string; tone: 'ok' | 'warn' | 'danger' } => {
  const b = burnCareService.interpretABSI(s);
  return { band: `${b.label} — survival ${b.survival}`, tone: b.tone };
};

const sexOf = (a: Answers): 'male' | 'female' | null => {
  const s = String(ans(a, 'nutrition', 'sex') || '');
  return /^f/i.test(s) ? 'female' : /^m/i.test(s) ? 'male' : null;
};

const MECH_KEY = (a: Answers): BurnMechanism => {
  const m = mech(a);
  return m.startsWith('Scald') ? 'scald' : m.startsWith('Contact') ? 'contact' : m.startsWith('Electrical') ? 'electrical' : m.startsWith('Chemical') ? 'chemical'
    : m === 'Friction' ? 'friction' : m.startsWith('Radiation') ? 'radiation' : 'flame';
};

/** Reasons to manage in a burns unit: burnCareService.determineDisposition plus the special areas. */
export function burnsUnitReasons(a: Answers, ageYears: number | null): string[] {
  const t = tbsaOf(a) ?? 0;
  const out: string[] = [];
  if (ageYears != null) {
    const d = burnCareService.determineDisposition(t, inhalation(a), (ftOf(a) ?? 0) > 0, ageYears, MECH_KEY(a), circumferential(a));
    if (d.disposition === 'burn_center' || d.disposition === 'icu') out.push(...d.reasons);
  } else {
    if (t >= 10) out.push(`${t}% TBSA`);
    if (inhalation(a)) out.push('Inhalation injury');
    if (electrical(a) || chemical(a)) out.push(electrical(a) ? 'Electrical burn' : 'Chemical burn');
    if (circumferential(a)) out.push('Circumferential burn');
  }
  const sp = special(a).filter(s => !s.startsWith('All the way round'));
  if (sp.length) out.push(`Special area: ${sp.join(', ').toLowerCase()}`);
  return out;
}

/** T31 (burns) / T32 (corrosions) by %TBSA and the full-thickness %TBSA (owner-confirmed). */
export function extentCode(tbsa: number, ft: number, corrosion: boolean): string {
  const x = Math.min(9, Math.floor(tbsa / 10));
  const y = Math.min(x, Math.floor(ft / 10));
  const cat = corrosion ? 'T32' : 'T31';
  return x === 0 ? `${cat}.0` : `${cat}.${x}${y}`;
}

// ── scores ───────────────────────────────────────────────────────────────

export const burnsScores = (age: AgeProfile): ScoreDef[] => [
  {
    id: 'burn_size', label: 'Burn size', reference: `${BASIS}; Lund–Browder chart (burnCareService)`,
    compute: (a) => {
      const t = tbsaOf(a);
      if (t == null) return null;
      const g = burnCareService.getAgeGroup(age.ageYears ?? 30);
      const head = LUND_BROWDER_CHART.head_anterior[g] + LUND_BROWDER_CHART.head_posterior[g];
      const thigh = LUND_BROWDER_CHART.right_thigh_anterior[g] + LUND_BROWDER_CHART.right_thigh_posterior[g];
      const major = majorBurn(a, age.ageYears);
      const ft = ftOf(a);
      return {
        value: `${t}% TBSA${ft ? ` (${ft}% full thickness)` : ''}`,
        band: major ? `Major burn (${isFluidChild(age.ageYears, weightOf(a)) ? '10% or more in a child' : '15% or more in an adult'}): formal IV resuscitation` : 'Below the major-burn threshold: oral fluids unless other injuries',
        tone: major ? 'danger' : t >= 5 ? 'warn' : 'ok',
        detail: `Lund–Browder for age ${g}: whole head ${head}%, each thigh ${thigh}%`,
      };
    },
  },
  {
    id: 'burn_fluids', label: 'Resuscitation fluids (first 24 h)', reference: `${ATLS} (2 / 3 / 4 mL/kg/%TBSA); burnCareService.calculateParklandFormula timing; Holliday–Segar maintenance`,
    compute: (a) => {
      const t = tbsaOf(a);
      if (t == null || !majorBurn(a, age.ageYears)) return null;
      if ((hoursOf(a) ?? 0) >= 48) return null;
      const w = weightOf(a);
      if (w == null) return { value: 'Weight needed', band: 'Record the weight in the nutrition section', tone: 'warn' };
      const p = burnFluidPlan(w, t, age.ageYears, hoursOf(a), highVoltage(a), pigment(a));
      return {
        value: `${p.total24h} mL`, band: `${p.mlPerKg} mL/kg/%TBSA: ${p.first8h} mL in the first 8 h from the burn, ${p.next16h} mL over the next 16 h`, tone: 'warn',
        detail: `${p.maintenanceMlPerHour != null ? `Plus dextrose maintenance about ${p.maintenanceMlPerHour} mL/h. ` : ''}Urine target ${p.urineTarget}`,
      };
    },
  },
  {
    id: 'urine_output', label: 'Urine output', reference: `${ATLS}; burnCareService.suggestFluidRateAdjustment`,
    compute: (a) => {
      const uo = n(a, FLUID, 'uo');
      if (uo == null) return null;
      const child = isFluidChild(age.ageYears, weightOf(a));
      const adj = burnCareService.suggestFluidRateAdjustment(uo, 100, child);
      const low = burnCareService.urineOutputTarget(weightOf(a), age.ageYears, { pigment: pigment(a), highVoltage: highVoltage(a) }).min;
      return { value: `${uo} mL/kg/h`, band: uo < low ? `Below the ${low} mL/kg/h target` : 'At or above target', tone: uo < low ? 'danger' : 'ok', detail: adj.adjustment };
    },
  },
  {
    id: 'rbaux', label: 'Revised Baux', reference: 'Osler T et al. J Trauma 2010 (burnCareService.calculateRevisedBauxScore)',
    compute: (a) => {
      const t = tbsaOf(a);
      // Derived in adults: not used under 16.
      if (t == null || age.ageYears == null || age.ageYears < 16) return null;
      const s = burnCareService.calculateRevisedBauxScore(age.ageYears, t, inhalation(a));
      const i = burnCareService.interpretBauxScore(s);
      return { value: s, band: `${i.prognosis} (mortality about ${i.mortality})`, tone: s >= 100 ? 'danger' : s >= 75 ? 'warn' : 'info',
        detail: 'Informs a senior prognosis discussion; never on its own a reason to withhold treatment' };
    },
  },
  {
    id: 'absi', label: 'ABSI', reference: 'Tobiasen J et al. The abbreviated burn severity index. Ann Emerg Med 1982;11:260-2',
    compute: (a) => {
      const t = tbsaOf(a);
      if (t == null || age.ageYears == null) return null;
      const r = absiOf(age.ageYears, sexOf(a), t, inhalation(a), (ftOf(a) ?? 0) > 0);
      const b = absiBand(r.max);
      return { value: r.min === r.max ? r.min : `${r.min}–${r.max}`, ...b, detail: r.min === r.max ? 'Never on its own a reason to withhold treatment' : 'Sex not recorded (nutrition section): range shown' };
    },
  },
];

// ── alerts ───────────────────────────────────────────────────────────────

export const burnsFlags = (age: AgeProfile): FlagRule[] => [
  { severity: 'urgent', text: 'Airway at risk — senior anaesthetist now; early intubation (uncut tube) before swelling closes the airway; 100% oxygen', when: (a) => airwayRisk(a) || (inhalation(a) && !has(a, AIR, 'airway', 'Intubated') && has(a, RED, 'avpu', 'Unresponsive')) },
  { severity: 'urgent', text: 'Escharotomy needed — do it now: circulation beyond the burn or breathing is compromised', when: escharotomyNeeded },
  { severity: 'urgent', text: 'Carbon monoxide — 100% oxygen by non-rebreather; consider cyanide (lactate, enclosed-space fire)', when: coPoisoning },
  { severity: 'urgent', text: 'Shock or other injuries — burns rarely cause shock in the first hour: look for bleeding or another injury (ATLS primary and secondary survey)', when: (a) => shock(a) || emergency(a).includes(BU_EMERGENCY[5]) },
  { severity: 'urgent', text: 'Major burn — formal IV resuscitation timed from the burn, catheter and hourly urine output', when: (a) => resuscitating(a, age.ageYears) && !has(a, FLUID, 'route', 'IV resuscitation running') },
  { severity: 'urgent', text: 'Urine output below target — increase the infusion and reassess in an hour', when: (a) => { const uo = n(a, FLUID, 'uo'); const low = burnCareService.urineOutputTarget(weightOf(a), age.ageYears, { pigment: pigment(a), highVoltage: highVoltage(a) }).min; return uo != null && uo < low && !healed(a); } },
  { severity: 'urgent', text: 'Pigmented urine — myoglobinuria: urine target 1–1.5 mL/kg/h until clear; CK, potassium; check the compartments', when: pigment },
  { severity: 'urgent', text: 'Electrical injury with an abnormal ECG or loss of consciousness — continuous cardiac monitoring for at least 24 hours', when: (a) => electrical(a) && has(a, AIR, 'ecg', 'Abnormal, arrhythmia or loss of consciousness') },
  { severity: 'urgent', text: 'Tense compartments — fasciotomy now', when: (a) => has(a, AIR, 'compartments', 'Tense, or pain on passive stretch') },
  { severity: 'urgent', text: 'High-voltage injury — deep muscle damage under small skin wounds: ECG, CK, myoglobin, compartments', when: highVoltage },
  { severity: 'urgent', text: 'Chemical burn — irrigate with copious water now until the skin pH is neutral', when: chemical },
  { severity: 'urgent', text: 'Features of a non-accidental burn — safeguarding lead today; do not discharge until a safe plan is agreed', when: (a) => naiFeatures(a).length > 0 },
  { severity: 'urgent', text: 'Self-inflicted burn — psychiatric assessment and suicide-risk plan today', when: (a) => has(a, BURN, 'intent', 'Self-inflicted') },
  { severity: 'urgent', text: 'Invasive burn wound infection or sepsis — cultures, IV antibiotics now, surgical review for excision', when: invasive },
  { severity: 'warning', text: 'Weigh the patient — the resuscitation volume is set per kg', when: (a) => resuscitating(a, age.ageYears) && weightOf(a) == null },
  { severity: 'warning', text: 'Fluid creep — more than 250 mL/kg in 24 hours: bladder pressure, compartments, lungs', when: (a) => { const g = n(a, FLUID, 'fluid_given'), w = weightOf(a); return g != null && w != null && g / w > 250 && (hoursOf(a) ?? 0) <= 24; } },
  { severity: 'warning', text: 'Meets burns-unit criteria — manage under a burns consultant or refer', when: (a) => burnsUnitReasons(a, age.ageYears).length > 0 && !has(a, CARE, 'setting', 'Burns unit or ICU') },
  { severity: 'warning', text: 'Harmful substances on the burn — wash them off, swab, expect more infection', when: (a) => list(a, BURN, 'applied').length > 0 || has(a, BURN, 'first_aid', 'Ice') },
  { severity: 'warning', text: 'Not healed by about 3 weeks — plan grafting', when: (a) => has(a, BURN, 'trajectory', 'Not healed by about 3 weeks') || has(a, BURN, 'healing_expected', 'Not within 3 weeks (deep dermal or full thickness)') },
  { severity: 'warning', text: 'Unstable burn scar — biopsy to exclude a Marjolin ulcer', when: (a) => has(a, CARE, 'scar', 'Breaks down or ulcerates (unstable scar)') },
  { severity: 'warning', text: 'Tetanus not up to date — burns are tetanus-prone', when: (a) => ['Not up to date or not known', 'Never immunised'].includes(ans(a, PT, 'tetanus')) },
];

// ── plan ─────────────────────────────────────────────────────────────────

export const burnsPlan = (age: AgeProfile): PlanRule[] => {
  const yrs = age.ageYears;
  const child = (a: Answers) => isFluidChild(yrs, weightOf(a));
  return [
    // Airway, breathing, circulation
    { referrals: refer(UNIT.anaesthesia, 'emergency'), domain: 'Surgical / wound management', priority: 'urgent', text: '100% oxygen by non-rebreather until carboxyhaemoglobin is normal; early intubation by a senior anaesthetist if hoarse, stridor, deep facial burns or a large burn needing transfer (uncut tube); sit up 30 degrees', why: 'Inhalation injury — airway oedema progresses over 24–48 hours (ISBI 2016)',
      when: (a) => inhalation(a) || airwayRisk(a) },
    { domain: 'Surgical / wound management', priority: 'urgent', text: 'Carbon monoxide: 100% oxygen (or via the tube) until COHb is normal; senior / critical-care review; consider cyanide poisoning (lactate, enclosed-space fire) and hydroxocobalamin', why: 'COHb above 10% or symptoms (ISBI 2016)', when: coPoisoning },
    { domain: 'Surgical / wound management', priority: 'urgent', text: 'Escharotomy now: mid-axial incisions through the eschar to bleeding tissue (fingers mid-lateral; chest along the anterior axillary lines and across the costal margin); fasciotomy if compartments remain tight', why: 'Circulation beyond the burn or breathing compromised (ISBI 2016)', when: escharotomyNeeded },
    { domain: 'Surgical / wound management', priority: 'urgent', text: 'Circumferential deep burn: hourly circulation checks beyond it (colour, capillary refill, Doppler signal, pain) and breathing; raise the limbs', why: BASIS, when: (a) => circumferential(a) && !escharotomyNeeded(a) && !has(a, AIR, 'escharotomy', 'Done') },
    { domain: 'Surgical / wound management', priority: 'urgent', text: 'Shock in a burn: look for bleeding or another injury (primary and secondary survey, FAST); burns alone rarely cause shock in the first hour', why: ATLS, when: (a) => shock(a) || emergency(a).includes(BU_EMERGENCY[5]) },

    // Fluids (owner-confirmed ATLS rates)
    { domain: 'Surgical / wound management', priority: 'urgent', text: (a) => fluidText(a, yrs), why: `Major burn in the resuscitation phase (${ATLS}; owner-confirmed rates)`,
      when: (a) => resuscitating(a, yrs) && weightOf(a) != null },
    { domain: 'Surgical / wound management', priority: 'urgent', text: 'Weigh the patient (or use a length-based estimate in a child): the resuscitation volume is set per kg — then follow the fluid plan', why: 'No weight recorded', when: (a) => resuscitating(a, yrs) && weightOf(a) == null },
    { domain: 'Surgical / wound management', priority: 'urgent', text: (a) => `Urinary catheter; hourly urine output — target ${(() => { const u = burnCareService.urineOutputTarget(weightOf(a), yrs, { pigment: pigment(a), highVoltage: highVoltage(a) }); return pigment(a) || highVoltage(a) ? `${u.min}–${u.max} mL/kg/h until the urine is clear of pigment` : `${u.min} mL/kg/h (${child(a) ? 'child' : 'adult'})`; })()}; adjust the rate by 20–30% each hour off target`, why: `Resuscitation is titrated to urine output, not the formula (${ATLS})`,
      when: (a) => resuscitating(a, yrs) },
    { domain: 'Surgical / wound management', priority: 'urgent', text: 'Increase the infusion rate (about a quarter) and reassess in an hour; check the catheter; look for bleeding or another injury', why: 'Urine output below target',
      when: (a) => { const uo = n(a, FLUID, 'uo'); return uo != null && uo < (pigment(a) || highVoltage(a) || child(a) ? 1 : 0.5) && !healed(a); } },
    { domain: 'Surgical / wound management', priority: 'urgent', text: 'Fluid creep: measure bladder pressure, watch for abdominal and limb compartment syndromes and pulmonary oedema; consider albumin rescue', why: 'More than 250 mL/kg in 24 hours (Ivy index; WSACS)',
      when: (a) => { const g = n(a, FLUID, 'fluid_given'), w = weightOf(a); return g != null && w != null && g / w > 250 && (hoursOf(a) ?? 0) <= 24; } },
    { domain: 'Surgical / wound management', text: 'Below the major-burn threshold: oral fluids, no formal IV resuscitation unless there are other injuries, vomiting or pigmented urine', why: BASIS,
      when: (a) => tbsaOf(a) != null && !majorBurn(a, yrs) && !pigment(a) && !healed(a) },

    // Electrical and chemical
    { domain: 'Investigations', kind: 'investigation', priority: 'urgent', text: 'Electrical-injury work-up: ECG on arrival, CK, potassium, creatinine and urine for myoglobin', why: 'Electrical injury', when: electrical },
    { domain: 'Surgical / wound management', priority: 'urgent', text: (a) => highVoltage(a) || has(a, AIR, 'ecg', 'Abnormal, arrhythmia or loss of consciousness')
      ? 'Continuous cardiac monitoring for at least 24 hours; hourly compartment checks'
      : has(a, AIR, 'ecg', 'Normal, no loss of consciousness') ? 'Low-voltage injury with a normal ECG and no loss of consciousness: cardiac monitoring is not needed'
        : 'ECG now: monitor if it is abnormal or there was loss of consciousness', why: BASIS, when: electrical },
    { domain: 'Surgical / wound management', priority: 'urgent', text: 'IV crystalloid titrated to a urine output of about 1–1.5 mL/kg/h (adults about 75–100 mL/h) until the urine is clear of pigment; urinary catheter; CK, potassium and creatinine; hourly compartment checks', why: 'Myoglobinuria — fluids are needed whatever the burn size (ABLS 2018)',
      when: (a) => pigment(a) && !resuscitating(a, yrs) },
    { domain: 'Surgical / wound management', priority: 'urgent', text: 'Fasciotomy now; debride dead muscle; second look in 24–48 hours', why: 'Compartment syndrome', when: (a) => has(a, AIR, 'compartments', 'Tense, or pain on passive stretch') },
    { domain: 'Surgical / wound management', priority: 'urgent', text: 'Irrigate with copious water (at least 30–60 minutes; longer for alkali) until skin pH is neutral; identify the agent; calcium gluconate gel / infiltration for hydrofluoric acid with calcium and ECG monitoring', why: 'Chemical burn (ISBI 2016)', when: chemical },

    // First aid and wound care
    { domain: 'Surgical / wound management', text: 'Wash off all applied substances with water and mild soap; swab for culture; no further traditional preparations', why: 'Harmful substances applied to the burn', when: (a) => list(a, BURN, 'applied').length > 0 },
    { domain: 'Surgical / wound management', text: 'Cool the burn with running water for 20 minutes (helps up to 3 hours after the burn) while keeping the patient warm', why: 'No first aid (ISBI 2016; ANZBA)',
      when: (a) => has(a, BURN, 'first_aid', 'None') && (hoursOf(a) ?? 99) <= 3 },
    { domain: 'Surgical / wound management', text: 'Redness only (first degree): moisturiser or aloe vera, no dressing needed; heals in about a week', why: `Superficial burn (${BASIS})`, when: (a) => depths(a).includes(DEPTHS[0]) },
    { domain: 'Surgical / wound management', text: 'Partial-thickness areas: clean with water or saline, remove loose skin and large or tense blisters, non-stick dressing (paraffin gauze or silicone) with absorbent padding; change every 2–3 days, sooner if wet', why: `Partial-thickness burn (${BASIS})`,
      when: (a) => depths(a).some(d => /partial/.test(d)) && !healed(a) },
    { domain: 'Surgical / wound management', text: 'Deep partial and full-thickness areas: a topical antimicrobial (silver sulfadiazine cream, a silver dressing or medical honey) until excision and grafting; change daily if cream', why: `Deep burn (${BASIS})`, when: (a) => deep(a) && !healed(a) },
    { domain: 'Surgical / wound management', text: (a) => {
      if (/sulf|sulph|co-?trimoxazole|septrin/i.test(String(ans(a, PT, 'allergies') || ''))) return 'Sulfonamide allergy recorded: no silver sulfadiazine; use a silver dressing or medical honey';
      if (yrs == null) return 'Record the age before silver sulfadiazine (not under 2 months); meanwhile a silver dressing or medical honey';
      if (yrs < 1) return 'Under 1 year: no silver sulfadiazine under 2 months of age (kernicterus risk) — confirm the age in months, otherwise a silver dressing or medical honey';
      if (pregnant(a)) return 'Pregnant or possibly pregnant: avoid silver sulfadiazine near term; prefer a silver dressing or medical honey';
      return 'Silver sulfadiazine 1% cream, a 3–5 mm layer, topical, once daily — deep areas only, not the face; check the kidneys on large burns';
    }, why: `Deep burn: topical antimicrobial until excision (${BASIS})`, when: (a) => deep(a) && !healed(a) },
    { domain: 'Surgical / wound management', text: 'Face: clean twice daily and keep moist with paraffin or an antibiotic ointment, no dressing; eyes checked with fluorescein if the lids are burned', why: `Facial burn (${BASIS})`,
      when: (a) => special(a).some(s => /^(Face|Eyes|Ears)/.test(s)) && !healed(a) },

    // Infection
    { domain: 'Infection control and antimicrobials', text: 'No prophylactic systemic antibiotics for burns; topical antimicrobial dressings; systemic antibiotics only for documented infection', why: 'Prophylactic systemic antibiotics do not prevent burn wound infection (ISBI 2016)',
      when: (a) => has(a, CARE, 'wound_infection', INFECTION[0]) },
    { domain: 'Infection control and antimicrobials', text: 'Systemic antibiotics for burn wound cellulitis by the local antibiogram, narrowed by culture; mark the edge of the redness; dressing changes daily', why: 'Burn wound infection: treat it; antibiotics do not prevent it (ISBI 2018)', when: cellulitis },
    { domain: 'Infection control and antimicrobials', priority: 'urgent', text: 'IV antibiotics now by the burns-unit antibiogram (cover Staphylococcus and Pseudomonas — e.g. piperacillin-tazobactam 4.5 g 6-hourly ± vancomycin for MRSA), narrowed by culture; surgical review today for excision of infected tissue; sepsis bundle if criteria are met', why: 'Invasive burn wound infection (ISBI 2018; ABA 2007)', when: invasive },
    { domain: 'Investigations', kind: 'investigation', text: 'Wound swab and tissue culture; FBC and CRP', why: 'Burn wound cellulitis', when: cellulitis },
    { domain: 'Investigations', kind: 'investigation', priority: 'urgent', text: 'Blood cultures, wound swab and tissue biopsy for culture, FBC, CRP, lactate', why: 'Invasive burn wound infection', when: invasive },
    { domain: 'Infection control and antimicrobials', text: (a) => has(a, PT, 'tetanus', 'Never immunised')
      ? 'Tetanus toxoid 0.5 mL IM now and start the primary course; add human tetanus immunoglobulin for a deep or contaminated burn'
      : 'Tetanus toxoid 0.5 mL IM now (burns are tetanus-prone)', why: 'Tetanus-prone wound', when: (a) => ['Not up to date or not known', 'Never immunised'].includes(ans(a, PT, 'tetanus')) },

    // Investigations
    { domain: 'Investigations', kind: 'investigation', priority: 'urgent', text: 'Arterial blood gas with carboxyhaemoglobin and lactate; chest X-ray; bronchoscopy where available', why: 'Suspected / confirmed inhalation injury (ISBI 2016)', when: inhalation },
    { domain: 'Investigations', kind: 'investigation', text: 'Full blood count, urea, electrolytes and creatinine, glucose, group and save', why: 'Major burn baseline',
      when: (a) => majorBurn(a, yrs) && (n(a, FLUID, 'hb') == null || n(a, FLUID, 'creat') == null) },

    // Grafting
    { domain: 'Surgical / wound management', text: 'Plan early excision and autografting of the deep areas once resuscitated — within the first week', why: 'Deep burn not expected to heal within 3 weeks (ISBI 2016; Ong 2006; Deitch 1983)',
      when: (a) => has(a, BURN, 'healing_expected', 'Not within 3 weeks (deep dermal or full thickness)') || has(a, CARE, 'surgery', 'Early excision and grafting (first week)') },
    { domain: 'Surgical / wound management', text: 'Re-assess depth at 48–72 hours and again at day 10; graft areas that will not be healed by about 3 weeks', why: 'Indeterminate depth (ISBI 2016)',
      when: (a) => ['In 2–3 weeks', 'Not yet clear — reassess at 48–72 hours'].includes(ans(a, BURN, 'healing_expected')) },
    { domain: 'Surgical / wound management', text: 'Not healed by about 3 weeks: excise and split-skin graft the remaining raw areas once the bed is clean', why: 'Burns open beyond 3 weeks scar badly (Deitch 1983; ISBI 2016)', when: (a) => has(a, BURN, 'trajectory', 'Not healed by about 3 weeks') },
    { domain: 'Surgical / wound management', text: 'Sheet (unmeshed) autograft for the hands, face and over major joints; splint in the anti-contracture position', why: 'Functional / aesthetic areas (ISBI 2016)',
      when: (a) => deep(a) && special(a).some(s => /^(Face|Hands|Over a major joint)/.test(s)) },

    // Referral and safeguarding
    { domain: 'Follow-up and safety-netting', text: (a) => `Manage in the burns unit under a burns consultant (or refer to the nearest burns centre): ${burnsUnitReasons(a, yrs).join('; ')}`, why: 'ABA burn-centre referral criteria (burnCareService.determineDisposition)',
      when: (a) => burnsUnitReasons(a, yrs).length > 0 },
    { domain: 'Follow-up and safety-netting', priority: 'urgent', text: 'Record the age: a child or older adult meets the burns-unit criteria at a smaller burn', why: 'Age not recorded', when: (a) => yrs == null && (tbsaOf(a) ?? 0) >= 5 },
    { referrals: refer(UNIT.socialWork, 'urgent'), domain: 'Psychological and social care', priority: 'urgent', text: (a) => `Document the history verbatim, a body map and photographs; hospital safeguarding / child-protection lead and social work today; do not discharge until a safe plan is agreed (alerting features: ${naiFeatures(a).join('; ').toLowerCase()})`, why: 'NICE CG89 — suspect maltreatment',
      when: (a) => naiFeatures(a).length > 0 },
    { domain: 'Investigations', kind: 'investigation', priority: 'urgent', text: 'Skeletal survey (and neuroimaging per the local child-protection protocol)', why: 'Suspected maltreatment in a child under 2 (NICE CG89)', when: (a) => yrs != null && yrs < 2 && naiFeatures(a).length > 0 },
    { referrals: refer(UNIT.psychiatry, 'emergency'), domain: 'Psychological and social care', priority: 'urgent', text: 'Psychiatry today: suicide-risk assessment, observation level and a safety plan', why: 'Self-inflicted burn', when: (a) => has(a, BURN, 'intent', 'Self-inflicted') },
    { referrals: refer(UNIT.socialWork, 'urgent'), domain: 'Psychological and social care', text: 'Document the injury (body map, photographs), inform the police per hospital policy, social work and gender-based-violence support where relevant', why: 'Assault burn', when: (a) => has(a, BURN, 'intent', 'Assault (including acid attack)') },

    // Nutrition and metabolic
    { domain: 'Nutrition', priority: 'urgent', text: 'While the major burn is being resuscitated (first 48 hours) fluids follow the IV resuscitation plan; the daily drinking target below starts once resuscitation ends and drinking is established', why: `Major burn in the resuscitation phase (${ATLS})`,
      when: (a) => resuscitating(a, yrs) },
    { referrals: refer(UNIT.dietetics, 'urgent'), domain: 'Nutrition', text: 'Enteral feeding within 24 hours of a major burn (nasogastric if eating is not enough); the dietitian plans the feed and recalculates as the burn heals', why: 'Burn hypermetabolism (ISBI 2016; ESPEN 2013 burns)', when: (a) => majorBurn(a, yrs) },
    { domain: 'Nutrition', text: 'Major burn: protein 1.5–2 g/kg/day in adults (higher in children); trace elements (copper, selenium, zinc) for burns over 20% TBSA', why: 'ESPEN 2013 endorsed burns recommendations', when: (a) => majorBurn(a, yrs) },
    { domain: 'Comorbidity and metabolic optimisation', text: 'Stress-ulcer prophylaxis while feeding is not established', why: 'Major burn (ISBI 2016)', when: (a) => majorBurn(a, yrs) && !healed(a) },
    { domain: 'Comorbidity and metabolic optimisation', text: 'Consider anabolic / anti-catabolic therapy with the consultant: oxandrolone, and propranolol in children, for very large burns', why: 'Burns of about 40% TBSA or more (ISBI 2016; Herndon 2001)', when: (a) => (tbsaOf(a) ?? 0) >= 40 },
    { domain: 'Comorbidity and metabolic optimisation', text: 'Glycaemic control: capillary glucose 4–6 hourly; target 6–10 mmol/L', when: (a) => hasDm(a) || (n(a, FLUID, 'glucose') ?? 0) > 11.1 },
    { domain: 'Comorbidity and metabolic optimisation', text: 'Burned during a fit: review the epilepsy treatment and adherence; fire and cooking safety', when: (a) => history(a).includes('Epilepsy (burned during a fit)') },
    { domain: 'Comorbidity and metabolic optimisation', text: 'Kidney disease: renally adjusted doses; avoid NSAIDs; check creatinine daily during resuscitation', when: ckd },

    // VTE, pain
    { domain: 'VTE prophylaxis', text: 'No anti-embolism stockings over burned legs or feet — mechanical prophylaxis on an unburned leg only, or a foot pump', why: 'NICE NG89', when: legsBurned },
    { domain: 'Analgesia and comfort', text: 'Strong pain relief before each dressing change (an opioid for large burns, as prescribed); atraumatic dressings', why: `Dressing-change pain (${BASIS})`, when: (a) => !healed(a) },

    // Rehabilitation and scars
    { referrals: refer(UNIT.physio, 'urgent'), domain: 'Rehabilitation and function', text: 'Anti-contracture positioning (neck extended, shoulders abducted, elbows and knees extended, ankles at 90 degrees, hands in the safe position) and splints from day 1; daily physiotherapy', why: 'Contracture prevention (ISBI 2016)',
      when: (a) => deep(a) || special(a).some(s => /^(Hands|Over a major joint|Face)/.test(s)) },
    { domain: 'Rehabilitation and function', text: 'Pressure garment about 23 hours a day until the scar matures (often 12–18 months), silicone gel or sheet, massage with moisturiser; intralesional steroid or laser for resistant areas', why: 'Hypertrophic burn scar (ISBI 2018)',
      when: (a) => has(a, CARE, 'scar', 'Raised, red, firm or itchy (hypertrophic)') },
    { domain: 'Rehabilitation and function', text: 'Stretching, serial splinting and therapy now; surgical release (Z-plasty, graft or flap) if established or limiting function', why: 'Burn contracture (ISBI 2018)', when: (a) => has(a, CARE, 'scar', 'Tight across a joint (contracture)') },
    { domain: 'Investigations', kind: 'investigation', priority: 'urgent', text: 'Biopsy the chronic ulcer in the burn scar (edge and base) to exclude squamous cell carcinoma (Marjolin ulcer)', why: 'Unstable burn scar', when: (a) => has(a, CARE, 'scar', 'Breaks down or ulcerates (unstable scar)') },
    { domain: 'Rehabilitation and function', text: 'Low-cost pressure: locally sewn garments from measured elastic fabric, tubular elastic bandage, or self-adhesive bandage under supervision', why: 'Pressure garment not available or affordable', when: (a) => has(a, CARE, 'garment', 'Needed but not available or affordable') },

    // Counselling and follow-up
    { domain: 'Counselling, education and consent', text: 'Dressings: keep the dressing clean and dry; come back on the day given for the next change, sooner if it gets wet, smells or leaks', why: BASIS, when: (a) => !healed(a) },
    { domain: 'Counselling, education and consent', text: 'Movement: move the burned joints through their full range several times a day, even when sore, so the skin does not tighten', why: BASIS },
    { domain: 'Counselling, education and consent', text: 'Healed skin: moisturise twice a day and keep it out of the sun for at least a year (clothing, hat, SPF 50+); it may itch for months', why: BASIS },
    { domain: 'Counselling, education and consent', text: 'Prevent another burn: safe cooking (raised stove, pot handles turned in, children out of the kitchen), safe storage of fuel and chemicals, safe wiring', why: 'WHO burns fact sheet' },
    { domain: 'Follow-up and safety-netting', text: 'Dressing change at 2–3 days and reassess the depth (it declares itself by 48–72 hours); review at 10–14 days — areas not healed by about 3 weeks need grafting', why: BASIS, when: (a) => !healed(a) },
    { domain: 'Follow-up and safety-netting', text: 'Come the same day for fever or shivering, spreading redness, a bad smell, a dressing soaked through, or a child who is drowsy, vomiting or not drinking' },
  ];
};

// ── patient handout (plain words; English, Igbo, Pidgin) ───────────────────────────────

export function burnsHandout(a: Answers, age: AgeProfile, lang: HandoutLang = 'en'): ConditionHandout | null {
  if (!mech(a) || tbsaOf(a) == null) return null;
  const T = handoutT(lang);
  const kid = age.under16;
  const you = kid ? 'your child' : 'you';
  const your = kid ? 'your child\'s' : 'your';
  const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
  const heal = String(ans(a, BURN, 'healing_expected') || '');
  const surgery = String(ans(a, CARE, 'surgery') || '');
  const sections: ConditionHandout['sections'] = [];
  const burn: string[] = [
    heal === 'Within 2 weeks' ? 'We expect this burn to heal within about 2 weeks.'
      : heal === 'In 2–3 weeks' ? 'We expect this burn to heal in 2 to 3 weeks.'
      : heal.startsWith('Not within 3 weeks') ? 'Parts of this burn are deep and will not heal on their own within 3 weeks.'
      : 'A burn shows how deep it is after 2 to 3 days, so we will check it again then.',
    'Any part not healed by about 3 weeks needs a skin graft (thin skin taken from another part of the body), or it will scar badly.',
  ];
  if (/graft/i.test(surgery)) burn.push(`A skin graft operation is planned for ${your} burn.`);
  if (/^Flap/.test(surgery)) burn.push('An operation to cover the deep part with a flap of healthy tissue is planned.');
  sections.push({ title: T(kid ? 'Your child\'s burn' : 'Your burn'), lines: burn.map(l => T(l)) });
  if (!healed(a)) {
    const dress: string[] = [
      'Keep the dressing clean and dry.',
      'Come back on the day we give you for the next dressing — sooner if it gets wet, smells or leaks.',
      `${cap(you)} will get pain medicine before each dressing change.`,
      'Do not put toothpaste, palm oil, raw egg, home honey, herbs, kerosene, petrol or dung on the burn.',
    ];
    if (special(a).some(s => /^(Face|Eyes|Ears)/.test(s))) dress.push('The face has no dressing: clean it twice a day and keep it moist with the ointment we give you.');
    sections.push({ title: T('Dressings'), lines: dress.map(l => T(l)) });
  }
  const move: string[] = [`Move every burned joint all the way, several times a day, even when it is sore. This stops the skin getting tight.`];
  if (deep(a) || special(a).some(s => /^(Hands|Over a major joint|Face)/.test(s))) move.push(`Wear the splints as the therapist shows you, and keep ${your} body in the positions they teach.`);
  sections.push({ title: T('Keep moving'), lines: move.map(l => T(l)) });
  sections.push({ title: T('Healed skin, itching and the sun'), lines: [
    'Rub moisturiser into the healed skin twice a day.',
    'The healed skin may itch for months. This is normal; the moisturiser helps.',
    `Keep the healed skin out of the sun for at least a year: cover it with clothes and a hat, and use sun cream (SPF 50 or more).`,
  ].map(l => T(l)) });
  const scar = String(ans(a, CARE, 'scar') || '');
  if (scar === 'Raised, red, firm or itchy (hypertrophic)') {
    const s = [
      'The scar is thick and raised. Pressure, silicone and massage help it flatten.',
      `Wear the pressure garment about 23 hours a day — take it off only to wash. This often goes on for 12 to 18 months, until the scar is soft and pale.`,
      'Use the silicone gel or sheet as shown, and massage the scar with moisturiser every day.',
    ];
    if (has(a, CARE, 'garment', 'Needed but not available or affordable')) s.push('If a ready-made garment costs too much, ask us about a garment sewn locally from elastic fabric, or an elastic bandage.');
    sections.push({ title: T('The scar'), lines: s.map(l => T(l)) });
  } else if (scar === 'Tight across a joint (contracture)') {
    sections.push({ title: T('The scar'), lines: [
      'The scar is pulling a joint tight. Stretching, splints and therapy are needed now.',
      'If it stays tight or stops the joint working, an operation can release it.',
    ].map(l => T(l)) });
  } else if (scar === 'Breaks down or ulcerates (unstable scar)') {
    sections.push({ title: T('The scar'), lines: [T('A scar that keeps breaking open needs a small sample (biopsy) to check it. Please keep this appointment.')] });
  }
  const food: string[] = ['Eat a protein food at every meal: eggs, fish, beans, chicken, milk, groundnut. A burn uses up a lot of energy.'];
  if (majorBurn(a, age.ageYears)) food.push(`A large burn needs extra food. If ${you} cannot eat enough, a feeding tube through the nose may be used.`);
  if (hasDm(a)) food.push('Take your diabetes medicines and keep your sugar under control.');
  sections.push({ title: T('Eat well'), lines: food.map(l => T(l)) });
  const safe = [
    'Cook on a raised stove, not on the floor. Turn pot handles inwards.',
    'Keep children out of the kitchen while cooking.',
    'Store kerosene, petrol, gas and chemicals safely, away from children and fire.',
    'Use safe electrical wiring — no naked wires.',
  ];
  if (history(a).includes('Epilepsy (burned during a fit)')) safe.unshift('Take the epilepsy medicine every day, without missing doses, and take extra care near fire and when cooking.');
  sections.push({ title: T('Prevent another burn at home'), lines: safe.map(l => T(l)) });
  const back = [
    'Fever or shivering.',
    'Redness spreading around the burn.',
    'A bad smell from the burn.',
    'The dressing soaked through.',
  ];
  if (kid) back.push('Your child is drowsy, vomiting or not drinking.');
  sections.push({ title: T('Come back the same day if'), lines: back.map(l => T(l)) });
  return finishHandout({ title: T(kid ? 'Looking after your child\'s burn' : 'Looking after your burn'), sections }, lang);
}

// ── the condition ────────────────────────────────────────────────────────

const MECH_WORD = (m: string) => m.startsWith('Scald') ? 'Scald' : m.startsWith('Contact') ? 'Contact' : m.startsWith('Flash') ? 'Flash'
  : m.startsWith('Electrical — high') ? 'High-voltage electrical' : m.startsWith('Electrical') ? 'Low-voltage electrical'
    : m.startsWith('Chemical') ? 'Chemical' : m.startsWith('Radiation') ? 'Radiation' : m;

export const BURNS_REFS = [
  'ISBI Practice Guidelines for Burn Care, Part 1 (Burns 2016;42:953-1021) and Part 2 (Burns 2018;44:1617-706)',
  'American College of Surgeons — ATLS, 10th edition (2018): thermal injuries',
  'American Burn Association — Advanced Burn Life Support (2018); burn-centre referral criteria',
  'Osler T et al. Simplified estimates of the probability of death after burn injuries (revised Baux). J Trauma 2010;68:690-7',
  'Tobiasen J et al. The abbreviated burn severity index. Ann Emerg Med 1982;11:260-2',
  'Greenhalgh DG et al. ABA consensus conference to define sepsis and infection in burns. J Burn Care Res 2007;28:776-90',
  'ESPEN endorsed recommendations: nutritional therapy in major burns (Clin Nutr 2013)',
  'NICE CG89 — Child maltreatment: when to suspect maltreatment in under 18s (2009, updated 2017)',
  'NICE NG89 — Venous thromboembolism in over 16s (2018, updated 2019)',
];

export const BURNS_DEF: ConditionReviewDef = {
  id: BURNS_ID,
  title: 'Burns review',
  short: 'Burns',
  icon: '🔥',
  subtitle: 'Airway first · %TBSA and depth · ATLS fluids from the time of the burn · dressings by depth · ISBI 2016 / 2018',
  description: 'Burns at any age: airway and inhalation, escharotomy, electrical and chemical injury, %TBSA and depth, special areas, ATLS resuscitation fluids and urine targets (child maintenance added), revised Baux and ABSI, dressings by depth, infection, grafting, burns-unit referral, safeguarding and scars — with nutrition, hydration and DVT prophylaxis built in.',
  sections: () => burnsSections(),
  scores: (age) => burnsScores(age),
  flags: (age) => burnsFlags(age),
  plan: (age) => burnsPlan(age),
  healingChart: true,
  references: BURNS_REFS,
  confirmed: 'Content confirmed by the owner (30 Dec 2026). Suggestions only: the clinician examines, decides and signs.',
  counselling: [
    'What the burn depth means and how long it takes to heal', 'Dressings and keeping them clean and dry', 'Why skin grafting may be needed',
    'Moving the burned joints and wearing splints', 'Scars, pressure garments, silicone and sun protection', 'Food and protein for healing',
    'Preventing another burn at home', 'Warning signs that need a same-day visit',
  ],
  diagnosis: (a) => {
    const m = mech(a), t = tbsaOf(a);
    if (!m || t == null) return null;
    const ft = ftOf(a) ?? 0;
    const parts = [`${MECH_WORD(m)} ${chemical(a) ? 'burn (corrosion)' : 'burn'}, ${t}% TBSA${ft ? ` (${ft}% full thickness)` : ''}`];
    const sp = special(a);
    if (sp.length) parts.push(sp.map(s => s.replace(/ \(.*\)$/, '')).join(', ').toLowerCase());
    if (inhalation(a)) parts.push(`${has(a, AIR, 'inhalation', 'Confirmed (bronchoscopy, or intubated for it)') ? 'confirmed' : 'suspected'} inhalation injury`);
    const h = hoursOf(a);
    if (h != null) parts.push(h < 72 ? `${h} h after the burn` : `day ${Math.floor(h / 24)}`);
    if (invasive(a)) parts.push('invasive wound infection');
    else if (cellulitis(a)) parts.push('burn wound cellulitis');
    parts.push(`ICD-10 ${extentCode(t, ft, chemical(a))}`);
    return parts.join('; ');
  },
  infection: (a): InfectionKind | null => (invasive(a) ? 'burn_invasive' : cellulitis(a) ? 'burn' : null),
  pain: (a): PainSeverity | null => {
    const p = Math.max(n(a, CARE, 'pain') ?? -1, n(a, CARE, 'pain_dressing') ?? -1);
    return p < 0 ? null : p >= 7 ? 'severe' : p >= 4 ? 'moderate' : 'mild';
  },
  allergies: (a) => String(ans(a, PT, 'allergies') || ''),
  comorbidityText: (a) => [hasDm(a) ? 'diabetes' : '', ckd(a) ? 'CKD' : '', history(a).includes('Sickle cell disease') ? 'sickle cell' : '', history(a).includes('Heart failure') ? 'heart failure' : '', pregnant(a) ? 'pregnant' : ''].filter(Boolean).join(' '),
  nutrition: (a) => {
    const t = tbsaOf(a), h = hoursOf(a), temp = n(a, RED, 'temp');
    return {
      diabetes: hasDm(a),
      ckd: ckd(a),
      heartFailure: history(a).includes('Heart failure'),
      sepsis: invasive(a),
      stress: (t ?? 0) > 0 ? 'burns' : 'none',
      tbsaPct: t,
      daysSinceInjury: h != null ? Math.floor(h / 24) : null,
      ...(temp != null ? { tMaxC: temp } : {}),
      ventilated: has(a, AIR, 'airway', 'Intubated'),
      exudate: (t ?? 0) >= 15 ? 'high' : deep(a) ? 'moderate' : 'low',
      labs: {
        ...(n(a, FLUID, 'creat') !== null ? { creatinineUmolL: n(a, FLUID, 'creat') } : {}),
        ...(n(a, FLUID, 'glucose') !== null ? { glucoseMmolL: n(a, FLUID, 'glucose') } : {}),
        ...(n(a, FLUID, 'k') !== null ? { kMmolL: n(a, FLUID, 'k') } : {}),
        ...(n(a, FLUID, 'hb') !== null ? { hbGL: n(a, FLUID, 'hb')! * 10 } : {}),
      },
    };
  },
  nilByMouth: (a) => has(a, AIR, 'airway', 'Intubated') || has(a, 'nutrition', 'intake', 'Nil by mouth / tube fed'),
  bleedingRisk: () => false,
  vteFloor: (a): { band: VteBand; why: string } | null => (majorBurn(a, null) && !healed(a) ? { band: 'high', why: 'a major burn (ISBI 2016)' } : null),
  handout: (a, age, lang) => burnsHandout(a, age, lang),
  handoutLangs: HANDOUT_LANGS,
  differentials: (age): Differential[] => [
    { id: 'nai', label: 'Non-accidental burn (maltreatment or neglect)', clue: 'story that does not fit, delay, immersion or patterned burns, other injuries', test: 'History from each carer separately, full examination, safeguarding lead (NICE CG89)', mustExclude: age.minor },
    { id: 'hidden_injury', label: 'Hidden injuries (blast, fall, road crash)', clue: 'explosion, jump from a burning building, shock out of proportion to the burn', test: 'ATLS primary and secondary survey; imaging as indicated', mustExclude: true },
    { id: 'deep_electrical', label: 'Deep muscle damage under a small electrical wound', clue: 'high voltage, entry and exit wounds, pigmented urine, tense compartments', test: 'CK, urine myoglobin, compartment checks' },
    { id: 'sjs_ten', label: 'Stevens–Johnson syndrome / toxic epidermal necrolysis', clue: 'skin peeling without a thermal injury, new medicine in the last 8 weeks, mouth or eye involvement', test: 'Drug history, mucosal examination, skin biopsy — use the SJS / TEN review' },
    { id: 'ssss', label: 'Staphylococcal scalded skin syndrome (child)', clue: 'young child, fever, widespread tender peeling, no mucosal involvement', test: 'Swabs from the nose, throat and any focus; skin biopsy if unsure' },
    { id: 'nsti', label: 'Necrotising soft-tissue infection in or around the burn', clue: 'pain out of proportion, rapidly spreading, grey tissue, crepitus, unwell', test: 'LRINEC bloods; surgical exploration' },
  ],
  bundle: (): BundleItem[] => [
    { id: 'chart', label: 'Burn drawn on the Lund–Browder chart (Burns page) and photographed', why: 'the %TBSA sets the fluids and the referral' },
    { id: 'io_chart', label: 'Hourly fluid input and urine output chart started', when: (a) => (tbsaOf(a) ?? 0) >= 10, urgent: true },
    { id: 'feeding', label: 'Feeding started within 24 hours (nasogastric if eating is not enough)', when: (a) => (tbsaOf(a) ?? 0) >= 15 },
    { id: 'positioning', label: 'Anti-contracture positioning and splints from day 1', when: deep },
    { id: 'physio', label: 'Physiotherapy started: burned joints moved daily' },
    { id: 'eyes', label: 'Eyes stained with fluorescein', when: (a) => special(a).some(s => /^(Face|Eyes)/.test(s)) },
    { id: 'analgesia_before', label: 'Analgesia given before each dressing change' },
    { id: 'burns_unit', label: 'Burns unit or burns centre consulted', when: (a) => burnsUnitReasons(a, null).length > 0, urgent: true },
  ],
};
