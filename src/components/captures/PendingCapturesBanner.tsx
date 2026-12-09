import React, { useEffect, useState } from 'react';
import { CloudOff, RotateCw, Trash2, AlertTriangle } from 'lucide-react';
import {
  listCaptureJobs, onCaptureJobsChanged, onCaptureSent, retryCapture, discardCapture,
  processPendingCaptures, captureWaitingFor, type CaptureJob, type CaptureKind,
} from '../../services/captureQueue';

export { submitCapture } from '../../services/captureQueue';

/** Said when a wound, graft or scar capture is kept on the device to send later. */
export const CAPTURE_WAITING_MESSAGE =
  'Saved on this device. The network is not available, so it will be sent on its own when the connection returns — the photographs go with it.';

/** Captures on this device that have not yet reached the server, kept current. */
export function useCaptureJobs(filter: { patientId?: number | string | null; kind?: CaptureKind } = {}): CaptureJob[] {
  const [jobs, setJobs] = useState<CaptureJob[]>([]);
  const patientId = filter.patientId != null ? String(filter.patientId) : undefined;
  const kind = filter.kind;
  useEffect(() => {
    let off = false;
    const load = () => {
      listCaptureJobs({ statuses: ['pending', 'sending', 'failed'], patientId, kind })
        .then((j) => { if (!off) setJobs(j); }).catch(() => {});
    };
    load();
    const unsub = onCaptureJobsChanged(load);
    return () => { off = true; unsub(); };
  }, [patientId, kind]);
  return jobs;
}

/**
 * Assessments taken here that are still on this device: waiting for the
 * network, or refused by the server and needing a Retry. `onSent` runs when one
 * of them reaches the server, so the page can show it.
 */
export function PendingCapturesBanner({ patientId, kind, onSent, className = '' }: {
  patientId?: number | string | null; kind?: CaptureKind; onSent?: () => void; className?: string;
}) {
  const jobs = useCaptureJobs({ patientId, kind });

  useEffect(() => {
    if (!onSent) return;
    return onCaptureSent((job) => {
      if (patientId != null && job.patient_id !== String(patientId)) return;
      if (kind && job.kind !== kind) return;
      onSent();
    });
  }, [onSent, patientId, kind]);

  if (jobs.length === 0) return null;
  const online = typeof navigator === 'undefined' || navigator.onLine !== false;

  return (
    <div className={`rounded-xl border border-amber-300 bg-amber-50 p-3 text-sm ${className}`} data-testid="pending-captures">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 font-medium text-amber-900">
          <CloudOff className="w-4 h-4" />
          {jobs.length === 1 ? '1 assessment is' : `${jobs.length} assessments are`} saved on this device and not yet on the server
        </div>
        {online && jobs.some((j) => j.status === 'pending') && (
          <button type="button" className="text-xs text-amber-900 underline" onClick={() => { void processPendingCaptures(); }}>Send now</button>
        )}
      </div>
      <ul className="mt-2 space-y-1.5">
        {jobs.map((j) => (
          <li key={j.id} className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-white/70 px-2 py-1.5" data-testid="pending-capture">
            <div className="min-w-0">
              <div className="font-medium text-gray-900 truncate">{j.label}</div>
              <div className="text-xs text-gray-600">
                {new Date(j.created_at).toLocaleString()} ·{' '}
                {j.status === 'failed'
                  ? <span className="text-red-700 inline-flex items-center gap-1"><AlertTriangle className="w-3 h-3" />Refused: {j.last_error || 'unknown reason'}</span>
                  : j.status === 'sending' ? 'Sending…' : `Waiting to send ${captureWaitingFor(j)}`}
              </div>
            </div>
            <div className="flex gap-3 text-xs">
              {j.status === 'failed' && (
                <button type="button" className="inline-flex items-center gap-1 text-primary-700" onClick={() => { void retryCapture(j.id); }}>
                  <RotateCw className="w-3 h-3" /> Retry
                </button>
              )}
              <button type="button" className="inline-flex items-center gap-1 text-gray-600"
                onClick={() => {
                  if (window.confirm('Discard this assessment from this device? Anything already sent stays on the server; the rest is lost.')) void discardCapture(j.id);
                }}>
                <Trash2 className="w-3 h-3" /> Discard
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default PendingCapturesBanner;
