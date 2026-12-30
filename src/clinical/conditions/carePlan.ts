/**
 * The care plan every condition review builds as it is filled in: nutrition
 * targets and the 7-day meal plan, the hydration plan, DVT prophylaxis and the
 * suggested medicines.
 *
 * Nothing here is new clinical arithmetic. Energy, protein and fluid come from
 * the clinical nutrition engine (assessNutrition — the same numbers as the
 * Clinical Nutrition section), medicines from the quick prescription packs
 * with their safety screen (buildPack), and VTE risk from the Caprini score
 * the reviews already calculate. This module only turns the review's answers
 * into those engines' inputs, and their outputs into plan lines.
 */
import { assessNutrition, type NutritionAssessment } from '../nutrition/assess';
import type { NutritionInputs } from '../nutrition/types';
import {
  INFECTION_LABEL, buildPack, isMildPenicillinAllergy, mergeScreen, vteBandFromCaprini, type PackItem, type PackKind, type PackState, type VteBand,
} from '../prescribing/quickPacks';
import { ans, capriniOf, n } from '../templates/common';
import type { AgeProfile } from '../templates/paediatric';
import type { Answers, PlanRule } from '../templates/types';
import type { ConditionReviewDef } from './types';

const LOSS_PCT: Record<string, number> = { '< 5%': 2, '5–10%': 7.5, '> 10%': 12 };
const INTAKE_PCT: Record<string, number> = { Normal: 100, 'Reduced (< 75% of needs)': 60, 'Poor (< 50% of needs)': 40 };

/** The nutrition engine's inputs: the review's nutrition section plus the condition's clinical facts. */
export function nutritionInputsFor(def: ConditionReviewDef, a: Answers, ageYears: number | null): NutritionInputs {
  const sexAns = String(ans(a, 'nutrition', 'sex') || '');
  // The adult section asks whether weight and height could be measured; the child section always asks for them.
  const wh = ans(a, 'nutrition', 'wh_measured');
  const measured = wh === undefined || wh === 'Measured / known';
  const alb = n(a, 'nutrition', 'albumin');
  const extra = def.nutrition(a);
  return {
    ageYears,
    sex: /^f/i.test(sexAns) ? 'female' : /^m/i.test(sexAns) ? 'male' : null,
    weightKg: measured ? n(a, 'nutrition', 'weight') : null,
    weightMethod: measured && n(a, 'nutrition', 'weight') !== null ? 'measured' : 'unavailable',
    heightCm: measured ? n(a, 'nutrition', 'height') : null,
    heightMeasured: measured && n(a, 'nutrition', 'height') !== null,
    tibiaCm: n(a, 'nutrition', 'tibia'),
    muacCm: n(a, 'nutrition', 'muac'),
    weightLossPct3to6m: LOSS_PCT[ans(a, 'nutrition', 'wt_loss')] ?? null,
    acutelyIllNoIntake5d: ans(a, 'nutrition', 'acute') === 'Yes',
    intakePctOfNeeds: INTAKE_PCT[ans(a, 'nutrition', 'intake')] ?? null,
    ...extra,
    labs: { ...(alb !== null ? { albuminGL: alb } : {}), ...(extra.labs || {}) },
  };
}

export function careNutrition(def: ConditionReviewDef, a: Answers, ageYears: number | null): NutritionAssessment {
  return assessNutrition(nutritionInputsFor(def, a, ageYears));
}

export interface HydrationPlan {
  ml: number;
  low: number;
  high: number;
  /** How to drink it through the day, or the IV instruction when nil by mouth. */
  schedule: string[];
  flags: string[];
  method: string;
}

/** The fluid target from the nutrition engine, as a practical plan for the day. */
export function hydrationPlan(nut: NutritionAssessment, nilByMouth: boolean): HydrationPlan | null {
  const f = nut.fluid;
  if (!f || !(f.value > 0)) return null;
  const ml = Math.round(f.value / 50) * 50;
  const cups = Math.max(1, Math.round(ml / 250));
  const schedule = nilByMouth
    ? [`Nil by mouth: ${ml} mL over 24 h as IV maintenance (≈ ${Math.round(ml / 24)} mL/h), reviewed daily against the fluid balance chart; back to oral as soon as safe`]
    : [
      `${ml} mL a day ≈ ${cups} cups of 250 mL, spread through the waking day — do not save it for the evening`,
      `On waking ${Math.round(cups * 0.25)} · by midday ${Math.round(cups * 0.5)} · by 6 pm ${Math.round(cups * 0.85)} · rest by bedtime (cups so far)`,
      'Water, pap/akamu, soups and milk count; sugary drinks only if blood glucose allows',
    ];
  return { ml, low: f.low, high: f.high, schedule, flags: f.flags, method: f.method };
}

/** The quick-pack state the review's answers imply; the clinician can change any part in the pack. */
const BAND_ORDER: VteBand[] = ['low', 'moderate', 'high', 'highest'];

/** The condition's floor under the Caprini band, when it applies. */
export const vteFloorOf = (def: ConditionReviewDef, a: Answers) => def.vteFloor?.(a) ?? null;

/** Caprini band, raised to the condition's floor (e.g. a lower-limb cast). */
export function vteBandFor(def: ConditionReviewDef, a: Answers): VteBand {
  const caprini = capriniOf(a);
  const band = vteBandFromCaprini(ans(a, 'vte', 'caprini') !== undefined ? caprini ?? 0 : 0);
  const floor = vteFloorOf(def, a);
  return floor && BAND_ORDER.indexOf(floor.band) > BAND_ORDER.indexOf(band) ? floor.band : band;
}

export function packStateFor(def: ConditionReviewDef, a: Answers, ageYears: number | null): PackState {
  return {
    ageYears,
    screen: mergeScreen(null, def.allergies(a), def.comorbidityText(a)),
    pain: def.pain(a) || 'mild',
    nilByMouth: def.nilByMouth(a),
    infection: def.infection(a) || 'prophylaxis',
    vte: vteBandFor(def, a),
    bleedingRisk: def.bleedingRisk(a) || ans(a, 'vte', 'bleeding_risk') === 'Yes — mechanical only',
    cancerSurgery: false,
    mildPenicillinAllergy: isMildPenicillinAllergy(def.allergies(a)),
  };
}

export const medLine = (i: Pick<PackItem, 'name' | 'dosage' | 'route' | 'frequency' | 'duration'>) =>
  i.route === 'other' ? `${i.name} (${i.frequency.toLowerCase()})` : `${i.name} ${i.dosage} ${i.route} ${i.frequency}, ${i.duration}`;

/** The pack's preferred items for this state (none ticked — the clinician ticks in the pack). */
export function suggestedItems(kind: PackKind, s: PackState): PackItem[] {
  return buildPack(kind, s).items.filter(i => i.suggested && !i.excluded);
}

const fmtKcal = (x: number) => x.toLocaleString('en-GB');

/**
 * Plan lines for nutrition, hydration, DVT prophylaxis and medicines — the
 * same for every condition. They follow the answers like every other rule.
 */
export function carePlanRules(def: ConditionReviewDef, age: AgeProfile): PlanRule[] {
  const yrs = age.ageYears;
  const nut = (a: Answers) => careNutrition(def, a, yrs);
  const adultDoses = !age.under16;
  return [
    {
      domain: 'Nutrition',
      why: 'Clinical nutrition engine (same targets as the Clinical Nutrition section)',
      text: (a) => {
        const r = nut(a);
        const t = r.targets;
        if (!r.scope.inScope) return `Nutrition targets: ${r.scope.notice || 'specialist dietitian input required'}${r.scope.reasons.length ? ` (${r.scope.reasons.join('; ')})` : ''}`;
        if (!t.kcal || !t.proteinG) return 'Weigh the patient (or record mid-arm circumference and tibial length) so energy, protein and fluid targets and the 7-day meal plan can be calculated';
        const p = r.protein;
        const lines = [`Energy ≈ ${fmtKcal(t.kcal)} kcal/day and protein ≈ ${t.proteinG} g/day${p ? ` (${p.low}–${p.high} g)` : ''}`];
        if (t.restrictions.length) lines.push(t.restrictions.join('; '));
        lines.push('7-day meal plan built to these targets (see the care plan; print for the patient)');
        if (r.scope.signoff.length) lines.push(r.scope.signoff.join('; '));
        return lines.join('. ');
      },
    },
    {
      domain: 'Nutrition',
      why: 'Refeeding risk (NICE CG32)',
      priority: 'urgent',
      text: (a) => { const s = nut(a).refeeding.schedule[0]; return `Refeeding risk: start at ${s?.kcal ?? '—'} kcal/day and build up over ${nut(a).refeeding.schedule.length} days; check potassium, phosphate and magnesium daily; thiamine before feeding`; },
      when: (a) => nut(a).refeeding.risk !== 'low' && nut(a).refeeding.schedule.length > 0,
    },
    {
      domain: 'Nutrition',
      why: 'Hydration — fluid target from the nutrition engine',
      text: (a) => {
        const h = hydrationPlan(nut(a), def.nilByMouth(a));
        if (!h) return 'Hydration: fluid target needs a weight — record it, then follow the hydration plan';
        return [`Hydration: ${h.schedule[0]}`, ...h.flags].join('. ');
      },
    },
    {
      domain: 'Nutrition',
      text: 'Fluid balance chart (input and output) every shift',
      when: (a) => def.nilByMouth(a) || !!nutritionInputsFor(def, a, yrs).sepsis || !!nutritionInputsFor(def, a, yrs).ckd || !!nutritionInputsFor(def, a, yrs).heartFailure,
    },
    // DVT prophylaxis: the quick pack's regimen for the Caprini band (adults).
    {
      domain: 'VTE prophylaxis',
      why: 'Caprini score → quick pack (ACCP 2012)',
      text: (a) => {
        const s = packStateFor(def, a, yrs);
        const items = suggestedItems('vte', s);
        const floor = vteFloorOf(def, a);
        const raised = floor && floor.band === s.vte && vteBandFromCaprini(capriniOf(a) ?? 0) !== s.vte ? ` — raised for ${floor.why}` : '';
        return `Caprini ${capriniOf(a) ?? 0} (${s.vte} risk${raised}): ${items.map(medLine).join('; ')}`;
      },
      when: (a) => adultDoses && (ans(a, 'vte', 'caprini') !== undefined || !!vteFloorOf(def, a)),
    },
    { domain: 'VTE prophylaxis', text: 'Bleeding risk — mechanical prophylaxis only; reassess daily', when: (a) => adultDoses && packStateFor(def, a, yrs).bleedingRisk },
    {
      domain: 'VTE prophylaxis',
      text: 'Child: early mobilisation and good hydration; LMWH only on haematology advice',
      when: (a) => !adultDoses && ans(a, 'vte', 'child_vte') !== undefined,
    },
    // Medicines: suggested, never prescribed here — the clinician confirms in the pack and prescribes.
    {
      domain: 'Infection control and antimicrobials',
      why: 'Quick pack, checked against allergies and kidney function — send cultures first',
      text: (a) => {
        const k = def.infection(a)!;
        if (!adultDoses) return `Antibiotics for ${INFECTION_LABEL[k].toLowerCase()}: weight-based child doses — prescribe in the builder from the paediatric dose`;
        const items = suggestedItems('antibiotics', packStateFor(def, a, yrs));
        return `Suggested antibiotics (${INFECTION_LABEL[k].toLowerCase()}) — confirm, then prescribe: ${items.map(medLine).join(' + ') || 'none safe for this patient in the pack — choose with microbiology'}`;
      },
      when: (a) => def.infection(a) !== null,
    },
    {
      domain: 'Analgesia and comfort',
      why: 'WHO ladder, multimodal — quick pack checked against kidney function and allergies',
      text: (a) => {
        const p = def.pain(a)!;
        if (!adultDoses) return `Analgesia for ${p} pain: weight-based child doses (paracetamol ± ibuprofen) — prescribe in the builder`;
        const items = suggestedItems('analgesia', packStateFor(def, a, yrs));
        return `Suggested analgesia (${p} pain) — confirm, then prescribe: ${items.map(medLine).join('; ')}`;
      },
      when: (a) => def.pain(a) !== null,
    },
  ];
}
