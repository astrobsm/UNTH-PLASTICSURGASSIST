/**
 * Running an analysis on the research dataset: choose the right test for the
 * variables (as an analyst would — checking normality, group sizes and
 * expected counts first), run it on the stats engine, and lay the result out
 * as SPSS-style tables plus an APA-style sentence for the paper.
 */
import * as S from './stats';

export type VarType = 'continuous' | 'categorical' | 'binary' | 'date' | 'text' | 'id';
export interface Variable { key: string; label: string; type: VarType; group: string; order?: string[]; ordinal?: boolean }
export type Row = Record<string, any>;

export type TestId =
  | 'auto' | 'descriptives' | 'frequencies' | 'crosstab' | 'independent_t' | 'mann_whitney'
  | 'anova' | 'kruskal' | 'pearson' | 'spearman' | 'linear_regression' | 'logistic_regression' | 'kaplan_meier';

export const TEST_LABEL: Record<TestId, string> = {
  auto: 'Choose the test for me',
  descriptives: 'Descriptive statistics (with normality)',
  frequencies: 'Frequencies',
  crosstab: 'Crosstabulation with chi-square / Fisher\'s exact',
  independent_t: 'Independent-samples t test',
  mann_whitney: 'Mann–Whitney U test',
  anova: 'One-way ANOVA',
  kruskal: 'Kruskal–Wallis H test',
  pearson: 'Pearson correlation',
  spearman: 'Spearman rank correlation',
  linear_regression: 'Multiple linear regression',
  logistic_regression: 'Binary logistic regression',
  kaplan_meier: 'Kaplan–Meier survival with log-rank test',
};

export interface Filter { key: string; values?: string[]; min?: number | null; max?: number | null }
export interface AnalysisSpec {
  id?: string;
  title?: string;
  test: TestId;
  /** Outcome / dependent / the variable described. */
  outcome: string;
  /** Grouping variable or predictors. */
  factors?: string[];
  /** Kaplan–Meier: the event indicator (binary). */
  event?: string;
  filters?: Filter[];
  /** Categorical: keep the n most frequent levels and pool the rest as "Other". */
  topLevels?: number;
}

export interface ResultTable { title: string; columns: string[]; rows: (string | number | null)[][]; note?: string }
export interface AnalysisResult {
  id: string;
  title: string;
  spec: AnalysisSpec;
  test: TestId;
  testLabel: string;
  why?: string;
  n: number;
  tables: ResultTable[];
  /** APA-style findings, for the Results section. */
  text: string;
  warnings: string[];
  chart?: { kind: 'bar' | 'line'; labels: string[]; values: number[]; label: string };
}

// ── Values ──────────────────────────────────────────────────────────────────
const isMissing = (v: any) => v === null || v === undefined || v === '' || (typeof v === 'number' && Number.isNaN(v));
export const levelOf = (v: any): string | null => (isMissing(v) ? null : typeof v === 'boolean' ? (v ? 'Yes' : 'No') : String(v));
const num = (v: any): number | null => (isMissing(v) || typeof v === 'boolean' ? (typeof v === 'boolean' ? (v ? 1 : 0) : null) : Number.isFinite(Number(v)) ? Number(v) : null);

export function applyFilters(rows: Row[], filters: Filter[] = []): Row[] {
  return rows.filter((r) => filters.every((f) => {
    const v = r[f.key];
    if (f.values?.length) return f.values.includes(levelOf(v) ?? '(missing)');
    const x = num(v);
    if (f.min != null && (x == null || x < f.min)) return false;
    if (f.max != null && (x == null || x > f.max)) return false;
    return true;
  }));
}

/** Levels of a categorical variable in a sensible order (declared order, then by frequency). */
export function levels(rows: Row[], v: Variable, top?: number): string[] {
  const counts = new Map<string, number>();
  for (const r of rows) { const l = levelOf(r[v.key]); if (l != null) counts.set(l, (counts.get(l) || 0) + 1); }
  let ls = [...counts.keys()];
  if (v.order) ls.sort((a, b) => (v.order!.indexOf(a) + 1 || 999) - (v.order!.indexOf(b) + 1 || 999));
  else if (v.ordinal) ls.sort();
  else if (v.type === 'binary') ls.sort((a, b) => (a === 'Yes' ? -1 : b === 'Yes' ? 1 : 0));
  else ls.sort((a, b) => (counts.get(b)! - counts.get(a)!) || a.localeCompare(b));
  if (top && ls.length > top) {
    const keep = [...ls].sort((a, b) => counts.get(b)! - counts.get(a)!).slice(0, top);
    ls = ls.filter((l) => keep.includes(l)).concat('Other');
  }
  return ls;
}
const pooled = (l: string | null, ls: string[]) => (l == null ? null : ls.includes(l) ? l : ls.includes('Other') ? 'Other' : null);

// ── Formatting ──────────────────────────────────────────────────────────────
const f = (x: number | null | undefined, d = 2) => (x == null || !Number.isFinite(x) ? '—' : x.toFixed(d));
const pct = (x: number) => `${x.toFixed(1)}%`;
const P = (p: number | null | undefined) => (p == null || !Number.isFinite(p) ? '—' : S.formatP(p));
const pText = (p: number) => (p < 0.001 ? 'p < .001' : `p = ${S.formatP(p)}`);
const sig = (p: number) => p < 0.05;
const mdIqr = (d: any) => `${f(d.median, 1)} (${f(d.q1, 1)}–${f(d.q3, 1)})`;

// ── Choosing the test ───────────────────────────────────────────────────────
function normalEnough(xs: number[]): boolean {
  if (xs.length < 3) return false;
  if (xs.length > 5000) return true;
  try { return S.shapiroWilk(xs).p > 0.05; } catch { return false; }
}

/** The test an analyst would pick for these variables, and why. */
export function chooseTest(rows: Row[], outcome: Variable, factors: Variable[]): { test: TestId; why: string } {
  const cont = (v: Variable) => v.type === 'continuous';
  if (!factors.length) {
    return cont(outcome)
      ? { test: 'descriptives', why: `${outcome.label} is continuous: mean, median and spread, with a Shapiro–Wilk test of normality.` }
      : { test: 'frequencies', why: `${outcome.label} is categorical: counts and percentages.` };
  }
  if (factors.length > 1) {
    if (outcome.type === 'binary') return { test: 'logistic_regression', why: `A yes/no outcome with several explanatory variables: binary logistic regression gives each one's adjusted odds ratio.` };
    if (cont(outcome)) return { test: 'linear_regression', why: `A continuous outcome with several explanatory variables: multiple linear regression.` };
    return { test: 'crosstab', why: 'Only the first grouping variable is used for a categorical outcome.' };
  }
  const g = factors[0];
  if (!cont(outcome) && !cont(g)) return { test: 'crosstab', why: 'Two categorical variables: a crosstabulation with Pearson\'s chi-square, or Fisher\'s exact test when expected counts are small.' };
  if (cont(outcome) && cont(g)) {
    const pairs = rows.map((r) => [num(r[outcome.key]), num(r[g.key])]).filter(([a, b]) => a != null && b != null) as number[][];
    const both = normalEnough(pairs.map((p) => p[0])) && normalEnough(pairs.map((p) => p[1]));
    return both
      ? { test: 'pearson', why: 'Two continuous, normally distributed variables: Pearson correlation.' }
      : { test: 'spearman', why: 'Two continuous variables, at least one not normally distributed (Shapiro–Wilk p ≤ .05): Spearman rank correlation.' };
  }
  const [y, x] = cont(outcome) ? [outcome, g] : [g, outcome];
  const ls = levels(rows, x, 8);
  const groups = ls.map((l) => rows.filter((r) => pooled(levelOf(r[x.key]), ls) === l).map((r) => num(r[y.key])).filter((v): v is number => v != null));
  const usable = groups.filter((gr) => gr.length >= 2);
  const normal = usable.every((gr) => normalEnough(gr)) && usable.every((gr) => gr.length >= 15);
  if (usable.length <= 2) {
    return normal
      ? { test: 'independent_t', why: `${y.label} is normally distributed in both groups of ${x.label}: independent-samples t test (Welch's version if variances differ).` }
      : { test: 'mann_whitney', why: `${y.label} is skewed or the groups are small: Mann–Whitney U test, comparing medians.` };
  }
  return normal
    ? { test: 'anova', why: `${y.label} is normally distributed across the ${usable.length} groups of ${x.label}: one-way ANOVA with Bonferroni post-hoc comparisons.` }
    : { test: 'kruskal', why: `${y.label} is skewed or groups are small across the ${usable.length} groups of ${x.label}: Kruskal–Wallis H test with Dunn's post-hoc comparisons.` };
}

// ── Running ─────────────────────────────────────────────────────────────────
let seq = 0;
export function runAnalysis(spec: AnalysisSpec, allRows: Row[], variables: Variable[]): AnalysisResult {
  const V = (k: string) => { const v = variables.find((x) => x.key === k); if (!v) throw new Error(`Unknown variable ${k}`); return v; };
  const rows = applyFilters(allRows, spec.filters);
  const outcome = V(spec.outcome);
  const factors = (spec.factors || []).filter(Boolean).map(V);
  let test = spec.test;
  let why: string | undefined;
  if (test === 'auto') ({ test, why } = chooseTest(rows, outcome, factors));
  const warnings: string[] = [];
  if (spec.filters?.length) warnings.push(`Filtered: ${spec.filters.map((x) => `${V(x.key).label} ${x.values?.length ? `= ${x.values.join(', ')}` : `${x.min ?? ''}–${x.max ?? ''}`}`).join('; ')}.`);
  const base = { id: spec.id || `a${Date.now().toString(36)}${(seq++).toString(36)}`, spec, test, testLabel: TEST_LABEL[test], why, warnings };
  const title = spec.title || defaultTitle(test, outcome, factors);
  const out = RUNNERS[test](rows, outcome, factors, spec, V);
  return { ...base, title, ...out, warnings: [...warnings, ...(out.warnings || [])] };
}

function defaultTitle(test: TestId, y: Variable, xs: Variable[]): string {
  if (!xs.length) return y.label;
  if (test === 'logistic_regression' || test === 'linear_regression') return `${y.label}: ${xs.map((x) => x.label.toLowerCase()).join(', ')}`;
  return `${y.label} by ${xs[0].label.toLowerCase()}`;
}

type Runner = (rows: Row[], y: Variable, xs: Variable[], spec: AnalysisSpec, V: (k: string) => Variable) =>
  Omit<AnalysisResult, 'id' | 'title' | 'spec' | 'test' | 'testLabel' | 'why' | 'warnings'> & { warnings?: string[] };

function groupValues(rows: Row[], y: Variable, x: Variable, top = 8) {
  const ls = levels(rows, x, top);
  const groups = ls.map((l) => ({ label: l, values: rows.filter((r) => pooled(levelOf(r[x.key]), ls) === l).map((r) => num(r[y.key])).filter((v): v is number => v != null) }))
    .filter((g) => g.values.length > 0);
  return groups;
}

function groupTable(title: string, groups: { label: string; values: number[] }[]): ResultTable {
  return {
    title,
    columns: ['Group', 'n', 'Mean', 'SD', 'Median', 'IQR (Q1–Q3)', 'Min', 'Max'],
    rows: groups.map((g) => { const d = S.descriptives(g.values); return [g.label, d.n, f(d.mean), f(d.sd), f(d.median, 1), `${f(d.q1, 1)}–${f(d.q3, 1)}`, f(d.min, 1), f(d.max, 1)]; }),
  };
}

const RUNNERS: Record<Exclude<TestId, 'auto'>, Runner> = {
  descriptives(rows, y) {
    const xs = rows.map((r) => num(r[y.key])).filter((v): v is number => v != null);
    if (xs.length < 2) throw new Error(`Too few values of ${y.label} to describe (${xs.length}).`);
    const d = S.descriptives(xs);
    let sw: { W: number; p: number } | null = null;
    try { sw = S.shapiroWilk(xs); } catch { /* n outside range */ }
    const normal = sw ? sw.p > 0.05 : null;
    return {
      n: d.n,
      tables: [{
        title: `Descriptive statistics: ${y.label}`,
        columns: ['Statistic', 'Value'],
        rows: [
          ['Valid N', d.n], ['Missing', rows.length - d.n], ['Mean', f(d.mean)], ['95% CI of mean', `${f(d.ci95[0])} to ${f(d.ci95[1])}`],
          ['Standard deviation', f(d.sd)], ['Standard error', f(d.se, 3)], ['Median', f(d.median)], ['Interquartile range (Q1–Q3)', `${f(d.iqr)} (${f(d.q1)}–${f(d.q3)})`],
          ['Minimum', f(d.min)], ['Maximum', f(d.max)], ['Skewness (SE)', `${f(d.skewness, 3)} (${f(d.seSkewness, 3)})`], ['Kurtosis (SE)', `${f(d.kurtosis, 3)} (${f(d.seKurtosis, 3)})`],
          ['Shapiro–Wilk W', sw ? f(sw.W, 3) : '—'], ['Shapiro–Wilk p', sw ? P(sw.p) : '—'],
        ],
        note: normal == null ? undefined : normal ? 'Normally distributed (Shapiro–Wilk p > .05): report mean ± SD.' : 'Not normally distributed (Shapiro–Wilk p ≤ .05): report median and IQR, and use non-parametric tests.',
      }],
      text: normal === false
        ? `${y.label} had a median of ${f(d.median, 1)} (IQR ${f(d.q1, 1)}–${f(d.q3, 1)}; range ${f(d.min, 1)}–${f(d.max, 1)}; n = ${d.n}); the distribution was not normal (Shapiro–Wilk W = ${f(sw!.W, 3)}, ${pText(sw!.p)}).`
        : `${y.label} had a mean of ${f(d.mean)} (SD ${f(d.sd)}; 95% CI ${f(d.ci95[0])}–${f(d.ci95[1])}; median ${f(d.median, 1)}; n = ${d.n}).`,
    };
  },

  frequencies(rows, y, _xs, spec) {
    const ls = levels(rows, y, spec.topLevels);
    const vals = rows.map((r) => pooled(levelOf(r[y.key]), ls));
    const fr = S.frequencies(vals);
    const order = new Map(ls.map((l, i) => [l, i]));
    const rs = [...fr.rows].sort((a: any, b: any) => (y.order || y.ordinal ? (order.get(String(a.value)) ?? 99) - (order.get(String(b.value)) ?? 99) : 0));
    const top = [...fr.rows].sort((a: any, b: any) => b.n - a.n).slice(0, 3);
    return {
      n: fr.valid,
      tables: [{
        title: `Frequencies: ${y.label}`,
        columns: [y.label, 'n', 'Percent', 'Valid percent', 'Cumulative percent'],
        rows: [...rs.map((r: any) => [String(r.value), r.n, pct(r.percent), pct(r.validPercent), pct(r.cumulativePercent)]),
          ...(fr.missing ? [['Missing', fr.missing, pct((fr.missing / fr.total) * 100), '—', '—'] as (string | number)[]] : []),
          ['Total', fr.total, '100.0%', '', '']],
      }],
      text: `Of ${fr.valid} records with ${y.label.toLowerCase()} recorded, the commonest ${top.length > 1 ? 'were' : 'was'} ${top.map((r: any) => `${String(r.value).toLowerCase()} (${r.n}, ${pct(r.validPercent)})`).join(', ')}.`,
      chart: { kind: y.ordinal ? 'line' : 'bar', labels: rs.map((r: any) => String(r.value)), values: rs.map((r: any) => r.n), label: 'n' },
    };
  },

  crosstab(rows, y, xs, spec) {
    const x = xs[0];
    const lx = levels(rows, x, spec.topLevels ?? 8); const ly = levels(rows, y, spec.topLevels ?? 8);
    const pairs = rows.map((r) => [pooled(levelOf(r[x.key]), lx), pooled(levelOf(r[y.key]), ly)]).filter(([a, b]) => a != null && b != null) as string[][];
    if (pairs.length < 2) throw new Error('Too few records with both variables recorded.');
    const ct = S.crosstab(pairs.map((p) => p[0]), pairs.map((p) => p[1]));
    const R = ct.rowLabels, C = ct.colLabels;
    const warn: string[] = [];
    const small = ct.pctCellsExpectedBelow5 > 20;
    if (small && ct.fisherP == null) warn.push(`${f(ct.pctCellsExpectedBelow5, 1)}% of cells have expected counts below 5 (minimum ${f(ct.minExpected, 2)}): the chi-square p value may be unreliable. Consider merging categories.`);
    const useFisher = ct.fisherP != null && (small || ct.minExpected < 5);
    const p = useFisher ? ct.fisherP! : ct.p;
    const testName = useFisher ? 'Fisher\'s exact test' : `χ²(${ct.df}, N = ${ct.n}) = ${f(ct.chi2)}`;
    const table: ResultTable = {
      title: `${y.label} by ${x.label}`,
      columns: [x.label, ...C.map(String), 'Total'],
      rows: R.map((rl: string, i: number) => {
        const tot = ct.counts[i].reduce((a: number, b: number) => a + b, 0);
        return [rl, ...ct.counts[i].map((c: number) => `${c} (${pct((c / tot) * 100)})`), tot];
      }).concat([['Total', ...C.map((_: string, j: number) => ct.counts.reduce((a: number, r: number[]) => a + r[j], 0)), ct.n]]),
      note: 'Row percentages in brackets.',
    };
    const tests: ResultTable = {
      title: 'Tests of association',
      columns: ['Test', 'Value', 'df', 'p'],
      rows: [
        ['Pearson chi-square', f(ct.chi2, 3), ct.df, P(ct.p)],
        ['Likelihood ratio', f(ct.likelihoodRatio, 3), ct.df, P(ct.lrP)],
        ...(ct.yatesChi2 != null ? [['Continuity correction (Yates)', f(ct.yatesChi2, 3), 1, P(ct.yatesP)] as (string | number)[]] : []),
        ...(ct.fisherP != null ? [['Fisher\'s exact test (2-sided)', '', '', P(ct.fisherP)] as (string | number)[]] : []),
        ['Cramér\'s V', f(ct.cramersV, 3), '', ''],
        ...(ct.oddsRatio != null ? [['Odds ratio (95% CI)', `${f(ct.oddsRatio)} (${f(ct.oddsRatioCI95?.[0])}–${f(ct.oddsRatioCI95?.[1])})`, '', ''] as (string | number)[]] : []),
        ['Cells with expected count < 5', `${ct.cellsExpectedBelow5} (${f(ct.pctCellsExpectedBelow5, 1)}%)`, '', ''],
      ],
    };
    const text = sig(p)
      ? `${y.label} differed significantly by ${x.label.toLowerCase()} (${testName}${useFisher ? `, ${pText(p)}` : `, ${pText(p)}`}; Cramér's V = ${f(ct.cramersV, 2)}${ct.oddsRatio != null ? `; OR ${f(ct.oddsRatio)}, 95% CI ${f(ct.oddsRatioCI95?.[0])}–${f(ct.oddsRatioCI95?.[1])}` : ''}).`
      : `There was no significant association between ${x.label.toLowerCase()} and ${y.label.toLowerCase()} (${testName}${useFisher ? `, ${pText(p)}` : `, ${pText(p)}`}).`;
    return { n: ct.n, tables: [table, tests], text, warnings: warn };
  },

  independent_t(rows, y, xs) {
    const g = groupValues(rows, y, xs[0], 2);
    if (g.length !== 2) throw new Error(`The t test needs exactly two groups of ${xs[0].label} (found ${g.length}).`);
    const r = S.independentT(g[0].values, g[1].values);
    const useWelch = r.levene.p < 0.05;
    const t = useWelch ? r.welch : r.student;
    return {
      n: g[0].values.length + g[1].values.length,
      tables: [groupTable(`${y.label} by ${xs[0].label}`, g), {
        title: 'Independent-samples t test',
        columns: ['', 't', 'df', 'p (2-tailed)', 'Mean difference', '95% CI of difference'],
        rows: [
          ['Equal variances assumed', f(r.student.t, 3), f(r.student.df, 0), P(r.student.p), f(r.student.meanDiff), `${f(r.student.ci95[0])} to ${f(r.student.ci95[1])}`],
          ['Equal variances not assumed (Welch)', f(r.welch.t, 3), f(r.welch.df, 1), P(r.welch.p), f(r.welch.meanDiff), `${f(r.welch.ci95[0])} to ${f(r.welch.ci95[1])}`],
        ],
        note: `Levene's test: F = ${f(r.levene.F, 3)}, p = ${P(r.levene.p)} — ${useWelch ? 'variances differ; read the Welch row' : 'equal variances assumed'}. Cohen's d = ${f(r.cohensD, 2)}.`,
      }],
      text: `${y.label} was ${sig(t.p) ? 'significantly ' : 'not significantly '}different between ${g[0].label.toLowerCase()} (mean ${f(S.descriptives(g[0].values).mean)}, SD ${f(S.descriptives(g[0].values).sd)}) and ${g[1].label.toLowerCase()} (mean ${f(S.descriptives(g[1].values).mean)}, SD ${f(S.descriptives(g[1].values).sd)}); t(${f(t.df, useWelch ? 1 : 0)}) = ${f(t.t)}, ${pText(t.p)}, mean difference ${f(t.meanDiff)} (95% CI ${f(t.ci95[0])} to ${f(t.ci95[1])}), d = ${f(r.cohensD)}.`,
    };
  },

  mann_whitney(rows, y, xs) {
    const g = groupValues(rows, y, xs[0], 2);
    if (g.length !== 2) throw new Error(`The Mann–Whitney test needs exactly two groups of ${xs[0].label} (found ${g.length}).`);
    const r = S.mannWhitney(g[0].values, g[1].values);
    const d0 = S.descriptives(g[0].values), d1 = S.descriptives(g[1].values);
    return {
      n: d0.n + d1.n,
      tables: [groupTable(`${y.label} by ${xs[0].label}`, g), {
        title: 'Mann–Whitney U test',
        columns: ['Mann–Whitney U', 'Wilcoxon W', 'Z', 'p (2-tailed)', 'Mean rank', 'Effect size r'],
        rows: [[f(r.U, 1), f(r.W, 1), f(r.z, 3), P(r.p), `${g[0].label}: ${f(r.meanRanks[0])}; ${g[1].label}: ${f(r.meanRanks[1])}`, f(r.r, 2)]],
      }],
      text: `${y.label} was ${sig(r.p) ? 'significantly ' : 'not significantly '}different between ${g[0].label.toLowerCase()} (median ${mdIqr(d0)}) and ${g[1].label.toLowerCase()} (median ${mdIqr(d1)}); U = ${f(r.U, 1)}, z = ${f(r.z)}, ${pText(r.p)}, r = ${f(r.r)}.`,
    };
  },

  anova(rows, y, xs) {
    const g = groupValues(rows, y, xs[0]);
    if (g.length < 3) throw new Error(`ANOVA needs three or more groups of ${xs[0].label}; use the t test for two.`);
    const r = S.oneWayAnova(g.map((x) => x.values));
    const useWelch = r.levene.p < 0.05;
    const F = useWelch ? r.welch : r;
    return {
      n: g.reduce((a, x) => a + x.values.length, 0),
      tables: [groupTable(`${y.label} by ${xs[0].label}`, g), {
        title: 'One-way ANOVA',
        columns: ['Source', 'Sum of squares', 'df', 'Mean square', 'F', 'p'],
        rows: [
          ['Between groups', f(r.ssBetween), r.df1, f(r.msBetween), f(r.F, 3), P(r.p)],
          ['Within groups', f(r.ssWithin), r.df2, f(r.msWithin), '', ''],
          ['Welch\'s F (unequal variances)', '', `${f(r.welch.df1, 0)}, ${f(r.welch.df2, 1)}`, '', f(r.welch.F, 3), P(r.welch.p)],
        ],
        note: `Levene's test p = ${P(r.levene.p)}. η² = ${f(r.etaSquared, 3)}, ω² = ${f(r.omegaSquared, 3)}.`,
      }, {
        title: 'Post-hoc comparisons (Bonferroni)',
        columns: ['Group', 'Compared with', 'Mean difference', 'p'],
        rows: r.posthoc.map((ph: any) => [g[ph.i].label, g[ph.j].label, f(ph.meanDiff), P(ph.p)]),
      }],
      text: `${y.label} differed ${sig(F.p) ? 'significantly' : 'not significantly'} across ${xs[0].label.toLowerCase()} groups (${useWelch ? 'Welch\'s ' : ''}F(${f(F.df1, 0)}, ${f(F.df2, useWelch ? 1 : 0)}) = ${f(F.F)}, ${pText(F.p)}, η² = ${f(r.etaSquared, 3)}).${sig(F.p) ? ` Pairs differing after Bonferroni correction: ${r.posthoc.filter((ph: any) => ph.p < 0.05).map((ph: any) => `${g[ph.i].label} vs ${g[ph.j].label}`).join('; ') || 'none'}.` : ''}`,
    };
  },

  kruskal(rows, y, xs) {
    const g = groupValues(rows, y, xs[0]);
    if (g.length < 2) throw new Error(`Needs two or more groups of ${xs[0].label}.`);
    const r = S.kruskalWallis(g.map((x) => x.values));
    return {
      n: g.reduce((a, x) => a + x.values.length, 0),
      tables: [groupTable(`${y.label} by ${xs[0].label}`, g), {
        title: 'Kruskal–Wallis H test',
        columns: ['H', 'df', 'p', 'ε²'],
        rows: [[f(r.H, 3), r.df, P(r.p), f(r.epsilonSquared, 3)]],
      }, {
        title: 'Pairwise comparisons (Dunn, Bonferroni-adjusted)',
        columns: ['Group', 'Compared with', 'z', 'p'],
        rows: r.dunn.map((d: any) => [g[d.i].label, g[d.j].label, f(d.z, 3), P(d.p)]),
      }],
      text: `${y.label} differed ${sig(r.p) ? 'significantly' : 'not significantly'} across ${xs[0].label.toLowerCase()} groups (Kruskal–Wallis H(${r.df}) = ${f(r.H)}, ${pText(r.p)}, ε² = ${f(r.epsilonSquared, 3)}); medians: ${g.map((x) => `${x.label} ${mdIqr(S.descriptives(x.values))}`).join('; ')}.`,
    };
  },

  pearson(rows, y, xs) { return correlate(rows, y, xs[0], 'pearson'); },
  spearman(rows, y, xs) { return correlate(rows, y, xs[0], 'spearman'); },

  linear_regression(rows, y, xs) {
    const d = design(rows, xs);
    const data = rows.map((r, i) => ({ y: num(r[y.key]), x: d.X[i] })).filter((o) => o.y != null && o.x.every((v) => v != null)) as { y: number; x: number[] }[];
    if (data.length < d.names.length + 5) throw new Error(`Too few complete records (${data.length}) for ${d.names.length} predictors.`);
    const m = S.linearRegression(data.map((o) => o.y), data.map((o) => o.x), d.names);
    return {
      n: m.n,
      tables: [{
        title: `Model summary: ${y.label}`,
        columns: ['n', 'R²', 'Adjusted R²', 'F', 'df', 'p', 'SE of estimate'],
        rows: [[m.n, f(m.r2, 3), f(m.adjR2, 3), f(m.F, 3), `${m.df1}, ${m.df2}`, P(m.p), f(m.residualSE, 3)]],
      }, {
        title: 'Coefficients',
        columns: ['Variable', 'B', 'SE', 'β (standardised)', 't', 'p', '95% CI for B'],
        rows: m.coefficients.map((c: any) => [c.name, f(c.b, 3), f(c.se, 3), c.beta == null ? '' : f(c.beta, 3), f(c.t, 3), P(c.p), `${f(c.ci95[0], 3)} to ${f(c.ci95[1], 3)}`]),
        note: d.note,
      }],
      text: `The model explained ${f(m.r2 * 100, 1)}% of the variance in ${y.label.toLowerCase()} (adjusted R² = ${f(m.adjR2, 3)}; F(${m.df1}, ${m.df2}) = ${f(m.F)}, ${pText(m.p)}). ${m.coefficients.filter((c: any) => c.name !== '(Constant)' && c.p < 0.05).map((c: any) => `${c.name} (B = ${f(c.b)}, 95% CI ${f(c.ci95[0])} to ${f(c.ci95[1])}, ${pText(c.p)})`).join('; ') || 'No predictor was independently significant'}${m.coefficients.some((c: any) => c.name !== '(Constant)' && c.p < 0.05) ? ' were independent predictors.' : '.'}`,
      warnings: d.dropped.length ? [`Records with missing values were excluded (listwise).`] : [],
    };
  },

  logistic_regression(rows, y, xs) {
    const yLevels = levels(rows, y);
    const yes = yLevels.includes('Yes') ? 'Yes' : yLevels[0];
    const d = design(rows, xs);
    const data = rows.map((r, i) => ({ y: levelOf(r[y.key]), x: d.X[i] })).filter((o) => o.y != null && o.x.every((v) => v != null));
    const yy = data.map((o) => (o.y === yes ? 1 : 0)) as (0 | 1)[];
    const events = yy.reduce((a: number, b) => a + b, 0);
    if (Math.min(events, yy.length - events) < 5) throw new Error(`Too few ${events < 5 ? `"${yes}"` : 'other'} outcomes (${Math.min(events, yy.length - events)}) for logistic regression.`);
    const m = S.logisticRegression(yy, data.map((o) => o.x as number[]), d.names);
    const warn: string[] = [];
    const epv = Math.min(events, yy.length - events) / d.names.length;
    if (epv < 10) warn.push(`Only ${f(epv, 1)} outcome events per predictor (fewer than 10): estimates may be unstable; consider fewer predictors.`);
    if (m.separationWarning) warn.push('Quasi-complete separation: one or more predictors almost perfectly predicts the outcome, so its odds ratio is not reliable.');
    if (!m.converged) warn.push('The model did not converge.');
    return {
      n: m.n,
      tables: [{
        title: `Model summary: ${y.label} (${yes})`,
        columns: ['n', 'Events', '−2 log likelihood', 'Model χ²', 'df', 'p', 'Cox & Snell R²', 'Nagelkerke R²', 'Correctly classified'],
        rows: [[m.n, events, f(m.minus2LL, 3), f(m.modelChi2, 3), m.modelDf, P(m.modelP), f(m.coxSnellR2, 3), f(m.nagelkerkeR2, 3), pct(m.classificationAccuracy * 100)]],
      }, {
        title: 'Variables in the equation',
        columns: ['Variable', 'B', 'SE', 'Wald', 'p', 'Odds ratio', '95% CI for OR'],
        rows: m.coefficients.map((c: any) => [c.name, f(c.b, 3), f(c.se, 3), f(c.wald, 3), P(c.p), f(c.or, 3), c.name === '(Constant)' ? '' : `${f(c.orCI95[0], 3)} to ${f(c.orCI95[1], 3)}`]),
        note: d.note,
      }],
      text: `In multivariable logistic regression (n = ${m.n}, ${events} with ${y.label.toLowerCase()}; model χ²(${m.modelDf}) = ${f(m.modelChi2)}, ${pText(m.modelP)}; Nagelkerke R² = ${f(m.nagelkerkeR2, 3)}), ${m.coefficients.filter((c: any) => c.name !== '(Constant)' && c.p < 0.05).map((c: any) => `${c.name} (adjusted OR ${f(c.or)}, 95% CI ${f(c.orCI95[0])}–${f(c.orCI95[1])}, ${pText(c.p)})`).join('; ') || 'no variable'} ${m.coefficients.filter((c: any) => c.name !== '(Constant)' && c.p < 0.05).length === 1 ? 'was' : 'were'} independently associated with ${y.label.toLowerCase()}.`,
      warnings: warn,
    };
  },

  kaplan_meier(rows, y, xs, spec, V) {
    if (!spec.event) throw new Error('Choose the event variable (yes/no) for the survival analysis.');
    const ev = V(spec.event);
    const g = xs[0];
    const ls = g ? levels(rows, g, 6) : [];
    const data = rows.map((r) => ({ t: num(r[y.key]), e: levelOf(r[ev.key]), g: g ? pooled(levelOf(r[g.key]), ls) : 'All' }))
      .filter((o) => o.t != null && o.e != null && o.g != null) as { t: number; e: string; g: string }[];
    if (data.length < 5) throw new Error('Too few records with a time and an event recorded.');
    const km = S.kaplanMeier(data.map((o) => o.t), data.map((o) => (o.e === 'Yes' ? 1 : 0)) as (0 | 1)[], g ? data.map((o) => o.g) : undefined);
    return {
      n: data.length,
      tables: [{
        title: `Kaplan–Meier: ${y.label} to ${ev.label.toLowerCase()}`,
        columns: ['Group', 'n', 'Events', 'Median time', 'Survival at last event'],
        rows: km.curves.map((c: any) => [c.group, c.n, c.events, c.medianSurvival == null ? 'Not reached' : f(c.medianSurvival, 1), f(c.steps.length ? c.steps[c.steps.length - 1].survival : 1, 3)]),
        note: km.logRank ? `Log-rank χ²(${km.logRank.df}) = ${f(km.logRank.chi2, 3)}, p = ${P(km.logRank.p)}.` : undefined,
      }],
      text: `Median ${y.label.toLowerCase()} to ${ev.label.toLowerCase()} was ${km.curves.map((c: any) => `${c.medianSurvival == null ? 'not reached' : f(c.medianSurvival, 1)}${g ? ` for ${c.group.toLowerCase()}` : ''}`).join(', ')}${km.logRank ? ` (log-rank χ²(${km.logRank.df}) = ${f(km.logRank.chi2)}, ${pText(km.logRank.p)})` : ''}.`,
    };
  },
};

function correlate(rows: Row[], y: Variable, x: Variable, kind: 'pearson' | 'spearman') {
  const pairs = rows.map((r) => [num(r[x.key]), num(r[y.key])]).filter(([a, b]) => a != null && b != null) as number[][];
  if (pairs.length < 4) throw new Error('Too few records with both variables recorded.');
  if (kind === 'pearson') {
    const r = S.pearson(pairs.map((p) => p[0]), pairs.map((p) => p[1]));
    return {
      n: r.n,
      tables: [{ title: `Pearson correlation: ${x.label} and ${y.label}`, columns: ['n', 'r', '95% CI', 'r²', 't', 'df', 'p'], rows: [[r.n, f(r.r, 3), `${f(r.ci95[0], 3)} to ${f(r.ci95[1], 3)}`, f(r.r2, 3), f(r.t, 3), r.df, P(r.p)]] }],
      text: `${x.label} and ${y.label.toLowerCase()} were ${sig(r.p) ? '' : 'not significantly '}correlated (r = ${f(r.r)}, 95% CI ${f(r.ci95[0])} to ${f(r.ci95[1])}, n = ${r.n}, ${pText(r.p)}).`,
    };
  }
  const r = S.spearman(pairs.map((p) => p[0]), pairs.map((p) => p[1]));
  return {
    n: r.n,
    tables: [{ title: `Spearman correlation: ${x.label} and ${y.label}`, columns: ['n', 'ρ', 'p'], rows: [[r.n, f(r.rho, 3), P(r.p)]] }],
    text: `${x.label} and ${y.label.toLowerCase()} were ${sig(r.p) ? '' : 'not significantly '}correlated (Spearman ρ = ${f(r.rho)}, n = ${r.n}, ${pText(r.p)}).`,
  };
}

/** Predictors as a numeric design matrix; categorical ones dummy-coded against a reference level. */
export function design(rows: Row[], xs: Variable[]) {
  const cols: { name: string; get: (r: Row) => number | null }[] = [];
  const refs: string[] = [];
  for (const x of xs) {
    if (x.type === 'continuous') { cols.push({ name: x.label, get: (r) => num(r[x.key]) }); continue; }
    const ls = levels(rows, x, 6);
    if (x.type === 'binary' && ls.length === 2) {
      const yes = ls.includes('Yes') ? 'Yes' : ls[0];
      cols.push({ name: `${x.label} (${yes})`, get: (r) => { const l = levelOf(r[x.key]); return l == null ? null : l === yes ? 1 : 0; } });
      continue;
    }
    // Reference: the most frequent level (or the first declared).
    const counts = new Map(ls.map((l) => [l, rows.filter((r) => pooled(levelOf(r[x.key]), ls) === l).length]));
    const ref = x.order ? ls[0] : [...ls].sort((a, b) => counts.get(b)! - counts.get(a)!)[0];
    refs.push(`${x.label}: reference = ${ref}`);
    for (const l of ls.filter((l) => l !== ref)) {
      cols.push({ name: `${x.label}: ${l}`, get: (r) => { const v = pooled(levelOf(r[x.key]), ls); return v == null ? null : v === l ? 1 : 0; } });
    }
  }
  const X = rows.map((r) => cols.map((c) => c.get(r)));
  return { names: cols.map((c) => c.name), X, dropped: X.filter((x) => x.some((v) => v == null)), note: refs.length ? `Categorical variables dummy-coded; ${refs.join('; ')}.` : undefined };
}
