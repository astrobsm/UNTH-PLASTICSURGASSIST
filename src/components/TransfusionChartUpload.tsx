/**
 * Completed transfusion monitoring charts: photograph or upload them.
 *
 * Each chart is saved on this device first, then read (when the network
 * allows) and uploaded, so it is kept even with no signal and can be opened
 * from another device (Patient profile → Scanned Documents). The text read
 * from a chart is shown beside the page and confirmed by the user; nothing is
 * made up — this replaced a placeholder that showed invented observations.
 */
import React, { useRef, useState } from 'react';
import { Camera, Upload, Eye, Trash2, Check, RotateCw, Loader2 } from 'lucide-react';
import toast from 'react-hot-toast';
import { useQueuedScan } from '../hooks/useQueuedScan';
import { useScanJobs } from '../hooks/useScanJobs';
import { discardScan, markScanApplied, patientKeyOf, retryScan, type ScanJob } from '../services/scanQueue';
import ScanViewer, { SCAN_STATUS, viewableFromJob } from './scans/ScanViewer';
import { useAuthStore } from '../store/authStore';

export const TRANSFUSION_CHART_TARGET = 'transfusion_chart_upload';

interface TransfusionChartUploadProps {
  transfusionId: string;
  hospitalNumber: string;
  patientName?: string;
  /** Told when a chart has been saved on the device. */
  onChartUploaded?: (chart: { id: string; label: string }) => void;
  /** Kept for callers; charts now come from the scan store. */
  existingCharts?: unknown[];
}

export default function TransfusionChartUpload({ transfusionId, hospitalNumber, patientName, onChartUploaded }: TransfusionChartUploadProps) {
  const { user } = useAuthStore();
  const { scan, busy, progress } = useQueuedScan();
  const [viewing, setViewing] = useState<ScanJob | null>(null);
  const cameraRef = useRef<HTMLInputElement>(null);
  const uploadRef = useRef<HTMLInputElement>(null);
  const patientKey = patientKeyOf({ hospitalNumber, name: patientName });
  const charts = useScanJobs({ target: TRANSFUSION_CHART_TARGET, patientKey, statuses: ['queued', 'reading', 'ready', 'failed', 'applied'] })
    .filter((j) => !transfusionId || transfusionId === 'new' || !j.meta?.transfusionId || j.meta.transfusionId === transfusionId);

  const add = async (files: FileList | null) => {
    for (const file of Array.from(files || [])) {
      if (!file.type.startsWith('image/') && file.type !== 'application/pdf') {
        toast.error(`${file.name}: choose a photo or a PDF`);
        continue;
      }
      const r = await scan({
        source: file, mode: 'text', target: TRANSFUSION_CHART_TARGET,
        label: 'Transfusion monitoring chart', documentType: 'vital_signs_chart',
        patientContext: { hospitalNumber, name: patientName }, meta: { transfusionId, fileName: file.name },
      });
      if (r) {
        onChartUploaded?.({ id: r.job.id, label: r.job.label });
        if (r.ready) toast.success('Chart saved and read — check the text against the page and confirm it');
      }
    }
  };

  return (
    <div className="space-y-3" data-testid="transfusion-chart-upload">
      <input ref={cameraRef} type="file" accept="image/*" capture="environment" multiple className="hidden"
        onChange={(e) => { void add(e.target.files); e.target.value = ''; }} />
      <input ref={uploadRef} type="file" accept="image/*,application/pdf" multiple className="hidden"
        onChange={(e) => { void add(e.target.files); e.target.value = ''; }} />
      <div className="grid grid-cols-2 gap-2">
        <button type="button" onClick={() => cameraRef.current?.click()} disabled={busy}
          className="py-4 border-2 border-dashed border-red-200 rounded-xl text-red-700 hover:bg-red-50 flex flex-col items-center gap-1 disabled:opacity-50">
          <Camera className="w-6 h-6" /><span className="text-sm font-medium">Photograph chart</span>
        </button>
        <button type="button" onClick={() => uploadRef.current?.click()} disabled={busy}
          className="py-4 border-2 border-dashed border-red-200 rounded-xl text-red-700 hover:bg-red-50 flex flex-col items-center gap-1 disabled:opacity-50">
          <Upload className="w-6 h-6" /><span className="text-sm font-medium">Upload photo or PDF</span>
        </button>
      </div>
      {busy && <p className="text-xs text-gray-600 flex items-center gap-1.5"><Loader2 className="w-3.5 h-3.5 animate-spin" /> {progress || 'Saving…'}</p>}

      {charts.length === 0 ? (
        <p className="text-xs text-gray-500">No charts yet. Charts saved on other devices are under Scanned Documents in the patient's record.</p>
      ) : (
        <ul className="divide-y border rounded-lg">
          {charts.map((j) => {
            const st = SCAN_STATUS[j.status] || SCAN_STATUS.queued;
            return (
              <li key={j.id} className="px-3 py-2 text-sm flex flex-wrap items-center justify-between gap-2" data-testid="transfusion-chart">
                <span className="min-w-0">
                  <span className="font-medium text-gray-900">{j.meta?.fileName || j.label}</span>
                  <span className="text-xs text-gray-500"> · {new Date(j.created_at).toLocaleString()}</span>
                  <span className={`ml-2 px-2 py-0.5 rounded-full text-[11px] ${st.cls}`}>{st.label}</span>
                </span>
                <span className="flex gap-3 text-xs">
                  <button type="button" className="inline-flex items-center gap-1 text-gray-700" onClick={() => setViewing(j)}><Eye className="w-3.5 h-3.5" /> View</button>
                  {j.status === 'failed' && <button type="button" className="inline-flex items-center gap-1 text-gray-700" onClick={() => retryScan(j.id)}><RotateCw className="w-3.5 h-3.5" /> Retry</button>}
                  {j.status !== 'applied' && (
                    <button type="button" className="inline-flex items-center gap-1 text-red-700"
                      onClick={() => { if (window.confirm('Remove this chart? The page will no longer be kept.')) void discardScan(j.id); }}>
                      <Trash2 className="w-3.5 h-3.5" /> Remove
                    </button>
                  )}
                </span>
              </li>
            );
          })}
        </ul>
      )}

      {viewing && (
        <ScanViewer scan={viewableFromJob(viewing)} onClose={() => setViewing(null)}
          actions={viewing.status === 'ready' ? (
            <button type="button" className="px-3 py-1.5 rounded bg-green-600 text-white text-sm inline-flex items-center gap-1"
              onClick={async () => { await markScanApplied(viewing.id, (user as any)?.name ?? null); setViewing(null); toast.success('Chart confirmed'); }}>
              <Check className="w-4 h-4" /> The text matches the chart — confirm
            </button>
          ) : undefined} />
      )}
    </div>
  );
}
