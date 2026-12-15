/**
 * Trace the margin — the measuring maths (pure, unit-tested).
 *
 * Everything is in IMAGE PIXELS of the photograph, never screen pixels, so a
 * measurement does not depend on window size or zoom.
 *
 *  1. Scale: a two-point line across a reference of known length →
 *     pixelsPerCm = distance(A, B) / cm.
 *  2. Wound margin: one closed polygon → area (shoelace), perimeter, length
 *     (longest dimension) and width (widest perpendicular to the length).
 *  3. Tissue patches, traced in any order and labelled after closing. Each
 *     patch counts only inside the wound margin (clipped), and where patches
 *     overlap the overlap belongs to the patch traced FIRST — nothing is
 *     counted twice. Composition is found by sampling the wound on a grid
 *     aligned to pixel centres.
 *  4. The untraced remainder is assigned to one tissue or left unassigned.
 *     Percentages are rounded to 0.1 % by the largest-remainder method, so with
 *     the remainder assigned they add up to exactly 100 %.
 */
import { calibrationFromLine, pointInPolygon } from './tracedRegions';
import { measureContour, polygonArea, type Point } from './woundContourGeometry';

export type { Point };
/**
 * What a traced patch can be labelled. The first four are the wound-bed
 * tissues that have their own columns on the assessment; exposed bone and a
 * foreign body are findings the clinician traces where they are seen, and
 * their share is kept with the saved trace (`composition`).
 */
export const PATCH_TISSUES = ['granulation', 'slough', 'necrotic', 'epithelial', 'bone', 'foreign_body'] as const;
export type PatchTissue = typeof PATCH_TISSUES[number];
/**
 * What the untraced remainder can be called. Bone and a foreign body are
 * never assumed: they are only ever counted where someone has traced them.
 */
export const REMAINDER_TISSUES = ['granulation', 'slough', 'necrotic', 'epithelial'] as const;
export type RemainderTissue = typeof REMAINDER_TISSUES[number];
export type RemainderChoice = RemainderTissue | 'unassigned';

export const PATCH_STYLE: Record<PatchTissue | 'wound' | 'scale', { label: string; stroke: string; fill: string }> = {
  wound:       { label: 'Wound margin',   stroke: '#111827', fill: 'rgba(17,24,39,0.06)' },
  scale:       { label: 'Scale line',     stroke: '#2563eb', fill: 'transparent' },
  granulation: { label: 'Granulation',    stroke: '#dc2626', fill: 'rgba(220,38,38,0.38)' },
  slough:      { label: 'Slough',         stroke: '#ca8a04', fill: 'rgba(234,179,8,0.48)' },
  necrotic:    { label: 'Eschar / necrotic', stroke: '#111827', fill: 'rgba(17,24,39,0.60)' },
  epithelial:  { label: 'Epithelialised', stroke: '#db2777', fill: 'rgba(244,114,182,0.42)' },
  bone:        { label: 'Exposed bone',   stroke: '#a8a29e', fill: 'rgba(245,245,220,0.70)' },
  foreign_body:{ label: 'Foreign body',   stroke: '#7c3aed', fill: 'rgba(124,58,237,0.40)' },
};

/** Quick picks for the length of the calibration line. */
export const SCALE_QUICK_PICKS: { label: string; cm: number }[] = [
  { label: 'Printed marker 5 cm', cm: 5 },
  { label: 'Printed marker 10 cm', cm: 10 },
  { label: '1 cm', cm: 1 },
  { label: '2 cm', cm: 2 },
  { label: 'Card long edge 8.56 cm', cm: 8.56 },
  { label: 'Card short edge 5.4 cm', cm: 5.4 },
];

/** "2,5" or "2.5" → 2.5; anything not a positive number → null. */
export function parseCm(input: string | number | null | undefined): number | null {
  if (typeof input === 'number') return input > 0 && Number.isFinite(input) ? input : null;
  const s = String(input ?? '').trim().replace(',', '.');
  if (!/^\d*\.?\d+$/.test(s)) return null;
  const n = parseFloat(s);
  return n > 0 && Number.isFinite(n) ? n : null;
}

export const distancePx = (a: Point, b: Point) => Math.hypot(b.x - a.x, b.y - a.y);

/** px/cm from the two ends of the line and its real length. */
export function scaleFromLine(a: Point, b: Point, cm: number | null): number | null {
  return cm ? calibrationFromLine(a, b, cm) : null;
}

/**
 * Why the line may give a poor scale: under 60 px, or under 5 % of the photo's
 * diagonal, a one-pixel error in tapping its ends is a large error in the scale.
 */
export function shortLineWarning(a: Point, b: Point, imageW: number, imageH: number): string | null {
  const d = distancePx(a, b);
  if (d < 60 || d < 0.05 * Math.hypot(imageW, imageH)) {
    return 'This line is very short — zoom in and tap the ends of a longer reference for an accurate scale.';
  }
  return null;
}

export interface MarginMeasurements { areaCm2: number; perimeterCm: number; lengthCm: number; widthCm: number }

/** Area, perimeter, length and width of a closed outline in image pixels. */
export function measureMargin(woundPx: Point[], pixelsPerCm: number): MarginMeasurements | null {
  if (woundPx.length < 3 || !(pixelsPerCm > 0)) return null;
  const cm = woundPx.map(p => ({ x: p.x / pixelsPerCm, y: p.y / pixelsPerCm }));
  const m = measureContour(cm);
  return { areaCm2: m.area, perimeterCm: m.perimeter, lengthCm: m.length, widthCm: m.width };
}

export interface TracedPatch { id: string; tissue: PatchTissue; points: Point[] }

export interface PatchSummary {
  id: string;
  tissue: PatchTissue;
  /** Area this patch contributes after clipping and overlap, cm². */
  countedCm2: number;
  /** Share of the patch drawn outside the wound margin (0–100). */
  outsidePct: number;
  /** Share of the patch (inside the margin) already taken by an earlier patch (0–100). */
  overlapPct: number;
}

export interface TissueLine {
  tissue: PatchTissue;
  tracedCm2: number;
  tracedPct: number;
  remainderCm2: number;
  /** Final % — traced plus the remainder when assigned to this tissue. */
  finalPct: number;
}

export interface PatchTraceResult {
  margin: MarginMeasurements;
  /** Wound outline in cm, relative to its centroid (for the healing map). */
  contourCm: Point[];
  patches: PatchSummary[];
  tissues: Record<PatchTissue, TissueLine>;
  untracedCm2: number;
  untracedPct: number;
  /** % left unassigned after the remainder choice (0 when assigned). */
  unassignedPct: number;
  /** Patch ids drawn partly outside the margin / overlapping an earlier patch. */
  outsideIds: string[];
  overlapIds: string[];
}

/** Values (any scale) → numbers with `decimals` places summing to `total`, by largest remainder. */
export function largestRemainder(values: number[], total = 100, decimals = 1): number[] {
  const unit = 10 ** decimals;
  const sum = values.reduce((s, v) => s + Math.max(0, v), 0);
  if (sum <= 0) return values.map(() => 0);
  const scaled = values.map(v => (Math.max(0, v) / sum) * total * unit);
  const floors = scaled.map(v => Math.floor(v + 1e-9));
  let left = Math.round(total * unit) - floors.reduce((s, v) => s + v, 0);
  const order = scaled.map((v, i) => [v - floors[i], i] as const).sort((a, b) => b[0] - a[0] || a[1] - b[1]);
  for (const [, i] of order) { if (left <= 0) break; floors[i]++; left--; }
  return floors.map(v => v / unit);
}

const bbox = (pts: Point[]) => {
  let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
  for (const p of pts) { if (p.x < minX) minX = p.x; if (p.x > maxX) maxX = p.x; if (p.y < minY) minY = p.y; if (p.y > maxY) maxY = p.y; }
  return { minX, minY, maxX, maxY };
};

/** Grid step: one image pixel for wounds up to ~250 000 px², coarser above. */
function stepFor(woundPx: Point[], maxSamples: number) {
  const area = polygonArea(woundPx);
  return Math.max(1, Math.sqrt(area / maxSamples));
}

/**
 * The whole trace: margin measurements, per-patch clipping/overlap, per-tissue
 * areas and percentages, the untraced remainder and the final composition.
 */
export function computePatchTrace(input: {
  woundPx: Point[];
  patches: TracedPatch[];
  pixelsPerCm: number;
  remainder: RemainderChoice | null;
  maxSamples?: number;
}): PatchTraceResult | null {
  const { woundPx, pixelsPerCm } = input;
  const margin = measureMargin(woundPx, pixelsPerCm);
  if (!margin) return null;
  const patches = input.patches.filter(p => p.points.length >= 3);
  const step = stepFor(woundPx, input.maxSamples ?? 250000);
  const cellCm2 = (step * step) / (pixelsPerCm * pixelsPerCm);

  // Centroid-relative cm outline for the healing map.
  const cx = woundPx.reduce((s, p) => s + p.x, 0) / woundPx.length;
  const cy = woundPx.reduce((s, p) => s + p.y, 0) / woundPx.length;
  const contourCm = woundPx.map(p => ({ x: (p.x - cx) / pixelsPerCm, y: (p.y - cy) / pixelsPerCm }));

  const boxes = patches.map(p => bbox(p.points));
  const inBox = (i: number, x: number, y: number) => { const b = boxes[i]; return x >= b.minX && x <= b.maxX && y >= b.minY && y <= b.maxY; };

  const counted = patches.map(() => 0);     // samples credited to each patch
  const insideAll = patches.map(() => 0);   // samples of each patch inside the margin
  let inWound = 0;
  const wb = bbox(woundPx);
  for (let y = wb.minY + step / 2; y < wb.maxY; y += step) {
    for (let x = wb.minX + step / 2; x < wb.maxX; x += step) {
      const p = { x, y };
      if (!pointInPolygon(p, woundPx)) continue;
      inWound++;
      let claimed = false;
      for (let i = 0; i < patches.length; i++) {
        if (!inBox(i, x, y) || !pointInPolygon(p, patches[i].points)) continue;
        insideAll[i]++;
        if (!claimed) { counted[i]++; claimed = true; }
      }
    }
  }

  // How much of each patch lies outside the margin: sample the patch's own box.
  const outsidePct = patches.map((pt, i) => {
    const b = boxes[i];
    const s = Math.max(1, Math.sqrt(polygonArea(pt.points) / 20000));
    let total = 0, out = 0;
    for (let y = b.minY + s / 2; y < b.maxY; y += s) {
      for (let x = b.minX + s / 2; x < b.maxX; x += s) {
        const p = { x, y };
        if (!pointInPolygon(p, pt.points)) continue;
        total++;
        if (!pointInPolygon(p, woundPx)) out++;
      }
    }
    return total ? (out / total) * 100 : 0;
  });

  // Areas scale to the exact shoelace area of the margin.
  const toCm2 = (n: number) => (inWound ? (n / inWound) * margin.areaCm2 : n * cellCm2);
  const tracedCount = Object.fromEntries(PATCH_TISSUES.map(t => [t, 0])) as Record<PatchTissue, number>;
  // A patch saved under a label this version does not know is counted as untraced, not lost silently.
  patches.forEach((p, i) => { if (p.tissue in tracedCount) tracedCount[p.tissue] += counted[i]; });
  const untracedCount = Math.max(0, inWound - counted.reduce((s, v) => s + v, 0));

  const remainder = input.remainder;
  const finalCount = { ...tracedCount };
  let unassignedCount = untracedCount;
  if (remainder && remainder !== 'unassigned') { finalCount[remainder] += untracedCount; unassignedCount = 0; }

  const rawTraced = largestRemainder([...PATCH_TISSUES.map(t => tracedCount[t]), untracedCount]);
  const rawFinal = largestRemainder([...PATCH_TISSUES.map(t => finalCount[t]), unassignedCount]);
  const r2 = (n: number) => Math.round(n * 100) / 100;

  const tissues = Object.fromEntries(PATCH_TISSUES.map((t, i) => [t, {
    tissue: t,
    tracedCm2: r2(toCm2(tracedCount[t])),
    tracedPct: rawTraced[i],
    remainderCm2: remainder === t ? r2(toCm2(untracedCount)) : 0,
    finalPct: rawFinal[i],
  }])) as Record<PatchTissue, TissueLine>;

  const summaries: PatchSummary[] = patches.map((p, i) => ({
    id: p.id, tissue: p.tissue,
    countedCm2: r2(toCm2(counted[i])),
    outsidePct: Math.round(outsidePct[i] * 10) / 10,
    overlapPct: insideAll[i] ? Math.round(((insideAll[i] - counted[i]) / insideAll[i]) * 1000) / 10 : 0,
  }));

  return {
    margin, contourCm, patches: summaries, tissues,
    untracedCm2: r2(toCm2(untracedCount)),
    untracedPct: rawTraced[PATCH_TISSUES.length],
    unassignedPct: rawFinal[PATCH_TISSUES.length],
    // Small slivers from tracing along the edge are not worth a warning.
    outsideIds: summaries.filter(s => s.outsidePct >= 2).map(s => s.id),
    overlapIds: summaries.filter(s => s.overlapPct >= 2).map(s => s.id),
  };
}

/** Percentages that add up to more than 100 % (the form warns). */
export function tissueTotalExceeds100(pcts: (number | string | null | undefined)[]): boolean {
  const total = pcts.reduce<number>((s, v) => s + (Number(v) > 0 ? Number(v) : 0), 0);
  return total > 100.05;
}

/** Was a tap within `radiusPx` image pixels of the first point (closes a click-points shape)? */
export function closesShape(points: Point[], tap: Point, radiusPx: number): boolean {
  return points.length >= 3 && distancePx(points[0], tap) <= radiusPx;
}

/** The serialisable trace kept with the assessment so a reopened one shows the labelled patches. */
export interface SavedTrace {
  version: 1;
  imageWidth: number;
  imageHeight: number;
  pixelsPerCm: number;
  /** a/b/cm are absent when a detected marker was used instead of a drawn line. */
  calibration: { a?: Point; b?: Point; cm?: number; method: 'two_point' | 'detected_marker' };
  woundPx: Point[];
  patches: TracedPatch[];
  remainder: RemainderChoice | null;
  /**
   * The final percentages when the trace was finished. Exposed bone and a
   * foreign body have no column on the assessment, so this is where their
   * share is recorded; the four wound-bed tissues are also in their columns.
   */
  composition?: Partial<Record<PatchTissue, number>>;
}

/** Final % of every tissue, for keeping with the saved trace. */
export function compositionOf(result: PatchTraceResult): Partial<Record<PatchTissue, number>> {
  const out: Partial<Record<PatchTissue, number>> = {};
  for (const t of PATCH_TISSUES) if (result.tissues[t].finalPct > 0) out[t] = result.tissues[t].finalPct;
  return out;
}

/** The tissue chips a trace implies: exposed bone and foreign body, when traced. */
export function tracedFindings(trace: Pick<SavedTrace, 'patches'>): ('exposed bone' | 'foreign body')[] {
  const out: ('exposed bone' | 'foreign body')[] = [];
  if (trace.patches.some(p => p.tissue === 'bone')) out.push('exposed bone');
  if (trace.patches.some(p => p.tissue === 'foreign_body')) out.push('foreign body');
  return out;
}
