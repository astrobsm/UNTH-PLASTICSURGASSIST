/**
 * The Limb Salvage pathway, run from the diabetic foot ulcer review.
 *
 * This does not score anything itself: it maps the DFU review's answers onto
 * the app's existing Limb Salvage scorer (services/diabeticFootService — the
 * Wagner, Texas, WIfI, comorbidity, renal, sepsis, arterial, osteomyelitis and
 * demographic components, the total, the risk band and the recommended
 * intervention), so the review and the Limb Salvage page always agree.
 *
 * The total is a sum, so a part that has not been assessed adds nothing and
 * the result under-reads the risk. Every missing part is listed, and the
 * result is marked provisional until the parts that matter are in.
 */
import {
  diabeticFootService as svc,
  type DiabeticFootAssessment,
  type RecommendedIntervention,
  type RiskCategory,
} from '../../services/diabeticFootService';
import { ans, has, n } from '../templates/common';
import { mustOf } from '../templates/holistic';
import type { Answers } from '../templates/types';

const RED = 'dfu_red', DM = 'dfu_dm', ULC = 'dfu_ulcer', PERF = 'dfu_perf', NEURO = 'dfu_neuro', INF = 'dfu_inf', OFF = 'dfu_off';

const list = (a: Answers, s: string, q: string): string[] => (Array.isArray(ans(a, s, q)) ? ans(a, s, q) : []).filter((x: string) => x !== 'None');

export interface LimbSalvageComponent { name: string; score: number | null; detail: string }

export interface LimbSalvageResult {
  totalScore: number;
  riskCategory: RiskCategory;
  riskLabel: string;
  tone: 'ok' | 'warn' | 'danger';
  limbSalvageProbability: number;
  intervention: RecommendedIntervention;
  interventionLabel: string;
  interventionDescription: string;
  /** The pathway's own recommendations, as on the Limb Salvage page. */
  recommendations: string[];
  components: LimbSalvageComponent[];
  /** Parts not yet assessed — each one makes the total read low. */
  missing: string[];
  /** True while a part that can move the decision is still missing. */
  provisional: boolean;
}

const PULSE: Record<string, 'normal' | 'reduced' | 'absent'> = { Palpable: 'normal', Reduced: 'reduced', Absent: 'absent' };
const WAVE: Record<string, 'triphasic' | 'biphasic' | 'monophasic' | 'absent'> = { Triphasic: 'triphasic', Biphasic: 'biphasic', Monophasic: 'monophasic', 'Absent signal': 'absent' };

/** The DFU review's own infection and ischaemia reading, passed in to avoid an import cycle. */
export interface DfuReadings {
  wagner: number | null;
  iwgdf: 1 | 2 | 3 | 4 | null;
  woundGrade: 1 | 2 | 3 | null;
  ischaemiaGrade: 0 | 1 | 2 | 3 | null;
  pad: boolean;
  osteomyelitis: boolean;
}

export function limbSalvageFromDfu(a: Answers, ageYears: number | null, r: DfuReadings): LimbSalvageResult | null {
  if (r.wagner === null) return null;
  const missing: string[] = [];
  const critical: string[] = [];   // missing parts that can move the decision
  const parts: Partial<DiabeticFootAssessment> = {};
  const components: LimbSalvageComponent[] = [];

  // Wagner
  const wagner = r.wagner as 0 | 1 | 2 | 3 | 4 | 5;
  parts.wagnerGrade = svc.calculateWagnerScore(wagner);
  components.push({ name: 'Wagner', score: parts.wagnerGrade.score, detail: `grade ${wagner}` });

  // University of Texas: depth gives the grade, infection and ischaemia the stage.
  const depth = ans(a, ULC, 'depth');
  if (depth || wagner === 0) {
    const tGrade = (wagner === 0 ? 0 : depth === 'Deep — bone or joint' ? 3 : depth === 'Deep — tendon, capsule or muscle' ? 2 : 1) as 0 | 1 | 2 | 3;
    const inf = (r.iwgdf ?? 1) >= 2;
    const stage = inf && r.pad ? 'D' : inf ? 'B' : r.pad ? 'C' : 'A';
    parts.texasClassification = svc.calculateTexasScore(tGrade, stage);
    components.push({ name: 'Texas', score: parts.texasClassification.score, detail: `${tGrade}${stage}` });
  } else { missing.push('Ulcer depth (Texas grade)'); critical.push('depth'); components.push({ name: 'Texas', score: null, detail: 'depth not recorded' }); }

  // WIfI
  if (r.woundGrade !== null && r.ischaemiaGrade !== null && r.iwgdf !== null) {
    parts.wifiClassification = svc.calculateWIfIScore(r.woundGrade, r.ischaemiaGrade, (r.iwgdf - 1) as 0 | 1 | 2 | 3);
    components.push({ name: 'WIfI', score: parts.wifiClassification.score, detail: `W${r.woundGrade} I${r.ischaemiaGrade} fI${r.iwgdf - 1} · stage ${parts.wifiClassification.clinicalStage}` });
  } else {
    if (r.ischaemiaGrade === null) missing.push('ABPI or toe pressure (WIfI ischaemia grade)');
    if (r.iwgdf === null) missing.push('Local signs of infection (WIfI infection grade)');
    if (r.woundGrade === null) missing.push('Ulcer depth / gangrene (WIfI wound grade)');
    critical.push('wifi');
    components.push({ name: 'WIfI', score: null, detail: 'incomplete' });
  }

  // Comorbidities
  const cvd = list(a, DM, 'cvd'), hist = list(a, DM, 'history');
  const kidney = ans(a, DM, 'kidney');
  const egfr = n(a, DM, 'egfr');
  const rbs = n(a, DM, 'rbs'), hba1c = n(a, DM, 'hba1c');
  const must = mustOf(a);
  if (hba1c === null && rbs === null) missing.push('HbA1c or blood glucose (glycaemic control)');
  parts.comorbidities = svc.calculateComorbidityScore({
    hypertension: cvd.includes('Hypertension'),
    coronaryArteryDisease: cvd.includes('Ischaemic heart disease'),
    congestiveHeartFailure: has(a, DM, 'hf', 'Yes'),
    cerebrovascularDisease: cvd.includes('Stroke / TIA'),
    peripheralVascularDisease: r.pad,
    chronicKidneyDisease: kidney === 'CKD — not on dialysis' || kidney === 'On dialysis' || (egfr !== null && egfr < 60),
    dialysis: kidney === 'On dialysis',
    retinopathy: hist.includes('Visual impairment (retinopathy)'),
    neuropathy: /lost/.test(String(ans(a, NEURO, 'monofilament') || '')),
    previousAmputation: hist.some(h => /amputation/.test(h)),
    immunosuppression: false,
    malnutrition: must !== null && must >= 2,
    obesity: false,
    anemia: false,
    hivAids: false,
    malignancy: false,
    hba1c: hba1c ?? 0,
    recentBloodSugarControl: rbs === null ? 'good' : rbs > 15 ? 'poor' : rbs > 10 ? 'moderate' : 'good',
  });
  components.push({ name: 'Comorbidities', score: parts.comorbidities.score, detail: 'diabetes control, heart, kidney, vessels, previous amputation, nutrition' });

  // Renal
  if (egfr !== null) {
    parts.renalStatus = svc.calculateRenalScore({ creatinine: 0, bun: 0, egfr, dialysisDependent: kidney === 'On dialysis' });
    components.push({ name: 'Kidney', score: parts.renalStatus.score, detail: `eGFR ${egfr} · CKD stage ${parts.renalStatus.ckdStage}${kidney === 'On dialysis' ? ' · dialysis' : ''}` });
  } else if (kidney === 'On dialysis') {
    parts.renalStatus = svc.calculateRenalScore({ creatinine: 0, bun: 0, egfr: 10, dialysisDependent: true });
    components.push({ name: 'Kidney', score: parts.renalStatus.score, detail: 'on dialysis' });
  } else { missing.push('eGFR (kidney)'); components.push({ name: 'Kidney', score: null, detail: 'eGFR not entered' }); }

  // Sepsis
  const temp = n(a, RED, 'temp'), hr = n(a, RED, 'hr');
  if (temp !== null && hr !== null) {
    const emerg = list(a, RED, 'emergency'), local = list(a, INF, 'local');
    const nn = (v: number | null) => (v === null ? NaN : v);
    parts.sepsisAssessment = svc.calculateSepsisScore({
      temperature: temp, heartRate: hr, respiratoryRate: nn(n(a, RED, 'rr')), wbc: nn(n(a, RED, 'wbc')),
      alteredMentation: false, systolicBP: nn(n(a, RED, 'sbp')), crp: n(a, INF, 'crp') ?? 0,
      fever: temp > 38, chills: false,
      localCellulitis: !!ans(a, INF, 'erythema') && ans(a, INF, 'erythema') !== 'None',
      lymphangitis: list(a, INF, 'deep').includes('Lymphangitis'),
      purulentDischarge: local.includes('Purulent discharge'),
      crepitus: emerg.includes('Crepitus / gas in the tissues') || has(a, INF, 'xray', 'Gas in the soft tissue'),
      foulSmell: false,
    });
    components.push({ name: 'Sepsis', score: parts.sepsisAssessment.score, detail: `SIRS ${parts.sepsisAssessment.sirsScore} · qSOFA ${parts.sepsisAssessment.qsofaScore} · ${parts.sepsisAssessment.sepsisLikelihood}` });
  } else { missing.push('Temperature and heart rate (sepsis)'); critical.push('sepsis'); components.push({ name: 'Sepsis', score: null, detail: 'observations not entered' }); }

  // Arterial
  const abi = n(a, PERF, 'abi'), toe = n(a, PERF, 'toe_p'), dop = ans(a, PERF, 'doppler');
  const dp = ans(a, PERF, 'dp'), pt = ans(a, PERF, 'pt');
  if (abi !== null || toe !== null || WAVE[dop] || (dp && pt)) {
    parts.arterialDoppler = svc.calculateArterialScore({
      abiRight: NaN, abiLeft: NaN, affectedSideABI: abi as number,
      toePressure: toe ?? undefined,
      waveformType: WAVE[dop] ?? 'triphasic',
      dorsalisPedis: PULSE[dp] ?? 'normal', posteriorTibial: PULSE[pt] ?? 'normal', peroneal: 'normal',
      stenosisPresent: false, vesselCalcification: abi !== null && abi > 1.3, incompressibleVessels: abi !== null && abi > 1.3,
    });
    components.push({ name: 'Arterial', score: parts.arterialDoppler.score, detail: parts.arterialDoppler.interpretation });
    if (abi === null && toe === null) { missing.push('ABPI or toe pressure (arterial)'); critical.push('perfusion'); }
    if (!WAVE[dop]) missing.push('Arterial Doppler waveform');
  } else { missing.push('Pulses, ABPI, toe pressure or Doppler (arterial)'); critical.push('perfusion'); components.push({ name: 'Arterial', score: null, detail: 'not assessed' }); }

  // Osteomyelitis
  const xray = ans(a, INF, 'xray');
  parts.osteomyelitis = svc.calculateOsteomyelitisScore({
    probeTosBone: has(a, ULC, 'probe', 'Positive — bone felt'),
    visibleBone: depth === 'Deep — bone or joint',
    sausageToe: false,
    xrayFindings: xray === 'Osteomyelitis changes' ? 'definite' : xray && xray !== 'Not done' ? 'normal' : 'normal',
    mriPerformed: false, boneScintgraphyPerformed: false, boneBiopsyPerformed: false,
    esr: n(a, INF, 'esr') ?? undefined, crp: n(a, INF, 'crp') ?? undefined,
    ulcerDuration: n(a, ULC, 'duration_wk') ?? 0,
    previousAntibioticCourses: 0,
  });
  components.push({ name: 'Osteomyelitis', score: parts.osteomyelitis.score, detail: parts.osteomyelitis.osteomyelitisLikelihood });
  if (!xray || xray === 'Not done') missing.push('Foot X-ray (osteomyelitis)');

  // Demographics
  const sexAns = String(ans(a, 'nutrition', 'sex') || '');
  const walk = ans(a, OFF, 'ambulation');
  const smoke = ans(a, DM, 'smoking');
  if (ageYears === null) missing.push('Age (patient record)');
  if (!sexAns) missing.push('Sex (nutrition section)');
  if (!walk) missing.push('Walking before the ulcer');
  const demographics = {
    age: ageYears ?? 0,
    gender: (/^m/i.test(sexAns) ? 'male' : 'female') as 'male' | 'female',
    diabetesType: (ans(a, DM, 'dm_type') === 'Type 1' ? 'type1' : 'type2') as 'type1' | 'type2',
    diabetesDuration: n(a, DM, 'dm_years') ?? 0,
    smokingStatus: (smoke === 'Current smoker' ? 'current' : smoke === 'Ex-smoker' ? 'former' : 'never') as 'current' | 'former' | 'never',
    ambulatoryStatus: (walk === 'Not walking (chair or bed)' ? 'non-ambulatory' : walk === 'Walks with an aid / limited' ? 'limited' : 'ambulatory') as 'ambulatory' | 'limited' | 'non-ambulatory',
  };
  parts.demographics = demographics;
  components.push({ name: 'Patient factors', score: svc.calculateDemographicsScore(demographics), detail: 'age, sex, years with diabetes, smoking, walking' });

  // Venous Doppler is on the full Limb Salvage page only.
  components.push({ name: 'Venous', score: null, detail: 'not part of this review — on the Limb Salvage page' });

  const total = svc.calculateTotalScore(parts);
  const full = { ...parts, ...total } as DiabeticFootAssessment;
  const rec = svc.generateRecommendations(full);
  const risk = svc.getRiskCategoryDisplay(total.riskCategory);
  const iv = svc.getInterventionDisplay(rec.recommendedIntervention);
  return {
    totalScore: total.totalScore,
    riskCategory: total.riskCategory,
    riskLabel: risk.label,
    tone: total.riskCategory === 'low_risk_limb_salvage_likely' ? 'ok' : total.riskCategory === 'moderate_risk_limb_salvage_possible' ? 'warn' : 'danger',
    limbSalvageProbability: total.limbSalvageProbability,
    intervention: rec.recommendedIntervention,
    interventionLabel: iv.label,
    interventionDescription: iv.description,
    recommendations: rec.detailedRecommendations,
    components,
    missing,
    provisional: critical.length > 0,
  };
}

/** Amputation, at any level, is the pathway's leading option. */
export const isAmputation = (i: RecommendedIntervention) => /amputation/.test(i);
