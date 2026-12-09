import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { ScanLine, RotateCw, Trash2, ExternalLink, Eye } from 'lucide-react';
import { useScanJobs } from '../../hooks/useScanJobs';
import { discardScan, onScanReady, retryScan, processPendingScans, type ScanJob } from '../../services/scanQueue';
import { onCaptureSent } from '../../services/captureQueue';
import ScanViewer, { SCAN_STATUS, viewableFromJob as asViewable } from './ScanViewer';

/**
 * Header tray: scans on this device that are waiting for the network, ready to
 * confirm, or could not be read. A scan that finishes reading in the
 * background raises a notice with a button back to its form.
 */
const ScansTray: React.FC = () => {
  const navigate = useNavigate();
  const jobs = useScanJobs({ statuses: ['queued', 'reading', 'ready', 'failed'] });
  const [open, setOpen] = useState(false);
  const [viewing, setViewing] = useState<ScanJob | null>(null);
  const box = useRef<HTMLDivElement>(null);
  const ready = jobs.filter((j) => j.status === 'ready').length;
  const waiting = jobs.filter((j) => j.status === 'queued' || j.status === 'reading').length;

  useEffect(() => onScanReady((job) => {
    toast((t) => (
      <span className="flex items-center gap-3 text-sm" data-testid="scan-ready-toast">
        <span><b>Scan read:</b> {job.label}{job.patient_name ? ` — ${job.patient_name}` : ''}. Confirm it in the form.</span>
        <button type="button" className="px-2 py-1 rounded bg-amber-500 text-white font-medium"
          onClick={() => { toast.dismiss(t.id); navigate(job.return_path); }}>Open</button>
      </span>
    ), { duration: 15000, id: `scan-ready-${job.id}` });
  }), [navigate]);

  // An assessment kept on the device while offline has reached the server.
  useEffect(() => onCaptureSent((job) => {
    toast.success(`${job.label} saved to the server — it can now be seen from other devices.`, { id: `capture-sent-${job.id}`, duration: 8000 });
  }), []);

  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent) => { if (box.current && !box.current.contains(e.target as Node)) setOpen(false); };
    document.addEventListener('mousedown', close);
    return () => document.removeEventListener('mousedown', close);
  }, [open]);

  if (jobs.length === 0) return null;

  return (
    <div className="relative" ref={box}>
      <button type="button" onClick={() => setOpen((o) => !o)} data-testid="scans-tray"
        className={`relative p-2 rounded-full hover:bg-navy-700 ${ready ? 'text-amber-300' : 'text-sky-300 hover:text-white'}`}
        title={ready ? `${ready} scan${ready === 1 ? '' : 's'} ready to confirm` : `${waiting} scan${waiting === 1 ? '' : 's'} waiting for the network`}
        aria-label="Scanned documents">
        <ScanLine className="h-5 w-5 sm:h-6 sm:w-6" />
        <span className={`absolute -top-0.5 -right-0.5 min-w-[1.1rem] h-[1.1rem] px-1 rounded-full text-[10px] font-bold flex items-center justify-center ${ready ? 'bg-amber-500 text-white motion-safe:animate-pulse' : 'bg-sky-600 text-white'}`}>
          {ready || waiting || jobs.length}
        </span>
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-[22rem] max-w-[92vw] bg-white rounded-xl shadow-xl border z-50 overflow-hidden" data-testid="scans-tray-panel">
          <div className="px-3 py-2 border-b flex items-center justify-between">
            <span className="text-sm font-semibold text-gray-800">Scanned documents</span>
            {waiting > 0 && navigator.onLine && (
              <button type="button" className="text-xs text-primary-700 underline" onClick={() => { void processPendingScans(); }}>Read now</button>
            )}
          </div>
          <ul className="max-h-96 overflow-y-auto divide-y">
            {jobs.map((j) => {
              const st = SCAN_STATUS[j.status];
              return (
                <li key={j.id} className="px-3 py-2 text-sm" data-testid="scans-tray-item">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <div className="font-medium text-gray-900 truncate">{j.label}</div>
                      <div className="text-xs text-gray-600 truncate">{j.patient_name || j.hospital_number || 'No patient named'} · {new Date(j.created_at).toLocaleString()}</div>
                    </div>
                    <span className={`shrink-0 px-2 py-0.5 rounded-full text-[11px] ${st.cls}`}>{st.label}</span>
                  </div>
                  {j.status === 'failed' && j.last_error && <div className="text-[11px] text-red-700 mt-0.5">{j.last_error}</div>}
                  <div className="flex flex-wrap gap-3 mt-1 text-xs">
                    <button type="button" className="inline-flex items-center gap-1 text-primary-700" onClick={() => { setOpen(false); navigate(j.return_path); }}>
                      <ExternalLink className="w-3 h-3" /> {j.status === 'ready' ? 'Open the form to confirm' : 'Open the form'}
                    </button>
                    <button type="button" className="inline-flex items-center gap-1 text-gray-700" onClick={() => setViewing(j)}><Eye className="w-3 h-3" /> View</button>
                    {j.status === 'failed' && <button type="button" className="inline-flex items-center gap-1 text-gray-700" onClick={() => retryScan(j.id)}><RotateCw className="w-3 h-3" /> Retry</button>}
                    <button type="button" className="inline-flex items-center gap-1 text-red-700"
                      onClick={() => { if (window.confirm('Discard this scan? What was read will not be used.')) void discardScan(j.id); }}>
                      <Trash2 className="w-3 h-3" /> Discard
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
          <p className="px-3 py-2 text-[11px] text-gray-500 border-t">
            Scans are kept on this device and read when there is a network. Open the Scan button in the form to review and confirm.
          </p>
        </div>
      )}
      {viewing && <ScanViewer scan={asViewable(viewing)} onClose={() => setViewing(null)} />}
    </div>
  );
};

export default ScansTray;
