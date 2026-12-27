/**
 * "Fill from lab results" and "Scan a lab report" for the templated reviews.
 *
 * Either way the result is matched to the review's lab fields, its printed
 * unit recognised and converted to the field's unit, and shown to the
 * clinician first: what the report said, what will be used, and where it came
 * from. Nothing is filled until "Fill" is tapped, and a value whose unit could
 * not be recognised waits until the clinician picks the unit.
 */
import React, { useMemo, useRef, useState } from 'react';
import { apiClient } from '../../../services/apiClient';
import { labService } from '../../../services/labService';
import {
  asPrinted, buildFillCandidates, fieldUnit, isPlausible, optionFor, preTicked, rowsFromLabResults, rowsFromUploads, toFieldValue,
  type FillCandidate, type LabResultRow,
} from '../../../clinical/labUnits';
import { identityWarning, scanReports, type ScanResult } from '../../../services/clinicianAssistant/scanPipeline';
import { emptyPatient } from '../../../services/clinicianAssistant/engine/types';
import { markScanApplied } from '../../../services/scanQueue';
import { useQueuedScan } from '../../../hooks/useQueuedScan';

export interface LabFillField { section: string; question: { id: string; label: string; type?: string; unit?: string } }

export interface LabFill {
  section: string;
  questionId: string;
  entered: number;
  unit: string;
  source: string;
  /** When the result was taken (or scanned), ISO. */
  date?: string | null;
  /** The value in the field unit. */
  fieldValue: number;
}

interface Props {
  patientId: string;
  /** "Name · hospital number", for the scan identity check. */
  patientLabel: string;
  fields: LabFillField[];
  /** Current answers, to show what a fill would replace. */
  answers: Record<string, Record<string, any>>;
  onFill: (fills: LabFill[]) => void;
  /** What the fields belong to, for the messages: "this review" (default), "this case". */
  where?: string;
  /** Label for the apply button's object: "field" (default) or "result". */
  noun?: string;
}

const fmtDate = (d?: string | null) => {
  const t = d ? new Date(d) : null;
  return t && Number.isFinite(t.getTime()) ? t.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) : '';
};

export const LabFillPanel: React.FC<Props> = ({ patientId, patientLabel, fields, answers, onFill, where = 'this review', noun = 'field' }) => {
  const [busy, setBusy] = useState<'' | 'labs' | 'scan'>('');
  const [cands, setCands] = useState<FillCandidate[] | null>(null);
  const [ticked, setTicked] = useState<Record<string, boolean>>({});
  const [chosenUnit, setChosenUnit] = useState<Record<string, string>>({});
  const [notice, setNotice] = useState<string>('');
  const [warning, setWarning] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const { scan: queueScan } = useQueuedScan();

  const [name, hosp] = patientLabel.split(' · ');
  const patient = useMemo(() => ({ ...emptyPatient(), name: name || '', hospitalNumber: hosp || '' }), [name, hosp]);

  const show = (list: FillCandidate[], empty: string) => {
    setCands(list);
    setTicked(Object.fromEntries(list.map(c => [c.key, preTicked(c)])));
    setChosenUnit({});
    setNotice(list.length ? '' : empty);
  };

  const fromLabs = async () => {
    setBusy('labs'); setWarning(null);
    try {
      const [labs, uploads] = await Promise.all([
        labService.getLabResults(patientId).catch(() => [] as any[]),
        apiClient.get(`/investigation-uploads?patientId=${encodeURIComponent(patientId)}`).catch(() => null),
      ]);
      const upRows: any[] = (uploads as any)?.uploads || (Array.isArray(uploads) ? uploads : []);
      const rows: LabResultRow[] = [...rowsFromLabResults(labs as any[]), ...rowsFromUploads(upRows)];
      show(buildFillCandidates(fields, rows), rows.length
        ? `None of this patient’s saved results match the lab fields in ${where}.`
        : 'No saved lab results were found for this patient (offline? results not yet synced?).');
    } finally { setBusy(''); }
  };

  const fromScan = async (files: FileList | null) => {
    if (!files?.length) return;
    setBusy('scan'); setWarning(null); setNotice('');
    try {
      const r: ScanResult = await scanReports(Array.from(files), patient, queueScan);
      for (const f of r.files) if (f.scanJobId && f.status !== 'waiting') void markScanApplied(f.scanJobId);
      setWarning(identityWarning(r.demographics, patient));
      const today = new Date().toISOString();
      const rows: LabResultRow[] = r.extraction.analytes.map(a => ({
        testName: a.label,
        value: a.rawValue ?? a.value,
        unit: a.rawValue != null ? (a.rawUnit ?? '') : a.unit,
        date: today, origin: 'Scanned report', analyteKey: a.key, printed: a.rawText || undefined,
      }));
      const waiting = r.files.some(f => f.status === 'waiting');
      const failed = r.files.every(f => f.status === 'failed');
      show(buildFillCandidates(fields, rows),
        waiting ? 'The report is saved on this device and will be read when the network returns. Scan it again then, or use “Fill from lab results” once it is filed.'
          : failed ? 'The report could not be read. Try a clearer, flatter photo.'
          : `No values for the lab fields in ${where} were read from the report.`);
    } catch (e: any) {
      setNotice(`Scan failed: ${e?.message || e}`);
    } finally { setBusy(''); }
  };

  const optionOf = (c: FillCandidate) => (chosenUnit[c.key] ? optionFor(c.spec, chosenUnit[c.key]) : c.option);
  const valueOf = (c: FillCandidate) => { const o = optionOf(c); return o ? toFieldValue(c.spec, c.rawValue, o) : null; };
  const ready = (cands || []).filter(c => ticked[c.key] && optionOf(c));

  const apply = () => {
    const fills: LabFill[] = ready.map(c => {
      const o = optionOf(c)!;
      const when = fmtDate(c.row.date);
      return {
        section: c.section, questionId: c.questionId, entered: c.rawValue, unit: o.unit,
        source: `${c.row.origin}${when ? ` ${when}` : ''}: ${c.row.testName} ${asPrinted(c)}`,
        date: c.row.date ?? null, fieldValue: toFieldValue(c.spec, c.rawValue, o),
      };
    });
    onFill(fills);
    setCands(null);
  };

  return (
    <div className="rounded-xl border border-blue-200 bg-blue-50/50 p-3 space-y-2" data-testid="lab-fill">
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-sm font-semibold text-blue-900">Lab values</span>
        <button type="button" onClick={fromLabs} disabled={!!busy} data-testid="lab-fill-results"
          className="px-3 py-1.5 text-xs rounded-lg bg-blue-600 text-white disabled:opacity-60">
          {busy === 'labs' ? 'Looking…' : '🧪 Fill from lab results'}
        </button>
        <button type="button" onClick={() => fileRef.current?.click()} disabled={!!busy} data-testid="lab-fill-scan"
          className="px-3 py-1.5 text-xs rounded-lg border border-blue-400 text-blue-800 bg-white disabled:opacity-60">
          {busy === 'scan' ? 'Reading the report…' : '📷 Scan a lab report'}
        </button>
        <input ref={fileRef} type="file" accept="image/*,application/pdf" multiple className="hidden"
          onChange={e => { void fromScan(e.target.files); e.target.value = ''; }} />
      </div>
      <p className="text-[11px] text-gray-600">Pick the unit beside a lab field if the report used another one — the value is converted for the calculations. Filled values are shown here first; nothing changes until you tap Fill.</p>
      {warning && <p className="text-xs text-amber-900 bg-amber-50 border border-amber-300 rounded-lg px-2 py-1.5">⚠ {warning}</p>}
      {notice && <p className="text-xs text-gray-700" data-testid="lab-fill-notice">{notice}</p>}

      {cands && cands.length > 0 && (
        <div className="space-y-1.5">
          <ul className="divide-y divide-blue-100 rounded-lg border border-blue-100 bg-white">
            {cands.map(c => {
              const o = optionOf(c);
              const v = valueOf(c);
              const off = v != null && !isPlausible(c.spec, v);
              const current = answers[c.section]?.[c.questionId];
              return (
                <li key={c.key} className="px-2.5 py-2 text-xs flex items-start gap-2" data-testid={`lab-fill-${c.questionId}`}>
                  <input type="checkbox" className="mt-0.5" checked={!!ticked[c.key]} aria-label={`Fill ${c.questionLabel}`}
                    onChange={e => setTicked(t => ({ ...t, [c.key]: e.target.checked }))} />
                  <div className="min-w-0 flex-1 space-y-0.5">
                    <p className="text-gray-900">
                      <strong>{c.questionLabel}</strong>: {c.row.testName} <span className="font-mono">{asPrinted(c)}</span>
                      {v != null && o && o.unit !== fieldUnit(c.spec) && <> → <strong className="font-mono">{v} {fieldUnit(c.spec)}</strong></>}
                    </p>
                    <p className="text-gray-500">{c.row.origin}{fmtDate(c.row.date) ? ` · ${fmtDate(c.row.date)}` : ''}{current != null && current !== '' ? ` · replaces ${current} ${fieldUnit(c.spec)}` : ''}</p>
                    {c.unitStatus === 'guessed' && !chosenUnit[c.key] && <p className="text-amber-800">No unit printed — read as {c.option!.unit} from the size of the number. Check it.</p>}
                    {(c.unitStatus !== 'recognised' || chosenUnit[c.key]) && c.spec.options.length > 0 && (
                      <label className="flex items-center gap-1.5 text-gray-700">
                        {c.unitStatus === 'unknown' && !chosenUnit[c.key] ? <span className="text-red-700">Unit “{c.row.unit || 'none'}” not recognised — choose it:</span> : <span>Unit:</span>}
                        <select aria-label={`${c.questionLabel} report unit`} value={o?.unit || ''} className="rounded border border-gray-300 px-1 py-0.5"
                          onChange={e => { setChosenUnit(u => ({ ...u, [c.key]: e.target.value })); if (e.target.value) setTicked(t => ({ ...t, [c.key]: true })); }}>
                          {!o && <option value="">— unit —</option>}
                          {c.spec.options.map(op => <option key={op.unit} value={op.unit}>{op.unit}</option>)}
                        </select>
                      </label>
                    )}
                    {off && <p className="text-red-700">⚠ {v} {fieldUnit(c.spec)} is outside the expected range — check the unit and the value.</p>}
                  </div>
                </li>
              );
            })}
          </ul>
          <div className="flex gap-2">
            <button type="button" onClick={apply} disabled={!ready.length} data-testid="lab-fill-apply"
              className="px-3 py-1.5 text-xs rounded-lg bg-green-600 text-white disabled:opacity-50">Fill {ready.length} {noun}{ready.length === 1 ? '' : 's'}</button>
            <button type="button" onClick={() => setCands(null)} className="px-3 py-1.5 text-xs rounded-lg border border-gray-300 bg-white">Cancel</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default LabFillPanel;
