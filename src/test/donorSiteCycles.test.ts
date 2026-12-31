/**
 * Donor site Phase 1: the heal-peel-heal cycle, "closed" is not "healed",
 * old photographs keep their own date, and an older photograph added later
 * redoes the comparisons after it. Fictional data only.
 */
import { describe, it, expect } from 'vitest';
import {
  classifyTrend, predictCompletion, donorSiteCycles, comparabilityChain,
  DONOR_SITE_THRESHOLDS, postoperativeDay,
} from '../../api/_lib/graftAnalysis.js';
import { donorBaselineArea } from '../../api/skin-grafts.js';
import { assessmentDateFor, NO_DATE_REASON } from '../utils/photoAssessmentDate';

// The series from the owner's brief (section 4, fault 3).
const DAYS = [14, 21, 35, 49, 63, 84, 105, 126, 150, 175];
const PCTS = [60, 95, 100, 82, 98, 80, 97, 83, 96, 85];
const SERIES = DAYS.map((day, i) => ({ day, pct: PCTS[i] }));

describe('heal-peel-heal series from the brief', () => {
  it('is recurrent breakdown (cycling) with 4 breakdowns', () => {
    const c = donorSiteCycles(SERIES);
    expect(c.state).toBe('cycling');
    expect(c.breakdownCount).toBe(4);
    expect(c.breakdowns.map((b) => b.day)).toEqual([49, 84, 126, 175]);
    expect(classifyTrend(SERIES, { kind: 'donor' }).trend).toBe('cycling');
  });

  it('gives no completion date at any visit from the first breakdown on', () => {
    for (let n = 4; n <= SERIES.length; n++) {
      const p = predictCompletion(SERIES.slice(0, n), { kind: 'donor' });
      expect(p.predictedDay, `after ${n} photographs`).toBeUndefined();
    }
    const full = predictCompletion(SERIES, { kind: 'donor' });
    expect(full.ok).toBe(false);
    expect(full.cycling).toBe(true);
  });

  it('reports the closed intervals, peaks and total days open, keeping every healed spell', () => {
    const c = donorSiteCycles(SERIES);
    expect(c.cycles).toHaveLength(5);
    expect(c.cycles.filter((x) => x.brokeDownDay != null).map((x) => x.daysClosed)).toEqual([28, 21, 21, 25]);
    expect(c.longestClosedDays).toBe(28);
    expect(c.closedIntervalTrend).toBe('shortening');
    expect(c.cycles[0].peakOpenPct).toBe(40);
    expect(c.totalDaysOpen).toBe(21 + 14 + 21 + 24 + 0);
  });

  it('fits only the current cycle after a single breakdown', () => {
    // Closed by day 21, broke down day 35, then closing again.
    const pts = [{ day: 10, pct: 50 }, { day: 21, pct: 96 }, { day: 35, pct: 60 }, { day: 42, pct: 75 }, { day: 49, pct: 88 }];
    const t = classifyTrend(pts, { kind: 'donor' });
    expect(t.reason).toMatch(/Broke down on POD 35/);
    expect(['expected', 'accelerated']).toContain(t.trend);
    const p = predictCompletion(pts, { kind: 'donor' });
    expect(p.ok).toBe(true);
    expect(p.basis).toMatch(/POD 35–49/);
  });
});

describe('breakdown rules', () => {
  it('a blister recorded by the clinician is a breakdown even when the area is under 5%', () => {
    const c = donorSiteCycles([{ day: 14, pct: 97 }, { day: 21, pct: 98, clinicianBreakdown: true }]);
    expect(c.breakdownCount).toBe(1);
    expect(c.breakdowns[0].clinicianRecorded).toBe(true);
    expect(c.state).toBe('breakdown');
  });

  it('measures against the harvest area when given, not against the closure %', () => {
    // Harvest 50 cm²: 1 cm² open is closed (2%), 3 cm² open is 6% = breakdown.
    const pts = [{ day: 14, pct: 98, openAreaCm2: 1 }, { day: 28, pct: 96, openAreaCm2: 3 }];
    expect(donorSiteCycles(pts, { baselineAreaCm2: 50 }).breakdownCount).toBe(1);
    // Without the harvest area the 96% closure alone is still closed.
    expect(donorSiteCycles(pts).breakdownCount).toBe(0);
  });

  it('the baseline is the harvest area, else the locked baseline, else the first measured area', () => {
    expect(donorBaselineArea({ defect_area_cm2: '60', baseline_area_cm2: 40 }, [])).toBe(60);
    expect(donorBaselineArea({ defect_area_cm2: null, baseline_area_cm2: '40' }, [])).toBe(40);
    expect(donorBaselineArea({}, [{ openAreaCm2: null }, { openAreaCm2: 33 }])).toBe(33);
    expect(donorBaselineArea({}, [])).toBeNull();
  });

  it('open sites are expected to day 21, delayed after, non-healing from day 28', () => {
    expect(donorSiteCycles([{ day: 7, pct: 30 }, { day: 14, pct: 60 }]).state).toBe('expected');
    expect(donorSiteCycles([{ day: 14, pct: 60 }, { day: 24, pct: 80 }]).state).toBe('delayed');
    expect(donorSiteCycles([{ day: 14, pct: 60 }, { day: 28, pct: 80 }]).state).toBe('non_healing');
  });

  it('keeps every threshold in one draft object with an evidence tag', () => {
    expect(DONOR_SITE_THRESHOLDS.draft).toBe(true);
    for (const [k, v] of Object.entries(DONOR_SITE_THRESHOLDS)) {
      if (k === 'draft') continue;
      expect((v as { basis: string }).basis).toMatch(/^\[(Donor|General|Judgement)\]/);
    }
  });
});

describe('closed is not healed', () => {
  it('one closed photograph reads "closed, durability not yet confirmed", never complete', () => {
    const p = predictCompletion([{ day: 7, pct: 50 }, { day: 14, pct: 100 }], { kind: 'donor' });
    expect(p.closedUnconfirmed).toBe(true);
    expect(p.alreadyComplete).toBeUndefined();
    expect(p.reason).toMatch(/durability not yet confirmed/);
    expect(donorSiteCycles([{ day: 7, pct: 50 }, { day: 14, pct: 100 }]).state).toBe('closed_unconfirmed');
  });

  it('durably healed only after two clinician confirmations, no dressing, 14+ days apart', () => {
    const base = [{ day: 7, pct: 50 }, { day: 14, pct: 100, clinicianClosed: true, noDressing: true }];
    expect(donorSiteCycles([...base, { day: 21, pct: 100, clinicianClosed: true, noDressing: true }]).state).toBe('closed_unconfirmed');
    expect(donorSiteCycles([...base, { day: 28, pct: 100, clinicianClosed: true, noDressing: true }]).state).toBe('durably_healed');
    expect(donorSiteCycles([...base, { day: 28, pct: 100, clinicianClosed: true, noDressing: false }]).state).toBe('closed_unconfirmed');
  });
});

describe('photographs keep their own date', () => {
  const now = new Date('2026-12-31T10:00:00');

  it('a photo taken on 1 November and picked today is dated, and plotted, on 1 November', () => {
    const r = assessmentDateFor({ capturedAt: '2026-11-01T09:30:00Z', dateKnown: true }, null, now);
    expect(r).toEqual({ ok: true, iso: '2026-11-01T09:30:00.000Z' });
    // Harvested 20 October: the point sits on POD 12, not POD 72 (today).
    expect(postoperativeDay('2026-10-20', (r as { iso: string }).iso)).toBe(12);
  });

  it('a photo with no date cannot be saved until a date is entered', () => {
    const picked = { capturedAt: now.toISOString(), dateKnown: false };
    expect(assessmentDateFor(picked, '', now)).toEqual({ ok: false, reason: NO_DATE_REASON });
    expect(assessmentDateFor(picked, '2027-01-05', now).ok).toBe(false);
    const ok = assessmentDateFor(picked, '2026-11-15', now);
    expect(ok.ok).toBe(true);
    expect(new Date((ok as { iso: string }).iso).getDate()).toBe(15);
  });

  it('a new photo from the camera is dated now', () => {
    expect(assessmentDateFor(null, null, now)).toEqual({ ok: true, iso: now.toISOString() });
  });
});

describe('back-dated photographs', () => {
  it('redoes the comparison of the photographs after an older one added later', () => {
    // B and C were compared with each other; an uncalibrated A from before B
    // is added: B now follows A and is no longer comparable.
    const before = comparabilityChain([
      { id: 2, assessedAt: '2026-11-10', scaleReliable: true, imageQualityScore: 0.9 },
      { id: 3, assessedAt: '2026-11-20', scaleReliable: true, imageQualityScore: 0.9 },
    ]);
    expect(before.find((c) => c.id === 2)?.comparable).toBe(true);
    const after = comparabilityChain([
      { id: 3, assessedAt: '2026-11-20', scaleReliable: true, imageQualityScore: 0.9 },
      { id: 1, assessedAt: '2026-11-01', scaleReliable: false, imageQualityScore: 0.9 },
      { id: 2, assessedAt: '2026-11-10', scaleReliable: true, imageQualityScore: 0.9 },
    ]);
    expect(after.map((c) => c.id)).toEqual([1, 2, 3]);
    expect(after.find((c) => c.id === 2)?.comparable).toBe(false);
    expect(after.find((c) => c.id === 3)?.comparable).toBe(true);
  });
});
