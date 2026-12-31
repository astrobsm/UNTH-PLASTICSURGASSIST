/**
 * Wound healing tracker: every active wound in the WoundProgress Monitor, its
 * area over time and how much smaller it is since the first measurement, with
 * four flags:
 *
 *   amber  less than 40% smaller at about 4 weeks
 *   red    not healed at 12 weeks: biopsy the edge to exclude malignant change
 *          (Marjolin ulcer) and reconsider the cause
 *   red    25% or more bigger between the last two measurements
 *   amber  no new measurement or photograph for 14 days
 *
 * The area is the traced area (area_cm2, from the calibrated photograph or the
 * monitor's tracing); when an assessment has none, length x width. A point
 * from length x width is marked, because it over-reads a traced area.
 * The clock starts at the first measurement in the monitor (the start of care
 * here), not the day the wound began. Pure: no database, no network.
 *
 * Same rules as CAREBRIDGE's tracker (#308). The thresholds are as confirmed
 * for CAREBRIDGE 30 Dec 2026, awaiting UNTH confirmation (THRESHOLD_STATUS).
 */

/** Shown on the screens beside the flags until a UNTH consultant confirms. */
export const THRESHOLD_STATUS = 'Thresholds as confirmed for CAREBRIDGE 30 Dec 2026 — awaiting UNTH confirmation';
export const HEALING_TRACKER_CONFIRMED_FOR_UNTH = false;

export const HEALING_TRACKER_RULES = {
  /** Expected reduction by week 4, %. */
  reductionPctBy4Weeks: 40,
  /** The 4-week check reads the measurement nearest day 28, no earlier than this day. */
  fourWeekEarliestDay: 21,
  /** Not healed after this many days: biopsy prompt. */
  biopsyAfterDays: 84,
  /** Growth between the last two measurements that turns the wound red, %. */
  growthPct: 25,
  /** No measurement or photograph for more than this many days: amber. */
  staleDays: 14,
} as const;

const DAY = 86_400_000;

/** One wound_assessments row as /api/trackers returns it (numbers may arrive as strings from DECIMAL). */
export interface TrackerAssessment {
  id: number | string;
  assessed_at: string | null;
  area_cm2?: number | string | null;
  length_cm?: number | string | null;
  width_cm?: number | string | null;
  /** True when the visit carried a photograph (image_url or photos[]). */
  has_photo?: boolean;
}

export interface TrackerWound {
  id: number | string;
  patient_id: number | string;
  status?: string | null;
}

export interface AreaPoint {
  t: number;
  at: string;
  area: number;
  /** 'traced' = area_cm2; 'lxw' = length x width. */
  source: 'traced' | 'lxw';
  assessmentId: string;
}

export type TrackerFlagId = 'under_40_at_4wk' | 'not_healed_12wk' | 'growing' | 'not_measured';

export interface TrackerFlag {
  id: TrackerFlagId;
  level: 'red' | 'amber';
  text: string;
}

export interface WoundTrackerRow {
  woundId: string;
  patientId: string;
  points: AreaPoint[];
  baselineArea: number | null;
  latestArea: number | null;
  /** Positive = smaller since the first measurement. Null with fewer than two points. */
  pctSmaller: number | null;
  /** Days since the first measurement. */
  daysInCare: number | null;
  /** Newest measurement or photograph (ISO). */
  lastSeenAt: string | null;
  healed: boolean;
  flags: TrackerFlag[];
  /** Some points are length x width, not traced. */
  mixedSources: boolean;
}

const num = (v: unknown): number | null => {
  if (v === null || v === undefined || v === '') return null;
  const n = typeof v === 'number' ? v : Number(v);
  return Number.isFinite(n) ? n : null;
};
const time = (v: string | null | undefined): number => (v ? new Date(v).getTime() : NaN);

/** The wound's area points, oldest first. */
export function areaPoints(assessments: TrackerAssessment[]): AreaPoint[] {
  const out: AreaPoint[] = [];
  for (const a of assessments) {
    const t = time(a.assessed_at);
    if (!Number.isFinite(t)) continue;
    const traced = num(a.area_cm2);
    const l = num(a.length_cm);
    const w = num(a.width_cm);
    const at = new Date(t).toISOString();
    if (traced != null && traced >= 0) out.push({ t, at, area: traced, source: 'traced', assessmentId: String(a.id) });
    else if (l != null && w != null && l >= 0 && w >= 0) out.push({ t, at, area: Math.round(l * w * 100) / 100, source: 'lxw', assessmentId: String(a.id) });
  }
  return out.sort((a, b) => a.t - b.t);
}

/** The newest visit that carries a measurement or a photograph. */
function lastSeen(assessments: TrackerAssessment[], points: AreaPoint[]): number | null {
  let best = points.length ? points[points.length - 1].t : null;
  for (const a of assessments) {
    if (!a.has_photo) continue;
    const t = time(a.assessed_at);
    if (Number.isFinite(t) && (best == null || t > best)) best = t;
  }
  return best;
}

const round = (n: number) => Math.round(n);
export const cm2 = (n: number) => `${n >= 10 ? n.toFixed(0) : n.toFixed(1)} cm²`;

/** The tracker row for one wound. */
export function trackWound(wound: TrackerWound, assessments: TrackerAssessment[], now: Date = new Date()): WoundTrackerRow {
  const R = HEALING_TRACKER_RULES;
  const points = areaPoints(assessments);
  const first = points[0];
  const last = points[points.length - 1];
  const healed = wound.status === 'healed' || (last != null && last.area === 0);
  const seen = lastSeen(assessments, points);
  const row: WoundTrackerRow = {
    woundId: String(wound.id), patientId: String(wound.patient_id), points,
    baselineArea: first?.area ?? null, latestArea: last?.area ?? null,
    pctSmaller: first && last && points.length >= 2 && first.area > 0 ? ((first.area - last.area) / first.area) * 100 : null,
    daysInCare: first ? Math.floor((now.getTime() - first.t) / DAY) : null,
    lastSeenAt: seen != null ? new Date(seen).toISOString() : null,
    healed, flags: [], mixedSources: new Set(points.map(p => p.source)).size > 1,
  };
  if (healed) return row;

  // Not healed at 12 weeks: biopsy.
  if (row.daysInCare != null && row.daysInCare >= R.biopsyAfterDays) {
    row.flags.push({ id: 'not_healed_12wk', level: 'red', text: `Not healed after ${Math.floor(row.daysInCare / 7)} weeks: consider a biopsy of the edge to exclude malignant change (Marjolin ulcer) and reconsider the cause` });
  }

  // 25% or more bigger between the last two measurements.
  if (points.length >= 2) {
    const prev = points[points.length - 2];
    if (prev.area > 0 && ((last.area - prev.area) / prev.area) * 100 >= R.growthPct) {
      row.flags.push({ id: 'growing', level: 'red', text: `Bigger by ${round(((last.area - prev.area) / prev.area) * 100)}% since the last measurement (${cm2(prev.area)} to ${cm2(last.area)}): look for infection, pressure, poor blood supply or the wrong diagnosis` });
    }
  }

  // Less than 40% smaller at 4 weeks: the measurement nearest day 28, from day 21 on.
  if (first && first.area > 0) {
    const candidates = points.filter(p => (p.t - first.t) / DAY >= R.fourWeekEarliestDay);
    if (candidates.length) {
      const at4 = candidates.reduce((a, b) => (Math.abs((a.t - first.t) / DAY - 28) <= Math.abs((b.t - first.t) / DAY - 28) ? a : b));
      const pct = ((first.area - at4.area) / first.area) * 100;
      if (pct < R.reductionPctBy4Weeks) {
        row.flags.push({ id: 'under_40_at_4wk', level: 'amber', text: `${pct >= 0 ? `Only ${round(pct)}% smaller` : `${round(-pct)}% bigger`} at about 4 weeks (expected ${R.reductionPctBy4Weeks}%): review the cause, infection, offloading or compression, nutrition and blood supply` });
      }
    }
  }

  // No measurement or photograph for 14 days.
  const sinceSeen = seen != null ? Math.floor((now.getTime() - seen) / DAY) : null;
  if (sinceSeen == null || sinceSeen > R.staleDays) {
    row.flags.push({ id: 'not_measured', level: 'amber', text: sinceSeen == null ? 'Never measured or photographed: measure it at the next visit' : `Not measured or photographed for ${sinceSeen} days` });
  }
  return row;
}

/** Red first, then amber, then the rest; within a level the longest in care first. */
export function sortRows<T extends Pick<WoundTrackerRow, 'flags' | 'daysInCare'>>(rows: T[]): T[] {
  const level = (r: T) => (r.flags.some(f => f.level === 'red') ? 0 : r.flags.length ? 1 : 2);
  return [...rows].sort((a, b) => level(a) - level(b) || (b.daysInCare ?? -1) - (a.daysInCare ?? -1));
}

/** The worst flag level on a row, for the badge. */
export const rowLevel = (r: Pick<WoundTrackerRow, 'flags'>): 'red' | 'amber' | 'none' =>
  r.flags.some(f => f.level === 'red') ? 'red' : r.flags.length ? 'amber' : 'none';
