/**
 * The care plan a condition review builds as it is filled in — working
 * diagnosis, medicines (quick packs → prescription builder), the 7-day meal
 * plan, the hydration plan and DVT prophylaxis.
 *
 * Everything shown here is also a line of the integrated treatment plan below
 * it (and so in the note and the PDF); this panel is where the clinician acts
 * on it: ticks the medicines, prescribes them, and prints the meal plan.
 * Nothing is prescribed until the clinician saves it in the builder.
 */
import { useEffect, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import { Loader2 } from 'lucide-react';
import type { ConditionReviewDef } from '../../../clinical/conditions';
import { SIGNOFF } from '../../../clinical/conditions';
import { careNutrition, hydrationPlan, medLine, packStateFor, suggestedItems, vteFloorOf } from '../../../clinical/conditions/carePlan';
import { generateMealPlan, type MealPlan } from '../../../clinical/nutrition/planner';
import { plannerOptionsFrom } from '../../../clinical/nutrition/record';
import { capriniOf } from '../../../clinical/templates/common';
import type { TemplateData } from '../../../clinical/templates/types';
import { buildPatientPlanPdf, savePdf } from '../../../clinical/nutrition/pdf';
import { loadPdfLibrary } from '../../../utils/pdfUtils';
import { ageProfile } from '../../../clinical/templates/paediatric';
import { ReviewMedicines } from '../templates/ReviewMedicines';
import { loadCatalog } from '../../nutrition/QuickMealPlan';
import { DayCard } from '../../nutrition/MealPlanPanel';
import { conditionDiagnosis } from '../../../clinical/templates/engine';
import { HealingChart } from './HealingChart';

interface Props {
  def: ConditionReviewDef;
  data: TemplateData;
  patientId: string;
  patientMeta: { patientName: string; hospitalNumber?: string; ageSex?: string };
  ctx: { ageYears?: number | null; sex?: string | null };
  userName: string;
  readOnly: boolean;
  onChange: (patch: Partial<TemplateData>) => void;
}

const TONE = { ok: 'text-emerald-700', warn: 'text-amber-700', danger: 'text-red-700' } as const;


const Card: React.FC<{ title: string; children: React.ReactNode; testId?: string }> = ({ title, children, testId }) => (
  <div className="rounded-lg border border-emerald-200 bg-white" data-testid={testId}>
    <p className="px-3 py-1.5 text-xs font-semibold text-emerald-900 bg-emerald-50 border-b border-emerald-100 rounded-t-lg">{title}</p>
    <div className="p-3 text-sm text-gray-800 space-y-2">{children}</div>
  </div>
);

export { toPrescriptionItem } from '../templates/ReviewMedicines';

export function ConditionCarePlan({ def, data, patientId, patientMeta, ctx, userName, readOnly, onChange }: Props) {
  const a = data.answers;
  const age = data.ageYears ?? null;
  const child = age !== null && age < 16;
  const key = JSON.stringify(a);
  const diagnosis = useMemo(() => conditionDiagnosis({ kind: 'condition_review', procedureId: def.id }, a), [key]); // eslint-disable-line react-hooks/exhaustive-deps
  const nut = useMemo(() => careNutrition(def, a, age), [key, age]); // eslint-disable-line react-hooks/exhaustive-deps
  const hydration = useMemo(() => hydrationPlan(nut, def.nilByMouth(a)), [nut]); // eslint-disable-line react-hooks/exhaustive-deps
  const packState = useMemo(() => packStateFor(def, a, age), [key, age]); // eslint-disable-line react-hooks/exhaustive-deps
  const vteItems = useMemo(() => (child ? [] : suggestedItems('vte', packState)), [packState, child]);
  const vteFloor = useMemo(() => vteFloorOf(def, a), [key]); // eslint-disable-line react-hooks/exhaustive-deps
  const decision = useMemo(() => def.decision?.(a, ageProfile(age)) ?? null, [key, age]); // eslint-disable-line react-hooks/exhaustive-deps
  const [showWhy, setShowWhy] = useState(false);

  // ── 7-day meal plan from the same targets ──
  const [showMeals, setShowMeals] = useState(false);
  const [plan, setPlan] = useState<MealPlan | null>(null);
  const [planError, setPlanError] = useState<string | null>(null);
  const opts = useMemo(() => plannerOptionsFrom(nut, `${patientId}:${def.id}`), [nut, patientId, def.id]);
  useEffect(() => {
    if (!showMeals || !opts) { setPlan(null); return; }
    let live = true;
    setPlan(null); setPlanError(null);
    loadCatalog().then(cat => {
      if (!live) return;
      if (!cat.recipes.length) { setPlanError('The food database has no recipes yet (Clinical Nutrition → foods).'); return; }
      setPlan(generateMealPlan(cat as any, opts));
    }).catch(e => live && setPlanError(String(e?.message || e)));
    return () => { live = false; };
  }, [showMeals, JSON.stringify(opts)]); // eslint-disable-line react-hooks/exhaustive-deps

  const printMeals = async () => {
    if (!plan) return;
    try { await loadPdfLibrary(); } catch { toast.error('Could not download the PDF tool. Check the connection and try again.'); return; }
    const meta = { patientName: patientMeta.patientName, hospitalNumber: patientMeta.hospitalNumber, ageSex: patientMeta.ageSex, author: userName };
    savePdf(buildPatientPlanPdf(plan, meta, { fluidMl: hydration?.ml ?? null, restrictions: nut.targets.restrictions }), meta, 'meal_plan');
  };

  const handout = useMemo(() => def.handout?.(a, ageProfile(age)) ?? null, [key, age]); // eslint-disable-line react-hooks/exhaustive-deps
  const printHandout = () => {
    if (!handout) return;
    const esc = (s: string) => s.replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]!));
    const w = window.open('', '_blank');
    if (!w) { toast.error('Allow pop-ups to print the handout'); return; }
    w.document.write(`<!DOCTYPE html><html><head><title>${esc(handout.title)} — ${esc(patientMeta.patientName)}</title><style>body{font-family:Arial,sans-serif;font-size:14px;margin:24px;max-width:720px}h1{font-size:20px}h2{font-size:15px;margin:14px 0 4px}li{margin:3px 0}</style></head><body>
      <h1>${esc(handout.title)}</h1><p>${esc(patientMeta.patientName)}${patientMeta.hospitalNumber ? ` · ${esc(patientMeta.hospitalNumber)}` : ''}</p>
      ${handout.sections.map(s => `<h2>${esc(s.title)}</h2><ul>${s.lines.map(l => `<li>${esc(l)}</li>`).join('')}</ul>`).join('')}
      <script>window.onload=()=>window.print()</script></body></html>`);
    w.document.close();
  };

  const t = nut.targets;
  return (
    <div className="space-y-3" data-testid="condition-care-plan">
      {def.confirmed
        ? <p className="text-[11px] text-emerald-800 bg-emerald-50 border border-emerald-200 rounded px-2 py-1" data-testid="care-confirmed">{def.confirmed}</p>
        : <p className="text-[11px] text-amber-800 bg-amber-50 border border-amber-200 rounded px-2 py-1">{SIGNOFF}</p>}

      <Card title="Working diagnosis" testId="care-diagnosis">
        {diagnosis ? <p className="font-medium">{diagnosis}</p> : <p className="text-gray-500">Builds as you record the side, site and findings.</p>}
        {diagnosis && !readOnly && data.impression !== diagnosis && (
          <button type="button" onClick={() => onChange({ impression: diagnosis })} className="text-xs px-2 py-1 rounded border border-emerald-300 text-emerald-800">Use as the impression</button>
        )}
      </Card>

      {decision && (
        <Card title={decision.title} testId="care-decision">
          <p className={`font-semibold ${TONE[decision.tone]}`}>{decision.headline}{decision.provisional ? ' — provisional' : ''}</p>
          <p>Leading option: <span className="font-medium">{decision.option}</span></p>
          <table className="w-full text-xs">
            <tbody>
              {decision.components.map(c => (
                <tr key={c.label} className="border-t border-gray-100">
                  <td className="py-0.5 pr-2 font-medium whitespace-nowrap">{c.label}</td>
                  <td className="py-0.5 pr-2 text-right tabular-nums">{c.value}</td>
                  <td className="py-0.5 text-gray-600">{c.detail}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {decision.missing.length > 0 && (
            <p className="text-xs text-amber-800" data-testid="care-decision-missing">Not yet assessed (adds nothing to the score): {decision.missing.join('; ')}</p>
          )}
          <button type="button" onClick={() => setShowWhy(v => !v)} className="text-xs px-2 py-1 rounded border border-emerald-300 text-emerald-800">
            {showWhy ? 'Hide' : 'Show'} the pathway's recommendations ({decision.recommendations.length})
          </button>
          {showWhy && <ul className="list-disc pl-5 text-xs space-y-0.5">{decision.recommendations.map((r, i) => <li key={i}>{r}</li>)}</ul>}
          <p className="text-[11px] text-gray-500">{decision.note}</p>
        </Card>
      )}

      <Card title="Medicines — edit any line, add your own, then prescribe" testId="care-medicines">
        <ReviewMedicines template={{ kind: 'condition_review', procedureId: def.id, title: def.title }} data={data} patientId={patientId}
          patientMeta={patientMeta} ctx={ctx} userName={userName} readOnly={readOnly} onChange={onChange} />
      </Card>

      <Card title="Nutrition — 7-day meal plan" testId="care-nutrition">
        {t.kcal && t.proteinG ? (
          <>
            <p>Energy <b>{t.kcal.toLocaleString('en-GB')} kcal</b> · protein <b>{t.proteinG} g</b> a day{t.restrictions.length ? ` · ${t.restrictions.join('; ')}` : ''}</p>
            {nut.scope.signoff.length > 0 && <p className="text-xs text-amber-800">{nut.scope.signoff.join('; ')}</p>}
            <div className="flex flex-wrap gap-2">
              <button type="button" onClick={() => setShowMeals(s => !s)} className="text-xs px-2.5 py-1.5 rounded border border-emerald-300 text-emerald-800">{showMeals ? 'Hide' : 'Show'} the 7-day meal plan</button>
              {plan && <button type="button" onClick={printMeals} className="text-xs px-2.5 py-1.5 rounded border border-emerald-300 text-emerald-800">⬇ Print for the patient</button>}
            </div>
            {showMeals && (planError ? <p className="text-xs text-red-700">{planError}</p> : !opts ? <p className="text-xs text-gray-600">No food plan for this patient — see the nutrition targets.</p> : !plan ? <Loader2 className="w-5 h-5 animate-spin" /> : (
              <div className="space-y-2" data-testid="care-meal-plan">
                <p className="text-xs text-gray-600">{plan.weekly.daysWithinTolerance}/{plan.days.length} days within targets · WAFCT 2019 values · a draft for discussion with the patient and dietitian.</p>
                {plan.days.map(d => <DayCard key={d.day} d={d} igbo={false} />)}
              </div>
            ))}
          </>
        ) : (
          <p className="text-gray-600">{!nut.scope.inScope ? (nut.scope.notice || 'Specialist dietitian input required') : 'Record the weight (or mid-arm circumference and tibial length) in the nutrition section to calculate the targets and the meal plan.'}</p>
        )}
      </Card>

      <Card title="Hydration plan" testId="care-hydration">
        {hydration ? (
          <>
            <p><b>{hydration.ml.toLocaleString('en-GB')} mL</b> a day <span className="text-xs text-gray-500">(range {hydration.low}–{hydration.high} mL · {hydration.method})</span></p>
            <ul className="list-disc pl-5 text-xs space-y-0.5">{hydration.schedule.map(s => <li key={s}>{s}</li>)}</ul>
            {hydration.flags.length > 0 && <ul className="list-disc pl-5 text-xs text-amber-800">{hydration.flags.map(f => <li key={f}>{f}</li>)}</ul>}
          </>
        ) : <p className="text-gray-600">Needs a weight to calculate.</p>}
      </Card>

      {def.healingChart && (
        <Card title="Healing chart — the 4-week check" testId="care-healing">
          <HealingChart patientId={patientId} />
        </Card>
      )}

      {handout && (
        <Card title="Patient handout" testId="care-handout">
          <p className="text-xs text-gray-600">{handout.sections.map(s => s.title).join(' · ')}</p>
          <button type="button" onClick={printHandout} className="text-xs px-2 py-1 rounded border border-emerald-300 text-emerald-800">Print the handout</button>
        </Card>
      )}

      <Card title="DVT prophylaxis" testId="care-vte">
        {child ? <p>Child: early mobilisation and hydration; LMWH only on haematology advice.</p>
          : data.answers.vte?.caprini === undefined && !vteFloor ? <p className="text-gray-600">Tick the Caprini risk factors in the VTE section.</p>
            : (
              <>
                <p>Caprini <b>{capriniOf(a) ?? 0}</b> — {packState.vte} risk{packState.bleedingRisk ? ' · bleeding risk: mechanical only' : ''}</p>
                {vteFloor && <p className="text-xs text-amber-800" data-testid="care-vte-floor">At least {vteFloor.band} risk: {vteFloor.why}</p>}
                <ul className="list-disc pl-5 text-xs">{vteItems.map(i => <li key={i.key}>{medLine(i)}</li>)}</ul>
                <p className="text-xs text-gray-500">Add the anticoagulant through the DVT prophylaxis pack above to prescribe it.</p>
              </>
            )}
      </Card>

    </div>
  );
}

export default ConditionCarePlan;
