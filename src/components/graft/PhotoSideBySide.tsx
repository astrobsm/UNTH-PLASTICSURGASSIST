/**
 * Two photographs of the same site side by side, chosen by date (owner's
 * brief, section 8). When both were calibrated they are drawn at the SAME
 * scale — one centimetre is the same length on screen in both — with a 1 cm
 * bar under each. Otherwise each fills its half and the screen says the two
 * are not at the same scale.
 */
import { useEffect, useMemo, useRef, useState } from 'react';
import { Columns } from 'lucide-react';
import type { SeriesPoint } from '../../services/skinGraftService';
import { StoredWoundImage } from '../wound/StoredWoundImage';

/**
 * Display widths for two photographs at one scale. Each photo i is shown at
 * c / ppc_i screen pixels per image pixel, so 1 cm = c screen pixels in both;
 * c is the largest value that lets both fit in their columns.
 */
export function sameScaleWidths(
  a: { naturalWidth: number; pixelsPerCm: number },
  b: { naturalWidth: number; pixelsPerCm: number },
  columnWidth: number,
): { widths: [number, number]; pxPerCm: number } | null {
  const ok = (x: { naturalWidth: number; pixelsPerCm: number }) => x.naturalWidth > 0 && x.pixelsPerCm > 0;
  if (!ok(a) || !ok(b) || !(columnWidth > 0)) return null;
  // Width in cm of each photograph; the wider one fills its column.
  const cmA = a.naturalWidth / a.pixelsPerCm;
  const cmB = b.naturalWidth / b.pixelsPerCm;
  const pxPerCm = columnWidth / Math.max(cmA, cmB);
  return { widths: [cmA * pxPerCm, cmB * pxPerCm], pxPerCm };
}

const fmt = (iso: string) => new Date(iso).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' });

export function PhotoSideBySide({ series }: { series: SeriesPoint[] }) {
  const photos = useMemo(() => series.filter((p) => p.imageUrl), [series]);
  const [left, setLeft] = useState<number | null>(photos[0]?.assessmentId ?? null);
  const [right, setRight] = useState<number | null>(photos[photos.length - 1]?.assessmentId ?? null);
  const [sizes, setSizes] = useState<Record<number, number>>({});
  const [col, setCol] = useState(0);
  const boxRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = boxRef.current;
    if (!el) return;
    const measure = () => setCol(Math.max(0, (el.clientWidth - 8) / 2));
    measure();
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(measure) : null;
    ro?.observe(el);
    return () => ro?.disconnect();
  }, []);

  if (photos.length < 2) return null;
  const a = photos.find((p) => p.assessmentId === left) || photos[0];
  const b = photos.find((p) => p.assessmentId === right) || photos[photos.length - 1];
  const calibrated = (p: SeriesPoint) => !!p.scaleReliable && (p.pixelsPerCm ?? 0) > 0;
  const layout = calibrated(a) && calibrated(b) && sizes[a.assessmentId] && sizes[b.assessmentId]
    ? sameScaleWidths(
      { naturalWidth: sizes[a.assessmentId], pixelsPerCm: a.pixelsPerCm as number },
      { naturalWidth: sizes[b.assessmentId], pixelsPerCm: b.pixelsPerCm as number },
      col,
    )
    : null;
  const notSame = !(calibrated(a) && calibrated(b));

  const pickerFor = (value: number, set: (n: number) => void, label: string) => (
    <label className="block text-xs text-gray-600 min-w-0">{label}
      <select value={value} onChange={(e) => set(Number(e.target.value))}
        className="mt-1 w-full rounded-lg border px-2 py-1.5 text-sm bg-white">
        {photos.map((p) => (
          <option key={p.assessmentId} value={p.assessmentId}>
            {fmt(p.capturedAt)}{p.day != null ? ` · POD ${p.day}` : ''}{calibrated(p) ? '' : ' · no scale'}
          </option>
        ))}
      </select>
    </label>
  );

  const panel = (p: SeriesPoint, i: 0 | 1) => (
    <figure className="min-w-0 flex flex-col items-center" data-testid={`compare-${i === 0 ? 'left' : 'right'}`}>
      <StoredWoundImage src={p.imageUrl} alt={`Photograph of ${fmt(p.capturedAt)}`}
        className="rounded-lg border bg-gray-50 max-w-full h-auto"
        style={layout ? { width: layout.widths[i] } : { width: '100%' }}
        onLoad={({ width }) => setSizes((s) => (s[p.assessmentId] === width ? s : { ...s, [p.assessmentId]: width }))} />
      {layout && (
        <div className="mt-1 flex items-center gap-1 text-[10px] text-gray-600" aria-label="Scale bar: 1 centimetre">
          <span className="inline-block h-1.5 bg-gray-800" style={{ width: layout.pxPerCm }} /> 1 cm
        </div>
      )}
      <figcaption className="mt-1 text-[11px] text-gray-700 text-center">
        {fmt(p.capturedAt)}{p.day != null ? ` · POD ${p.day}` : ''}
        {p.closurePct != null ? ` · ${p.closurePct.toFixed(0)}% closed` : ''}
        {!calibrated(p) && ' · no scale (visual record)'}
      </figcaption>
    </figure>
  );

  return (
    <div className="rounded-xl border p-3 space-y-2" data-testid="photo-side-by-side">
      <p className="text-sm font-semibold text-gray-800 flex items-center gap-1.5"><Columns className="w-4 h-4" /> Side by side</p>
      <div className="grid grid-cols-2 gap-2">
        {pickerFor(a.assessmentId, setLeft, 'Earlier')}
        {pickerFor(b.assessmentId, setRight, 'Later')}
      </div>
      <div ref={boxRef} className="grid grid-cols-2 gap-2 items-start">
        {panel(a, 0)}
        {panel(b, 1)}
      </div>
      <p className="text-[11px] text-gray-600" data-testid="compare-scale-note">
        {notSame
          ? 'Not at the same scale: at least one of these photographs has no calibration, so sizes cannot be compared by eye.'
          : layout ? 'Same scale: 1 cm is the same length in both photographs.' : 'Loading the photographs…'}
      </p>
    </div>
  );
}

export default PhotoSideBySide;
