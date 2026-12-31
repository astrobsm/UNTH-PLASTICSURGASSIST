/**
 * Anthropometry and nutrition labs. Weights from the vitals chart and analytes
 * from completed lab orders appear here read-only (labelled with their source);
 * only values entered in this module can be marked entered-in-error.
 */
import { useMemo, useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import toast from 'react-hot-toast';
import { MEASUREMENT_KINDS, WEIGHT_METHODS } from '../../../api/_lib/data/nutritionKinds.js';
import { nutritionService } from '../../services/nutritionService';
import type { StoredMeasurement } from '../../clinical/nutrition/fromRecord';
import { clean } from './fields';
import { labSpecFor, type LabEntry } from '../../clinical/labUnits';
import { LabValueInput } from '../clinical/LabValueInput';
import { LabFillPanel, type LabFill, type LabFillField } from '../clinical/templates/LabFillPanel';
import { KneeMuacEstimate, type KneeMuacResult } from '../vitals/KneeMuacEstimate';
import { HEIGHT_ESTIMATE_LABEL, HEIGHT_ESTIMATE_METHOD, WEIGHT_ESTIMATE_LABEL, WEIGHT_ESTIMATE_METHOD } from '../../clinical/nutrition/anthropometry';

const KINDS = MEASUREMENT_KINDS as Record<string, { unit: string; min: number; max: number; label: string; group: string }>;
const SOURCE: Record<string, string> = { nutrition: 'Nutrition', vital_signs: 'Vitals chart', lab_orders: 'Lab order' };
/** Lab kinds the report's unit can be picked for (clinical/labUnits), held in the kind's own unit. */
const specOf = (kind: string) => (KINDS[kind]?.group === 'lab' ? labSpecFor({ id: kind, unit: KINDS[kind].unit }) : null);
const FILL_FIELDS: LabFillField[] = Object.entries(KINDS).filter(([id]) => specOf(id))
  .map(([id, v]) => ({ section: 'nutrition', question: { id, label: v.label, type: 'number', unit: v.unit } }));
const reported = (e?: LabEntry) => (e ? `reported as ${e.entered} ${e.unit}` : undefined);
/** How a value was obtained, for the table ("est." for knee-height estimates). */
const methodLabel = (m: string) => (m === WEIGHT_ESTIMATE_METHOD ? WEIGHT_ESTIMATE_LABEL : m === HEIGHT_ESTIMATE_METHOD ? HEIGHT_ESTIMATE_LABEL : m.replace('_', ' '));

export function MeasurementsPanel({ patientId, measurements, onChanged, patientLabel, ctx }: {
  patientId: string; measurements: StoredMeasurement[]; onChanged: () => void;
  /** Age and sex, for the knee height + MUAC estimate. */
  ctx?: { ageYears?: number | null; sex?: string | null };
  /** "Name · hospital number", for the scanned report's identity check. */
  patientLabel?: string;
}) {
  const [kind, setKind] = useState('weight');
  const [value, setValue] = useState('');
  const [labValue, setLabValue] = useState<number | null>(null);
  const [labEntry, setLabEntry] = useState<LabEntry | undefined>();
  const spec = specOf(kind);
  const [method, setMethod] = useState('measured');
  const [when, setWhen] = useState(() => new Date().toISOString().slice(0, 16));
  const [busy, setBusy] = useState(false);
  const [filter, setFilter] = useState<'all' | 'body' | 'lab'>('all');
  const k = KINDS[kind];

  const add = async () => {
    const v = spec ? labValue ?? NaN : Number(value);
    if ((!spec && !value) || !Number.isFinite(v)) return toast.error('Enter a value');
    if (v < k.min || v > k.max) return toast.error(`${k.label} must be ${k.min}–${k.max} ${k.unit}${labEntry ? ` (${labEntry.entered} ${labEntry.unit} converts to ${v} ${k.unit})` : ''}`);
    setBusy(true);
    try {
      await nutritionService.addMeasurement({ patient_id: patientId, kind, value: v, method: kind === 'weight' ? method : reported(labEntry), measured_at: new Date(when).toISOString() });
      toast.success(`${k.label} recorded`); setValue(''); setLabValue(null); setLabEntry(undefined); onChanged();
    } catch (e) { toast.error(clean(e)); } finally { setBusy(false); }
  };

  // Fill from lab results / a scanned report: each ticked value is recorded in the kind's
  // unit, with the report's own value kept as "reported as …". Values already recorded
  // (same kind, same value, same day) are skipped.
  const applyFills = async (fills: LabFill[]) => {
    const day = (d?: string | null) => (d ? new Date(d).toISOString().slice(0, 10) : '');
    const fresh = fills.filter(f => !measurements.some(m => m.kind === f.questionId && Math.abs(Number(m.value) - f.fieldValue) <= Math.abs(f.fieldValue) * 0.005
      && day(m.measured_at) === day(f.date || new Date().toISOString())));
    if (!fresh.length) { toast('Those results are already recorded', { icon: '🧪' }); return; }
    setBusy(true);
    let done = 0;
    const failed: string[] = [];
    for (const f of fresh) {
      const kk = KINDS[f.questionId];
      const at = f.date && Date.parse(f.date) <= Date.now() ? new Date(f.date).toISOString() : new Date().toISOString();
      try {
        await nutritionService.addMeasurement({
          patient_id: patientId, kind: f.questionId, value: f.fieldValue, measured_at: at,
          method: f.unit !== kk.unit ? reported({ entered: f.entered, unit: f.unit }) : undefined, note: f.source,
        });
        done++;
      } catch (e) { failed.push(`${kk.label}: ${clean(e)}`); }
    }
    setBusy(false);
    if (done) { toast.success(`${done} result${done === 1 ? '' : 's'} recorded`); onChanged(); }
    if (failed.length) toast.error(failed.join('; '));
  };
  // "Can't weigh?": records the knee height and MUAC, then the estimated weight
  // (method knee_height_muac) and height (method knee_height), each labelled "est.".
  const latest = (kind: string) => [...measurements].reverse().find(m => m.kind === kind)?.value ?? null;
  const applyEstimate = async (e: KneeMuacResult) => {
    const at = new Date(when).toISOString();
    const rows = [
      { kind: 'knee_height', value: e.kneeHeightCm, method: 'measured' },
      ...(e.muacCm ? [{ kind: 'muac', value: e.muacCm, method: 'measured' }] : []),
      ...(e.weightKg !== null ? [{ kind: 'weight', value: e.weightKg, method: WEIGHT_ESTIMATE_METHOD, note: e.note }] : []),
      ...(e.heightCm !== null ? [{ kind: 'height', value: e.heightCm, method: HEIGHT_ESTIMATE_METHOD, note: e.note }] : []),
    ];
    setBusy(true);
    try {
      for (const r of rows) await nutritionService.addMeasurement({ patient_id: patientId, measured_at: at, ...r });
      toast.success(`Recorded: ${[e.weightKg !== null ? `weight ${e.weightKg} kg (est.)` : '', e.heightCm !== null ? `height ${e.heightCm} cm (est.)` : ''].filter(Boolean).join(', ')}`);
      onChanged();
    } catch (err) { toast.error(clean(err)); } finally { setBusy(false); }
  };
  const inError = async (m: StoredMeasurement) => {
    const reason = window.prompt('Reason this value was entered in error');
    if (!reason) return;
    try { await nutritionService.measurementInError(Number(m.id), reason); toast.success('Marked entered in error'); onChanged(); } catch (e) { toast.error(clean(e)); }
  };
  const rows = useMemo(() => [...measurements].reverse().filter(m => filter === 'all' || KINDS[m.kind]?.group === filter), [measurements, filter]);

  return (
    <div className="space-y-3">
      <LabFillPanel patientId={patientId} patientLabel={patientLabel || ''} fields={FILL_FIELDS} answers={{}}
        onFill={fills => { void applyFills(fills); }} where="the nutrition record" noun="result" />
      <div className="bg-gray-50 border rounded-lg p-3 grid grid-cols-2 md:grid-cols-6 gap-2 items-end">
        <label className="text-sm col-span-2"><span className="text-gray-600">Measurement</span>
          <select value={kind} onChange={e => { setKind(e.target.value); setValue(''); setLabValue(null); setLabEntry(undefined); }} className="mt-0.5 w-full border rounded px-2 py-1 bg-white">
            <optgroup label="Body">{Object.entries(KINDS).filter(([, v]) => v.group === 'body').map(([id, v]) => <option key={id} value={id}>{v.label} ({v.unit})</option>)}</optgroup>
            <optgroup label="Laboratory">{Object.entries(KINDS).filter(([, v]) => v.group === 'lab').map(([id, v]) => <option key={id} value={id}>{v.label} ({v.unit})</option>)}</optgroup>
          </select></label>
        {spec ? (
          <div className="text-sm"><span className="text-gray-600">Value</span>
            <LabValueInput spec={spec} label={k.label} value={labValue} entry={labEntry} usedFor="will be recorded"
              onChange={(v, e) => { setLabValue(v); setLabEntry(e); }} className="mt-0.5 w-full border rounded px-2 py-1" /></div>
        ) : (
          <label className="text-sm"><span className="text-gray-600">Value ({k.unit})</span>
            <input type="number" step="any" value={value} onChange={e => setValue(e.target.value)} className="mt-0.5 w-full border rounded px-2 py-1" /></label>
        )}
        {kind === 'weight' ? (
          <label className="text-sm"><span className="text-gray-600">How weighed</span>
            <select value={method} onChange={e => setMethod(e.target.value)} className="mt-0.5 w-full border rounded px-2 py-1 bg-white">
              {WEIGHT_METHODS.map((w: string) => <option key={w} value={w}>{w.replace('_', ' ')}</option>)}</select></label>
        ) : <div />}
        <label className="text-sm"><span className="text-gray-600">When</span>
          <input type="datetime-local" value={when} onChange={e => setWhen(e.target.value)} className="mt-0.5 w-full border rounded px-2 py-1" /></label>
        <button disabled={busy} onClick={add} className="h-9 px-3 rounded bg-emerald-600 text-white text-sm flex items-center justify-center gap-1 disabled:opacity-50"><Plus className="w-4 h-4" />Record</button>
      </div>
      {(kind === 'weight' || kind === 'height') && (
        <KneeMuacEstimate ageYears={ctx?.ageYears} sex={ctx?.sex} testId="nutrition-estimate"
          initialKneeHeightCm={latest('knee_height')} initialMuacCm={latest('muac')} onUse={e => { void applyEstimate(e); }} />
      )}
      {kind === 'grip' && <p className="text-xs text-gray-500">Record the best of three attempts with the dominant hand.</p>}
      {kind === 'uun' && <p className="text-xs text-gray-500">24-hour collection. Nitrogen balance is calculated for days with recorded protein intake.</p>}
      <div className="flex gap-2 text-xs">{(['all', 'body', 'lab'] as const).map(f => <button key={f} onClick={() => setFilter(f)} className={`px-2 py-0.5 rounded ${filter === f ? 'bg-emerald-600 text-white' : 'bg-gray-100'}`}>{f === 'all' ? 'All' : f === 'body' ? 'Body' : 'Laboratory'}</button>)}</div>
      <div className="bg-white border rounded-lg overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead className="bg-gray-50 text-left text-gray-600"><tr><th className="px-3 py-2">When</th><th className="px-3 py-2">Measurement</th><th className="px-3 py-2">Value</th><th className="px-3 py-2">Method / source</th><th /></tr></thead>
          <tbody className="divide-y">
            {rows.map(m => (
              <tr key={String(m.id)}>
                <td className="px-3 py-1.5 whitespace-nowrap">{new Date(m.measured_at).toLocaleString(undefined, { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' })}</td>
                <td className="px-3 py-1.5">{KINDS[m.kind]?.label || m.kind}</td>
                <td className="px-3 py-1.5">{m.value} {m.unit}</td>
                <td className="px-3 py-1.5 text-xs text-gray-600">{m.method ? `${methodLabel(String(m.method))} · ` : ''}{SOURCE[m.source || 'nutrition']}</td>
                <td className="px-3 py-1.5">{(m.source ?? 'nutrition') === 'nutrition' && <button onClick={() => inError(m)} title="Entered in error"><Trash2 className="w-4 h-4 text-red-500" /></button>}</td>
              </tr>
            ))}
            {!rows.length && <tr><td colSpan={5} className="px-3 py-6 text-center text-gray-500">No measurements yet.</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}
