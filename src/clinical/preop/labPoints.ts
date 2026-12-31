/**
 * Dated, usable lab values from the stored results (lab_orders.results and
 * investigation uploads), for the pre-op readiness card and the antibiotic
 * stewardship checks. Pure.
 *
 * Every value goes through the lab review's reader (labReview.reviewLabRows),
 * so the same names, unit conversions and impossible-value rejections apply
 * here as on the Review & plan sheet: a value the reader leaves out (not a
 * number, implausible) is never a point. Only values printed on the report are
 * kept; nothing the review works out by itself (an eGFR from creatinine, a
 * corrected calcium) is taken for a reported one.
 */
import { reviewLabRows, type LabRow, type ReviewPatient } from '../labs/labReview';

/** A stored result as the screens and the API return it. */
export interface LabRecord {
  id?: string | number;
  test_name?: string;
  test_type?: string;
  /** A list of rows, one row, or a JSON string of either. */
  results?: unknown;
  status?: string;
  urgency?: string;
  ordered_at?: string | Date | null;
  completed_at?: string | Date | null;
  result_date?: string | Date | null;
  updated_at?: string | Date | null;
  created_at?: string | Date | null;
  /** Report text kept with a scanned upload. */
  ocr_text?: string;
  interpretation?: string;
}

export interface LabPoint {
  key: string;
  label: string;
  value: number;
  unit: string;
  /** Time of the result (ms). */
  t: number;
  recordId: string;
  low: number | null;
  high: number | null;
}

const ms = (v: unknown): number => {
  if (v == null || v === '') return NaN;
  const t = v instanceof Date ? v.getTime() : new Date(String(v)).getTime();
  return Number.isFinite(t) ? t : NaN;
};

/** The rows stored on a record, whatever shape they were saved in. */
export function rowsOf(results: unknown): Array<LabRow & Record<string, unknown>> {
  let v = results;
  if (typeof v === 'string') {
    try { v = JSON.parse(v); } catch { return []; }
  }
  if (v == null || typeof v !== 'object') return [];
  const list = (Array.isArray(v) ? v : [v]) as Array<Record<string, unknown>>;
  const out: Array<LabRow & Record<string, unknown>> = [];
  for (const r of list) {
    if (!r || typeof r !== 'object') continue;
    // A saved result that carries its own list of rows.
    if (Array.isArray(r.results)) {
      for (const inner of r.results as Array<Record<string, unknown>>) {
        if (inner && typeof inner === 'object') out.push({ result_date: r.result_date, ...inner } as LabRow & Record<string, unknown>);
      }
      continue;
    }
    out.push(r as LabRow & Record<string, unknown>);
  }
  return out;
}

/** When a record's results came back (ms), or NaN. */
export function recordTime(rec: LabRecord): number {
  for (const v of [rec.completed_at, rec.result_date, rec.updated_at, rec.ordered_at, rec.created_at]) {
    const t = ms(v);
    if (Number.isFinite(t)) return t;
  }
  return NaN;
}

const rowName = (r: Record<string, unknown>) => String(r.test_name ?? r.name ?? r.parameter ?? '').trim();

/** Every usable value on these records, oldest first. */
export function labPoints(records: LabRecord[], who: Pick<ReviewPatient, 'age' | 'sex'>): LabPoint[] {
  const out: LabPoint[] = [];
  const patient: ReviewPatient = { age: who.age ?? null, sex: who.sex ?? null, weightKg: null };
  for (const rec of records ?? []) {
    const rows = rowsOf(rec.results);
    if (!rows.length) continue;
    const fallback = recordTime(rec);
    // Rows that carry their own date are read as their own set.
    const groups = new Map<number, Array<LabRow & Record<string, unknown>>>();
    for (const r of rows) {
      const own = ms(r.result_date ?? r.resultDate ?? r.date);
      const t = Number.isFinite(own) ? own : fallback;
      if (!Number.isFinite(t)) continue;
      const g = groups.get(t) ?? [];
      g.push({ ...r, test_name: rowName(r) || undefined, result_value: r.result_value ?? r.value ?? r.result });
      groups.set(t, g);
    }
    for (const [t, g] of groups) {
      const printedNames = new Set(g.map(r => String(r.test_name ?? '').trim().toLowerCase()).filter(Boolean));
      let review;
      try { review = reviewLabRows(g, patient); } catch { continue; }
      for (const v of review.values) {
        if (!v.key || v.value == null || !Number.isFinite(v.value)) continue;
        if (!printedNames.has(v.name.trim().toLowerCase())) continue;
        out.push({ key: v.key, label: v.label, value: v.value, unit: v.unit, t, recordId: String(rec.id ?? ''), low: v.low, high: v.high });
      }
    }
  }
  return out.sort((a, b) => a.t - b.t);
}

/** The points of one test, oldest first. */
export const pointsOf = (points: LabPoint[], key: string) => points.filter(p => p.key === key);
