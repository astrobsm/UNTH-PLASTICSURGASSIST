/** Wound care review: a traced area (planimetry) beats the length × width estimate. */
import { describe, it, expect } from 'vitest';
import { woundArea, areaScore, pushScore } from '../clinical/templates/woundReview';

describe('wound review area', () => {
  it('uses the traced area when there is one', () => {
    expect(woundArea({ measure: { length: 2.8, width: 2.8, area: 4 } } as any)).toBe(4);
  });
  it('falls back to the ellipse estimate', () => {
    expect(woundArea({ measure: { length: 4, width: 2 } } as any)).toBe(6.3); // 4 × 2 × 0.785
  });
  it('the healing trajectory compares the traced area with the baseline', () => {
    const r = areaScore.compute({ measure: { length: 5, width: 5, area: 6, baseline_area: 10 } } as any)!;
    expect(r.value).toBe('6 cm²');
    expect(r.band).toBe('40% smaller than baseline');
  });
  it('PUSH keeps length × width, as the tool defines it', () => {
    const a = { measure: { length: 3, width: 3, area: 4 }, bed: { exudate_amt: 'None', granulation: 100 } } as any;
    expect(pushScore.compute(a)!.detail).toContain('area 8'); // 9 cm² (L × W, not the traced 4) → 8.1–12 band = 8
  });
});
