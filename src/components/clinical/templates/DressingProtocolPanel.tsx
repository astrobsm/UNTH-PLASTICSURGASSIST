/**
 * Wound reviews: the dressing protocol for the wound's phase. The phase is read
 * from the answers (the reviewer can choose another), the unit's layered steps
 * and the materials list follow it, and every line is editable. Export is
 * allowed only after the reviewer approves; any later edit clears the approval.
 */
import { useEffect, useMemo } from 'react';
import toast from 'react-hot-toast';
import { buildDressingPlan, detectPhase, INDOLENT_DRAFT, PHASES, protocolContext, protocolMaterials, protocolSteps, type DressingMaterial, type DressingPlan, type WoundPhase } from '../../../clinical/wound/phaseProtocol';
import type { TemplateData } from '../../../clinical/templates/types';
import type { PdfMeta } from '../../../clinical/templates/pdf';
import { loadPdfLibrary } from '../../../utils/pdfUtils';

interface Props {
  data: TemplateData;
  reviewTitle: string;
  meta: Omit<PdfMeta, 'author'>;
  userName: string;
  readOnly: boolean;
  onChange: (patch: Partial<TemplateData>) => void;
}

const ORDER: WoundPhase[] = ['extension', 'transition', 'repair', 'indolent'];
const key = (a: unknown) => JSON.stringify(a);

export function DressingProtocolPanel({ data, reviewTitle, meta, userName, readOnly, onChange }: Props) {
  const a = data.answers;
  const call = useMemo(() => detectPhase(a), [key({ bed: a.bed, measure: a.measure, wound_hx: a.wound_hx, infection: a.infection, dfu_ulcer: a.dfu_ulcer, pi_ulcer: a.pi_ulcer })]); // eslint-disable-line react-hooks/exhaustive-deps
  const plan = data.dressing;
  const ctxKey = key(protocolContext(a));

  // Follow the answers until the reviewer edits the wording or approves.
  useEffect(() => {
    if (readOnly) return;
    if (plan && (plan.edited || plan.approvedAt)) return;
    const phase = plan?.overridden ? plan.phase : call.phase;
    const next = phase ? buildDressingPlan(a, phase, plan?.days ?? 7) : null;
    if (!next) { if (plan) onChange({ dressing: undefined }); return; }
    const merged: DressingPlan = { ...next, overridden: plan?.overridden };
    if (key(merged) !== key(plan)) onChange({ dressing: merged });
  }, [call.phase, ctxKey, plan?.overridden, plan?.phase, plan?.days, plan?.edited, plan?.approvedAt, readOnly]); // eslint-disable-line react-hooks/exhaustive-deps

  const edit = (patch: Partial<DressingPlan>, structural = false) => {
    if (!plan) return;
    onChange({ dressing: { ...plan, ...patch, ...(structural ? {} : { edited: true }), approvedAt: undefined, approvedBy: undefined } });
  };
  const choosePhase = (p: WoundPhase) => {
    const c = protocolContext(a);
    const days = plan?.days ?? 7;
    onChange({ dressing: { phaseAuto: call.phase, phase: p, frequency: PHASES[p].frequency, days, steps: protocolSteps(p, c), materials: protocolMaterials(p, c, days), overridden: p !== call.phase } });
  };
  const rebuild = () => { if (plan) choosePhase(plan.phase); };
  const setDays = (days: number) => {
    if (!plan || !(days > 0)) return;
    // Quantities follow the days; the reviewer's own ticks and added items stay.
    const fresh = protocolMaterials(plan.phase, protocolContext(a), days);
    const materials = plan.materials.map(m => { const f = fresh.find(x => x.name === m.name); return f && !m.custom ? { ...m, qty: f.qty } : m; });
    onChange({ dressing: { ...plan, days, materials, approvedAt: undefined, approvedBy: undefined } });
  };
  const setMat = (i: number, patch: Partial<DressingMaterial>) => plan && edit({ materials: plan.materials.map((m, j) => (j === i ? { ...m, ...patch } : m)) });
  const approve = () => {
    if (!plan) return;
    if (!plan.steps.some(s => s.trim())) { toast.error('The protocol has no steps'); return; }
    onChange({ dressing: { ...plan, steps: plan.steps.filter(s => s.trim()), materials: plan.materials.filter(m => m.name.trim()), approvedAt: new Date().toISOString(), approvedBy: userName } });
    toast.success('Dressing protocol approved — it can now be exported');
  };
  const exportPdf = async () => {
    if (!plan?.approvedAt) return;
    try { await loadPdfLibrary(); } catch { toast.error('Could not download the PDF tool. Check the connection and try again.'); return; }
    const { buildDressingPdf, pdfFileName } = await import('../../../clinical/templates/summaryPdf');
    const m = { ...meta, author: userName } as PdfMeta;
    buildDressingPdf(plan, m, reviewTitle).save(pdfFileName(m, 'dressing_protocol'));
  };

  if (!plan) {
    return <p className="text-sm text-gray-600" data-testid="dressing-empty">{call.reasons[0] ? `To build the protocol: ${call.reasons[0]}.` : 'Score the wound bed to build the protocol.'}</p>;
  }
  const approved = !!plan.approvedAt;
  const drift = call.phase && call.phase !== plan.phase;
  return (
    <div className="space-y-3" data-testid="dressing-protocol">
      <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Wound phase">
        {ORDER.map(p => (
          <button key={p} type="button" disabled={readOnly} onClick={() => choosePhase(p)} aria-pressed={plan.phase === p} data-testid={`dressing-phase-${p}`}
            className={`text-xs px-2.5 py-1 rounded-full border ${plan.phase === p ? 'bg-emerald-700 text-white border-emerald-700' : 'border-gray-300 text-gray-700'}`}>
            {PHASES[p].name}{call.phase === p ? ' ✓' : ''}
          </button>
        ))}
      </div>
      <p className="text-xs text-gray-600">
        {call.phase ? <>The answers point to the <b>{PHASES[call.phase].name.toLowerCase()}</b>: {call.reasons.join('; ')}.</> : call.reasons[0]}
        {' '}Change dressings <b>{plan.frequency.toLowerCase()}</b>.
      </p>
      {drift && <p className="text-xs text-amber-800 bg-amber-50 border border-amber-200 rounded px-2 py-1" data-testid="dressing-drift">The answers now point to the {PHASES[call.phase!].name.toLowerCase()} — choose it above to rebuild the protocol.</p>}
      {plan.phase === 'indolent' && INDOLENT_DRAFT && <p className="text-[11px] text-amber-800 bg-amber-50 border border-amber-200 rounded px-2 py-1">Indolent-phase protocol drafted from the unit CME — awaiting consultant sign-off.</p>}

      <ol className="space-y-1.5">
        {plan.steps.map((s, i) => (
          <li key={i} className="flex items-start gap-2">
            <span className="text-xs font-semibold text-gray-500 w-5 text-right pt-1.5">{i + 1}.</span>
            <textarea rows={1} disabled={readOnly} value={s} aria-label={`Dressing step ${i + 1}`} onChange={e => edit({ steps: plan.steps.map((x, j) => (j === i ? e.target.value : x)) })}
              className="flex-1 text-sm rounded border border-gray-200 px-2 py-1 resize-y" />
            {!readOnly && <button type="button" onClick={() => edit({ steps: plan.steps.filter((_, j) => j !== i) })} className="text-xs text-red-600 pt-1.5" aria-label={`Remove step ${i + 1}`}>✕</button>}
          </li>
        ))}
      </ol>
      {!readOnly && <button type="button" onClick={() => edit({ steps: [...plan.steps, ''] })} className="text-xs px-2 py-1 rounded border border-gray-300">+ Add a step</button>}

      <div className="rounded-lg border border-gray-200 bg-white">
        <div className="px-3 py-1.5 bg-gray-50 border-b rounded-t-lg flex flex-wrap items-center gap-2 text-xs">
          <span className="font-semibold text-gray-800">Dressing materials to be provided for</span>
          <input type="number" min={1} max={60} disabled={readOnly} value={plan.days} aria-label="Days of dressings" onChange={e => setDays(Number(e.target.value))} className="w-14 rounded border border-gray-300 px-1.5 py-0.5" />
          <span>days</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-xs min-w-[520px]">
            <tbody>
              {plan.materials.map((m, i) => (
                <tr key={i} className={`border-t border-gray-100 ${m.include ? '' : 'opacity-50'}`}>
                  <td className="px-2 py-1 w-6"><input type="checkbox" disabled={readOnly} checked={m.include} aria-label={`Provide ${m.name}`} onChange={e => setMat(i, { include: e.target.checked })} /></td>
                  <td className="px-1 py-1"><input disabled={readOnly} value={m.name} aria-label="Material" onChange={e => setMat(i, { name: e.target.value })} className="w-full rounded border border-gray-200 px-1.5 py-0.5" /></td>
                  <td className="px-1 py-1 w-16"><input type="number" min={0} disabled={readOnly} value={m.qty} aria-label={`${m.name} quantity`} onChange={e => setMat(i, { qty: Math.max(0, Number(e.target.value) || 0) })} className="w-full rounded border border-gray-200 px-1.5 py-0.5" /></td>
                  <td className="px-1 py-1 w-20"><input disabled={readOnly} value={m.unit} aria-label={`${m.name} unit`} onChange={e => setMat(i, { unit: e.target.value })} className="w-full rounded border border-gray-200 px-1.5 py-0.5" /></td>
                  <td className="px-1 py-1 text-gray-500">{m.note}</td>
                  <td className="px-1 py-1 w-5">{!readOnly && m.custom && <button type="button" onClick={() => edit({ materials: plan.materials.filter((_, j) => j !== i) })} className="text-red-600" aria-label={`Remove ${m.name}`}>✕</button>}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {!readOnly && <button type="button" onClick={() => edit({ materials: [...plan.materials, { name: '', qty: 1, unit: 'pcs', include: true, custom: true }] })} className="m-2 text-xs px-2 py-1 rounded border border-gray-300" data-testid="dressing-add-material">+ Add a material</button>}
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {approved
          ? <span className="text-xs text-emerald-800 bg-emerald-50 border border-emerald-200 rounded px-2 py-1" data-testid="dressing-approved">✓ Approved by {plan.approvedBy}{plan.approvedAt ? ` · ${new Date(plan.approvedAt).toLocaleString()}` : ''}</span>
          : !readOnly && <button type="button" onClick={approve} className="text-xs px-3 py-1.5 rounded bg-emerald-700 text-white" data-testid="dressing-approve">Approve the protocol</button>}
        <button type="button" disabled={!approved} onClick={exportPdf} title={approved ? 'Download the dressing protocol and materials list' : 'Approve the protocol first'} data-testid="dressing-export"
          className="text-xs px-3 py-1.5 rounded border border-emerald-300 text-emerald-800 disabled:opacity-40">⬇ Export dressing protocol</button>
        {!readOnly && plan.edited && <button type="button" onClick={rebuild} className="text-xs px-2 py-1 rounded border border-gray-300 text-gray-600">Reset to the unit protocol</button>}
      </div>
    </div>
  );
}
