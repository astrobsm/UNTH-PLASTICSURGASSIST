/**
 * Burn Care Protocol Service
 *
 * Comprehensive burn care management based on:
 * - WHO Standards & Recommendations for Burns Care (2024)
 * - ISBI Practice Guidelines for Burn Care
 * - American Burn Association Burn Shock/Resuscitation Guidance (2023)
 * - ATLS 10th resuscitation rates (2 / 3 / 4 mL/kg/%TBSA) on Parkland timing; Modified Brooke
 */

import { v4 as uuidv4 } from 'uuid';
import { energyOptions, proteinOf } from '../clinical/nutrition/requirements';
import { NUTRITION_CONFIG } from '../clinical/nutrition/config';

import { assessSepsis, meanArterialPressure } from './clinicianAssistant/calculators';
// ================== INTERFACES ==================

export interface BurnPatient {
  id: string;
  /** The patient's database id (patients.id). Charts saved before 31 Dec 2026 hold the hospital number here. */
  patientId: string;
  hospitalNumber?: string;
  admissionDate: Date;
  timeOfBurn: Date;
  mechanism: BurnMechanism;

  // TBSA Assessment
  tbsaAssessment: TBSAAssessment;
  tbsa?: number;

  // Scores
  bauxScore: number;
  revisedBauxScore: number;
  absiScore: ABSIScore;

  // Inhalation Injury
  inhalationInjury: InhalationInjuryAssessment;

  // Patient Demographics
  age: number;
  weight: number; // kg
  gender: 'male' | 'female';

  // Resuscitation
  resuscitation: ResuscitationPlan;

  // Monitoring
  monitoring: BurnMonitoring;

  // Alerts
  activeAlerts: BurnAlert[];

  // Status
  status: 'active' | 'discharged' | 'deceased' | 'transferred';
  disposition: 'ward' | 'icu' | 'burn_center' | 'outpatient';

  // Metadata
  tetanusStatus: 'current' | 'needs_update' | 'unknown';
  createdAt: Date;
  updatedAt: Date;
}

export type BurnMechanism = 'flame' | 'scald' | 'chemical' | 'electrical' | 'contact' | 'radiation' | 'friction' | 'sjs_ten';

export type BurnDepth = 'superficial' | 'superficial_partial' | 'deep_partial' | 'full_thickness';

// ================== TBSA ASSESSMENT ==================

export interface TBSAAssessment {
  method: 'lund_browder' | 'rule_of_nines' | 'palm_method';
  totalTBSA: number;
  regions: TBSARegion[];
  assessmentDate: Date;
  assessedBy: string;
}

export interface TBSARegion {
  region: AnatomicalRegion;
  percentBurned: number;
  depth: BurnDepth;
  isCircumferential: boolean;
}

export type AnatomicalRegion =
  | 'head_anterior' | 'head_posterior'
  | 'neck_anterior' | 'neck_posterior'
  | 'trunk_anterior' | 'trunk_posterior'
  | 'right_arm_anterior' | 'right_arm_posterior'
  | 'left_arm_anterior' | 'left_arm_posterior'
  | 'right_hand' | 'left_hand'
  | 'genitalia'
  | 'right_thigh_anterior' | 'right_thigh_posterior'
  | 'left_thigh_anterior' | 'left_thigh_posterior'
  | 'right_leg_anterior' | 'right_leg_posterior'
  | 'left_leg_anterior' | 'left_leg_posterior'
  | 'right_foot' | 'left_foot';

// Lund-Browder chart percentages by age group
export const LUND_BROWDER_CHART: Record<AnatomicalRegion, Record<string, number>> = {
  'head_anterior': { '0-1': 9.5, '1-4': 8.5, '5-9': 6.5, '10-14': 5.5, '15+': 4.5 },
  'head_posterior': { '0-1': 9.5, '1-4': 8.5, '5-9': 6.5, '10-14': 5.5, '15+': 4.5 },
  'neck_anterior': { '0-1': 1, '1-4': 1, '5-9': 1, '10-14': 1, '15+': 1 },
  'neck_posterior': { '0-1': 1, '1-4': 1, '5-9': 1, '10-14': 1, '15+': 1 },
  'trunk_anterior': { '0-1': 13, '1-4': 13, '5-9': 13, '10-14': 13, '15+': 13 },
  'trunk_posterior': { '0-1': 13, '1-4': 13, '5-9': 13, '10-14': 13, '15+': 13 },
  'right_arm_anterior': { '0-1': 2, '1-4': 2, '5-9': 2, '10-14': 2, '15+': 2 },
  'right_arm_posterior': { '0-1': 2, '1-4': 2, '5-9': 2, '10-14': 2, '15+': 2 },
  'left_arm_anterior': { '0-1': 2, '1-4': 2, '5-9': 2, '10-14': 2, '15+': 2 },
  'left_arm_posterior': { '0-1': 2, '1-4': 2, '5-9': 2, '10-14': 2, '15+': 2 },
  'right_hand': { '0-1': 1.25, '1-4': 1.25, '5-9': 1.25, '10-14': 1.25, '15+': 1.25 },
  'left_hand': { '0-1': 1.25, '1-4': 1.25, '5-9': 1.25, '10-14': 1.25, '15+': 1.25 },
  'genitalia': { '0-1': 1, '1-4': 1, '5-9': 1, '10-14': 1, '15+': 1 },
  'right_thigh_anterior': { '0-1': 2.75, '1-4': 3.25, '5-9': 4, '10-14': 4.25, '15+': 4.75 },
  'right_thigh_posterior': { '0-1': 2.75, '1-4': 3.25, '5-9': 4, '10-14': 4.25, '15+': 4.75 },
  'left_thigh_anterior': { '0-1': 2.75, '1-4': 3.25, '5-9': 4, '10-14': 4.25, '15+': 4.75 },
  'left_thigh_posterior': { '0-1': 2.75, '1-4': 3.25, '5-9': 4, '10-14': 4.25, '15+': 4.75 },
  'right_leg_anterior': { '0-1': 2.5, '1-4': 2.5, '5-9': 2.75, '10-14': 3, '15+': 3.5 },
  'right_leg_posterior': { '0-1': 2.5, '1-4': 2.5, '5-9': 2.75, '10-14': 3, '15+': 3.5 },
  'left_leg_anterior': { '0-1': 2.5, '1-4': 2.5, '5-9': 2.75, '10-14': 3, '15+': 3.5 },
  'left_leg_posterior': { '0-1': 2.5, '1-4': 2.5, '5-9': 2.75, '10-14': 3, '15+': 3.5 },
  'right_foot': { '0-1': 1.75, '1-4': 1.75, '5-9': 1.75, '10-14': 1.75, '15+': 1.75 },
  'left_foot': { '0-1': 1.75, '1-4': 1.75, '5-9': 1.75, '10-14': 1.75, '15+': 1.75 },
};

// Rule of Nines (Adults)
export const RULE_OF_NINES_ADULT: Record<string, number> = {
  'head_neck': 9,
  'anterior_trunk': 18,
  'posterior_trunk': 18,
  'each_arm': 9,
  'each_leg': 18,
  'genitalia': 1,
};

// ================== INHALATION INJURY ==================

export interface InhalationInjuryAssessment {
  suspected: boolean;
  confirmed: boolean;
  signs: {
    facialBurn: boolean;
    singedNasalHairs: boolean;
    carbonaceousSputum: boolean;
    hoarseness: boolean;
    stridorOrWheezing: boolean;
    enclosedSpaceBurn: boolean;
    alteredConsciousness: boolean;
  };
  bronchoscopyPerformed: boolean;
  bronchoscopyGrade?: 0 | 1 | 2 | 3 | 4; // Abbreviated Injury Score
  intubated: boolean;
  intubationDate?: Date;
}

// ================== ABSI SCORE ==================

export interface ABSIScore {
  agePoints: number;
  sexPoints: number;
  tbsaPoints: number;
  fullThicknessPoints: number;
  inhalationInjuryPoints: number;
  totalScore: number;
  mortalityRisk: string;
}

// ================== RESUSCITATION ==================

export interface ResuscitationPlan {
  protocol: 'parkland' | 'modified_brooke' | 'custom';
  fluidType: 'lactated_ringers' | 'normal_saline' | 'plasmalyte';

  // Calculated volumes
  totalVolume24h: number; // mL
  firstHalfVolume: number; // mL (first 8 hours from burn time)
  secondHalfVolume: number; // mL (next 16 hours)

  // Current status
  currentRate: number; // mL/hr
  volumeGiven: number; // mL
  remainingVolume: number; // mL

  // Timing
  resuscitationStartTime: Date;
  firstHalfEndTime: Date;
  resuscitationEndTime: Date;

  // Adjustments
  rateAdjustments: FluidRateAdjustment[];

  // Targets
  urineOutputTarget: { min: number; max: number }; // mL/kg/hr

  /** Safety notes on the plan (late presentation, rate capped, paediatrics). */
  notes?: string[];
}

export interface FluidRateAdjustment {
  timestamp: Date;
  previousRate: number;
  newRate: number;
  reason: string;
  adjustedBy: string;
  urineOutputTrigger?: number;
}

// ================== MONITORING ==================

export interface BurnMonitoring {
  vitals: VitalSign[];
  urineOutputs: UrineOutput[];
  fluidBalance: FluidBalance;
  labs: LabResult[];
  woundAssessments: WoundAssessment[];
  painScores: PainScore[];
}

export interface VitalSign {
  id: string;
  timestamp: Date;
  heartRate: number;
  systolicBP: number;
  diastolicBP: number;
  map: number;
  respiratoryRate: number;
  spo2: number;
  temperature: number;
  gcs?: number;
  recordedBy: string;
}

export interface UrineOutput {
  id: string;
  timestamp: Date;
  volumeML: number;
  mlPerKgPerHr: number;
  color: 'clear' | 'yellow' | 'dark_yellow' | 'amber' | 'cola' | 'bloody';
  recordedBy: string;
}

export interface FluidBalance {
  inputs: FluidInput[];
  outputs: FluidOutput[];
  cumulative24h: number;
  cumulative48h: number;
  cumulativeTotal: number;
}

export interface FluidInput {
  id: string;
  timestamp: Date;
  type: 'crystalloid' | 'colloid' | 'blood_product' | 'enteral' | 'oral' | 'medication';
  volumeML: number;
  fluidName: string;
  recordedBy: string;
}

export interface FluidOutput {
  id: string;
  timestamp: Date;
  type: 'urine' | 'ng_aspirate' | 'drain' | 'stool' | 'emesis' | 'insensible' | 'wound';
  volumeML: number;
  recordedBy: string;
}

export interface LabResult {
  id: string;
  timestamp: Date;
  type: string;
  value: number;
  unit: string;
  isAbnormal: boolean;
  criticalFlag: boolean;
}

export interface WoundAssessment {
  id: string;
  timestamp: Date;
  region: AnatomicalRegion;
  appearance: string;
  exudate: 'none' | 'minimal' | 'moderate' | 'heavy';
  odor: boolean;
  signOfInfection: boolean;
  graftTakePercent?: number;
  dressingChanged: boolean;
  assessedBy: string;
  notes: string;
}

export interface PainScore {
  id: string;
  timestamp: Date;
  score: number; // 0-10
  location: string;
  intervention?: string;
  recordedBy: string;
}

// ================== ALERTS ==================

export interface BurnAlert {
  id: string;
  type: BurnAlertType;
  severity: 'info' | 'warning' | 'critical' | 'emergency';
  message: string;
  criteria: string;
  suggestedAction: string;
  orderSetId?: string;
  createdAt: Date;
  acknowledgedAt?: Date;
  acknowledgedBy?: string;
  resolvedAt?: Date;
  status: 'open' | 'acknowledged' | 'resolved';
}

export type BurnAlertType =
  | 'low_urine_output'
  | 'high_urine_output'
  | 'hypotension'
  | 'tachycardia'
  | 'fever'
  | 'hypothermia'
  | 'hypoxia'
  | 'aki_risk'
  | 'sepsis_suspected'
  | 'rhabdomyolysis'
  | 'compartment_syndrome'
  | 'anemia'
  | 'hyperkalemia'
  | 'fluid_overload'
  | 'missed_documentation';

// ================== THRESHOLDS ==================

export const BURN_ALERT_THRESHOLDS = {
  vitals: {
    hrHigh: 120,
    hrLow: 50,
    mapLow: 65,
    rrHigh: 25,
    rrLow: 8,
    spo2Low: 90,
    tempHigh: 38.0,
    tempLow: 36.0,
  },
  urineOutput: {
    adultLow: 0.5, // mL/kg/hr
    adultHigh: 1.0,
    childLow: 1.0,
    childHigh: 1.5,
    // Pigmented urine (myoglobinuria) or high-voltage electrical injury, any age.
    pigmentLow: 1.0,
    pigmentHigh: 1.5,
    consecutiveHoursForAlert: 2,
  },
  labs: {
    hbLow: 7.0, // g/dL
    creatinineRiseAKI: 0.3, // mg/dL in 48h
    kHigh: 5.5, // mmol/L
    kLow: 3.5,
    lactatehigh: 2.0, // mmol/L
    ckHigh: 1000, // U/L for rhabdomyolysis suspicion
  },
};

/**
 * Tobiasen ABSI threat bands (Ann Emerg Med 1982;11:260-2). One table so every
 * burns screen (admission, monitoring, list, condition review) says the same.
 */
export const ABSI_BANDS: { maxScore: number; label: string; survival: string; mortality: string; tone: 'ok' | 'warn' | 'danger' }[] = [
  { maxScore: 3, label: 'Very low threat', survival: 'about 99%', mortality: '≤1%', tone: 'ok' },
  { maxScore: 5, label: 'Moderate threat', survival: 'about 98%', mortality: '~2%', tone: 'ok' },
  { maxScore: 7, label: 'Moderately severe', survival: 'about 80–90%', mortality: '10-20%', tone: 'warn' },
  { maxScore: 9, label: 'Serious', survival: 'about 50–70%', mortality: '30-50%', tone: 'danger' },
  { maxScore: 11, label: 'Severe', survival: 'about 20–40%', mortality: '60-80%', tone: 'danger' },
  { maxScore: Infinity, label: 'Maximum', survival: '10% or less', mortality: '≥90%', tone: 'danger' },
];

// ================== SERVICE CLASS ==================

class BurnCareService {

  /**
   * Get age group for Lund-Browder chart
   */
  getAgeGroup(age: number): string {
    if (age < 1) return '0-1';
    if (age < 5) return '1-4';
    if (age < 10) return '5-9';
    if (age < 15) return '10-14';
    return '15+';
  }

  /**
   * Calculate TBSA using Lund-Browder method
   */
  calculateTBSALundBrowder(regions: TBSARegion[], age: number): number {
    const ageGroup = this.getAgeGroup(age);
    let totalTBSA = 0;

    regions.forEach(region => {
      const maxPercent = LUND_BROWDER_CHART[region.region]?.[ageGroup] || 0;
      // percentBurned is the fraction of that region affected (0-100%)
      totalTBSA += (region.percentBurned / 100) * maxPercent;
    });

    return Math.round(totalTBSA * 10) / 10;
  }

  /**
   * Calculate TBSA using Rule of Nines (adults only)
   */
  calculateTBSARuleOfNines(regions: { area: string; percent: number }[]): number {
    let totalTBSA = 0;
    regions.forEach(region => {
      totalTBSA += region.percent;
    });
    return Math.min(100, Math.round(totalTBSA * 10) / 10);
  }

  /**
   * Calculate Baux Score
   * Baux = Age + %TBSA
   */
  calculateBauxScore(age: number, tbsa: number): number {
    return age + tbsa;
  }

  /**
   * Calculate Revised Baux Score
   * Revised Baux = Age + %TBSA + 17 (if inhalation injury)
   */
  calculateRevisedBauxScore(age: number, tbsa: number, inhalationInjury: boolean): number {
    return age + tbsa + (inhalationInjury ? 17 : 0);
  }

  /**
   * SCORTEN — Severity-of-Illness Score for Toxic Epidermal Necrolysis (SJS/TEN)
   * Bastuji-Garin et al. J Invest Dermatol 2000;115:149-53
   *
   * 7 independent risk factors, each scores 1 point if present:
   *  1. Age ≥ 40 years
   *  2. Heart rate ≥ 120 bpm
   *  3. Cancer / haematological malignancy
   *  4. BSA (body surface area) detached ≥ 10 % on day 1
   *  5. Serum urea > 10 mmol/L  (or BUN > 28 mg/dL)
   *  6. Serum bicarbonate < 20 mmol/L
   *  7. Serum glucose > 14 mmol/L  (or > 252 mg/dL)
   */
  calculateSCORTEN(params: {
    age: number;
    heartRate: number;
    hasMalignancy: boolean;
    bsaDetached: number;  // percentage
    serumUrea: number;    // mmol/L
    serumBicarbonate: number; // mmol/L
    serumGlucose: number; // mmol/L
  }): { score: number; predictedMortality: string; breakdown: { criterion: string; value: string; met: boolean }[] } {
    const breakdown: { criterion: string; value: string; met: boolean }[] = [];
    let score = 0;

    const ageMet = params.age >= 40;
    breakdown.push({ criterion: 'Age ≥ 40 years', value: `${params.age} years`, met: ageMet });
    if (ageMet) score++;

    const hrMet = params.heartRate >= 120;
    breakdown.push({ criterion: 'Heart rate ≥ 120 bpm', value: `${params.heartRate} bpm`, met: hrMet });
    if (hrMet) score++;

    breakdown.push({ criterion: 'Malignancy', value: params.hasMalignancy ? 'Yes' : 'No', met: params.hasMalignancy });
    if (params.hasMalignancy) score++;

    const bsaMet = params.bsaDetached >= 10;
    breakdown.push({ criterion: 'BSA detached ≥ 10%', value: `${params.bsaDetached}%`, met: bsaMet });
    if (bsaMet) score++;

    const ureaMet = params.serumUrea > 10;
    breakdown.push({ criterion: 'Serum urea > 10 mmol/L', value: `${params.serumUrea} mmol/L`, met: ureaMet });
    if (ureaMet) score++;

    const bicarb = params.serumBicarbonate < 20;
    breakdown.push({ criterion: 'Serum bicarbonate < 20 mmol/L', value: `${params.serumBicarbonate} mmol/L`, met: bicarb });
    if (bicarb) score++;

    const glucMet = params.serumGlucose > 14;
    breakdown.push({ criterion: 'Serum glucose > 14 mmol/L', value: `${params.serumGlucose} mmol/L`, met: glucMet });
    if (glucMet) score++;

    // Predicted mortality per Bastuji-Garin:
    // 0–1 → 3.2%, 2 → 12.1%, 3 → 35.3%, 4 → 58.3%, ≥5 → 90%
    const mortalityMap: Record<number, string> = {
      0: '3.2%', 1: '3.2%', 2: '12.1%', 3: '35.3%', 4: '58.3%', 5: '90%', 6: '90%', 7: '90%',
    };
    return { score, predictedMortality: mortalityMap[score] || '>90%', breakdown };
  }

  /**
   * Get SJS/TEN management protocol based on SCORTEN
   */
  getSJSTENProtocol(scortenScore: number): string[] {
    const protocols: string[] = [
      'Immediately stop all suspected causative drugs',
      'Transfer to burn unit / ICU for wound care',
      'Aggressive fluid resuscitation (less than thermal burns — use 2 mL/kg/%BSA)',
      'Maintain thermoregulation — warm environment (30–32°C)',
      'Non-adhesive wound dressings (e.g. Mepitel, silver-based)',
      'Ophthalmology consult within 24h for ocular involvement',
      'Nutritional support — high calorie, high protein',
      'VTE prophylaxis',
      'Pain management — avoid NSAIDs (may be causative)',
      'Daily wound assessment and photography',
    ];
    if (scortenScore >= 3) {
      protocols.push('Consider IVIG 0.2–0.75 g/kg/day × 3–4 days (controversial)');
      protocols.push('Consider cyclosporine 3–5 mg/kg/day (if no contraindication)');
      protocols.push('Discussion of prognosis with patient/family');
    }
    if (scortenScore >= 4) {
      protocols.push('ICU-level monitoring mandatory');
      protocols.push('Central venous access for resuscitation');
      protocols.push('Multidisciplinary team: Dermatology, Burns, Ophthalmology, ICU');
    }
    return protocols;
  }

  /**
   * Interpret Baux/Revised Baux Score
   */
  interpretBauxScore(score: number): { mortality: string; prognosis: string } {
    if (score < 50) return { mortality: '<10%', prognosis: 'Good prognosis' };
    if (score < 75) return { mortality: '10-30%', prognosis: 'Moderate prognosis' };
    if (score < 100) return { mortality: '30-60%', prognosis: 'Guarded prognosis' };
    if (score < 130) return { mortality: '60-90%', prognosis: 'Poor prognosis' };
    return { mortality: '>90%', prognosis: 'Very poor prognosis - consider palliative care discussion' };
  }

  /**
   * Calculate ABSI (Abbreviated Burn Severity Index)
   */
  calculateABSI(
    age: number,
    gender: 'male' | 'female',
    tbsa: number,
    hasFullThickness: boolean,
    hasInhalationInjury: boolean
  ): ABSIScore {
    // Age points
    let agePoints = 0;
    // Tobiasen 1982: 0–20 y 1, 21–40 2, 41–60 3, 61–80 4, over 80 5.
    if (age <= 20) agePoints = 1;
    else if (age <= 40) agePoints = 2;
    else if (age <= 60) agePoints = 3;
    else if (age <= 80) agePoints = 4;
    else agePoints = 5;

    // Sex points
    // Tobiasen: female 1, male 0 (was the wrong way round — fixed 30 Dec 2026, owner decision).
    const sexPoints = gender === 'female' ? 1 : 0;

    // TBSA points
    let tbsaPoints = 0;
    if (tbsa <= 10) tbsaPoints = 1;
    else if (tbsa <= 20) tbsaPoints = 2;
    else if (tbsa <= 30) tbsaPoints = 3;
    else if (tbsa <= 40) tbsaPoints = 4;
    else if (tbsa <= 50) tbsaPoints = 5;
    else if (tbsa <= 60) tbsaPoints = 6;
    else if (tbsa <= 70) tbsaPoints = 7;
    else if (tbsa <= 80) tbsaPoints = 8;
    else if (tbsa <= 90) tbsaPoints = 9;
    else tbsaPoints = 10;

    // Full thickness points
    const fullThicknessPoints = hasFullThickness ? 1 : 0;

    // Inhalation injury points
    const inhalationInjuryPoints = hasInhalationInjury ? 1 : 0;

    const totalScore = agePoints + sexPoints + tbsaPoints + fullThicknessPoints + inhalationInjuryPoints;

    // Mortality risk interpretation — Tobiasen survival bands (ABSI_BANDS):
    // 2–3 ≥99%, 4–5 98%, 6–7 80–90%, 8–9 50–70%, 10–11 20–40%, 12+ ≤10%.
    const mortalityRisk = this.interpretABSI(totalScore).mortality;

    return {
      agePoints,
      sexPoints,
      tbsaPoints,
      fullThicknessPoints,
      inhalationInjuryPoints,
      totalScore,
      mortalityRisk,
    };
  }

  /** Tobiasen threat band for an ABSI total (see ABSI_BANDS). */
  interpretABSI(totalScore: number): (typeof ABSI_BANDS)[number] {
    return ABSI_BANDS.find(b => totalScore <= b.maxScore) ?? ABSI_BANDS[ABSI_BANDS.length - 1];
  }

  /**
   * ABSI for a saved burn patient, recomputed from the saved age, sex, size,
   * depth and inhalation findings so records saved before the 30 Dec 2026
   * sex-points fix show the current score. Falls back to the stored score
   * (or null) when the inputs are missing.
   */
  absiForPatient(p: Partial<BurnPatient>): ABSIScore | null {
    const tbsa = p.tbsaAssessment?.totalTBSA ?? p.tbsa;
    if (p.age == null || !p.gender || tbsa == null) return p.absiScore ?? null;
    const fullThickness = (p.tbsaAssessment?.regions ?? []).some(r => r.depth === 'full_thickness');
    const inhalation = !!(p.inhalationInjury?.confirmed || p.inhalationInjury?.suspected);
    return this.calculateABSI(p.age, p.gender, tbsa, fullThickness, inhalation);
  }

  /** Child for burn fluids and urine targets (ATLS 10th, owner-confirmed): under 14; age unknown, 30 kg or less. */
  isBurnChild(weightKg?: number | null, ageYears?: number | null): boolean {
    return ageYears != null ? ageYears < 14 : weightKg != null && weightKg <= 30;
  }

  /** Major burn needing formal IV resuscitation (owner decision): 15% TBSA adults, 10% children. */
  majorBurnThreshold(weightKg?: number | null, ageYears?: number | null): number {
    return this.isBurnChild(weightKg, ageYears) ? 10 : 15;
  }

  /** Urine-output target in mL/kg/h (BURN_ALERT_THRESHOLDS): adult 0.5–1, child 1–1.5, pigmented urine or high-voltage 1–1.5. */
  urineOutputTarget(weightKg?: number | null, ageYears?: number | null, opts: { pigment?: boolean; highVoltage?: boolean } = {}): { min: number; max: number } {
    const t = BURN_ALERT_THRESHOLDS.urineOutput;
    if (opts.pigment || opts.highVoltage) return { min: t.pigmentLow, max: t.pigmentHigh };
    return this.isBurnChild(weightKg, ageYears) ? { min: t.childLow, max: t.childHigh } : { min: t.adultLow, max: t.adultHigh };
  }

  /** ATLS 10th starting rate (owner decision, 30 Dec 2026): 2 mL/kg/%TBSA adults, 3 mL children under 14, 4 mL high-voltage electrical. */
  atlsMlPerKg(weightKg: number, ageYears?: number | null, highVoltage = false): number {
    if (highVoltage) return 4;
    return this.isBurnChild(weightKg, ageYears) ? 3 : 2;
  }

  /**
   * The resuscitation plan for a saved burn patient, recomputed now from the
   * saved weight, size, age and time of burn: the stored plan carries the rate
   * as it was at admission (and, for records saved before 30 Dec 2026, the old
   * 4 mL/kg/%TBSA volume). Falls back to the stored plan when inputs are missing.
   */
  resuscitationForPatient(p: Partial<BurnPatient>, now: Date = new Date()): ResuscitationPlan | null {
    const tbsa = p.tbsaAssessment?.totalTBSA ?? p.tbsa;
    if (!p.weight || !tbsa || !p.timeOfBurn) return p.resuscitation ?? null;
    return this.calculateParklandFormula(p.weight, tbsa, new Date(p.timeOfBurn), now, p.age ?? null);
  }

  /**
   * Calculate Parkland Formula for fluid resuscitation
   * Total 24h fluid = rate × weight (kg) × %TBSA, rate from ATLS 10th
   * (2 mL adults, 3 mL children under 14, 4 mL high-voltage electrical)
   * unless opts.mlPerKg is given (owner decision, 30 Dec 2026)
   * First half in first 8 hours from time of burn
   * Second half in next 16 hours
   */
  calculateParklandFormula(
    weightKg: number,
    tbsa: number,
    timeOfBurn: Date,
    currentTime: Date = new Date(),
    ageYears?: number | null,
    opts: { mlPerKg?: number; highVoltage?: boolean } = {}
  ): ResuscitationPlan {
    const mlPerKg = opts.mlPerKg ?? this.atlsMlPerKg(weightKg, ageYears, !!opts.highVoltage);
    const notes: string[] = [`${mlPerKg} mL/kg/%TBSA (ATLS 10th: 2 mL adults, 3 mL children under 14, 4 mL high-voltage electrical) is a starting estimate — titrate hourly to urine output.`];
    const totalVolume24h = mlPerKg * weightKg * tbsa;
    const firstHalfVolume = totalVolume24h / 2;
    const secondHalfVolume = totalVolume24h / 2;

    // Calculate timing
    const burnTime = new Date(timeOfBurn);
    const firstHalfEndTime = new Date(burnTime.getTime() + 8 * 60 * 60 * 1000);
    const resuscitationEndTime = new Date(burnTime.getTime() + 24 * 60 * 60 * 1000);

    // Calculate hours elapsed since burn
    const hoursElapsed = (currentTime.getTime() - burnTime.getTime()) / (1000 * 60 * 60);

    // Calculate current rate based on phase
    let currentRate = 0;
    const remainingVolume = totalVolume24h;

    // Late presentation: giving the whole remaining half over the time left
    // became a huge bolus near the 8-hour mark (7.9 h → 80× the hourly rate).
    // The catch-up rate is capped at twice the scheduled rate and flagged.
    const capAt = (rate: number, scheduled: number, phase: string) => {
      if (rate <= scheduled * 2) return rate;
      notes.push(`Presented late in the ${phase}: catching up would need ${Math.round(rate)} mL/h. Rate capped at 2× the scheduled ${Math.round(scheduled)} mL/h — titrate to urine output; senior review.`);
      return scheduled * 2;
    };
    if (hoursElapsed < 0) {
      notes.push('Burn time is in the future — check the time of injury.');
    } else if (hoursElapsed < 8) {
      currentRate = capAt(firstHalfVolume / (8 - hoursElapsed), firstHalfVolume / 8, 'first 8 hours');
    } else if (hoursElapsed < 24) {
      currentRate = capAt(secondHalfVolume / (24 - hoursElapsed), secondHalfVolume / 16, 'second 16 hours');
    } else {
      notes.push('More than 24 h since the burn — the resuscitation formula no longer applies; give maintenance fluid guided by urine output and ongoing losses.');
    }

    // Children: higher urine-output target, and resuscitation fluid is given
    // on top of dextrose-containing maintenance fluid.
    // Same child rule as the fluid rate (isBurnChild), so the volume and the
    // urine target never disagree about whether this is a child.
    const child = this.isBurnChild(weightKg, ageYears);
    if (child) notes.push('Child: add maintenance fluid (Holliday–Segar, with dextrose) to the resuscitation volume; target urine output 1.0–1.5 mL/kg/h.');

    return {
      protocol: 'parkland',
      fluidType: 'lactated_ringers',
      totalVolume24h: Math.round(totalVolume24h),
      firstHalfVolume: Math.round(firstHalfVolume),
      secondHalfVolume: Math.round(secondHalfVolume),
      currentRate: Math.round(currentRate),
      volumeGiven: 0,
      remainingVolume: Math.round(remainingVolume),
      resuscitationStartTime: burnTime,
      firstHalfEndTime,
      resuscitationEndTime,
      rateAdjustments: [],
      urineOutputTarget: this.urineOutputTarget(weightKg, ageYears, { highVoltage: opts.highVoltage }),
      notes,
    };
  }

  /**
   * Calculate Modified Brooke Formula
   * Total 24h fluid = 2 mL × weight (kg) × %TBSA (less aggressive)
   */
  calculateModifiedBrookeFormula(
    weightKg: number,
    tbsa: number,
    timeOfBurn: Date
  ): ResuscitationPlan {
    // Same timing and rate cap as the ATLS plan, at a fixed 2 mL/kg/%TBSA.
    const plan = this.calculateParklandFormula(weightKg, tbsa, timeOfBurn, new Date(), null, { mlPerKg: 2 });
    plan.protocol = 'modified_brooke';
    return plan;
  }

  /**
   * Calculate urine output in mL/kg/hr
   */
  calculateUrineOutputRate(volumeML: number, weightKg: number, hoursElapsed: number = 1): number {
    return Math.round((volumeML / weightKg / hoursElapsed) * 100) / 100;
  }

  /**
   * Adjust fluid rate based on urine output
   */
  suggestFluidRateAdjustment(
    currentUrineOutput: number, // mL/kg/hr
    currentRate: number, // mL/hr
    isChild: boolean = false
  ): { newRate: number; adjustment: string; urgency: 'routine' | 'urgent' | 'emergent' } {
    const uo = BURN_ALERT_THRESHOLDS.urineOutput;
    const targetMin = isChild ? uo.childLow : uo.adultLow;
    const targetMax = isChild ? uo.childHigh : uo.adultHigh;

    if (currentUrineOutput < targetMin * 0.6) {
      // Severely low - increase by 30%
      return {
        newRate: Math.round(currentRate * 1.3),
        adjustment: 'Increase rate by 30% - severely low UO',
        urgency: 'emergent',
      };
    } else if (currentUrineOutput < targetMin) {
      // Low - increase by 20%
      return {
        newRate: Math.round(currentRate * 1.2),
        adjustment: 'Increase rate by 20% - low UO',
        urgency: 'urgent',
      };
    } else if (currentUrineOutput > targetMax * 1.5) {
      // Very high - decrease by 20%
      return {
        newRate: Math.round(currentRate * 0.8),
        adjustment: 'Decrease rate by 20% - risk of fluid overload',
        urgency: 'routine',
      };
    } else if (currentUrineOutput > targetMax) {
      // High - decrease by 10%
      return {
        newRate: Math.round(currentRate * 0.9),
        adjustment: 'Consider decreasing rate by 10% - high UO',
        urgency: 'routine',
      };
    }

    return {
      newRate: currentRate,
      adjustment: 'On target - maintain current rate',
      urgency: 'routine',
    };
  }

  /**
   * Calculate MAP from BP
   */
  calculateMAP(systolic: number, diastolic: number): number {
    return meanArterialPressure(systolic, diastolic) ?? 0;
  }

  /**
   * Calculate qSOFA score
   */
  calculateQSOFA(rr: number, systolicBP: number, alteredMentation: boolean): { score: number; interpretation: string } {
    const score = assessSepsis({ respiratoryRate: rr, systolicBP, avpu: alteredMentation ? 'V' : 'A' }).qSOFA;

    let interpretation = '';
    if (score >= 2) {
      interpretation = 'High risk of sepsis - consider ICU admission and sepsis workup';
    } else if (score === 1) {
      interpretation = 'Moderate risk - close monitoring advised';
    } else {
      interpretation = 'Low risk - continue routine monitoring';
    }

    return { score, interpretation };
  }

  /**
   * Generate alerts based on current vitals
   */
  generateVitalAlerts(vitals: VitalSign, _patientWeight: number): BurnAlert[] {
    const alerts: BurnAlert[] = [];
    const thresholds = BURN_ALERT_THRESHOLDS.vitals;

    if (vitals.heartRate > thresholds.hrHigh) {
      alerts.push({
        id: uuidv4(),
        type: 'tachycardia',
        severity: 'warning',
        message: `Tachycardia: HR ${vitals.heartRate} bpm`,
        criteria: `HR > ${thresholds.hrHigh} bpm`,
        suggestedAction: 'Assess for pain, hypovolemia, fever, or anxiety. Consider ECG if persistent.',
        createdAt: new Date(),
        status: 'open',
      });
    }

    if (vitals.map < thresholds.mapLow) {
      alerts.push({
        id: uuidv4(),
        type: 'hypotension',
        severity: 'critical',
        message: `Hypotension: MAP ${vitals.map} mmHg`,
        criteria: `MAP < ${thresholds.mapLow} mmHg`,
        suggestedAction: 'Increase fluid rate. If not responding, consider vasopressors and ICU transfer.',
        createdAt: new Date(),
        status: 'open',
      });
    }

    if (vitals.spo2 < thresholds.spo2Low) {
      alerts.push({
        id: uuidv4(),
        type: 'hypoxia',
        severity: 'critical',
        message: `Hypoxia: SpO₂ ${vitals.spo2}%`,
        criteria: `SpO₂ < ${thresholds.spo2Low}%`,
        suggestedAction: 'Increase O₂, check airway, consider ABG, assess for inhalation injury or ARDS.',
        createdAt: new Date(),
        status: 'open',
      });
    }

    if (vitals.temperature > thresholds.tempHigh) {
      alerts.push({
        id: uuidv4(),
        type: 'fever',
        severity: 'warning',
        message: `Fever: Temp ${vitals.temperature}°C`,
        criteria: `Temp > ${thresholds.tempHigh}°C`,
        suggestedAction: 'Consider sepsis workup: blood cultures, wound inspection, CBC, consider antibiotics.',
        createdAt: new Date(),
        status: 'open',
      });
    }

    if (vitals.temperature < thresholds.tempLow) {
      alerts.push({
        id: uuidv4(),
        type: 'hypothermia',
        severity: 'warning',
        message: `Hypothermia: Temp ${vitals.temperature}°C`,
        criteria: `Temp < ${thresholds.tempLow}°C`,
        suggestedAction: 'Warm fluids, warming blankets, increase room temperature, limit wound exposure.',
        createdAt: new Date(),
        status: 'open',
      });
    }

    return alerts;
  }

  /**
   * Generate alert for low urine output
   */
  generateUrineOutputAlert(urineOutputs: UrineOutput[], targetMin: number): BurnAlert | null {
    // Check last 2 consecutive hours
    const recentOutputs = urineOutputs.slice(-2);

    if (recentOutputs.length < 2) return null;

    const allBelowTarget = recentOutputs.every(uo => uo.mlPerKgPerHr < targetMin);

    if (allBelowTarget) {
      const avgUO = recentOutputs.reduce((sum, uo) => sum + uo.mlPerKgPerHr, 0) / recentOutputs.length;
      return {
        id: uuidv4(),
        type: 'low_urine_output',
        severity: avgUO < targetMin * 0.6 ? 'critical' : 'warning',
        message: `Low urine output: ${avgUO.toFixed(2)} mL/kg/hr for 2 consecutive hours`,
        criteria: `UO < ${targetMin} mL/kg/hr for 2 consecutive hours`,
        suggestedAction: 'Increase crystalloid infusion by 20-30%. Reassess in 1 hour. If no improvement, consider vasopressors/ICU.',
        createdAt: new Date(),
        status: 'open',
      };
    }

    return null;
  }

  /**
   * Burn energy and protein targets — delegated to the clinical nutrition
   * engine (Curreri with TBSA capped at 50%; burns protein band from the
   * versioned coefficients). For a full assessment (Toronto, ICU rules,
   * refeeding) use the patient's Clinical Nutrition record.
   */
  calculateNutritionTargets(weightKg: number, tbsa: number): {
    caloriesPerDay: number;
    proteinPerDay: number;
    formula: string;
  } {
    const inputs = { weightKg, tbsaPct: tbsa };
    const body = { kg: weightKg, heightCm: null, bmi: null, ibw: null, adjbw: null };
    const curreri = energyOptions(inputs, body, NUTRITION_CONFIG).find(o => o.id === 'curreri');
    const protein = proteinOf(inputs, body, NUTRITION_CONFIG);
    return {
      caloriesPerDay: curreri?.value ?? 0,
      proteinPerDay: protein?.value ?? 0,
      formula: `${curreri?.method ?? 'Curreri'} (${weightKg} kg, ${tbsa}% TBSA) — overestimates; prefer Toronto/calorimetry. Protein ${protein?.method ?? ''}`,
    };
  }

  /**
   * Determine recommended disposition
   */
  determineDisposition(
    tbsa: number,
    hasInhalationInjury: boolean,
    hasFullThickness: boolean,
    age: number,
    mechanism: BurnMechanism,
    hasCircumferentialBurn: boolean
  ): { disposition: 'ward' | 'icu' | 'burn_center' | 'outpatient'; reasons: string[] } {
    const reasons: string[] = [];
    let disposition: 'ward' | 'icu' | 'burn_center' | 'outpatient' = 'outpatient';

    // ABA Burn Center Referral Criteria
    if (tbsa >= 10) {
      disposition = 'burn_center';
      reasons.push(`TBSA ≥10% (${tbsa}%)`);
    }

    if (hasFullThickness && tbsa >= 5) {
      disposition = 'burn_center';
      reasons.push('Full-thickness burns ≥5% TBSA');
    }

    if (hasInhalationInjury) {
      disposition = 'icu';
      reasons.push('Inhalation injury');
    }

    if (mechanism === 'electrical' || mechanism === 'chemical') {
      disposition = disposition === 'outpatient' ? 'burn_center' : disposition;
      reasons.push(`${mechanism.charAt(0).toUpperCase() + mechanism.slice(1)} burn mechanism`);
    }

    if (hasCircumferentialBurn) {
      disposition = disposition === 'outpatient' ? 'burn_center' : disposition;
      reasons.push('Circumferential burn - escharotomy may be needed');
    }

    if (age < 2 || age > 60) {
      if (disposition === 'outpatient' && tbsa >= 5) {
        disposition = 'ward';
        reasons.push(`Age extremes (${age} years) with significant burn`);
      }
    }

    // Default for small burns
    if (disposition === 'outpatient' && tbsa < 5 && !hasFullThickness) {
      reasons.push('Minor burn - suitable for outpatient management');
    } else if (disposition === 'outpatient' && tbsa >= 5) {
      disposition = 'ward';
      reasons.push(`TBSA ${tbsa}% requires inpatient monitoring`);
    }

    return { disposition, reasons };
  }

  /**
   * Get region display name
   */
  getRegionDisplayName(region: AnatomicalRegion): string {
    const names: Record<AnatomicalRegion, string> = {
      'head_anterior': 'Head (Anterior)',
      'head_posterior': 'Head (Posterior)',
      'neck_anterior': 'Neck (Anterior)',
      'neck_posterior': 'Neck (Posterior)',
      'trunk_anterior': 'Trunk (Anterior)',
      'trunk_posterior': 'Trunk (Posterior)',
      'right_arm_anterior': 'Right Arm (Anterior)',
      'right_arm_posterior': 'Right Arm (Posterior)',
      'left_arm_anterior': 'Left Arm (Anterior)',
      'left_arm_posterior': 'Left Arm (Posterior)',
      'right_hand': 'Right Hand',
      'left_hand': 'Left Hand',
      'genitalia': 'Genitalia/Perineum',
      'right_thigh_anterior': 'Right Thigh (Anterior)',
      'right_thigh_posterior': 'Right Thigh (Posterior)',
      'left_thigh_anterior': 'Left Thigh (Anterior)',
      'left_thigh_posterior': 'Left Thigh (Posterior)',
      'right_leg_anterior': 'Right Lower Leg (Anterior)',
      'right_leg_posterior': 'Right Lower Leg (Posterior)',
      'left_leg_anterior': 'Left Lower Leg (Anterior)',
      'left_leg_posterior': 'Left Lower Leg (Posterior)',
      'right_foot': 'Right Foot',
      'left_foot': 'Left Foot',
    };
    return names[region] || region;
  }

  /**
   * Get depth display name and color
   */
  getDepthInfo(depth: BurnDepth): { name: string; color: string; description: string } {
    const info: Record<BurnDepth, { name: string; color: string; description: string }> = {
      'superficial': {
        name: 'Superficial (1st Degree)',
        color: 'pink',
        description: 'Epidermis only. Red, dry, painful. Heals in 3-5 days without scarring.'
      },
      'superficial_partial': {
        name: 'Superficial Partial (2nd Degree)',
        color: 'red',
        description: 'Epidermis + superficial dermis. Blisters, moist, very painful. Heals in 1-2 weeks.'
      },
      'deep_partial': {
        name: 'Deep Partial (2nd Degree)',
        color: 'yellow',
        description: 'Into deep dermis. May have blisters, less painful. Heals in 2-4 weeks, may scar.'
      },
      'full_thickness': {
        name: 'Full Thickness (3rd Degree)',
        color: 'brown',
        description: 'Entire dermis destroyed. Waxy, leathery, painless. Requires grafting.'
      },
    };
    return info[depth];
  }
}

export const burnCareService = new BurnCareService();
