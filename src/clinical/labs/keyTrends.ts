/**
 * The key result trends (ported from CAREBRIDGE #300): Hb, sodium,
 * potassium, creatinine, eGFR, glucose, albumin, CRP and INR over time with
 * the normal band. Used by the patient page (small) and the Investigations
 * trends view (full). Pure.
 *
 * - Values are the results series' canonical values (resultSeries.ts), so the
 *   same test under different names or units is one line.
 * - A blood gas's sodium and potassium are left out (another analyser).
 * - The band is the engine's normal range for the patient's sex (the combined
 *   range when sex is not recorded).
 * - eGFR: the lab's reported eGFR; where a creatinine has none, the eGFR is
 *   calculated with the app's one eGFR (renal/egfr.ts) and marked calculated.
 *   No age / sex (or a child's height): no calculated point.
 */
import { estimateEgfr } from '../renal/egfr';
import { buildSeries, gasRecords, usablePoints, type ResultRecord, type ResultSex, type Series, type SeriesPoint } from './resultSeries';

export const KEY_TREND_KEYS = ['hb', 'na', 'k', 'creatinine', 'egfr', 'glucose', 'albumin', 'crp', 'inr'] as const;
export type KeyTrendKey = typeof KEY_TREND_KEYS[number];

export interface KeyTrendPoint extends SeriesPoint { calculated?: boolean }
export interface KeyTrend extends Omit<Series, 'points'> { key: KeyTrendKey; points: KeyTrendPoint[] }

export interface TrendPatient { ageYears?: number | null; sex?: ResultSex | null; heightCm?: number | null }

/** The key series with at least one usable value, in chart order. */
export function keyTrendSeries(records: ResultRecord[], p: TrendPatient = {}): KeyTrend[] {
  const all = buildSeries(records ?? [], { sex: p.sex ?? null });
  const gas = gasRecords(all);
  const by = (k: string) => all.find(s => s.key === k);
  const out: KeyTrend[] = [];
  for (const key of KEY_TREND_KEYS) {
    const s = by(key);
    let points: KeyTrendPoint[] = usablePoints(s, key === 'na' || key === 'k' ? gas : undefined);
    if (key === 'egfr') {
      const labAt = new Set(points.map(x => x.investigationId));
      const calc: KeyTrendPoint[] = [];
      for (const c of usablePoints(by('creatinine'))) {
        if (labAt.has(c.investigationId)) continue;
        const e = estimateEgfr({ creatinine: c.value, creatinineUnit: 'umol/L', ageYears: p.ageYears ?? null, sex: p.sex, heightCm: p.heightCm ?? null });
        if (e.value != null) calc.push({ t: c.t, value: Math.round(e.value), investigationId: c.investigationId, calculated: true });
      }
      points = [...points, ...calc].sort((a, b) => a.t - b.t);
      if (!points.length) continue;
      out.push({ key, label: 'eGFR', unit: 'mL/min/1.73m²', points, range: s?.range ?? { low: 60 } });
      continue;
    }
    if (!s || !points.length) continue;
    out.push({ ...s, key, points });
  }
  return out;
}

/** "In range", "high" or "low" for a value against its band. */
export function bandStatus(v: number, range?: { low?: number; high?: number }): 'low' | 'high' | 'normal' | 'unknown' {
  if (!range || (range.low == null && range.high == null)) return 'unknown';
  if (range.low != null && v < range.low) return 'low';
  if (range.high != null && v > range.high) return 'high';
  return 'normal';
}
