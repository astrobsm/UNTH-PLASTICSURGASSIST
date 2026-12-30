/**
 * Approve or Return a clinical review straight from the approval queue (the
 * dashboard card and /approvals) — owner, 30 Dec 2026.
 *
 *   Approve: the same server action as "Approve & sign" on the review
 *            (POST ?action=sign, version-checked), after a confirm that says
 *            plainly it signs the review unread.
 *   Return:  a required comment; the review goes back to its author as a draft
 *            (POST ?action=return) and the comment lands in the author's
 *            "For your action" inbox, with an app push.
 */
import React, { useState } from 'react';
import toast from 'react-hot-toast';
import { CheckCircle2, Loader2, Undo2 } from 'lucide-react';
import { clinicalEncounterService, type PendingReview } from '../services/clinicalEncounterService';
import { announceApprovalsChanged } from '../services/approvalsService';

const errText = (e: any, fallback: string) => e?.data?.error || e?.response?.data?.error || e?.message || fallback;

export const APPROVE_CONFIRM_TEXT = 'Approve and sign without opening it? Your name goes on it as the approver.';

const ReviewApprovalActions: React.FC<{ review: PendingReview; label: string; onDone: (id: number, outcome: 'approved' | 'returned') => void }> = ({ review, label, onDone }) => {
  const [busy, setBusy] = useState<'approve' | 'return' | null>(null);
  const [returning, setReturning] = useState(false);
  const [comment, setComment] = useState('');
  const version = review.version;

  if (version == null) return null;

  const approve = async () => {
    if (!window.confirm(`${APPROVE_CONFIRM_TEXT}\n\n${label}`)) return;
    setBusy('approve');
    try {
      await clinicalEncounterService.submit(review.id, version, true);
      toast.success('Review approved and signed');
      announceApprovalsChanged();
      onDone(review.id, 'approved');
    } catch (e) {
      toast.error(errText(e, 'Could not approve it — open the review and try again'));
    } finally {
      setBusy(null);
    }
  };

  const sendBack = async () => {
    const text = comment.trim();
    if (text.length < 3) { toast.error('Say what needs changing before returning it'); return; }
    setBusy('return');
    try {
      await clinicalEncounterService.returnToAuthor(review.id, version, text);
      toast.success(`Returned to ${review.created_by_name || 'the author'}`);
      setReturning(false); setComment('');
      announceApprovalsChanged();
      onDone(review.id, 'returned');
    } catch (e) {
      toast.error(errText(e, 'Could not return it — try again'));
    } finally {
      setBusy(null);
    }
  };

  return (
    <div className="mt-1" data-testid={`review-actions-${review.id}`}>
      <div className="flex items-center gap-2">
        <button type="button" disabled={!!busy} onClick={approve} data-testid={`approve-review-${review.id}`}
          className="px-2.5 py-1 rounded bg-green-600 text-white text-xs font-medium flex items-center gap-1 disabled:opacity-50">
          {busy === 'approve' ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <CheckCircle2 className="w-3.5 h-3.5" />} Approve
        </button>
        <button type="button" disabled={!!busy} onClick={() => setReturning(v => !v)} data-testid={`return-review-${review.id}`}
          className="px-2.5 py-1 rounded border border-amber-600 text-amber-700 text-xs font-medium flex items-center gap-1 disabled:opacity-50">
          <Undo2 className="w-3.5 h-3.5" /> Return
        </button>
      </div>
      {returning && (
        <div className="mt-2 space-y-1">
          <label className="block text-[11px] text-gray-600" htmlFor={`return-comment-${review.id}`}>
            What needs changing? {review.created_by_name || 'The author'} sees this on their dashboard.
          </label>
          <textarea id={`return-comment-${review.id}`} value={comment} onChange={e => setComment(e.target.value)} rows={2}
            className="w-full border rounded p-1.5 text-sm" data-testid={`return-comment-${review.id}`} />
          <div className="flex gap-2">
            <button type="button" disabled={!!busy || comment.trim().length < 3} onClick={sendBack} data-testid={`send-return-${review.id}`}
              className="px-2.5 py-1 rounded bg-amber-600 text-white text-xs font-medium flex items-center gap-1 disabled:opacity-50">
              {busy === 'return' && <Loader2 className="w-3.5 h-3.5 animate-spin" />} Return to author
            </button>
            <button type="button" onClick={() => { setReturning(false); setComment(''); }} className="px-2.5 py-1 rounded text-xs text-gray-600">Cancel</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ReviewApprovalActions;
