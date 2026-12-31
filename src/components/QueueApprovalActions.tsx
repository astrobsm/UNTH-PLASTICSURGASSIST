/**
 * Approve nutrition assessments, meal plans and scribe treatment plans straight
 * from /approvals (owner, 30 Dec 2026) — the same confirm-before-approving-unread
 * pattern as ReviewApprovalActions.
 *
 *   Nutrition: Approve (POST /nutrition?action=approve, version-checked) or
 *              Request changes with a reason (POST ?action=return — back to draft,
 *              the reason kept in the record, the author told by push and in their
 *              "For your action" card; 31 Dec 2026).
 *   Scribe:    Approve (POST /scribe-plans?action=approve with no plan body —
 *              the server approves the plan exactly as submitted and makes it the
 *              patient's active treatment plan), "Edit then approve" (the plan opens
 *              here: untick lines, add consultant instructions, then approve — the
 *              edited plan is sent with the approval; 31 Dec 2026), or Reject with a
 *              required reason (the API's only send-back state: 'rejected', which
 *              the patient page calls "Return to team").
 */
import React, { useState } from 'react';
import toast from 'react-hot-toast';
import { CheckCircle2, Loader2, Pencil, Undo2, XCircle } from 'lucide-react';
import { nutritionService } from '../services/nutritionService';
import { scribePlanService } from '../services/scribe/scribePlanService';
import type { ScribePlan } from '../services/scribe/scribePlan';
import { announceApprovalsChanged } from '../services/approvalsService';
import { PlanView, filterPlan } from './scribe/ScribeTreatmentPlanPanel';

const errText = (e: any, fallback: string) => e?.data?.error || e?.response?.data?.error || e?.message || fallback;

export const NUTRITION_APPROVE_CONFIRM_TEXT = 'Approve without opening it? Your name goes on it as the approver.';
export const SCRIBE_APPROVE_CONFIRM_TEXT =
  "Approve this treatment plan without opening it? It becomes the patient's active treatment plan exactly as submitted, with your name as the approver. Open it instead if you want to edit it first.";
export const SCRIBE_EDITED_APPROVE_CONFIRM_TEXT =
  "Approve the plan as edited here? It becomes the patient's active treatment plan, with your name as the approver.";

const arr = <T,>(x: any): T[] => (Array.isArray(x) ? x : []);
/** A stored plan with every list present (older rows may lack some), so the plan view never crashes. */
export function normaliseScribePlan(p: any): ScribePlan {
  return {
    ...p,
    problems: arr<any>(p?.problems).map(x => ({
      ...x, goals: arr(x?.goals), investigations: arr(x?.investigations), treatment: arr(x?.treatment), monitoring: arr(x?.monitoring), referrals: arr(x?.referrals),
    })),
    comorbidities: arr<any>(p?.comorbidities).map(c => ({ ...c, actions: arr(c?.actions) })),
    general: arr<any>(p?.general).map(g => ({ ...g, items: arr(g?.items) })),
    carriedOver: arr(p?.carriedOver), dischargeCriteria: arr(p?.dischargeCriteria), followUp: arr(p?.followUp),
    cautions: arr(p?.cautions), basis: arr(p?.basis),
  };
}

const approveBtn = 'px-2.5 py-1 rounded bg-green-600 text-white text-xs font-medium flex items-center gap-1 disabled:opacity-50';
const returnBtn = 'px-2.5 py-1 rounded border border-amber-600 text-amber-700 text-xs font-medium flex items-center gap-1 disabled:opacity-50';

export const NutritionApprovalActions: React.FC<{
  item: { kind: 'assessment' | 'plan'; id: number; version: number }; label: string; author?: string | null; onDone: () => void;
}> = ({ item, label, author, onDone }) => {
  const [busy, setBusy] = useState<'approve' | 'return' | null>(null);
  const [returning, setReturning] = useState(false);
  const [reason, setReason] = useState('');
  const tid = `${item.kind}-${item.id}`;
  const what = item.kind === 'plan' ? 'Meal plan' : 'Nutrition assessment';

  const approve = async () => {
    if (!window.confirm(`${NUTRITION_APPROVE_CONFIRM_TEXT}\n\n${label}`)) return;
    setBusy('approve');
    try {
      await nutritionService.approve(item.kind, item.id, item.version);
      toast.success(`${what} approved`);
      announceApprovalsChanged();
      onDone();
    } catch (e) {
      toast.error(errText(e, 'Could not approve it — open the record and try again'));
    } finally {
      setBusy(null);
    }
  };

  const sendBack = async () => {
    const text = reason.trim();
    if (text.length < 3) { toast.error('Say what needs changing'); return; }
    setBusy('return');
    try {
      await nutritionService.returnForChanges(item.kind, item.id, item.version, text);
      toast.success(`Sent back to ${author || 'the author'}`);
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
    <div className="mt-1" data-testid={`nutrition-actions-${tid}`}>
      <div className="flex items-center gap-2">
        <button type="button" disabled={!!busy} onClick={approve} data-testid={`approve-nutrition-${tid}`} className={approveBtn}>
          {busy === 'approve' ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <CheckCircle2 className="w-3.5 h-3.5" />} Approve
        </button>
        <button type="button" disabled={!!busy} onClick={() => setReturning(v => !v)} data-testid={`return-nutrition-${tid}`} className={returnBtn}>
          <Undo2 className="w-3.5 h-3.5" /> Request changes
        </button>
      </div>
      {returning && (
        <div className="mt-2 space-y-1">
          <label className="block text-[11px] text-gray-600" htmlFor={`nutrition-reason-${tid}`}>
            What needs changing? The {what.toLowerCase()} goes back to draft with this note, and {author || 'its author'} sees it on their dashboard.
          </label>
          <textarea id={`nutrition-reason-${tid}`} value={reason} onChange={e => setReason(e.target.value)} rows={2}
            className="w-full border rounded p-1.5 text-sm" data-testid={`nutrition-reason-${tid}`} />
          <div className="flex gap-2">
            <button type="button" disabled={!!busy || reason.trim().length < 3} onClick={sendBack} data-testid={`send-nutrition-return-${tid}`}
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

export const ScribePlanApprovalActions: React.FC<{
  planId: number; label: string; author?: string | null; onDone: () => void;
  /** The submitted plan (from the pending queue): enables "Edit then approve". */
  plan?: ScribePlan;
}> = ({ planId, label, author, onDone, plan: rawPlan }) => {
  const plan = React.useMemo(() => (rawPlan ? normaliseScribePlan(rawPlan) : undefined), [rawPlan]);
  const [busy, setBusy] = useState<'approve' | 'reject' | 'edited' | null>(null);
  const [rejecting, setRejecting] = useState(false);
  const [note, setNote] = useState('');
  const [editing, setEditing] = useState(false);
  const [excluded, setExcluded] = useState<Set<string>>(new Set());
  const [additions, setAdditions] = useState('');
  const [approveNote, setApproveNote] = useState('');

  const toggle = (k: string) => setExcluded(prev => {
    const n = new Set(prev);
    if (n.has(k)) n.delete(k); else n.add(k);
    return n;
  });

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

  const approveEdited = async () => {
    if (!plan) return;
    if (!window.confirm(`${SCRIBE_EDITED_APPROVE_CONFIRM_TEXT}\n\n${label}`)) return;
    setBusy('edited');
    try {
      const changed = excluded.size > 0 || additions.trim().length > 0;
      await scribePlanService.approve(planId, changed ? filterPlan(plan, excluded, additions) : undefined, approveNote.trim() || undefined);
      toast.success(changed ? 'Edited treatment plan approved' : 'Treatment plan approved');
      setEditing(false);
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
      <div className="flex items-center gap-2 flex-wrap">
        <button type="button" disabled={!!busy} onClick={approve} data-testid={`approve-scribe-${planId}`} className={approveBtn}>
          {busy === 'approve' ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <CheckCircle2 className="w-3.5 h-3.5" />} Approve
        </button>
        {plan && (
          <button type="button" disabled={!!busy} onClick={() => { setEditing(v => !v); setRejecting(false); }} data-testid={`edit-scribe-${planId}`}
            className="px-2.5 py-1 rounded border border-sky-600 text-sky-700 text-xs font-medium flex items-center gap-1 disabled:opacity-50">
            <Pencil className="w-3.5 h-3.5" /> {editing ? 'Close the plan' : 'Edit then approve'}
          </button>
        )}
        <button type="button" disabled={!!busy} onClick={() => { setRejecting(v => !v); setEditing(false); }} data-testid={`reject-scribe-${planId}`}
          className="px-2.5 py-1 rounded border border-red-600 text-red-700 text-xs font-medium flex items-center gap-1 disabled:opacity-50">
          <XCircle className="w-3.5 h-3.5" /> Reject
        </button>
      </div>
      {editing && plan && (
        <div className="mt-2 space-y-2 border rounded-lg p-2 bg-white" data-testid={`scribe-editor-${planId}`}>
          <p className="text-[11px] text-gray-600">Untick any line to leave it out, add your own instructions, then approve. The approved plan becomes the patient's active treatment plan.</p>
          <div className="max-h-[60vh] overflow-y-auto">
            <PlanView plan={plan} excluded={excluded} toggle={toggle} editable />
          </div>
          <label className="block">
            <span className="block text-[11px] font-semibold text-gray-600 mb-0.5">Consultant instructions (one per line)</span>
            <textarea value={additions} onChange={e => setAdditions(e.target.value)} rows={3} data-testid={`scribe-additions-${planId}`}
              className="w-full border rounded p-1.5 text-sm" placeholder="e.g. Book for flap cover once the wound is clean" />
          </label>
          <label className="block">
            <span className="block text-[11px] font-semibold text-gray-600 mb-0.5">Note with the approval (optional)</span>
            <input value={approveNote} onChange={e => setApproveNote(e.target.value)} data-testid={`scribe-approve-note-${planId}`}
              className="w-full border rounded p-1.5 text-sm" />
          </label>
          <div className="flex gap-2">
            <button type="button" disabled={!!busy} onClick={approveEdited} data-testid={`approve-edited-scribe-${planId}`} className={approveBtn}>
              {busy === 'edited' ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <CheckCircle2 className="w-3.5 h-3.5" />}
              {excluded.size || additions.trim() ? ' Approve edited plan' : ' Approve plan'}
            </button>
            <button type="button" onClick={() => { setEditing(false); setExcluded(new Set()); setAdditions(''); setApproveNote(''); }} className="px-2.5 py-1 rounded text-xs text-gray-600">Cancel</button>
          </div>
        </div>
      )}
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
