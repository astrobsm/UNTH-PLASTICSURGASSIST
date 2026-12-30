/**
 * The Wound Monitor healing chart inside a condition review: each measured
 * area as % of the first one, against the "about 40% smaller by 4 weeks"
 * line, with the 4-week verdict (clinical/conditions/healingCheck).
 * Reads the patient's wounds from the Wound Monitor; never writes.
 */
import { useEffect, useMemo, useState } from 'react';
import { getWoundTimeline, listWounds, type Wound, type WoundAssessment } from '../../../services/woundMonitorService';
import { fourWeekCheck, TARGET_AT_4_WEEKS } from '../../../clinical/conditions/healingCheck';

const W = 320, H = 150, PAD = { l: 34, r: 8, t: 8, b: 22 };
const TONE: Record<string, string> = { on_track: 'text-emerald-700', healed: 'text-emerald-700', not_on_track: 'text-red-700', too_early: 'text-amber-700', insufficient: 'text-gray-600' };

const woundName = (w: Wound) => [w.label, w.anatomical_location, w.body_side].filter(Boolean).join(' · ') || `Wound ${w.id}`;
/** A leg wound first, then the most recently assessed. */
const LEG = /leg|shin|calf|ankle|malleol|gaiter|venous|ulcer/i;

export function HealingChart({ patientId }: { patientId: string }) {
  const [wounds, setWounds] = useState<Wound[] | null>(null);
  const [woundId, setWoundId] = useState<string>('');
  const [rows, setRows] = useState<WoundAssessment[] | null>(null);

  useEffect(() => {
    let live = true;
    listWounds(patientId).then(ws => {
      if (!live) return;
      const sorted = [...ws].filter(w => w.status !== 'archived').sort((a, b) =>
        Number(LEG.test(woundName(b) + ' ' + (b.etiology || ''))) - Number(LEG.test(woundName(a) + ' ' + (a.etiology || '')))
        || String(b.latest_assessment_at || '').localeCompare(String(a.latest_assessment_at || '')));
      setWounds(sorted);
      if (sorted[0]?.id != null) setWoundId(String(sorted[0].id));
    }).catch(() => live && setWounds([]));
    return () => { live = false; };
  }, [patientId]);

  useEffect(() => {
    if (!woundId) { setRows(null); return; }
    let live = true;
    setRows(null);
    getWoundTimeline(woundId).then(r => live && setRows(r)).catch(() => live && setRows([]));
    return () => { live = false; };
  }, [woundId]);

  const check = useMemo(() => fourWeekCheck((rows || []).map(r => ({ at: r.assessed_at || '', area: r.area_cm2 }))), [rows]);

  if (wounds === null) return <p className="text-gray-500">Loading the Wound Monitor…</p>;
  if (!wounds.length) return <p className="text-gray-600">No wound in the Wound Monitor for this patient yet. Add the ulcer there and measure it from a photograph to start the chart.</p>;

  const maxWeek = Math.max(8, ...check.points.map(p => p.week));
  const maxPct = Math.max(120, ...check.points.map(p => p.pct));
  const x = (wk: number) => PAD.l + (wk / maxWeek) * (W - PAD.l - PAD.r);
  const y = (pct: number) => PAD.t + (1 - pct / maxPct) * (H - PAD.t - PAD.b);
  const target = `M${x(0)},${y(100)} L${x(4)},${y(100 - TARGET_AT_4_WEEKS)}`;
  const line = check.points.map((p, i) => `${i ? 'L' : 'M'}${x(p.week)},${y(p.pct)}`).join(' ');

  return (
    <div className="space-y-2" data-testid="healing-chart">
      {wounds.length > 1 && (
        <select aria-label="Wound to chart" value={woundId} onChange={e => setWoundId(e.target.value)} className="text-xs border rounded px-2 py-1">
          {wounds.map(w => <option key={String(w.id)} value={String(w.id)}>{woundName(w)}</option>)}
        </select>
      )}
      {rows === null ? <p className="text-gray-500">Loading measurements…</p> : (
        <>
          {check.points.length > 0 && (
            <svg viewBox={`0 0 ${W} ${H}`} className="w-full max-w-md" role="img" aria-label="Ulcer area as a percentage of the first measurement, by week">
              {[0, 50, 100].map(p => (
                <g key={p}>
                  <line x1={PAD.l} x2={W - PAD.r} y1={y(p)} y2={y(p)} stroke="#e5e7eb" />
                  <text x={PAD.l - 4} y={y(p) + 3} fontSize="9" textAnchor="end" fill="#6b7280">{p}%</text>
                </g>
              ))}
              {[0, 4, 8, 12, 16, 20, 24].filter(w => w <= maxWeek).map(w => (
                <text key={w} x={x(w)} y={H - 6} fontSize="9" textAnchor="middle" fill="#6b7280">{w}w</text>
              ))}
              <path d={target} stroke="#059669" strokeDasharray="4 3" fill="none" />
              <text x={x(4) + 3} y={y(100 - TARGET_AT_4_WEEKS) + 3} fontSize="9" fill="#059669">target {100 - TARGET_AT_4_WEEKS}%</text>
              <path d={line} stroke="#2563eb" strokeWidth="2" fill="none" />
              {check.points.map((p, i) => <circle key={i} cx={x(p.week)} cy={y(p.pct)} r="3" fill="#2563eb"><title>{`Week ${p.week}: ${p.area} cm² (${p.pct}%)`}</title></circle>)}
            </svg>
          )}
          <p className={`font-medium ${TONE[check.verdict]}`} data-testid="healing-verdict">{check.text}</p>
        </>
      )}
    </div>
  );
}

export default HealingChart;
