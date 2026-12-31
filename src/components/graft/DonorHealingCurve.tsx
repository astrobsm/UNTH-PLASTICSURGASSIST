/**
 * Closure against postoperative day, with the fitted line and where it goes.
 *
 * Drawn as inline SVG rather than through a charting library: the page already
 * carries TensorFlow and jsPDF, the shape is four elements, and a chart whose
 * geometry is in the file is a chart whose axes can be checked.
 *
 * The observed points are solid and the extrapolation is dashed, because they
 * are different kinds of claim: one is measured, the other is arithmetic about
 * the future. The prediction interval is shaded so its width — which is the
 * honest part — is the first thing visible.
 *
 * Donor sites (Phase 3): closed spells are shaded AND hatched AND labelled
 * "closed"; breakdowns (B1, B2…), treatment changes (T), swabs (S), biopsies
 * (Bx) and results (R) are lettered lines on the same day axis, and listed in
 * words under the chart — colour is never the only cue.
 */

import { useMemo } from 'react';
import type { SeriesPoint, Prediction, DonorMarker } from '../../services/skinGraftService';

interface Props {
  series: SeriesPoint[];
  prediction: Prediction | null;
  /** 'Re-epithelialization' for a donor site, 'Graft take' for a recipient. */
  label: string;
  className?: string;
  /** Donor sites: closed spells to shade (toDay null = still closed). */
  closedPeriods?: { cycle: number; fromDay: number; toDay: number | null; ongoing: boolean }[];
  /** Donor sites: events on the same day axis. */
  markers?: DonorMarker[];
}

const MARKER_STROKE: Record<DonorMarker['kind'], string> = {
  breakdown: '#dc2626', treatment: '#7c3aed', swab: '#0891b2', biopsy: '#b45309', result: '#475569',
};
const MARKER_LEGEND: [string, string][] = [
  ['B1, B2…', 'breakdown'], ['T', 'treatment started or changed'], ['S', 'swab sent'], ['Bx', 'biopsy'], ['R', 'result back'],
];

const W = 520;
const H = 220;
const PAD = { top: 14, right: 16, bottom: 30, left: 38 };

export function DonorHealingCurve({ series, prediction, label, className = '', closedPeriods = [], markers = [] }: Props) {
  const points = useMemo(
    () => series
      .filter((p) => p.day != null && p.closurePct != null)
      .map((p) => ({ day: p.day as number, pct: p.closurePct as number }))
      .sort((a, b) => a.day - b.day),
    [series],
  );

  if (points.length === 0) {
    return (
      <div className={`bg-white border rounded-xl p-5 text-sm text-gray-500 ${className}`}>
        No measured photographs yet, so there is no healing curve to draw.
      </div>
    );
  }

  // The x axis has to reach whichever is further: the last photograph, or the
  // far end of the predicted interval.
  const lastDay = points[points.length - 1].day;
  const predHigh = prediction?.ok && prediction.predictedRange
    ? prediction.predictedRange[1]
    : prediction?.ok && prediction.predictedDay != null ? prediction.predictedDay : lastDay;
  const markerMax = markers.reduce((m, k) => Math.max(m, k.day), lastDay);
  const markerMin = markers.reduce((m, k) => Math.min(m, k.day), points[0].day);
  const maxDay = Math.max(lastDay, predHigh, lastDay + 1, markerMax);
  const minDay = Math.min(0, points[0].day, markerMin);
  // Letters closer than ~14 px go on the next row down, so none overlap.
  const span = W - PAD.left - PAD.right;
  const rowsLastX: number[] = [];
  const placed = [...markers].sort((p, q) => p.day - q.day).map((m) => {
    const px = ((m.day - minDay) / (maxDay - minDay || 1)) * span;
    let row = rowsLastX.findIndex((lx) => px - lx >= 14);
    if (row === -1) { row = rowsLastX.length; rowsLastX.push(px); } else rowsLastX[row] = px;
    return { ...m, stack: row };
  });

  const x = (d: number) => PAD.left + ((d - minDay) / (maxDay - minDay || 1)) * (W - PAD.left - PAD.right);
  const y = (p: number) => PAD.top + (1 - p / 100) * (H - PAD.top - PAD.bottom);

  const path = points.map((p, i) => `${i === 0 ? 'M' : 'L'}${x(p.day).toFixed(1)},${y(p.pct).toFixed(1)}`).join(' ');

  const last = points[points.length - 1];
  const showPrediction = !!prediction?.ok && !prediction.alreadyComplete && !prediction.closedUnconfirmed && prediction.predictedDay != null;

  return (
    <figure className={`bg-white border rounded-xl p-4 ${className}`}>
      <figcaption className="text-sm font-semibold text-gray-800 mb-1">
        {label} against postoperative day
      </figcaption>

      <div className="overflow-x-auto">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="w-full min-w-[420px]"
          role="img"
          aria-label={
            `${label}: ${points.map((p) => `POD ${p.day} ${Math.round(p.pct)}%`).join('; ')}.`
            + (closedPeriods.length ? ` Closed: ${closedPeriods.map((c) => `POD ${c.fromDay} to ${c.toDay ?? 'now'}`).join('; ')}.` : '')
            + (markers.length ? ` Events: ${markers.map((m) => `${m.code} POD ${m.day} ${m.label}`).join('; ')}.` : '')
            + (showPrediction ? ` Projected to reach 100% about POD ${prediction!.predictedDay}.` : '')
          }
        >
          <defs>
            <pattern id="closed-hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <line x1="0" y1="0" x2="0" y2="6" stroke="#16a34a" strokeWidth="1" opacity="0.35" />
            </pattern>
          </defs>

          {/* Closed spells: shaded, hatched and labelled. */}
          {closedPeriods.map((c) => {
            const x1 = x(c.fromDay);
            const x2 = x(c.toDay ?? lastDay);
            const w = Math.max(2, x2 - x1);
            return (
              <g key={`closed-${c.cycle}`} data-testid="closed-period">
                <rect x={x1} y={PAD.top} width={w} height={H - PAD.top - PAD.bottom} fill="#dcfce7" opacity="0.6" />
                <rect x={x1} y={PAD.top} width={w} height={H - PAD.top - PAD.bottom} fill="url(#closed-hatch)" />
                {w >= 26 && (
                  <text x={x1 + w / 2} y={H - PAD.bottom - 4} textAnchor="middle" fontSize="8" className="fill-green-800">
                    closed{c.ongoing ? ' (now)' : ''}
                  </text>
                )}
              </g>
            );
          })}
          {/* Horizontal gridlines at the quartiles, labelled. */}
          {[0, 25, 50, 75, 100].map((v) => (
            <g key={v}>
              <line
                x1={PAD.left} x2={W - PAD.right} y1={y(v)} y2={y(v)}
                stroke={v === 100 ? '#86efac' : '#f1f5f9'}
                strokeWidth={v === 100 ? 1.5 : 1}
                strokeDasharray={v === 100 ? '4 3' : undefined}
              />
              <text x={PAD.left - 6} y={y(v) + 3.5} textAnchor="end" className="fill-gray-400" fontSize="9">
                {v}
              </text>
            </g>
          ))}

          {/* The predicted interval, shaded, so its width reads first. */}
          {showPrediction && prediction!.predictedRange && (
            <rect
              x={x(prediction!.predictedRange![0])}
              y={PAD.top}
              width={Math.max(1, x(prediction!.predictedRange![1]) - x(prediction!.predictedRange![0]))}
              height={H - PAD.top - PAD.bottom}
              fill="#bfdbfe" opacity="0.35"
            />
          )}

          {/* Extrapolation from the last measured point to the projection. */}
          {showPrediction && (
            <line
              x1={x(last.day)} y1={y(last.pct)}
              x2={x(prediction!.predictedDay!)} y2={y(100)}
              stroke="#2563eb" strokeWidth="1.5" strokeDasharray="5 4"
            />
          )}

          {/* What was actually measured. */}
          <path d={path} fill="none" stroke="#16a34a" strokeWidth="2" strokeLinejoin="round" />
          {points.map((p) => (
            <circle key={p.day} cx={x(p.day)} cy={y(p.pct)} r="3.5" fill="#16a34a" />
          ))}

          {/* Events, lettered, on the same day axis. */}
          {placed.map((m, i) => (
            <g key={`m${i}`} data-testid={`marker-${m.kind}`}>
              <line x1={x(m.day)} x2={x(m.day)} y1={PAD.top} y2={y(0)} stroke={MARKER_STROKE[m.kind]} strokeWidth="1" strokeDasharray="2 2" />
              <text x={x(m.day) + 2} y={PAD.top + 8 + m.stack * 9} fontSize="8" fontWeight="700" fill={MARKER_STROKE[m.kind]}>
                {m.code}
              </text>
            </g>
          ))}

          {/* x axis: the days actually photographed. */}
          <line x1={PAD.left} x2={W - PAD.right} y1={y(0)} y2={y(0)} stroke="#cbd5e1" />
          {points.map((p) => (
            <text key={`t${p.day}`} x={x(p.day)} y={H - PAD.bottom + 14}
                  textAnchor="middle" className="fill-gray-400" fontSize="9">
              {p.day}
            </text>
          ))}
          {showPrediction && (
            <text x={x(prediction!.predictedDay!)} y={H - PAD.bottom + 14}
                  textAnchor="middle" className="fill-blue-600" fontSize="9" fontWeight="600">
              {prediction!.predictedDay}
            </text>
          )}
          <text x={(W - PAD.left) / 2 + PAD.left} y={H - 2} textAnchor="middle"
                className="fill-gray-400" fontSize="9">
            postoperative day
          </text>
        </svg>
      </div>

      {(closedPeriods.length > 0 || markers.length > 0) && (
        <div className="mt-2 text-[11px] text-gray-600 space-y-1" data-testid="curve-events">
          <p>
            <span className="inline-block w-3 h-2.5 align-middle mr-1 border border-green-400 bg-green-100" aria-hidden />
            Hatched band = closed
            {MARKER_LEGEND.map(([c, t]) => <span key={c}> · <strong>{c}</strong> {t}</span>)}
          </p>
          {markers.length > 0 && (
            <ul className="list-disc pl-4">
              {markers.map((m, i) => <li key={i}><strong>{m.code}</strong> POD {m.day}: {m.label}</li>)}
            </ul>
          )}
        </div>
      )}

      {/* What the dashed line is, and what it is not. */}
      {prediction && (
        <p className="text-xs text-gray-500 mt-2 leading-5">
          {prediction.ok && prediction.closedUnconfirmed ? (
            <>Closed on the most recent photograph; durability not yet confirmed.</>
          ) : prediction.ok && prediction.alreadyComplete ? (
            <>Closed on the most recent photograph.</>
          ) : prediction.ok ? (
            <>
              <span className="font-medium text-gray-700">
                Projected complete about POD {prediction.predictedDay}
                {prediction.predictedRange
                  ? ` (${prediction.predictedRange[0]}–${prediction.predictedRange[1]})`
                  : ''}
              </span>{' '}
              — {prediction.intervalBasis}, from {prediction.basis}, closing about{' '}
              {prediction.ratePctPerDay}% a day. This is a straight-line extrapolation of the
              measured photographs, not a validated predictive model.
            </>
          ) : (
            <>No completion could be projected: {prediction.reason}</>
          )}
        </p>
      )}
    </figure>
  );
}

export default DonorHealingCurve;
