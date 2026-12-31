/**
 * Follow-up tracker: every follow-up visit that is due today (or a little
 * late), due this week, or missed, in one list. Pure: the page and the
 * patient-page chips load the records (GET /api/trackers?view=followups) and
 * call followUpItems().
 *
 * Where the visits come from (no second schedule is invented):
 *   - reviews: the review interval the clinician entered —
 *       post-op review   "Clinic follow-up in N weeks"   (answers.discharge.fu_weeks)
 *       follow-up review "Review again in N weeks"       (answers.outcome.next_weeks)
 *     and, for condition reviews (which have no interval question), the
 *     review interval each condition review's own plan states
 *     (CONDITION_REVIEW_INTERVAL_DAYS, the shortest interval it names).
 *     Days count from the review. Only the newest review of the same kind and
 *     condition counts: a newer review replaces the older one's visit.
 *   - discharge summaries: their follow-up date.
 *   - clinic appointments still "booked".
 *
 * When a visit counts as attended: the patient has a later visit of any kind
 * (a review or clerking, a checked-in or completed clinic appointment, a wound
 * measurement) after the source record and no more than
 * FOLLOW_UP_RULES.attendWindowDaysBefore days before the due day.
 * Patients on the ward now are left out: they are seen every day.
 *
 * Nothing is ever sent: the WhatsApp message is opened for staff to send.
 * Thresholds as confirmed for CAREBRIDGE 30 Dec 2026 — awaiting UNTH confirmation.
 */
import { format } from 'date-fns';

export const FOLLOW_UP_RULES = {
  /** A visit more than this many days late is "missed". */
  missedAfterDays: 3,
  /** A visit this many days before the due day still counts as attending it. */
  attendWindowDaysBefore: 3,
  /** "This week": due in the next this-many days. */
  weekAheadDays: 7,
  /** Missed visits older than this are no longer listed. */
  missedLookbackDays: 90,
  /** A booked appointment from 3 days before to this many days after a due day replaces it. */
  bookedCoversDaysAfter: 14,
} as const;

/**
 * Condition reviews have no interval question; this is the shortest review
 * interval each review's own "Follow-up and safety-netting" plan line names
 * (src/clinical/conditions/*.ts). Reviews with no outpatient interval
 * (inpatient daily review, "return if…") are not tracked.
 * DRAFT: derived by Claude from the review text, awaiting UNTH confirmation.
 */
export const CONDITION_REVIEW_INTERVAL_DAYS: Record<string, number> = {
  dfu: 7,                    // "Weekly review in the multidisciplinary foot clinic"
  pressure_injury: 7,        // "Reassess, measure (PUSH) and photograph weekly"
  leg_ulcer: 14,             // "Measure and photograph every 2–4 weeks"
  burns: 3,                  // "Dressing change at 2–3 days and reassess the depth"
  cellulitis: 2,             // "Review at 48 hours"
  hand_infection: 2,         // "Review in 24–48 h, then until healed"
  drug_reaction: 3,          // "Come back for review in 2 to 3 days"
  hidradenitis: 28,          // "Review in 4–6 weeks" (1–2 weeks in a flare, 12 weeks when mild)
  keloid_scar: 28,           // "Review every 4–6 weeks while injecting"
  tendon_ul: 7,              // "Wound check at 5–7 days"
  tendon_ll: 14,             // "Clinic at 2, 6 and 12 weeks"
  sjs_ten: 14,               // "Follow-up: dermatology at 2–6 weeks"
  scalp_tumour: 90,          // "every 3 months" (high risk) / 6-monthly
  albinism_skin_cancer: 90,  // "whole-skin checks every 3–6 months"
  congenital_hand: 365,      // "Review yearly through growth"
};

const DAY = 86_400_000;

export interface ReviewSource {
  encounterId: string;
  patientId: string;
  /** clinical_encounters.encounter_type: postop_review, procedure_follow_up, condition_review… */
  kind: string;
  /** The condition / procedure id (data.procedureId). */
  procedureId?: string | null;
  /** "Diabetic foot ulcer review". */
  label: string;
  /** When the review was done (ISO). */
  at: string;
  status: string;
  /** answers.discharge.fu_weeks (post-op review). */
  fuWeeks?: number | string | null;
  /** answers.outcome.next_weeks (follow-up review). */
  nextWeeks?: number | string | null;
  /** answers.outcome.next ("Review again", "Discharge from clinic"…). */
  next?: string | null;
}

export interface DischargeSource {
  id: string;
  patientId: string;
  dischargeDate: string | null;
  followUpDate: string | null;
  clinic?: string | null;
  status?: string | null;
}

export interface AppointmentSource {
  id: string;
  patientId: string;
  date: string;
  status?: string | null;
  checkedInAt?: string | null;
  completedAt?: string | null;
  category?: string | null;
  doctor?: string | null;
}

/** Something that shows the patient came back. */
export interface VisitEvent {
  patientId: string;
  at: string;
  /** The record itself (a review is not its own follow-up). */
  id?: string;
}

export type FollowUpGroup = 'missed' | 'today' | 'week';

export interface FollowUpItem {
  key: string;
  patientId: string;
  source: 'review' | 'discharge' | 'appointment';
  sourceId: string;
  what: string;
  /** The due day, yyyy-MM-dd (local). */
  due: string;
  /** Days late (0 = today; negative = still to come). */
  daysLate: number;
  group: FollowUpGroup;
  /** The interval came from the condition review's plan text (draft mapping). */
  intervalFromPlan?: boolean;
  /** A wound condition: the message asks the patient to come with the dressing on. */
  wound: boolean;
}

const startOfDay = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
export const toDate = (v: string | Date | undefined | null): Date | null => {
  if (v == null || v === '') return null;
  // A bare yyyy-MM-dd is a local day, not UTC midnight.
  if (typeof v === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(v)) {
    const [y, m, d] = v.split('-').map(Number);
    return new Date(y, m - 1, d);
  }
  const d = v instanceof Date ? v : new Date(v);
  return Number.isNaN(d.getTime()) ? null : d;
};
const addDays = (d: Date, n: number) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
const dayDiff = (a: Date, b: Date) => Math.round((startOfDay(a).getTime() - startOfDay(b).getTime()) / DAY);
const posNum = (v: unknown): number | null => {
  const n = v === null || v === undefined || v === '' ? NaN : Number(v);
  return Number.isFinite(n) && n > 0 ? n : null;
};

const WOUND_RE = /ulcer|wound|sore|burn|fournier|hidradenitis|keloid|graft|cellulitis|abscess|fracture|sjs|drug_reaction|hand_infection|tendon|pressure|dfu|dressing|flap/i;

/** The review's interval in days, and whether it came from the plan-text mapping. */
export function reviewIntervalDays(r: Pick<ReviewSource, 'kind' | 'procedureId' | 'fuWeeks' | 'nextWeeks' | 'next'>): { days: number; fromPlan: boolean } | null {
  if (r.kind === 'postop_review') {
    const w = posNum(r.fuWeeks);
    return w ? { days: Math.round(w * 7), fromPlan: false } : null;
  }
  if (r.kind === 'procedure_follow_up') {
    if (r.next && /discharge from clinic/i.test(r.next)) return null;
    const w = posNum(r.nextWeeks);
    return w ? { days: Math.round(w * 7), fromPlan: false } : null;
  }
  if (r.kind === 'condition_review' && r.procedureId) {
    const d = CONDITION_REVIEW_INTERVAL_DAYS[r.procedureId];
    return d ? { days: d, fromPlan: true } : null;
  }
  return null;
}

/** True when the patient came back after `after`, no earlier than the window before `due`. */
export function attended(events: VisitEvent[], patientId: string, after: Date, due: Date, excludeId?: string): boolean {
  const from = addDays(due, -FOLLOW_UP_RULES.attendWindowDaysBefore).getTime();
  return events.some(e => {
    if (e.patientId !== patientId || (excludeId && e.id === excludeId)) return false;
    const t = toDate(e.at)?.getTime();
    return t != null && t > after.getTime() && t >= from;
  });
}

export function groupOf(daysLate: number): FollowUpGroup | null {
  if (daysLate > FOLLOW_UP_RULES.missedAfterDays) return daysLate <= FOLLOW_UP_RULES.missedLookbackDays ? 'missed' : null;
  if (daysLate >= 0) return 'today';
  if (-daysLate <= FOLLOW_UP_RULES.weekAheadDays) return 'week';
  return null;
}

const USABLE_REVIEW = new Set(['pending_review', 'signed']);
const DEAD_DISCHARGE = new Set(['draft', 'rejected', 'entered_in_error', 'cancelled']);
const ATTENDED_APPT = new Set(['checked_in', 'in_progress', 'completed', 'seen', 'attended']);
const DEAD_APPT = new Set(['cancelled', 'rescheduled', 'no_show_rebooked']);

export const appointmentAttended = (a: Pick<AppointmentSource, 'status' | 'checkedInAt' | 'completedAt'>) =>
  ATTENDED_APPT.has(String(a.status || '').toLowerCase()) || !!a.checkedInAt || !!a.completedAt;

/** Every follow-up visit due today, this week or missed, most urgent first. */
export function followUpItems(input: {
  reviews: ReviewSource[];
  discharges: DischargeSource[];
  appointments: AppointmentSource[];
  events: VisitEvent[];
  /** Patients on the ward now. */
  inpatients?: Iterable<string>;
  now?: Date;
}): FollowUpItem[] {
  const now = input.now ?? new Date();
  const inpatients = new Set(input.inpatients ?? []);
  // Attended appointments are visits too.
  const events: VisitEvent[] = [
    ...input.events,
    ...input.appointments.filter(appointmentAttended).map(a => ({ patientId: a.patientId, at: a.checkedInAt || a.completedAt || a.date, id: `appt:${a.id}` })),
  ];
  const booked = input.appointments.filter(a => !appointmentAttended(a) && !DEAD_APPT.has(String(a.status || '').toLowerCase()));
  /** A booked clinic appointment near the due day stands in for it (it is listed itself). */
  const coveredByBooking = (patientId: string, due: Date) => booked.some(a => {
    if (a.patientId !== patientId) return false;
    const d = toDate(a.date);
    if (!d) return false;
    const diff = dayDiff(d, due);
    return diff >= -FOLLOW_UP_RULES.attendWindowDaysBefore && diff <= FOLLOW_UP_RULES.bookedCoversDaysAfter;
  });

  const out: FollowUpItem[] = [];
  const push = (it: Omit<FollowUpItem, 'group' | 'daysLate' | 'due'> & { dueDate: Date }) => {
    const daysLate = dayDiff(now, it.dueDate);
    const group = groupOf(daysLate);
    if (!group) return;
    const { dueDate, ...rest } = it;
    out.push({ ...rest, due: format(dueDate, 'yyyy-MM-dd'), daysLate, group });
  };

  // The newest usable review of each kind + condition, per patient.
  const newest = new Map<string, ReviewSource>();
  for (const r of input.reviews) {
    if (!USABLE_REVIEW.has(r.status)) continue;
    const k = `${r.patientId}|${r.kind}|${r.procedureId ?? ''}`;
    const cur = newest.get(k);
    if (!cur || r.at > cur.at) newest.set(k, r);
  }
  for (const r of newest.values()) {
    if (inpatients.has(r.patientId)) continue;
    const from = toDate(r.at);
    const iv = reviewIntervalDays(r);
    if (!from || !iv) continue;
    const due = addDays(from, iv.days);
    if (attended(events, r.patientId, from, due, r.encounterId) || coveredByBooking(r.patientId, due)) continue;
    push({
      key: `rv:${r.encounterId}`, patientId: r.patientId, source: 'review', sourceId: r.encounterId,
      what: `${r.label}: review ${iv.days % 7 === 0 && iv.days >= 7 ? `in ${iv.days / 7} week${iv.days === 7 ? '' : 's'}` : `in ${iv.days} days`}`,
      dueDate: due, wound: WOUND_RE.test(`${r.procedureId ?? ''} ${r.label}`), ...(iv.fromPlan ? { intervalFromPlan: true } : {}),
    });
  }

  for (const d of input.discharges) {
    if (DEAD_DISCHARGE.has(String(d.status || '').toLowerCase()) || inpatients.has(d.patientId)) continue;
    const due = toDate(d.followUpDate);
    if (!due) continue;
    const discharged = toDate(d.dischargeDate) ?? addDays(due, -365);
    if (attended(events, d.patientId, discharged, due) || coveredByBooking(d.patientId, due)) continue;
    push({
      key: `dc:${d.id}`, patientId: d.patientId, source: 'discharge', sourceId: d.id,
      what: `Follow-up after discharge${d.clinic ? `: ${d.clinic}` : ''}`,
      dueDate: due, wound: WOUND_RE.test(d.clinic || ''),
    });
  }

  for (const a of booked) {
    if (inpatients.has(a.patientId)) continue;
    const due = toDate(a.date);
    if (!due) continue;
    // Seen on another day around it (a review, a wound visit): attended.
    if (attended(events, a.patientId, addDays(due, -FOLLOW_UP_RULES.attendWindowDaysBefore - 1), due, `appt:${a.id}`)) continue;
    push({
      key: `ap:${a.id}`, patientId: a.patientId, source: 'appointment', sourceId: a.id,
      what: `Clinic appointment${a.category ? `: ${a.category}` : ''}${a.doctor ? ` (${a.doctor})` : ''}`,
      dueDate: due, wound: WOUND_RE.test(a.category || ''),
    });
  }

  const rank: Record<FollowUpGroup, number> = { missed: 0, today: 1, week: 2 };
  return out.sort((a, b) => rank[a.group] - rank[b.group] || b.daysLate - a.daysLate || a.due.localeCompare(b.due));
}

export const GROUP_LABEL: Record<FollowUpGroup, string> = {
  missed: `Missed (more than ${FOLLOW_UP_RULES.missedAfterDays} days late, no visit since)`,
  today: 'Due today or up to 3 days late',
  week: `Due in the next ${FOLLOW_UP_RULES.weekAheadDays} days`,
};

/** "due today", "2 days late", "in 3 days", "missed: due 9 days ago". */
export function dueText(it: Pick<FollowUpItem, 'daysLate' | 'group'>): string {
  if (it.group === 'missed') return `missed: due ${it.daysLate} days ago`;
  if (it.daysLate === 0) return 'due today';
  if (it.daysLate > 0) return `${it.daysLate} day${it.daysLate === 1 ? '' : 's'} late`;
  return `in ${-it.daysLate} day${it.daysLate === -1 ? '' : 's'}`;
}

/** The WhatsApp message for one visit. Staff open it and send it themselves. DRAFT wording. */
export function followUpMessage(args: {
  firstName?: string | null;
  item: Pick<FollowUpItem, 'due' | 'group' | 'wound'>;
  place?: string | null;
}): string {
  const first = (args.firstName || '').trim().split(/\s+/)[0] || 'there';
  const [y, m, d] = args.item.due.split('-').map(Number);
  const day = format(new Date(y, m - 1, d), 'EEEE, d MMMM yyyy');
  const place = args.place?.trim() || 'the Plastic Surgery clinic, UNTH Ituku-Ozalla';
  const lines = args.item.group === 'missed'
    ? [
        `Dear ${first},`,
        '',
        `We were expecting you for your follow-up visit at ${place} on ${day}, and we did not see you.`,
        'Please reply to this message so we can give you a new day. If you are unwell, please come to the hospital.',
      ]
    : [
        `Dear ${first},`,
        '',
        `This is a reminder of your follow-up visit at ${place} on ${day}.`,
        'Please bring your hospital card, all the medicines you are taking and any test results or scans.',
        ...(args.item.wound ? ['Please come with your dressing on; we will change it here.'] : []),
        '',
        'Please reply to confirm, or tell us if this day does not suit you.',
      ];
  return [...lines, '', 'Plastic Surgery Unit, UNTH'].join('\n');
}

/** wa.me link with the message pre-filled; null without a usable number. Nothing is sent until staff tap Send. */
export function whatsAppLink(phoneDigits: string, message: string): string | null {
  const digits = (phoneDigits || '').replace(/\D/g, '');
  if (digits.length < 8) return null;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
