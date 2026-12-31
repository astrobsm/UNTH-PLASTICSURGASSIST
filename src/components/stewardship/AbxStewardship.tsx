/**
 * Antibiotic stewardship on screen (clinical/prescribing/antibioticRules.ts,
 * ported from CAREBRIDGE #305):
 *   - AbxStewardshipPanel: each running antibiotic with its stop / review
 *     date and its warnings (culture against the drug, IV to oral, surgical
 *     prophylaxis beyond 24 hours); a doctor records the indication and
 *     review date (default by indication, editable) or a reason to continue.
 *     Shown on the patient's prescriptions and, compact, on the ward round
 *     (overdue reviews and prophylaxis beyond 24 hours).
 * Kept in the prescription's instructions as a short tag (no schema change).
 * Warnings only: nothing here stops a prescription.
 */
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { AlertTriangle, Info, Loader2, Pill, XCircle } from 'lucide-react';
import toast from 'react-hot-toast';
import { apiClient } from '../../services/apiClient';
import { useAuthStore } from '../../store/authStore';
import { loadPreopRecords } from '../../clinical/preop/preopChecksData';
import {
  ABX_INDICATIONS, ABX_INDICATION_BY_KEY, ABX_STEWARDSHIP_UNTH_CONFIRMED, CAREBRIDGE_RULES_LABEL, abxFacts, abxFlags, abxLinesOf,
  abxReviewState, abxWardItems, defaultReviewAt, isCourseOver, reviewStateText, writeAbxTags,
  type AbxFlag, type AbxRxLine, type RxRow,
} from '../../clinical/prescribing/antibioticRules';

const fmt = (d: Date) => d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
const dateInput = (d: Date) => {
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
};
const DOCTOR = /^(consultant|senior_registrar|junior_registrar|registrar|house_officer|admin|super_admin)$/;

interface Loaded { lines: AbxRxLine[]; flags: AbxFlag[] }

async function loadStewardship(patientId: string, now: Date): Promise<Loaded> {
  const pid = encodeURIComponent(patientId);
  const [rx, records, vitals] = await Promise.all([
    apiClient.get<any>(`/prescriptions?patientId=${pid}`, { freshRead: true }).catch(() => null),
    loadPreopRecords(patientId).catch(() => null),
    apiClient.get<any>(`/vital-signs?patientId=${pid}`).catch(() => null),
  ]);
  const rows: RxRow[] = Array.isArray(rx) ? rx : (rx?.prescriptions || []);
  const lines = abxLinesOf(rows, now).filter(l => !isCourseOver(l, now));
  if (!lines.length) return { lines, flags: [] };
  const vs: any[] = vitals?.vitals || vitals?.vital_signs || (Array.isArray(vitals) ? vitals : []);
  const temperatures = vs
    .map(v => ({ at: new Date(v?.date || v?.recorded_at || v?.created_at || 0).getTime(), value: Number(v?.temperature) }))
    .filter(x => Number.isFinite(x.at) && x.at > 0 && Number.isFinite(x.value) && x.value > 0);
  const p: any = records?.patient ?? {};
  const dob = new Date(p.date_of_birth || '').getTime();
  const ageYears = Number.isFinite(dob) ? (now.getTime() - dob) / (365.25 * 86_400_000) : null;
  const sex = /^f/i.test(String(p.gender ?? '')) ? 'female' : /^m/i.test(String(p.gender ?? '')) ? 'male' : null;
  const secondary = Array.isArray(p.secondary_diagnoses) ? p.secondary_diagnoses.join(' ') : String(p.secondary_diagnoses ?? '');
  const facts = abxFacts({
    labRecords: records?.labRecords ?? [], temperatures, ageYears, sex,
    recordText: [p.primary_diagnosis, p.medical_history, secondary].filter(Boolean).join(' '),
  }, now);
  return { lines, flags: abxFlags(lines, facts) };
}

const SEV = {
  major: { cls: 'border-red-300 bg-red-50 text-red-900', icon: <XCircle size={14} className="text-red-600 shrink-0 mt-0.5" aria-hidden="true" /> },
  caution: { cls: 'border-amber-300 bg-amber-50 text-amber-900', icon: <AlertTriangle size={14} className="text-amber-600 shrink-0 mt-0.5" aria-hidden="true" /> },
  info: { cls: 'border-gray-200 bg-gray-50 text-gray-800', icon: <Info size={14} className="text-gray-500 shrink-0 mt-0.5" aria-hidden="true" /> },
} as const;

/** The stop / review date of one running antibiotic, and the doctor's form to record it. */
const AbxLineRow: React.FC<{ line: AbxRxLine; flags: AbxFlag[]; doctor: boolean; now: Date; onSaved: () => void }> = ({ line, flags, doctor, now, onSaved }) => {
  const state = abxReviewState(line, now);
  const [open, setOpen] = useState<'' | 'review' | 'reason'>('');
  const [indication, setIndication] = useState(line.indication ?? '');
  const [date, setDate] = useState(line.reviewAt ?? '');
  const [reason, setReason] = useState(line.reason ?? '');
  const [busy, setBusy] = useState(false);
  const tone = state.state === 'overdue' ? 'border-red-300 bg-red-50 text-red-900'
    : state.state === 'missing' ? 'border-amber-300 bg-amber-50 text-amber-900' : 'border-gray-200 bg-white text-gray-700';
  const pick = (key: string) => {
    setIndication(key);
    if (key) setDate(dateInput(defaultReviewAt(key, line.startedAt)));
  };
  const save = async (next: { reviewAt?: string; indication?: string; reason?: string }) => {
    setBusy(true);
    try {
      const instructions = writeAbxTags(line.row.instructions, next);
      const res = await apiClient.saveOrQueue(`/prescriptions?id=${encodeURIComponent(line.lineId)}`, { instructions }, 'PUT');
      await apiClient.invalidateCacheByPrefix('/prescriptions').catch(() => {});
      toast.success(res?._queued ? `${line.name}: saved on this device, will send when online` : `${line.name}: saved`);
      setOpen('');
      onSaved();
    } catch (e) {
      toast.error(e instanceof Error ? e.message : 'Could not save');
    } finally { setBusy(false); }
  };
  const hasProphylaxisFlag = flags.some(f => f.rule === 'prophylaxis');
  return (
    <li className="rounded-lg border border-gray-200 bg-white p-2" data-testid="abx-line">
      <p className="text-sm font-medium text-gray-900 flex items-center gap-1.5">
        <Pill size={14} className="text-gray-500" aria-hidden="true" />
        {line.name}
        <span className="text-xs font-normal text-gray-500">{[line.route, line.frequency].filter(Boolean).join(' · ')} · started {fmt(line.startedAt)}{line.held ? ' · withheld' : ''}</span>
      </p>
      <div className={`mt-1 rounded-lg border px-2 py-1.5 text-xs ${tone}`} data-testid={`abx-review-${state.state}`}>
        <span className="font-medium">Stop / review: </span>{reviewStateText(state, fmt)}
        {state.state === 'missing' && ': record the indication and a stop or review date.'}
        {doctor && state.state !== 'course' && !open && (
          <button type="button" onClick={() => setOpen('review')} className="ml-2 underline font-medium" data-testid="abx-review-open">
            {state.state === 'missing' ? 'Set review date' : 'Change'}
          </button>
        )}
        {doctor && hasProphylaxisFlag && !open && (
          <button type="button" onClick={() => setOpen('reason')} className="ml-2 underline font-medium" data-testid="abx-reason-open">
            {line.reason ? 'Change reason' : 'Continue with a reason'}
          </button>
        )}
      </div>
      {open === 'review' && (
        <div className="mt-1 flex flex-wrap items-center gap-1.5">
          <select value={indication} onChange={e => pick(e.target.value)} aria-label="Indication" className="border rounded px-2 py-1 text-xs" data-testid="abx-indication">
            <option value="">Indication…</option>
            {ABX_INDICATIONS.map(i => <option key={i.key} value={i.key}>{i.label}</option>)}
          </select>
          <input type="date" value={date} onChange={e => setDate(e.target.value)} aria-label="Review date" className="border rounded px-2 py-1 text-xs" data-testid="abx-review-date" />
          <button type="button" disabled={busy || !indication || !date} onClick={() => save({ indication, reviewAt: date })} data-testid="abx-review-save"
            className="text-xs px-2.5 py-1 rounded bg-gray-800 text-white disabled:opacity-50">{busy ? 'Saving…' : 'Save'}</button>
          <button type="button" onClick={() => setOpen('')} className="text-xs px-2.5 py-1 rounded border border-gray-300">Cancel</button>
          {indication && <p className="w-full text-[11px] text-gray-600">{ABX_INDICATION_BY_KEY[indication]?.note}</p>}
        </div>
      )}
      {open === 'reason' && (
        <div className="mt-1 flex flex-wrap items-center gap-1.5">
          <input value={reason} onChange={e => setReason(e.target.value)} placeholder="The infection being treated" aria-label="Reason to continue"
            className="border rounded px-2 py-1 text-xs flex-1 min-w-[12rem]" data-testid="abx-reason" />
          <button type="button" disabled={busy || !reason.trim()} onClick={() => save({ reason: reason.trim() })} data-testid="abx-reason-save"
            className="text-xs px-2.5 py-1 rounded bg-gray-800 text-white disabled:opacity-50">{busy ? 'Saving…' : 'Save'}</button>
          <button type="button" onClick={() => setOpen('')} className="text-xs px-2.5 py-1 rounded border border-gray-300">Cancel</button>
        </div>
      )}
      {flags.length > 0 && (
        <ul className="mt-1 space-y-1">
          {flags.map(f => (
            <li key={f.id} className={`flex items-start gap-1.5 rounded-lg border px-2 py-1.5 text-xs ${SEV[f.severity].cls}`} data-testid={`abx-flag-${f.severity}`}>
              {SEV[f.severity].icon}
              <span>{f.message}{f.action ? <span className="block mt-0.5 font-medium">{f.action}</span> : null}</span>
            </li>
          ))}
        </ul>
      )}
    </li>
  );
};

/** The patient's running antibiotics with their stewardship checks. `compact`: ward-round chips only. */
export const AbxStewardshipPanel: React.FC<{ patientId: string; compact?: boolean }> = ({ patientId, compact }) => {
  const role = useAuthStore(s => s.user?.role);
  const doctor = DOCTOR.test(String(role ?? ''));
  const [data, setData] = useState<Loaded | null>(null);
  const [tick, setTick] = useState(0);
  const now = useMemo(() => new Date(), [tick]);
  const reload = useCallback(() => setTick(t => t + 1), []);
  useEffect(() => {
    let live = true;
    loadStewardship(patientId, now).then(d => { if (live) setData(d); }).catch(() => { if (live) setData({ lines: [], flags: [] }); });
    return () => { live = false; };
  }, [patientId, now]);

  if (!data) return compact ? null : <div className="text-xs text-gray-500 flex items-center gap-1"><Loader2 size={12} className="animate-spin" /> Checking antibiotics…</div>;
  if (!data.lines.length) return null;

  if (compact) {
    const items = abxWardItems(data.lines, now);
    const red = data.flags.filter(f => f.severity === 'major');
    if (!items.length && !red.length) return null;
    return (
      <div className="flex flex-wrap items-center gap-1" data-testid="abx-ward-chips">
        {items.map(i => (
          <span key={`${i.kind}-${i.name}`} className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-xs font-medium ${i.kind === 'overdue' ? 'border-red-300 bg-red-50 text-red-900' : 'border-amber-300 bg-amber-50 text-amber-900'}`}
            data-testid={`abx-ward-${i.kind}`}>
            <Pill size={12} aria-hidden="true" />{i.text}
          </span>
        ))}
        {red.map(f => (
          <span key={f.id} className="inline-flex items-center gap-1 rounded-full border border-red-300 bg-red-50 px-2 py-0.5 text-xs font-medium text-red-900" title={f.message}>
            <XCircle size={12} aria-hidden="true" />{data.lines.find(l => l.lineId === f.lineId)?.name}: culture resistant
          </span>
        ))}
        {!ABX_STEWARDSHIP_UNTH_CONFIRMED && <span className="text-[10px] text-amber-800">({CAREBRIDGE_RULES_LABEL})</span>}
      </div>
    );
  }

  return (
    <section className="rounded-xl border border-indigo-200 bg-indigo-50/40 p-3" data-testid="abx-stewardship">
      <h4 className="text-sm font-semibold text-indigo-900 flex items-center gap-1.5"><Pill size={16} aria-hidden="true" /> Antibiotic stewardship</h4>
      <p className="text-xs text-gray-600">Culture against the drug, IV to oral, stop or review dates, surgical prophylaxis beyond 24 hours. Warnings only; the prescriber decides.</p>
      {!ABX_STEWARDSHIP_UNTH_CONFIRMED && <p className="mt-0.5 text-[11px] font-medium text-amber-800" data-testid="abx-rules-label">{CAREBRIDGE_RULES_LABEL}</p>}
      <ul className="mt-2 space-y-2">
        {data.lines.map(l => (
          <AbxLineRow key={l.lineId} line={l} flags={data.flags.filter(f => f.lineId === l.lineId)} doctor={doctor} now={now} onSaved={reload} />
        ))}
      </ul>
    </section>
  );
};

export default AbxStewardshipPanel;
