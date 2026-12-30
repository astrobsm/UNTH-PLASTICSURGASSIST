/**
 * Consult letters from a condition review (owner, 30 Dec 2026).
 *
 * Every condition review's care plan proposes:
 *   - a letter to the dietitians (always): the patient's energy, protein and
 *     fluid needs with the equation used, and the clinical condition;
 *   - a consult letter to every unit a plan line refers the patient to (the
 *     typed `referrals` markers on the plan rules — never a search of the text).
 *
 * While the review is written these are drafts with a tick box each. Nothing
 * is sent: when a consultant SIGNS the review the server (api/_lib/reviewReferrals.js)
 * turns the ticked ones into delivered consults, adds the units to the
 * patient's MDT and starts their weekly review on the timeline.
 *
 * Wording, urgency rules and the unit mapping confirmed by the owner (30 Dec 2026).
 */
import { canonicalSpecialty } from '../../config/specialties';
import type { NutritionAssessment } from '../nutrition/assess';
import type { MealPlan } from '../nutrition/planner';
import { ruleId } from '../templates/engine';
import { includedMeds, medText } from '../templates/reviewMedicines';
import type { ClinicalTemplate, ReferralUrgency, ReviewConsult, TemplateData } from '../templates/types';
import { DIETETICS_UNIT } from './referralUnits';

export const OUR_UNIT = 'Burns, Plastic and Reconstructive Surgery';

export interface ProposedConsult {
  unit: string;
  urgency: ReferralUrgency;
  /** The plan lines that asked for it. */
  reasons: string[];
  dietitian?: boolean;
}

const RANK: Record<ReferralUrgency, number> = { routine: 0, urgent: 1, emergency: 2 };
export const URGENCY_LABEL: Record<ReferralUrgency, string> = {
  emergency: 'EMERGENCY — please see today, within hours',
  urgent: 'URGENT — please see within 24 hours',
  routine: 'Routine — please see at your next clinic or ward round',
};
const higher = (x: ReferralUrgency, y: ReferralUrgency) => (RANK[y] > RANK[x] ? y : x);

/**
 * The units the review's answers refer the patient to: every plan rule with a
 * `referrals` marker whose condition holds now and whose line the reviewer has
 * not unticked. One entry per unit (reasons merged, the most urgent wins).
 */
export function proposedConsults(t: ClinicalTemplate, data: Pick<TemplateData, 'answers' | 'plan'>): ProposedConsult[] {
  const a = data.answers;
  const lines = new Map((data.plan || []).map(l => [l.id, l]));
  const by = new Map<string, ProposedConsult>();
  t.plan.forEach((r, i) => {
    if (!r.referrals?.length) return;
    let on = false, txt = '';
    try { on = r.when ? r.when(a) : true; if (on) txt = typeof r.text === 'function' ? r.text(a) : r.text; } catch { on = false; }
    if (!on) return;
    const line = lines.get(ruleId(r, i));
    if (line && line.include === false) return;
    const reason = (line?.text || txt).trim();
    for (const ref of r.referrals) {
      const unit = canonicalSpecialty(ref.unit) || ref.unit;
      const urgency: ReferralUrgency = ref.urgency ?? (r.priority === 'urgent' ? 'urgent' : 'routine');
      const cur = by.get(unit);
      if (cur) { cur.urgency = higher(cur.urgency, urgency); if (reason && !cur.reasons.includes(reason)) cur.reasons.push(reason); }
      else by.set(unit, { unit, urgency, reasons: reason ? [reason] : [], ...(unit === DIETETICS_UNIT ? { dietitian: true } : {}) });
    }
  });
  return [...by.values()].sort((x, y) => RANK[y.urgency] - RANK[x.urgency] || x.unit.localeCompare(y.unit));
}

/**
 * The dietitian is always asked (owner: a letter in every review). Urgent when
 * the nutrition engine sees refeeding risk, a high-risk screen or a patient
 * outside the engine's scope; otherwise routine. (Owner-confirmed rule, 30 Dec 2026.)
 */
export function withDietitian(list: ProposedConsult[], nut: NutritionAssessment | null): ProposedConsult[] {
  const urgent = !!nut && (nut.refeeding.risk !== 'low' || nut.level === 'high' || nut.level === 'refeeding' || !nut.scope.inScope);
  const base: ProposedConsult = {
    unit: DIETETICS_UNIT, dietitian: true, urgency: urgent ? 'urgent' : 'routine',
    reasons: ['Nutritional assessment, the energy, protein and fluid targets, and supervision of the 7-day meal plan'],
  };
  const cur = list.find(c => c.unit === DIETETICS_UNIT);
  if (!cur) return [base, ...list];
  return [{ ...cur, dietitian: true, urgency: higher(cur.urgency, base.urgency), reasons: [...base.reasons, ...cur.reasons.filter(r => !base.reasons.includes(r))] },
    ...list.filter(c => c !== cur)];
}

// ── Letters ─────────────────────────────────────────────────────────────────

export interface LetterContext {
  patient: { name: string; hospitalNumber?: string; ageSex?: string; ward?: string };
  /** The review's title, e.g. "Diabetic foot ulcer". */
  condition: string;
  diagnosis: string | null;
  /** Key findings from the review (the structured summary's findings lines). */
  findings: string[];
  /** Current medicines from the review (ticked lines). */
  medicines: string[];
  /** Who wrote the review (the signer is added when it is signed). */
  author: string;
}

export function letterContext(opts: {
  data: Pick<TemplateData, 'medications' | 'impression'>;
  condition: string;
  diagnosis: string | null;
  findings: string[];
  patient: LetterContext['patient'];
  author: string;
}): LetterContext {
  return {
    patient: opts.patient,
    condition: opts.condition,
    diagnosis: opts.diagnosis || opts.data.impression || null,
    findings: opts.findings.slice(0, 12),
    medicines: includedMeds(opts.data.medications).filter(m => m.name.trim()).map(m => medText(m)),
    author: opts.author,
  };
}

const bullet = (xs: string[]) => xs.map(x => `  - ${x}`);

function head(unit: string, urgency: ReferralUrgency, ctx: LetterContext): string[] {
  const p = ctx.patient;
  return [
    `REFERRAL TO ${unit.toUpperCase()}${urgency === 'routine' ? '' : ` — ${urgency.toUpperCase()}`}`,
    `To: The consultant, ${unit}`,
    `From: ${OUR_UNIT}, UNTH`,
    `Patient: ${p.name}${p.ageSex ? `, ${p.ageSex}` : ''} · Hospital number: ${p.hospitalNumber || '________'} · Ward: ${p.ward || '________'}`,
    '',
    'Dear colleague,',
    '',
    `We would be grateful if you would see this patient, who is under our care with ${ctx.condition.toLowerCase()}.`,
    '',
    `Working diagnosis: ${ctx.diagnosis || 'being established — see the findings below'}`,
    `Urgency: ${URGENCY_LABEL[urgency]}`,
  ];
}

function tail(ctx: LetterContext): string[] {
  return [
    ...(ctx.medicines.length ? ['', 'Current medicines:', ...bullet(ctx.medicines)] : []),
    '',
    'Thank you for seeing the patient. Please record your review in the notes and let us know your plan.',
    '',
    'Yours sincerely,',
    ctx.author,
    OUR_UNIT,
    'Phone: ____________________',
  ];
}

/** A consult letter to another unit, for the reason(s) the plan gives. */
export function consultLetter(c: { unit: string; urgency: ReferralUrgency; reason: string }, ctx: LetterContext): string {
  return [
    ...head(c.unit, c.urgency, ctx),
    '',
    'Reason for referral (our question to you):',
    ...bullet(c.reason.split('\n').map(s => s.trim()).filter(Boolean)),
    ...(ctx.findings.length ? ['', 'Key findings from our review:', ...bullet(ctx.findings)] : []),
    ...tail(ctx),
  ].join('\n');
}

const kg = (x: number | null | undefined) => (x == null ? null : Math.round(x * 10) / 10);

/**
 * The letter to the dietitians: the caloric needs (with protein and fluid),
 * how each was worked out, the weight and how it was obtained, the clinical
 * condition, restrictions, and the 7-day meal plan drafted to those targets.
 */
export function dietitianLetter(c: { urgency: ReferralUrgency; reason: string }, ctx: LetterContext, nut: NutritionAssessment | null,
  opts: { fluidMl?: number | null; mealPlan?: MealPlan | null } = {}): string {
  const out = [...head(DIETETICS_UNIT, c.urgency, ctx), '', 'Reason for referral:', ...bullet(c.reason.split('\n').map(s => s.trim()).filter(Boolean))];
  if (!nut) {
    out.push('', 'Nutritional requirements: not yet calculated — the nutrition section of the review is incomplete. Please assess.');
  } else {
    const t = nut.targets;
    const sel = nut.energy.selected;
    out.push('', 'Nutritional requirements (clinical nutrition engine — decision support, for your review):');
    if (!nut.scope.inScope) {
      out.push(`  - Outside the calculator's scope: ${nut.scope.notice || 'specialist dietitian assessment required'}${nut.scope.reasons.length ? ` (${nut.scope.reasons.join('; ')})` : ''}`);
    } else if (nut.sam?.present) {
      out.push('  - Severe acute malnutrition: therapeutic feeding (F-75 / F-100 / RUTF) — please take over the feeding plan');
    } else if (t.kcal && t.proteinG) {
      out.push(`  - Energy: ${t.kcal.toLocaleString('en-GB')} kcal/day — ${nut.goal?.method || sel?.label || 'method not recorded'}${sel ? ` (${sel.label}: ${sel.method})` : ''}`);
      if (nut.protein) out.push(`  - Protein: ${t.proteinG} g/day (range ${nut.protein.low}–${nut.protein.high} g) — ${nut.protein.method}`);
    } else {
      out.push('  - Energy and protein: cannot be calculated yet — no weight (or knee height + MUAC) recorded');
    }
    const fluid = opts.fluidMl ?? t.fluidMl ?? nut.fluid?.value ?? null;
    if (fluid && nut.fluid) out.push(`  - Fluid: ${Math.round(fluid).toLocaleString('en-GB')} mL/day (range ${nut.fluid.low}–${nut.fluid.high} mL) — ${nut.fluid.method}`);
    if (nut.weight) out.push(`  - Weight: ${kg(nut.weight.value)} kg — ${nut.weight.method}${nut.weight.estimated ? ' (estimated)' : ''}`);
    else out.push('  - Weight: not recorded');
    if (nut.height) out.push(`  - Height: ${kg(nut.height.value)} cm — ${nut.height.method}${nut.bmi ? ` · BMI ${nut.bmi.value}` : ''}`);
    if (nut.catabolic.length) out.push(`  - Stress / catabolic factors: ${nut.catabolic.join('; ')}`);
    if (nut.screening.must) out.push(`  - MUST score: ${nut.screening.must.value}`);
    if (nut.refeeding.risk !== 'low') out.push(`  - Refeeding risk: ${nut.refeeding.risk}${nut.refeeding.schedule[0] ? ` — start at ${nut.refeeding.schedule[0].kcal} kcal/day and build up over ${nut.refeeding.schedule.length} days` : ''}`);
    if (t.restrictions.length) out.push(`  - Restrictions: ${t.restrictions.join('; ')}`);
    const checks = [...nut.scope.signoff, ...nut.warnings].slice(0, 6);
    if (checks.length) out.push('', 'Points to check:', ...bullet(checks));
  }
  const p = opts.mealPlan;
  if (p?.days?.length) {
    out.push('', `7-day meal plan drafted to these targets (local foods, WAFCT 2019 values): weekly average ${p.weekly.avgKcal} kcal and ${p.weekly.avgProteinG} g protein a day; ${p.weekly.daysWithinTolerance} of ${p.days.length} days within targets. It is saved for your approval in Clinical Nutrition.`);
  } else {
    out.push('', '7-day meal plan: not drafted (no targets, or the food database is not loaded) — please plan the diet.');
  }
  out.push(...(ctx.findings.length ? ['', 'Key findings from our review:', ...bullet(ctx.findings)] : []), ...tail(ctx));
  return out.join('\n');
}

/**
 * Merge the proposals into the review's saved consults: a ticked/unticked
 * choice and an edited letter are kept; an unedited letter follows the
 * answers; a unit no longer proposed is dropped unless the reviewer edited it.
 */
export function syncConsults(saved: ReviewConsult[] | undefined, proposed: ProposedConsult[], build: (p: ProposedConsult & { reason: string }) => string): ReviewConsult[] {
  const prev = new Map((saved || []).map(c => [c.unit, c]));
  const out: ReviewConsult[] = proposed.map(p => {
    const old = prev.get(p.unit);
    const reason = old?.edited ? old.reason : p.reasons.join('\n');
    const urgency = old?.edited ? old.urgency : p.urgency;
    return {
      unit: p.unit, urgency, reason,
      ...(old && old.include === false ? { include: false } : {}),
      letter: old?.edited ? old.letter : build({ ...p, urgency, reason }),
      ...(old?.edited ? { edited: true } : {}),
      ...(p.dietitian ? { dietitian: true } : {}),
    };
  });
  for (const c of saved || []) if (c.edited && !out.some(o => o.unit === c.unit)) out.push(c);
  return out;
}

