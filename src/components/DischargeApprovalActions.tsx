/**
 * Approve, or send back, a discharge summary that is waiting for approval —
 * straight from /approvals (owner, 30 Dec 2026). Consultants and super_admin
 * only (the server refuses anyone else, and refuses a summary that is no
 * longer pending).
 *
 *   Approve:         PUT /discharge-summaries?action=approve — also closes the
 *                    linked admission (its real discharge date is kept).
 *   Request changes: PUT ?action=reject with a required reason — back to draft.
 */
import React, { useState } from 'react';
import toast from 'react-hot-toast';
import { CheckCircle2, Loader2, Undo2 } from 'lucide-react';
import { approveDischargeSummary, returnDischargeSummary, announceApprovalsChanged } from '../services/approvalsService';

const errText = (e: any, fallback: string) => e?.data?.error || e?.response?.data?.error || e?.message || fallback;

export const DISCHARGE_APPROVE_CONFIRM_TEXT =
  'Approve this discharge summary without opening it? Your name goes on it as the approver, and the admission is marked discharged.';
/** On the patient's Discharge section, where the summary can be read first. */
export const DISCHARGE_APPROVE_CONFIRM_TEXT_OPENED =
  'Approve this discharge summary? Your name goes on it as the approver, and the admission is marked discharged.';

const DischargeApprovalActions: React.FC<{
  summaryId: number; label: string; preparedBy?: string | null; onDone: () => void;
  /** Shown beside the summary itself (patient page), not on the queue. */
  opened?: boolean;
}> = ({ summaryId, label, preparedBy, onDone, opened = false }) => {
  const [busy, setBusy] = useState<'approve' | 'return' | null>(null);
  const [returning, setReturning] = useState(false);
  const [reason, setReason] = useState('');

  const approve = async () => {
    if (!window.confirm(`${opened ? DISCHARGE_APPROVE_CONFIRM_TEXT_OPENED : DISCHARGE_APPROVE_CONFIRM_TEXT}\n\n${label}`)) return;
    setBusy('approve');
    try {
      await approveDischargeSummary(summaryId);
      toast.success('Discharge summary approved');
      announceApprovalsChanged();
      onDone();
    } catch (e) {
      toast.error(errText(e, 'Could not approve it — open the summary and try again'));
    } finally {
      setBusy(null);
    }
  };

  const sendBack = async () => {
    const text = reason.trim();
    if (text.length < 3) { toast.error('Say what needs changing'); return; }
    setBusy('return');
    try {
      await returnDischargeSummary(summaryId, text);
      toast.success(`Sent back to ${preparedBy || 'the author'}`);
      setReturning(false); setReason('');
      announceApprovalsChanged();
      onDone();
    } catch (e) {
      toast.error(errText(e, 'Could not send it back — try again'));
    } finally {
      setBusy(null);
    }
  };

  return (
    <div className="mt-1" data-testid={`discharge-actions-${summaryId}`}>
      <div className="flex items-center gap-2">
        <button type="button" disabled={!!busy} onClick={approve} data-testid={`approve-discharge-${summaryId}`}
          className="px-2.5 py-1 rounded bg-green-600 text-white text-xs font-medium flex items-center gap-1 disabled:opacity-50">
          {busy === 'approve' ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <CheckCircle2 className="w-3.5 h-3.5" />} Approve
        </button>
        <button type="button" disabled={!!busy} onClick={() => setReturning(v => !v)} data-testid={`return-discharge-${summaryId}`}
          className="px-2.5 py-1 rounded border border-amber-600 text-amber-700 text-xs font-medium flex items-center gap-1 disabled:opacity-50">
          <Undo2 className="w-3.5 h-3.5" /> Request changes
        </button>
      </div>
      {returning && (
        <div className="mt-2 space-y-1">
          <label className="block text-[11px] text-gray-600" htmlFor={`discharge-reason-${summaryId}`}>
            What needs changing? The summary goes back to draft with this note, and {preparedBy || 'its author'} sees it on their dashboard.
          </label>
          <textarea id={`discharge-reason-${summaryId}`} value={reason} onChange={e => setReason(e.target.value)} rows={2}
            className="w-full border rounded p-1.5 text-sm" data-testid={`discharge-reason-${summaryId}`} />
          <div className="flex gap-2">
            <button type="button" disabled={!!busy || reason.trim().length < 3} onClick={sendBack} data-testid={`send-discharge-return-${summaryId}`}
              className="px-2.5 py-1 rounded bg-amber-600 text-white text-xs font-medium flex items-center gap-1 disabled:opacity-50">
              {busy === 'return' && <Loader2 className="w-3.5 h-3.5 animate-spin" />} Send back
            </button>
            <button type="button" onClick={() => { setReturning(false); setReason(''); }} className="px-2.5 py-1 rounded text-xs text-gray-600">Cancel</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default DischargeApprovalActions;
