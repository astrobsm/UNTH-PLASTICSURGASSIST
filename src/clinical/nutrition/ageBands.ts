/**
 * Age-band requirements: infants 6–12 months, children 1–9, adolescents
 * 10–17, older adults, pregnancy and breastfeeding. The adult engine
 * (requirements.ts) stays as it is; this module supplies the figures the
 * adult equations cannot, and assess.ts picks between them.
 *
 * Every figure here is taken from a named table and carries that source.
 * Targets for children, pregnancy and breastfeeding are shown with a
 * specialist sign-off notice: they are guide values for healthy people,
 * adapted for illness by clinical judgement, and need paediatric or
 * obstetric confirmation before use.
 */
import type { Calc, NutritionInputs } from './types';

const r0 = (x: number) => Math.round(x);
const r2 = (x: number) => Math.round(x * 100) / 100;
const pos = (x: number | null | undefined): x is number => typeof x === 'number' && Number.isFinite(x) && x > 0;

export type AgeBand = 'infant_under6m' | 'infant_6_12m' | 'child_1_9' | 'adolescent_10_17' | 'adult' | 'older';

export const AGE_BAND_LABEL: Record<AgeBand, string> = {
  infant_under6m: 'Infant under 6 months',
  infant_6_12m: 'Infant 6–12 months',
  child_1_9: 'Child 1–9 years',
  adolescent_10_17: 'Adolescent 10–17 years',
  adult: 'Adult',
  older: 'Older adult (65 years and over)',
};

export const PAEDIATRIC_SIGNOFF = 'Paediatric targets — judgement numbers confirmed by the owner (30 Dec 2026); check against the child\'s own paediatric team';
/** Diluted F-100 for infants under 6 months with SAM = F-100 + 35% water (WHO 2013 wording; owner\'s choice, 30 Dec 2026). */
export const DILUTED_F100_EXTRA_WATER = 0.35;
export const OBSTETRIC_SIGNOFF = 'Pregnancy/breastfeeding targets — needs obstetric/dietitian confirmation before use';

/** Age in months when known, else from years (a whole-year age of 0 is treated as "under 1, months unknown"). */
export function ageInMonths(i: Pick<NutritionInputs, 'ageYears' | 'ageMonths'>): number | null {
  if (typeof i.ageMonths === 'number' && Number.isFinite(i.ageMonths) && i.ageMonths >= 0) return i.ageMonths;
  if (typeof i.ageYears === 'number' && Number.isFinite(i.ageYears) && i.ageYears >= 0) return i.ageYears * 12;
  return null;
}

export function ageBandOf(i: Pick<NutritionInputs, 'ageYears' | 'ageMonths'>): AgeBand | null {
  const m = ageInMonths(i);
  if (m === null) return null;
  if (m < 6) return 'infant_under6m';
  if (m < 12) return 'infant_6_12m';
  if (m < 120) return 'child_1_9';
  if (m < 216) return 'adolescent_10_17';
  return m >= 65 * 12 ? 'older' : 'adult';
}
export const isChildBand = (b: AgeBand | null) => b === 'infant_under6m' || b === 'infant_6_12m' || b === 'child_1_9' || b === 'adolescent_10_17';

// ── Energy ──────────────────────────────────────────────────────────────────
const FAO2004 = 'FAO/WHO/UNU 2004 Human energy requirements';

/** FAO 2004 Table 3.3 — breastfed infants, kcal/kg/day, month of life 6…12 (index 0 = month 6). */
const INFANT_KCAL_KG: Record<'male' | 'female', number[]> = {
  male: [78, 76, 77, 77, 79, 79, 79],
  female: [79, 76, 76, 76, 77, 77, 77],
};
/** FAO 2004 Table 3.3 — formula-fed infants, kcal/kg/day, months 6…12. */
const INFANT_FORMULA_KCAL_KG: Record<'male' | 'female', number[]> = {
  male: [83, 81, 81, 81, 82, 82, 82],
  female: [85, 81, 81, 81, 81, 81, 81],
};
/** FAO 2004 Tables 4.5/4.6 — moderate activity, kcal/kg/day, age 1–2 … 17–18 (index 0 = 1–2 y). */
const CHILD_KCAL_KG: Record<'male' | 'female', number[]> = {
  male: [82, 84, 80, 77, 74, 73, 71, 69, 67, 65, 62, 60, 58, 56, 53, 52, 50],
  female: [80, 81, 77, 74, 72, 69, 67, 64, 61, 58, 55, 52, 49, 47, 45, 44, 44],
};
/** FAO 2004 §4.4.2: from 6 years, light = moderate × 0.85, vigorous = moderate × 1.15. */
const LIGHT = 0.85;

export interface AgeEnergy extends Calc {
  id: string;
  label: string;
  low?: number;
  high?: number;
  warnings: string[];
}

/**
 * Child and adolescent energy, kcal/day. Moderate activity under 6 years (one
 * value only); from 6 years, light activity when bedbound or chair-bound.
 */
export function childEnergy(i: NutritionInputs, kg: number | null): AgeEnergy[] {
  const out: AgeEnergy[] = [];
  const m = ageInMonths(i);
  if (m === null || m < 6 || m >= 216 || !pos(kg)) return out;
  const sex = i.sex === 'female' ? 'female' : 'male';
  const sexAssumed = !i.sex ? ['Sex not recorded — boys’ values used'] : [];
  if (m < 12) {
    const idx = Math.min(6, Math.max(0, Math.floor(m) - 6));
    const formula = i.breastfed === false;
    const per = (formula ? INFANT_FORMULA_KCAL_KG : INFANT_KCAL_KG)[sex][idx];
    out.push({
      id: 'fao_infant', label: `Infant ${Math.floor(m)} months (${formula ? 'not breastfed' : 'breastfed'})`, value: r0(per * kg), method: `${per} kcal/kg/day × ${kg} kg`,
      inputs: { ageMonths: Math.floor(m), weightKg: kg, sex, breastfed: !formula }, assumptions: [...sexAssumed, ...(i.breastfed == null ? ['Breastfeeding not recorded — breastfed values used'] : [])],
      warnings: [], source: `${FAO2004}, Table 3.3`,
    });
    return out;
  }
  const yr = Math.min(16, Math.floor(m / 12) - 1);
  const mod = CHILD_KCAL_KG[sex][yr];
  const ageY = Math.floor(m / 12);
  const resting = i.mobility === 'bedbound' || i.mobility === 'chair';
  const per = ageY >= 6 && resting ? r2(mod * LIGHT) : mod;
  const assumptions = [...sexAssumed];
  if (ageY >= 6 && resting) assumptions.push('Bedbound or chair-bound — light activity (moderate × 0.85)');
  if (ageY >= 6 && !i.mobility) assumptions.push('Mobility not stated — moderate activity used');
  if (ageY < 6) assumptions.push('Under 6 years the report gives one value (moderate activity)');
  out.push({
    id: 'fao_child', label: `${ageY} years, ${ageY >= 6 && resting ? 'light' : 'moderate'} activity (FAO/WHO/UNU)`, value: r0(per * kg),
    low: ageY >= 6 ? r0(mod * LIGHT * kg) : undefined, high: ageY >= 6 ? r0(mod * kg) : undefined,
    method: `${per} kcal/kg/day × ${kg} kg (age ${ageY}–${ageY + 1} y, ${sex === 'male' ? 'boys' : 'girls'})`, inputs: { ageYears: ageY, weightKg: kg, sex },
    assumptions, warnings: ['Per-kg values assume a weight near the median for age — for a child well above or below it, compare the equation below and ask the dietitian'],
    source: `${FAO2004}, Tables ${sex === 'male' ? '4.5' : '4.6'}`,
  });
  // FAO 2004 quadratic TEE (MJ/day), without growth energy (small after age 2).
  const tee = sex === 'male' ? 1.298 + 0.265 * kg - 0.0011 * kg * kg : 1.102 + 0.273 * kg - 0.0019 * kg * kg;
  const eq = tee * 239.006 * (ageY >= 6 && resting ? LIGHT : 1);
  out.push({
    id: 'fao_child_eq', label: 'FAO/WHO/UNU weight equation', value: r0(eq),
    method: `${sex === 'male' ? '1.298 + 0.265W − 0.0011W²' : '1.102 + 0.273W − 0.0019W²'} MJ/day${ageY >= 6 && resting ? ' × 0.85' : ''}`, inputs: { weightKg: kg, sex },
    assumptions: ['Excludes energy for growth (about 1–2% after age 2)'], warnings: [], source: `${FAO2004}, §4.3`,
  });
  return out;
}

/** Trimester or months of breastfeeding → extra energy and protein (FAO 2004 ch. 6–7; WHO TRS 935 Table 48). */
export const PREGNANCY_ADVICE = [
  'Daily iron 30–60 mg and folic acid 400 µg (WHO antenatal care 2016) — prescriber to confirm',
  'Extra protein from ordinary food; high-protein supplements are not recommended (WHO ANC 2016)',
  'Keep caffeine below 300 mg a day (WHO; NHS advises 200 mg); avoid alcohol',
  'Avoid liver and liver products in large amounts (vitamin A), raw or undercooked meat, fish and eggs, and unpasteurised milk',
  'Drink about 300 mL more a day than usual (EFSA 2010)',
];
export const LACTATION_ADVICE = [
  'Drink to thirst — about 700 mL more a day than usual (EFSA 2010)',
  'Extra protein from ordinary food',
];
export function maternalExtras(i: NutritionInputs): { kcal: number; proteinG: number; label: string; assumptions: string[]; advice: string[]; source: string } | null {
  if (i.pregnant) {
    const t = i.trimester ?? null;
    const tri = t ?? 2;
    const kcal = tri === 1 ? 85 : tri === 2 ? 285 : 475;
    const protein = tri === 1 ? 1 : tri === 2 ? 10 : 31;
    return {
      kcal, proteinG: protein, label: `Pregnancy, trimester ${tri}`, advice: PREGNANCY_ADVICE,
      assumptions: [...(t ? [] : ['Trimester not recorded — trimester 2 used']), 'Use the pre-pregnancy (or first-trimester) weight for the per-kg part'],
      source: 'FAO/WHO/UNU 2004 ch. 6 (+85/+285/+475 kcal); WHO TRS 935 Table 48 (+1/+10/+31 g protein)',
    };
  }
  if (i.lactating) {
    const late = (i.lactationMonths ?? 0) >= 6;
    return {
      kcal: late ? 460 : 505, proteinG: late ? 12.5 : 19, advice: LACTATION_ADVICE, label: `Breastfeeding, ${late ? 'after 6 months' : 'first 6 months'}`,
      assumptions: [...(i.lactationMonths == null ? ['Months of breastfeeding not recorded — first-6-months figures used'] : []),
        ...(late ? [] : ['Undernourished mother or low pregnancy weight gain: FAO gives +675 kcal/day instead'])],
      source: 'FAO/WHO/UNU 2004 §7.2 (+505 / about +460 kcal, well-nourished mother); WHO TRS 935 Table 15 (+19 / +12.5 g protein)',
    };
  }
  return null;
}

// ── Protein ─────────────────────────────────────────────────────────────────
/** WHO TRS 935 Table 33a — safe level, g/kg/day, ages 0.5, 1, 1.5, 2 … 10 y. */
const PROT_AGE = [0.5, 1, 1.5, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const PROT_KG = [1.31, 1.14, 1.03, 0.97, 0.90, 0.86, 0.85, 0.89, 0.91, 0.92, 0.92, 0.91];
/** WHO TRS 935 Table 33b — adolescents 11…18 y. Girls 12 and 13 corrected from the misprinted 1.89/1.88. */
const PROT_TEEN: Record<'male' | 'female', number[]> = {
  male: [0.91, 0.90, 0.90, 0.89, 0.88, 0.87, 0.86, 0.85],
  female: [0.90, 0.89, 0.88, 0.87, 0.85, 0.84, 0.83, 0.82],
};

/** Healthy-child safe protein level, g/kg/day (interpolated by age). */
export function childSafeProteinPerKg(ageMonths: number, sex?: 'male' | 'female' | null): number {
  const y = ageMonths / 12;
  if (y <= 0.5) return PROT_KG[0];
  if (y >= 10.5) {
    const idx = Math.min(7, Math.max(0, Math.floor(y) - 11));
    return PROT_TEEN[sex === 'female' ? 'female' : 'male'][idx];
  }
  for (let k = 1; k < PROT_AGE.length; k++) {
    if (y <= PROT_AGE[k]) {
      const a = PROT_AGE[k - 1], b = PROT_AGE[k];
      return r2(PROT_KG[k - 1] + ((PROT_KG[k] - PROT_KG[k - 1]) * (y - a)) / (b - a));
    }
  }
  return PROT_KG[PROT_KG.length - 1];
}

/**
 * Illness floor for children. A healthy-child safe level is too low for a
 * healing wound, burn or critical illness; ASPEN/SCCM 2017 paediatric
 * critical care gives a minimum of 1.5 g/kg/day. Used for open wounds too,
 * as a clinical judgement that needs paediatric sign-off.
 */
export const CHILD_ILL_PROTEIN_PER_KG = 1.5;

export interface ChildProtein extends Calc {
  low: number; high: number; perKg: number; basis: string; warnings: string[];
}
export function childProtein(i: NutritionInputs, kg: number | null, ill: boolean): ChildProtein | null {
  const m = ageInMonths(i);
  if (m === null || m < 6 || m >= 216 || !pos(kg)) return null;
  const safe = childSafeProteinPerKg(m, i.sex ?? null);
  const per = ill ? Math.max(safe, CHILD_ILL_PROTEIN_PER_KG) : safe;
  return {
    value: r0(per * kg), low: r0(safe * kg), high: r0(Math.max(per, safe) * kg), perKg: per, basis: 'actual weight',
    method: ill
      ? `Healing wound / catabolic illness: ${CHILD_ILL_PROTEIN_PER_KG} g/kg (healthy-child safe level ${safe} g/kg)`
      : `Healthy-child safe level ${safe} g/kg/day`,
    inputs: { ageMonths: Math.floor(m), weightKg: kg, sex: i.sex ?? null },
    assumptions: ill ? ['[Judgement] 1.5 g/kg for a sick child is a clinical floor, not a WHO figure'] : [],
    warnings: [],
    source: ill ? 'WHO TRS 935 (2007) Tables 33a/33b; ASPEN/SCCM 2017 paediatric critical care (≥ 1.5 g/kg)' : 'WHO TRS 935 (2007) Tables 33a/33b',
  };
}

// ── Fluid ───────────────────────────────────────────────────────────────────
/** Holliday–Segar: 100 mL/kg for the first 10 kg, 50 for the next 10, 20 above; capped at 2,500 mL (male) / 2,000 mL (female). */
export function hollidaySegar(kg: number, sex?: 'male' | 'female' | null): number {
  const v = Math.min(kg, 10) * 100 + Math.max(0, Math.min(kg, 20) - 10) * 50 + Math.max(0, kg - 20) * 20;
  return r0(Math.min(v, sex === 'female' ? 2000 : 2500));
}
export function childFluid(i: NutritionInputs, kg: number | null): (Calc & { low: number; high: number; flags: string[] }) | null {
  if (!pos(kg)) return null;
  const v = hollidaySegar(kg, i.sex ?? null);
  const flags = ['Total water from drinks, milk and food. Holliday–Segar is an IV maintenance rule used here as an oral guide'];
  if ((i.tbsaPct ?? 0) > 0) flags.push('Burns: resuscitation and evaporative losses follow the burns protocol — this is maintenance only');
  if (i.heartFailure || i.ckd || i.liverDisease) flags.push('Heart, kidney or liver disease — fluid limit per paediatrician');
  if (pos(i.tMaxC) && i.tMaxC > 37.5) flags.push(`Fever ${i.tMaxC} °C — extra fluid may be needed; clinician to review`);
  return {
    value: v, low: r0(v * 0.9), high: r0(v * 1.1), flags, method: '100 mL/kg (first 10 kg) + 50 mL/kg (next 10 kg) + 20 mL/kg (above 20 kg)',
    inputs: { weightKg: kg }, assumptions: [], source: 'Holliday & Segar, Pediatrics 1957; NICE NG29 §1.4.1 (caps 2,500 mL male / 2,000 mL female)',
  };
}

// ── Severe acute malnutrition (therapeutic feeds) ───────────────────────────
export const SAM_SIGNOFF = 'Therapeutic feeding volumes — consultant/paediatric dietitian must review before use';
const PB13 = 'WHO Pocket Book of Hospital Care for Children 2013, ch. 7';

export type SamPhase = 'stabilisation' | 'transition' | 'rehabilitation';

export interface SamFeedRow { label: string; detail: string }
export interface SamResult {
  present: boolean;
  /** Why it was diagnosed (or why it could not be assessed). */
  criteria: string[];
  /** Inpatient care is needed: a complication, danger sign, oedema +++ or failed appetite test. */
  inpatient: boolean;
  inpatientReasons: string[];
  phase: SamPhase;
  feeds: SamFeedRow[];
  rutfSachetsPerDay: number | null;
  notes: string[];
  sources: string[];
}

/** RUTF sachets/day by weight, PB13 p.214: [minKg, transition 150 kcal/kg, rehabilitation 200 kcal/kg]. */
const RUTF_TABLE: [number, number, number][] = [
  [4.0, 1.5, 2.0], [5.0, 2.1, 2.5], [7.0, 2.5, 3.0], [8.5, 2.8, 3.5], [9.5, 3.1, 4.0], [10.5, 3.6, 4.5], [12.0, 4.0, 5.0],
];
export function rutfSachets(kg: number, phase: 'transition' | 'rehabilitation'): number | null {
  if (kg < 4) return null;
  let row = RUTF_TABLE[0];
  for (const r of RUTF_TABLE) if (kg >= r[0]) row = r;
  return phase === 'transition' ? row[1] : row[2];
}

/** M99 Table 14: older children's starting needs, kcal/kg/d and F-75 / F-100 mL/kg/hour. */
const OLDER_SAM: { from: number; kcal: number; f75: number; f100: number }[] = [
  { from: 7, kcal: 75, f75: 4.2, f100: 3.0 }, { from: 11, kcal: 60, f75: 3.5, f100: 2.5 }, { from: 15, kcal: 50, f75: 2.8, f100: 2.0 },
];

/**
 * Severe acute malnutrition: WHO criteria for 6–59 months (WHZ < −3, MUAC
 * < 11.5 cm, bilateral pitting oedema). From 5 years the WHO guidelines give
 * no MUAC cut-off; oedema or a clinician-entered BMI-for-age z-score < −3 is
 * used and marked as needing confirmation.
 */
export function samOf(i: NutritionInputs, kg: number | null): SamResult | null {
  const m = ageInMonths(i);
  if (m === null || m < 6 || m >= 216) return null;
  const criteria: string[] = [];
  const oedema = i.oedema && i.oedema !== 'none' ? i.oedema : null;
  const under5 = m < 60;
  if (oedema) criteria.push(`Bilateral pitting oedema (${oedema === 'mild' ? '+' : oedema === 'moderate' ? '++' : '+++'})`);
  if (under5) {
    if (pos(i.muacCm) && i.muacCm < 11.5) criteria.push(`MUAC ${i.muacCm} cm < 11.5 cm`);
    if (typeof i.whz === 'number' && i.whz < -3) criteria.push(`Weight-for-height z-score ${i.whz} < −3`);
  } else if (typeof i.bmiForAgeZ === 'number' && i.bmiForAgeZ < -3) {
    criteria.push(`BMI-for-age z-score ${i.bmiForAgeZ} < −3 (WHO 2007 reference — confirm)`);
  }
  const present = criteria.length > 0;
  const inpatientReasons: string[] = [];
  if (present) {
    if (i.dangerSign) inpatientReasons.push('IMCI danger sign or medical complication');
    if (oedema === 'severe') inpatientReasons.push('Oedema +++');
    if (i.appetiteTest === 'fail') inpatientReasons.push('Failed RUTF appetite test');
    if (i.appetiteTest == null && !i.dangerSign) inpatientReasons.push('Appetite test not recorded — do it before choosing outpatient care');
    if (!under5) inpatientReasons.push('Over 5 years — WHO outpatient criteria do not cover this age; treat as inpatient');
  }
  const inpatient = inpatientReasons.length > 0;
  const phase: SamPhase = i.samPhase ?? (inpatient ? 'stabilisation' : 'rehabilitation');
  const feeds: SamFeedRow[] = [];
  const notes: string[] = [];
  let sachets: number | null = null;
  const sources = [PB13, 'WHO 2013 Guideline: updates on the management of SAM', 'WHO 2023 Guideline on the prevention and management of wasting'];
  if (present && pos(kg)) {
    const ageY = Math.floor(m / 12);
    const older = ageY >= 7 ? [...OLDER_SAM].reverse().find(r => ageY >= r.from)! : null;
    if (phase === 'stabilisation') {
      if (older) {
        feeds.push({ label: 'F-75 (stabilisation)', detail: `${r0(older.f75 * kg)} mL/hour (${older.f75} mL/kg/h ≈ ${older.kcal} kcal/kg/day); needs vary ±30%` });
        sources.push('WHO 1999 Management of severe malnutrition, Table 14 (older children)');
      } else {
        const perDay = oedema === 'severe' ? 100 : 130;
        const f = perDay / 130;
        feeds.push({ label: 'F-75 (stabilisation)', detail: `${r0(perDay * kg)} mL/day (${perDay} mL/kg/day${oedema === 'severe' ? ', reduced for oedema +++' : ''}) = ${r0(perDay * kg * 0.75)} kcal, ${Math.round(perDay * kg * 0.009 * 10) / 10} g protein` });
        feeds.push({ label: 'Days 1–2', detail: `every 2 hours, 12 feeds of ${r0(11 * f * kg)} mL` });
        feeds.push({ label: 'Days 3–5', detail: `every 3 hours, 8 feeds of ${r0(16 * f * kg)} mL` });
        feeds.push({ label: 'Day 6 on', detail: `every 4 hours, 6 feeds of ${r0(22 * f * kg)} mL` });
      }
      notes.push('Feed day and night. Tube-feed if intake stays below 80 kcal/kg/day; remove the tube when ¾ of the day’s feeds are taken orally');
      notes.push('Move to transition when appetite returns, there is no hypoglycaemia and oedema is falling');
    } else if (phase === 'transition') {
      feeds.push({ label: 'F-100 (transition)', detail: `the same volume as the F-75 for 2 days (${r0(130 * kg)} mL/day), then add 10 mL to each feed until some is left (usually about ${r0(200 * kg)} mL/day)` });
      sachets = rutfSachets(kg, 'transition');
      feeds.push({ label: 'or RUTF (transition)', detail: `${sachets ?? '—'} sachets/day (150 kcal/kg/day; one 92 g sachet = 500 kcal); top up with F-75 if not finished. WHO 2013 gives a lower range, 100–135 kcal/kg/day` });
      notes.push('Stop and reduce if breathing rises 5/min and pulse 25/min on two readings 4 hours apart');
    } else {
      feeds.push({ label: 'F-100 (rehabilitation)', detail: `${r0(150 * kg)}–${r0(220 * kg)} mL/day (150–220 kcal/kg/day, ${r0(150 * kg * 0.029)}–${r0(220 * kg * 0.029)} g protein); below 130 kcal/kg/day is failing` });
      sachets = rutfSachets(kg, 'rehabilitation');
      feeds.push({ label: 'or RUTF (rehabilitation)', detail: `${sachets ?? '—'} sachets/day (200 kcal/kg/day). Outpatients: 150–185 kcal/kg/day = ${Math.round((150 * kg) / 500 * 10) / 10}–${Math.round((185 * kg) / 500 * 10) / 10} sachets (WHO 2023)` });
      notes.push('Weigh every 3 days: under 5 g/kg/day is poor (reassess fully), 5–10 moderate, over 10 good');
      notes.push('Offer water freely with RUTF; continue breastfeeding');
    }
    if (kg < 4) notes.push('Under 4 kg: RUTF is not used; full-strength F-100 is not given under 3 kg — specialist plan');
    notes.push('No iron in stabilisation; no extra vitamin A, folic acid or iron when on WHO-specification F-75/F-100/RUTF (they are fortified)');
    notes.push('Recovery: WHZ ≥ −2 and MUAC ≥ 12.5 cm on two visits and no oedema for two visits (WHO 2023)');
  } else if (present) notes.push('Weigh the child to calculate feed volumes');
  if (!present && under5 && !pos(i.muacCm) && i.whz == null && !oedema) criteria.push('Not assessed — record MUAC, oedema or weight-for-height z-score');
  return { present, criteria, inpatient, inpatientReasons, phase, feeds, rutfSachetsPerDay: sachets, notes, sources };
}

// ── Infants 6–12 months: energy from complementary foods ────────────────────
/**
 * WHO Guiding Principles for Complementary Feeding of the Breastfed Child
 * (PAHO/WHO 2003): energy needed from foods with an average breast-milk intake
 * in developing countries, and meals a day.
 */
const COMP = {
  '6_8': { kcal: 200, totalKcal: 615, meals: '2–3 meals a day, plus 1–2 snacks if wanted' },
  '9_11': { kcal: 300, totalKcal: 686, meals: '3–4 meals a day plus 1–2 snacks' },
} as const;

export interface Complementary {
  kcal: number;
  proteinG: number;
  meals: string;
  texture: 'pureed' | 'minced_moist';
  breastfed: boolean;
  method: string;
  notes: string[];
  source: string;
}
export function complementaryOf(i: NutritionInputs, totalKcal: number | null, totalProteinG: number | null): Complementary | null {
  const m = ageInMonths(i);
  if (m === null || m < 6 || m >= 12) return null;
  const k = m < 9 ? COMP['6_8'] : COMP['9_11'];
  const texture = m < 9 ? 'pureed' : 'minced_moist';
  const notes = [
    'Breastfeed on demand, day and night, before offering food',
    'No honey, tea, coffee, sugary drinks, added salt or seasoning cubes before 12 months',
    'Whole nuts, groundnuts and hard pieces are a choking risk — offer as smooth paste',
    'Include an animal-source food (egg, fish, liver, meat) daily where possible, and a vitamin A-rich fruit or vegetable',
  ];
  if (i.breastfed === false) {
    return {
      kcal: totalKcal ?? 0, proteinG: totalProteinG ?? 0, meals: '4–5 meals a day plus 1–2 snacks, with 200–400 mL milk a day', texture, breastfed: false,
      method: 'Not breastfed: the whole day’s energy and protein come from food and milk', notes: notes.slice(1),
      source: 'WHO Guiding principles for feeding non-breastfed children 6–24 months (2005)',
    };
  }
  // Food's share of protein taken as its share of energy (200 of 615 kcal at 6–8 months, 300 of 686 at 9–11).
  const share = k.kcal / k.totalKcal;
  const prot = totalProteinG != null ? Math.max(1, r0(totalProteinG * share)) : 0;
  return {
    kcal: k.kcal, proteinG: prot, meals: k.meals, texture, breastfed: true,
    method: `${k.kcal} kcal/day from food with average breast-milk intake (of about ${k.totalKcal} kcal/day in all); protein from food = ${Math.round(share * 100)}% of the ${totalProteinG ?? '—'} g total [Judgement: same share as energy]`,
    notes, source: 'PAHO/WHO Guiding principles for complementary feeding of the breastfed child (2003)',
  };
}

// ── Older adults (65 years and over) ───────────────────────────────────────
const ESPEN_GERI = 'ESPEN guideline on clinical nutrition and hydration in geriatrics (Volkert 2019, updated 2022)';
export const olderAdultAdjust = {
  /** 30 kcal/kg/day guiding value, offered alongside the adult equations. */
  energy(i: NutritionInputs, kg: number | null, band: AgeBand | null): AgeEnergy[] {
    if (band !== 'older' || !pos(kg) || i.icu || i.ventilated) return [];
    return [{ id: 'older_kcal_kg', label: 'Older adult guiding value (ESPEN)', value: r0(30 * kg), method: `30 kcal/kg/day × ${kg} kg`, inputs: { weightKg: kg },
      assumptions: ['Adjust to nutritional status, activity and illness; recheck by weight trend'], warnings: [], source: ESPEN_GERI }];
  },
  /** Prefer the ESPEN value over REE equations for an older ward patient without a wound, burn or critical illness. */
  recommend<T extends { id: string }>(opts: T[], i: NutritionInputs, band: AgeBand | null): T | null {
    if (band !== 'older' || i.icu || i.ventilated || (i.tbsaPct ?? 0) > 0 || (i.woundAreaCm2 ?? 0) > 0 || (i.exudate && i.exudate !== 'none') || i.indirectCalorimetryKcal) return null;
    return opts.find(o => o.id === 'older_kcal_kg') ?? null;
  },
  /** At least 1.0 g/kg/day protein for older adults. */
  protein<P extends { value: number; low: number; high: number; perKg: number; method: string; source?: string; warnings: string[] }>(p: P | null, kg: number | null, band: AgeBand | null): P | null {
    if (!p || band !== 'older' || !pos(kg) || p.perKg >= 1.0) return p;
    if (/CKD/.test(p.method)) return { ...p, warnings: [...p.warnings, 'Older adult: ESPEN advises at least 1.0 g/kg — balance against the CKD restriction with nephrology'] };
    const v = r0(1.0 * kg);
    return { ...p, value: v, low: Math.max(p.low, v), high: Math.max(p.high, v), perKg: 1.0, method: `${p.method}; raised to 1.0 g/kg for an older adult`, source: `${p.source ?? ''}; ${ESPEN_GERI}` };
  },
  /** Drinks of at least 1.6 L (women) / 2.0 L (men) a day unless restricted. */
  fluid<F extends { value: number; low: number; high: number; flags: string[]; method: string; source?: string }>(f: F | null, i: NutritionInputs, band: AgeBand | null): F | null {
    if (!f || band !== 'older') return f;
    const floor = i.sex === 'female' ? 1600 : 2000;
    const flags = [...f.flags, `Older adult: offer at least ${floor / 1000} L of drinks a day unless fluid-restricted (thirst is blunted)`];
    if (i.heartFailure || i.ckd || i.liverDisease || f.value >= floor) return { ...f, flags };
    return { ...f, value: floor, low: Math.max(f.low, floor), high: Math.max(f.high, floor), flags, method: `${f.method}; raised to the ${floor} mL older-adult minimum`, source: `${f.source ?? ''}; ${ESPEN_GERI}` };
  },
};

/** Whole months from a date of birth, or null; only returned under 2 years (where months matter). */
export function monthsUnder2(dob: string | null | undefined, now = new Date()): number | null {
  if (!dob) return null;
  const d = new Date(dob);
  if (Number.isNaN(d.getTime())) return null;
  let m = (now.getFullYear() - d.getFullYear()) * 12 + (now.getMonth() - d.getMonth());
  if (now.getDate() < d.getDate()) m -= 1;
  return m >= 0 && m < 24 ? m : null;
}
