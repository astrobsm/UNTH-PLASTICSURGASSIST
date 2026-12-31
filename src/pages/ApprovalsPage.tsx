/**
 * Approvals — one queue of everything waiting for approval (owner, 30 Dec 2026):
 * clinical reviews, nutrition assessments and meal plans, scribe treatment
 * plans and discharge summaries. Oldest first. Each row opens the record where
 * it is approved today; clinical reviews and discharge summaries can also be
 * approved or sent back here.
 * Each queue is shown only to those who can approve it (services/approvalsService).
 * Nutrition assessments, meal plans and scribe plans can also be approved here
 * (nutrition records sent back with a reason, scribe plans edited before approving
 * or rejected); a "Turnaround" tab (admins, consultants) shows how
 * long approvals took.
 */
import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ClipboardCheck, ExternalLink, Loader2, RefreshCw } from 'lucide-react';
import { useAuthStore } from '../store/authStore';
import {
  loadApprovalQueues, waitingLabel, waitedMs, APPROVAL_KIND_LABEL, TURNAROUND_ROLES,
  type ApprovalItem, type ApprovalKind, type ApprovalQueues,
} from '../services/approvalsService';
import { reviewLink, reviewTitle } from '../components/PendingReviewsCard';
import ReviewApprovalActions from '../components/ReviewApprovalActions';
import DischargeApprovalActions from '../components/DischargeApprovalActions';
import { NutritionApprovalActions, ScribePlanApprovalActions } from '../components/QueueApprovalActions';
import ApprovalTurnaround from '../components/ApprovalTurnaround';

const DAY = 24 * 3600000;
const KIND_TONE: Record<ApprovalKind, string> = {
  review: 'bg-amber-100 text-amber-800',
  nutrition_assessment: 'bg-emerald-100 text-emerald-800',
  meal_plan: 'bg-emerald-100 text-emerald-800',
  scribe_plan: 'bg-sky-100 text-sky-800',
  discharge_summary: 'bg-violet-100 text-violet-800',
};
const FAILED_LABEL: Record<ApprovalKind, string> = { ...APPROVAL_KIND_LABEL, nutrition_assessment: 'Nutrition' };

export default function ApprovalsPage() {
  const { user } = useAuthStore();
  const role = (user as any)?.role as string | undefined;
  const [data, setData] = useState<ApprovalQueues | null>(null);
  const [loading, setLoading] = useState(false);
  const [filter, setFilter] = useState<'all' | ApprovalKind>('all');
  const [tab, setTab] = useState<'waiting' | 'turnaround'>('waiting');
  const canSeeTurnaround = TURNAROUND_ROLES.includes(String(role || ''));

  const load = useCallback(async () => {
    setLoading(true);
    try {
      setData(await loadApprovalQueues({ role, reviewTitle, reviewLink }));
    } finally {
      setLoading(false);
    }
  }, [role]);

  useEffect(() => { void load(); }, [load]);

  const items = data?.items || [];
  const counts = useMemo(() => {
    const c: Partial<Record<ApprovalKind, number>> = {};
    for (const i of items) c[i.kind] = (c[i.kind] || 0) + 1;
    return c;
  }, [items]);
  const shown = filter === 'all' ? items : items.filter(i => i.kind === filter);
  // Each action announces the change itself (the menu badge refreshes), so here only the row goes.
  const remove = (key: string) => setData(d => (d ? { ...d, items: d.items.filter(i => i.key !== key) } : d));

  return (
    <div className="max-w-5xl mx-auto p-4 space-y-4" data-testid="approvals-page">
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <div>
          <h1 className="text-xl font-semibold text-clinical-dark flex items-center gap-2">
            <ClipboardCheck className="w-6 h-6 text-amber-600" /> Approvals
          </h1>
          <p className="text-xs text-gray-500">Everything waiting for you to approve, oldest first.</p>
        </div>
        {tab === 'waiting' && (
          <button type="button" onClick={() => void load()} disabled={loading} className="px-3 py-1.5 rounded border text-sm flex items-center gap-1 disabled:opacity-50">
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <RefreshCw className="w-4 h-4" />} Refresh
          </button>
        )}
      </div>

      {canSeeTurnaround && (
        <div className="flex gap-1 border-b text-sm" role="tablist">
          {(['waiting', 'turnaround'] as const).map(t => (
            <button key={t} type="button" role="tab" aria-selected={tab === t} onClick={() => setTab(t)} data-testid={`approvals-tab-${t}`}
              className={`px-3 py-1.5 -mb-px border-b-2 ${tab === t ? 'border-amber-600 text-clinical-dark font-medium' : 'border-transparent text-gray-500'}`}>
              {t === 'waiting' ? 'Waiting' : 'Turnaround'}
            </button>
          ))}
        </div>
      )}

      {tab === 'turnaround' && canSeeTurnaround ? <ApprovalTurnaround /> : (<>
      {items.length > 0 && (
        <div className="flex gap-2 flex-wrap text-xs">
          <button type="button" onClick={() => setFilter('all')} className={`px-2.5 py-1 rounded-full border ${filter === 'all' ? 'bg-gray-800 text-white' : ''}`}>All ({items.length})</button>
          {(Object.keys(APPROVAL_KIND_LABEL) as ApprovalKind[]).filter(k => counts[k]).map(k => (
            <button key={k} type="button" onClick={() => setFilter(k)} className={`px-2.5 py-1 rounded-full border ${filter === k ? 'bg-gray-800 text-white' : ''}`}>
              {APPROVAL_KIND_LABEL[k]} ({counts[k]})
            </button>
          ))}
        </div>
      )}

      {data && data.failed.length > 0 && (
        <p className="text-xs text-amber-800 bg-amber-50 border border-amber-200 rounded p-2" data-testid="approvals-failed">
          Could not load: {data.failed.map(k => FAILED_LABEL[k]).join(', ')}. Those may still have items waiting — refresh when back online.
        </p>
      )}

      {!data ? (
        <div className="flex items-center gap-2 text-sm text-gray-500"><Loader2 className="w-4 h-4 animate-spin" /> Loading…</div>
      ) : shown.length === 0 ? (
        <div className="card p-6 text-center text-sm text-gray-500" data-testid="approvals-empty">Nothing is waiting for your approval.</div>
      ) : (
        <div className="card divide-y divide-gray-100">
          {shown.map((i: ApprovalItem) => {
            const old = waitedMs(i.waitingSince) > DAY;
            return (
              <div key={i.key} className="p-3 flex flex-col sm:flex-row sm:items-start gap-2" data-testid={`approval-${i.key}`}>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className={`px-2 py-0.5 rounded-full text-[11px] font-medium ${KIND_TONE[i.kind]}`}>{APPROVAL_KIND_LABEL[i.kind]}</span>
                    <span className="font-medium text-clinical-dark">{i.patientName}</span>
                    {i.hospitalNumber && <span className="text-xs text-gray-500">{i.hospitalNumber}</span>}
                  </div>
                  <div className="text-sm text-gray-800 mt-0.5">{i.title}</div>
                  <p className="text-[11px] text-gray-500">
                    By {i.submitter || 'staff'}{i.submitterRole ? ` (${i.submitterRole.replace(/_/g, ' ')})` : ''} ·{' '}
                    <span className={old ? 'text-amber-700 font-medium' : ''}>waiting {waitingLabel(i.waitingSince)}</span>
                  </p>
                  {i.review && (
                    <ReviewApprovalActions review={i.review} label={`${i.title} — ${i.patientName}`} onDone={() => remove(i.key)} />
                  )}
                  {i.dischargeSummaryId != null && (
                    <DischargeApprovalActions summaryId={i.dischargeSummaryId} label={`${i.title} — ${i.patientName}`} preparedBy={i.submitter} onDone={() => remove(i.key)} />
                  )}
                  {i.nutrition && (
                    <NutritionApprovalActions item={i.nutrition} label={`${i.title} — ${i.patientName}`} author={i.submitter} onDone={() => remove(i.key)} />
                  )}
                  {i.scribePlanId != null && (
                    <ScribePlanApprovalActions planId={i.scribePlanId} plan={i.scribePlan} label={`${i.title} — ${i.patientName}`} author={i.submitter} onDone={() => remove(i.key)} />
                  )}
                </div>
                <Link to={i.openHref} className="text-sm text-primary-700 hover:underline flex items-center gap-1 flex-shrink-0" data-testid={`open-${i.key}`}>
                  Open <ExternalLink className="w-3.5 h-3.5" />
                </Link>
              </div>
            );
          })}
        </div>
      )}
      </>)}
    </div>
  );
}
