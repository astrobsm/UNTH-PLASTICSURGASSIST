/**
 * "Reviews awaiting approval" on the dashboard of everyone who can approve
 * (consultants and the other sign roles, admins) — owner, 30 Dec 2026.
 *
 * Lists every review a staff member submitted for approval (status
 * pending_review), oldest first. Tapping one opens the patient's page with
 * that review open, where it is approved and signed as before; or Approve /
 * Return it from here (ReviewApprovalActions). The full queue, with nutrition,
 * scribe plans and discharge summaries, is on /approvals. Renders nothing for
 * staff who cannot approve, or when the queue is empty.
 */
import React, { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ClipboardCheck, ChevronRight } from 'lucide-react';
import { clinicalEncounterService, type PendingReview } from '../services/clinicalEncounterService';
import { REVIEW_KINDS } from '../clinical/templates/types';
import { CONDITION_BY_ID } from '../clinical/conditions';
import ReviewApprovalActions from './ReviewApprovalActions';

const fmt = (d?: string | null) => (d ? new Date(d).toLocaleString([], { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }) : '');
const HOUR = 3600000;

export const reviewTitle = (r: PendingReview): string =>
  (r.encounter_type === 'condition_review' && r.procedure_id && CONDITION_BY_ID[r.procedure_id]?.title)
  || r.title
  || (r.encounter_type === 'initial' ? 'Initial clerking' : r.encounter_type === 'follow_up' ? 'Follow-up encounter' : REVIEW_KINDS.find(k => k.kind === r.encounter_type)?.label)
  || r.encounter_type.replace(/_/g, ' ');

/** Where the review opens: its condition section for a condition review, else the encounters list. */
export const reviewLink = (r: PendingReview): string =>
  `/patients/${encodeURIComponent(r.patient_id)}?${r.encounter_type === 'condition_review' && r.procedure_id ? `section=${encodeURIComponent(`condition:${r.procedure_id}`)}&` : ''}review=${r.id}`;

const PendingReviewsCard: React.FC = () => {
  const [reviews, setReviews] = useState<PendingReview[] | null>(null);

  const load = useCallback(async () => {
    try {
      const r = await clinicalEncounterService.pending();
      setReviews(r.can_sign ? r.reviews || [] : []);
    } catch { /* offline: keep what was shown */ }
  }, []);

  useEffect(() => {
    load();
    const timer = setInterval(load, 60000);
    return () => clearInterval(timer);
  }, [load]);

  if (!reviews || !reviews.length) return null;
  const old = reviews.filter(r => Date.now() - new Date(r.submitted_at || r.updated_at || 0).getTime() > 24 * HOUR).length;

  return (
    <div className={`card p-4 sm:p-6 border-2 ${old ? 'border-amber-300' : 'border-gray-200'}`} data-testid="pending-reviews-card">
      <h3 className="text-base sm:text-lg font-semibold text-clinical-dark flex items-center gap-2 mb-1">
        <ClipboardCheck className="h-5 w-5 text-amber-600" />
        Reviews awaiting approval
        <span className="ml-1 px-2 py-0.5 rounded-full bg-amber-600 text-white text-xs font-bold">{reviews.length}</span>
      </h3>
      <p className="text-[11px] text-gray-500">
        Submitted by your team — open one to read it, then approve and sign; or approve / return it here.{old ? ` ${old} waiting more than a day.` : ''}{' '}
        <Link to="/approvals" className="text-primary-700 hover:underline" data-testid="all-approvals-link">All approvals</Link>
      </p>
      <ul className="divide-y divide-gray-100 mt-1">
        {reviews.slice(0, 20).map(r => {
          const name = [r.first_name, r.last_name].filter(Boolean).join(' ') || 'Patient';
          const waiting = Date.now() - new Date(r.submitted_at || r.updated_at || 0).getTime() > 24 * HOUR;
          return (
            <li key={r.id} className="py-1">
              <Link to={reviewLink(r)} className="w-full text-left py-2 px-1 flex items-center gap-2 hover:bg-primary-50/50 rounded" data-testid={`pending-review-${r.id}`}>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-medium text-clinical-dark">{name}</span>
                    {r.hospital_number && <span className="text-xs text-gray-500">{r.hospital_number}</span>}
                    <span className="text-xs text-gray-700">{reviewTitle(r)}</span>
                    {waiting && <span className="px-2 py-0.5 rounded-full text-[11px] font-medium bg-amber-100 text-amber-800">Over a day</span>}
                  </div>
                  <p className="text-[11px] text-gray-500">
                    By {r.created_by_name || 'staff'}{r.created_by_role ? ` (${r.created_by_role.replace(/_/g, ' ')})` : ''} · submitted {fmt(r.submitted_at || r.updated_at)}
                  </p>
                </div>
                <ChevronRight className="h-4 w-4 text-gray-400 flex-shrink-0" />
              </Link>
              <div className="px-1">
                <ReviewApprovalActions review={r} label={`${reviewTitle(r)} — ${name}`} onDone={(id) => setReviews(rs => (rs || []).filter(x => x.id !== id))} />
              </div>
            </li>
          );
        })}
      </ul>
      {reviews.length > 20 && <p className="text-[11px] text-gray-500 mt-1">and {reviews.length - 20} more</p>}
    </div>
  );
};

export default PendingReviewsCard;
