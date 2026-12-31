/**
 * The dietitian's response to the meal plan a signed condition review sent them
 * (owner, 31 Dec 2026), shown on that review's care plan:
 *
 *   waiting            the plan is pending_review in nutrition_meal_plans
 *   approved           "Approved by <name> on <date>" — and the APPROVED plan is
 *                      shown instead of the review's draft (it may have been amended,
 *                      or replaced by a newer approved plan)
 *   changes requested  sent back from the approval queue, with the reason
 *   revising           back to draft and being edited (not yet resubmitted)
 *   withdrawn          entered in error, with the reason
 *
 * Read from GET /nutrition?resource=review_plan&encounter_id= (online only; a
 * failure shows nothing rather than a wrong status).
 */
import { useEffect, useState } from 'react';
import type { MealPlan } from '../../../clinical/nutrition/planner';
import { nutritionService, returnNoteOf, type ReviewMealPlanRecord } from '../../../services/nutritionService';

export type DietitianState = 'none' | 'waiting' | 'approved' | 'changes_requested' | 'revising' | 'withdrawn';

export interface DietitianResponse {
  state: DietitianState;
  label: string;
  /** Changes requested / withdrawn: why. */
  reason: string | null;
  /** The approved plan differs from the review's draft (amended in place, or a newer plan replaced it). */
  amended: boolean;
  /** Approved only: the plan to show in place of the review's draft. */
  plan: MealPlan | null;
}

const fmtDay = (iso: string | null | undefined) => {
  const t = iso ? Date.parse(iso) : NaN;
  return Number.isFinite(t) ? new Date(t).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'Africa/Lagos' }) : '';
};
const role = (r: string | null | undefined) => (r ? ` (${r.replace(/_/g, ' ')})` : '');
const planOf = (x: any): MealPlan | null => (x?.plan && Array.isArray(x.plan.days) && x.plan.days.length ? (x.plan as MealPlan) : null);
const approvedLabel = (x: any) => `Approved by ${x?.approved_by_name || 'the dietitian'}${role(x?.approved_by_role)}${x?.approved_at ? ` on ${fmtDay(x.approved_at)}` : ''}`;

export function dietitianResponse(rec: ReviewMealPlanRecord | null | undefined): DietitianResponse {
  const p: any = rec?.plan;
  const none = (label: string): DietitianResponse => ({ state: 'none', label, reason: null, amended: false, plan: null });
  if (!p) return none('Not yet with the dietitian — the meal plan is sent for approval when the review is signed.');
  const amendedBy: string | null = p.solver?.amended_by_name || null;
  switch (p.status) {
    case 'pending_review':
      return { state: 'waiting', label: `Waiting for the dietitian${amendedBy ? ` — amended by ${amendedBy}, not yet approved` : ''}`, reason: null, amended: false, plan: null };
    case 'approved':
      return { state: 'approved', label: `${approvedLabel(p)}${amendedBy ? ` — amended by ${amendedBy}` : ''}`, reason: null, amended: !!amendedBy, plan: planOf(p) };
    case 'superseded': {
      const r: any = rec?.replaced_by;
      if (r && r.status === 'approved') {
        return { state: 'approved', label: `${approvedLabel(r)} — a newer plan replaced the one this review sent`, reason: null, amended: true, plan: planOf(r) ?? planOf(p) };
      }
      return { state: 'approved', label: `${approvedLabel(p)} — since replaced by a newer plan`, reason: null, amended: !!amendedBy, plan: planOf(p) };
    }
    case 'draft': {
      const note = returnNoteOf(p);
      if (note) {
        return {
          state: 'changes_requested',
          label: `Changes requested by ${note.by_name || 'the dietitian'}${role(note.by_role)}${note.at ? ` on ${fmtDay(note.at)}` : ''}`,
          reason: note.reason, amended: false, plan: null,
        };
      }
      return { state: 'revising', label: 'Being revised — back to draft, not yet resubmitted for approval', reason: null, amended: false, plan: null };
    }
    case 'entered_in_error':
      return { state: 'withdrawn', label: 'Withdrawn (entered in error)', reason: p.error_reason || null, amended: false, plan: null };
    default:
      return none(`Meal plan status: ${String(p.status || 'unknown').replace(/_/g, ' ')}`);
  }
}

/** Loads the response once the review is signed; null until loaded (or when it cannot be read). */
export function useDietitianResponse(encounter: { id: number; status: string } | null | undefined) {
  const [res, setRes] = useState<DietitianResponse | null>(null);
  const id = encounter?.status === 'signed' ? encounter.id : null;
  useEffect(() => {
    if (!id) { setRes(null); return; }
    let live = true;
    nutritionService.reviewPlan(id)
      .then(r => { if (live) setRes(dietitianResponse(r)); })
      .catch(() => { if (live) setRes(null); });
    return () => { live = false; };
  }, [id]);
  return res;
}

const TONE: Record<DietitianState, string> = {
  none: 'bg-gray-50 border-gray-200 text-gray-700',
  waiting: 'bg-amber-50 border-amber-200 text-amber-900',
  approved: 'bg-emerald-50 border-emerald-200 text-emerald-900',
  changes_requested: 'bg-orange-50 border-orange-300 text-orange-900',
  revising: 'bg-amber-50 border-amber-200 text-amber-900',
  withdrawn: 'bg-red-50 border-red-200 text-red-800',
};

export function DietitianResponseNote({ response }: { response: DietitianResponse }) {
  return (
    <div className={`text-xs border rounded px-2 py-1.5 ${TONE[response.state]}`} data-testid="dietitian-response" data-state={response.state}>
      <p><span className="font-semibold">Dietitian:</span> {response.label}</p>
      {response.reason && <p className="mt-0.5" data-testid="dietitian-response-reason">“{response.reason}”</p>}
      {response.state === 'approved' && response.plan && (
        <p className="mt-0.5">{response.amended ? 'Showing the approved version below, not the review’s original draft.' : 'Showing the approved plan below.'}</p>
      )}
    </div>
  );
}
