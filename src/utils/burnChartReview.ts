/**
 * Burn charts that may hold RANDOM regions from the old photo "AI Burn Expert"
 * (28 Dec 2025 – 30 Dec 2026). Its "Apply to TBSA Map" put Math.random()
 * regions, % and depths on the Lund–Browder map of the burn admission form, and
 * the admission saved them (tbsaAssessment.regions / totalTBSA, plus the Baux,
 * ABSI and fluid plan worked out from that TBSA). Nothing marked which charts
 * used it. Full account: api/_lib/burnChartReview.js — these helpers mirror it
 * and src/test/burnChartReview.test.ts keeps the two equal.
 */

export const RANDOM_WINDOW_START = '2025-12-28';
export const RANDOM_WINDOW_END = '2026-12-31';

export type BurnReviewMark = 'checked_correct' | 'needs_recharting';
export const REVIEW_MARKS: BurnReviewMark[] = ['checked_correct', 'needs_recharting'];
export const REVIEW_ROLES = ['admin', 'super_admin', 'consultant'];

export const REVIEW_MARK_LABEL: Record<BurnReviewMark, string> = {
  checked_correct: 'Checked — chart correct',
  needs_recharting: 'Needs re-charting',
};

export interface BurnReview {
  mark: BurnReviewMark;
  note: string | null;
  by: string | null;
  role: string | null;
  at: string | null;
}

function toDate(v: unknown): Date | null {
  if (v == null || v === '') return null;
  const d = v instanceof Date ? v : new Date(v as string);
  return Number.isNaN(d.getTime()) ? null : d;
}

/** UTC calendar day (YYYY-MM-DD) — the server stores admission_date as a DATE. */
export function dayKey(v: unknown): string {
  const d = toDate(v);
  return d ? d.toISOString().slice(0, 10) : '';
}

/** Same chart on every device and on the server: patient + admission date (how sync matches rows). */
export function chartKey(patientId: unknown, admissionDate: unknown): string {
  return `bp:${patientId == null ? '' : String(patientId)}:${dayKey(admissionDate)}`;
}

export function savedInRandomWindow(savedAt: unknown): boolean {
  const day = dayKey(savedAt);
  if (!day) return false;
  return day >= RANDOM_WINDOW_START && day < RANDOM_WINDOW_END;
}

/** Regions with a decimal % — the slider gives whole numbers; only the photo step wrote decimals. */
export function decimalRegions<T extends { percentBurned?: unknown }>(regions: T[] | null | undefined): T[] {
  if (!Array.isArray(regions)) return [];
  return regions.filter((r) => {
    const p = Number(r && r.percentBurned);
    return Number.isFinite(p) && p > 0 && !Number.isInteger(p);
  });
}

/** A saved burn admission as the device holds it (Dexie burn_patients). */
export interface DeviceBurnRecord {
  id?: number | string;
  patientId?: string | number;
  patient_id?: string | number;
  admissionDate?: unknown;
  admission_date?: unknown;
  createdAt?: unknown;
  created_at?: unknown;
  tbsa_percentage?: number;
  tbsaAssessment?: {
    totalTBSA?: number;
    regions?: { region?: string; percentBurned?: number; depth?: string; isCircumferential?: boolean }[];
    assessedBy?: string;
    assessmentDate?: unknown;
  };
}

/** When the chart was saved: the record's own timestamps, else the TBSA assessment date. */
export function savedAtOf(r: DeviceBurnRecord): Date | null {
  return toDate(r.created_at) || toDate(r.createdAt) || toDate(r.tbsaAssessment?.assessmentDate) || null;
}

export interface ChartRisk {
  key: string;
  /** Saved while the photo step existed: the chart may hold its random regions. */
  atRisk: boolean;
  /** Holds region % with decimals — almost certainly from the photo step. */
  likely: boolean;
  decimalRegionCount: number;
}

export function chartRisk(r: DeviceBurnRecord): ChartRisk {
  const pid = r.patient_id ?? r.patientId;
  const admitted = r.admission_date ?? r.admissionDate ?? savedAtOf(r);
  const dec = decimalRegions(r.tbsaAssessment?.regions);
  return {
    key: chartKey(pid, admitted),
    atRisk: savedInRandomWindow(savedAtOf(r)),
    likely: dec.length > 0,
    decimalRegionCount: dec.length,
  };
}
