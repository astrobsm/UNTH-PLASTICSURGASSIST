/**
 * The review of a scanned result (blood count, electrolytes, liver, proteins,
 * clotting, glucose/HbA1c, calcium/magnesium/phosphate, blood gas,
 * inflammatory markers): every value against the midpoint of its range, the
 * deficit or excess calculated, the correction or measures built, and each
 * panel interpreted.
 */
import React, { useEffect, useMemo, useState } from 'react';
import { apiClient } from '../../services/apiClient';
import toast from 'react-hot-toast';
import { AlertTriangle, ClipboardCopy, Printer } from 'lucide-react';
import { Sheet } from '../motion';
import { LAB_REVIEW_DRAFT, PANEL_TITLE, labReviewText, reviewLabRows, type Correction, type LabRow, type PanelKey, type ReviewPatient, type ReviewedValue } from '../../clinical/labs/labReview';
import { ROUTE_LABEL } from '../../services/clinicianAssistant/engine/replacement';
import { ANALYTE_CONTEXT_CODES, PANEL_CONTEXT_CODES, type RepeatContext } from '../../clinical/labs/repeatRequests';
import { RepeatHostContext, RepeatRequestButton, type RepeatHost } from './RepeatRequest';

const STATUS_STYLE: Record<string, string> = {
  low: 'text-blue-700 font-semibold', high: 'text-red-700 font-semibold', normal: 'text-green-700', unknown: 'text-gray-400',
};
const URGENCY_STYLE: Record<Correction['urgency'], string> = {
  emergency: 'border-red-400 bg-red-50', urgent: 'border-amber-400 bg-amber-50', routine: 'border-gray-200 bg-white',
};

const rangeText = (low: number | null, high: number | null) =>
  low !== null && high !== null ? `${low}–${high}` : high !== null ? `< ${high}` : low !== null ? `> ${low}` : '';

/** A list of review lines; with `repeat`, a line that asks for a repeat test gets "Request repeat". */
const List: React.FC<{ items: string[]; className?: string; repeat?: RepeatContext }> = ({ items, className, repeat }) =>
  items.length ? <ul className={`list-disc pl-5 space-y-0.5 ${className || ''}`}>{items.map((x, i) => <li key={i}>{x}{repeat && <RepeatRequestButton line={x} ctx={repeat} />}</li>)}</ul> : null;

export const LabReviewSheet: React.FC<{
  rows: LabRow[];
  patient: ReviewPatient;
  title?: string;
  /** When given and no weight is known, the latest recorded weight is fetched. */
  patientId?: string;
  /** With patientId: review lines that ask for a repeat test offer "Request repeat" (printed form names the patient). */
  patientName?: string;
  hospitalNumber?: string;
  requestedBy?: string;
  onClose: () => void;
}> = ({ rows, patient, title, patientId, patientName, hospitalNumber, requestedBy, onClose }) => {
  const [weight, setWeight] = useState(patient.weightKg ? String(patient.weightKg) : '');
  useEffect(() => {
    if (patient.weightKg || !patientId) return;
    let live = true;
    apiClient.get<any>(`/vital-signs?patientId=${encodeURIComponent(patientId)}`).then(res => {
      const list: any[] = res?.vitals || res?.vital_signs || (Array.isArray(res) ? res : []);
      const latest = list.filter(v => Number(v?.weight) > 0)
        .sort((a, b) => new Date(b?.date || b?.created_at || 0).getTime() - new Date(a?.date || a?.created_at || 0).getTime())[0];
      if (live && latest) setWeight(w => w || String(Number(latest.weight)));
    }).catch(() => { /* typed in by hand */ });
    return () => { live = false; };
  }, [patient.weightKg, patientId]);
  const [age, setAge] = useState(patient.age !== null ? String(patient.age) : '');
  const [sex, setSex] = useState<'' | 'male' | 'female'>(patient.sex ?? '');
  const who: ReviewPatient = useMemo(() => ({
    weightKg: Number(weight) > 0 ? Number(weight) : null,
    age: age.trim() !== '' && Number(age) >= 0 ? Number(age) : null,
    sex: sex || null,
    knownCKD: patient.knownCKD,
  }), [weight, age, sex, patient.knownCKD]);
  const rv = useMemo(() => reviewLabRows(rows, who), [rows, who]);
  const groups = useMemo(() => {
    const out: [PanelKey, ReviewedValue[]][] = [];
    for (const v of rv.values.filter(x => x.key)) {
      const g = out.find(([p]) => p === v.panel);
      if (g) g[1].push(v); else out.push([v.panel, [v]]);
    }
    return out;
  }, [rv]);

  const copy = async () => {
    try { await navigator.clipboard.writeText(labReviewText(rv)); toast.success('Review copied — paste it into the notes'); }
    catch { toast.error('Could not copy on this device'); }
  };

  const repeatHost = useMemo<RepeatHost | null>(() => (patientId && patientName ? {
    patientId, requestedBy: requestedBy || 'Unknown',
    patient: { patientName, hospitalNumber, age: who.age ?? undefined, gender: who.sex ?? undefined },
  } : null), [patientId, patientName, hospitalNumber, requestedBy, who.age, who.sex]);
  const rp = (t: string, codes: string[]): RepeatContext => ({ title: t, contextCodes: codes });

  return (
    <RepeatHostContext.Provider value={repeatHost}>
    <Sheet open onClose={onClose} size="4xl" title={title || 'Result review and correction plan'}>
      <div className="p-4 space-y-4 text-sm" data-testid="lab-review">
        {LAB_REVIEW_DRAFT ? (
          <p className="text-xs bg-yellow-50 border border-yellow-300 text-yellow-900 rounded px-3 py-2">
            DRAFT decision support — targets are the midpoint of each normal range. Check every value against the report and the patient before acting; the prescriber decides the doses.
          </p>
        ) : (
          <p className="text-xs bg-emerald-50 border border-emerald-200 text-emerald-900 rounded px-3 py-2" data-testid="lab-review-confirmed">
            Decision support confirmed by the owner (30 Dec 2026) — targets are the midpoint of each normal range unless a safer target is shown. Check every value against the report and the patient before acting; the prescriber decides the doses.
          </p>
        )}

        <div className="flex flex-wrap items-end gap-3">
          <label className="text-xs text-gray-600">Weight (kg)
            <input aria-label="Weight (kg)" type="number" inputMode="decimal" value={weight} onChange={e => setWeight(e.target.value)}
              className={`block w-24 border rounded px-2 py-1 text-sm ${who.weightKg ? '' : 'border-amber-400 bg-amber-50'}`} placeholder="kg" />
          </label>
          <label className="text-xs text-gray-600">Age (years)
            <input aria-label="Age (years)" type="number" value={age} onChange={e => setAge(e.target.value)} className="block w-20 border rounded px-2 py-1 text-sm" />
          </label>
          <label className="text-xs text-gray-600">Sex
            <select aria-label="Sex" value={sex} onChange={e => setSex(e.target.value as any)} className="block border rounded px-2 py-1 text-sm">
              <option value="">—</option><option value="female">Female</option><option value="male">Male</option>
            </select>
          </label>
          <div className="ml-auto flex gap-2">
            <button type="button" onClick={copy} className="flex items-center gap-1 px-3 py-1.5 border rounded-lg text-sm"><ClipboardCopy className="w-4 h-4" /> Copy</button>
            <button type="button" onClick={() => window.print()} className="flex items-center gap-1 px-3 py-1.5 border rounded-lg text-sm"><Printer className="w-4 h-4" /> Print</button>
          </div>
        </div>

        {rv.alerts.length > 0 && (
          <div className="border border-red-400 bg-red-50 rounded-lg p-3" data-testid="lab-review-alerts">
            <p className="font-semibold text-red-800 flex items-center gap-1"><AlertTriangle className="w-4 h-4" /> Act now</p>
            <List items={rv.alerts} className="text-red-800" />
          </div>
        )}
        {rv.checks.length > 0 && (
          <div className="border border-amber-300 bg-amber-50 rounded-lg p-3">
            <p className="font-semibold text-amber-900">Check first</p>
            <List items={rv.checks} className="text-amber-900" />
          </div>
        )}

        <div className="overflow-x-auto">
          <table className="w-full text-xs" data-testid="lab-review-table">
            <thead><tr className="text-left text-gray-500 border-b">
              <th className="py-1 pr-2">Test</th><th className="pr-2">Result</th><th className="pr-2">Range</th><th className="pr-2">Target (mid)</th><th className="pr-2">From target</th><th>Status</th>
            </tr></thead>
            <tbody>
              {groups.map(([panel, list]) => (
                <React.Fragment key={panel}>
                  {groups.length > 1 && <tr className="bg-gray-50"><td colSpan={6} className="py-1 font-semibold text-gray-700">{PANEL_TITLE[panel]}</td></tr>}
                  {list.map((v, i) => (
                <tr key={i} className="border-b last:border-0">
                  <td className="py-1 pr-2">{v.label}</td>
                  <td className="pr-2">{v.printed}</td>
                  <td className="pr-2">{rangeText(v.low, v.high)}{v.low !== null || v.high !== null ? <span className="text-gray-400"> {v.unit}</span> : ''} {v.rangeSource === 'built-in' ? <span className="text-gray-400">(built-in)</span> : ''}</td>
                  <td className="pr-2">{v.target ?? <span className="text-gray-400" title={v.note}>— (one-sided)</span>}</td>
                  <td className="pr-2">{v.gap !== null ? (v.gap > 0 ? `+${v.gap}` : v.gap) : ''}</td>
                  <td className={STATUS_STYLE[v.status]} title={v.note}>{v.status === 'unknown' ? (v.note ? 'check' : '—') : v.status}</td>
                </tr>
                  ))}
                </React.Fragment>
              ))}
            </tbody>
          </table>
        </div>

        {rv.corrections.length > 0 && (
          <section className="space-y-3">
            <h3 className="font-semibold text-gray-900">Deficits and corrections · excesses and measures</h3>
            {rv.corrections.map((c, i) => (
              <div key={i} className={`border rounded-lg p-3 space-y-2 ${URGENCY_STYLE[c.urgency]}`} data-testid={`correction-${c.key}`}>
                <div className="flex flex-wrap justify-between gap-2">
                  <p className="font-semibold">{c.title}</p>
                  <span className={`text-[11px] px-2 py-0.5 rounded-full ${c.kind === 'deficit' ? 'bg-blue-100 text-blue-800' : 'bg-red-100 text-red-800'}`}>{c.kind === 'deficit' ? 'Deficit' : 'Excess'}{c.urgency !== 'routine' ? ` · ${c.urgency}` : ''}</span>
                </div>
                <p className="text-xs text-gray-700">Measured {c.measured}. Target {c.target}.</p>
                {c.calculation.length > 0 && <div className="bg-gray-50 border rounded p-2 font-mono text-[11px] space-y-0.5">{c.calculation.map((x, j) => <p key={j}>{x}</p>)}</div>}
                <div><p className="text-xs font-semibold text-gray-700">Plan</p><List items={c.plan} repeat={rp(c.title, ANALYTE_CONTEXT_CODES[c.key] ?? [])} /></div>
                {c.limits.length > 0 && <div><p className="text-xs font-semibold text-red-700">Do not exceed</p><List items={c.limits} className="text-red-800" /></div>}
                {c.monitoring.length > 0 && <div><p className="text-xs font-semibold text-gray-700">Monitor</p><List items={c.monitoring} repeat={rp(c.title, ANALYTE_CONTEXT_CODES[c.key] ?? [])} /></div>}
                {c.engine && (
                  <details className="text-xs">
                    <summary className="cursor-pointer text-indigo-700">Preparations, rates and access (drug engine)</summary>
                    <div className="mt-2 space-y-2">
                      {c.engine.steps.map((s, j) => (
                        <div key={j} className="border-l-2 border-indigo-200 pl-2">
                          <p className="font-medium">{ROUTE_LABEL[s.route]} — {s.preparation}</p>
                          <p className="text-gray-600">{s.indication}</p>
                          <p>Dose: {s.dose}</p><p>Give: {s.administration}</p>
                          {s.access && <p>Access: {s.access}</p>}
                        </div>
                      ))}
                    </div>
                  </details>
                )}
              </div>
            ))}
          </section>
        )}

        {rv.fbc && (
          <section className="border rounded-lg p-3 space-y-2" data-testid="fbc-interpretation">
            <h3 className="font-semibold text-gray-900">Full blood count — interpretation</h3>
            <List items={rv.fbc.pattern} />
            <p className="text-xs font-semibold text-gray-700 pt-1">Planned actions</p>
            <List items={rv.fbc.actions} repeat={rp('Full blood count review', PANEL_CONTEXT_CODES.fbc)} />
          </section>
        )}
        {rv.renal && (
          <section className="border rounded-lg p-3 space-y-2">
            <h3 className="font-semibold text-gray-900">Electrolytes, urea and creatinine — interpretation</h3>
            <List items={[...rv.renal.pattern, ...rv.renal.actions]} repeat={rp('Electrolytes, urea and creatinine review', PANEL_CONTEXT_CODES.eucr)} />
          </section>
        )}
        {rv.panels.map(p => (
          <section key={p.key} className="border rounded-lg p-3 space-y-2" data-testid={`panel-${p.key}`}>
            <h3 className="font-semibold text-gray-900">{p.title}</h3>
            <List items={p.pattern} />
            {p.actions.length > 0 && <><p className="text-xs font-semibold text-gray-700 pt-1">Planned actions</p><List items={p.actions} repeat={rp(p.title, PANEL_CONTEXT_CODES[p.key] ?? [])} /></>}
          </section>
        ))}
        {rv.findings.length > 0 && (
          <details className="text-xs">
            <summary className="cursor-pointer text-gray-600">Result-by-result findings ({rv.findings.length})</summary>
            <ul className="mt-2 space-y-1">{rv.findings.map(x => <li key={x.id}><span className="font-medium">{x.title}</span> — {x.interpretation}</li>)}</ul>
          </details>
        )}
      </div>
    </Sheet>
    </RepeatHostContext.Provider>
  );
};

export default LabReviewSheet;
