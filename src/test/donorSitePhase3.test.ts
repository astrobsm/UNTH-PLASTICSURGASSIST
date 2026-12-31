/**
 * Donor site Phase 3 (owner's brief, section 7): review schedule, alerts
 * deduplicated by site, curve markers, unreliable-scale photographs, and a
 * healed wound that breaks down returning to the active list.
 * Fictional data only.
 */
import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import {
  donorSiteCycles, donorReviewSchedule, donorSiteAlerts, donorTimelineMarkers,
  donorTreatmentChanges, DONOR_SITE_THRESHOLDS,
} from '../../api/_lib/graftAnalysis.js';
import { donorReviewEvents } from '../../api/skin-grafts.js';

const DAYS = [14, 21, 35, 49, 63, 84, 105, 126, 150, 175];
const PCTS = [60, 95, 100, 82, 98, 80, 97, 83, 96, 85];
const SERIES = DAYS.map((day, i) => ({ day, pct: PCTS[i] }));
const OP = '2026-01-01';
const dayIso = (d: number) => new Date(Date.UTC(2026, 0, 1) + d * 86400000).toISOString().slice(0, 10);

describe('cycle report (section 7)', () => {
  it('reports closed spells, peaks, total days open and the closed periods for the curve', () => {
    const c = donorSiteCycles(SERIES);
    expect(c.cycles.map((x) => x.daysClosed)).toEqual([28, 21, 21, 25, null]);
    expect(c.cycles.map((x) => x.peakOpenPct)).toEqual([40, 18, 20, 17, 15]);
    expect(c.longestClosedDays).toBe(28);
    expect(c.closedIntervalTrend).toBe('shortening');
    expect(c.closedPeriods).toEqual([
      { cycle: 1, fromDay: 21, toDay: 49, ongoing: false },
      { cycle: 2, fromDay: 63, toDay: 84, ongoing: false },
      { cycle: 3, fromDay: 105, toDay: 126, ongoing: false },
      { cycle: 4, fromDay: 150, toDay: 175, ongoing: false },
    ]);
    expect(c.breakdowns.every((b) => b.source === 'measured')).toBe(true);
  });

  it('never drops a healed spell: a breakdown keeps the earlier closure in the history', () => {
    const c = donorSiteCycles([{ day: 10, pct: 70 }, { day: 18, pct: 100 }, { day: 30, pct: 70 }]);
    expect(c.cycles[0]).toMatchObject({ closedDay: 18, brokeDownDay: 30, closedSource: 'measured' });
    expect(c.closedNow).toBe(false);
  });

  it('ignores the area of a photograph with an unreliable scale but keeps its clinician finding', () => {
    const c = donorSiteCycles([
      { day: 10, pct: 70 }, { day: 18, pct: 100 },
      { day: 25, pct: 50, scaleReliable: false },
      { day: 26, pct: 99, scaleReliable: false, clinicianBreakdown: true },
    ]);
    expect(c.ignoredForScale).toBe(2);
    expect(c.breakdownCount).toBe(1);
    expect(c.breakdowns[0]).toMatchObject({ day: 26, source: 'clinician' });
  });
});

describe('review schedule', () => {
  it('is weekly while open, counted from the last review', () => {
    const s = donorReviewSchedule({ operationDate: OP, cycles: donorSiteCycles([{ day: 10, pct: 60 }]), lastSeenAt: dayIso(10), now: dayIso(12) })!;
    expect(s.phase).toBe('open');
    expect(s.nextDue).toBe(dayIso(17));
    expect(s.overdue).toBe(false);
  });

  it('after closure: every 2 weeks for 2 months, then monthly to 6 months, then 12 months', () => {
    const cycles = donorSiteCycles([{ day: 10, pct: 60 }, { day: 20, pct: 100 }]);
    const s = donorReviewSchedule({ operationDate: OP, cycles, lastSeenAt: dayIso(20), now: dayIso(21) })!;
    // Closed on 21 Jan 2026.
    expect(s.plan).toEqual(['2026-02-04', '2026-02-18', '2026-03-04', '2026-03-18', '2026-04-21', '2026-05-21', '2026-06-21', '2026-07-21', '2027-01-21']);
    expect(s.phase).toBe('closed_fortnightly');
    expect(s.nextDue).toBe('2026-02-04');
    const later = donorReviewSchedule({ operationDate: OP, cycles, lastSeenAt: '2026-06-22', now: '2026-06-23' })!;
    expect(later).toMatchObject({ phase: 'closed_monthly', nextDue: '2026-07-21' });
    const done = donorReviewSchedule({ operationDate: OP, cycles, lastSeenAt: '2027-01-21', now: '2027-02-01' })!;
    expect(done).toMatchObject({ phase: 'complete', nextDue: null, overdue: false });
  });

  it('several missed reviews make one reminder: only the first missed date is reported', () => {
    const cycles = donorSiteCycles([{ day: 10, pct: 60 }, { day: 20, pct: 100 }]);
    const s = donorReviewSchedule({ operationDate: OP, cycles, lastSeenAt: dayIso(20), now: '2026-05-01' })!;
    expect(s.nextDue).toBe('2026-02-04');
    expect(s.overdue).toBe(true);
    const alerts = donorSiteAlerts({ cycles, schedule: s, now: '2026-05-01' }).filter((a) => a.code === 'donor_review_overdue');
    expect(alerts).toHaveLength(1);
  });

  it('a breakdown starts the weekly reviews again', () => {
    const cycles = donorSiteCycles([{ day: 10, pct: 60 }, { day: 20, pct: 100 }, { day: 40, pct: 80 }]);
    const s = donorReviewSchedule({ operationDate: OP, cycles, lastSeenAt: dayIso(40), now: dayIso(41) })!;
    expect(s).toMatchObject({ phase: 'open', nextDue: dayIso(47) });
  });

  it('keeps the schedule in the draft threshold table', () => {
    expect(DONOR_SITE_THRESHOLDS.reviewSchedule.basis).toMatch(/^\[Judgement\]/);
    expect(DONOR_SITE_THRESHOLDS.noImprovementDays.value).toBe(14);
  });
});

describe('alerts', () => {
  const codes = (a: { code: string }[]) => a.map((x) => x.code).sort();

  it('first breakdown: breakdown only; second: also the biopsy prompt', () => {
    const one = donorSiteCycles([{ day: 10, pct: 60 }, { day: 20, pct: 100 }, { day: 30, pct: 80 }]);
    expect(codes(donorSiteAlerts({ cycles: one, now: dayIso(31) }))).toEqual(['donor_breakdown']);
    const two = donorSiteCycles(SERIES.slice(0, 6));
    const a = donorSiteAlerts({ cycles: two, now: dayIso(85) });
    expect(codes(a)).toEqual(['donor_breakdown', 'donor_cycling']);
    expect(a.find((x) => x.code === 'donor_cycling')!.message).toMatch(/biopsy/i);
  });

  it('gives the same message for the same event, so the store can raise it once per site', () => {
    const c = donorSiteCycles(SERIES.slice(0, 6));
    expect(donorSiteAlerts({ cycles: c, now: dayIso(85) })).toEqual(donorSiteAlerts({ cycles: c, now: dayIso(120) }));
  });

  it('a blister recorded by the clinician is a breakdown alert even under 5%', () => {
    const c = donorSiteCycles([{ day: 10, pct: 60 }, { day: 20, pct: 100 }, { day: 30, pct: 99, clinicianBreakdown: true }]);
    const a = donorSiteAlerts({ cycles: c, now: dayIso(31) });
    expect(a.find((x) => x.code === 'donor_breakdown')!.message).toMatch(/clinician/);
  });

  it('red flag, steroid stop date passed, result not acknowledged', () => {
    const c = donorSiteCycles([{ day: 10, pct: 60 }]);
    const a = donorSiteAlerts({
      cycles: c, now: '2026-03-10',
      latestReview: { date: '2026-03-01', redFlags: ['Growing lump or raised edge'], steroidStop: '2026-03-08' },
      results: [{ id: 7, test: 'Quantitative wound swab (M/C/S)', completedAt: '2026-03-05T10:00:00Z' }],
    });
    expect(codes(a)).toEqual(['donor_red_flag', 'donor_result_unacknowledged', 'donor_steroid_stop']);
    expect(a.find((x) => x.code === 'donor_red_flag')!.severity).toBe('urgent');
    const notYet = donorSiteAlerts({ cycles: c, now: '2026-03-08', latestReview: { date: '2026-03-01', redFlags: [], steroidStop: '2026-03-08' } });
    expect(codes(notYet)).toEqual([]);
  });

  it('no improvement after 2 weeks of a treatment', () => {
    const c = donorSiteCycles([{ day: 30, pct: 70 }, { day: 37, pct: 72 }, { day: 45, pct: 68 }]);
    const reviews = [{ day: 31, treatments: ['Silicone contact layer, change twice weekly'] }];
    const a = donorSiteAlerts({ cycles: c, reviews, now: dayIso(46) });
    expect(codes(a)).toEqual(['donor_no_improvement']);
    expect(a[0].message).toMatch(/POD 31/);
    // Getting smaller: no alert. Under 2 weeks: no alert.
    const better = donorSiteCycles([{ day: 30, pct: 70 }, { day: 45, pct: 85 }]);
    expect(donorSiteAlerts({ cycles: better, reviews, now: dayIso(46) })).toEqual([]);
    const early = donorSiteCycles([{ day: 30, pct: 70 }, { day: 40, pct: 65 }]);
    expect(donorSiteAlerts({ cycles: early, reviews, now: dayIso(41) })).toEqual([]);
  });
});

describe('curve markers', () => {
  it('letters every breakdown, treatment change, swab, biopsy and result on the day axis', () => {
    const cycles = donorSiteCycles(SERIES.slice(0, 6));
    const m = donorTimelineMarkers({
      cycles,
      reviews: [
        { day: 50, treatments: ['A'] }, { day: 57, treatments: ['A'] }, { day: 64, treatments: ['A', 'B'] },
      ],
      orders: [{ day: 50, kind: 'swab', test: 'Quantitative wound swab (M/C/S)', resultDay: 53 }],
    });
    expect(m.map((x) => `${x.code}@${x.day}`)).toEqual(['B1@49', 'T@50', 'S@50', 'R@53', 'T@64', 'B2@84']);
    expect(m.find((x) => x.code === 'T' && x.day === 64)!.label).toMatch(/changed/);
  });

  it('counts a treatment change only when the accepted lines change', () => {
    expect(donorTreatmentChanges([{ day: 1, treatments: ['A', 'B'] }, { day: 8, treatments: ['B', 'A'] }, { day: 15, treatments: [] }])).toHaveLength(1);
  });
});

describe('signed reviews become events', () => {
  it('reads date, red flags, accepted treatment lines, steroid stop and biopsy for the linked site only', () => {
    const reviews = [
      {
        id: 1, signed_at: '2026-02-01T09:00:00Z', signed_by_name: 'Dr Test Fictional',
        data: {
          answers: {
            ds_time: { graft_site_id: 5 }, ds_exam: { exam_date: '2026-01-31' },
            ds_red: { emergency: ['None'] }, ds_work: { steroid_stop: '2026-02-14', biopsy: 'Taken — awaiting the result' },
          },
          plan: [
            { text: 'Silicone contact layer', kind: 'treatment', include: true },
            { text: 'Steroid', kind: 'treatment', include: false },
            { text: 'FBC', kind: 'investigation', include: true },
          ],
        },
      },
      { id: 2, signed_at: '2026-02-02T09:00:00Z', data: { answers: { ds_time: { graft_site_id: 9 } } } },
    ];
    const ev = donorReviewEvents(reviews, { id: 5 }, { operation_date: OP });
    expect(ev).toHaveLength(1);
    expect(ev[0]).toMatchObject({
      date: '2026-01-31', day: 30, redFlags: [], treatments: ['Silicone contact layer'],
      steroidStop: '2026-02-14', biopsyTaken: true, recordedBy: 'Dr Test Fictional',
    });
  });
});

describe('server wiring (source checks)', () => {
  const api = readFileSync('api/skin-grafts.js', 'utf8');
  const wounds = readFileSync('api/wounds.js', 'utf8');
  const vercel = JSON.parse(readFileSync('vercel.json', 'utf8'));

  it('stores a donor alert only once per site: no open alert of that code, never the same message', () => {
    expect(api).toMatch(/code = \$4::varchar\s+AND \(acknowledged_at IS NULL OR message = \$5::text\)/);
  });

  it('a healed wound whose latest photograph is open returns to the active list', () => {
    expect(wounds).toMatch(/CASE WHEN status = 'healed' AND \$3::numeric > 0 THEN 'active' ELSE status END/);
  });

  it('sweeps donor sites daily behind CRON_SECRET', () => {
    expect(vercel.crons.map((c: { path: string }) => c.path)).toContain('/api/cron/donor-sites');
    expect(vercel.rewrites.find((r: { source: string }) => r.source === '/api/cron/donor-sites').destination).toBe('/api/skin-grafts?sweep=donor');
    expect(api).toMatch(/cronAuthorised\(req\)/);
  });
});
