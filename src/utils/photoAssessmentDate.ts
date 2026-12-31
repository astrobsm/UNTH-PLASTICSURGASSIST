/**
 * The date an assessment made from a photograph is recorded under.
 *
 * A photograph taken now is dated now. A photograph picked from the patient's
 * record keeps the date it was taken, because the postoperative day and the
 * healing curve are worked out from this date. A picked photograph with no
 * recorded date is never given today's date: the clinician must enter it
 * (owner's choice, 31 Dec 2026).
 */
export type DatedResult = { ok: true; iso: string } | { ok: false; reason: string };

export const NO_DATE_REASON = 'This photograph has no recorded date. Enter the date it was taken before saving.';

export function assessmentDateFor(
  picked: { capturedAt?: string | null; dateKnown?: boolean } | null | undefined,
  enteredDate: string | null | undefined,
  now: Date = new Date(),
): DatedResult {
  if (!picked) return { ok: true, iso: now.toISOString() };
  if (picked.dateKnown !== false && picked.capturedAt && !Number.isNaN(new Date(picked.capturedAt).getTime())) {
    return { ok: true, iso: new Date(picked.capturedAt).toISOString() };
  }
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec((enteredDate || '').trim());
  if (!m) return { ok: false, reason: NO_DATE_REASON };
  // Midday, so the calendar day survives any time-zone shift.
  const d = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]), 12, 0, 0);
  if (Number.isNaN(d.getTime()) || d.getDate() !== Number(m[3])) return { ok: false, reason: NO_DATE_REASON };
  if (d.getTime() > now.getTime() + 12 * 3600 * 1000) return { ok: false, reason: 'The date a photograph was taken cannot be in the future.' };
  return { ok: true, iso: d.toISOString() };
}

/** Today's date as YYYY-MM-DD in local time, for a date input's max. */
export function todayInputValue(now: Date = new Date()): string {
  const p = (n: number) => String(n).padStart(2, '0');
  return `${now.getFullYear()}-${p(now.getMonth() + 1)}-${p(now.getDate())}`;
}
