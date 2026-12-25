// Sickle Cell Ulcer Care — the module for people with sickle cell disease and
// leg ulcers, built on the unit's protocol v1.0 (src/clinical/scdUlcer/rules.ts).
//
//  1. Red flags, every visit.
//  2. The sickle cell ulcer review (a structured, signed review that measures
//     the ulcer with the WoundProgress Monitor).
//  3. Wound progress and the trend table across reviews (Green / Amber / Red).
//  4. Meal and fluid plan: targets with their arithmetic, kidney- and
//     heart-safe, a 7-day meal plan, shopping list, cup schedule and tick chart.
//  5. After healing, and a one-page patient handout.
//
// Replaced 25 Dec 2026: the earlier "WHO-aligned composite score" was not a
// published instrument, and its protocol (vitamin and zinc supplement doses,
// protein 2 g/kg, a 3 L fluid floor, judging hydration by urine colour)
// contradicted the unit protocol. Assessments saved in that format still list
// below.
import { useState, useEffect, useCallback, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  Droplet, HeartPulse, Stethoscope as Bandage, Save, Loader2, ClipboardList, History, Trash2, User, Utensils, RefreshCw,
  AlertTriangle, Printer, FileText,
} from 'lucide-react';
import toast from 'react-hot-toast';
import { useSelectedPatient } from '../hooks/useSelectedPatient';
import { useAuthStore } from '../store/authStore';
import { calculateAge } from '../utils/dateUtils';
import { sickleCellUlcerService, SickleCellUlcerAssessment } from '../services/sickleCellUlcerService';
import { clinicalEncounterService, type ClinicalEncounter } from '../services/clinicalEncounterService';
import { useQuickPlan } from '../components/nutrition/QuickMealPlan';
import { DayCard } from '../components/nutrition/MealPlanPanel';
import { WoundTrackingPanel } from '../components/wound/WoundTrackingPanel';
import TemplatedReviewForm from '../components/clinical/templates/TemplatedReviewForm';
import type { Answers } from '../clinical/templates/types';
import { SCD_ULCER_ID, scdAppCalculations, scdArea, scdFluid, scdNutrition, scdProgress } from '../clinical/templates/scdUlcerReview';
import { ScdClaudeDraft } from '../components/scdUlcer/ScdClaudeDraft';
import { Blocks, parseBlocks } from '../components/training/slides/markdown';
import { infectionLevel } from '../clinical/templates/woundReview';
import { SCD_PROTOCOL_VERSION, STATUS_RESPONSE, cupSchedule, pctReduction } from '../clinical/scdUlcer/rules';
import { ageBandOf } from '../clinical/nutrition/ageBands';
import { plannerAgeOf } from '../clinical/nutrition/record';
import { AFTER_HEALING, CHEAPER_SWAPS, WEEKLY_GOALS, handoutSections, shoppingList } from '../clinical/scdUlcer/handout';

const RED_FLAG_TABLE: [string, string][] = [
  ['Temperature 38.0 °C or above, rigors, confusion, low blood pressure, fast breathing', 'Urgent medical assessment for sepsis (functional asplenia raises the risk)'],
  ['Rapidly spreading redness, crepitus, or pain out of proportion', 'Emergency surgical review for necrotising infection'],
  ['Cold, pale or blue foot, new rest pain, gangrene, ABPI below 0.5', 'Urgent vascular referral. No compression'],
  ['New one-sided leg swelling or calf pain', 'Assess for deep vein thrombosis before compressing'],
  ['Chest pain, breathlessness or new low oxygen saturation', 'Emergency assessment for acute chest syndrome or pulmonary embolism'],
  ['New weakness, facial droop, speech change, severe headache or seizure', 'Emergency stroke pathway'],
  ['Painful erection over 2 hours, or severe uncontrolled crisis', 'Emergency care'],
  ['Symptomatic anaemia, or Hb 2 g/dL or more below baseline', 'Same-day haematology advice'],
  ['Exposed bone, or fever with a deep ulcer', 'Same-day assessment for osteomyelitis'],
  ['Raised, fungating or easily bleeding edge', 'Urgent biopsy pathway'],
];

const FLUID_LIMITS = ['Heart failure', 'Pulmonary hypertension with fluid overload', 'Advanced kidney disease or dialysis', 'Low sodium', 'Generalised oedema', 'Existing fluid restriction'];
const isScd = (e: ClinicalEncounter) => e.data?.procedureId === SCD_ULCER_ID && e.status !== 'entered_in_error';
const STATUS_STYLE = { green: 'bg-green-100 text-green-800', amber: 'bg-amber-100 text-amber-900', red: 'bg-red-100 text-red-800' } as const;

/** The inputs the meal and fluid plan reads, in the review's own answer shape. */
function planInputsFrom(review: Answers | undefined): Answers {
  const r = review || {};
  const pick = (s: string, ks: string[]) => Object.fromEntries(ks.map(k => [k, r[s]?.[k]]).filter(([, v]) => v !== undefined));
  return {
    nutrition: pick('nutrition', ['weight', 'height', 'acute', 'wt_loss']),
    scd_patient: pick('scd_patient', ['pregnancy', 'kidney', 'heart', 'fluid_limits', 'g6pd', 'history']),
    scd_tests: pick('scd_tests', ['egfr', 'urine_alb']),
    scd_life: pick('scd_life', ['usual_fluid']),
  };
}

export default function SickleCellUlcerPage() {
  const { patient } = useSelectedPatient();
  const { user } = useAuthStore();
  const [params, setParams] = useSearchParams();

  const pid = patient?.id != null ? String(patient.id) : '';
  const patientName = patient ? ((patient as any).full_name || `${patient.first_name || ''} ${patient.last_name || ''}`.trim()) : '';
  const hosp = (patient as any)?.hospital_number || '';
  const ageYears = calculateAge((patient as any)?.date_of_birth || (patient as any)?.dob);
  const ctx = { ageYears, sex: (patient as any)?.gender || (patient as any)?.sex || null };

  // ── reviews ──
  const [encounters, setEncounters] = useState<ClinicalEncounter[]>([]);
  const [canSign, setCanSign] = useState(false);
  const [form, setForm] = useState<{ existing: ClinicalEncounter | null } | null>(null);
  const loadReviews = useCallback(async () => {
    if (!pid) return;
    try { const r = await clinicalEncounterService.list(pid); setEncounters(r.encounters || []); setCanSign(!!r.can_sign); } catch { /* offline: the list stays empty */ }
  }, [pid]);
  useEffect(() => { void loadReviews(); }, [loadReviews]);
  const reviews = useMemo(() => encounters.filter(isScd).sort((a, b) => String(a.created_at).localeCompare(String(b.created_at))), [encounters]);
  const myDraft = reviews.slice().reverse().find(e => ['draft', 'pending_review'].includes(e.status) && (String(e.created_by) === String(user?.id) || canSign));
  const latest = reviews[reviews.length - 1];

  // Opened from the patient's Quick Actions with ?review=1.
  useEffect(() => {
    if (pid && params.get('review') === '1' && !form) {
      setForm({ existing: null });
      params.delete('review'); setParams(params, { replace: true });
    }
  }, [pid]); // eslint-disable-line react-hooks/exhaustive-deps

  // ── meal and fluid plan (prefilled from the latest review) ──
  const [inputs, setInputs] = useState<Answers>({});
  useEffect(() => { setInputs(planInputsFrom(latest?.data?.answers)); }, [latest?.id]);
  const setIn = (s: string, k: string, v: any) => setInputs(a => ({ ...a, [s]: { ...(a[s] || {}), [k]: v } }));
  const numIn = (s: string, k: string) => (inputs[s]?.[k] ?? '') as any;
  const nut = useMemo(() => scdNutrition(inputs, ageYears, ctx.sex), [inputs, ageYears, ctx.sex]);
  const planAge = useMemo(() => {
    const p = plannerAgeOf(ageBandOf({ ageYears }), ageYears != null ? ageYears * 12 : null);
    return p.group === 'adult' || p.group === 'older' || !nut.kcal ? {} : { ageGroup: p.group, portionFactor: p.portionFactor(nut.kcal.plan), ...(p.texture ? { texture: p.texture } : {}) };
  }, [ageYears, nut.kcal?.plan]); // eslint-disable-line react-hooks/exhaustive-deps
  const fl = useMemo(() => scdFluid(inputs, ageYears), [inputs, ageYears]);
  const [planSeed, setPlanSeed] = useState(0);
  const { plan: mealPlan, error: mealError } = useQuickPlan(nut.kcal?.plan ?? 0, nut.protein?.plan ?? 0, { seed: `scd-${pid}-${planSeed}`, ...planAge }, nut.canPlanMeals);
  const shopping = useMemo(() => shoppingList(mealPlan), [mealPlan]);
  const cups = fl.target ? cupSchedule(fl.target.cups250) : [];

  // ── old-format assessments and saved plans ──
  const [history, setHistory] = useState<SickleCellUlcerAssessment[]>([]);
  const loadHistory = useCallback(async () => { if (pid) setHistory(await sickleCellUlcerService.getAssessments(pid)); }, [pid]);
  useEffect(() => { void loadHistory(); }, [loadHistory]);
  const [saving, setSaving] = useState(false);
  const [openDraft, setOpenDraft] = useState<number | null>(null);
  const savePlan = async () => {
    if (!pid) return;
    setSaving(true);
    try {
      await sickleCellUlcerService.saveAssessment({
        patient_id: pid, patient_name: patientName, hospital_number: hosp,
        scores: {}, total_score: 0, max_score: 0, readiness: 'Meal and fluid plan', severity: null,
        recommendations: [...nut.warnings, ...(fl.target ? [fl.target.arithmetic] : fl.withheld ? [fl.withheld] : [])],
        clinical: { protocol: SCD_PROTOCOL_VERSION, inputs, age_years: ageYears },
        nutrition_needs: { kcal: nut.kcal, protein: nut.protein, withheld: nut.withheld },
        protocols: { fluid: fl, cups }, meal_plan: mealPlan, notes: 'Meal and fluid plan (protocol sections 9–10)',
      } as any);
      toast.success('Meal and fluid plan saved');
      loadHistory();
    } catch (e: any) { toast.error(e.message || 'Save failed'); } finally { setSaving(false); }
  };

  const printHandout = () => {
    const mx = latest?.data?.answers?.manage || {};
    const secs = handoutSections({
      patientName, nutrition: nut, fluid: fl.target, fluidWithheld: fl.withheld,
      dressing: [...(mx.primary || []), ...(mx.secondary || [])].join(' + ') || null, dressingFrequency: mx.frequency || null, compression: mx.compression || null,
    });
    const esc = (s: string) => s.replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]!));
    const w = window.open('', '_blank');
    if (!w) { toast.error('Allow pop-ups to print the handout'); return; }
    w.document.write(`<!DOCTYPE html><html><head><title>Leg ulcer care — ${esc(patientName)}</title><style>body{font-family:Arial,sans-serif;font-size:14px;margin:24px;max-width:720px}h1{font-size:20px}h2{font-size:15px;margin:14px 0 4px}li{margin:3px 0}</style></head><body>
      <h1>Looking after your leg ulcer</h1><p>${esc(patientName)}</p>
      ${secs.map(s => `<h2>${esc(s.title)}</h2><ul>${s.lines.map(l => `<li>${esc(l)}</li>`).join('')}</ul>`).join('')}
      ${fl.target ? `<h2>Water tick chart</h2><table border="1" cellpadding="4" style="border-collapse:collapse"><tr><th>Time</th>${['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(d => `<th>${d}</th>`).join('')}</tr>${cups.map(c => `<tr><td>${c.time} — ${c.cups} cup${c.cups > 1 ? 's' : ''}</td>${'<td>&nbsp;&nbsp;&nbsp;</td>'.repeat(7)}</tr>`).join('')}</table>` : ''}
      <script>window.onload=()=>window.print()</script></body></html>`);
    w.document.close();
  };

  if (!patient) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-10 text-center">
        <Bandage className="h-10 w-10 mx-auto mb-3 text-red-400" />
        <h1 className="text-xl font-bold text-clinical-dark mb-2">Sickle Cell Ulcer Care</h1>
        <p className="text-gray-500 mb-4">Select a patient first, then open this module from their action menu or Quick Actions.</p>
        <Link to="/patients" className="px-4 py-2 bg-primary-600 text-white rounded-lg text-sm">Go to Patients</Link>
      </div>
    );
  }

  const input = 'w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:ring-primary-500 focus:border-primary-500';
  const limits: string[] = inputs.scd_patient?.fluid_limits || [];
  const trend = reviews.map(e => {
    const a = e.data?.answers || {};
    return { e, a, area: scdArea(a), p: scdProgress(a) };
  });
  const firstArea = trend.find(t => t.area != null)?.area ?? null;

  return (
    <div className="max-w-4xl mx-auto px-4 py-6 space-y-5">
      <div className="flex items-center gap-2">
        <Bandage className="h-6 w-6 text-red-600" />
        <h1 className="text-xl sm:text-2xl font-bold text-clinical-dark">Sickle Cell Ulcer Care</h1>
      </div>

      <div className="bg-white border border-gray-200 rounded-lg px-4 py-3 flex flex-wrap items-center gap-2 text-sm">
        <User className="h-4 w-4 text-gray-400" />
        <span className="font-medium text-gray-800">{patientName}</span>
        {hosp && <span className="text-gray-500">· {hosp}</span>}
        {ageYears != null && <span className="text-gray-500">· {ageYears} y</span>}
        {ageYears != null && ageYears < 18 && <span className="text-xs px-2 py-0.5 rounded-full bg-amber-100 text-amber-900">Under 18: no calculated medicine doses; food and fluid targets need paediatric confirmation</span>}
      </div>

      {/* 1. Red flags */}
      <details className="bg-red-50 border border-red-200 rounded-lg p-4" open={!reviews.length}>
        <summary className="font-semibold text-red-800 flex items-center gap-2 cursor-pointer"><AlertTriangle className="h-4 w-4" /> Red flags — check first, at every visit</summary>
        <table className="mt-2 text-xs w-full">
          <tbody>{RED_FLAG_TABLE.map(([f, a]) => <tr key={f} className="border-t border-red-100"><td className="py-1 pr-3 text-red-900">{f}</td><td className="py-1 font-medium text-red-800">{a}</td></tr>)}</tbody>
        </table>
        <p className="text-[11px] text-red-700 mt-2">If any is present, act on it today and stop routine planning until the clinician has responded.</p>
      </details>

      {/* 2. Reviews */}
      <div className="bg-white border border-gray-200 rounded-lg p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-semibold text-gray-800 flex items-center gap-2"><ClipboardList className="h-4 w-4 text-primary-600" /> Sickle cell ulcer review</h2>
          <div className="flex gap-2">
            {myDraft && <button onClick={() => setForm({ existing: myDraft })} className="px-3 py-2 text-sm rounded-lg border border-green-600 text-green-700">Continue {myDraft.status === 'draft' ? 'draft' : 'review awaiting approval'}</button>}
            <button onClick={() => setForm({ existing: null })} data-testid="start-scd-review" className="px-3 py-2 text-sm rounded-lg bg-primary-600 text-white font-semibold hover:bg-primary-700">New review</button>
          </div>
        </div>
        <p className="text-xs text-gray-500">Assessment form, evaluation pathway and treatment plan of the protocol, in one signed review: red flags first, length × width measured with the WoundProgress Monitor, ABPI-gated compression, infection, hydroxyurea and transfusion questions, meal and fluid targets. Each plan line carries its evidence label.</p>
        {reviews.length > 0 && (
          <div className="overflow-x-auto">
            <table className="text-xs w-full" data-testid="scd-trend">
              <thead className="text-left text-gray-500"><tr>
                <th className="pr-2 py-1">Date</th><th className="pr-2">Area (L×W)</th><th className="pr-2">% from first</th><th className="pr-2">Pain rest / dressing</th>
                <th className="pr-2">Exudate</th><th className="pr-2">Infection</th><th className="pr-2">Compression</th><th className="pr-2">Weight</th><th className="pr-2">Status</th><th></th>
              </tr></thead>
              <tbody>
                {trend.map(({ e, a, area, p }) => {
                  const ch = pctReduction(firstArea, area);
                  return (
                    <tr key={e.id} className="border-t border-gray-100">
                      <td className="pr-2 py-1 whitespace-nowrap">{new Date(e.created_at).toLocaleDateString()}</td>
                      <td className="pr-2">{area != null ? `${area} cm²` : 'not provided'}</td>
                      <td className="pr-2">{ch == null ? '—' : `${Math.abs(ch)}% ${ch >= 0 ? 'smaller' : 'larger'}`}</td>
                      <td className="pr-2">{a.perfusion?.pain_rest ?? '—'} / {a.perfusion?.pain_dressing ?? '—'}</td>
                      <td className="pr-2">{a.bed?.exudate_amt || '—'}</td>
                      <td className="pr-2">{infectionLevel(a) || '—'}</td>
                      <td className="pr-2">{a.manage?.compression || '—'}</td>
                      <td className="pr-2">{a.nutrition?.weight ? `${a.nutrition.weight} kg` : '—'}</td>
                      <td className="pr-2"><span className={`px-1.5 py-0.5 rounded-full ${STATUS_STYLE[p.status]}`} title={`${STATUS_RESPONSE[p.status]} — ${p.reasons.join('; ')}`}>{p.status.toUpperCase()}</span></td>
                      <td className="text-gray-500 whitespace-nowrap">{e.status.replace('_', ' ')}{['draft', 'pending_review'].includes(e.status) && (String(e.created_by) === String(user?.id) || canSign) && <button onClick={() => setForm({ existing: e })} className="ml-1 text-primary-600 underline">open</button>}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            {latest && (() => { const p = scdProgress(latest.data?.answers || {}); return <p className="text-xs mt-2"><span className={`px-1.5 py-0.5 rounded-full ${STATUS_STYLE[p.status]}`}>{p.status.toUpperCase()}</span> {STATUS_RESPONSE[p.status]} — {p.reasons.join('; ')}.</p>; })()}
          </div>
        )}
      </div>

      {/* 3. Wound progress */}
      <WoundTrackingPanel patientId={patient?.id} hospitalNumber={hosp} defaultWoundType="Sickle cell ulcer" />

      {/* 4. Meal and fluid plan */}
      <div className="bg-white border border-gray-200 rounded-lg p-4 space-y-3">
        <h2 className="font-semibold text-gray-800 flex items-center gap-2"><Utensils className="h-4 w-4 text-green-600" /> Meal and fluid plan</h2>
        <p className="text-xs text-gray-500">{latest ? 'Filled from the latest review — change anything that has changed.' : 'Complete a review for the full picture; these are the values the targets need.'} Missing values are never estimated.</p>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <label className="text-xs text-gray-500">Weight (kg)<input type="number" value={numIn('nutrition', 'weight')} onChange={e => setIn('nutrition', 'weight', e.target.value === '' ? undefined : Number(e.target.value))} className={input} /></label>
          <label className="text-xs text-gray-500">Height (cm)<input type="number" value={numIn('nutrition', 'height')} onChange={e => setIn('nutrition', 'height', e.target.value === '' ? undefined : Number(e.target.value))} className={input} /></label>
          <label className="text-xs text-gray-500">eGFR<input type="number" value={numIn('scd_tests', 'egfr')} onChange={e => setIn('scd_tests', 'egfr', e.target.value === '' ? undefined : Number(e.target.value))} className={input} /></label>
          <label className="text-xs text-gray-500">Usual fluid (L/day)<input type="number" step="0.1" value={numIn('scd_life', 'usual_fluid')} onChange={e => setIn('scd_life', 'usual_fluid', e.target.value === '' ? undefined : Number(e.target.value))} className={input} /></label>
          <label className="text-xs text-gray-500">Kidney disease<select value={inputs.scd_patient?.kidney || ''} onChange={e => setIn('scd_patient', 'kidney', e.target.value || undefined)} className={input}><option value="">Not provided</option><option>No</option><option>Yes — CKD, eGFR below 60 or albuminuria</option><option>Unknown</option></select></label>
          <label className="text-xs text-gray-500">Urine albumin<select value={inputs.scd_tests?.urine_alb || ''} onChange={e => setIn('scd_tests', 'urine_alb', e.target.value || undefined)} className={input}><option value="">Not provided</option><option>Normal</option><option>Raised</option></select></label>
          <label className="text-xs text-gray-500">Pregnancy / breastfeeding<select value={inputs.scd_patient?.pregnancy || ''} onChange={e => setIn('scd_patient', 'pregnancy', e.target.value || undefined)} className={input}><option value="">Not provided</option><option>Not pregnant or breastfeeding</option><option>Pregnant</option><option>Breastfeeding</option><option>Not applicable (male)</option></select></label>
          <label className="text-xs text-gray-500">G6PD<select value={inputs.scd_patient?.g6pd || ''} onChange={e => setIn('scd_patient', 'g6pd', e.target.value || undefined)} className={input}><option value="">Not provided</option><option>Normal</option><option>Deficient</option><option>Unknown</option></select></label>
        </div>
        <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs">
          <span className="text-gray-500 w-full">Reasons fluid may need limiting (ask the clinician for a limit):</span>
          {FLUID_LIMITS.map(x => (
            <label key={x} className="flex items-center gap-1"><input type="checkbox" checked={limits.includes(x)} onChange={e => setIn('scd_patient', 'fluid_limits', e.target.checked ? [...limits.filter(y => y !== 'None'), x] : limits.filter(y => y !== x))} /> {x}</label>
          ))}
          <label className="flex items-center gap-1"><input type="checkbox" checked={(inputs.scd_patient?.history || []).includes('Iron overload')} onChange={e => setIn('scd_patient', 'history', e.target.checked ? [...(inputs.scd_patient?.history || []), 'Iron overload'] : (inputs.scd_patient?.history || []).filter((y: string) => y !== 'Iron overload'))} /> Iron overload</label>
        </div>

        <div className="grid sm:grid-cols-2 gap-3">
          <div className="rounded-lg bg-green-50 border border-green-200 p-3 text-sm">
            <p className="font-semibold text-green-900 mb-1">Food targets [General]</p>
            {nut.withheld ? <p className="text-amber-800">{nut.withheld}</p> : nut.kcal ? (
              <ul className="space-y-0.5 text-green-900">
                <li>Energy: {nut.kcal.arithmetic}</li>
                <li>{nut.protein ? `Protein: ${nut.protein.arithmetic}` : 'Protein: no raised target (kidneys) — balanced meals'}</li>
              </ul>
            ) : null}
            {nut.warnings.map(w => <p key={w} className="text-xs text-amber-800 mt-1" data-testid={w === nut.specialist ? 'scd-specialist' : undefined}>⚠ {w}</p>)}
            <p className="text-[11px] text-gray-500 mt-1">No validated energy or protein target exists for sickle cell ulcers; these are starting points. Food first — supplements only for proven or likely deficiency.</p>
          </div>
          <div className="rounded-lg bg-cyan-50 border border-cyan-200 p-3 text-sm">
            <p className="font-semibold text-cyan-900 mb-1 flex items-center gap-1"><Droplet className="h-4 w-4" /> Fluid target [General]</p>
            {fl.target ? (
              <>
                <p className="text-cyan-900">{fl.target.low}–{fl.target.high} L/day. {fl.target.arithmetic}.</p>
                <p className="text-cyan-900 mt-1">Start at <b>{fl.target.start} L</b>: {fl.target.cups250} cups of 250 mL, or {fl.target.bottles500} sachets / bottles of 500 mL.</p>
                {fl.target.vsUsual && <p className="text-xs text-cyan-800 mt-1">{fl.target.vsUsual}.</p>}
                {fl.target.specialist && <p className="text-xs text-amber-800 mt-1">⚠ {fl.target.specialist}</p>}
                <p className="text-xs text-cyan-900 mt-1">Cups: {cups.map(c => `${c.time} ×${c.cups}`).join(' · ')}</p>
                <p className="text-[11px] text-gray-600 mt-1">More in hot weather, physical work, fever, vomiting, diarrhoea or a heavily draining ulcer (ORS for vomiting or diarrhoea; ask for an amount if losses are large). Pale urine does not prove good hydration in sickle cell disease. Never force large volumes quickly.</p>
              </>
            ) : <p className="text-amber-800">{fl.withheld}</p>}
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-semibold text-sm text-gray-800">7-day meal plan</h3>
            {mealPlan && <button onClick={() => setPlanSeed(n => n + 1)} className="flex items-center gap-1 text-xs text-primary-600 hover:underline"><RefreshCw className="h-3.5 w-3.5" /> Other dishes</button>}
          </div>
          {!nut.canPlanMeals ? (
            <p className="text-sm text-gray-500">{nut.withheld || (nut.kcal ? 'No meal plan is built without a protein target: once kidney function is known to be normal it is built here; with kidney disease, a dietitian plans the meals.' : 'Enter the weight to build the meal plan.')}</p>
          ) : mealError ? <p className="text-sm text-red-700">{mealError === 'empty' ? 'The food database has no recipes yet.' : mealError}</p>
            : !mealPlan ? <Loader2 className="h-5 w-5 animate-spin text-green-600" /> : (
            <div className="space-y-3">
              <p className="text-xs text-gray-600">Built to about {nut.kcal!.plan} kcal and {nut.protein!.plan} g protein a day ({nut.specialist ? 'the planned figure — needs specialist confirmation' : 'the middle of each range'}) from WAFCT 2019 values — {mealPlan.weekly.daysWithinTolerance}/{mealPlan.days.length} days within target. Values are approximate.</p>
              {mealPlan.days.map(d => <DayCard key={d.day} d={d} igbo={false} />)}
              <div className="grid sm:grid-cols-3 gap-3 text-xs">
                <div><p className="font-semibold text-gray-700 mb-1">Shopping list (week)</p><ul className="space-y-0.5">{shopping.slice(0, 25).map(s => <li key={s.name}>{s.name} — {s.grams >= 1000 ? `${(s.grams / 1000).toFixed(1)} kg` : `${s.grams} g`}</li>)}</ul></div>
                <div><p className="font-semibold text-gray-700 mb-1">Cheaper swaps</p><ul className="list-disc pl-4 space-y-0.5">{CHEAPER_SWAPS.map(s => <li key={s}>{s}</li>)}</ul></div>
                <div><p className="font-semibold text-gray-700 mb-1">3 goals this week</p><ol className="list-decimal pl-4 space-y-0.5">{WEEKLY_GOALS.map(s => <li key={s}>{s}</li>)}</ol></div>
              </div>
            </div>
          )}
          <p className="text-[11px] text-gray-500 mt-2">Food safety: cook eggs, meat and fish thoroughly; no unpasteurised milk; wash produce; clean water. Limit salty foods, seasoning cubes, sugary drinks and alcohol. Poor appetite: small frequent meals, pap enriched with milk, groundnut paste or soya.</p>
        </div>

        <div className="flex flex-wrap justify-end gap-2">
          <button onClick={printHandout} className="flex items-center gap-1.5 px-3 py-2 rounded-lg border text-sm"><Printer className="h-4 w-4" /> Patient handout</button>
          <button onClick={savePlan} disabled={saving} className="flex items-center gap-1.5 px-4 py-2 bg-primary-600 text-white rounded-lg text-sm font-semibold hover:bg-primary-700 disabled:opacity-50">
            {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />} Save meal and fluid plan
          </button>
        </div>
      </div>

      {/* Claude draft, on the unit protocol verbatim */}
      <ScdClaudeDraft patientId={pid} ageYears={ageYears} sex={ctx.sex} hasReview={!!latest}
        answers={latest?.data?.answers || null}
        app={latest ? scdAppCalculations(latest.data?.answers || {}, ageYears) : null}
        trend={trend.slice(0, -1).map(({ e, a, area, p }) => ({
          date: String(e.created_at).slice(0, 10), area_cm2: area, pain_rest: a.perfusion?.pain_rest ?? null, pain_dressing: a.perfusion?.pain_dressing ?? null,
          exudate: a.bed?.exudate_amt ?? null, infection: infectionLevel(a), compression: a.manage?.compression ?? null, weight_kg: a.nutrition?.weight ?? null, status: p.status,
        }))}
        onSaved={loadHistory} />

      {/* 5. After healing */}
      <div className="bg-white border border-gray-200 rounded-lg p-4">
        <h2 className="font-semibold text-gray-800 mb-1 flex items-center gap-2"><HeartPulse className="h-4 w-4 text-purple-600" /> After healing — prevention starts the day it closes</h2>
        <p className="text-xs text-gray-500 mb-2">About half of patients relapse in several studies. Review at 2 weeks, 3 months, then every 6 months.</p>
        <ul className="text-sm text-gray-700 list-disc pl-5 space-y-0.5">{AFTER_HEALING.map(s => <li key={s}>{s}</li>)}<li>Treat venous reflux where suitable; haematology review continued</li></ul>
      </div>

      {/* Saved plans and old-format assessments */}
      {history.length > 0 && (
        <div className="bg-white border border-gray-200 rounded-lg p-4">
          <h2 className="font-semibold text-gray-800 mb-2 flex items-center gap-2"><History className="h-4 w-4 text-gray-500" /> Saved plans and earlier assessments</h2>
          <div className="space-y-2">
            {history.map(hh => (
              <div key={hh.id} className="flex items-center justify-between border-b border-gray-100 pb-2 last:border-0">
                <div className="text-sm">
                  {hh.readiness === 'Claude draft'
                    ? <button type="button" onClick={() => setOpenDraft(openDraft === hh.id ? null : (hh.id ?? null))} className="font-medium text-violet-800 flex items-center gap-1 hover:underline"><FileText className="h-3.5 w-3.5" /> Claude draft — {hh.clinical?.task || ''}{hh.clinical?.language && hh.clinical.language !== 'English' ? ` (${hh.clinical.language})` : ''} {openDraft === hh.id ? '▲' : '▼'}</button>
                    : hh.readiness === 'Meal and fluid plan'
                    ? <span className="font-medium text-gray-800 flex items-center gap-1"><FileText className="h-3.5 w-3.5" /> Meal and fluid plan</span>
                    : <span className="font-medium text-gray-800">Old-format score {hh.total_score}/{hh.max_score} <span className="text-gray-500">· {hh.readiness}</span></span>}
                  <p className="text-xs text-gray-400">{hh.created_at ? new Date(hh.created_at).toLocaleString() : ''}{hh.assessed_by_name ? ` · saved by ${hh.assessed_by_name}` : ''}</p>
                  {openDraft === hh.id && hh.notes && <div className="mt-2 text-sm text-gray-800 border-l-2 border-violet-300 pl-3"><p className="text-[11px] font-semibold text-violet-900 mb-1">Draft for clinician review</p><Blocks blocks={parseBlocks(hh.notes)} /></div>}
                </div>
                <button onClick={async () => { if (hh.id && confirm('Delete this record?')) { await sickleCellUlcerService.deleteAssessment(hh.id); loadHistory(); } }}
                  className="text-red-400 hover:text-red-600 p-1" aria-label="Delete"><Trash2 className="h-4 w-4" /></button>
              </div>
            ))}
          </div>
        </div>
      )}

      <p className="text-[11px] text-gray-400 text-center">{SCD_PROTOCOL_VERSION}. Draft for clinician review: the clinician examines the patient, makes every decision and signs every plan. Most treatments for these ulcers rest on weak evidence; healing is not promised.</p>

      {form && (
        <TemplatedReviewForm patientId={pid} patientLabel={`${patientName}${hosp ? ` · ${hosp}` : ''}`} ctx={ctx} userName={user?.name || 'Unknown'} canSign={canSign}
          encounters={encounters} existing={form.existing} initialKind="wound_review" initialProcedureId={SCD_ULCER_ID}
          onClose={() => setForm(null)} onSaved={loadReviews} />
      )}
    </div>
  );
}
