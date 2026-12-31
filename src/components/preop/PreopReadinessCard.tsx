/**
 * Pre-op readiness on screen (clinical/preop/preopChecks.ts, ported from
 * CAREBRIDGE #304/#306):
 *   - PreopReadinessCard: the full red / amber / green card for one booked
 *     operation (booking list, pre-operative workup, patient page);
 *   - PreopReadinessBadge: the one-word answer beside a case on a list;
 *   - PatientPreopReadiness: a card for each of a patient's upcoming
 *     operations (renders nothing when there are none).
 * It flags and never blocks: nothing here stops a booking or a theatre list.
 */
import React, { useEffect, useState } from 'react';
import { AlertTriangle, CheckCircle2, CircleDashed, ClipboardCheck, Loader2, MinusCircle, RefreshCw, XCircle } from 'lucide-react';
import { apiClient } from '../../services/apiClient';
import { CAREBRIDGE_RULES_LABEL, isUpcoming, type PreopBooking, type PreopCheckStatus, type PreopChecks } from '../../clinical/preop/preopChecks';
import { usePreopChecks } from '../../clinical/preop/preopChecksData';

const TONE = {
  red: { box: 'border-red-300 bg-red-50', text: 'text-red-900', chip: 'border-red-300 bg-red-100 text-red-900' },
  amber: { box: 'border-amber-300 bg-amber-50', text: 'text-amber-900', chip: 'border-amber-300 bg-amber-100 text-amber-900' },
  green: { box: 'border-green-300 bg-green-50', text: 'text-green-900', chip: 'border-green-300 bg-green-100 text-green-900' },
} as const;

const STATUS: Record<PreopCheckStatus, { label: string; cls: string; icon: React.ReactNode }> = {
  stop: { label: 'Not ready', cls: 'text-red-800', icon: <XCircle size={15} className="text-red-600 shrink-0" aria-hidden="true" /> },
  not_done: { label: 'Not done', cls: 'text-red-800', icon: <CircleDashed size={15} className="text-red-600 shrink-0" aria-hidden="true" /> },
  check: { label: 'To check', cls: 'text-amber-800', icon: <AlertTriangle size={15} className="text-amber-600 shrink-0" aria-hidden="true" /> },
  ok: { label: 'OK', cls: 'text-green-800', icon: <CheckCircle2 size={15} className="text-green-600 shrink-0" aria-hidden="true" /> },
  na: { label: 'Not needed', cls: 'text-gray-500', icon: <MinusCircle size={15} className="text-gray-400 shrink-0" aria-hidden="true" /> },
};

const headline = (c: PreopChecks) =>
  c.tone === 'red' ? `Not ready: ${c.toSort.length} to sort` : c.tone === 'amber' ? 'Ready, with items to check' : 'Ready';

/** The rules label, shown until a UNTH consultant confirms them. */
export const PreopRulesLabel: React.FC<{ draft: boolean }> = ({ draft }) => (draft ? (
  <p className="mt-1 text-[11px] font-medium text-amber-800" data-testid="preop-rules-label">{CAREBRIDGE_RULES_LABEL}</p>
) : null);

/** The full card. */
export const PreopReadinessCard: React.FC<{ booking: PreopBooking; title?: string }> = ({ booking, title }) => {
  const { checks, reload } = usePreopChecks(booking);
  if (!checks) {
    return (
      <div className="rounded-xl border border-gray-200 bg-white p-3 text-sm text-gray-500 flex items-center gap-2" data-testid="preop-card-loading">
        <Loader2 size={14} className="animate-spin" /> Checking pre-op readiness…
      </div>
    );
  }
  const t = TONE[checks.tone];
  return (
    <section className={`rounded-xl border p-3 ${t.box}`} data-testid="preop-card" data-tone={checks.tone}>
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <h4 className={`flex items-center gap-1.5 text-sm font-semibold ${t.text}`}>
            <ClipboardCheck size={16} aria-hidden="true" />
            Pre-op readiness{title ? ` — ${title}` : ''}: {headline(checks)}
          </h4>
          <p className="text-xs text-gray-600 mt-0.5">
            Results must be within {checks.window.days} days ({checks.window.why}). These checks flag; they never stop the booking.
          </p>
          <PreopRulesLabel draft={checks.draft} />
        </div>
        <button type="button" onClick={reload} className="p-1 rounded hover:bg-white/60 text-gray-600" title="Check again" aria-label="Check again">
          <RefreshCw size={14} />
        </button>
      </div>
      <ul className="mt-2 space-y-1.5">
        {checks.checks.map(c => {
          const s = STATUS[c.status];
          return (
            <li key={c.id} className="flex items-start gap-2 text-sm bg-white/70 rounded-lg px-2 py-1.5" data-testid={`preop-check-${c.id}`} data-status={c.status}>
              {s.icon}
              <div className="min-w-0">
                <p className="font-medium text-gray-900">{c.label} <span className={`text-xs font-semibold ${s.cls}`}>· {s.label}</span></p>
                <p className="text-xs text-gray-700">{c.detail}</p>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
};

/** The one-word answer beside a case on a list (loads only when shown). */
export const PreopReadinessBadge: React.FC<{ booking: PreopBooking }> = ({ booking }) => {
  const upcoming = isUpcoming(booking);
  const { checks } = usePreopChecks(booking, upcoming);
  if (!upcoming) return null;
  if (!checks) return <span className="inline-flex items-center text-[10px] text-gray-400 px-1.5" title="Checking pre-op readiness"><Loader2 size={10} className="animate-spin" /></span>;
  const t = TONE[checks.tone];
  const word = checks.tone === 'red' ? `Not ready (${checks.toSort.length})` : checks.tone === 'amber' ? 'Ready: check' : 'Ready';
  return (
    <span className={`ml-1 inline-flex items-center rounded border px-1.5 text-[10px] font-semibold ${t.chip}`}
      title={checks.toSort.length ? `To sort: ${checks.toSort.join(', ')}` : 'Pre-op readiness'} data-testid="preop-badge" data-tone={checks.tone}>
      {word}
    </span>
  );
};

/** A card for each of the patient's upcoming booked operations. */
export const PatientPreopReadiness: React.FC<{ patientId: string }> = ({ patientId }) => {
  const [bookings, setBookings] = useState<PreopBooking[]>([]);
  useEffect(() => {
    let live = true;
    apiClient.get<any>(`/surgeries?patientId=${encodeURIComponent(patientId)}`)
      .then(res => {
        const rows: any[] = Array.isArray(res) ? res : (res?.surgeries || []);
        const mine = rows.filter(s => String(s.patient_id) === String(patientId) && isUpcoming(s))
          .sort((a, b) => new Date(a.scheduled_date).getTime() - new Date(b.scheduled_date).getTime());
        if (live) setBookings(mine);
      })
      .catch(() => { /* no card without the bookings */ });
    return () => { live = false; };
  }, [patientId]);
  if (!bookings.length) return null;
  return (
    <div className="space-y-2" data-testid="patient-preop-readiness">
      {bookings.map(b => (
        <PreopReadinessCard key={String(b.id)} booking={{ ...b, patient_id: b.patient_id ?? patientId }}
          title={`${b.procedure_name || 'Operation'}${b.scheduled_date ? `, ${new Date(String(b.scheduled_date)).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}` : ''}`} />
      ))}
    </div>
  );
};

export default PreopReadinessCard;
