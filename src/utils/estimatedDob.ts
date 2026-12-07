/**
 * Date of birth from an age, for patients who do not know their date of birth.
 *
 * The estimate is today minus the age, so the age shown is exactly what was
 * entered today and grows correctly from then on. It is always stored with
 * dob_estimated = true, so it is never presented as an exact date.
 */

const pad = (n: number) => String(n).padStart(2, '0');
const iso = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

/** yyyy-mm-dd, `years` and `months` before `now`. Null for a missing or impossible age. */
export function estimatedDobFromAge(years: number | null | undefined, months: number | null | undefined = 0, now = new Date()): string | null {
  const y = Number(years) || 0;
  const m = Number(months) || 0;
  if (!Number.isFinite(y) || !Number.isFinite(m) || y < 0 || m < 0 || y > 130 || m > 11) return null;
  if (y === 0 && m === 0) return null;
  const d = new Date(now.getFullYear() - y, now.getMonth() - m, now.getDate());
  // 31 March minus one month is "31 February": step back to the month's last day.
  if (d.getDate() !== now.getDate()) d.setDate(0);
  return iso(d);
}

/** Whole years and months from a yyyy-mm-dd date of birth to `now`. */
export function ageFrom(dob: string | null | undefined, now = new Date()): { years: number; months: number } | null {
  if (!dob) return null;
  const d = new Date(`${dob.slice(0, 10)}T00:00:00`);
  if (Number.isNaN(d.getTime()) || d > now) return null;
  let months = (now.getFullYear() - d.getFullYear()) * 12 + (now.getMonth() - d.getMonth());
  if (now.getDate() < d.getDate()) months--;
  return { years: Math.floor(months / 12), months: months % 12 };
}

/** "34 years", "1 year 3 months", "7 months"; prefixed "about" when estimated. */
export function ageLabel(dob: string | null | undefined, estimated = false, now = new Date()): string {
  const a = ageFrom(dob, now);
  if (!a) return '';
  const parts = a.years >= 2 ? [`${a.years} years`] : [
    a.years ? `${a.years} year${a.years === 1 ? '' : 's'}` : '',
    a.months || !a.years ? `${a.months} month${a.months === 1 ? '' : 's'}` : '',
  ].filter(Boolean);
  return `${estimated ? 'about ' : ''}${parts.join(' ')}`;
}
