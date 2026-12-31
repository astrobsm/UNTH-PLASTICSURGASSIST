/**
 * A patient's results over time: one series per analyte in canonical units,
 * and the trend alerts the results-aware prescribing reads (ported from
 * CAREBRIDGE results/series.ts + labTrends.ts, #293/#298; rules as confirmed
 * for CAREBRIDGE 30 Dec 2026). Pure.
 *
 * Built on the laboratory engine, not beside it: test names and units go
 * through clinicianAssistant/analyteMapping.toAnalyte (one synonym dictionary,
 * one unit table, the engine's plausibility guard), ranges come from the
 * engine's reference ranges, and AKI staging is engine/modules/renal.akiStage.
 *
 * Inputs are the two places results live: lab orders' results
 * (/lab-results?patientId=…, flattened) and scanned result uploads
 * (/investigation-uploads?patientId=…). A value reported as a bound ("<5")
 * is kept but flagged and never used by the rules; nothing missing is assumed.
 */
import { isPercentageResult, toAnalyte } from '../../services/clinicianAssistant/analyteMapping';
import { akiStage } from '../../services/clinicianAssistant/engine/modules/renal';
import { ANALYTE_BY_KEY, refFor } from '../../services/clinicianAssistant/engine/referenceRanges';

export type ResultSex = 'male' | 'female';

/** One result row as stored (any of the app's spellings). */
export interface RawResultRow {
  test_name?: string; name?: string; testName?: string;
  result_value?: unknown; result?: unknown; value?: unknown;
  unit?: string; reference_range?: string;
}

/** One dated set of results (an order's result, or a scanned slip). */
export interface ResultRecord {
  id: string;
  /** When the sample / result is dated (ms). */
  t: number;
  rows: RawResultRow[];
}

export interface SeriesPoint {
  t: number;
  value: number;
  investigationId: string;
  /** "<" or ">" when the lab reported a bound: never used by the rules. */
  comparator?: '<' | '>';
}

export interface Series {
  key: string;
  label: string;
  unit: string;
  points: SeriesPoint[];
  /** The engine's normal range for the patient's sex (combined range when sex is unknown). */
  range?: { low?: number; high?: number };
}

const H = 3_600_000;
const D = 24 * H;
const timeOf = (v: unknown): number | null => {
  if (v == null || v === '') return null;
  const t = v instanceof Date ? v.getTime() : new Date(String(v)).getTime();
  return Number.isFinite(t) ? t : null;
};
const parseMaybeJson = (v: unknown): unknown => {
  if (typeof v !== 'string') return v;
  try { return JSON.parse(v); } catch { return v; }
};

/** Rows inside a stored results value (a list, a single row, or a list nested under `results`). */
function rowsOf(value: unknown): RawResultRow[] {
  const v = parseMaybeJson(value);
  if (Array.isArray(v)) return v.flatMap(x => (x && typeof x === 'object' && Array.isArray((x as any).results) ? rowsOf((x as any).results) : [x as RawResultRow])).filter(r => r && typeof r === 'object');
  if (v && typeof v === 'object') {
    if (Array.isArray((v as any).results)) return rowsOf((v as any).results);
    if ((v as any).test_name || (v as any).name) return [v as RawResultRow];
  }
  return [];
}

/**
 * The records from the two API shapes:
 *  - labResults: the flat list from /lab-results (one item per result, with
 *    result_date and investigation_id);
 *  - uploads: /investigation-uploads rows with a `results` list.
 */
export function recordsFromApi(labResults: any[] = [], uploads: any[] = []): ResultRecord[] {
  const out: ResultRecord[] = [];
  const byKey = new Map<string, ResultRecord>();
  for (const r of labResults || []) {
    const t = timeOf(r?.result_date) ?? timeOf(r?.completed_at) ?? timeOf(r?.updated_at) ?? timeOf(r?.created_at);
    if (t == null) continue;
    const nested = Array.isArray(r?.results) ? rowsOf(r.results) : [];
    const rows = nested.length ? nested : [r as RawResultRow];
    const key = `lab:${r?.investigation_id ?? r?.id}:${t}`;
    const rec = byKey.get(key) ?? { id: `lab:${r?.investigation_id ?? r?.id}@${t}`, t, rows: [] };
    rec.rows.push(...rows);
    if (!byKey.has(key)) { byKey.set(key, rec); out.push(rec); }
  }
  for (const u of uploads || []) {
    if (u?.upload_type === 'form') continue;
    const t = timeOf(u?.collection_date) ?? timeOf(u?.result_date) ?? timeOf(u?.completed_at) ?? timeOf(u?.created_at);
    const rows = rowsOf(u?.results);
    if (t == null || !rows.length) continue;
    out.push({ id: `upload:${u?.id ?? t}`, t, rows });
  }
  return out.sort((a, b) => a.t - b.t);
}

const nameOf = (r: RawResultRow) => String(r.test_name ?? r.name ?? r.testName ?? '').trim();
const rawOf = (r: RawResultRow) => r.result_value ?? r.result ?? r.value;

/** Every analyte's series (canonical units; points oldest first). */
export function buildSeries(records: ResultRecord[], opts: { sex?: ResultSex | null } = {}): Series[] {
  const map = new Map<string, Series>();
  for (const rec of records) {
    for (const row of rec.rows) {
      const name = nameOf(row);
      const raw = rawOf(row);
      if (!name || raw == null || raw === '') continue;
      if (isPercentageResult(name, String(row.unit ?? ''))) continue; // a differential %, not a count
      const text = String(raw).trim();
      const comparator = /^[<>]/.test(text) ? (text[0] as '<' | '>') : undefined;
      const { analyte } = toAnalyte(name, text.replace(/^[<>]=?\s*/, ''), String(row.unit ?? ''));
      if (!analyte) continue;
      const def = ANALYTE_BY_KEY[analyte.key];
      let s = map.get(analyte.key);
      if (!s) {
        const rg = def ? refFor(def, opts.sex ?? 'unspecified') : undefined;
        s = { key: analyte.key, label: def?.label ?? analyte.key, unit: def?.unit === 'umol/L' ? 'µmol/L' : (def?.unit ?? analyte.unit), points: [], ...(rg ? { range: { low: rg.low, high: rg.high } } : {}) };
        map.set(analyte.key, s);
      }
      // One value per record and analyte (the first).
      if (s.points.some(p => p.investigationId === rec.id)) continue;
      s.points.push({ t: rec.t, value: analyte.value, investigationId: rec.id, ...(comparator ? { comparator } : {}) });
    }
  }
  for (const s of map.values()) s.points.sort((a, b) => a.t - b.t);
  return [...map.values()];
}

/** Records that hold a blood gas (a pH): their sodium / potassium are another analyser's. */
export function gasRecords(series: Series[]): Set<string> {
  return new Set(series.find(s => s.key === 'ph')?.points.map(p => p.investigationId) ?? []);
}

/** Points the rules may use: a real number, not a bound; gas records excluded when asked. */
export function usablePoints(s: Series | undefined, exclude?: Set<string>): SeriesPoint[] {
  if (!s) return [];
  return s.points.filter(p => !p.comparator && Number.isFinite(p.value) && !exclude?.has(p.investigationId));
}

/** The newest usable point at or after `since` (ms). */
export function latestSince(s: Series | undefined, since: number, exclude?: Set<string>): SeriesPoint | undefined {
  const pts = usablePoints(s, exclude).filter(p => p.t >= since);
  return pts[pts.length - 1];
}

// ── Trend alerts used by the prescribing rules (CAREBRIDGE labTrends, owner-confirmed there 30 Dec 2026) ──

export const TREND_RULES = {
  /** Creatinine: × the lowest value in the last N days (KDIGO). */
  crRatio: 1.5,
  crBaselineDays: 7,
  /** Creatinine: an absolute rise (µmol/L) within N hours (KDIGO). */
  crAbsRiseUmol: 26.5,
  crAbsRiseHours: 48,
  /** Platelets: at or below this fraction of the highest result within N days. */
  pltFraction: 0.5,
  pltLookbackDays: 7,
  /** INR: above this with an operation booked within N days. */
  inrAbove: 1.5,
  inrSurgeryAheadDays: 14,
  inrRecentDays: 14,
} as const;

export type TrendAlertKind = 'cr-rise' | 'plt-fall' | 'inr-surgery';

export interface TrendAlert {
  kind: TrendAlertKind;
  severity: 'critical' | 'warning';
  title: string;
  /** When the newest result in the comparison was taken (ms). */
  at: number;
  investigationId: string;
}

/** A booked operation as the surgeries list has it. */
export interface SurgeryForRisk { scheduledDate?: string | Date | null; status?: string | null }

const r = (n: number, dp = 1) => Math.round(n * 10 ** dp) / 10 ** dp;
const dateText = (t: number) => new Date(t).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
const hoursText = (ms: number) => { const h = Math.round(ms / H); return h < 48 ? `${h} hour${h === 1 ? '' : 's'}` : `${Math.round(ms / D)} days`; };
const earlier = (pts: SeriesPoint[], last: SeriesPoint, withinMs: number) =>
  pts.filter(p => p.t < last.t && last.t - p.t <= withinMs && p.investigationId !== last.investigationId);

function creatinineRise(series: Series[]): TrendAlert | null {
  const pts = usablePoints(series.find(s => s.key === 'creatinine')).filter(p => p.value > 0);
  const last = pts[pts.length - 1];
  if (!last) return null;
  const week = earlier(pts, last, TREND_RULES.crBaselineDays * D);
  if (!week.length) return null;
  const low = week.reduce((a, b) => (b.value < a.value ? b : a));
  const ratio = last.value / low.value;
  let stage: number; let basis: string; let from = low;
  if (ratio >= TREND_RULES.crRatio) {
    stage = akiStage(last.value, low.value, null)?.stage || 1;
    basis = `${r(ratio, 1)}× its lowest in ${TREND_RULES.crBaselineDays} days`;
  } else {
    const twoDays = earlier(pts, last, TREND_RULES.crAbsRiseHours * H);
    if (!twoDays.length) return null;
    const low48 = twoDays.reduce((a, b) => (b.value < a.value ? b : a));
    const rise = last.value - low48.value;
    if (rise < TREND_RULES.crAbsRiseUmol) return null;
    stage = 1; from = low48;
    basis = `up ${r(rise, 0)} µmol/L in ${hoursText(last.t - low48.t)}`;
  }
  return {
    kind: 'cr-rise', severity: stage >= 2 ? 'critical' : 'warning', at: last.t, investigationId: last.investigationId,
    title: `Creatinine ${basis} (${r(from.value, 0)} → ${r(last.value, 0)} µmol/L): acute kidney injury, KDIGO stage ${stage}`,
  };
}

function plateletFall(series: Series[]): TrendAlert | null {
  const pts = usablePoints(series.find(s => s.key === 'plt'));
  const last = pts[pts.length - 1];
  if (!last) return null;
  const prior = earlier(pts, last, TREND_RULES.pltLookbackDays * D);
  if (!prior.length) return null;
  const high = prior.reduce((a, b) => (b.value > a.value ? b : a));
  if (high.value <= 0 || last.value > high.value * TREND_RULES.pltFraction) return null;
  const pct = Math.round((1 - last.value / high.value) * 100);
  return {
    kind: 'plt-fall', severity: last.value < 50 ? 'critical' : 'warning', at: last.t, investigationId: last.investigationId,
    title: `Platelets fell ${pct}% since ${dateText(high.t)} (${r(high.value, 0)} → ${r(last.value, 0)}): possible heparin-induced thrombocytopenia (HIT) or sepsis`,
  };
}

/** The first operation booked from now to N days ahead (not done, not cancelled or postponed). */
export function bookedOperation(surgeries: SurgeryForRisk[], now: Date, aheadDays: number): number | null {
  const t = now.getTime();
  let best: number | null = null;
  for (const s of surgeries || []) {
    const status = String(s.status || '').toLowerCase();
    if (['cancelled', 'canceled', 'postponed', 'completed', 'in-progress', 'in_progress', 'done'].includes(status) || !s.scheduledDate) continue;
    const at = timeOf(s.scheduledDate);
    if (at == null || at < t - D || at - t > aheadDays * D) continue;
    if (best == null || at < best) best = at;
  }
  return best;
}

function inrBeforeSurgery(series: Series[], surgeries: SurgeryForRisk[], now: Date): TrendAlert | null {
  const pts = usablePoints(series.find(s => s.key === 'inr'));
  const last = pts[pts.length - 1];
  if (!last || last.value <= TREND_RULES.inrAbove || now.getTime() - last.t > TREND_RULES.inrRecentDays * D) return null;
  const op = bookedOperation(surgeries, now, TREND_RULES.inrSurgeryAheadDays);
  if (op == null) return null;
  return { kind: 'inr-surgery', severity: 'warning', at: last.t, investigationId: last.investigationId, title: `INR ${last.value} with an operation booked for ${dateText(op)}` };
}

/** The trend alerts the prescribing rules use (critical first). */
export function trendAlerts(series: Series[], ctx: { surgeries?: SurgeryForRisk[]; now?: Date } = {}): TrendAlert[] {
  const now = ctx.now ?? new Date();
  return [creatinineRise(series), plateletFall(series), inrBeforeSurgery(series, ctx.surgeries ?? [], now)]
    .filter((a): a is TrendAlert => !!a)
    .sort((a, b) => (a.severity === b.severity ? b.at - a.at : a.severity === 'critical' ? -1 : 1));
}

/** "today", "yesterday", "3 days ago" — how old a result is. */
export function resultAgeText(t: number, now: Date = new Date()): string {
  const startOf = (x: number) => { const d = new Date(x); d.setHours(0, 0, 0, 0); return d.getTime(); };
  const days = Math.round((startOf(now.getTime()) - startOf(t)) / D);
  if (days <= 0) return 'today';
  if (days === 1) return 'yesterday';
  return `${days} days ago`;
}
