/**
 * Consultants / admins: every burn chart that could hold the old photo
 * "AI Burn Expert" RANDOM regions (saved 28 Dec 2025 – 30 Dec 2026), with a
 * "Checked — chart correct" / "Needs re-charting" mark per chart.
 *
 * Two sources, because the regions were never on the server:
 *   - the server list (/api/burn-chart-review?action=list): every burn admission
 *     synced in the window — TBSA total only;
 *   - this device (Dexie burn_patients): the saved regions themselves, so the
 *     decimal-% fingerprint of the photo step can be shown.
 * Marks are recorded in the clinical audit trail (no schema change).
 */
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { AlertTriangle, CheckCircle, RefreshCw, XCircle } from 'lucide-react';
import { apiClient } from '../../services/apiClient';
import { db } from '../../db/database';
import {
  BurnReview, BurnReviewMark, REVIEW_MARK_LABEL, RANDOM_WINDOW_START, RANDOM_WINDOW_END,
  chartRisk, savedAtOf, DeviceBurnRecord,
} from '../../utils/burnChartReview';

interface ServerChart {
  server_id: number | string;
  key: string;
  patient_id: string | number | null;
  hospital_number: string | null;
  patient_name: string | null;
  id_only_match: { hospital_number: string; name: string | null } | null;
  admission_date: string | null;
  saved_at: string | null;
  saved_by: string | null;
  tbsa: number | null;
  regions: { percentBurned?: number }[] | null;
  review: BurnReview | null;
}

interface Row {
  key: string;
  patientId: string;
  hospitalNumber: string | null;
  patientName: string | null;
  idOnlyMatch: ServerChart['id_only_match'];
  savedAt: Date | null;
  savedBy: string | null;
  tbsa: number | null;
  onServer: boolean;
  onDevice: boolean;
  regionCount: number | null;
  decimalRegionCount: number | null;
  review: BurnReview | null;
}

const fmt = (d: Date | null) => (d ? d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) : '—');

export const BurnChartReviewPanel: React.FC = () => {
  const [server, setServer] = useState<ServerChart[] | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);
  const [marks, setMarks] = useState<Record<string, BurnReview>>({});
  const [device, setDevice] = useState<(DeviceBurnRecord & { _hn?: string | null; _name?: string | null })[]>([]);
  const [loading, setLoading] = useState(true);
  const [busyKey, setBusyKey] = useState<string | null>(null);
  const [notes, setNotes] = useState<Record<string, string>>({});
  const [markError, setMarkError] = useState<string | null>(null);
  const [filter, setFilter] = useState<'open' | 'all'>('open');

  const load = useCallback(async () => {
    setLoading(true);
    setServerError(null);
    try {
      const all = (await db.burn_patients.toArray()) as DeviceBurnRecord[];
      const inWindow = all.filter((r) => chartRisk(r).atRisk);
      const withPatient = await Promise.all(inWindow.map(async (r) => {
        const pid = String(r.patient_id ?? r.patientId ?? '');
        // The burn form stored the hospital number as patient_id.
        const p = pid ? await db.patients.where('hospital_number').equals(pid).first().catch(() => undefined) : undefined;
        return { ...r, _hn: p?.hospital_number ?? (pid || null), _name: p ? `${p.first_name || ''} ${p.last_name || ''}`.trim() : null };
      }));
      setDevice(withPatient);
    } catch {
      setDevice([]);
    }
    try {
      const r = await apiClient.get<{ charts: ServerChart[]; marks: Record<string, BurnReview> }>(
        '/burn-chart-review?action=list', { freshRead: true },
      );
      setServer(r.charts || []);
      setMarks(r.marks || {});
    } catch (e: any) {
      setServer(null);
      setServerError(e?.message || 'The server list could not be loaded (offline?). Showing this device only.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { void load(); }, [load]);

  const rows: Row[] = useMemo(() => {
    const byKey = new Map<string, Row>();
    for (const c of server || []) {
      byKey.set(c.key, {
        key: c.key,
        patientId: String(c.patient_id ?? ''),
        hospitalNumber: c.hospital_number,
        patientName: c.patient_name,
        idOnlyMatch: c.id_only_match,
        savedAt: c.saved_at ? new Date(c.saved_at) : null,
        savedBy: c.saved_by,
        tbsa: c.tbsa,
        onServer: true,
        onDevice: false,
        regionCount: c.regions ? c.regions.length : null,
        decimalRegionCount: c.regions ? c.regions.filter((x) => Number.isFinite(Number(x.percentBurned)) && !Number.isInteger(Number(x.percentBurned))).length : null,
        review: marks[c.key] || c.review || null,
      });
    }
    for (const d of device) {
      const risk = chartRisk(d);
      const existing = byKey.get(risk.key);
      const regions = d.tbsaAssessment?.regions;
      const merged: Row = {
        key: risk.key,
        patientId: String(d.patient_id ?? d.patientId ?? ''),
        hospitalNumber: existing?.hospitalNumber || d._hn || null,
        patientName: existing?.patientName || d._name || null,
        idOnlyMatch: existing?.idOnlyMatch || null,
        savedAt: savedAtOf(d) || existing?.savedAt || null,
        savedBy: d.tbsaAssessment?.assessedBy || existing?.savedBy || null,
        tbsa: d.tbsaAssessment?.totalTBSA ?? d.tbsa_percentage ?? existing?.tbsa ?? null,
        onServer: !!existing,
        onDevice: true,
        regionCount: Array.isArray(regions) ? regions.length : null,
        decimalRegionCount: risk.decimalRegionCount,
        review: marks[risk.key] || existing?.review || null,
      };
      byKey.set(risk.key, merged);
    }
    return [...byKey.values()].sort((a, b) => {
      const la = a.decimalRegionCount ? 1 : 0, lb = b.decimalRegionCount ? 1 : 0;
      if (la !== lb) return lb - la;
      return (b.savedAt?.getTime() || 0) - (a.savedAt?.getTime() || 0);
    });
  }, [server, device, marks]);

  const shown = filter === 'all' ? rows : rows.filter((r) => r.review?.mark !== 'checked_correct');

  const mark = async (row: Row, m: BurnReviewMark) => {
    setBusyKey(row.key);
    setMarkError(null);
    try {
      const r = await apiClient.post<{ review: BurnReview }>('/burn-chart-review?action=mark', {
        key: row.key, patient_id: row.patientId, mark: m, note: notes[row.key] || null, tbsa: row.tbsa,
      });
      if (!r?.review) throw new Error('The server did not confirm the mark.');
      setMarks((prev) => ({ ...prev, [row.key]: r.review }));
    } catch (e: any) {
      setMarkError(`Not recorded: ${e?.message || 'the mark could not be saved'}. You must be online.`);
    } finally {
      setBusyKey(null);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow p-4 sm:p-6 space-y-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
            <AlertTriangle className="h-5 w-5 text-red-600" /> Burn charts to re-check
          </h2>
          <p className="text-sm text-gray-600 mt-1">
            From {RANDOM_WINDOW_START} until it was removed on 30 Dec 2026, the burn admission form had a photo
            &quot;AI Burn Expert&quot; that did not read the photo: it put <b>randomly chosen</b> body regions, percentages
            and depths on the Lund–Browder map when &quot;Apply to TBSA Map&quot; was pressed. Nothing recorded whether it
            was used, so every burn admission saved before {RANDOM_WINDOW_END} is listed. The TBSA, Baux/ABSI scores and
            fluid plan on those charts may be wrong. Re-examine the patient (or the first photos) and re-chart if needed.
          </p>
          <p className="text-xs text-gray-500 mt-1">
            &quot;Photo pattern&quot; = the chart has region percentages with decimals. The sliders only give whole numbers,
            so those almost certainly came from the random step. Regions are only on the device that saved the chart; the
            server holds the TBSA total only.
          </p>
        </div>
        <button onClick={() => void load()} className="p-2 rounded-lg border hover:bg-gray-50" title="Reload">
          <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
        </button>
      </div>

      {serverError && <div className="text-sm bg-yellow-50 border border-yellow-200 text-yellow-800 rounded p-2">{serverError}</div>}
      {markError && <div className="text-sm bg-red-50 border border-red-200 text-red-800 rounded p-2">{markError}</div>}

      <div className="flex gap-2 text-sm">
        <button onClick={() => setFilter('open')} className={`px-3 py-1 rounded-full border ${filter === 'open' ? 'bg-gray-900 text-white' : ''}`}>Not yet checked ({rows.filter((r) => r.review?.mark !== 'checked_correct').length})</button>
        <button onClick={() => setFilter('all')} className={`px-3 py-1 rounded-full border ${filter === 'all' ? 'bg-gray-900 text-white' : ''}`}>All ({rows.length})</button>
      </div>

      {loading ? (
        <p className="text-sm text-gray-500">Loading…</p>
      ) : shown.length === 0 ? (
        <p className="text-sm text-gray-500">{rows.length === 0 ? 'No burn charts were saved in that period (server and this device).' : 'Every listed chart has been checked.'}</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead>
              <tr className="text-left text-gray-500 border-b">
                <th className="py-2 pr-3">Hospital no.</th>
                <th className="py-2 pr-3">Saved</th>
                <th className="py-2 pr-3">Saved by</th>
                <th className="py-2 pr-3">TBSA</th>
                <th className="py-2 pr-3">Regions</th>
                <th className="py-2 pr-3">Review</th>
              </tr>
            </thead>
            <tbody>
              {shown.map((r) => (
                <tr key={r.key} className="border-b align-top">
                  <td className="py-2 pr-3">
                    <div className="font-medium">{r.hospitalNumber || r.patientId || '—'}</div>
                    {r.patientName && <div className="text-xs text-gray-500">{r.patientName}</div>}
                    {r.idOnlyMatch && (
                      <div className="text-xs text-red-700">
                        Server row may be linked to another patient ({r.idOnlyMatch.hospital_number}) — check
                      </div>
                    )}
                    <div className="text-[10px] text-gray-400">{r.onServer ? 'server' : ''}{r.onServer && r.onDevice ? ' + ' : ''}{r.onDevice ? 'this device' : ''}</div>
                  </td>
                  <td className="py-2 pr-3 whitespace-nowrap">{fmt(r.savedAt)}</td>
                  <td className="py-2 pr-3">{r.savedBy || <span className="text-gray-400">not recorded</span>}</td>
                  <td className="py-2 pr-3">{r.tbsa != null ? `${r.tbsa}%` : '—'}</td>
                  <td className="py-2 pr-3">
                    {r.regionCount == null ? (
                      <span className="text-gray-400">not on this device</span>
                    ) : r.decimalRegionCount ? (
                      <span className="text-red-700 font-medium">Photo pattern: {r.decimalRegionCount} of {r.regionCount}</span>
                    ) : (
                      <span>{r.regionCount} region{r.regionCount === 1 ? '' : 's'}, whole numbers</span>
                    )}
                  </td>
                  <td className="py-2 pr-3 min-w-[16rem]">
                    {r.review && (
                      <div className={`text-xs mb-1 flex items-center gap-1 ${r.review.mark === 'checked_correct' ? 'text-green-700' : 'text-red-700'}`}>
                        {r.review.mark === 'checked_correct' ? <CheckCircle className="h-3 w-3" /> : <XCircle className="h-3 w-3" />}
                        {REVIEW_MARK_LABEL[r.review.mark]} — {r.review.by || 'unknown'}{r.review.at ? `, ${fmt(new Date(r.review.at))}` : ''}
                        {r.review.note ? ` (${r.review.note})` : ''}
                      </div>
                    )}
                    <input
                      value={notes[r.key] || ''}
                      onChange={(e) => setNotes((n) => ({ ...n, [r.key]: e.target.value }))}
                      placeholder="Note (optional)"
                      className="w-full border rounded px-2 py-1 text-xs mb-1"
                    />
                    <div className="flex gap-1">
                      <button disabled={busyKey === r.key} onClick={() => void mark(r, 'checked_correct')}
                        className="px-2 py-1 text-xs rounded bg-green-600 text-white disabled:opacity-50">Checked — chart correct</button>
                      <button disabled={busyKey === r.key} onClick={() => void mark(r, 'needs_recharting')}
                        className="px-2 py-1 text-xs rounded bg-red-600 text-white disabled:opacity-50">Needs re-charting</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default BurnChartReviewPanel;
