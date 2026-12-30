/**
 * The structured care-plan summary: what a review is printed and saved as.
 *
 * Owner's request (27 Dec 2026): the review should read as a structured
 * summary, not a long record with references — presenting complaint, summary
 * of findings, diagnosis, the investigations, the medicines, nutrition with a
 * 7-day meal plan, DVT prophylaxis, the pressure-injury care plan and, for
 * wounds, the dressing protocol for the wound's phase. The full record (every
 * answer, scores, references) is still available as its own PDF.
 *
 * Nothing here is new clinical arithmetic: scores, alerts and plan lines come
 * from the template engine, nutrition from the nutrition engine, VTE items from
 * the quick packs and the dressing from the phase protocol. This module only
 * picks and orders them. The pressure-injury measures are standard NPIAP /
 * EPUAP 2019 care, shown for consultant sign-off with the rest of the summary.
 */
import { isVisible } from '../clerking/engine';
import { CONDITION_BY_ID } from '../conditions';
import { careNutrition, hydrationPlan, medLine, nutritionInputsFor, suggestedItems, vteFloorOf } from '../conditions/carePlan';
import type { ConditionReviewDef } from '../conditions/types';
import { completeFindings } from '../conditions/completeAssessment';
import { ageProfile } from './paediatric';
import { assessNutrition, type NutritionAssessment } from '../nutrition/assess';
import { plannerOptionsFrom } from '../nutrition/record';
import type { PlannerOptions } from '../nutrition/planner';
import { buildDressingPlan, dressingPlanText, isWoundReview, type DressingPlan } from '../wound/phaseProtocol';
import { ans, capriniOf, n } from './common';
import { computeScores, conditionDiagnosis, templateFlags, type ComputedScore } from './engine';
import { statusSummary } from './fieldRequests';
import { includedMeds, medText, packStateForReview, reviewFacts } from './reviewMedicines';
import { reportedAs } from '../labUnits';
import { PLAN_DOMAINS, type Answers, type ClinicalTemplate, type TemplateData } from './types';
import { infectionLevel } from './woundReview';

export interface SummarySection {
  id: 'complaint' | 'findings' | 'diagnosis' | 'investigations' | 'medicines' | 'nutrition' | 'vte' | 'pressure' | 'dressing' | 'plan' | 'notes';
  title: string;
  lines: string[];
  /** Shown when there is nothing to list. */
  empty?: string;
  /** Lines under sub-headings (the other plan, by domain); `lines` then holds them flattened. */
  groups?: { title: string; lines: string[] }[];
}

export interface CareSummary {
  sections: SummarySection[];
  nutrition: NutritionAssessment | null;
  /** Options for the 7-day meal plan (null when the targets cannot be set). */
  mealOptions: PlannerOptions | null;
  /** The dressing plan shown: the reviewer's (approved or not) or a fresh suggestion. */
  dressing: DressingPlan | null;
  dressingApproved: boolean;
}

const answered = (v: any) => v !== undefined && v !== null && v !== '' && !(Array.isArray(v) && v.length === 0);
const fmt = (v: any, unit?: string) => (Array.isArray(v) ? v.join(', ') : `${v}${unit ? ` ${unit}` : ''}`);

/** The questions that state the presenting problem, per section, in reading order. */
/** Scores printed in their own section (DVT, pressure, nutrition) or already in the size line. */
const SCORES_ELSEWHERE = new Set(['caprini', 'braden', 'must', 'area', 'height', 'bmi', 'scd_area', 'scd_fluid', 'scd_nutrition', 'strongkids']);

const COMPLAINT: Record<string, string[]> = {
  indication: ['diagnosis', 'side', 'procedure_planned', 'procedure_done', 'urgency', 'surgery_date'],
  wound_hx: ['aetiology', 'site', 'side', 'cause', 'duration_wk', 'episode', 'trajectory'],
  dfu_ulcer: ['side', 'site', 'cause', 'trigger', 'duration_wk'],
  pi_pt: ['immobility'],
  pi_ulcer: ['n_ulcers', 'site', 'side', 'stage', 'duration_wk'],
  tendon_wound: ['side', 'open', 'closed_type', 'mechanism', 'days'],
  hi_inf: ['side', 'where', 'type', 'cause', 'days'],
  interval: ['weeks', 'overall', 'complications'],
  obs: ['pod'],
};

function questionOf(t: ClinicalTemplate, sid: string, qid: string) {
  return t.sections.find(s => s.id === sid)?.questions.find(q => q.id === qid);
}

function complaint(t: ClinicalTemplate, a: Answers): string[] {
  const out: string[] = [];
  for (const s of t.sections) {
    const ids = COMPLAINT[s.id];
    if (!ids) continue;
    const sa = a[s.id] || {};
    const parts = ids.map(id => {
      const q = questionOf(t, s.id, id);
      return q && isVisible(q, sa) && answered(sa[id]) ? `${q.label}: ${fmt(sa[id], q.unit)}` : null;
    }).filter(Boolean) as string[];
    if (parts.length) out.push(parts.join(' · '));
  }
  return out;
}

function findings(t: ClinicalTemplate, data: TemplateData, scores: ComputedScore[]): string[] {
  const a = data.answers;
  const out: string[] = [];
  // Size and wound bed (every wound review).
  const L = n(a, 'measure', 'length'), Wd = n(a, 'measure', 'width'), D = n(a, 'measure', 'depth'), area = n(a, 'measure', 'area');
  if (L != null || area != null) {
    const prev = n(a, 'measure', 'prev_area');
    out.push(`Size ${[L, Wd, D].filter(x => x != null).join(' × ')}${L != null ? ' cm' : ''}${area != null ? `${L != null ? ', ' : ''}area ${area} cm²` : ''}${prev != null ? ` (previous ${prev} cm²)` : ''}`);
  }
  if (n(a, 'bed', 'granulation') != null) {
    const ex = ans(a, 'bed', 'exudate_amt'), edge = ans(a, 'bed', 'edge');
    out.push(`Wound bed: granulation ${n(a, 'bed', 'granulation')}%, slough ${n(a, 'bed', 'slough') ?? 0}%, necrosis ${n(a, 'bed', 'necrosis') ?? 0}%${n(a, 'bed', 'epithelial') != null ? `, epithelial ${n(a, 'bed', 'epithelial')}%` : ''}${ex ? ` · exudate ${String(ex).toLowerCase()}` : ''}${edge ? ` · edge ${String(edge).toLowerCase()}` : ''}`);
  }
  if (t.sections.some(s => s.id === 'infection')) {
    const lvl = infectionLevel(a);
    if (lvl && lvl !== 'none') out.push(`Infection: ${lvl === 'local' ? 'local' : lvl === 'spreading' ? 'spreading' : 'systemic'}`);
  }
  // Abnormal answers (the template's red flags) arrive below as alerts.
  // Key numbers with a unit (observations and labs) the reader needs at a glance.
  for (const sid of ['obs', 'scd_redflags', 'dfu_red', 'pi_red', 'hi_red', 'scd_tests']) {
    const s = t.sections.find(x => x.id === sid);
    if (!s) continue;
    const sa = a[sid] || {};
    const nums = s.questions.filter(q => q.type === 'number' && isVisible(q, sa) && answered(sa[q.id]))
      .map(q => `${q.label} ${fmt(sa[q.id], q.unit)}${reportedAs(data.labUnits?.[`${sid}.${q.id}`], q.unit)}`);
    if (nums.length) out.push(nums.join(' · '));
  }
  // Condition reviews: the head-to-toe screen, past history and the differentials settled.
  const cdef = t.kind === 'condition_review' && t.procedureId ? CONDITION_BY_ID[t.procedureId] : undefined;
  if (cdef) out.push(...completeFindings(cdef, ageProfile(data.ageYears), a));
  for (const sc of scores) if (!SCORES_ELSEWHERE.has(sc.id)) out.push(`${sc.label}: ${sc.result.value} — ${sc.result.band}`);
  for (const f of templateFlags(t, a)) out.push(`${f.severity === 'urgent' ? 'URGENT: ' : 'Alert: '}${f.text}`);
  return out;
}

function diagnosisOf(t: ClinicalTemplate, data: TemplateData): string[] {
  const a = data.answers;
  const out: string[] = [];
  const d = conditionDiagnosis(t, a) || ans(a, 'indication', 'diagnosis') || ans(a, 'wound_hx', 'aetiology');
  if (d) out.push(String(d));
  if (data.impression && data.impression !== d) out.push(`Impression: ${data.impression}`);
  return out;
}

function investigations(t: ClinicalTemplate, data: TemplateData): string[] {
  const out = data.plan.filter(l => l.include && (l.kind === 'investigation' || l.domain === 'Investigations'))
    .map(l => `${l.priority === 'urgent' ? 'URGENT: ' : ''}${l.text}`);
  const st = statusSummary(t, data);
  // A requested test that a plan line already names marks that line; the rest are listed.
  const marked = new Map<number, string[]>();
  for (const r of st.requested) {
    const i = out.findIndex(x => x.toLowerCase().includes(r.toLowerCase()));
    if (i >= 0) marked.set(i, [...(marked.get(i) || []), r]);
    else out.push(`${r} — requested, result awaited`);
  }
  for (const [i, names] of marked) out[i] = `${out[i]} — ${names.join(', ')} requested, result awaited`;
  if (st.notAvailable.length) out.push(`Not available at this review: ${st.notAvailable.join('; ')}`);
  return out;
}

/** The nutrition engine's assessment for any review (condition reviews add their own clinical facts). */
export function reviewNutrition(t: Pick<ClinicalTemplate, 'kind' | 'procedureId' | 'sections'>, a: Answers, ageYears: number | null): NutritionAssessment | null {
  if (!t.sections.some(s => s.id === 'nutrition')) return null;
  const def = t.kind === 'condition_review' && t.procedureId ? CONDITION_BY_ID[t.procedureId] : undefined;
  try {
    if (def) return careNutrition(def, a, ageYears);
    const f = reviewFacts(t, a);
    const lvl = t.sections.some(s => s.id === 'infection') ? infectionLevel(a) : null;
    const generic = {
      nutrition: () => ({
        diabetes: f.diabetic,
        ...(f.pregnant ? { pregnant: true } : {}),
        sepsis: lvl === 'systemic',
        stress: lvl === 'systemic' ? 'sepsis' : lvl === 'spreading' ? 'infection' : 'none',
        woundAreaCm2: n(a, 'measure', 'area'),
      }),
    } as unknown as ConditionReviewDef;
    return assessNutrition(nutritionInputsFor(generic, a, ageYears));
  } catch { return null; }
}

function nutritionLines(t: ClinicalTemplate, data: TemplateData, nut: NutritionAssessment | null): string[] {
  if (!nut) return [];
  const out: string[] = [];
  const tg = nut.targets;
  if (tg.kcal && tg.proteinG) out.push(`Energy ${tg.kcal.toLocaleString('en-GB')} kcal and protein ${tg.proteinG} g a day${tg.restrictions.length ? ` · ${tg.restrictions.join('; ')}` : ''}`);
  else out.push(!nut.scope.inScope ? (nut.scope.notice || 'Specialist dietitian input required') : 'Targets need a weight (or mid-arm circumference and tibial length)');
  const must = nut.screening.must?.value;
  if (must != null) out.push(`MUST ${must} — ${must >= 2 ? 'high risk: dietitian referral, food and fluid chart' : must === 1 ? 'medium risk: food chart for 3 days' : 'low risk'}`);
  const def = t.kind === 'condition_review' && t.procedureId ? CONDITION_BY_ID[t.procedureId] : undefined;
  const hyd = hydrationPlan(nut, def ? def.nilByMouth(data.answers) : false);
  if (hyd) out.push(`Fluid ${hyd.ml.toLocaleString('en-GB')} mL a day`);
  // The condition care plan's own energy / hydration lines repeat the targets above.
  for (const l of data.plan.filter(x => x.include && x.domain === 'Nutrition' && !/^(Energy|Hydration)\b/.test(x.text))) out.push(l.text);
  return out;
}

function vteLines(t: ClinicalTemplate, data: TemplateData): string[] {
  const a = data.answers;
  const age = data.ageYears ?? null;
  const out: string[] = [];
  const planned = data.plan.filter(l => l.include && l.domain === 'VTE prophylaxis').map(l => l.text);
  if (age !== null && age < 16) out.push('Child: early mobilisation and hydration; LMWH only on haematology advice');
  else {
    const def = t.kind === 'condition_review' && t.procedureId ? CONDITION_BY_ID[t.procedureId] : undefined;
    const floor = def ? vteFloorOf(def, a) : null;
    const scored = ans(a, 'vte', 'caprini') !== undefined;
    if (!scored && !floor) {
      out.push(t.sections.some(s => s.id === 'vte') ? 'Caprini not scored — tick the risk factors in the VTE section' : 'VTE risk not assessed in this review — score Caprini if the patient is admitted or immobile');
    } else {
      const st = packStateForReview(t, a, age);
      const band = computeScores(t, a).find(x => x.id === 'caprini')?.result.band;
      out.push(`Caprini ${capriniOf(a) ?? 0} — ${band ?? `${st.vte} risk`}${st.bleedingRisk ? ' · bleeding risk: mechanical only' : ''}${floor ? ` (at least ${floor.band}: ${floor.why})` : ''}`);
      for (const i of suggestedItems('vte', st)) out.push(medLine(i));
    }
  }
  // Skip the condition care plan's Caprini line: it repeats the items above.
  for (const p of planned) if (!out.includes(p) && !/^Caprini \d/.test(p)) out.push(p);
  return out;
}

/** Standard pressure-injury prevention (NPIAP / EPUAP 2019), shown when the patient is at risk. */
export const PRESSURE_CARE = [
  'Reposition at least every 2 hours (30° tilt), recorded on a turning chart',
  'Pressure-redistributing mattress (high-specification foam or alternating air) and cushion when sitting',
  'Offload the heels completely (pillow under the calves); no ring cushions',
  'Inspect the skin over the sacrum, heels, hips, elbows and occiput every shift',
  'Keep the skin clean and dry; barrier cream for incontinence; avoid massaging red areas',
  'Head of the bed at 30° or lower unless contraindicated',
  'Mobilise or sit out as soon as safe',
];

function pressureLines(t: ClinicalTemplate, data: TemplateData, scores: ComputedScore[]): string[] {
  const a = data.answers;
  const braden = scores.find(s => s.id === 'braden');
  const piReview = t.kind === 'condition_review' && t.procedureId === 'pressure_injury';
  const bradenN = braden && typeof braden.result.value === 'number' ? braden.result.value : null;
  const immobile = answered(ans(a, 'pi_pt', 'immobility')) || ans(a, 'tl_plan', 'wb') === 'Non-weight-bearing';
  const out: string[] = [];
  if (braden) out.push(`Braden ${braden.result.value} — ${braden.result.band}`);
  if (piReview || immobile || (bradenN != null && bradenN <= 18)) {
    out.push(...PRESSURE_CARE);
    for (const l of data.plan.filter(x => x.include && /pressure|reposition|turn|mattress|offload/i.test(x.text) && x.domain !== 'VTE prophylaxis')) if (!out.includes(l.text)) out.push(l.text);
  } else if (bradenN != null) {
    out.push('Not at risk: encourage mobility; check the skin daily');
  } else {
    out.push('Pressure risk not scored — if the patient is in bed or a chair most of the day, score Braden and start the pressure care bundle');
  }
  return out;
}

const SPECIAL_DOMAINS = new Set(['Investigations', 'VTE prophylaxis', 'Nutrition']);

function otherPlan(data: TemplateData, used: Set<string>): { title: string; lines: string[] }[] {
  const out: { title: string; lines: string[] }[] = [];
  for (const d of PLAN_DOMAINS) {
    if (SPECIAL_DOMAINS.has(d)) continue;
    const ls = data.plan.filter(l => l.include && l.domain === d && l.kind !== 'investigation' && !used.has(l.text));
    if (ls.length) out.push({ title: d, lines: ls.map(l => `${l.priority === 'urgent' ? 'URGENT: ' : ''}${l.text}`) });
  }
  return out;
}

/**
 * The 7-day meal plan's seed: the same on screen (condition care plan), in
 * the printed summary and in the plan saved on signing, so all three match.
 */
export const mealPlanSeed = (templateId: string, a: Answers) => `${templateId}:${JSON.stringify(a.nutrition || {})}`;

export function careSummary(t: ClinicalTemplate, data: TemplateData): CareSummary {
  const a = data.answers;
  const scores = computeScores(t, a);
  const nut = reviewNutrition(t, a, data.ageYears ?? null);
  const mealOptions = nut ? plannerOptionsFrom(nut, mealPlanSeed(t.id, a)) : null;
  const wound = isWoundReview(t.sections.map(s => s.id));
  const dressing = wound ? (data.dressing ?? buildDressingPlan(a)) : null;
  const dressingApproved = !!(data.dressing?.approvedAt);
  const pressure = pressureLines(t, data, scores);
  const sections: SummarySection[] = [
    { id: 'complaint', title: 'Presenting complaint', lines: complaint(t, a), empty: 'Not recorded' },
    { id: 'findings', title: 'Summary of clinical findings', lines: findings(t, data, scores), empty: 'No abnormal findings recorded' },
    { id: 'diagnosis', title: 'Diagnosis', lines: diagnosisOf(t, data), empty: 'Not yet recorded — add the impression' },
    { id: 'investigations', title: 'Investigations', lines: investigations(t, data), empty: 'None requested' },
    { id: 'medicines', title: data.prescribedAt ? 'Medicines (prescribed)' : 'Medicines (to prescribe)', lines: includedMeds(data.medications).filter(m => m.name.trim()).map(m => medText(m)), empty: 'None' },
    { id: 'nutrition', title: 'Nutrition and 7-day meal plan', lines: nutritionLines(t, data, nut), empty: 'Nutrition not assessed in this review' },
    { id: 'vte', title: 'DVT prophylaxis', lines: vteLines(t, data) },
    { id: 'pressure', title: 'Pressure injury care plan', lines: pressure },
  ];
  if (dressing) {
    sections.push({ id: 'dressing', title: `Dressing protocol${dressingApproved ? '' : ' (suggested — not yet approved)'}`, lines: dressingPlanText(dressing) });
  }
  const used = new Set(pressure);
  const groups = otherPlan(data, used);
  sections.push({ id: 'plan', title: 'Other plan', lines: groups.flatMap(g => g.lines.map(l => `${g.title}: ${l}`)), groups, empty: 'None' });
  if (data.notes) sections.push({ id: 'notes', title: 'Additional notes', lines: [data.notes] });
  return { sections, nutrition: nut, mealOptions, dressing, dressingApproved };
}

/** Plain-text structured summary: the saved clinical note and "View note". */
export function summaryNarrative(t: ClinicalTemplate, data: TemplateData, opts: { patientLabel: string; author: string; when?: Date }): string {
  const when = (opts.when || new Date()).toLocaleString(undefined, { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
  const lines = [t.title.toUpperCase(), opts.patientLabel, `${when} · ${opts.author}`, ''];
  const s = careSummary(t, data);
  for (const sec of s.sections) {
    if (!sec.lines.length && !sec.empty) continue;
    lines.push(sec.title.toUpperCase());
    if (sec.groups?.length) for (const g of sec.groups) lines.push(`  ${g.title}`, ...g.lines.map(l => `    • ${l}`));
    else if (sec.lines.length) lines.push(...sec.lines.map(l => (/^\d+\. /.test(l) ? `    ${l}` : `  • ${l}`)));
    else lines.push(`  ${sec.empty}`);
    lines.push('');
  }
  return lines.join('\n').trimEnd();
}
