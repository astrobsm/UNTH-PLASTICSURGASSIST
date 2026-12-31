/**
 * Key result trend charts (ported from CAREBRIDGE #300): Hb, sodium,
 * potassium, creatinine, eGFR, glucose, albumin, CRP and INR over time, one
 * series per small chart with the normal band shaded. `compact` is the small
 * patient-page view; the full view sits in the Investigations trends tab.
 * Hover shows the value and date (chart.js tooltip); the latest value and how
 * old it is are written beside each title, so colour is never the only cue.
 */
import React, { useMemo } from 'react';
import { CategoryScale, Chart as ChartJS, Filler, LinearScale, LineElement, PointElement, Tooltip } from 'chart.js';
import { Line } from 'react-chartjs-2';
import { bandStatus, keyTrendSeries, type KeyTrend, type TrendPatient } from '../../clinical/labs/keyTrends';
import { resultAgeText, type ResultRecord } from '../../clinical/labs/resultSeries';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Filler);

const LINE = '#2563eb';
const OUT = '#dc2626';
const BAND = 'rgba(16, 185, 129, 0.12)';
const fmtDate = (t: number) => new Date(t).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
const fmtVal = (v: number) => String(Math.round(v * 10) / 10);

function TrendChart({ s, compact }: { s: KeyTrend; compact?: boolean }) {
  const last = s.points[s.points.length - 1];
  const status = bandStatus(last.value, s.range);
  const labels = s.points.map(p => fmtDate(p.t));
  const band = s.range;
  const datasets: any[] = [];
  if (band?.low != null || band?.high != null) {
    const vals = s.points.map(p => p.value);
    const lo = band.low ?? Math.min(...vals, band.high ?? 0) * 0.9;
    const hi = band.high ?? Math.max(...vals, band.low ?? 0) * 1.1;
    datasets.push({ label: 'Normal low', data: s.points.map(() => lo), borderWidth: 0, pointRadius: 0, pointHitRadius: 0, fill: false });
    datasets.push({ label: 'Normal range', data: s.points.map(() => hi), borderWidth: 0, pointRadius: 0, pointHitRadius: 0, backgroundColor: BAND, fill: '-1' });
  }
  datasets.push({
    label: s.label, data: s.points.map(p => p.value), borderColor: LINE, borderWidth: 2, tension: 0.2,
    pointRadius: compact ? 2.5 : 4, pointHoverRadius: 6,
    pointBackgroundColor: s.points.map(p => (bandStatus(p.value, band) === 'normal' || bandStatus(p.value, band) === 'unknown' ? LINE : OUT)),
    pointBorderColor: '#fff', pointBorderWidth: 1,
  });
  return (
    <div className={`bg-white border rounded-lg ${compact ? 'p-2' : 'p-3'}`} data-testid={`key-trend-${s.key}`}>
      <div className="flex items-baseline justify-between gap-2">
        <span className={`${compact ? 'text-xs' : 'text-sm'} font-medium text-gray-800`}>{s.label}</span>
        <span className="text-[11px] text-gray-600 whitespace-nowrap">
          {fmtVal(last.value)} {s.unit}
          {status === 'high' ? ' ↑' : status === 'low' ? ' ↓' : ''}
          {last.calculated ? ' (calculated)' : ''} · {resultAgeText(last.t)}
        </span>
      </div>
      <div style={{ height: compact ? 80 : 170 }}>
        <Line
          data={{ labels, datasets }}
          options={{
            responsive: true, maintainAspectRatio: false, animation: false,
            interaction: { mode: 'index', intersect: false },
            plugins: {
              legend: { display: false },
              tooltip: {
                filter: (item: any) => item.datasetIndex === datasets.length - 1,
                callbacks: { label: (item: any) => `${s.label} ${fmtVal(item.parsed.y)} ${s.unit}${s.points[item.dataIndex]?.calculated ? ' (calculated)' : ''}` },
              },
            },
            scales: {
              x: { display: !compact, grid: { display: false }, ticks: { font: { size: 10 }, maxRotation: 0, autoSkip: true } },
              y: { display: !compact, grid: { color: 'rgba(0,0,0,0.05)' }, ticks: { font: { size: 10 } }, title: { display: !compact, text: s.unit, font: { size: 10 } } },
            },
          }}
        />
      </div>
      {!compact && band && (band.low != null || band.high != null) && (
        <p className="mt-1 text-[10px] text-gray-500">Shaded: normal range {band.low ?? '…'}–{band.high ?? '…'} {s.unit}{s.points.length === 1 ? ' · one result so far' : ''}</p>
      )}
    </div>
  );
}

interface Props {
  records: ResultRecord[];
  patient?: TrendPatient;
  compact?: boolean;
  loading?: boolean;
}

export const KeyTrendCharts: React.FC<Props> = ({ records, patient, compact, loading }) => {
  const trends = useMemo(() => keyTrendSeries(records, patient ?? {}), [records, patient]);
  if (loading) return <p className="text-xs text-gray-500">Loading results…</p>;
  if (!trends.length) return compact ? null : <p className="text-sm text-gray-500" data-testid="key-trends-empty">No Hb, sodium, potassium, creatinine, eGFR, glucose, albumin, CRP or INR results yet.</p>;
  return (
    <div data-testid={compact ? 'key-trends-compact' : 'key-trends-full'}>
      {!compact && <p className="text-xs text-gray-600 mb-2">Key results over time. Shaded band = normal range; red points are outside it. eGFR marked “calculated” is worked out from the creatinine (CKD-EPI 2021; bedside Schwartz under 18).</p>}
      <div className={compact ? 'grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2' : 'grid sm:grid-cols-2 lg:grid-cols-3 gap-3'}>
        {trends.map(s => <TrendChart key={s.key} s={s} compact={compact} />)}
      </div>
    </div>
  );
};

export default KeyTrendCharts;
