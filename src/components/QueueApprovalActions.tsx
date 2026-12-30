/**
 * Approve nutrition assessments, meal plans and scribe treatment plans straight
 * from /approvals (owner, 30 Dec 2026) — the same confirm-before-approving-unread
 * pattern as ReviewApprovalActions.
 *
 *   Nutrition: Approve only (POST /nutrition?action=approve, version-checked).
 *              The nutrition API has no "send back"; open the record to change it.
 *   Scribe:    Approve (POST /scribe-plans?action=approve with no plan body —
 *              the server approves the plan exactly as submitted and makes it the
 *              patient's active treatment plan) or Reject with a required reason.
 *              Editing the plan before approving still happens on the patient page.
 */
import React, { useState } from 'react';
import toast from 'react-hot-toast';
import { CheckCircle2, Loader2, XCircle } from 'lucide-react';
import { nutritionService } from '../services/nutritionService';
import { scribePlanService } from '../services/scribe/scribePlanService';
import { announceApprovalsChanged } from '../services/approvalsService';

const errText = (e: any, fallback: string) => e?.data?.error || e?.response?.data?.error || e?.message || fallback;

export const NUTRITION_APPROVE_CONFIRM_TEXT = 'Approve without opening it? Your name goes on it as the approver.';
export const SCRIBE_APPROVE_CONFIRM_TEXT =
  "Approve this treatment plan without opening it? It becomes the patient's active treatment plan exactly as submitted, with your name as the approver. Open it instead if you want to edit it first.";

const approveBtn = 'px-2.5 py-1 rounded bg-green-600 text-white text-xs font-medium flex items-center gap-1 disabled:opacity-50';

export const NutritionApprovalActions: React.FC<{
  item: { kind: 'assessment' | 'plan'; id: number; version: number }; label: string; onDone: () => void;
}> = ({ item, label, onDone }) => {
  const [busy, setBusy] = useState(false);
  const tid = `${item.kind}-${item.id}`;
  const approve = async () => {
    if (!window.confirm(`${NUTRITION_APPROVE_CONFIRM_TEXT}\n\n${label}`)) return;
    setBusy(true);
    try {
      await nutritionService.approve(item.kind, item.id, item.version);
      toast.success(item.kind === 'plan' ? 'Meal plan approved' : 'Nutrition assessment approved');
      announceApprovalsChanged();
      onDone();
    } catch (e) {
      toast.error(errText(e, 'Could not approve it — open the record and try again'));
    } finally {
      setBusy(false);
    }
  };
  return (
    <div className="mt-1 flex items-center gap-2" data-testid={`nutrition-actions-${tid}`}>
      <button type="button" disabled={busy} onClick={approve} data-testid={`approve-nutrition-${tid}`} className={approveBtn}>
        {busy ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <CheckCircle2 className="w-3.5 h-3.5" />} Approve
      </button>
    </div>
  );
};

export const ScribePlanApprovalActions: React.FC<{ planId: number; label: string; author?: string | null; onDone: () => void }> = ({ planId, label, author, onDone }) => {
  const [busy, setBusy] = useState<'approve' | 'reject' | null>(null);
  const [rejecting, setRejecting] = useState(false);
  const [note, setNote] = useState('');

  const approve = async () => {
    if (!window.confirm(`${SCRIBE_APPROVE_CONFIRM_TEXT}\n\n${label}`)) return;
    setBusy('approve');
    try {
      await scribePlanService.approve(planId);
      toast.success('Treatment plan approved');
      announceApprovalsChanged();
      onDone();
    } catch (e) {
      toast.error(errText(e, 'Could not approve it — open the plan and try again'));
    } finally {
      setBusy(null);
    }
  };

  const reject = async () => {
    const text = note.trim();
    if (text.length < 3) { toast.error('Give the reason for rejecting the plan'); return; }
    setBusy('reject');
    try {
      await scribePlanService.reject(planId, text);
      toast.success('Treatment plan rejected');
      setRejecting(false); setNote('');
      announceApprovalsChanged();
      onDone();
    } catch (e) {
      toast.error(errText(e, 'Could not reject it — try again'));
    } finally {
      setBusy(null);
    }
  };

  return (
    <div className="mt-1" data-testid={`scribe-actions-${planId}`}>
      <div className="flex items-center gap-2">
        <button type="button" disabled={!!busy} onClick={approve} data-testid={`approve-scribe-${planId}`} className={approveBtn}>
          {busy === 'approve' ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <CheckCircle2 className="w-3.5 h-3.5" />} Approve
        </button>
        <button type="button" disabled={!!busy} onClick={() => setRejecting(v => !v)} data-testid={`reject-scribe-${planId}`}
          className="px-2.5 py-1 rounded border border-red-600 text-red-700 text-xs font-medium flex items-center gap-1 disabled:opacity-50">
          <XCircle className="w-3.5 h-3.5" /> Reject
        </button>
      </div>
      {rejecting && (
        <div className="mt-2 space-y-1">
          <label className="block text-[11px] text-gray-600" htmlFor={`scribe-reject-note-${planId}`}>
            Why is it rejected? This is kept with the plan{author ? ` for ${author}` : ''}.
          </label>
          <textarea id={`scribe-reject-note-${planId}`} value={note} onChange={e => setNote(e.target.value)} rows={2}
            className="w-full border rounded p-1.5 text-sm" data-testid={`scribe-reject-note-${planId}`} />
          <div className="flex gap-2">
            <button type="button" disabled={!!busy || note.trim().length < 3} onClick={reject} data-testid={`send-scribe-reject-${planId}`}
              className="px-2.5 py-1 rounded bg-red-600 text-white text-xs font-medium flex items-center gap-1 disabled:opacity-50">
              {busy === 'reject' && <Loader2 className="w-3.5 h-3.5 animate-spin" />} Reject plan
            </button>
            <button type="button" onClick={() => { setRejecting(false); setNote(''); }} className="px-2.5 py-1 rounded text-xs text-gray-600">Cancel</button>
          </div>
        </div>
      )}
    </div>
  );
};
