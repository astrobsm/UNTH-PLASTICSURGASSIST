/**
 * A lab result's flag as recorded. The patient summaries page used to judge it
 * by truthiness, so a result flagged 'normal' read "? ABNORMAL" and a result
 * with no flag at all (including one still pending) read "Within normal limits".
 */
export function labFlagText(flag: unknown): string {
  const f = String(flag ?? '').trim().toLowerCase();
  if (!f) return 'Flag not recorded';
  if (f === 'normal') return 'Flagged normal';
  return 'ABNORMAL (' + f.replace(/_/g, ' ') + ')';
}
