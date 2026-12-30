/**
 * The 4-week healing check for a chronic wound, from the Wound Monitor's
 * measured areas: a wound about 40% smaller by 4 weeks is likely to heal
 * (Sheehan 2003, venous leg ulcers: SIGN 120). Pure — the chart and the test
 * both use it.
 */

export interface AreaPoint { at: string | number | Date; area: number | string | null | undefined }
export interface HealingPoint { week: number; area: number; pct: number }
export interface FourWeekCheck {
  points: HealingPoint[];
  baseline: number | null;
  /** % smaller than the first measurement at the latest one (negative = larger). */
  latestReduction: number | null;
  /** % smaller at the measurement closest to week 4 (3–6 weeks), when there is one. */
  week4Reduction: number | null;
  verdict: 'insufficient' | 'too_early' | 'on_track' | 'not_on_track' | 'healed';
  text: string;
}

const WEEK = 7 * 24 * 60 * 60 * 1000;
export const TARGET_AT_4_WEEKS = 40;

export function fourWeekCheck(rows: AreaPoint[]): FourWeekCheck {
  const s = rows
    .map(r => ({ t: new Date(r.at as any).getTime(), area: r.area == null || r.area === '' ? NaN : Number(r.area) }))
    .filter(p => Number.isFinite(p.t) && Number.isFinite(p.area) && p.area >= 0)
    .sort((a, b) => a.t - b.t);
  if (!s.length || s[0].area <= 0) {
    return { points: [], baseline: null, latestReduction: null, week4Reduction: null, verdict: 'insufficient', text: 'No measured area in the Wound Monitor yet — measure the ulcer from a photograph to start the healing chart.' };
  }
  const base = s[0].area;
  const points = s.map(p => ({ week: Math.round(((p.t - s[0].t) / WEEK) * 10) / 10, area: p.area, pct: Math.round((p.area / base) * 100) }));
  const last = points[points.length - 1];
  const red = (p: HealingPoint) => 100 - p.pct;
  const latestReduction = points.length > 1 ? red(last) : null;
  const near4 = points.filter(p => p.week >= 3 && p.week <= 6).sort((a, b) => Math.abs(a.week - 4) - Math.abs(b.week - 4))[0];
  const week4Reduction = near4 ? red(near4) : null;
  if (last.area === 0) return { points, baseline: base, latestReduction, week4Reduction, verdict: 'healed', text: `Healed at week ${last.week}.` };
  if (points.length < 2) return { points, baseline: base, latestReduction, week4Reduction, verdict: 'insufficient', text: `One measurement (${base} cm²). Measure again in 2–4 weeks.` };
  const judged = week4Reduction ?? (last.week >= 4 ? latestReduction : null);
  if (judged === null) {
    return { points, baseline: base, latestReduction, week4Reduction, verdict: 'too_early', text: `Week ${last.week}: ${latestReduction}% smaller so far. The check is at 4 weeks (target about ${TARGET_AT_4_WEEKS}% smaller).` };
  }
  return judged >= TARGET_AT_4_WEEKS
    ? { points, baseline: base, latestReduction, week4Reduction, verdict: 'on_track', text: `${judged}% smaller at about 4 weeks — on track to heal.` }
    : { points, baseline: base, latestReduction, week4Reduction, verdict: 'not_on_track', text: `${judged < 0 ? `${-judged}% larger` : `Only ${judged}% smaller`} at about 4 weeks (target ${TARGET_AT_4_WEEKS}%) — re-check the cause, the ABPI, infection, that the compression is worn, and biopsy if atypical.` };
}
