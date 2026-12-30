/**
 * Approval turnaround (owner, 30 Dec 2026): how long items waited from
 * submission to approval over the last 30 or 90 days — median and longest, by
 * type and by approver. Read-only; admins, super_admin and consultants.
 *
 * Clinical reviews and scribe plans are timed from submission. Discharge
 * summaries and nutrition records keep no submit time, so they are timed from
 * when they were written. Items the author approved themselves are left out.
 */
import { useEffect, useState } from 'react';
import { Loader2 } from 'lucide-react';
import {
  fetchApprovalTurnaround, durationLabel, APPROVAL_KIND_LABEL, type ApprovalKind, type ApprovalTurnaround as Report,
} from '../services/approvalsService';

const PERIODS = [30, 90] as const;
const kindLabel = (k: string) => APPROVAL_KIND_LABEL[k as ApprovalKind] || k.replace(/_/g, ' ');

export default function ApprovalTurnaround() {
  const [days, setDays] = useState<number>(30);
  const [data, setData] = useState<Report | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let live = true;
    setLoading(true); setError(null);
    fetchApprovalTurnaround(days)
      .then(r => { if (live) setData(r); })
      .catch((e: any) => { if (live) { setData(null); setError(e?.data?.error || e?.message || 'Could not load the report'); } })
      .finally(() => { if (live) setLoading(false); });
    return () => { live = false; };
  }, [days]);

  const table = (title: string, rows: { key: string; label: string; n: number; median_secs: number | null; max_secs: number | null }[], testId: string) => (
    <div className="card overflow-x-auto" data-testid={testId}>
      <h3 className="px-3 pt-3 text-sm font-semibold text-clinical-dark">{title}</h3>
      {rows.length === 0 ? (
        <p className="p-3 text-sm text-gray-500">Nothing approved in this period.</p>
      ) : (
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-[11px] uppercase text-gray-500">
              <th className="px-3 py-2 font-medium">{title === 'By type' ? 'Type' : 'Approver'}</th>
              <th className="px-3 py-2 font-medium text-right">Approved</th>
              <th className="px-3 py-2 font-medium text-right">Median wait</th>
              <th className="px-3 py-2 font-medium text-right">Longest wait</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {rows.map(r => (
              <tr key={r.key} data-testid={`${testId}-${r.key}`}>
                <td className="px-3 py-2">{r.label}</td>
                <td className="px-3 py-2 text-right">{r.n}</td>
                <td className="px-3 py-2 text-right">{durationLabel(r.median_secs)}</td>
                <td className="px-3 py-2 text-right">{durationLabel(r.max_secs)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );

  return (
    <div className="space-y-3" data-testid="approval-turnaround">
      <div className="flex items-center gap-2 flex-wrap text-xs">
        <span className="text-gray-600">Approved in the last</span>
        {PERIODS.map(p => (
          <button key={p} type="button" onClick={() => setDays(p)} data-testid={`turnaround-${p}`}
            className={`px-2.5 py-1 rounded-full border ${days === p ? 'bg-gray-800 text-white' : ''}`}>{p} days</button>
        ))}
        {loading && <Loader2 className="w-4 h-4 animate-spin text-gray-500" />}
      </div>
      {error && <p className="text-xs text-red-800 bg-red-50 border border-red-200 rounded p-2" data-testid="turnaround-error">{error}</p>}
      {data && (
        <>
          <div className="card p-3 text-sm" data-testid="turnaround-overall">
            {data.all
              ? <>Overall: <b>{data.all.n}</b> approved · median wait <b>{durationLabel(data.all.median_secs)}</b> · longest <b>{durationLabel(data.all.max_secs)}</b></>
              : 'Nothing was approved by someone other than its author in this period.'}
          </div>
          {table('By type', data.by_type.map(r => ({ ...r, key: r.kind, label: kindLabel(r.kind) })), 'turnaround-type')}
          {table('By approver', data.by_approver.map(r => ({ ...r, key: r.approver_id, label: r.approver_name })), 'turnaround-approver')}
          <p className="text-[11px] text-gray-500">
            Clinical reviews and scribe plans are timed from submission to approval. Discharge summaries and nutrition records keep no
            submission time, so they are timed from when they were written. Items approved by their own author are not counted.
          </p>
        </>
      )}
    </div>
  );
}
