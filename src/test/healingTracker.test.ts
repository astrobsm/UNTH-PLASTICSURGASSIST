// @vitest-environment node
/** The wound healing tracker's four flag rules (synthetic wounds only). */
import { describe, it, expect } from 'vitest';
import { areaPoints, sortRows, trackWound, HEALING_TRACKER_RULES, THRESHOLD_STATUS, type TrackerAssessment } from '../clinical/trackers/healingTracker';

const NOW = new Date('2026-12-31T10:00:00Z');
const daysAgo = (d: number) => new Date(NOW.getTime() - d * 86_400_000).toISOString();
const W = { id: 1, patient_id: 7, status: 'active' };
let n = 0;
const a = (dAgo: number, area: number | string | null, extra: Partial<TrackerAssessment> = {}): TrackerAssessment => ({ id: ++n, assessed_at: daysAgo(dAgo), area_cm2: area, ...extra });
const ids = (as: TrackerAssessment[]) => trackWound(W, as, NOW).flags.map(f => f.id).sort();

describe('healing tracker rules', () => {
  it('labels the thresholds as CAREBRIDGE-confirmed, awaiting UNTH', () => {
    expect(THRESHOLD_STATUS).toMatch(/confirmed for CAREBRIDGE 30 Dec 2026/);
    expect(THRESHOLD_STATUS).toMatch(/awaiting UNTH confirmation/);
    expect(HEALING_TRACKER_RULES).toMatchObject({ reductionPctBy4Weeks: 40, biopsyAfterDays: 84, growthPct: 25, staleDays: 14 });
  });

  it('amber when less than 40% smaller at about 4 weeks', () => {
    const r = trackWound(W, [a(30, 10), a(2, 7)], NOW); // 30% smaller at day 28
    expect(r.flags.map(f => f.id)).toEqual(['under_40_at_4wk']);
    expect(r.flags[0].level).toBe('amber');
  });

  it('no 4-week flag when 40% or more smaller, or before day 21', () => {
    expect(ids([a(30, 10), a(2, 6)])).toEqual([]);          // exactly 40%
    expect(ids([a(14, 10), a(1, 9.5)])).toEqual([]);         // only 13 days in: too early
  });

  it('red: not healed at 12 weeks (consider biopsy)', () => {
    const r = trackWound(W, [a(90, 10), a(60, 5), a(30, 3), a(3, 2.5)], NOW);
    const f = r.flags.find(x => x.id === 'not_healed_12wk');
    expect(f?.level).toBe('red');
    expect(f?.text).toMatch(/biopsy/i);
    expect(ids([a(83, 10), a(55, 5), a(3, 4.9)])).not.toContain('not_healed_12wk'); // day 83
  });

  it('red: 25% or more bigger between the last two measurements', () => {
    const r = trackWound(W, [a(10, 8), a(3, 10)], NOW);
    expect(r.flags.find(x => x.id === 'growing')?.level).toBe('red');
    expect(ids([a(10, 8), a(3, 9.9)])).not.toContain('growing'); // 23.75%
  });

  it('amber: no measurement or photograph for more than 14 days', () => {
    expect(ids([a(20, 5), a(15, 4.9)])).toEqual(['not_measured']);
    expect(ids([a(20, 5), a(14, 4.9)])).toEqual([]);
    // A photograph without a measurement still counts as seen.
    expect(ids([a(20, 5), a(16, 4.9), a(2, null, { has_photo: true })])).toEqual([]);
    expect(trackWound(W, [], NOW).flags.map(f => f.id)).toEqual(['not_measured']);
  });

  it('uses the traced area, else length x width', () => {
    const pts = areaPoints([a(5, null, { length_cm: 4, width_cm: 2.5 }), a(1, '3.20')]);
    expect(pts.map(p => [p.area, p.source])).toEqual([[10, 'lxw'], [3.2, 'traced']]);
  });

  it('a healed wound carries no flags', () => {
    expect(trackWound({ ...W, status: 'healed' }, [a(200, 10), a(100, 12)], NOW).flags).toEqual([]);
    expect(trackWound(W, [a(200, 10), a(100, 0)], NOW).flags).toEqual([]);
  });

  it('sorts red, then amber, then no flags', () => {
    const red = trackWound(W, [a(10, 8), a(3, 12)], NOW);
    const amber = trackWound(W, [a(20, 5), a(16, 4.9)], NOW);
    const none = trackWound(W, [a(5, 5), a(1, 4.9)], NOW);
    expect(sortRows([none, amber, red])).toEqual([red, amber, none]);
  });
});
