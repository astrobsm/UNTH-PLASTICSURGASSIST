/** The 4-week healing check (Wound Monitor areas) and the leg ulcer handout. Synthetic data. */
import { describe, expect, it } from 'vitest';
import { fourWeekCheck } from '../clinical/conditions/healingCheck';
import { legUlcerHandout } from '../clinical/conditions/legUlcer';

const d = (days: number) => new Date(Date.UTC(2026, 10, 1) + days * 86400000).toISOString();

describe('the 4-week healing check', () => {
  it('needs a measurement', () => {
    expect(fourWeekCheck([]).verdict).toBe('insufficient');
    expect(fourWeekCheck([{ at: d(0), area: 20 }]).verdict).toBe('insufficient');
  });
  it('is too early before 4 weeks', () => {
    const c = fourWeekCheck([{ at: d(0), area: 20 }, { at: d(14), area: 16 }]);
    expect(c.verdict).toBe('too_early');
    expect(c.latestReduction).toBe(20);
  });
  it('on track at 40% or more by about 4 weeks (areas as strings from the server)', () => {
    const c = fourWeekCheck([{ at: d(28), area: '11.0' }, { at: d(0), area: '20.00' }]);
    expect(c.verdict).toBe('on_track');
    expect(c.week4Reduction).toBe(45);
    expect(c.points[0].week).toBe(0);
  });
  it('not on track under 40%, and says larger when it grew', () => {
    expect(fourWeekCheck([{ at: d(0), area: 20 }, { at: d(30), area: 15 }]).verdict).toBe('not_on_track');
    expect(fourWeekCheck([{ at: d(0), area: 20 }, { at: d(28), area: 24 }]).text).toMatch(/20% larger/);
  });
  it('healed at zero', () => {
    expect(fourWeekCheck([{ at: d(0), area: 20 }, { at: d(70), area: 0 }]).verdict).toBe('healed');
  });
});

describe('the leg ulcer handout', () => {
  const venous = { lu_ulcer: { cause: 'Venous', venous_signs: ['Ankle swelling'] }, lu_vasc: { abpi: 0.95 }, manage: { primary: ['Foam'], frequency: 'Twice weekly' } };
  it('venous with a safe ABPI explains the compression and stockings for life', () => {
    const h = legUlcerHandout(venous)!;
    const all = h.sections.flatMap(s => s.lines).join('\n');
    expect(all).toMatch(/Do not cut it/);
    expect(all).toMatch(/stockings every day for life/);
    expect(all).toMatch(/Foam, changed twice weekly/);
  });
  it('no ABPI: no tight wrapping yet', () => {
    const all = legUlcerHandout({ ...venous, lu_vasc: {} })!.sections.flatMap(s => s.lines).join('\n');
    expect(all).toMatch(/before a compression bandage can be used safely/);
    expect(all).not.toMatch(/Do not cut it/);
  });
  it('arterial: no bandage, leg not raised', () => {
    const all = legUlcerHandout({ lu_ulcer: { cause: 'Arterial' }, lu_vasc: { abpi: 0.4 } })!.sections.flatMap(s => s.lines).join('\n');
    expect(all).toMatch(/Do NOT use a tight bandage/);
    expect(all).not.toMatch(/Raise your legs above/);
  });
  it('nothing until the cause is recorded', () => {
    expect(legUlcerHandout({})).toBeNull();
  });
});
