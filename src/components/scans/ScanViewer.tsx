import React, { useState } from 'react';
import { X } from 'lucide-react';
import ScanPageImage from './ScanPageImage';

export interface ViewableScan {
  id: string;
  label: string;
  status: string;
  patient_name?: string | null;
  hospital_number?: string | null;
  page_refs: string[];
  fields?: any;
  raw_text?: string | null;
  created_at: string;
  created_by_name?: string | null;
  applied_by?: string | null;
  applied_at?: string | null;
}

/** A scan job on this device, in the shape the viewer shows. */
export function viewableFromJob(j: {
  id: string; label: string; status: string; patient_name?: string | null; hospital_number?: string | null;
  page_refs: string[]; result?: { structuredData?: any; text?: string } | null; created_at: string;
  applied_by?: string | null; applied_at?: string | null;
}): ViewableScan {
  return {
    id: j.id, label: j.label, status: j.status, patient_name: j.patient_name, hospital_number: j.hospital_number,
    page_refs: j.page_refs, fields: j.result?.structuredData, raw_text: j.result?.text, created_at: j.created_at,
    applied_by: j.applied_by, applied_at: j.applied_at,
  } as ViewableScan;
}

export const SCAN_STATUS: Record<string, { label: string; cls: string }> = {
  queued: { label: 'Waiting for network', cls: 'bg-gray-100 text-gray-700' },
  reading: { label: 'Reading…', cls: 'bg-blue-100 text-blue-800' },
  ready: { label: 'Ready to confirm', cls: 'bg-amber-100 text-amber-900' },
  applied: { label: 'Confirmed', cls: 'bg-green-100 text-green-800' },
  failed: { label: 'Could not be read', cls: 'bg-red-100 text-red-800' },
  discarded: { label: 'Discarded', cls: 'bg-gray-100 text-gray-500' },
};

/** Flat "label: value" lines from extracted fields, for checking against the page. */
export function fieldLines(fields: any, prefix = ''): string[] {
  if (fields == null) return [];
  if (typeof fields !== 'object') return [`${prefix}${String(fields)}`];
  const out: string[] = [];
  for (const [k, v] of Object.entries(fields)) {
    if (k === 'confidence' || v == null || v === '') continue;
    const label = k.replace(/_/g, ' ');
    if (Array.isArray(v)) {
      v.forEach((item, i) => {
        if (item && typeof item === 'object') {
          out.push(`${label} ${i + 1}: ${Object.entries(item).filter(([, x]) => x != null && x !== '' && typeof x !== 'object').map(([a, x]) => `${a.replace(/_/g, ' ')} ${x}`).join(', ')}`);
        } else out.push(`${label} ${i + 1}: ${String(item)}`);
      });
    } else if (typeof v === 'object') {
      out.push(...fieldLines(v, `${label} — `));
    } else out.push(`${prefix}${label}: ${String(v)}`);
  }
  return out;
}

/** The page beside what was read from it, so anyone can check one against the other. */
const ScanViewer: React.FC<{ scan: ViewableScan; onClose: () => void; actions?: React.ReactNode }> = ({ scan, onClose, actions }) => {
  const [showText, setShowText] = useState(false);
  const st = SCAN_STATUS[scan.status] || SCAN_STATUS.queued;
  const lines = fieldLines(scan.fields);
  return (
    <div className="fixed inset-0 z-[70] bg-black/60 flex items-center justify-center p-2 sm:p-4" role="dialog" aria-modal="true" aria-label={`Scanned ${scan.label}`} data-testid="scan-viewer">
      <div className="bg-white rounded-xl w-full max-w-5xl max-h-[92vh] overflow-hidden flex flex-col">
        <div className="flex items-start justify-between gap-3 px-4 py-3 border-b">
          <div className="min-w-0">
            <h2 className="font-semibold text-gray-900">{scan.label}</h2>
            <p className="text-xs text-gray-600">
              {[scan.patient_name, scan.hospital_number].filter(Boolean).join(' · ')}
              {' · '}{new Date(scan.created_at).toLocaleString()}
              {scan.created_by_name ? ` · scanned by ${scan.created_by_name}` : ''}
            </p>
            <span className={`inline-block mt-1 px-2 py-0.5 rounded-full text-[11px] font-medium ${st.cls}`}>
              {st.label}{scan.status === 'applied' && scan.applied_by ? ` by ${scan.applied_by}` : ''}
            </span>
          </div>
          <button type="button" onClick={onClose} aria-label="Close" className="p-1 text-gray-500 hover:text-gray-800"><X className="w-5 h-5" /></button>
        </div>
        <div className="flex-1 overflow-y-auto grid md:grid-cols-2 gap-4 p-4">
          <div className="space-y-2">
            {scan.page_refs.map((r) => <ScanPageImage key={r} pageRef={r} className="w-full max-h-[70vh] rounded border" />)}
          </div>
          <div className="space-y-2 text-sm">
            <h3 className="font-medium text-gray-800">What was read</h3>
            {scan.status === 'queued' || scan.status === 'reading'
              ? <p className="text-gray-600">Not read yet. It will be read when the device that scanned it has a network connection.</p>
              : lines.length === 0
                ? <p className="text-gray-600">No fields were extracted.</p>
                : <ul className="space-y-1">{lines.map((l, i) => <li key={i} className="text-gray-800 break-words">{l}</li>)}</ul>}
            {scan.raw_text && (
              <div>
                <button type="button" className="text-xs text-primary-700 underline" onClick={() => setShowText((s) => !s)}>
                  {showText ? 'Hide' : 'Show'} transcribed text
                </button>
                {showText && <pre className="mt-1 whitespace-pre-wrap text-xs bg-gray-50 p-2 rounded max-h-72 overflow-y-auto">{scan.raw_text}</pre>}
              </div>
            )}
          </div>
        </div>
        {actions && <div className="border-t px-4 py-3 flex flex-wrap justify-end gap-2">{actions}</div>}
      </div>
    </div>
  );
};

export default ScanViewer;
