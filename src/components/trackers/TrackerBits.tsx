/**
 * Small shared pieces of the trackers: the area-over-time sparkline, the flag
 * badges and the threshold notice.
 */
import type { AreaPoint, TrackerFlag } from '../../clinical/trackers/healingTracker';
import { THRESHOLD_STATUS } from '../../clinical/trackers/healingTracker';

/** Area over time; length x width points are hollow (they over-read a traced area). */
export function AreaSparkline({ points, width = 160, height = 40 }: { points: AreaPoint[]; width?: number; height?: number }) {
  if (points.length === 0) return <span className="text-xs text-gray-400">no measurement</span>;
  const pad = 4;
  const t0 = points[0].t;
  const t1 = points[points.length - 1].t;
  const maxA = Math.max(...points.map(p => p.area), 0.1);
  const x = (t: number) => (t1 === t0 ? width / 2 : pad + ((t - t0) / (t1 - t0)) * (width - 2 * pad));
  const y = (a: number) => height - pad - (a / maxA) * (height - 2 * pad);
  const d = points.map((p, i) => `${i ? 'L' : 'M'}${x(p.t).toFixed(1)},${y(p.area).toFixed(1)}`).join(' ');
  return (
    <svg width={width} height={height} role="img" aria-label={`Area over time: ${points.map(p => p.area).join(', ')} cm²`} className="overflow-visible">
      <path d={d} fill="none" stroke="#2563eb" strokeWidth={1.5} />
      {points.map(p => (
        <circle key={p.assessmentId} cx={x(p.t)} cy={y(p.area)} r={2.5}
          fill={p.source === 'traced' ? '#2563eb' : '#fff'} stroke="#2563eb" strokeWidth={1}>
          <title>{`${new Date(p.t).toLocaleDateString()}: ${p.area} cm²${p.source === 'lxw' ? ' (length x width)' : ''}`}</title>
        </circle>
      ))}
    </svg>
  );
}

export function FlagBadges({ flags }: { flags: TrackerFlag[] }) {
  if (!flags.length) return <span className="inline-block px-2 py-0.5 rounded text-xs bg-green-100 text-green-800">No flags</span>;
  return (
    <ul className="space-y-1">
      {flags.map(f => (
        <li key={f.id} className={`text-xs px-2 py-1 rounded ${f.level === 'red' ? 'bg-red-100 text-red-800' : 'bg-amber-100 text-amber-900'}`}>
          <span className="font-semibold uppercase mr-1">{f.level}</span>{f.text}
        </li>
      ))}
    </ul>
  );
}

export function ThresholdNotice({ extra }: { extra?: string }) {
  return (
    <p className="text-xs rounded border border-amber-300 bg-amber-50 text-amber-900 px-2 py-1" data-testid="threshold-notice">
      {THRESHOLD_STATUS}.{extra ? ` ${extra}` : ''}
    </p>
  );
}
