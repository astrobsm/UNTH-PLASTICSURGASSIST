// @vitest-environment node
/** Follow-up tracker rules: due today / this week / missed, attendance, sources (synthetic patients only). */
import { describe, it, expect } from 'vitest';
import {
  FOLLOW_UP_RULES, followUpItems, followUpMessage, groupOf, reviewIntervalDays, whatsAppLink,
  type AppointmentSource, type DischargeSource, type ReviewSource, type VisitEvent,
} from '../clinical/trackers/followUpTracker';

const NOW = new Date(2026, 11, 31, 10, 0, 0); // 31 Dec 2026, local
const day = (offset: number) => { const d = new Date(2026, 11, 31 + offset, 9, 0, 0); return d.toISOString(); };
const ymd = (offset: number) => { const d = new Date(2026, 11, 31 + offset); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };

const postop = (id: string, patientId: string, reviewedOffset: number, weeks: number): ReviewSource => ({
  encounterId: id, patientId, kind: 'postop_review', procedureId: 'stsg', label: 'Post-op review — STSG', at: day(reviewedOffset), status: 'signed', fuWeeks: weeks,
});
const run = (over: Partial<{ reviews: ReviewSource[]; discharges: DischargeSource[]; appointments: AppointmentSource[]; events: VisitEvent[]; inpatients: string[] }>) =>
  followUpItems({ reviews: [], discharges: [], appointments: [], events: [], ...over, now: NOW });

describe('follow-up groups', () => {
  it('missed only after more than 3 days late', () => {
    expect(FOLLOW_UP_RULES.missedAfterDays).toBe(3);
    expect(groupOf(0)).toBe('today');
    expect(groupOf(3)).toBe('today');
    expect(groupOf(4)).toBe('missed');
    expect(groupOf(-1)).toBe('week');
    expect(groupOf(-7)).toBe('week');
    expect(groupOf(-8)).toBeNull();
    expect(groupOf(91)).toBeNull();
  });

  it('a review due today, one due in 5 days and one 10 days ago', () => {
    const items = run({ reviews: [postop('1', 'A', -14, 2), postop('2', 'B', -9, 2), postop('3', 'C', -24, 2)] });
    const g = Object.fromEntries(items.map(i => [i.patientId, i.group]));
    expect(g).toEqual({ A: 'today', B: 'week', C: 'missed' });
    expect(items[0].patientId).toBe('C'); // missed first
  });

  it('any later visit from 3 days before the due day counts as attended', () => {
    const r = postop('1', 'A', -24, 2); // due 10 days ago
    expect(run({ reviews: [r], events: [{ patientId: 'A', at: day(-12) }] })).toEqual([]);        // 2 days before due
    expect(run({ reviews: [r], events: [{ patientId: 'A', at: day(-20) }] })).toHaveLength(1);    // too early
    expect(run({ reviews: [r], events: [{ patientId: 'A', at: day(-24), id: '1' }] })).toHaveLength(1); // the review itself
    expect(run({ reviews: [r], events: [{ patientId: 'B', at: day(-11) }] })).toHaveLength(1);    // someone else
  });

  it('only the newest review of the same kind and condition counts', () => {
    const items = run({ reviews: [postop('1', 'A', -40, 2), postop('2', 'A', -5, 1)] });
    expect(items.map(i => i.sourceId)).toEqual(['2']);
  });

  it('patients on the ward are left out', () => {
    expect(run({ reviews: [postop('1', 'A', -14, 2)], inpatients: ['A'] })).toEqual([]);
  });
});

describe('follow-up sources', () => {
  it('review intervals: post-op weeks, follow-up "review again" weeks, condition review plan (draft)', () => {
    expect(reviewIntervalDays({ kind: 'postop_review', fuWeeks: '2' })).toEqual({ days: 14, fromPlan: false });
    expect(reviewIntervalDays({ kind: 'procedure_follow_up', nextWeeks: 6, next: 'Review again' })).toEqual({ days: 42, fromPlan: false });
    expect(reviewIntervalDays({ kind: 'procedure_follow_up', nextWeeks: 6, next: 'Discharge from clinic' })).toBeNull();
    expect(reviewIntervalDays({ kind: 'condition_review', procedureId: 'dfu' })).toEqual({ days: 7, fromPlan: true });
    expect(reviewIntervalDays({ kind: 'condition_review', procedureId: 'fournier' })).toBeNull();
    expect(reviewIntervalDays({ kind: 'postop_review', fuWeeks: null })).toBeNull();
  });

  it('discharge follow-up dates', () => {
    const items = run({ discharges: [{ id: 'd1', patientId: 'A', dischargeDate: day(-30), followUpDate: ymd(-5), clinic: 'Plastic surgery clinic', status: 'approved' }] });
    expect(items).toMatchObject([{ source: 'discharge', group: 'missed', daysLate: 5 }]);
    expect(run({ discharges: [{ id: 'd2', patientId: 'A', dischargeDate: day(-30), followUpDate: ymd(-5), status: 'draft' }] })).toEqual([]);
  });

  it('booked clinic appointments; checked-in or completed ones are visits', () => {
    const booked: AppointmentSource = { id: 'a1', patientId: 'A', date: ymd(-6), status: 'booked' };
    expect(run({ appointments: [booked] })).toMatchObject([{ source: 'appointment', group: 'missed' }]);
    expect(run({ appointments: [{ ...booked, status: 'completed' }] })).toEqual([]);
    expect(run({ appointments: [{ ...booked, checkedInAt: day(-6) }] })).toEqual([]);
    expect(run({ appointments: [{ ...booked, status: 'cancelled' }] })).toEqual([]);
    // A completed appointment closes a review's follow-up too.
    expect(run({ reviews: [postop('1', 'A', -24, 2)], appointments: [{ id: 'a2', patientId: 'A', date: ymd(-10), status: 'completed' }] })).toEqual([]);
  });

  it('a booked appointment near the due day stands in for the review visit', () => {
    const items = run({ reviews: [postop('1', 'A', -14, 2)], appointments: [{ id: 'a1', patientId: 'A', date: ymd(3), status: 'booked' }] });
    expect(items.map(i => i.source)).toEqual(['appointment']);
  });
});

describe('WhatsApp reminder', () => {
  it('is a wa.me link with the message filled in; nothing is sent', () => {
    const msg = followUpMessage({ firstName: 'Testpatient Alpha', item: { due: '2027-01-04', group: 'week', wound: true } });
    expect(msg).toMatch(/^Dear Testpatient,/);
    expect(msg).toMatch(/Monday, 4 January 2027/);
    expect(msg).toMatch(/dressing on/);
    const link = whatsAppLink('2348030000000', msg)!;
    expect(link.startsWith('https://wa.me/2348030000000?text=')).toBe(true);
    expect(decodeURIComponent(link.split('text=')[1])).toBe(msg);
    expect(whatsAppLink('', msg)).toBeNull();
  });

  it('the missed message asks the patient to reply for a new day', () => {
    expect(followUpMessage({ firstName: 'Testpatient', item: { due: '2026-12-20', group: 'missed', wound: false } })).toMatch(/did not see you/);
  });
});
