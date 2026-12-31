/**
 * One queue of everything waiting for approval (owner, 30 Dec 2026) — the
 * Approvals page. It only READS the existing queues; approving still happens
 * where it always has (or, for clinical reviews, through the same sign action):
 *
 *   clinical reviews     GET /clinical-encounters?pending=1        (D6 sign roles + admins)
 *   nutrition            GET /nutrition?resource=pending            (dietitian / consultant / SR; admins see it)
 *   scribe plans         GET /scribe-plans?pending=1                (consultant / admins approve)
 *   discharge summaries  GET /discharge-summaries?action=pending-approval (consultant / super_admin approve)
 *
 * Each queue is shown only to those who can act on it, and one queue failing
 * (offline, a server error) never hides the others.
 *
 * Approving straight from the queue (unread, after a confirm): clinical reviews,
 * discharge summaries, nutrition assessments / meal plans (approvers only — admins
 * see that queue but cannot approve it; approvers can also send them back with a
 * reason: POST /nutrition?action=return) and scribe plans (approved unchanged, or
 * edited in the queue first — the edited plan is sent with the approval).
 *
 *   badge        GET /clinical-encounters?approval_counts=1           (counts only)
 *   turnaround   GET /clinical-encounters?approval_turnaround=1&days= (admin / super_admin / consultant)
 */
import { apiClient } from './apiClient';
import { clinicalEncounterService, type PendingReview } from './clinicalEncounterService';
import { nutritionService } from './nutritionService';
import { scribePlanService } from './scribe/scribePlanService';
import type { ScribePlan } from './scribe/scribePlan';

export type ApprovalKind = 'review' | 'nutrition_assessment' | 'meal_plan' | 'scribe_plan' | 'discharge_summary';

export const APPROVAL_KIND_LABEL: Record<ApprovalKind, string> = {
  review: 'Clinical review',
  nutrition_assessment: 'Nutrition assessment',
  meal_plan: 'Meal plan',
  scribe_plan: 'Scribe treatment plan',
  discharge_summary: 'Discharge summary',
};

export interface ApprovalItem {
  key: string;
  kind: ApprovalKind;
  patientId: string;
  patientName: string;
  hospitalNumber: string | null;
  title: string;
  submitter: string | null;
  submitterRole: string | null;
  /** When it was submitted (or last changed, where the queue keeps no submit time). */
  waitingSince: string | null;
  /** Where it is opened and approved today. */
  openHref: string;
  /** Clinical reviews only: approved or returned straight from the queue. */
  review?: PendingReview;
  /** Discharge summaries only: approved or sent back straight from the queue (consultant / super_admin). */
  dischargeSummaryId?: number;
  /** Nutrition only, and only for those who may approve it: what the approve call needs. */
  nutrition?: { kind: 'assessment' | 'plan'; id: number; version: number };
  /** Scribe plans only (the queue is shown only to those who may approve): approve / reject from the queue. */
  scribePlanId?: number;
  /** Scribe plans only: the submitted plan, for "Edit then approve" in the queue. */
  scribePlan?: ScribePlan;
}

export interface ApprovalQueues {
  items: ApprovalItem[];
  /** Queues that could not be read just now (they are not "empty"). */
  failed: ApprovalKind[];
  canSignReviews: boolean;
}

/** Discharge summaries are approved by consultants (api/discharge-summaries.js); admins oversee the queue. */
export const DISCHARGE_APPROVER_ROLES = ['consultant', 'super_admin', 'admin'];
/** Only these may approve or send back a discharge summary (the server refuses others). */
export const DISCHARGE_SIGN_ROLES = ['consultant', 'super_admin'];

/** Approve a pending discharge summary from the queue (refused if it is no longer pending). */
export const approveDischargeSummary = (summaryId: number) =>
  apiClient.put<any>('/discharge-summaries?action=approve', { summaryId, fromQueue: true });

/** Send a pending discharge summary back to draft with what needs changing. */
export const returnDischargeSummary = (summaryId: number, reason: string) =>
  apiClient.put<any>('/discharge-summaries?action=reject', { summaryId, reason, fromQueue: true });

// The menu badge's count and change event live in a small module the Layout can load cheaply.
export { APPROVALS_CHANGED_EVENT, announceApprovalsChanged, fetchApprovalCount, type ApprovalCounts } from './approvalCount';

export interface TurnaroundRow { n: number; median_secs: number | null; max_secs: number | null }
export interface ApprovalTurnaround {
  days: number;
  sources: string[];
  all: TurnaroundRow | null;
  by_type: (TurnaroundRow & { kind: string })[];
  by_approver: (TurnaroundRow & { approver_id: string; approver_name: string })[];
}
/** Who may read the turnaround report (the server refuses others). */
export const TURNAROUND_ROLES = ['admin', 'super_admin', 'consultant'];

export async function fetchApprovalTurnaround(days: number): Promise<ApprovalTurnaround> {
  const r: any = await apiClient.get(`/clinical-encounters?approval_turnaround=1&days=${encodeURIComponent(String(days))}`, { freshRead: true } as any);
  return {
    days: Number(r?.days) || days,
    sources: Array.isArray(r?.sources) ? r.sources : [],
    all: r?.all || null,
    by_type: Array.isArray(r?.by_type) ? r.by_type : [],
    by_approver: Array.isArray(r?.by_approver) ? r.by_approver : [],
  };
}

/** "45 min", "6 h", "2 d 3 h" from seconds. */
export function durationLabel(secs: number | null | undefined): string {
  if (secs == null || !Number.isFinite(Number(secs))) return '—';
  return waitingLabel(new Date(0).toISOString(), Number(secs) * 1000);
}

const nameOf = (x: { first_name?: string | null; last_name?: string | null }) =>
  [x.first_name, x.last_name].filter(Boolean).join(' ').trim();
const pid = (id: unknown) => encodeURIComponent(String(id ?? ''));

export const waitedMs = (since: string | null | undefined, now = Date.now()) => {
  const t = since ? Date.parse(since) : NaN;
  return Number.isFinite(t) ? Math.max(0, now - t) : 0;
};

/** "3 h", "2 d 4 h", "12 min". */
export function waitingLabel(since: string | null | undefined, now = Date.now()): string {
  const ms = waitedMs(since, now);
  const min = Math.floor(ms / 60000);
  if (min < 60) return `${min} min`;
  const h = Math.floor(min / 60);
  if (h < 24) return `${h} h`;
  const d = Math.floor(h / 24);
  return h % 24 ? `${d} d ${h % 24} h` : `${d} d`;
}

export async function loadApprovalQueues(opts: {
  role: string | null | undefined;
  reviewTitle: (r: PendingReview) => string;
  reviewLink: (r: PendingReview) => string;
}): Promise<ApprovalQueues> {
  const failed: ApprovalKind[] = [];
  const items: ApprovalItem[] = [];
  let canSignReviews = false;
  const role = String(opts.role || '');

  const reviews = clinicalEncounterService.pending().then((r) => {
    canSignReviews = !!r.can_sign;
    if (!r.can_sign) return;
    for (const x of r.reviews || []) {
      items.push({
        key: `review:${x.id}`, kind: 'review', patientId: String(x.patient_id),
        patientName: nameOf(x) || 'Patient', hospitalNumber: x.hospital_number || null,
        title: opts.reviewTitle(x), submitter: x.created_by_name || null, submitterRole: x.created_by_role || null,
        waitingSince: x.submitted_at || x.updated_at || null, openHref: opts.reviewLink(x), review: x,
      });
    }
  }).catch(() => { failed.push('review'); });

  const nutrition = nutritionService.pending().then((r) => {
    for (const x of [...r.assessments, ...r.plans]) {
      const kind: ApprovalKind = x.kind === 'plan' ? 'meal_plan' : 'nutrition_assessment';
      const canAct = r.can_approve && Number.isFinite(Number(x.id)) && Number.isFinite(Number(x.version));
      items.push({
        key: `${kind}:${x.id}`, kind, patientId: String(x.patient_id),
        patientName: nameOf(x) || 'Patient', hospitalNumber: x.hospital_number || null,
        title: APPROVAL_KIND_LABEL[kind], submitter: x.created_by_name || null, submitterRole: x.created_by_role || null,
        waitingSince: x.updated_at || x.created_at || null, openHref: `/patients/${pid(x.patient_id)}?section=nutrition`,
        ...(canAct ? { nutrition: { kind: x.kind === 'plan' ? 'plan' : 'assessment', id: Number(x.id), version: Number(x.version) } } : {}),
      });
    }
  }).catch(() => { failed.push('nutrition_assessment'); });

  const scribe = scribePlanService.pending().then((r) => {
    if (!r.can_approve) return;
    for (const x of r.plans) {
      items.push({
        key: `scribe_plan:${x.id}`, kind: 'scribe_plan', patientId: String(x.patient_id),
        patientName: nameOf(x) || 'Patient', hospitalNumber: x.hospital_number || null,
        title: `Treatment plan v${x.version}`, submitter: x.generated_by_name || null, submitterRole: null,
        waitingSince: x.generated_at || null, openHref: `/patients/${pid(x.patient_id)}?tab=summary`,
        ...(Number.isFinite(Number(x.id)) ? { scribePlanId: Number(x.id) } : {}),
        ...(x.plan && Array.isArray((x.plan as any).problems) ? { scribePlan: x.plan } : {}),
      });
    }
  }).catch(() => { failed.push('scribe_plan'); });

  const discharge = DISCHARGE_APPROVER_ROLES.includes(role)
    ? apiClient.get<any>('/discharge-summaries?action=pending-approval', { freshRead: true }).then((r) => {
      for (const x of Array.isArray(r?.summaries) ? r.summaries : []) {
        items.push({
          key: `discharge_summary:${x.id}`, kind: 'discharge_summary', patientId: String(x.patient_id),
          patientName: x.patient_name || 'Patient', hospitalNumber: x.hospital_number || null,
          title: x.primary_diagnosis ? `Discharge summary — ${String(x.primary_diagnosis).slice(0, 60)}` : 'Discharge summary',
          submitter: x.prepared_by_name || x.discharging_doctor || null, submitterRole: null,
          waitingSince: x.updated_at || x.created_at || null, openHref: `/patients/${pid(x.patient_id)}?section=discharge`,
          ...(DISCHARGE_SIGN_ROLES.includes(role) && Number.isFinite(Number(x.id)) ? { dischargeSummaryId: Number(x.id) } : {}),
        });
      }
    }).catch(() => { failed.push('discharge_summary'); })
    : Promise.resolve();

  await Promise.all([reviews, nutrition, scribe, discharge]);
  // Oldest first: the longest wait is the first thing to do.
  items.sort((a, b) => waitedMs(b.waitingSince) - waitedMs(a.waitingSince));
  return { items, failed, canSignReviews };
}
