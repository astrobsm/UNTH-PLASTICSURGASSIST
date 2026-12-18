/**
 * Bedside risk scores the unit did not have: STOP-BANG (obstructive sleep
 * apnoea), the airway red flags, the Clinical Frailty Scale, the Morse Fall
 * Scale and the Waterlow pressure ulcer score.
 *
 * Pure functions only: each takes the answers and returns the score, the band
 * and what the band asks the team to do. The screens (components/riskScores)
 * and the tests both read these, so a cut-off lives in one place.
 *
 * Items and cut-offs follow the published tools:
 *   STOP-BANG  Chung et al., Anesthesiology 2008; Chest 2016 (high-risk rule)
 *   CFS        Rockwood, Clinical Frailty Scale v2.0 (2020)
 *   Morse      Morse, Morse & Tylko 1989 (bands as used in most ward policies)
 *   Waterlow   Waterlow 2005 revision
 * The bands and suggested actions are for the consultant to confirm.
 */

export type ScoreType = 'stop_bang' | 'airway' | 'frailty_cfs' | 'morse_falls' | 'waterlow';

export type Band = 'low' | 'moderate' | 'high' | 'very_high';

export interface ScoreResult {
  score: number | null;
  band: Band;
  label: string;
  actions: string[];
}

// ─────────────────────────── STOP-BANG ───────────────────────────

export interface StopBangAnswers {
  snoring?: boolean;
  tired?: boolean;
  observed?: boolean;
  pressure?: boolean;
  bmiOver35?: boolean;
  ageOver50?: boolean;
  neckOver40?: boolean;
  male?: boolean;
}

export const STOP_BANG_ITEMS: { key: keyof StopBangAnswers; label: string; hint: string }[] = [
  { key: 'snoring', label: 'Snoring', hint: 'Loud enough to be heard through a closed door, or the bed partner complains' },
  { key: 'tired', label: 'Tired', hint: 'Often tired, fatigued or sleepy in the daytime' },
  { key: 'observed', label: 'Observed apnoea', hint: 'Someone has seen them stop breathing, choke or gasp in sleep' },
  { key: 'pressure', label: 'Pressure', hint: 'Treated for, or has, high blood pressure' },
  { key: 'bmiOver35', label: 'BMI over 35', hint: 'kg/m²' },
  { key: 'ageOver50', label: 'Age over 50', hint: '' },
  { key: 'neckOver40', label: 'Neck over 40 cm', hint: 'Neck circumference measured at the thyroid cartilage' },
  { key: 'male', label: 'Male', hint: '' },
];

export function scoreStopBang(a: StopBangAnswers): ScoreResult {
  const score = STOP_BANG_ITEMS.filter(i => a[i.key]).length;
  const stop = [a.snoring, a.tired, a.observed, a.pressure].filter(Boolean).length;
  // A STOP score of 2 or more with male sex, BMI > 35 or neck > 40 is high risk
  // whatever the total (Chung 2016).
  const highByRule = stop >= 2 && Boolean(a.male || a.bmiOver35 || a.neckOver40);
  if (score >= 5 || highByRule) {
    return {
      score, band: 'high', label: 'High risk of obstructive sleep apnoea',
      actions: [
        'Tell the anaesthetist before the list is fixed',
        'Plan regional or opioid-sparing analgesia where possible',
        'Continuous pulse oximetry after surgery; avoid lying flat',
        'Bring their CPAP machine if they use one',
      ],
    };
  }
  if (score >= 3) {
    return {
      score, band: 'moderate', label: 'Intermediate risk of obstructive sleep apnoea',
      actions: ['Tell the anaesthetist at the pre-op review', 'Care with sedatives and opioids after surgery'],
    };
  }
  return { score, band: 'low', label: 'Low risk of obstructive sleep apnoea', actions: [] };
}

// ─────────────────────────── Airway ───────────────────────────

export interface AirwayAnswers {
  mallampati?: 1 | 2 | 3 | 4;
  mouthOpeningUnder3cm?: boolean;
  thyromentalUnder6cm?: boolean;
  limitedNeckExtension?: boolean;
  neckFaceContracture?: boolean;
  microstomia?: boolean;
  headNeckMassOrFlap?: boolean;
  poorDentition?: boolean;
  beard?: boolean;
  previousDifficultAirway?: boolean;
}

/** Each is a reason the anaesthetist should see the patient before the day. */
export const AIRWAY_FLAGS: { key: keyof AirwayAnswers; label: string }[] = [
  { key: 'mouthOpeningUnder3cm', label: 'Mouth opening under 3 cm (two finger-breadths)' },
  { key: 'thyromentalUnder6cm', label: 'Thyromental distance under 6 cm' },
  { key: 'limitedNeckExtension', label: 'Limited neck extension' },
  { key: 'neckFaceContracture', label: 'Burn contracture of the neck or face' },
  { key: 'microstomia', label: 'Microstomia (small mouth, e.g. after burns)' },
  { key: 'headNeckMassOrFlap', label: 'Head and neck tumour, swelling or flap in the airway' },
  { key: 'previousDifficultAirway', label: 'Previous difficult intubation or airway alert' },
];

/** Make mask ventilation harder; worth noting, not on their own a red flag. */
export const AIRWAY_NOTES: { key: keyof AirwayAnswers; label: string }[] = [
  { key: 'poorDentition', label: 'Loose, prominent or missing teeth' },
  { key: 'beard', label: 'Beard' },
];

/**
 * Not a summed score: no single bedside test predicts a difficult airway well,
 * so any one red flag (or Mallampati III–IV) is enough to call the anaesthetist.
 */
export function scoreAirway(a: AirwayAnswers): ScoreResult & { flags: string[] } {
  const flags = AIRWAY_FLAGS.filter(f => a[f.key]).map(f => f.label);
  if (a.mallampati === 3 || a.mallampati === 4) flags.unshift(`Mallampati ${a.mallampati === 3 ? 'III' : 'IV'}`);
  if (flags.length) {
    return {
      score: flags.length, flags, band: 'high', label: 'Possible difficult airway',
      actions: [
        'Anaesthetist to review before the day of surgery',
        'Record the airway plan on the booking',
        'Difficult-airway trolley and a senior anaesthetist on the day',
      ],
    };
  }
  return { score: 0, flags, band: 'low', label: 'No airway red flags found', actions: [] };
}

// ─────────────────────────── Clinical Frailty Scale ───────────────────────────

export const CFS_LEVELS: { level: number; name: string; description: string }[] = [
  { level: 1, name: 'Very fit', description: 'Robust, active, energetic and motivated; exercises regularly' },
  { level: 2, name: 'Fit', description: 'No active disease symptoms but less fit than level 1; exercises occasionally' },
  { level: 3, name: 'Managing well', description: 'Medical problems well controlled; not regularly active beyond routine walking' },
  { level: 4, name: 'Living with very mild frailty', description: 'Not dependent on others daily, but symptoms limit activities; "slowed up" or tired' },
  { level: 5, name: 'Living with mild frailty', description: 'Needs help with higher-order activities: finances, transport, heavy housework' },
  { level: 6, name: 'Living with moderate frailty', description: 'Needs help with all outside activities and with keeping house; help with bathing; stairs a problem' },
  { level: 7, name: 'Living with severe frailty', description: 'Completely dependent for personal care, but stable and not at high risk of dying within 6 months' },
  { level: 8, name: 'Living with very severe frailty', description: 'Completely dependent and approaching end of life; could not recover even from a minor illness' },
  { level: 9, name: 'Terminally ill', description: 'Life expectancy under 6 months, not otherwise evidently frail' },
];

export function scoreFrailty(level?: number, ageYears?: number | null): ScoreResult {
  if (!level) return { score: null, band: 'low', label: 'Not scored', actions: [] };
  const note = ageYears != null && ageYears < 65 ? ['The scale is validated in people aged 65 and over: read it with care at this age'] : [];
  if (level >= 7) {
    return {
      score: level, band: 'very_high', label: 'Severe frailty',
      actions: [...note, 'Senior decision on whether surgery is in their interest', 'Discuss goals of care and the expected recovery with the family', 'Geriatric or physician input before admission'],
    };
  }
  if (level >= 5) {
    return {
      score: level, band: 'high', label: 'Frail',
      actions: [...note, 'Expect a longer stay and a slower recovery: plan the discharge from admission', 'Watch for delirium, falls and pressure injury', 'Physiotherapy early'],
    };
  }
  if (level === 4) return { score: level, band: 'moderate', label: 'Very mild frailty', actions: [...note, 'Mobilise early; check support at home before discharge'] };
  return { score: level, band: 'low', label: 'Not frail', actions: note };
}

// ─────────────────────────── Morse Fall Scale ───────────────────────────

export interface MorseAnswers {
  historyOfFalling?: boolean;          // 25
  secondaryDiagnosis?: boolean;        // 15
  ambulatoryAid?: 'none' | 'crutches_cane_walker' | 'furniture'; // 0 / 15 / 30
  ivAccess?: boolean;                  // 20
  gait?: 'normal' | 'weak' | 'impaired'; // 0 / 10 / 20
  forgetsLimitations?: boolean;        // 15
}

export const MORSE_AID = [
  { value: 'none', label: 'None, bed rest, or a nurse helps', points: 0 },
  { value: 'crutches_cane_walker', label: 'Crutches, cane or walker', points: 15 },
  { value: 'furniture', label: 'Holds on to furniture to walk', points: 30 },
] as const;

export const MORSE_GAIT = [
  { value: 'normal', label: 'Normal, bed rest or wheelchair', points: 0 },
  { value: 'weak', label: 'Weak', points: 10 },
  { value: 'impaired', label: 'Impaired', points: 20 },
] as const;

export function scoreMorse(a: MorseAnswers): ScoreResult {
  const score =
    (a.historyOfFalling ? 25 : 0) +
    (a.secondaryDiagnosis ? 15 : 0) +
    (MORSE_AID.find(x => x.value === a.ambulatoryAid)?.points ?? 0) +
    (a.ivAccess ? 20 : 0) +
    (MORSE_GAIT.find(x => x.value === a.gait)?.points ?? 0) +
    (a.forgetsLimitations ? 15 : 0);
  if (score >= 45) {
    return {
      score, band: 'high', label: 'High risk of falls',
      actions: [
        'Bed at its lowest, brakes on, call bell within reach',
        'Help to the toilet; non-slip footwear',
        'Falls sign at the bed; tell the relatives',
        'Review sedatives, opioids and antihypertensives',
        'Reassess after surgery and after any fall',
      ],
    };
  }
  if (score >= 25) {
    return {
      score, band: 'moderate', label: 'Moderate risk of falls',
      actions: ['Standard falls precautions', 'Help with the first walk after surgery or sedation', 'Reassess after surgery'],
    };
  }
  return { score, band: 'low', label: 'Low risk of falls', actions: ['Standard ward safety'] };
}

// ─────────────────────────── Waterlow ───────────────────────────

export interface WaterlowAnswers {
  build?: 'average' | 'above' | 'obese' | 'below';
  skin?: ('healthy' | 'tissue_paper' | 'dry' | 'oedematous' | 'clammy' | 'discoloured' | 'broken')[];
  sex?: 'male' | 'female';
  ageYears?: number | null;
  /** Malnutrition screening tool: recent weight loss. */
  weightLoss?: 'no' | 'unsure' | '0.5-5' | '5-10' | '10-15' | 'over15';
  eatingPoorly?: boolean;
  continence?: 'continent' | 'urine' | 'faecal' | 'both';
  mobility?: 'full' | 'restless' | 'apathetic' | 'restricted' | 'bedbound' | 'chairbound';
  tissueMalnutrition?: ('cachexia' | 'multiple_organ_failure' | 'single_organ_failure' | 'pvd' | 'anaemia' | 'smoking')[];
  /** Diabetes, MS, CVA, motor/sensory loss, paraplegia: 4 to 6 by severity. */
  neuroDeficit?: 0 | 4 | 5 | 6;
  surgery?: 'none' | 'ortho_spinal' | 'over2h' | 'over6h';
  /** Cytotoxics, long-term or high-dose steroids, anti-inflammatories. */
  highRiskMedication?: boolean;
}

export const WATERLOW_BUILD = [
  { value: 'average', label: 'Average (BMI 20–24.9)', points: 0 },
  { value: 'above', label: 'Above average (BMI 25–29.9)', points: 1 },
  { value: 'obese', label: 'Obese (BMI 30 or more)', points: 2 },
  { value: 'below', label: 'Below average (BMI under 20)', points: 3 },
] as const;

export const WATERLOW_SKIN = [
  { value: 'healthy', label: 'Healthy', points: 0 },
  { value: 'tissue_paper', label: 'Tissue paper', points: 1 },
  { value: 'dry', label: 'Dry', points: 1 },
  { value: 'oedematous', label: 'Oedematous', points: 1 },
  { value: 'clammy', label: 'Clammy, pyrexia', points: 1 },
  { value: 'discoloured', label: 'Discoloured (grade 1)', points: 2 },
  { value: 'broken', label: 'Broken or spots (grade 2–4)', points: 3 },
] as const;

export const WATERLOW_WEIGHT_LOSS = [
  { value: 'no', label: 'No weight loss', points: 0 },
  { value: 'unsure', label: 'Unsure', points: 2 },
  { value: '0.5-5', label: 'Lost 0.5–5 kg', points: 1 },
  { value: '5-10', label: 'Lost 5–10 kg', points: 2 },
  { value: '10-15', label: 'Lost 10–15 kg', points: 3 },
  { value: 'over15', label: 'Lost more than 15 kg', points: 4 },
] as const;

export const WATERLOW_CONTINENCE = [
  { value: 'continent', label: 'Complete, or catheterised', points: 0 },
  { value: 'urine', label: 'Urinary incontinence', points: 1 },
  { value: 'faecal', label: 'Faecal incontinence', points: 2 },
  { value: 'both', label: 'Urinary and faecal', points: 3 },
] as const;

export const WATERLOW_MOBILITY = [
  { value: 'full', label: 'Fully mobile', points: 0 },
  { value: 'restless', label: 'Restless, fidgety', points: 1 },
  { value: 'apathetic', label: 'Apathetic', points: 2 },
  { value: 'restricted', label: 'Restricted', points: 3 },
  { value: 'bedbound', label: 'Bed-bound (e.g. traction)', points: 4 },
  { value: 'chairbound', label: 'Chair-bound (e.g. wheelchair)', points: 5 },
] as const;

export const WATERLOW_TISSUE = [
  { value: 'cachexia', label: 'Terminal cachexia', points: 8 },
  { value: 'multiple_organ_failure', label: 'Multiple organ failure', points: 8 },
  { value: 'single_organ_failure', label: 'Single organ failure (respiratory, renal, cardiac)', points: 5 },
  { value: 'pvd', label: 'Peripheral vascular disease', points: 5 },
  { value: 'anaemia', label: 'Anaemia (Hb under 8 g/dL)', points: 2 },
  { value: 'smoking', label: 'Smoking', points: 1 },
] as const;

export const WATERLOW_SURGERY = [
  { value: 'none', label: 'None', points: 0 },
  { value: 'ortho_spinal', label: 'Orthopaedic or spinal', points: 5 },
  { value: 'over2h', label: 'On the table over 2 hours', points: 5 },
  { value: 'over6h', label: 'On the table over 6 hours', points: 8 },
] as const;

export function waterlowAgePoints(age?: number | null): number {
  if (age == null || age < 14) return 0;
  if (age <= 49) return 1;
  if (age <= 64) return 2;
  if (age <= 74) return 3;
  if (age <= 80) return 4;
  return 5;
}

const pts = <T extends { value: string; points: number }>(list: readonly T[], v?: string) =>
  list.find(x => x.value === v)?.points ?? 0;

export function scoreWaterlow(a: WaterlowAnswers): ScoreResult {
  const skin = (a.skin || []).reduce((s, v) => s + pts(WATERLOW_SKIN, v), 0);
  const tissue = (a.tissueMalnutrition || []).reduce((s, v) => s + pts(WATERLOW_TISSUE, v), 0);
  // The malnutrition screen only adds "eating poorly" (1) to the weight-loss points.
  const nutrition = pts(WATERLOW_WEIGHT_LOSS, a.weightLoss) + (a.eatingPoorly ? 1 : 0);
  const score =
    pts(WATERLOW_BUILD, a.build) +
    skin +
    (a.sex === 'female' ? 2 : a.sex === 'male' ? 1 : 0) +
    waterlowAgePoints(a.ageYears) +
    nutrition +
    pts(WATERLOW_CONTINENCE, a.continence) +
    pts(WATERLOW_MOBILITY, a.mobility) +
    tissue +
    (a.neuroDeficit || 0) +
    pts(WATERLOW_SURGERY, a.surgery) +
    (a.highRiskMedication ? 4 : 0);
  const nutritionActions = nutrition >= 2 ? ['Malnutrition screen positive: refer to the dietitian'] : [];
  if (score >= 20) {
    return {
      score, band: 'very_high', label: 'Very high risk of pressure injury',
      actions: ['Alternating-pressure (dynamic) mattress today', 'Turn at least 2-hourly and record it', 'Heels off the bed; protect bony prominences', 'Check the skin every shift', ...nutritionActions],
    };
  }
  if (score >= 15) {
    return {
      score, band: 'high', label: 'High risk of pressure injury',
      actions: ['Pressure-relieving mattress', 'Turn 2–4-hourly and record it', 'Check the skin every shift', ...nutritionActions],
    };
  }
  if (score >= 10) {
    return {
      score, band: 'moderate', label: 'At risk of pressure injury',
      actions: ['Foam mattress; encourage moving', 'Check the skin daily', ...nutritionActions],
    };
  }
  return { score, band: 'low', label: 'Not at risk on this score', actions: [...nutritionActions] };
}

// ─────────────────────────── Shared ───────────────────────────

export const SCORE_TITLES: Record<ScoreType, string> = {
  stop_bang: 'STOP-BANG (sleep apnoea)',
  airway: 'Airway assessment',
  frailty_cfs: 'Clinical Frailty Scale',
  morse_falls: 'Morse Fall Scale',
  waterlow: 'Waterlow (pressure injury)',
};

export function ageFrom(dob?: string | Date | null, now = new Date()): number | null {
  if (!dob) return null;
  const d = new Date(dob);
  if (isNaN(d.getTime())) return null;
  let age = now.getFullYear() - d.getFullYear();
  const m = now.getMonth() - d.getMonth();
  if (m < 0 || (m === 0 && now.getDate() < d.getDate())) age--;
  return age >= 0 && age < 130 ? age : null;
}

export function sexOf(p: any): 'male' | 'female' | undefined {
  const s = String(p?.sex || p?.gender || '').toLowerCase();
  if (s.startsWith('m')) return 'male';
  if (s.startsWith('f')) return 'female';
  return undefined;
}
