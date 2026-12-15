/**
 * Exposed bone and foreign body as traced findings, the remainder choices,
 * re-measuring a graft outline at a scale set by hand, and the service worker
 * never activating itself on install (that reloaded the app mid-scan).
 */
import { describe, it, expect } from 'vitest';
import { readFileSync } from 'fs';
import { join } from 'path';
import {
  PATCH_TISSUES, REMAINDER_TISSUES, PATCH_STYLE, computePatchTrace, compositionOf, tracedFindings,
  type TracedPatch,
} from '../services/woundPatchTrace';
import { computeTrace, REMAINDER_TISSUES as OLD_REMAINDER, TISSUES } from '../services/woundTissueTrace';
import { measurementAtScale } from '../services/manualScale';

const sq = (x: number, y: number, s: number) => [{ x, y }, { x: x + s, y }, { x: x + s, y: y + s }, { x, y: y + s }];
const patch = (id: string, tissue: TracedPatch['tissue'], points: { x: number; y: number }[]): TracedPatch => ({ id, tissue, points });

describe('wound findings', () => {
  it('offers exposed bone, eschar, slough and foreign body as patches', () => {
    expect(PATCH_TISSUES).toEqual(expect.arrayContaining(['bone', 'foreign_body', 'slough', 'necrotic', 'granulation', 'epithelial']));
    expect(PATCH_STYLE.bone.label).toBe('Exposed bone');
    expect(PATCH_STYLE.foreign_body.label).toBe('Foreign body');
    expect(PATCH_STYLE.necrotic.label).toMatch(/eschar/i);
  });

  it('the remainder is granulation, slough, eschar or epithelialised — never bone or a foreign body', () => {
    expect([...REMAINDER_TISSUES]).toEqual(['granulation', 'slough', 'necrotic', 'epithelial']);
    expect([...OLD_REMAINDER]).toEqual(['granulation', 'slough', 'necrotic', 'epithelial']);
    expect(TISSUES).toContain('bone');
  });

  it('measures traced bone and a foreign body, and the rest as the chosen remainder', () => {
    // 10 x 10 cm wound at 10 px/cm; bone 2 x 2 cm (4 %), foreign body 1 x 1 cm (1 %).
    const r = computePatchTrace({
      woundPx: sq(0, 0, 100), pixelsPerCm: 10, remainder: 'granulation',
      patches: [patch('b', 'bone', sq(10, 10, 20)), patch('f', 'foreign_body', sq(60, 60, 10))],
    })!;
    expect(r.tissues.bone.finalPct).toBeCloseTo(4, 0);
    expect(r.tissues.foreign_body.finalPct).toBeCloseTo(1, 0);
    expect(r.tissues.granulation.finalPct).toBeCloseTo(95, 0);
    const total = PATCH_TISSUES.reduce((s, t) => s + r.tissues[t].finalPct, 0);
    expect(total).toBeCloseTo(100, 5);
    const comp = compositionOf(r);
    expect(comp.bone).toBe(r.tissues.bone.finalPct);
    expect(comp.slough).toBeUndefined();
  });

  it('ticks the exposed bone and foreign body chips from the trace', () => {
    expect(tracedFindings({ patches: [patch('b', 'bone', sq(0, 0, 5))] })).toEqual(['exposed bone']);
    expect(tracedFindings({ patches: [patch('f', 'foreign_body', sq(0, 0, 5)), patch('b', 'bone', sq(0, 0, 5))] }))
      .toEqual(['exposed bone', 'foreign body']);
    expect(tracedFindings({ patches: [patch('s', 'slough', sq(0, 0, 5))] })).toEqual([]);
  });

  it('a trace saved before these findings existed still measures', () => {
    const r = computePatchTrace({
      woundPx: sq(0, 0, 100), pixelsPerCm: 10, remainder: 'unassigned',
      patches: [patch('s', 'slough', sq(0, 0, 50))],
    })!;
    expect(r.tissues.slough.finalPct).toBeCloseTo(25, 0);
    expect(r.tissues.bone.finalPct).toBe(0);
  });

  it('the auto-measure tracer counts bone over anything traced beneath it', () => {
    const r = computeTrace({
      woundPx: sq(0, 0, 100), pixelsPerCm: 10, remainder: 'granulation',
      regions: { slough: [sq(0, 0, 50)], bone: [sq(0, 0, 20)] },
    })!;
    expect(r.tissuePct.bone).toBe(4);
    expect(r.tissuePct.slough).toBe(21);
    expect(r.tissuePct.granulation).toBe(75);
  });
});

describe('graft scale set by hand', () => {
  const px = { pixelLength: 400, pixelWidth: 200, pixelArea: 60000, pixelPerimeter: 1200 };
  const contour = [{ x: 100, y: 100 }, { x: 300, y: 100 }];

  it('re-measures the outline from its pixels', () => {
    const m = measurementAtScale(px, contour, { x: 200, y: 100 }, 50)!;
    expect(m).toEqual({
      areaCm2: 24, perimeterCm: 24, lengthCm: 8, widthCm: 4,
      contourCm: [{ x: -2, y: 0 }, { x: 2, y: 0 }],
    });
  });

  it('refuses a scale that is not a positive number', () => {
    expect(measurementAtScale(px, contour, { x: 0, y: 0 }, 0)).toBeNull();
    expect(measurementAtScale(px, contour, { x: 0, y: 0 }, NaN)).toBeNull();
    expect(measurementAtScale(px, contour, { x: 0, y: 0 }, Infinity)).toBeNull();
  });
});

describe('service worker updates never interrupt work', () => {
  const root = join(__dirname, '..');
  it('a new version does not activate itself on install', () => {
    const sw = readFileSync(join(root, 'sw.ts'), 'utf8');
    const install = sw.slice(sw.indexOf("addEventListener('install'"));
    const body = install.slice(0, install.indexOf('});'));
    expect(body).not.toMatch(/skipWaiting/);
    // It still activates when the page asks.
    expect(sw).toMatch(/case 'SKIP_WAITING':\s*self\.skipWaiting\(\)/);
  });

  it('the page reloads on a new controller only when it asked or was already controlled', () => {
    const main = readFileSync(join(root, 'main.tsx'), 'utf8');
    expect(main).toMatch(/if \(refreshing \|\| \(!hadController && !updateRequested\)\) return;/);
    expect(main).toMatch(/updateRequested = true;/);
  });
});
