/**
 * For a form that scans: save the page(s) on the device, try to read them now,
 * and tell the form whether there is something to apply.
 *
 *   const { scan, busy, progress } = useQueuedScan();
 *   const r = await scan({ source: file, target: 'fluid_chart', label: 'Fluid chart', documentType: 'fluid_chart', mode: 'text', patientContext });
 *   if (r.ready) applyToForm(r.job);   // the form shows it; the user confirms
 *
 * When the network does not allow reading, the scan waits on the device, the
 * user is told so, and it is read later (services/scanQueue.ts). The form's
 * <ReadyScansBanner target=…> then offers it for review.
 */
import { useCallback, useEffect, useRef, useState } from 'react';
import toast from 'react-hot-toast';
import { announceScanReady, enqueueScan, readScan, type EnqueueInput, type ScanJob } from '../services/scanQueue';
import { useAuthStore } from '../store/authStore';

export interface QueuedScanOutcome {
  job: ScanJob;
  /** Read, and the form that asked is still open: apply it now. */
  ready: boolean;
}

export const WAITING_MESSAGE = 'Saved on this device. The network is not good enough to read it now — it will be read automatically when the connection returns, and you will be asked to confirm.';

export function useQueuedScan() {
  const { user } = useAuthStore();
  const [busy, setBusy] = useState(false);
  const [progress, setProgress] = useState('');
  const mounted = useRef(true);
  useEffect(() => { mounted.current = true; return () => { mounted.current = false; }; }, []);

  const scan = useCallback(async (input: EnqueueInput, opts: { quiet?: boolean } = {}): Promise<QueuedScanOutcome | null> => {
    setBusy(true);
    setProgress('Saving the scan on this device…');
    try {
      let job: ScanJob;
      try {
        job = await enqueueScan({ createdBy: (user as any)?.name ?? (user as any)?.full_name ?? null, ...input });
      } catch (e) {
        console.error('Could not save the scan on this device:', e);
        toast.error('The scan could not be saved on this device (storage full or unavailable).');
        return null;
      }
      setProgress('Reading…');
      const out = await readScan(job.id, (p) => { if (mounted.current) setProgress(p.status); })
        .catch((e) => ({ ...job, status: 'failed', last_error: String(e?.message || e) } as ScanJob));
      if (!mounted.current) {
        // The form was closed while reading: the scan tray takes it from here.
        if (out.status === 'ready') announceScanReady(out);
        return { job: out, ready: false };
      }
      if (out.status === 'queued' || out.status === 'reading') {
        if (!opts.quiet) toast(WAITING_MESSAGE, { icon: '💾', duration: 7000 });
      } else if (out.status === 'failed') {
        toast.error(out.last_error || 'The document could not be read.');
      }
      return { job: out, ready: out.status === 'ready' };
    } finally {
      if (mounted.current) { setBusy(false); setProgress(''); }
    }
  }, [user]);

  return { scan, busy, progress };
}
