/**
 * Trace the margin — calibration, margin geometry, patch clipping/overlap,
 * remainder and rounding. Includes the worked example from the specification.
 */
import { describe, it, expect } from 'vitest';
import {
  parseCm, scaleFromLine, shortLineWarning, measureMargin, computePatchTrace, largestRemainder,
  tissueTotalExceeds100, closesShape, type TracedPatch,
} from '../services/woundPatchTrace';

const sq = (x: number, y: number, s: number) => [{ x, y }, { x: x + s, y }, { x: x + s, y: y + s }, { x, y: y + s }];
const patch = (id: string, tissue: TracedPatch['tissue'], points = sq(0, 0, 1)): TracedPatch => ({ id, tissue, points });

describe('calibration', () => {
  it('parses commas and rejects nonsense', () => {
    expect(parseCm('2,5')).toBe(2.5);
    expect(parseCm(' 8.56 ')).toBe(8.56);
    expect(parseCm('0')).toBeNull();
    expect(parseCm('abc')).toBeNull();
    expect(parseCm('-3')).toBeNull();
  });
  it('a 200 px line set to 2 cm is 100 px/cm', () => {
    expect(scaleFromLine({ x: 10, y: 10 }, { x: 210, y: 10 }, 2)).toBe(100);
    expect(scaleFromLine({ x: 0, y: 0 }, { x: 0, y: 0 }, 2)).toBeNull();
    expect(scaleFromLine({ x: 0, y: 0 }, { x: 3, y: 4 }, null)).toBeNull();
  });
  it('warns when the line is very short', () => {
    expect(shortLineWarning({ x: 0, y: 0 }, { x: 40, y: 0 }, 1000, 800)).toMatch(/very short/);
    expect(shortLineWarning({ x: 0, y: 0 }, { x: 400, y: 0 }, 1000, 800)).toBeNull();
  });
});

describe('margin geometry', () => {
  it('area by shoelace, perimeter, length and perpendicular width', () => {
    expect(measureMargin(sq(100, 100, 200), 100)).toEqual({ areaCm2: 4, perimeterCm: 8, lengthCm: 2.83, widthCm: 2.83 });
    const rect = [{ x: 0, y: 0 }, { x: 600, y: 0 }, { x: 600, y: 100 }, { x: 0, y: 100 }];
    const m = measureMargin(rect, 100)!;
    expect(m.areaCm2).toBe(6);
    expect(m.perimeterCm).toBe(14);
    expect(m.lengthCm).toBeCloseTo(6.08, 2);   // the diagonal is the longest dimension
    expect(m.widthCm).toBeGreaterThan(0.9);
    expect(measureMargin(rect.slice(0, 2), 100)).toBeNull();
  });
});

describe('worked example', () => {
  // 200 px line = 2 cm → 100 px/cm; wound 200×200 px; two 50×50 slough; one 100×100 granulation.
  const pixelsPerCm = scaleFromLine({ x: 0, y: 0 }, { x: 200, y: 0 }, 2)!;
  const woundPx = sq(100, 100, 200);
  const patches = [
    patch('s1', 'slough', sq(110, 110, 50)),
    patch('s2', 'slough', sq(240, 110, 50)),
    patch('g1', 'granulation', sq(150, 180, 100)),
  ];
  it('traced patches and the untraced remainder', () => {
    const r = computePatchTrace({ woundPx, patches, pixelsPerCm, remainder: null })!;
    expect(r.margin).toMatchObject({ areaCm2: 4, perimeterCm: 8 });
    expect(r.tissues.slough).toMatchObject({ tracedCm2: 0.5, tracedPct: 12.5 });
    expect(r.tissues.granulation).toMatchObject({ tracedCm2: 1, tracedPct: 25 });
    expect(r.untracedCm2).toBe(2.5);
    expect(r.untracedPct).toBe(62.5);
    expect(r.unassignedPct).toBe(62.5);
  });
  it('remainder "mostly granulation" → granulation 87.5 %, slough 12.5 %, total 100 %', () => {
    const r = computePatchTrace({ woundPx, patches, pixelsPerCm, remainder: 'granulation' })!;
    expect(r.tissues.granulation.finalPct).toBe(87.5);
    expect(r.tissues.slough.finalPct).toBe(12.5);
    expect(r.tissues.granulation.remainderCm2).toBe(2.5);
    expect(r.unassignedPct).toBe(0);
    const total = Object.values(r.tissues).reduce((s, t) => s + t.finalPct, 0);
    expect(total).toBeCloseTo(100, 6);
  });
  it('leave unassigned → total under 100 %', () => {
    const r = computePatchTrace({ woundPx, patches, pixelsPerCm, remainder: 'unassigned' })!;
    const total = Object.values(r.tissues).reduce((s, t) => s + t.finalPct, 0);
    expect(total).toBeCloseTo(37.5, 6);
    expect(r.unassignedPct).toBe(62.5);
  });
});

describe('clipping and overlap', () => {
  const woundPx = sq(0, 0, 200);
  it('a patch partly outside the margin counts only inside, and is flagged', () => {
    const r = computePatchTrace({ woundPx, patches: [patch('a', 'necrotic', sq(150, 0, 100))], pixelsPerCm: 100, remainder: null })!;
    expect(r.tissues.necrotic.tracedCm2).toBe(0.5);   // 50×100 px inside
    expect(r.patches[0].outsidePct).toBeCloseTo(50, 0);
    expect(r.outsideIds).toEqual(['a']);
  });
  it('overlap goes to the patch traced first, never counted twice', () => {
    const r = computePatchTrace({
      woundPx, pixelsPerCm: 100, remainder: null,
      patches: [patch('first', 'slough', sq(0, 0, 100)), patch('second', 'granulation', sq(50, 0, 100))],
    })!;
    expect(r.tissues.slough.tracedCm2).toBe(1);        // the whole 100×100
    expect(r.tissues.granulation.tracedCm2).toBe(0.5); // only its non-overlapping half
    expect(r.patches[1].overlapPct).toBeCloseTo(50, 0);
    expect(r.overlapIds).toEqual(['second']);
    expect(r.untracedCm2).toBe(2.5);
  });
});

describe('rounding and helpers', () => {
  it('largest remainder sums exactly', () => {
    expect(largestRemainder([1, 1, 1])).toEqual([33.4, 33.3, 33.3]);
    expect(largestRemainder([1, 1, 1]).reduce((a, b) => a + b, 0)).toBeCloseTo(100, 9);
    expect(largestRemainder([0, 0])).toEqual([0, 0]);
  });
  it('warns over 100 %', () => {
    expect(tissueTotalExceeds100([60, 30, '20', null])).toBe(true);
    expect(tissueTotalExceeds100([60, 30, 10])).toBe(false);
  });
  it('a tap near the first point closes a click-points shape', () => {
    const pts = sq(0, 0, 100);
    expect(closesShape(pts, { x: 4, y: 3 }, 10)).toBe(true);
    expect(closesShape(pts, { x: 50, y: 50 }, 10)).toBe(false);
    expect(closesShape(pts.slice(0, 2), { x: 0, y: 0 }, 10)).toBe(false);
  });
  it('a large wound is sampled coarser but stays accurate', () => {
    const r = computePatchTrace({ woundPx: sq(0, 0, 3000), pixelsPerCm: 100, remainder: null,
      patches: [patch('g', 'granulation', sq(0, 0, 1500))] })!;
    expect(r.tissues.granulation.tracedPct).toBeCloseTo(25, 0);
  });
});
