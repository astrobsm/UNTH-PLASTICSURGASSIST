/**
 * Sickle cell leg ulcer review — a variant of the wound care review
 * (kind 'wound_review', procedureId 'scd_ulcer'), so it saves, signs, prints
 * and feeds the tracked plan exactly as the wound review does, and the
 * Measurements section keeps the Wound Monitor's photograph tracer.
 *
 * Built from the unit's sickle cell leg ulcer protocol v1.0 (see
 * ../scdUlcer/rules.ts). The order is the protocol's: red flags first, then
 * the assessment form (section 5), the evaluation pathway (6), the treatment
 * plan (7), monitoring (8), meals (9), fluids (10) and prevention (11). Each
 * plan line carries its evidence label in "why".
 */
import { ans, has, multi, n, note, num, sel, text } from './common';
import type { Answers, FlagRule, PlanRule, ScoreDef, TemplateSection } from './types';
import { infectionLevel, infectionScore, pushScore, woundSections } from './woundReview';
import { CLEANSER, COBAN, HERA_GEL, STOPAIN } from '../wound/unitFormulary';
import {
  LIMB_RED_FLAGS, SCD_PROTOCOL_VERSION, STATUS_RESPONSE, SYSTEMIC_RED_FLAGS, compressionAdvice, fluidTarget, kidneyStatusOf,
  nutritionTargets, numbersAllowed, progressStatus, redFlags, sizePrognosis, ulcerArea,
} from '../scdUlcer/rules';

export const SCD_ULCER_ID = 'scd_ulcer';
export const SCD_ULCER_TITLE = 'Sickle cell ulcer review';

const RF = 'scd_redflags', PT = 'scd_patient', W = 'wound_hx', MSR = 'measure', BED = 'bed', PERF = 'perfusion', TESTS = 'scd_tests', LIFE = 'scd_life', MX = 'manage';

const PYODERMA = 'Violaceous, undermined (? pyoderma gangrenosum)';
const COMPRESSION = ['None', 'Reduced (20–30 mmHg)', 'Strong multilayer (30–40 mmHg)'];

// ── sections ────────────────────────────────────────────────────────────

export const scdUlcerSections = (): TemplateSection[] => {
  const generic = woundSections();
  const pick = (id: string) => generic.find(s => s.id === id)!;
  const bed = pick(BED);
  const bedQs = bed.questions.map(q => q.id === 'edge'
    ? { ...q, options: [...(q.options || []), PYODERMA], redFlags: [...(q.redFlags || []), PYODERMA] }
    : q);
  const mx = pick(MX);
  return [
    {
      id: RF, title: 'Red flags — check first, at every visit',
      subtitle: 'If any is present, act on it today and stop routine planning until the clinician has responded.',
      questions: [
        num('temp', 'Temperature', '°C', { required: true }),
        num('sbp', 'Systolic blood pressure', 'mmHg'),
        num('rr', 'Respiratory rate', '/min'),
        num('spo2', 'Oxygen saturation', '%'),
        multi('systemic', 'Systemic findings', ['None', ...SYSTEMIC_RED_FLAGS], { required: true, redFlags: [...SYSTEMIC_RED_FLAGS] }),
        multi('limb', 'Limb and ulcer findings', ['None', ...LIMB_RED_FLAGS], { required: true, redFlags: [...LIMB_RED_FLAGS] }),
      ],
    },
    {
      id: PT, title: 'Patient and sickle cell disease',
      subtitle: 'Items marked required are needed before a full treatment plan. Use the hospital record, not a name, when sharing.',
      questions: [
        sel('pregnancy', 'Pregnancy or breastfeeding', ['Not pregnant or breastfeeding', 'Pregnant', 'Breastfeeding', 'Not applicable (male)'], { required: true, redFlags: ['Pregnant', 'Breastfeeding'] }),
        text('allergies', 'Allergies', { required: true, placeholder: 'None known, or list them (e.g. penicillin — rash)' }),
        sel('genotype', 'Genotype', ['HbSS', 'HbSC', 'HbSβ⁰-thalassaemia', 'HbSβ⁺-thalassaemia', 'Other', 'Unknown']),
        num('baseline_hb', 'Usual (steady-state) haemoglobin', 'g/dL'),
        sel('g6pd', 'G6PD status', ['Normal', 'Deficient', 'Unknown']),
        num('crises', 'Crises in the past year', ''),
        num('admissions', 'Admissions in the past year', ''),
        multi('history', 'Sickle cell complications', ['None', 'Acute chest syndrome', 'Stroke', 'Priapism', 'Pulmonary hypertension', 'Iron overload', 'Transfusion reaction / red-cell antibodies', 'Avascular necrosis']),
        sel('kidney', 'Kidney disease', ['No', 'Yes — CKD, eGFR below 60 or albuminuria', 'Unknown'], { required: true }),
        sel('heart', 'Heart failure', ['No', 'Yes', 'Unknown'], { required: true }),
        multi('fluid_limits', 'Reasons fluid may need limiting', ['None', 'Heart failure', 'Pulmonary hypertension with fluid overload', 'Advanced kidney disease or dialysis', 'Low sodium', 'Generalised oedema', 'Existing fluid restriction'], { required: true }),
        sel('ph_screen', 'Pulmonary hypertension screening', ['Echocardiogram done', 'Not screened']),
        sel('hydroxyurea', 'Hydroxyurea', ['Not on hydroxyurea', 'On hydroxyurea — stable dose', 'Started or dose increased before the ulcer began or worsened'], { required: true, redFlags: ['Started or dose increased before the ulcer began or worsened'] }),
        text('hu_detail', 'Hydroxyurea dose, start date and last dose change', { showIf: { q: 'hydroxyurea', in: ['On hydroxyurea — stable dose', 'Started or dose increased before the ulcer began or worsened'] } }),
        note('meds', 'All medicines — prescribed, over-the-counter, herbal, painkillers', { required: true }),
        multi('risk_meds', 'Before any NSAID: present?', ['None', 'ACE inhibitor or ARB', 'Anticoagulant', 'Peptic ulcer', 'Dehydration']),
        multi('transfusions', 'Transfusion history', ['None', 'Occasional', 'Regular / exchange programme', 'Reaction in the past']),
      ],
    },
    {
      id: W, title: 'Ulcer history',
      questions: [
        text('site', 'Site', { required: true, placeholder: 'e.g. medial malleolus' }),
        sel('side', 'Side', ['Left', 'Right', 'Both'], { required: true }),
        num('duration_wk', 'How long it has been open', 'weeks', { required: true }),
        sel('cause', 'How it started', ['Trauma', 'Insect bite', 'Scarification', 'Spontaneous', 'Unknown']),
        sel('episode', 'First ulcer or recurrence', ['First ulcer', 'Recurrence']),
        num('prev_ulcers', 'Number of previous ulcers', ''),
        num('n_ulcers', 'Ulcers present now', ''),
        note('other_ulcers', 'Other ulcers (site, size each)', { hint: 'This review measures the main ulcer; list any others here.' }),
        sel('trajectory', 'Since the last review', ['First review', 'Improving', 'Static', 'Deteriorating', 'Healed'], { required: true, redFlags: ['Deteriorating'] }),
        multi('prev_tx', 'Treatment so far', ['None', 'Saline / gauze', 'Honey', 'Silver', 'Iodine (povidone / cadexomer)', 'Hydrocolloid', 'Foam', 'Alginate / hydrofibre', 'Compression', 'Surgical debridement', 'Skin graft', 'Flap', 'Transfusion trial', 'Traditional / herbal applications']),
      ],
    },
    {
      id: MSR, title: 'Measurements',
      subtitle: 'Area = length × width in cm², the same method every time. Measure from a photograph (the Wound Monitor tracer) or with a ruler; photograph from the same distance with a ruler beside the ulcer.',
      questions: [
        num('length', 'Length', 'cm', { required: true }),
        num('width', 'Width (at right angles)', 'cm', { required: true }),
        num('depth', 'Depth', 'cm'),
        num('area', 'Area traced from the photograph', 'cm²', { hint: 'Recorded for the Wound Monitor; the protocol compares length × width' }),
        num('baseline_area', 'Length × width at the first visit', 'cm²', { hint: 'Filled from the Wound Monitor when the ulcer is tracked there' }),
        num('prev_area', 'Length × width at the previous visit', 'cm²'),
        num('weeks_since_first', 'Weeks since the first measurement', 'weeks'),
        text('undermining', 'Undermining (clock position and depth)'),
        sel('probe_bone', 'Probes to bone', ['No', 'Yes'], { required: true, redFlags: ['Yes'] }),
        sel('photo', 'Photograph taken', ['Yes', 'No']),
      ],
    },
    { ...bed, title: 'Wound bed, exudate and edge', questions: bedQs },
    { ...pick('infection'), title: 'Infection signs' },
    {
      id: PERF, title: 'Leg: circulation, veins and pain',
      questions: [
        sel('pulses', 'Foot pulses', ['Palpable', 'Reduced', 'Absent'], { redFlags: ['Absent'] }),
        sel('cap_refill', 'Capillary refill', ['Under 2 seconds', '2 seconds or more']),
        num('abpi_r', 'ABPI — right leg', '', { hint: 'Higher ankle pressure ÷ higher arm pressure' }),
        num('abpi_l', 'ABPI — left leg', ''),
        sel('oedema', 'Oedema', ['None', 'Pitting', 'Non-pitting']),
        sel('varicose', 'Varicose veins', ['None', 'Present']),
        sel('ankle', 'Ankle movement', ['Full', 'Reduced', 'Fixed']),
        sel('duplex', 'Venous duplex', ['Not done', 'No reflux', 'Superficial reflux', 'Deep reflux', 'Deep vein thrombosis']),
        num('pain_rest', 'Pain at rest', '/10', { required: true }),
        num('pain_dressing', 'Pain at dressing change', '/10', { required: true }),
        sel('pain_trend', 'Pain since the last visit', ['First visit', 'Better', 'Same', 'Worse'], { redFlags: ['Worse'] }),
      ],
    },
    {
      id: TESTS, title: 'Tests',
      subtitle: 'Leave blank what has not been done — it is recorded as "not provided", never assumed.',
      questions: [
        num('hb', 'Haemoglobin', 'g/dL'), num('retic', 'Reticulocytes', '%'), num('ldh', 'LDH', 'U/L'), num('bili', 'Bilirubin', 'µmol/L'),
        num('creat', 'Creatinine', 'µmol/L'), num('egfr', 'eGFR', 'mL/min/1.73m²'),
        sel('urine_alb', 'Urine albumin', ['Not done', 'Normal', 'Raised']),
        num('crp', 'CRP', 'mg/L'), num('esr', 'ESR', 'mm/h'), num('ferritin', 'Ferritin', 'µg/L'), num('glucose', 'Glucose', 'mmol/L'),
        num('hbf', 'HbF', '%'), num('zinc', 'Zinc', 'µmol/L'), num('vitd', 'Vitamin D', 'nmol/L'),
        sel('xray', 'X-ray of the limb', ['Not done', 'Normal', 'Changes of osteomyelitis']),
        sel('biopsy', 'Edge biopsy', ['Not done', 'Requested', 'Benign', 'Malignant', 'Vasculitis / specific infection']),
      ],
    },
    {
      id: LIFE, title: 'Food, fluids and daily life',
      questions: [
        num('usual_fluid', 'Usual fluid each day', 'L'),
        note('usual_food', 'Usual intake over 24 hours'),
        sel('appetite', 'Appetite', ['Good', 'Reduced', 'Poor']),
        text('food_budget', 'Food budget', { placeholder: 'e.g. ₦ per day or per week' }),
        sel('cooking', 'Cooking facilities', ['Own kitchen', 'Shared', 'Buys cooked food']),
        text('diet_rules', 'Religious or cultural food rules, dislikes'),
        text('work', 'Work'), num('standing', 'Hours standing a day', 'h'),
        sel('footwear', 'Footwear', ['Closed and well fitting', 'Open / sandals', 'Often barefoot']),
        sel('smoking', 'Smoking', ['Never', 'Former', 'Current']),
        sel('alcohol', 'Alcohol', ['None', 'Within limits', 'Harmful']),
        sel('mood', 'Mood', ['Good', 'Low', 'Very low']),
        sel('lost', 'School or income lost because of the ulcer', ['No', 'Yes']),
        num('distance', 'Distance to the clinic', 'km'),
        sel('dresser', 'Who changes the dressing', ['Self', 'Family', 'Clinic nurse', 'Primary health centre']),
      ],
    },
    {
      ...mx, title: 'Management today',
      questions: [
        ...mx.questions,
        sel('compression', 'Compression', COMPRESSION, { required: true }),
      ],
    },
  ];
};

// ── derived values ─────────────────────────────────────────────────────

const affectedAbpi = (a: Answers): number | null => {
  const side = ans(a, W, 'side');
  const r = n(a, PERF, 'abpi_r'), l = n(a, PERF, 'abpi_l');
  if (side === 'Right') return r;
  if (side === 'Left') return l;
  const both = [r, l].filter((x): x is number => x != null && x > 0);
  return both.length ? Math.min(...both) : null;
};
export const scdArea = (a: Answers) => ulcerArea(n(a, MSR, 'length'), n(a, MSR, 'width'));
const egfr = (a: Answers) => n(a, TESTS, 'egfr');
export const scdKidney = (a: Answers) => kidneyStatusOf(ans(a, PT, 'kidney'), egfr(a), has(a, TESTS, 'urine_alb', 'Raised'));
const weight = (a: Answers) => n(a, 'nutrition', 'weight');
const height = (a: Answers) => n(a, 'nutrition', 'height');
const fluidLimits = (a: Answers): string[] => {
  const out = ((ans(a, PT, 'fluid_limits') || []) as string[]).filter(x => x !== 'None');
  if (has(a, PT, 'heart', 'Yes') && !out.includes('Heart failure')) out.push('Heart failure');
  return out;
};
const sysFlags = (a: Answers) => ((ans(a, RF, 'systemic') || []) as string[]).filter(x => x !== 'None');
const limbFlags = (a: Answers) => ((ans(a, RF, 'limb') || []) as string[]).filter(x => x !== 'None');
const deep = (a: Answers) => (n(a, MSR, 'depth') ?? 0) >= 1 || has(a, MSR, 'probe_bone', 'Yes');

export const scdRedFlags = (a: Answers) => redFlags({
  tempC: n(a, RF, 'temp'), systolic: n(a, RF, 'sbp'), respRate: n(a, RF, 'rr'), spo2: n(a, RF, 'spo2'),
  systemic: sysFlags(a), limb: limbFlags(a), abpi: affectedAbpi(a), hb: n(a, TESTS, 'hb'), baselineHb: n(a, PT, 'baseline_hb'), deepUlcer: deep(a),
});

/**
 * The age is passed in: a child or a pregnant/breastfeeding patient gets the
 * all-ages engine's targets, marked for specialist confirmation.
 */
export const scdNutrition = (a: Answers, ageYears?: number | null, sex?: string | null) => nutritionTargets({
  sex: /^f/i.test(String(sex || '')) ? 'female' : /^m/i.test(String(sex || '')) ? 'male' : null,
  weightKg: weight(a), heightCm: height(a), ageYears, pregnancy: ans(a, PT, 'pregnancy'), kidney: scdKidney(a), egfr: egfr(a),
  littleIntakeOver5Days: has(a, 'nutrition', 'acute', 'Yes'), rapidMajorWeightLoss: has(a, 'nutrition', 'wt_loss', '> 10%'),
  ironOverload: has(a, PT, 'history', 'Iron overload'), g6pdDeficient: has(a, PT, 'g6pd', 'Deficient'),
});
export const scdFluid = (a: Answers, ageYears?: number | null) => fluidTarget({
  weightKg: weight(a), ageYears, pregnancy: ans(a, PT, 'pregnancy'), restrictionReasons: fluidLimits(a), usualLitres: n(a, LIFE, 'usual_fluid'),
});
export const scdProgress = (a: Answers) => progressStatus({
  firstArea: n(a, MSR, 'baseline_area'), previousArea: n(a, MSR, 'prev_area'), currentArea: scdArea(a),
  weeksSinceFirst: n(a, MSR, 'weeks_since_first'),
  painControlled: n(a, PERF, 'pain_rest') == null ? null : (n(a, PERF, 'pain_rest') as number) < 4,
  painWorse: has(a, PERF, 'pain_trend', 'Worse'),
  newInfection: ['spreading', 'systemic'].includes(infectionLevel(a) || '') || ((ans(a, 'infection', 'local_overt') || []) as string[]).some(x => x !== 'None'),
  anyRedFlag: scdRedFlags(a).length > 0,
});

// ── scores ──────────────────────────────────────────────────────────────

/** The template's age, for the score functions that need it (set by buildScdUlcerTemplate). */
const withAge = (ageYears: number | null) => ({
  nutrition: { id: 'scd_nutrition', label: 'Nutrition target', reference: 'Pressure-injury guidance, borrowed [General]; no validated SCD target exists',
    compute: (a: Answers) => {
      const t = scdNutrition(a, ageYears);
      if (t.withheld) return { value: 'No target', band: t.withheld, tone: 'warn' as const };
      if (!t.kcal) return null;
      return t.protein
        ? { value: `${t.kcal.low}–${t.kcal.high} kcal · ${t.protein.low}–${t.protein.high} g protein`, band: t.specialist ? `per day — ${t.specialist}` : 'per day [General]', tone: t.specialist ? 'warn' as const : 'info' as const, detail: `${t.kcal.arithmetic}; ${t.protein.arithmetic}` }
        : { value: `${t.kcal.low}–${t.kcal.high} kcal`, band: `no raised protein target (kidneys)${t.specialist ? ` — ${t.specialist}` : ''}`, tone: 'warn' as const, detail: t.kcal.arithmetic };
    } } as ScoreDef,
  fluid: { id: 'scd_fluid', label: 'Fluid target', reference: "Children's Hospital of Philadelphia table — consensus, not trials [General]",
    compute: (a: Answers) => {
      if (weight(a) == null && !fluidLimits(a).length && !ans(a, PT, 'pregnancy')) return null;
      const f = scdFluid(a, ageYears);
      if (!f.target) return { value: 'No target', band: f.withheld || '', tone: 'warn' as const };
      return { value: `${f.target.low}–${f.target.high} L/day`, band: `start at ${f.target.start} L (${f.target.cups250} cups of 250 mL)${f.target.specialist ? ` — ${f.target.specialist}` : ''}`, tone: f.target.specialist ? 'warn' as const : 'info' as const, detail: f.target.arithmetic };
    } } as ScoreDef,
});

export const scdAreaScore: ScoreDef = {
  id: 'scd_area', label: 'Ulcer size', reference: 'Area = length × width. Under 8 cm² or under 9 weeks: better odds of healing [SCD]',
  compute: (a) => {
    const area = scdArea(a);
    if (area == null) return null;
    const p = scdProgress(a);
    const parts = [
      p.fromFirst != null ? `${Math.abs(p.fromFirst)}% ${p.fromFirst >= 0 ? 'smaller' : 'larger'} than the first visit` : null,
      p.fromPrevious != null ? `${Math.abs(p.fromPrevious)}% ${p.fromPrevious >= 0 ? 'smaller' : 'larger'} than the previous visit` : null,
    ].filter(Boolean);
    const prog = sizePrognosis(area, n(a, W, 'duration_wk'));
    return {
      value: `${area} cm²`,
      band: parts.join('; ') || 'Baseline',
      tone: p.fromFirst != null && p.fromFirst < 0 ? 'danger' : prog?.better === false ? 'warn' : 'info',
      detail: `${n(a, MSR, 'length')} × ${n(a, MSR, 'width')} = ${area} cm²${prog ? `. ${prog.text}` : ''}`,
    };
  },
};

export const scdCompressionScore: ScoreDef = {
  id: 'scd_abpi', label: 'Compression (ABPI)', reference: 'Protocol ABPI table [General]',
  compute: (a) => {
    if (!ans(a, W, 'side') && n(a, PERF, 'abpi_r') == null && n(a, PERF, 'abpi_l') == null) return null;
    const c = compressionAdvice(affectedAbpi(a));
    return { value: affectedAbpi(a) ?? 'not measured', band: c.text, tone: c.tone };
  },
};

export const scdStatusScore: ScoreDef = {
  id: 'scd_status', label: 'Progress', reference: '40% at 4 weeks is a venous-ulcer rule of thumb, not an SCD standard [General]',
  compute: (a) => {
    if (scdArea(a) == null && !scdRedFlags(a).length) return null;
    const p = scdProgress(a);
    return { value: p.status.toUpperCase(), band: `${STATUS_RESPONSE[p.status]} — ${p.reasons.join('; ')}`, tone: p.status === 'green' ? 'ok' : p.status === 'amber' ? 'warn' : 'danger' };
  },
};

export const scdScores = (ageYears: number | null): ScoreDef[] => {
  const x = withAge(ageYears);
  return [scdStatusScore, scdAreaScore, scdCompressionScore, infectionScore, pushScore, x.nutrition, x.fluid];
};

// ── flags ──────────────────────────────────────────────────────────────

export const scdFlags = (ageYears: number | null): FlagRule[] => {
  const flags: FlagRule[] = [];
  // One urgent flag per red-flag row of the protocol (section 4).
  flags.push({
    severity: 'urgent',
    text: 'RED FLAG present — act today and pause routine planning until the clinician has responded (see the red-flag findings)',
    when: (a) => scdRedFlags(a).length > 0,
  });
  for (const [key, label] of [
    ['sepsis', 'Possible sepsis — urgent medical assessment (functional asplenia raises the risk)'],
    ['necrotising', 'Possible necrotising infection — emergency surgical review'],
    ['vascular referral', 'Critical ischaemia (cold/pale/blue foot, rest pain, gangrene or ABPI below 0.5) — urgent vascular referral; NO compression'],
    ['deep vein thrombosis', 'New one-sided swelling or calf pain — assess for DVT before compressing'],
    ['acute chest', 'Chest pain, breathlessness or low SpO₂ — emergency assessment for acute chest syndrome or pulmonary embolism'],
    ['stroke', 'New neurological signs — emergency stroke pathway'],
    ['Emergency care', 'Priapism over 2 hours or severe uncontrolled crisis — emergency care'],
    ['haematology', 'Symptomatic anaemia or Hb 2 g/dL or more below baseline — same-day haematology advice'],
    ['osteomyelitis', 'Exposed bone, or fever with a deep ulcer — same-day assessment for osteomyelitis'],
    ['biopsy', 'Raised, fungating or easily bleeding edge — urgent biopsy pathway'],
  ] as const) {
    flags.push({ severity: 'urgent', text: label, when: (a) => scdRedFlags(a).some(f => f.action.includes(key)) });
  }
  flags.push(
    { severity: 'urgent', text: 'Compression chosen but the ABPI forbids it — remove or reduce it (see the ABPI table)', when: (a) => { const c = ans(a, MX, 'compression'); if (!c || c === 'None') return false; const adv = compressionAdvice(affectedAbpi(a)); return c === COMPRESSION[2] ? !adv.allowsFull : !adv.allowsAny && adv.level !== 'not_measured'; } },
    { severity: 'warning', text: 'Strong compression chosen without an ABPI — do not recommend strong compression until it is measured', when: (a) => has(a, MX, 'compression', COMPRESSION[2]) && affectedAbpi(a) == null },
    { severity: 'warning', text: 'Hydroxyurea started or increased before the ulcer began or worsened — flag for haematology review; do not stop it by reflex', when: (a) => has(a, PT, 'hydroxyurea', 'Started or dose increased before the ulcer began or worsened') },
    { severity: 'warning', text: 'Edge violaceous and undermined — consider pyoderma gangrenosum before any sharp debridement', when: (a) => has(a, BED, 'edge', PYODERMA) },
    { severity: 'warning', text: 'Ulcer over 8 cm² or already over 9 weeks old — refer early [Judgement]', when: (a) => (scdArea(a) ?? 0) > 8 || (n(a, W, 'duration_wk') ?? 0) > 9 },
    { severity: 'warning', text: 'Still open at 12 weeks — joint decision by wound care, haematology, vascular, plastic surgery and pain teams', when: (a) => (n(a, MSR, 'weeks_since_first') ?? n(a, W, 'duration_wk') ?? 0) >= 12 && !has(a, W, 'trajectory', 'Healed') },
    { severity: 'warning', text: 'Kidney function unknown — no raised protein target, and question NSAIDs, until the creatinine / eGFR is back', when: (a) => scdKidney(a) === 'unknown' && !!ans(a, PT, 'kidney') },
    { severity: 'warning', text: 'Under 18, pregnant or breastfeeding — no calculated medicine doses; the nutrition and fluid targets shown need paediatric/obstetric specialist confirmation', when: (a) => !numbersAllowed(ageYears, ans(a, PT, 'pregnancy')).ok },
    { severity: 'warning', text: 'Before any medicine: G6PD status unknown', when: (a) => has(a, PT, 'g6pd', 'Unknown') },
  );
  return flags;
};

// ── plan ───────────────────────────────────────────────────────────────

const exudate = (a: Answers) => ans(a, BED, 'exudate_amt');
const nsaidRisk = (a: Answers) => scdKidney(a) !== 'normal' || ((ans(a, PT, 'risk_meds') || []) as string[]).some(x => x !== 'None');
const penicillinAllergy = (a: Answers) => /penicill|amoxi|ampi|fluclox|cloxa|augmentin|ampiclox/i.test(String(ans(a, PT, 'allergies') || ''));
const localOrWorse = (a: Answers) => ['local', 'spreading', 'systemic'].includes(infectionLevel(a) || '') && ((ans(a, 'infection', 'local_overt') || []) as string[]).some(x => x !== 'None') || ['spreading', 'systemic'].includes(infectionLevel(a) || '');

export const scdPlan = (ageYears: number | null): PlanRule[] => {
  const adultOk = (a: Answers) => numbersAllowed(ageYears, ans(a, PT, 'pregnancy')).ok;
  return [
    // Red flags lead.
    ...['sepsis', 'necrotising', 'vascular referral', 'deep vein thrombosis', 'acute chest', 'stroke', 'Emergency care', 'haematology', 'osteomyelitis', 'biopsy'].map((key): PlanRule => ({
      domain: 'Follow-up and safety-netting', priority: 'urgent', why: 'Red flag — protocol section 4',
      text: (a) => { const f = scdRedFlags(a).find(x => x.action.includes(key)); return f ? `${f.action} (${f.finding})` : ''; },
      when: (a) => scdRedFlags(a).some(x => x.action.includes(key)),
    })),

    // Wound
    { domain: 'Surgical / wound management', text: `Cleanse with clean water and mild soap, or saline (${CLEANSER} as the unit's cleanser); avoid harsh antiseptics`, why: '[General]' },
    { domain: 'Surgical / wound management', text: 'Conservative debridement of slough with adequate pain relief beforehand', why: '[General]', when: (a) => ((n(a, BED, 'slough') ?? 0) + (n(a, BED, 'necrosis') ?? 0)) > 0 && !has(a, BED, 'edge', PYODERMA) && !scdRedFlags(a).some(f => f.action.includes('vascular')) },
    { domain: 'Surgical / wound management', text: 'Do NOT debride: dry ischaemic wound or suspected pyoderma gangrenosum', priority: 'urgent', why: '[General]', when: (a) => has(a, BED, 'edge', PYODERMA) || scdRedFlags(a).some(f => f.action.includes('vascular')) },
    { domain: 'Surgical / wound management', text: (a) => {
        const ex = exudate(a);
        const match = ex === 'Heavy' ? 'alginate or hydrofibre' : ex === 'Moderate' ? 'foam' : 'silicone contact layer or a hydrogel';
        // A unit product is named only where it is the matching type (a hydrogel for a light or dry bed).
        const local = ex === 'Heavy' || ex === 'Moderate' ? '' : ` (e.g. ${HERA_GEL} from the unit formulary)`;
        return `Dressing for ${String(ex).toLowerCase()} exudate: ${match}${local}. No dressing is proven superior in sickle cell ulcers — choose the lowest-cost one that fits`;
      }, why: '[SCD] no dressing superior; matching to exudate [General]', when: (a) => !!exudate(a) },
    { domain: 'Surgical / wound management', text: 'Protect the surrounding skin with an emollient or barrier product', why: '[General]' },

    // Pain
    { domain: 'Analgesia and comfort', text: `Pain plan: regular background analgesia, a dose before every dressing change (${STOPAIN} on the wound), and a rescue dose — prescriber to choose drugs and doses`, why: '[General]' },
    { domain: 'Analgesia and comfort', text: (a) => `Avoid or question NSAIDs: ${[scdKidney(a) === 'disease' ? 'kidney disease / albuminuria' : scdKidney(a) === 'unknown' ? 'kidney function unknown' : '', ...((ans(a, PT, 'risk_meds') || []) as string[]).filter(x => x !== 'None').map(x => x.toLowerCase())].filter(Boolean).join(', ')}`, priority: 'urgent', why: '[General]', when: nsaidRisk },
    { domain: 'Analgesia and comfort', text: 'If an opioid is needed: prescriber only, lowest effective dose, a review date, a laxative and sedation advice', why: '[General]', when: (a) => (n(a, PERF, 'pain_rest') ?? 0) >= 7 || (n(a, PERF, 'pain_dressing') ?? 0) >= 7 },

    // Compression
    { domain: 'Rehabilitation and function', text: (a) => compressionAdvice(affectedAbpi(a)).text, why: '[General] ABPI table', priority: 'routine', when: (a) => !!ans(a, W, 'side') },
    { domain: 'Rehabilitation and function', text: 'Compression: remove it and seek help at once for numb, cold, blue or increasingly painful toes', why: '[General]', when: (a) => compressionAdvice(affectedAbpi(a)).allowsAny && !has(a, MX, 'compression', 'None') },
    { domain: 'Rehabilitation and function', text: `Secure the dressing with ${COBAN} applied without stretch unless compression is allowed by the ABPI`, why: '[Judgement]', when: (a) => !compressionAdvice(affectedAbpi(a)).allowsAny },
    { domain: 'Rehabilitation and function', text: 'Venous reflux: compression (if the ABPI allows) and an opinion on endovenous ablation', why: '[General]', when: (a) => ['Superficial reflux', 'Deep reflux'].includes(ans(a, PERF, 'duplex')) },

    // Infection
    { domain: 'Infection control and antimicrobials', text: 'No antibiotics for colonisation alone; no swab at first presentation', why: '[General]', when: (a) => infectionLevel(a) === 'none' || infectionLevel(a) === null },
    { domain: 'Infection control and antimicrobials', text: (a) => adultOk(a) && !penicillinAllergy(a)
        ? 'Non-severe infection — one adult option: oral flucloxacillin 500 mg to 1 g four times daily for 7 days (NICE NG152). Defer to local resistance patterns and formulary; prescriber confirms'
        : penicillinAllergy(a)
          ? 'Non-severe infection with penicillin allergy — alternatives include doxycycline (not in pregnancy) or clarithromycin (check interactions); defer to the local formulary; prescriber confirms'
          : 'Non-severe infection — antibiotic choice and dose by the prescriber with specialist input (no calculated doses for this patient)',
      why: '[General, NICE NG152]', when: (a) => localOrWorse(a) && !['spreading', 'systemic'].includes(infectionLevel(a) || '') },
    { domain: 'Infection control and antimicrobials', text: 'Spreading or systemic infection — urgent medical review; systemic antibiotics per the local formulary', priority: 'urgent', why: '[General]', when: (a) => ['spreading', 'systemic'].includes(infectionLevel(a) || '') },
    { domain: 'Investigations', kind: 'investigation', text: 'Swab after cleaning (ulcer worsening or not improving on treatment)', why: '[General]', when: (a) => localOrWorse(a) && !has(a, W, 'trajectory', 'First review') && !has(a, 'infection', 'swab', 'Taken today (Levine technique)') },
    { domain: 'Follow-up and safety-netting', text: 'Reassess the infection in 2 to 3 days if there is no improvement', why: '[General]', when: localOrWorse },

    // Sickle cell treatment, with haematology
    { domain: 'Comorbidity and metabolic optimisation', text: 'Hydroxyurea: guidance conflicts — do not stop it by reflex; review with haematology because the ulcer began or worsened after a start or dose increase', why: '[Judgement] — US label vs UK wound guidance', when: (a) => has(a, PT, 'hydroxyurea', 'Started or dose increased before the ulcer began or worsened') },
    { domain: 'Comorbidity and metabolic optimisation', text: (a) => `Consider a time-limited transfusion trial with haematology (no controlled trial supports it for ulcers)${has(a, PT, 'transfusions', 'Reaction in the past') || has(a, PT, 'history', 'Transfusion reaction / red-cell antibodies') ? ' — antibody / reaction history' : ''}${has(a, PT, 'history', 'Iron overload') ? ' — iron overload' : ''}; mind the viscosity risk`, why: '[Judgement]', when: (a) => (n(a, MSR, 'weeks_since_first') ?? n(a, W, 'duration_wk') ?? 0) >= 12 && !has(a, W, 'trajectory', 'Healed') },
    { domain: 'Comorbidity and metabolic optimisation', text: 'Do not use voxelotor — it did not improve healing (RESOLVE 2026) and has been withdrawn', why: '[SCD]', when: (a) => /voxelotor|oxbryta/i.test(String(ans(a, PT, 'meds') || '')) },
    { domain: 'Comorbidity and metabolic optimisation', text: 'Folic acid per local practice; no iron tablets unless deficiency is proven', why: '[Judgement]' },

    // Investigations (missing, ranked by the plan's urgency)
    { domain: 'Investigations', kind: 'investigation', text: 'ABPI for each leg before any strong compression', why: '[General]', when: (a) => n(a, PERF, 'abpi_r') == null || n(a, PERF, 'abpi_l') == null },
    { domain: 'Investigations', kind: 'investigation', text: 'Creatinine and eGFR (and urine albumin) — needed before protein and NSAID decisions', priority: 'urgent', why: '[General]', when: (a) => scdKidney(a) === 'unknown' },
    { domain: 'Investigations', kind: 'investigation', text: (a) => `Within 2 weeks: ${[['hb', 'FBC'], ['retic', 'reticulocytes'], ['ldh', 'LDH'], ['bili', 'bilirubin'], ['crp', 'CRP'], ['ferritin', 'ferritin'], ['glucose', 'glucose']].filter(([k]) => n(a, TESTS, k) == null).map(([, l]) => l).join(', ')}${n(a, 'nutrition', 'albumin') == null ? ', albumin' : ''}`, why: 'Protocol section 5', when: (a) => [['hb'], ['retic'], ['ldh'], ['bili'], ['crp'], ['ferritin'], ['glucose']].some(([k]) => n(a, TESTS, k) == null) },
    { domain: 'Investigations', kind: 'investigation', text: (a) => `If available: ${[['hbf', 'HbF'], ['zinc', 'zinc'], ['vitd', 'vitamin D']].filter(([k]) => n(a, TESTS, k) == null).map(([, l]) => l).join(', ')}`, why: 'Protocol section 5', when: (a) => [['hbf'], ['zinc'], ['vitd']].some(([k]) => n(a, TESTS, k) == null) },
    { domain: 'Investigations', kind: 'investigation', text: 'Venous duplex', why: '[General]', when: (a) => !ans(a, PERF, 'duplex') || has(a, PERF, 'duplex', 'Not done') },
    { domain: 'Investigations', kind: 'investigation', text: 'Echocardiogram to screen for pulmonary hypertension', why: 'Protocol section 5', when: (a) => has(a, PT, 'ph_screen', 'Not screened') },
    { domain: 'Investigations', kind: 'investigation', text: 'Osteomyelitis work-up: CRP, ESR and X-ray, then MRI; bone biopsy is the reference test', why: '[General]', when: (a) => deep(a) || has(a, BED, 'exposed', 'Bone') || (n(a, MSR, 'weeks_since_first') ?? 0) >= 12 },
    { domain: 'Investigations', kind: 'investigation', text: 'Biopsy of the edge (squamous cell carcinoma, vasculitis, specific infection)', why: '[General]', when: (a) => has(a, BED, 'edge', 'Raised / everted (? malignancy)') || limbFlags(a).includes('Raised, fungating or easily bleeding edge') || ((n(a, MSR, 'weeks_since_first') ?? 0) >= 12 && !has(a, BED, 'edge', PYODERMA)) },

    // Escalation
    { domain: 'Follow-up and safety-netting', text: 'Refer early (over 8 cm² or over 9 weeks old)', why: '[Judgement]', when: (a) => (scdArea(a) ?? 0) > 8 || (n(a, W, 'duration_wk') ?? 0) > 9 },
    { domain: 'Follow-up and safety-netting', text: 'Healing has stalled at 4–6 weeks — repeat the whole evaluation and fix the cause', why: '[General]', when: (a) => { const p = scdProgress(a); return p.status === 'amber' && (n(a, MSR, 'weeks_since_first') ?? 0) >= 4; } },
    { domain: 'Follow-up and safety-netting', text: 'Open at 12 weeks — joint decision by wound care, haematology, vascular, plastic surgery and pain teams (grafts and flaps have high relapse rates)', why: '[Judgement]', when: (a) => (n(a, MSR, 'weeks_since_first') ?? n(a, W, 'duration_wk') ?? 0) >= 12 && !has(a, W, 'trajectory', 'Healed') },

    // Nutrition and fluids
    { domain: 'Nutrition', text: (a) => { const t = scdNutrition(a, ageYears); return t.protein ? `Energy ${t.kcal!.arithmetic}; protein ${t.protein.arithmetic}. Protein food at every meal; food first — supplements only for proven or likely deficiency` : `Energy ${t.kcal!.arithmetic}; balanced meals WITHOUT a raised protein target`; }, why: '[General] pressure-injury guidance; no validated SCD target', when: (a) => !!scdNutrition(a, ageYears).kcal },
    { domain: 'Nutrition', text: (a) => scdNutrition(a, ageYears).withheld || '', why: 'Protocol section 9', when: (a) => !!scdNutrition(a, ageYears).withheld && (weight(a) != null || !adultOk(a)) },
    { domain: 'Nutrition', text: (a) => scdNutrition(a, ageYears).warnings.join('. '), why: 'Protocol section 9', when: (a) => scdNutrition(a, ageYears).warnings.length > 0 },
    { domain: 'Nutrition', text: 'Food safety: cook eggs, meat and fish thoroughly, no unpasteurised milk, wash produce, clean water (salmonella risk in sickle cell disease). Limit salty foods, seasoning cubes, sugary drinks and alcohol', why: '[General]' },
    { domain: 'Nutrition', text: 'Do not endorse herbal cures — ask what the patient takes and check for interactions', why: '[Judgement]', when: (a) => /herb|agbo|traditional|local/i.test(String(ans(a, PT, 'meds') || '')) || has(a, W, 'prev_tx', 'Traditional / herbal applications') },
    { domain: 'Nutrition', text: (a) => { const f = scdFluid(a, ageYears); return f.target ? `Fluid ${f.target.arithmetic}. Start at ${f.target.start} L (${f.target.cups250} cups of 250 mL, or ${f.target.bottles500} sachets/bottles of 500 mL) spread from waking to evening; mostly water.${f.target.vsUsual ? ` ${f.target.vsUsual}.` : ''} Do not rely on urine colour` : f.withheld || ''; }, why: "[General] CHOP table", when: (a) => weight(a) != null || fluidLimits(a).length > 0 },

    // Monitoring and prevention
    { domain: 'Follow-up and safety-netting', text: 'Measure length × width and photograph from the same distance with a ruler weekly at first, then every 2 weeks once improving; full review against this plan every 4 weeks', why: '[Judgement]', when: (a) => !has(a, W, 'trajectory', 'Healed') },
    { domain: 'Follow-up and safety-netting', text: (a) => { const p = scdProgress(a); return `Status ${p.status.toUpperCase()}: ${STATUS_RESPONSE[p.status]}`; }, why: 'Protocol section 8', when: (a) => scdArea(a) != null },
    { domain: 'Follow-up and safety-netting', text: 'Seek same-day care for fever, spreading redness, cold or blue toes, chest pain or breathlessness, new weakness, inability to keep fluids down, very little urine or fainting', why: 'Protocol sections 4 and 10' },
    { domain: 'Counselling, education and consent', text: 'After healing: compression hosiery at the strongest class tolerated (only if the ABPI allows), daily ankle checks, emollient, closed shoes, socks, insect repellent; no scarification; no leg veins for blood tests or drips; ankle exercises, walking, elevation; review at 2 weeks, 3 months, then 6-monthly. About half relapse', why: 'Protocol section 11', when: (a) => has(a, W, 'trajectory', 'Healed') },
  ];
};

export const SCD_REFS = [
  SCD_PROTOCOL_VERSION,
  'NICE NG152 — Leg ulcer infection: antimicrobial prescribing',
  "Children's Hospital of Philadelphia — fluid intake by body weight (sickle cell)",
  'NPIAP/EPUAP 2019 — nutrition for pressure injuries (targets borrowed)',
  'RESOLVE trial (2026) — voxelotor and sickle cell leg ulcers',
];

export const SCD_COUNSELLING = ['Hydration plan', 'Meal plan', 'Compression and when to remove it', 'Protecting the legs; no scarification', 'Sickle cell warning signs'];

/** The written evidence-label legend, shown under the plan. */
export const BASIS_LEGEND = '[SCD] evidence from sickle cell patients · [General] borrowed from other wounds or general guidelines · [Judgement] expert or clinical judgement (the review\'s judgement thresholds were confirmed by the owner, 30 Dec 2026)';

/**
 * The app's own numbers for one review, sent with a "Draft with Claude"
 * request so the model recomputes them (protocol rule 4) and any disagreement
 * shows. Nothing here is estimated: a missing input gives null.
 */
export function scdAppCalculations(a: Answers, ageYears: number | null) {
  const p = scdProgress(a);
  const nut = scdNutrition(a, ageYears);
  const fl = scdFluid(a, ageYears);
  const abpi = affectedAbpi(a);
  return {
    protocol: SCD_PROTOCOL_VERSION,
    area_cm2_length_x_width: scdArea(a),
    percent_reduction_from_first: p.fromFirst,
    percent_reduction_from_previous: p.fromPrevious,
    progress_status: p.status, progress_reasons: p.reasons,
    abpi_ulcer_leg: abpi, compression: compressionAdvice(abpi).text,
    red_flags: scdRedFlags(a),
    kidney_status: scdKidney(a),
    nutrition: nut.withheld ? { withheld: nut.withheld } : { energy: nut.kcal?.arithmetic ?? null, protein: nut.protein?.arithmetic ?? 'no raised protein target', warnings: nut.warnings },
    fluid: fl.target ? { range_l: `${fl.target.low}–${fl.target.high}`, start_l: fl.target.start, cups_250ml: fl.target.cups250, arithmetic: fl.target.arithmetic } : { withheld: fl.withheld },
  };
}
