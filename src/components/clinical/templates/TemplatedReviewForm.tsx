/**
 * Templated reviews — wound care review, pre-operative review, post-operative
 * review and follow-up, for every plastic surgery procedure.
 *
 * Step 1 picks the review and the procedure; step 2 is the structured form
 * (procedure module + holistic assessment), with live scores, alerts and
 * completeness, and an integrated treatment plan proposed from the answers
 * that the clinician edits, extends and approves. Saving, submitting and
 * signing follow the same flow as the clerking; the review exports to PDF.
 */
import React, { useEffect, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import type { PatientContext } from '../../../clinical/clerking/engine';
import {
  buildPlan, buildTemplate, completeness, computeScores, daysSince, emptyTemplateData, planSuggestions, templateFlags, templateForData, templateSummary,
} from '../../../clinical/templates/engine';
import { downloadTemplatePdf } from '../../../clinical/templates/pdf';
import { PROCEDURE_BY_ID, PROCEDURE_GROUPS, searchProcedures } from '../../../clinical/templates/procedures';
import { PLAN_DOMAINS, REVIEW_KINDS, type PlanDomain, type PlanLine, type ReviewKind, type TemplateData } from '../../../clinical/templates/types';
import { clinicalEncounterService, localDraft, type ClinicalEncounter } from '../../../services/clinicalEncounterService';
import { QuestionGrid, Section } from '../clerking/fields';
import { WoundPhotoMeasure } from './WoundPhotoMeasure';
import { ScdMonitorLink } from './ScdMonitorLink';
import { DonorSiteLink } from './DonorSiteLink';
import { DonorSitePanel } from './DonorSitePanel';
import { DONOR_SITE_ID } from '../../../clinical/conditions/donorSite';
import { DONOR_BASIS_LEGEND, DONOR_DRAFT } from '../../../clinical/donorSite/rules';
import { BASIS_LEGEND, SCD_ULCER_ID } from '../../../clinical/templates/scdUlcerReview';
import type { Question } from '../../../clinical/clerking/types';
import {
  canMarkNotAvailable, collectRequests, fieldStatus, requestOpen, requestableFor, statusKey, valueClearsStatus, type RequestItem,
} from '../../../clinical/templates/fieldRequests';
import type { FieldChips } from '../clerking/fields';
import { RequestedTestsPanel } from './RequestedTestsPanel';
import { createReviewRequests, printReviewRequestForm } from '../../../services/reviewRequestService';
import { CONDITIONS, CONDITION_BY_ID } from '../../../clinical/conditions';
import { conditionDiagnosis } from '../../../clinical/templates/engine';
import ConditionCarePlan from '../conditions/ConditionCarePlan';
import type { UnitPick } from '../clerking/fields';
import { fieldUnit, hasUnitChoice, labSpecFor, optionFor, toFieldValue } from '../../../clinical/labUnits';
import { isVisible } from '../../../clinical/clerking/engine';
import { LabFillPanel, type LabFill } from './LabFillPanel';
import { ReviewMedicines } from './ReviewMedicines';
import { reviewFacts, syncDiabeticPack } from '../../../clinical/templates/reviewMedicines';
import { careSummary, summaryNarrative } from '../../../clinical/templates/careSummary';
import { buildSummaryPdf, pdfFileName } from '../../../clinical/templates/summaryPdf';
import type { PdfMeta } from '../../../clinical/templates/pdf';
import { isWoundReview } from '../../../clinical/wound/phaseProtocol';
import { loadPdfLibrary } from '../../../utils/pdfUtils';
import { DressingProtocolPanel } from './DressingProtocolPanel';
import { applyAutoEgfr, egfrSourceOf } from '../../../clinical/templates/autoEgfr';

export const TEMPLATE_KINDS: ReviewKind[] = REVIEW_KINDS.map(k => k.kind);
export const isTemplateKind = (t: string): t is ReviewKind => (TEMPLATE_KINDS as string[]).includes(t);

const TONE: Record<string, string> = {
  ok: 'bg-green-50 border-green-200 text-green-800', info: 'bg-blue-50 border-blue-200 text-blue-800',
  warn: 'bg-amber-50 border-amber-300 text-amber-900', danger: 'bg-red-50 border-red-300 text-red-800',
};
const ICON: Record<ReviewKind, string> = { wound_review: '🩹', preop_review: '📋', postop_review: '🛏️', procedure_follow_up: '📅', condition_review: '🩺' };
const iconOf = (kind: ReviewKind, procedureId: string | null) => (kind === 'condition_review' && procedureId && CONDITION_BY_ID[procedureId]?.icon) || ICON[kind];

export function patientMetaFromLabel(patientLabel: string, ctx: PatientContext) {
  const [name, hosp] = patientLabel.split(' · ');
  const ageSex = [ctx.ageYears != null ? `${ctx.ageYears} y` : '', ctx.sex || ''].filter(Boolean).join(' / ');
  return { patientName: name || patientLabel, hospitalNumber: hosp, ageSex: ageSex || undefined };
}

/**
 * The review's main PDF: the structured care-plan summary with the 7-day meal
 * plan (when the targets can be set and the food database loads). The meal
 * plan is optional — the summary prints without it rather than failing.
 */
export async function downloadSummaryPdf(t: ReturnType<typeof templateForData>, data: TemplateData, meta: PdfMeta) {
  try { await loadPdfLibrary(); } catch { toast.error('Could not download the PDF tool. Check the connection and try again.'); return; }
  let mealPlan = null;
  const opts = careSummary(t, data).mealOptions;
  // A condition review keeps the plan shown in its care plan: print that one (same seed, same plan).
  const kept = data.mealPlanDraft;
  if (opts && kept?.plan && JSON.stringify(kept.solver?.options ?? null) === JSON.stringify(opts)) mealPlan = kept.plan;
  else if (opts) {
    try {
      const [{ loadCatalog }, { generateMealPlan }] = await Promise.all([import('../../nutrition/QuickMealPlan'), import('../../../clinical/nutrition/planner')]);
      const cat = await loadCatalog();
      if (cat.recipes.length) mealPlan = generateMealPlan(cat as any, opts);
    } catch { /* printed without the meal plan */ }
  }
  buildSummaryPdf(t, data, meta, { mealPlan }).save(pdfFileName(meta, `${t.title}_summary`));
}

const encounterPdfArgs = (e: ClinicalEncounter, patientLabel: string, ctx: PatientContext) => {
  const d = e.data as TemplateData;
  if (!d?.templateId || !isTemplateKind(e.encounter_type)) return null;
  const meta: PdfMeta = {
    ...patientMetaFromLabel(patientLabel, ctx), author: e.created_by_name || 'unknown', status: e.status,
    signedBy: e.signed_by_name, signedAt: e.signed_at, when: new Date(e.created_at),
  };
  return { t: templateForData(d), d: { ...d, plan: d.plan || [] }, meta };
};

/** Export a saved templated encounter's summary PDF (used from the encounter lists). */
export function exportEncounterPdf(e: ClinicalEncounter, patientLabel: string, ctx: PatientContext) {
  const x = encounterPdfArgs(e, patientLabel, ctx);
  if (x) void downloadSummaryPdf(x.t, x.d, x.meta);
}

/** The full record of a saved encounter: every answer, score and guideline basis. */
export function exportEncounterFullPdf(e: ClinicalEncounter, patientLabel: string, ctx: PatientContext) {
  const x = encounterPdfArgs(e, patientLabel, ctx);
  if (x) downloadTemplatePdf(x.t, x.d, x.meta);
}

// ── Picker ────────────────────────────────────────────────────────────────

const TemplatePicker: React.FC<{
  preops: ClinicalEncounter[];
  initialKind?: ReviewKind;
  onPick: (kind: ReviewKind, procedureId: string | null, linked?: ClinicalEncounter) => void;
}> = ({ preops, initialKind, onPick }) => {
  const [kind, setKind] = useState<ReviewKind | null>(initialKind || null);
  const [term, setTerm] = useState('');
  const list = searchProcedures(term);
  const linkable = preops.filter(p => p.data?.procedureId && PROCEDURE_BY_ID[p.data.procedureId]);

  return (
    <div className="space-y-4">
      <div className="grid sm:grid-cols-2 gap-2">
        {REVIEW_KINDS.filter(k => k.kind !== 'condition_review').map(k => (
          <button key={k.kind} type="button" onClick={() => (k.kind === 'wound_review' ? onPick('wound_review', null) : setKind(k.kind))}
            className={`text-left rounded-xl border p-3 transition ${kind === k.kind ? 'border-green-600 bg-green-50 ring-2 ring-green-200' : 'border-gray-200 bg-white hover:border-green-400'}`}>
            <span className="font-semibold text-gray-900">{ICON[k.kind]} {k.label}</span>
            <span className="block text-xs text-gray-600 mt-0.5">{k.description}</span>
          </button>
        ))}
      </div>
      <button type="button" onClick={() => onPick('wound_review', SCD_ULCER_ID)} data-testid="pick-scd-ulcer"
        className="w-full text-left rounded-xl border border-red-200 bg-red-50/40 p-3 hover:border-red-400">
        <span className="font-semibold text-gray-900">🩸 Sickle cell ulcer review</span>
        <span className="block text-xs text-gray-600 mt-0.5">The unit's sickle cell leg ulcer protocol: red flags first, length × width with the Wound Monitor, ABPI-gated compression, infection, hydroxyurea and transfusion questions, meal and fluid targets.</span>
      </button>
      {CONDITIONS.map(c => (
        <button key={c.id} type="button" onClick={() => onPick('condition_review', c.id)} data-testid={`pick-condition-${c.id}`}
          className="w-full text-left rounded-xl border border-emerald-200 bg-emerald-50/40 p-3 hover:border-emerald-500">
          <span className="font-semibold text-gray-900">{c.icon} {c.title}</span>
          <span className="block text-xs text-gray-600 mt-0.5">{c.description}</span>
        </button>
      ))}

      {kind && kind !== 'wound_review' && (
        <div className="space-y-3">
          {kind !== 'preop_review' && linkable.length > 0 && (
            <div className="rounded-xl border border-blue-200 bg-blue-50 p-3">
              <p className="text-xs font-semibold text-blue-900 mb-1.5">Continue from a pre-operative review (details carried forward)</p>
              <div className="flex flex-wrap gap-1.5">
                {linkable.slice(0, 6).map(p => (
                  <button key={p.id} type="button" onClick={() => onPick(kind, p.data.procedureId, p)} className="px-2.5 py-1 text-xs rounded-full bg-white border border-blue-300 text-blue-800 hover:bg-blue-100">
                    {PROCEDURE_BY_ID[p.data.procedureId].label} · {new Date(p.created_at).toLocaleDateString()}
                  </button>
                ))}
              </div>
            </div>
          )}
          <input autoFocus value={term} onChange={e => setTerm(e.target.value)} placeholder="Search procedure — e.g. graft, melanoma, tendon, diabetic foot, scalp, pressure sore…"
            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm" />
          <div className="space-y-3 max-h-[50vh] overflow-y-auto">
            {PROCEDURE_GROUPS.map(g => {
              const items = list.filter(p => p.group === g);
              if (!items.length) return null;
              return (
                <div key={g}>
                  <p className="text-[11px] uppercase tracking-wide text-gray-500 font-semibold mb-1">{g}</p>
                  <div className="grid sm:grid-cols-2 gap-1.5">
                    {items.map(p => (
                      <button key={p.id} type="button" onClick={() => onPick(kind, p.id)} className="text-left text-sm rounded-lg border border-gray-200 bg-white px-3 py-2 hover:border-green-500 hover:bg-green-50">{p.label}</button>
                    ))}
                  </div>
                </div>
              );
            })}
            {!list.length && <p className="text-xs text-gray-500">No procedure matches. Use the closest template, or the wound care review.</p>}
          </div>
        </div>
      )}
    </div>
  );
};

// ── Plan editor ───────────────────────────────────────────────────────────

const PlanEditor: React.FC<{ plan: PlanLine[]; onChange: (p: PlanLine[]) => void; readOnly: boolean }> = ({ plan, onChange, readOnly }) => {
  const [domain, setDomain] = useState<PlanDomain>('Surgical / wound management');
  const [showWhy, setShowWhy] = useState(false);
  const [txt, setTxt] = useState('');
  const set = (id: string, patch: Partial<PlanLine>) => onChange(plan.map(l => (l.id === id ? { ...l, ...patch } : l)));
  const add = () => {
    if (!txt.trim()) return;
    onChange([...plan, { id: `c${Date.now().toString(36)}`, domain, text: txt.trim(), kind: domain === 'Investigations' ? 'investigation' : 'treatment', source: 'clinician', include: true }]);
    setTxt('');
  };
  return (
    <div className="space-y-3">
      {plan.some(l => l.why) && (
        <label className="flex items-center gap-1.5 text-[11px] text-gray-500">
          <input type="checkbox" checked={showWhy} onChange={e => setShowWhy(e.target.checked)} /> Show the guideline source of each line
        </label>
      )}
      {PLAN_DOMAINS.map(d => {
        const ls = plan.filter(l => l.domain === d);
        if (!ls.length) return null;
        return (
          <div key={d} className="rounded-lg border border-gray-200 bg-white">
            <p className="px-3 py-1.5 text-xs font-semibold text-green-900 bg-green-50 border-b rounded-t-lg">{d}</p>
            <ul className="divide-y divide-gray-100">
              {ls.map(l => (
                <li key={l.id} className={`px-3 py-2 flex items-start gap-2 ${l.include ? '' : 'opacity-50'}`}>
                  <input type="checkbox" className="mt-1.5" checked={l.include} disabled={readOnly} aria-label={l.accept ? 'Accept this line' : 'Include in plan'} onChange={e => set(l.id, { include: e.target.checked })} />
                  <div className="flex-1 min-w-0">
                    <textarea rows={1} disabled={readOnly} value={l.text} onChange={e => set(l.id, { text: e.target.value, edited: true })}
                      className="w-full text-sm border-0 border-b border-transparent focus:border-green-400 focus:ring-0 p-0 resize-y bg-transparent" />
                    <span className="text-[11px] text-gray-500">
                      {l.priority === 'urgent' && <span className="text-red-700 font-semibold mr-1">URGENT</span>}
                      {l.kind === 'investigation' && <span className="mr-1">🔬 investigation</span>}
                      {l.source === 'clinician' ? 'added by clinician' : showWhy ? l.why || '' : ''}
                      {l.edited && l.source === 'template' && ' · edited'}
                      {l.accept && !l.include && <span className="ml-1 text-amber-700">· tick to accept</span>}
                    </span>
                  </div>
                  {!readOnly && (
                    <button type="button" onClick={() => set(l.id, { priority: l.priority === 'urgent' ? 'routine' : 'urgent' })} title="Toggle urgent"
                      className={`text-[11px] px-1.5 py-0.5 rounded border ${l.priority === 'urgent' ? 'bg-red-600 text-white border-red-600' : 'text-gray-500'}`}>!</button>
                  )}
                  {!readOnly && l.source === 'clinician' && (
                    <button type="button" onClick={() => onChange(plan.filter(x => x.id !== l.id))} className="text-xs text-red-600" aria-label="Remove">✕</button>
                  )}
                </li>
              ))}
            </ul>
          </div>
        );
      })}
      {!plan.length && <p className="text-xs text-gray-500">The plan builds itself as you complete the assessment.</p>}
      {!readOnly && (
        <div className="flex flex-col sm:flex-row gap-2">
          <select value={domain} onChange={e => setDomain(e.target.value as PlanDomain)} className="rounded-lg border border-gray-300 px-2 py-2 text-sm sm:w-64">
            {PLAN_DOMAINS.map(d => <option key={d} value={d}>{d}</option>)}
          </select>
          <input value={txt} onChange={e => setTxt(e.target.value)} onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); add(); } }}
            placeholder="Add your own plan item…" className="flex-1 rounded-lg border border-gray-300 px-3 py-2 text-sm" />
          <button type="button" onClick={add} className="px-3 py-2 text-sm rounded-lg bg-green-600 text-white">Add</button>
        </div>
      )}
    </div>
  );
};

// ── Form ──────────────────────────────────────────────────────────────────

interface Props {
  patientId: string;
  patientLabel: string;
  ctx: PatientContext;
  userName: string;
  canSign: boolean;
  encounters: ClinicalEncounter[];
  existing?: ClinicalEncounter | null;
  initialKind?: ReviewKind;
  /** Open this template straight away (e.g. the sickle cell ulcer review from its module). */
  initialProcedureId?: string | null;
  onClose: () => void;
  onSaved: () => void;
}

/** Answers carried from a pre-op into the post-op / follow-up that continues it. */
function carryForward(from: TemplateData | undefined, kind: ReviewKind): TemplateData['answers'] {
  if (!from?.answers) return {};
  const ind = from.answers.indication || {};
  const out: TemplateData['answers'] = {
    indication: { diagnosis: ind.diagnosis, side: ind.side, procedure_done: ind.procedure_planned || ind.procedure_done, surgery_date: ind.surgery_date, surgeon: ind.surgeon },
    healing: from.answers.healing ? { ...from.answers.healing } : undefined as any,
    nutrition: from.answers.nutrition ? { weight: from.answers.nutrition.weight, height: from.answers.nutrition.height } : undefined as any,
  };
  if (kind === 'procedure_follow_up' && from.answers.psych?.occupation) out.psych = { occupation: from.answers.psych.occupation };
  for (const k of Object.keys(out)) if (!out[k]) delete out[k];
  return out;
}

export const TemplatedReviewForm: React.FC<Props> = ({ patientId, patientLabel, ctx, userName, canSign, encounters, existing, initialKind, initialProcedureId, onClose, onSaved }) => {
  const [encounter, setEncounter] = useState<ClinicalEncounter | null>(existing || null);
  const [pick, setPick] = useState<{ kind: ReviewKind; procedureId: string | null; linkedId: number | null } | null>(() =>
    existing?.data?.templateId ? { kind: existing.data.kind, procedureId: existing.data.procedureId, linkedId: existing.parent_encounter_id ?? null } : null);
  const draftKey = encounter ? `template-${encounter.id}` : pick ? `template-${pick.kind}-${pick.procedureId || 'wound'}` : '';

  const [data, setData] = useState<TemplateData | null>(() => (existing?.data?.templateId ? { ...existing.data, plan: existing.data.plan || [] } : null));
  // Child or adult sections follow the age saved with the review, so a review re-opens as it was written.
  const template = useMemo(() => (pick ? buildTemplate(pick.kind, pick.procedureId, { ageYears: data?.ageYears ?? null }) : null), [pick?.kind, pick?.procedureId, data?.ageYears]);
  const [saving, setSaving] = useState(false);
  const readOnly = encounter?.status === 'signed' || encounter?.status === 'entered_in_error';

  const choose = (kind: ReviewKind, procedureId: string | null, linked?: ClinicalEncounter) => {
    const t = buildTemplate(kind, procedureId, { ageYears: ctx.ageYears ?? null });
    const key = `template-${kind}-${procedureId || 'wound'}`;
    const restored = localDraft.load<{ data: TemplateData }>(patientId, key);
    const base = emptyTemplateData(t, ctx.ageYears ?? null);
    if (linked) { base.answers = carryForward(linked.data, kind); base.linkedEncounterId = linked.id; }
    // The patient's sex, for the height estimate from tibial length.
    const sex = /^f/i.test(String(ctx.sex || '')) ? 'Female' : /^m/i.test(String(ctx.sex || '')) ? 'Male' : '';
    if (sex && !base.answers.nutrition?.sex) base.answers = { ...base.answers, nutrition: { ...(base.answers.nutrition || {}), sex } };
    setData(restored?.data?.templateId === t.id && !linked ? restored.data : base);
    setPick({ kind, procedureId, linkedId: linked?.id ?? null });
    if (restored?.data && !linked) toast('Restored your unsaved draft from this device', { icon: '💾' });
  };

  // Opened for one template (a module's own review): skip the picker.
  useEffect(() => {
    if (!existing && !pick && initialKind && initialProcedureId !== undefined) choose(initialKind, initialProcedureId ?? null);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // Post-operative day / weeks since surgery from the date of surgery.
  const surgeryDate = data?.answers?.indication?.surgery_date;
  useEffect(() => {
    if (!data || readOnly) return;
    const days = daysSince(surgeryDate);
    if (days === null || days < 0) return;
    if (pick?.kind === 'postop_review' && data.answers.obs?.pod === undefined) setAns('obs', 'pod', days);
    if (pick?.kind === 'procedure_follow_up' && data.answers.interval?.weeks === undefined) setAns('interval', 'weeks', Math.round((days / 7) * 10) / 10);
  }, [surgeryDate]); // eslint-disable-line react-hooks/exhaustive-deps

  // The plan follows the answers.
  useEffect(() => {
    if (!template || !data || readOnly) return;
    const next = buildPlan(template, data.answers, data.plan);
    if (JSON.stringify(next) !== JSON.stringify(data.plan)) setData(d => (d ? { ...d, plan: next } : d));
  }, [template, data?.answers]); // eslint-disable-line react-hooks/exhaustive-deps

  // The diabetic wound-healing pack follows the answers (diabetes recorded → added; lines the reviewer changed are theirs).
  useEffect(() => {
    if (!template || !data || readOnly) return;
    const meds = data.medications || [];
    const next = syncDiabeticPack(meds, reviewFacts(template, data.answers));
    if (next !== meds) setData(d => (d ? { ...d, medications: next } : d));
  }, [template, data?.answers]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (!data || !draftKey || readOnly) return;
    const t = setTimeout(() => localDraft.save(patientId, draftKey, { data }), 600);
    return () => clearTimeout(t);
  }, [data, draftKey, patientId, readOnly]);

  function setAns(section: string, id: string, v: any) {
    setData(d => {
      if (!d) return d;
      let next = { ...d, answers: { ...d.answers, [section]: { ...(d.answers[section] || {}), [id]: v } } };
      // eGFR fills from the creatinine (CKD-EPI 2021 / bedside Schwartz); a typed lab eGFR wins.
      if ((id === 'creat' || id === 'egfr') && template) {
        const qs = template.sections.find(x => x.id === section)?.questions.map(q => q.id) || [];
        next = applyAutoEgfr(next, section, qs, { ageYears: ctx.ageYears ?? d.ageYears ?? null, sex: ctx.sex });
      }
      // A result typed in replaces "Not available" / "Requested".
      const key = statusKey(section, id);
      if (valueClearsStatus(v) && d.fieldStatus?.[key]) {
        const { [key]: _gone, ...rest } = d.fieldStatus;
        next.fieldStatus = rest;
      }
      return next;
    });
  }

  /** The eGFR box says where its figure came from. */
  const withEgfrHint = (sectionId: string, qs: Question[]): Question[] => {
    if (!data || !qs.some(q => q.id === 'egfr') || !qs.some(q => q.id === 'creat')) return qs;
    const src = egfrSourceOf(data, sectionId);
    const hint = src === 'calculated' ? 'Calculated from the creatinine (CKD-EPI 2021; bedside Schwartz under 18). Type the lab’s eGFR to replace it.'
      : src === 'lab' ? 'From lab (typed). Clear it to use the calculated eGFR.'
        : 'Fills from the creatinine, age and sex (height under 18), or type the lab’s eGFR.';
    return qs.map(q => (q.id === 'egfr' ? { ...q, hint } : q));
  };

  function setStatus(keys: string[], s: 'na' | 'requested' | undefined) {
    setData(d => {
      if (!d) return d;
      const fs = { ...(d.fieldStatus || {}) };
      for (const k of keys) { if (s) fs[k] = s; else delete fs[k]; }
      return { ...d, fieldStatus: fs };
    });
  }

  const chipsFor = (sectionId: string) => (q: Question): FieldChips | undefined => {
    if (!data) return undefined;
    const v = data.answers[sectionId]?.[q.id];
    const req = requestableFor(q);
    const na = canMarkNotAvailable(q) && (v === undefined || v === null || v === '');
    const request = req && requestOpen(q, v) ? req.test : null;
    if (!na && !request) return undefined;
    return { na, request, status: fieldStatus(q, sectionId, v, data.fieldStatus), onStatus: s => setStatus([statusKey(sectionId, q.id)], s) };
  };

  /**
   * A lab value entered in the report's unit: the answer holds it converted to
   * the field unit (what every score reads); labUnits keeps what was typed.
   */
  function setLab(section: string, q: Question, entered: number | undefined, unit: string, source?: string) {
    const spec = labSpecFor(q);
    if (!spec) { setAns(section, q.id, entered); return; }
    const opt = optionFor(spec, unit) || spec.options[0];
    setAns(section, q.id, entered === undefined ? undefined : toFieldValue(spec, entered, opt));
    setData(d => {
      if (!d) return d;
      const key = statusKey(section, q.id);
      const prev = d.labUnits?.[key];
      // A unit corrected on a filled value keeps its source; a value typed over it does not.
      const keepSource = source ?? (prev && prev.entered === entered ? prev.source : undefined);
      const lu = { ...(d.labUnits || {}) };
      if (entered === undefined || (opt.unit === fieldUnit(spec) && !keepSource)) delete lu[key];
      else lu[key] = { unit: opt.unit, entered, ...(keepSource ? { source: keepSource } : {}) };
      return { ...d, labUnits: Object.keys(lu).length ? lu : undefined };
    });
  }

  // The unit picked for a field still empty — so choosing "mg/dL" before typing sticks.
  const [pickedUnit, setPickedUnit] = useState<Record<string, string>>({});
  const unitFor = (sectionId: string) => (q: Question): UnitPick | undefined => {
    if (!data) return undefined;
    const spec = labSpecFor(q);
    if (!spec || !hasUnitChoice(spec)) return undefined;
    const value = data.answers[sectionId]?.[q.id];
    let entry = data.labUnits?.[statusKey(sectionId, q.id)];
    const opt = entry && optionFor(spec, entry.unit);
    // The answer is the truth: an entry that no longer converts to it (edited elsewhere) is ignored.
    if (entry && (!opt || typeof value !== 'number' || toFieldValue(spec, entry.entered, opt) !== value)) entry = undefined;
    const key = statusKey(sectionId, q.id);
    const unit = entry?.unit || (value === undefined || value === null || value === '' ? pickedUnit[key] : undefined) || fieldUnit(spec);
    return {
      options: spec.options.map(o => o.unit), unit,
      entered: entry ? entry.entered : (typeof value === 'number' ? value : undefined),
      onEnter: (n, u) => { setPickedUnit(p => ({ ...p, [key]: u })); setLab(sectionId, q, n, u); },
      note: entry && unit !== fieldUnit(spec) ? `= ${value} ${fieldUnit(spec)} used in the calculations` : undefined,
      source: entry?.source,
    };
  };

  const labFields = useMemo(() => (template && data ? template.sections.flatMap(s =>
    s.questions.filter(q => labSpecFor(q) && isVisible(q, data.answers[s.id] || {})).map(q => ({ section: s.id, question: q }))) : []), [template, data?.answers]); // eslint-disable-line react-hooks/exhaustive-deps

  const applyFills = (fills: LabFill[]) => {
    if (!template) return;
    for (const f of fills) {
      const q = template.sections.find(s => s.id === f.section)?.questions.find(x => x.id === f.questionId);
      if (q) setLab(f.section, q, f.entered, f.unit, f.source);
    }
    if (fills.length) toast.success(`${fills.length} lab value${fills.length === 1 ? '' : 's'} filled — check them`);
  };

  const requests = useMemo(() => (template && data ? collectRequests(template, data) : []), [template, data]);
  const [requesting, setRequesting] = useState(false);
  const diagnosis = () => String((template && data ? conditionDiagnosis(template, data.answers) : null) || data?.answers?.indication?.diagnosis || data?.answers?.wound_hx?.aetiology || template?.title || '');
  const conditionDef = template?.kind === 'condition_review' && template.procedureId ? CONDITION_BY_ID[template.procedureId] : undefined;
  const workingDx = useMemo(() => (template && data ? conditionDiagnosis(template, data.answers) : null), [template, data?.answers]);
  const toReview = (items: RequestItem[]) => items.map(i => ({ test: i.test, category: i.category, type: i.type, priority: i.priority, fields: i.fields, orderId: i.orderId, ...(i.checklist ? { checklist: i.checklist } : {}) }));

  const printRequests = async (items: RequestItem[] = requests) => {
    if (!items.length) return;
    try {
      await printReviewRequestForm(
        { patientName: meta.patientName, hospitalNumber: meta.hospitalNumber, age: ctx.ageYears != null ? `${ctx.ageYears} y` : undefined, gender: ctx.sex || undefined, diagnosis: diagnosis() },
        toReview(items), { requestedBy: userName, note: data?.requestNote });
    } catch {
      toast.error('Could not make the request form PDF');
    }
  };

  /** Create lab orders for the tests not yet sent, print the form, and return the review data with the order ids. */
  const createRequests = async (): Promise<TemplateData | null> => {
    if (!template || !data) return null;
    const pending = requests.filter(r => !r.orderId);
    if (!pending.length) { await printRequests(); return data; }
    setRequesting(true);
    try {
      const { orders, failed } = await createReviewRequests(patientId, toReview(pending), template.title, data.requestNote);
      const next: TemplateData = { ...data, requestOrders: { ...(data.requestOrders || {}), ...orders } };
      setData(next);
      const made = Object.keys(orders).length;
      const queued = Object.values(orders).filter(o => o === 'queued').length;
      if (made) toast.success(queued ? `${made} request(s) saved — ${queued} will send when the network is back` : `${made} lab / imaging request(s) created`);
      if (failed.length) toast.error(`Not created: ${failed.map(f => `${f.test} (${f.error})`).join('; ')}`);
      await printRequests(collectRequests(template, next));
      return next;
    } finally {
      setRequesting(false);
    }
  };

  const scores = useMemo(() => (template && data ? computeScores(template, data.answers) : []), [template, data?.answers]);
  const flags = useMemo(() => (template && data ? templateFlags(template, data.answers) : []), [template, data?.answers]);
  const comp = useMemo(() => (template && data ? completeness(template, data.answers, data.fieldStatus) : { done: 0, total: 0, missing: [] }), [template, data?.answers, data?.fieldStatus]);
  const sectionMissing = (id: string, title: string) => comp.missing.filter(m => m.section === title).length;
  const urgent = flags.filter(f => f.severity === 'urgent');
  const meta = patientMetaFromLabel(patientLabel, ctx);
  const current = data;

  const save = async (override?: TemplateData) => {
    const data = override || current;
    if (!template || !data || !pick) return null;
    setSaving(true);
    try {
      const narrative = summaryNarrative(template, data, { patientLabel, author: userName });
      const saved = await clinicalEncounterService.save({
        id: encounter?.id, version: encounter?.version, patient_id: patientId, encounter_type: pick.kind,
        parent_encounter_id: pick.linkedId ?? data.linkedEncounterId ?? null,
        data, suggestions: planSuggestions(data, template.title), summary: templateSummary(template, data), narrative,
      });
      setEncounter(saved);
      localDraft.clear(patientId, `template-${pick.kind}-${pick.procedureId || 'wound'}`);
      return saved;
    } catch (e: any) {
      toast.error(navigator.onLine ? String(e?.message || 'Could not save').replace(/^\[HTTP \d+\]\s*/, '') : 'Offline — kept on this device. Save again when online.');
      return null;
    } finally {
      setSaving(false);
    }
  };

  const submit = async () => {
    if (comp.missing.length && !window.confirm(`${comp.missing.length} required item(s) are not documented:\n\n${comp.missing.slice(0, 12).map(m => `• ${m.label}`).join('\n')}${comp.missing.length > 12 ? '\n…' : ''}\n\nThey will be recorded as "not documented". Submit anyway?`)) return;
    if (data && !data.plan.some(l => l.include) && !window.confirm('The treatment plan is empty. Submit anyway?')) return;
    let toSave: TemplateData | undefined;
    const pending = requests.filter(r => !r.orderId);
    if (pending.length && window.confirm(`${pending.length} test(s) were marked "Request":\n\n${pending.map(r => `• ${r.test}`).join('\n')}\n\nOK — create the requests and print the request form for the patient.\nCancel — submit without creating them (they stay recorded as requested in the note).`)) {
      toSave = (await createRequests()) || undefined;
    }
    const saved = await save(toSave);
    if (!saved) return;
    setSaving(true);
    try {
      const r = await clinicalEncounterService.submit(saved.id, saved.version, canSign);
      localDraft.clear(patientId, `template-${saved.id}`);
      toast.success(r.encounter.status === 'signed' ? 'Review signed — plan items added to the patient’s plan' : 'Review submitted for consultant approval');
      onSaved();
      onClose();
    } catch (e: any) {
      toast.error(String(e?.message || 'Could not submit').replace(/^\[HTTP \d+\]\s*/, ''));
    } finally {
      setSaving(false);
    }
  };

  const pdfMeta = (): PdfMeta => ({ ...meta, author: encounter?.created_by_name || userName, status: encounter?.status || 'draft', signedBy: encounter?.signed_by_name, signedAt: encounter?.signed_at });
  const pdf = () => { if (template && data) void downloadSummaryPdf(template, data, pdfMeta()); };
  const fullPdf = () => { if (template && data) downloadTemplatePdf(template, data, pdfMeta()); };
  const wound = !!template && isWoundReview(template.sections.map(s => s.id));

  const preops = encounters.filter(e => e.encounter_type === 'preop_review' && e.status !== 'entered_in_error');

  return (
    <div className="fixed inset-0 z-50 bg-black/40 flex items-stretch sm:items-center justify-center sm:p-4" role="dialog" aria-modal="true" aria-label="Clinical review">
      <div className="bg-gray-50 w-full sm:max-w-5xl sm:rounded-2xl shadow-xl flex flex-col h-[100dvh] max-h-[100dvh] sm:h-auto sm:max-h-[95vh] min-h-0">
        <div className="bg-white border-b px-4 py-3 sm:rounded-t-2xl flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h2 className="text-lg font-bold text-gray-900 truncate">{template ? `${iconOf(template.kind, template.procedureId)} ${template.title}` : 'New clinical review'}</h2>
            <p className="text-xs text-gray-500 truncate">
              {patientLabel}{template && <> · {template.subtitle}</>}{encounter && <> · <span className="font-medium">{encounter.status.replace('_', ' ')}</span></>}
            </p>
          </div>
          <div className="flex gap-2 shrink-0">
            {template && requests.length > 0 && <button type="button" onClick={() => printRequests()} title="Print the request form for the requested tests" className="px-3 py-1.5 text-sm rounded-lg border border-blue-300 text-blue-800">🧪 Request form</button>}
            {template && <button type="button" onClick={pdf} title="Care plan summary: complaint, findings, diagnosis, investigations, medicines, nutrition and meal plan, DVT, pressure care, dressing" data-testid="summary-pdf" className="px-3 py-1.5 text-sm rounded-lg border border-gray-300">⬇ Summary PDF</button>}
            {template && <button type="button" onClick={fullPdf} title="Every answer, score and guideline basis" data-testid="full-pdf" className="hidden sm:inline-block px-3 py-1.5 text-sm rounded-lg border border-gray-300 text-gray-600">Full record</button>}
            <button type="button" onClick={onClose} className="px-3 py-1.5 text-sm rounded-lg border">Close</button>
          </div>
        </div>

        {!template || !data ? (
          <div className="flex-1 min-h-0 overflow-y-auto p-4"><TemplatePicker preops={preops} initialKind={initialKind} onPick={choose} /></div>
        ) : (
          <>
            {/* Live summary */}
            <div className="bg-white border-b px-3 sm:px-5 py-2 space-y-2">
              <div className="flex items-center gap-2">
                <div className="flex-1 h-1.5 rounded-full bg-gray-100 overflow-hidden" aria-label={`${comp.done} of ${comp.total} required items`}>
                  <div className={`h-full ${comp.done === comp.total ? 'bg-green-500' : 'bg-amber-400'}`} style={{ width: `${comp.total ? (comp.done / comp.total) * 100 : 100}%` }} />
                </div>
                <span className="text-[11px] text-gray-600 whitespace-nowrap">{comp.done}/{comp.total} required</span>
              </div>
              {scores.length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                  {scores.map(s => (
                    <span key={s.id} title={s.reference} className={`text-[11px] px-2 py-0.5 rounded-full border ${TONE[s.result.tone]}`}>
                      <strong>{s.label}</strong> {s.result.value} · {s.result.band}
                    </span>
                  ))}
                </div>
              )}
              {workingDx && <p className="text-xs text-gray-800" data-testid="working-diagnosis"><span className="font-semibold text-emerald-800">Working diagnosis:</span> {workingDx}</p>}
              {urgent.length > 0 && (
                <div className="rounded-lg bg-red-600 text-white text-xs px-3 py-1.5 space-y-0.5">
                  {urgent.map((f, i) => <p key={i}>⚠ {f.text}</p>)}
                </div>
              )}
            </div>

            {/* The scroller is a div: a <fieldset> does not scroll as a flex item in Chrome, which left the lower fields unreachable. The fieldset still disables every field when read-only. */}<div className="flex-1 min-h-0 overflow-y-auto overscroll-contain px-3 sm:px-5 py-4 min-w-0" data-testid="review-fields"><fieldset disabled={readOnly} className="space-y-3 min-w-0 border-0 p-0 m-0">
              {pick?.linkedId && (
                <p className="text-xs text-blue-800 bg-blue-50 border border-blue-200 rounded-lg px-3 py-2">Linked to the pre-operative review — diagnosis, procedure, surgery date, nutrition and healing factors carried forward. Check and update them.</p>
              )}
              {!readOnly && labFields.length > 0 && (
                <LabFillPanel patientId={patientId} patientLabel={patientLabel} fields={labFields} answers={data.answers} onFill={applyFills} />
              )}
              {template.sections.map((s, i) => {
                const miss = sectionMissing(s.id, s.title);
                return (
                  <Section key={s.id} title={s.title} subtitle={s.subtitle} defaultOpen={i < 3 || miss > 0}
                    badge={miss ? <span className="text-[11px] px-2 py-0.5 rounded-full bg-amber-100 text-amber-800">{miss} to do</span> : <span className="text-[11px] px-2 py-0.5 rounded-full bg-green-100 text-green-800">✓</span>}>
                    {s.id === 'measure' && s.questions.some(q => q.id === 'length') && (
                      <WoundPhotoMeasure patientId={patientId} measure={data.answers.measure || {}} readOnly={readOnly}
                        onApply={({ measure, bed }) => {
                          setData(d => (d ? { ...d, answers: {
                            ...d.answers,
                            measure: { ...(d.answers.measure || {}), ...measure },
                            ...(bed ? { bed: { ...(d.answers.bed || {}), ...bed } } : {}),
                          } } : d));
                          toast.success(bed ? 'Length, width, area and tissue percentages filled from the trace — check them' : 'Length, width and area filled from the trace — check them');
                        }} />
                    )}
                    {s.id === 'measure' && template.procedureId === SCD_ULCER_ID && (
                      <ScdMonitorLink patientId={patientId} answers={data.answers} readOnly={readOnly}
                        onFill={(m) => setData(d => (d ? { ...d, answers: { ...d.answers, measure: { ...(d.answers.measure || {}), ...m } } } : d))} />
                    )}
                    {s.id === 'ds_time' && template.procedureId === DONOR_SITE_ID && (
                      <DonorSiteLink patientId={patientId} answers={data.answers} readOnly={readOnly}
                        onFill={(m) => setData(d => (d ? { ...d, answers: { ...d.answers, ds_time: { ...(d.answers.ds_time || {}), ...m } } } : d))} />
                    )}
                    <QuestionGrid questions={withEgfrHint(s.id, s.questions)} answers={data.answers[s.id] || {}} onChange={(id, v) => setAns(s.id, id, v)} chipsFor={readOnly ? undefined : chipsFor(s.id)} unitFor={unitFor(s.id)} />
                  </Section>
                );
              })}

              {template.procedureId === DONOR_SITE_ID && <DonorSitePanel answers={data.answers} ageYears={data.ageYears ?? ctx.ageYears ?? null} />}

              {flags.length > 0 && (
                <div className="rounded-xl border border-red-300 bg-red-50 p-3">
                  <h4 className="text-sm font-semibold text-red-800 mb-1">⚠ Alerts ({flags.length})</h4>
                  <ul className="text-sm text-red-800 list-disc pl-5 space-y-0.5">{flags.map((f, i) => <li key={i} className={f.severity === 'urgent' ? 'font-semibold' : ''}>{f.text}</li>)}</ul>
                </div>
              )}

              {requests.length > 0 && (
                <RequestedTestsPanel items={requests} note={data.requestNote || ''} readOnly={readOnly} busy={requesting}
                  onRemove={i => setStatus(i.keys, undefined)}
                  onPriority={(i, p) => setData(d => (d ? { ...d, requestPriority: { ...(d.requestPriority || {}), [i.test]: p } } : d))}
                  onNote={note => setData(d => (d ? { ...d, requestNote: note || undefined } : d))}
                  onCreateAndPrint={async () => { const next = await createRequests(); if (next && encounter) await save(next); }}
                  onPrint={() => printRequests()} />
              )}

              <Section title="Impression">
                <textarea rows={2} className="w-full rounded-lg border border-gray-300 px-2.5 py-2 text-sm" placeholder="Your clinical impression in one or two sentences"
                  value={data.impression || ''} onChange={e => setData(d => (d ? { ...d, impression: e.target.value || undefined } : d))} />
              </Section>

              {!conditionDef && (
                <Section title="Medicines" subtitle="Built from the review: edit any line, add your own, untick what you will not prescribe, then prescribe."
                  badge={(data.medications || []).length ? <span className="text-[11px] px-2 py-0.5 rounded-full bg-purple-100 text-purple-800">{(data.medications || []).filter(m => m.include !== false).length} to prescribe</span> : undefined}>
                  <ReviewMedicines template={template} data={data} patientId={patientId} patientMeta={meta} ctx={ctx} userName={userName} readOnly={readOnly}
                    onChange={patch => setData(d => (d ? { ...d, ...patch } : d))} />
                </Section>
              )}

              {conditionDef && (
                <Section title="Care plan" subtitle="Builds as you go: diagnosis, medicines to prescribe, 7-day meal plan, hydration and DVT prophylaxis. Every item is also a line of the treatment plan below.">
                  <ConditionCarePlan def={conditionDef} data={data} patientId={patientId} patientMeta={meta} ctx={ctx} userName={userName} readOnly={readOnly}
                    encounter={encounter ? { id: encounter.id, status: encounter.status } : null}
                    onChange={patch => setData(d => (d ? { ...d, ...patch } : d))} />
                </Section>
              )}

              {wound && (
                <Section title="Dressing protocol" subtitle="For the wound's phase (extension, transition, repair or indolent): edit the steps and the materials list, approve, then export."
                  badge={data.dressing?.approvedAt ? <span className="text-[11px] px-2 py-0.5 rounded-full bg-green-100 text-green-800">approved</span> : data.dressing ? <span className="text-[11px] px-2 py-0.5 rounded-full bg-amber-100 text-amber-800">to approve</span> : undefined}>
                  <DressingProtocolPanel data={data} reviewTitle={template.title} meta={meta} userName={userName} readOnly={readOnly}
                    onChange={patch => setData(d => (d ? { ...d, ...patch } : d))} />
                </Section>
              )}

              <Section title="Integrated treatment plan" subtitle="Proposed from every part of the assessment — untick what does not apply, edit the wording, add your own. Investigations and urgent items join the patient's tracked plan when signed."
                badge={<span className="text-[11px] px-2 py-0.5 rounded-full bg-green-100 text-green-800">{data.plan.filter(l => l.include).length} items</span>}>
                <PlanEditor plan={data.plan} onChange={plan => setData(d => (d ? { ...d, plan } : d))} readOnly={readOnly} />
                {template.procedureId === SCD_ULCER_ID && <p className="text-[11px] text-gray-500">{BASIS_LEGEND}. Draft for clinician review — the clinician examines, decides and signs.</p>}
                {template.procedureId === DONOR_SITE_ID && <p className="text-[11px] text-gray-500">{DONOR_BASIS_LEGEND}. {DONOR_DRAFT}. Treatment-ladder lines start unticked: tick to accept, edit the wording, or leave unticked to reject.</p>}
                <textarea rows={2} className="w-full rounded-lg border border-gray-300 px-2.5 py-2 text-sm" placeholder="Additional notes (optional)"
                  value={data.notes || ''} onChange={e => setData(d => (d ? { ...d, notes: e.target.value || undefined } : d))} />
              </Section>

              <Section title="Guideline basis" defaultOpen={false}>
                <ul className="text-xs text-gray-600 list-disc pl-5 space-y-0.5">{template.references.map(r => <li key={r}>{r}</li>)}</ul>
              </Section>

              <Section title="Care plan summary (saved as the note and printed)" defaultOpen={false}>
                <pre className="whitespace-pre-wrap text-xs text-gray-800 bg-white border rounded-lg p-3 max-h-96 overflow-auto font-sans" data-testid="summary-preview">{summaryNarrative(template, data, { patientLabel, author: userName })}</pre>
                <div className="flex flex-wrap gap-2">
                  <button type="button" onClick={pdf} className="text-xs px-2.5 py-1.5 rounded border border-emerald-300 text-emerald-800">⬇ Summary PDF (with the 7-day meal plan)</button>
                  <button type="button" onClick={fullPdf} className="text-xs px-2.5 py-1.5 rounded border border-gray-300 text-gray-600">⬇ Full record PDF</button>
                </div>
              </Section>
            </fieldset></div>

            {!readOnly && (
              <div className="bg-white border-t px-4 py-3 flex flex-wrap items-center justify-between gap-2 sm:rounded-b-2xl">
                <span className="text-xs text-gray-500">{comp.missing.length ? `${comp.missing.length} required item(s) to complete` : 'All required items documented ✓'}</span>
                <div className="flex gap-2">
                  <button type="button" disabled={saving} onClick={async () => { if (await save()) toast.success('Draft saved'); }} className="px-3 py-2 text-sm rounded-lg border">{saving ? 'Saving…' : 'Save draft'}</button>
                  <button type="button" disabled={saving} onClick={submit} className="px-4 py-2 text-sm rounded-lg bg-green-600 text-white disabled:opacity-50">{canSign ? 'Approve & sign' : 'Submit for approval'}</button>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default TemplatedReviewForm;
