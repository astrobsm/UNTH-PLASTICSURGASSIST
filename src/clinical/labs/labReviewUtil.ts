/** Number helpers shared by the lab review and its panels. */

export const ok = (x: unknown): x is number => typeof x === 'number' && Number.isFinite(x);
export const rd = (x: number, d = 1) => Math.round(x * 10 ** d) / 10 ** d;
export const r10 = (x: number) => Math.round(x / 10) * 10;

/** Decimal places shown per analyte (default 1). */
const DP: Record<string, number> = {
  plt: 0, creatinine: 0, na: 0, cl: 0, hco3: 0, rbc: 2, k: 2,
  calcium: 2, calcium_corr: 2, ionisedCalcium: 2, magnesium: 2, phosphate: 2,
  inr: 2, apttRatio: 2, ph: 2, ddimer: 2, fibrinogen: 2, ag_ratio: 2, procalcitonin: 2,
  alt: 0, ast: 0, alp: 0, ggt: 0, bilirubinTotal: 0, bilirubinDirect: 0, bili_indirect: 0,
  albumin: 0, totalProtein: 0, globulin: 0, esr: 0, sao2: 0,
};
export const dp = (key: string) => DP[key] ?? 1;
export const f = (x: number | null | undefined, key = '') => (ok(x) ? String(rd(x, dp(key))) : '—');
