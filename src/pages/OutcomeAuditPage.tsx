/**
 * Outcome audit (/outcome-audit, consultants and administrators): monthly
 * activity, wound outcomes and complications from the records the app keeps
 * (api/_lib/outcomeAudit.js). Hospital numbers only — no names anywhere on
 * this page or in its PDF / Excel / CSV. The export code is loaded on demand.
 */
import { useCallback, useEffect, useState } from 'react';
import { BarChart3, Download, FileSpreadsheet, FileText, Loader2, RefreshCw } from 'lucide-react';
import toast from 'react-hot-toast';
import { loadOutcomeAudit } from '../services/trackersService';

const ym = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
const LABEL: Record<string, string> = {
  ssi: 'Surgical site infection', returnToTheatre: 'Return to theatre', graftLoss: 'Graft / flap loss',
  amputation: 'Amputation', readmission30d: '30-day readmission', deaths: 'Deaths',
};

export default function OutcomeAuditPage() {
  const now = new Date();
  const [from, setFrom] = useState(ym(new Date(now.getFullYear(), now.getMonth() - 5, 1)));
  const [to, setTo] = useState(ym(now));
  const [report, setReport] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true); setError(null);
    try { setReport(await loadOutcomeAudit(from, to)); } catch (e: any) {
      setError(e?.message || 'Could not build the audit.');
    } finally { setLoading(false); }
  }, [from, to]);
  useEffect(() => { void load(); }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const run = async (kind: 'pdf' | 'xlsx' | 'csv') => {
    if (!report) return;
    setBusy(kind);
    try {
      const m = await import('../clinical/trackers/auditExport');
      if (kind === 'pdf') await m.exportAuditPdf(report);
      else if (kind === 'xlsx') await m.exportAuditExcel(report);
      else m.exportAuditCsv(report);
    } catch {
      toast.error('Could not make the file. Check the connection and try again.');
    } finally { setBusy(null); }
  };

  const t = report?.totals;
  return (
    <div className="max-w-6xl mx-auto p-4 space-y-4" data-testid="outcome-audit-page">
      <div className="flex items-end justify-between gap-2 flex-wrap">
        <div>
          <h1 className="text-xl font-semibold text-clinical-dark flex items-center gap-2"><BarChart3 className="w-6 h-6 text-blue-600" /> Outcome audit</h1>
          <p className="text-xs text-gray-500">Activity, wound outcomes and complications from the app's records. Hospital numbers only.</p>
        </div>
        <div className="flex items-end gap-2 flex-wrap text-sm">
          <label className="flex flex-col text-xs">From<input type="month" value={from} onChange={e => setFrom(e.target.value)} className="border rounded px-2 py-1 text-sm" /></label>
          <label className="flex flex-col text-xs">To<input type="month" value={to} onChange={e => setTo(e.target.value)} className="border rounded px-2 py-1 text-sm" /></label>
          <button type="button" onClick={() => void load()} disabled={loading} className="px-3 py-1.5 rounded border flex items-center gap-1 disabled:opacity-50">
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <RefreshCw className="w-4 h-4" />} Build
          </button>
        </div>
      </div>

      {report && (
        <div className="flex gap-2 flex-wrap">
          <button type="button" onClick={() => void run('pdf')} disabled={!!busy} className="px-3 py-1.5 rounded bg-blue-600 text-white text-sm flex items-center gap-1 disabled:opacity-50">
            {busy === 'pdf' ? <Loader2 className="w-4 h-4 animate-spin" /> : <FileText className="w-4 h-4" />} PDF</button>
          <button type="button" onClick={() => void run('xlsx')} disabled={!!busy} className="px-3 py-1.5 rounded bg-green-600 text-white text-sm flex items-center gap-1 disabled:opacity-50">
            {busy === 'xlsx' ? <Loader2 className="w-4 h-4 animate-spin" /> : <FileSpreadsheet className="w-4 h-4" />} Excel</button>
          <button type="button" onClick={() => void run('csv')} disabled={!!busy} className="px-3 py-1.5 rounded border text-sm flex items-center gap-1 disabled:opacity-50">
            <Download className="w-4 h-4" /> CSV</button>
        </div>
      )}

      {error && <p className="text-sm text-red-700">{error}</p>}
      {report?.draft && <p className="text-xs rounded border border-amber-300 bg-amber-50 text-amber-900 px-2 py-1">{report.draft}</p>}
      {report?.unavailable?.length > 0 && <p className="text-xs text-gray-500">Could not read: {report.unavailable.join(', ')}.</p>}

      {report && (
        <>
          <div className="overflow-x-auto bg-white rounded border">
            <table className="min-w-full text-sm" data-testid="audit-activity">
              <thead className="bg-gray-50 text-xs text-gray-600">
                <tr>{['Month', 'Admissions', 'Operations', 'Emergency', 'Reviews', 'New wounds', 'Healed', 'SSI', 'Return to theatre', 'Graft/flap loss', 'Amputation', '30-day readmission', 'Deaths'].map(h => <th key={h} className="px-2 py-1 text-left">{h}</th>)}</tr>
              </thead>
              <tbody>
                {[...report.months, { month: 'Total', ...t }].map((r: any) => (
                  <tr key={r.month} className={r.month === 'Total' ? 'font-semibold border-t' : 'border-t'}>
                    {[r.month, r.admissions, r.operations, r.emergencyOperations, r.reviews, r.newWounds, r.healedWounds, r.ssi, r.returnToTheatre, r.graftLoss, r.amputation, r.readmission30d, r.deaths]
                      .map((v, i) => <td key={i} className="px-2 py-1">{v}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="grid gap-3 md:grid-cols-2">
            <div className="bg-white rounded border p-3 text-sm">
              <h2 className="font-semibold mb-1">Wound outcomes</h2>
              <p>Opened in the period: {report.woundOutcomes.newWounds} · healed: {report.woundOutcomes.healedWounds}</p>
              <p>Open now: {report.woundOutcomes.openNow} · open more than 12 weeks: {report.woundOutcomes.openOver12Weeks}</p>
            </div>
            <div className="bg-white rounded border p-3 text-sm">
              <h2 className="font-semibold mb-1">Rates</h2>
              <p>SSI per 100 operations: {report.rates.ssiPer100Operations ?? '—'} · return to theatre: {report.rates.returnToTheatrePer100Operations ?? '—'}</p>
              <p>30-day readmission per 100 admissions: {report.rates.readmissionPer100Admissions ?? '—'} · deaths: {report.rates.deathsPer100Admissions ?? '—'}</p>
            </div>
          </div>

          <div className="bg-white rounded border p-3">
            <h2 className="font-semibold text-sm mb-2">Complications by hospital number</h2>
            {Object.entries(report.events).every(([, v]: any) => !v.length) && <p className="text-xs text-gray-500">None recorded in the period.</p>}
            {Object.entries(report.events).map(([k, list]: any) => list.length > 0 && (
              <div key={k} className="mb-2">
                <h3 className="text-xs font-semibold text-gray-700">{LABEL[k] || k} ({list.length})</h3>
                <ul className="text-xs text-gray-700 flex flex-wrap gap-x-4">
                  {list.map((e: any, i: number) => <li key={i}>{e.date} · {e.hospitalNumber} · {e.source}</li>)}
                </ul>
              </div>
            ))}
          </div>

          <details className="bg-white rounded border p-3 text-xs">
            <summary className="cursor-pointer font-semibold">What is counted (draft definitions)</summary>
            <dl className="mt-2 space-y-1">
              {Object.entries(report.definitions).map(([k, v]: any) => <div key={k}><dt className="font-medium inline">{LABEL[k] || k}: </dt><dd className="inline">{v}</dd></div>)}
            </dl>
          </details>
        </>
      )}
    </div>
  );
}
