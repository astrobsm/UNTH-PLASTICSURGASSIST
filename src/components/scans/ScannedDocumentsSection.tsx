import React, { useCallback, useEffect, useState } from 'react';
import { Loader2, RefreshCw } from 'lucide-react';
import { apiClient } from '../../services/apiClient';
import { useScanJobs } from '../../hooks/useScanJobs';
import { patientKeyOf } from '../../services/scanQueue';
import ScanViewer, { SCAN_STATUS, type ViewableScan } from './ScanViewer';

/**
 * Every document scanned for this patient, from any device: the page and what
 * was read from it, so a colleague can check one against the other. Scans
 * still only on this device (not yet sent) are shown too, marked as such.
 */
const ScannedDocumentsSection: React.FC<{ hospitalNumber: string; patientName?: string }> = ({ hospitalNumber, patientName }) => {
  const [remote, setRemote] = useState<ViewableScan[]>([]);
  const [loading, setLoading] = useState(true);
  const [offline, setOffline] = useState(false);
  const [viewing, setViewing] = useState<ViewableScan | null>(null);
  const local = useScanJobs({ patientKey: patientKeyOf({ hospitalNumber, name: patientName }) });

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const r = await apiClient.get<{ documents: ViewableScan[] }>(`/scan-documents?hospital_number=${encodeURIComponent(hospitalNumber)}`, { freshRead: true } as any);
      setRemote(Array.isArray(r?.documents) ? r.documents : []);
      setOffline(false);
    } catch {
      setOffline(true);
    } finally {
      setLoading(false);
    }
  }, [hospitalNumber]);
  useEffect(() => { void load(); }, [load]);

  const remoteIds = new Set(remote.map((d) => d.id));
  const localOnly: (ViewableScan & { localOnly: true })[] = local
    .filter((j) => !remoteIds.has(j.id) && j.status !== 'discarded')
    .map((j) => ({
      id: j.id, label: j.label, status: j.status, patient_name: j.patient_name, hospital_number: j.hospital_number,
      page_refs: j.page_refs, fields: j.result?.structuredData, raw_text: j.result?.text, created_at: j.created_at,
      applied_by: j.applied_by, applied_at: j.applied_at, localOnly: true as const,
    }));
  const rows: (ViewableScan & { localOnly?: boolean })[] = [...localOnly, ...remote]
    .sort((a, b) => b.created_at.localeCompare(a.created_at));

  return (
    <div className="space-y-3" data-testid="scanned-documents">
      <div className="flex items-center justify-between gap-2">
        <p className="text-xs text-gray-600">Scans from every device. Open one to see the page beside what was read from it.</p>
        <button type="button" onClick={() => void load()} className="p-1.5 text-gray-600 hover:text-gray-900" aria-label="Refresh"><RefreshCw className="w-4 h-4" /></button>
      </div>
      {offline && <p className="text-xs text-amber-800">No network: showing only scans held on this device.</p>}
      {loading && rows.length === 0 ? (
        <p className="text-sm text-gray-500 flex items-center gap-2"><Loader2 className="w-4 h-4 animate-spin" /> Loading…</p>
      ) : rows.length === 0 ? (
        <p className="text-sm text-gray-500">No documents have been scanned for this patient.</p>
      ) : (
        <ul className="divide-y divide-gray-100 rounded-lg border border-gray-100">
          {rows.map((d) => {
            const st = SCAN_STATUS[d.status] || SCAN_STATUS.queued;
            return (
              <li key={d.id}>
                <button type="button" onClick={() => setViewing(d)} className="w-full text-left px-3 py-2 flex items-start justify-between gap-3 hover:bg-gray-50" data-testid="scanned-document">
                  <span className="min-w-0">
                    <span className="block text-sm font-medium text-gray-800">{d.label}</span>
                    <span className="block text-xs text-gray-500">
                      {new Date(d.created_at).toLocaleString()}
                      {d.created_by_name ? ` · ${d.created_by_name}` : ''}
                      {d.localOnly ? ' · only on this device so far' : ''}
                    </span>
                  </span>
                  <span className={`shrink-0 px-2 py-0.5 rounded-full text-[11px] ${st.cls}`}>{st.label}</span>
                </button>
              </li>
            );
          })}
        </ul>
      )}
      {viewing && <ScanViewer scan={viewing} onClose={() => setViewing(null)} />}
    </div>
  );
};

export default ScannedDocumentsSection;
