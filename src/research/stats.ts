/**
 * Research statistics engine — pure TypeScript, no dependencies, no DOM.
 *
 * Every function here is verified in src/test/researchStats.test.ts against
 * reference values computed with SciPy / statsmodels / lifelines.
 *
 * Conventions
 * - Missing values (null, undefined, NaN, ±Infinity) are dropped. Two-variable
 *   functions drop pairwise (a pair is used only when both values are present);
 *   regression drops listwise. Every result reports the `n` actually used.
 * - Where SPSS and SciPy disagree, SPSS is followed and the function says so.
 * - Degenerate inputs either produce NaN/null fields or throw an Error with a
 *   plain-English message. Nothing loops without a bound.
 */

/* ------------------------------------------------------------------------ */
/* Small helpers                                                             */
/* ------------------------------------------------------------------------ */

type Maybe<T> = T | null | undefined;

const Z975 = 1.959963984540054; // normalInv(0.975)

function isPresent(v: unknown): v is number {
  return typeof v === 'number' && Number.isFinite(v);
}

function clean(xs: Maybe<number>[]): number[] {
  const out: number[] = [];
  for (const v of xs) if (isPresent(v)) out.push(v);
  return out;
}

function cleanPairs(x: Maybe<number>[], y: Maybe<number>[]): [number[], number[]] {
  if (x.length !== y.length) throw new Error('The two variables must have the same number of rows');
  const a: number[] = [];
  const b: number[] = [];
  for (let i = 0; i < x.length; i++) {
    if (isPresent(x[i]) && isPresent(y[i])) {
      a.push(x[i] as number);
      b.push(y[i] as number);
    }
  }
  return [a, b];
}

function sum(xs: number[]): number {
  let s = 0;
  for (const v of xs) s += v;
  return s;
}

function mean(xs: number[]): number {
  return xs.length ? sum(xs) / xs.length : NaN;
}

/** Sample variance (n - 1 denominator), two-pass. */
function variance(xs: number[]): number {
  const n = xs.length;
  if (n < 2) return NaN;
  const m = mean(xs);
  let ss = 0;
  for (const v of xs) ss += (v - m) * (v - m);
  return ss / (n - 1);
}

function sortNum(xs: number[]): number[] {
  return [...xs].sort((a, b) => a - b);
}

/* ------------------------------------------------------------------------ */
/* Special functions                                                         */
/* ------------------------------------------------------------------------ */

const LANCZOS = [
  0.99999999999980993, 676.5203681218851, -1259.1392167224028, 771.32342877765313,
  -176.61502916214059, 12.507343278686905, -0.13857109526572012, 9.9843695780195716e-6,
  1.5056327351493116e-7,
];

/** log Γ(x) for x > 0 (Lanczos, g = 7; ~1e-15 relative). */
export function logGamma(x: number): number {
  if (x < 0.5) {
    // Reflection formula
    return Math.log(Math.PI / Math.abs(Math.sin(Math.PI * x))) - logGamma(1 - x);
  }
  x -= 1;
  let a = LANCZOS[0];
  const t = x + 7.5;
  for (let i = 1; i < 9; i++) a += LANCZOS[i] / (x + i);
  return 0.5 * Math.log(2 * Math.PI) + (x + 0.5) * Math.log(t) - t + Math.log(a);
}

const EPS = 1e-15;
const FPMIN = 1e-300;

/** Regularized lower incomplete gamma P(a, x). */
function gammaP(a: number, x: number): number {
  if (x <= 0) return 0;
  if (!Number.isFinite(x)) return 1;
  if (x < a + 1) return gammaSeries(a, x);
  return 1 - gammaCF(a, x);
}

/** Regularized upper incomplete gamma Q(a, x) = 1 - P(a, x), computed directly for accuracy in the tail. */
function gammaQ(a: number, x: number): number {
  if (x <= 0) return 1;
  if (!Number.isFinite(x)) return 0;
  if (x < a + 1) return 1 - gammaSeries(a, x);
  return gammaCF(a, x);
}

function gammaSeries(a: number, x: number): number {
  let ap = a;
  let del = 1 / a;
  let s = del;
  for (let n = 0; n < 10000; n++) {
    ap += 1;
    del *= x / ap;
    s += del;
    if (Math.abs(del) < Math.abs(s) * EPS) break;
  }
  return s * Math.exp(-x + a * Math.log(x) - logGamma(a));
}

function gammaCF(a: number, x: number): number {
  // Modified Lentz continued fraction
  let b = x + 1 - a;
  let c = 1 / FPMIN;
  let d = 1 / b;
  let h = d;
  for (let i = 1; i < 10000; i++) {
    const an = -i * (i - a);
    b += 2;
    d = an * d + b;
    if (Math.abs(d) < FPMIN) d = FPMIN;
    c = b + an / c;
    if (Math.abs(c) < FPMIN) c = FPMIN;
    d = 1 / d;
    const del = d * c;
    h *= del;
    if (Math.abs(del - 1) < EPS) break;
  }
  return Math.exp(-x + a * Math.log(x) - logGamma(a)) * h;
}

/** Regularized incomplete beta I_x(a, b). */
export function incompleteBeta(x: number, a: number, b: number): number {
  if (x <= 0) return 0;
  if (x >= 1) return 1;
  const lbt = logGamma(a + b) - logGamma(a) - logGamma(b) + a * Math.log(x) + b * Math.log(1 - x);
  const bt = Math.exp(lbt);
  if (x < (a + 1) / (a + b + 2)) return (bt * betaCF(x, a, b)) / a;
  return 1 - (bt * betaCF(1 - x, b, a)) / b;
}

function betaCF(x: number, a: number, b: number): number {
  const qab = a + b;
  const qap = a + 1;
  const qam = a - 1;
  let c = 1;
  let d = 1 - (qab * x) / qap;
  if (Math.abs(d) < FPMIN) d = FPMIN;
  d = 1 / d;
  let h = d;
  for (let m = 1; m < 10000; m++) {
    const m2 = 2 * m;
    let aa = (m * (b - m) * x) / ((qam + m2) * (a + m2));
    d = 1 + aa * d;
    if (Math.abs(d) < FPMIN) d = FPMIN;
    c = 1 + aa / c;
    if (Math.abs(c) < FPMIN) c = FPMIN;
    d = 1 / d;
    h *= d * c;
    aa = (-(a + m) * (qab + m) * x) / ((a + m2) * (qap + m2));
    d = 1 + aa * d;
    if (Math.abs(d) < FPMIN) d = FPMIN;
    c = 1 + aa / c;
    if (Math.abs(c) < FPMIN) c = FPMIN;
    d = 1 / d;
    const del = d * c;
    h *= del;
    if (Math.abs(del - 1) < EPS) break;
  }
  return h;
}

/* ------------------------------------------------------------------------ */
/* Distributions                                                             */
/* ------------------------------------------------------------------------ */

/** Standard normal CDF Φ(z), via the incomplete gamma function (erfc). */
export function normalCdf(z: number): number {
  if (Number.isNaN(z)) return NaN;
  if (z === Infinity) return 1;
  if (z === -Infinity) return 0;
  const q = 0.5 * gammaQ(0.5, (z * z) / 2); // = 0.5 * erfc(|z|/√2)
  return z < 0 ? q : 1 - q;
}

/** Upper tail 1 − Φ(z), accurate for large z. */
function normalSf(z: number): number {
  return normalCdf(-z);
}

function normalPdf(z: number): number {
  return Math.exp(-0.5 * z * z) / Math.sqrt(2 * Math.PI);
}

/** Inverse standard normal CDF (Acklam's rational approximation + one Halley step; ~1e-15). */
export function normalInv(p: number): number {
  if (Number.isNaN(p) || p < 0 || p > 1) return NaN;
  if (p === 0) return -Infinity;
  if (p === 1) return Infinity;
  const a = [-3.969683028665376e1, 2.209460984245205e2, -2.759285104469687e2, 1.38357751867269e2, -3.066479806614716e1, 2.506628277459239];
  const b = [-5.447609879822406e1, 1.615858368580409e2, -1.556989798598866e2, 6.680131188771972e1, -1.328068155288572e1];
  const c = [-7.784894002430293e-3, -3.223964580411365e-1, -2.400758277161838, -2.549732539343734, 4.374664141464968, 2.938163982698783];
  const d = [7.784695709041462e-3, 3.224671290700398e-1, 2.445134137142996, 3.754408661907416];
  const pLow = 0.02425;
  let x: number;
  if (p < pLow) {
    const q = Math.sqrt(-2 * Math.log(p));
    x = (((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) / ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1);
  } else if (p <= 1 - pLow) {
    const q = p - 0.5;
    const r = q * q;
    x = ((((((a[0] * r + a[1]) * r + a[2]) * r + a[3]) * r + a[4]) * r + a[5]) * q) / (((((b[0] * r + b[1]) * r + b[2]) * r + b[3]) * r + b[4]) * r + 1);
  } else {
    const q = Math.sqrt(-2 * Math.log(1 - p));
    x = -(((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) / ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1);
  }
  // Halley refinement, done on the smaller tail for accuracy.
  for (let k = 0; k < 2; k++) {
    const e = x < 0 ? normalCdf(x) - p : -(normalSf(x) - (1 - p));
    const u = e * Math.sqrt(2 * Math.PI) * Math.exp((x * x) / 2);
    x = x - u / (1 + (x * u) / 2);
  }
  return x;
}

/** Student t CDF with df degrees of freedom (df may be non-integer, e.g. Welch). */
export function tCdf(t: number, df: number): number {
  if (Number.isNaN(t) || !(df > 0)) return NaN;
  if (t === Infinity) return 1;
  if (t === -Infinity) return 0;
  const x = df / (df + t * t);
  const tail = 0.5 * incompleteBeta(x, df / 2, 0.5);
  return t > 0 ? 1 - tail : tail;
}

/** Two-tailed p-value for a t statistic. */
export function pTwoTailedT(t: number, df: number): number {
  if (Number.isNaN(t) || !(df > 0)) return NaN;
  if (!Number.isFinite(t)) return 0;
  return incompleteBeta(df / (df + t * t), df / 2, 0.5);
}

/** Inverse Student t CDF (bracketed bisection on tCdf; ~1e-12). */
export function tInv(p: number, df: number): number {
  if (Number.isNaN(p) || p < 0 || p > 1 || !(df > 0)) return NaN;
  if (p === 0) return -Infinity;
  if (p === 1) return Infinity;
  if (p === 0.5) return 0;
  // Solve on the lower tail for accuracy, then mirror.
  const lower = p < 0.5;
  const target = lower ? p : 1 - p; // tail probability, < 0.5
  let lo = -1;
  while (tCdf(lo, df) > target && lo > -1e300) lo *= 2;
  let hi = 0;
  for (let i = 0; i < 300; i++) {
    const mid = (lo + hi) / 2;
    if (mid === lo || mid === hi) break;
    if (tCdf(mid, df) > target) hi = mid;
    else lo = mid;
  }
  const x = (lo + hi) / 2;
  return lower ? x : -x;
}

/** Chi-square CDF. */
export function chi2Cdf(x: number, df: number): number {
  if (Number.isNaN(x) || !(df > 0)) return NaN;
  return gammaP(df / 2, x / 2);
}

/** Chi-square upper tail (p-value), computed directly. */
function chi2Sf(x: number, df: number): number {
  if (Number.isNaN(x) || !(df > 0)) return NaN;
  return gammaQ(df / 2, x / 2);
}

/** F distribution CDF. */
export function fCdf(x: number, d1: number, d2: number): number {
  if (Number.isNaN(x) || !(d1 > 0) || !(d2 > 0)) return NaN;
  if (x <= 0) return 0;
  return incompleteBeta((d1 * x) / (d1 * x + d2), d1 / 2, d2 / 2);
}

/** F distribution upper tail (p-value), computed directly. */
function fSf(x: number, d1: number, d2: number): number {
  if (Number.isNaN(x) || !(d1 > 0) || !(d2 > 0)) return NaN;
  if (x <= 0) return 1;
  if (x === Infinity) return 0;
  return incompleteBeta(d2 / (d2 + d1 * x), d2 / 2, d1 / 2);
}

/* ---- Studentized range (for Games–Howell). Port of R's ptukey (Copenhaver & Holland 1988). ---- */

function wprob(w: number, rr: number, cc: number): number {
  const nleg = 12;
  const ihalf = 6;
  const C1 = -30;
  const C3 = 60;
  const bb = 8;
  const wlar = 3;
  const wincr1 = 2;
  const wincr2 = 3;
  const xleg = [0.98156063424671925069, 0.904117256370474856678, 0.769902674194304687037, 0.587317954286617447297, 0.367831498998180193753, 0.125233408511468915472];
  const aleg = [0.047175336386511827195, 0.10693932599531843096, 0.160078328543346226335, 0.203167426723065921749, 0.233492536538354808761, 0.249147045813402785001];
  const qsqz = w * 0.5;
  if (qsqz >= bb) return 1;
  let prW = 2 * normalCdf(qsqz) - 1;
  if (prW >= Math.exp(C1 / cc)) prW = Math.pow(prW, cc);
  else prW = 0;
  const wincr = w > wlar ? wincr1 : wincr2;
  let blb = qsqz;
  const binc = (bb - qsqz) / wincr;
  let bub = blb + binc;
  let einsum = 0;
  const cc1 = cc - 1;
  for (let wi = 1; wi <= wincr; wi++) {
    let elsum = 0;
    const a = 0.5 * (bub + blb);
    const b = 0.5 * (bub - blb);
    for (let jj = 1; jj <= nleg; jj++) {
      let j: number;
      let xx: number;
      if (ihalf < jj) {
        j = nleg - jj + 1;
        xx = xleg[j - 1];
      } else {
        j = jj;
        xx = -xleg[j - 1];
      }
      const c = b * xx;
      const ac = a + c;
      const qexpo = ac * ac;
      if (qexpo > C3) break;
      const pplus = 2 * normalCdf(ac);
      const pminus = 2 * normalCdf(ac - w);
      let rinsum = pplus * 0.5 - pminus * 0.5;
      if (rinsum >= Math.exp(C1 / cc1)) {
        rinsum = aleg[j - 1] * Math.exp(-(0.5 * qexpo)) * Math.pow(rinsum, cc1);
        elsum += rinsum;
      }
    }
    elsum *= ((2 * b) * cc) / Math.sqrt(2 * Math.PI);
    einsum += elsum;
    blb = bub;
    bub += binc;
  }
  prW += einsum;
  if (prW <= Math.exp(C1 / rr)) return 0;
  prW = Math.pow(prW, rr);
  return prW >= 1 ? 1 : prW;
}

/**
 * CDF of the studentized range distribution, P(Q ≤ q) for `k` means and `df`
 * error degrees of freedom. Port of R's ptukey; verified against
 * scipy.stats.studentized_range.
 */
export function ptukey(q: number, k: number, df: number): number {
  if (Number.isNaN(q) || !(k >= 2) || !(df >= 2)) return NaN;
  if (q <= 0) return 0;
  if (q === Infinity) return 1;
  const rr = 1;
  const cc = k;
  const nlegq = 16;
  const ihalfq = 8;
  const eps1 = -30;
  const eps2 = 1e-14;
  const xlegq = [0.989400934991649932596, 0.944575023073232576078, 0.865631202387831743880, 0.755404408355003033895, 0.617876244402643748447, 0.458016777657227386342, 0.281603550779258913230, 0.950125098376374401853e-1];
  const alegq = [0.271524594117540948518e-1, 0.622535239386478928628e-1, 0.951585116824927848099e-1, 0.124628971255533872052, 0.149595988816576732081, 0.169156519395002538189, 0.182603415044923588867, 0.189450610455068496285];
  if (df > 25000) return wprob(q, rr, cc);
  const f2 = df * 0.5;
  let f2lf = f2 * Math.log(df) - df * Math.LN2 - logGamma(f2);
  const f21 = f2 - 1;
  const ff4 = df * 0.25;
  const ulen = df <= 100 ? 1 : df <= 800 ? 0.5 : df <= 5000 ? 0.25 : 0.125;
  f2lf += Math.log(ulen);
  let ans = 0;
  for (let i = 1; i <= 50; i++) {
    let otsum = 0;
    const twa1 = (2 * i - 1) * ulen;
    for (let jj = 1; jj <= nlegq; jj++) {
      let j: number;
      let t1: number;
      if (ihalfq < jj) {
        j = jj - ihalfq - 1;
        t1 = f2lf + f21 * Math.log(twa1 + xlegq[j] * ulen) - (xlegq[j] * ulen + twa1) * ff4;
      } else {
        j = jj - 1;
        t1 = f2lf + f21 * Math.log(twa1 - xlegq[j] * ulen) + (xlegq[j] * ulen - twa1) * ff4;
      }
      if (t1 >= eps1) {
        const qsqz = ihalfq < jj ? q * Math.sqrt((xlegq[j] * ulen + twa1) * 0.5) : q * Math.sqrt((-(xlegq[j] * ulen) + twa1) * 0.5);
        const wprb = wprob(qsqz, rr, cc);
        otsum += wprb * alegq[j] * Math.exp(t1);
      }
    }
    if (i * ulen >= 1 && otsum <= eps2) break;
    ans += otsum;
  }
  return ans > 1 ? 1 : ans;
}

/* ------------------------------------------------------------------------ */
/* Helpers: ranks, multiplicity, formatting                                  */
/* ------------------------------------------------------------------------ */

/** Ranks 1..n with ties given the average rank (as scipy.stats.rankdata 'average'). */
export function rankWithTies(xs: number[]): number[] {
  const idx = xs.map((v, i) => i).sort((a, b) => xs[a] - xs[b]);
  const ranks = new Array<number>(xs.length);
  let i = 0;
  while (i < idx.length) {
    let j = i;
    while (j + 1 < idx.length && xs[idx[j + 1]] === xs[idx[i]]) j++;
    const r = (i + j) / 2 + 1;
    for (let k = i; k <= j; k++) ranks[idx[k]] = r;
    i = j + 1;
  }
  return ranks;
}

/** Σ(t³ − t) over tie groups — used by every tie correction. */
function tieSum(xs: number[]): number {
  const s = sortNum(xs);
  let total = 0;
  let i = 0;
  while (i < s.length) {
    let j = i;
    while (j + 1 < s.length && s[j + 1] === s[i]) j++;
    const t = j - i + 1;
    total += t * t * t - t;
    i = j + 1;
  }
  return total;
}

/** Bonferroni-adjusted p-values: min(1, p × m). */
export function bonferroni(ps: number[]): number[] {
  const m = ps.length;
  return ps.map((p) => Math.min(1, p * m));
}

/** Holm step-down adjusted p-values (as statsmodels multipletests 'holm'). */
export function holm(ps: number[]): number[] {
  const m = ps.length;
  const order = ps.map((p, i) => i).sort((a, b) => ps[a] - ps[b]);
  const adj = new Array<number>(m);
  let running = 0;
  order.forEach((idx, k) => {
    const v = Math.min(1, (m - k) * ps[idx]);
    running = Math.max(running, v);
    adj[idx] = running;
  });
  return adj;
}

/** APA-style p: '< .001' below .001, else three decimals without a leading zero (e.g. '.042'). */
export function formatP(p: number): string {
  if (p === null || p === undefined || Number.isNaN(p)) return '—';
  if (p < 0.001) return '< .001';
  const s = p.toFixed(3);
  return s.startsWith('0') ? s.slice(1) : s; // p = 1 stays '1.000'
}

/* ------------------------------------------------------------------------ */
/* Descriptive statistics                                                    */
/* ------------------------------------------------------------------------ */

/**
 * SPSS "HAVERAGE" (weighted average at p(n+1)) percentile, the SPSS EXAMINE
 * default. Equivalent to numpy.percentile(method='weibull'). Positions below 1
 * or above n clamp to the minimum / maximum.
 */
function percentileHaverage(sorted: number[], p: number): number {
  const n = sorted.length;
  if (n === 0) return NaN;
  const pos = p * (n + 1);
  if (pos <= 1) return sorted[0];
  if (pos >= n) return sorted[n - 1];
  const k = Math.floor(pos);
  const frac = pos - k;
  return sorted[k - 1] + frac * (sorted[k] - sorted[k - 1]);
}

export interface Descriptives {
  n: number;
  missing: number;
  mean: number;
  sd: number;
  se: number;
  ci95: [number, number];
  median: number;
  q1: number;
  q3: number;
  iqr: number;
  min: number;
  max: number;
  range: number;
  skewness: number;
  seSkewness: number;
  kurtosis: number;
  seKurtosis: number;
}

/**
 * Descriptive statistics as SPSS EXAMINE / DESCRIPTIVES reports them.
 * - sd uses n − 1; ci95 is mean ± t(0.975, n − 1)·se.
 * - Quartiles use SPSS HAVERAGE (p(n+1)) — differs from scipy/numpy's default
 *   'linear' method; equals numpy method='weibull'.
 * - Skewness is the adjusted Fisher–Pearson G1 (scipy skew(bias=False)), with
 *   SE = √(6n(n−1)/((n−2)(n+1)(n+3))).
 * - Kurtosis is excess kurtosis G2 (scipy kurtosis(bias=False)), with
 *   SE = 2·SEskew·√((n²−1)/((n−3)(n+5))).
 * Fields that need more data (sd: n ≥ 2, skewness: n ≥ 3, kurtosis: n ≥ 4) are NaN.
 */
export function descriptives(xs: Maybe<number>[]): Descriptives {
  const v = clean(xs);
  const n = v.length;
  const missing = xs.length - n;
  const s = sortNum(v);
  const m = mean(v);
  const sd = Math.sqrt(variance(v));
  const se = sd / Math.sqrt(n);
  const tcrit = n >= 2 ? tInv(0.975, n - 1) : NaN;
  let skewness = NaN;
  let seSkewness = NaN;
  let kurtosis = NaN;
  let seKurtosis = NaN;
  if (n >= 3 && sd > 0) {
    let m3 = 0;
    let m4 = 0;
    for (const x of v) {
      const z = (x - m) / sd;
      m3 += z * z * z;
      m4 += z * z * z * z;
    }
    skewness = (n / ((n - 1) * (n - 2))) * m3;
    seSkewness = Math.sqrt((6 * n * (n - 1)) / ((n - 2) * (n + 1) * (n + 3)));
    if (n >= 4) {
      kurtosis = ((n * (n + 1)) / ((n - 1) * (n - 2) * (n - 3))) * m4 - (3 * (n - 1) * (n - 1)) / ((n - 2) * (n - 3));
      seKurtosis = 2 * seSkewness * Math.sqrt((n * n - 1) / ((n - 3) * (n + 5)));
    }
  } else if (n >= 3) {
    seSkewness = Math.sqrt((6 * n * (n - 1)) / ((n - 2) * (n + 1) * (n + 3)));
  }
  const q1 = percentileHaverage(s, 0.25);
  const q3 = percentileHaverage(s, 0.75);
  return {
    n,
    missing,
    mean: m,
    sd,
    se,
    ci95: [m - tcrit * se, m + tcrit * se],
    median: percentileHaverage(s, 0.5),
    q1,
    q3,
    iqr: q3 - q1,
    min: n ? s[0] : NaN,
    max: n ? s[n - 1] : NaN,
    range: n ? s[n - 1] - s[0] : NaN,
    skewness,
    seSkewness,
    kurtosis,
    seKurtosis,
  };
}

export interface FrequencyRow {
  value: string | number;
  n: number;
  percent: number;
  validPercent: number;
  cumulativePercent: number;
}

/**
 * Frequency table like SPSS FREQUENCIES. `percent` is out of all rows
 * (including missing), `validPercent` out of non-missing rows, and
 * `cumulativePercent` accumulates validPercent in the displayed order
 * (most frequent first; ties broken by value ascending). Empty strings,
 * null, undefined and NaN count as missing.
 */
export function frequencies(values: Maybe<string | number>[]): {
  rows: FrequencyRow[];
  valid: number;
  missing: number;
  total: number;
} {
  const counts = new Map<string, { value: string | number; n: number }>();
  let valid = 0;
  for (const v of values) {
    if (v === null || v === undefined || (typeof v === 'number' && !Number.isFinite(v)) || (typeof v === 'string' && v.trim() === '')) continue;
    valid++;
    const key = typeof v + ':' + String(v);
    const e = counts.get(key);
    if (e) e.n++;
    else counts.set(key, { value: v, n: 1 });
  }
  const total = values.length;
  const rows = [...counts.values()].sort((a, b) => b.n - a.n || compareValues(a.value, b.value));
  let cum = 0;
  return {
    rows: rows.map((r) => {
      const validPercent = (100 * r.n) / valid;
      cum += validPercent;
      return { value: r.value, n: r.n, percent: (100 * r.n) / total, validPercent, cumulativePercent: cum };
    }),
    valid,
    missing: total - valid,
    total,
  };
}

function compareValues(a: string | number, b: string | number): number {
  if (typeof a === 'number' && typeof b === 'number') return a - b;
  if (typeof a === 'number') return -1;
  if (typeof b === 'number') return 1;
  return a < b ? -1 : a > b ? 1 : 0;
}

/** Wilson score 95% confidence interval for a proportion k/n (statsmodels proportion_confint method='wilson'). */
export function proportionCI(k: number, n: number): { p: number; lo: number; hi: number } {
  if (!(n > 0) || k < 0 || k > n) throw new Error('Needs 0 ≤ k ≤ n and n > 0');
  const p = k / n;
  const z = Z975;
  const z2 = z * z;
  const denom = 1 + z2 / n;
  const centre = (p + z2 / (2 * n)) / denom;
  const half = (z * Math.sqrt((p * (1 - p)) / n + z2 / (4 * n * n))) / denom;
  return { p, lo: Math.max(0, centre - half), hi: Math.min(1, centre + half) };
}

/* ------------------------------------------------------------------------ */
/* Normality                                                                 */
/* ------------------------------------------------------------------------ */

function poly(cc: number[], x: number): number {
  let r = 0;
  for (let i = cc.length - 1; i >= 0; i--) r = r * x + cc[i];
  return r;
}

/**
 * Shapiro–Wilk W test using Royston's (1995) AS R94 algorithm — the same one
 * used by SPSS, R's shapiro.test and scipy.stats.shapiro. Valid for 3 ≤ n ≤ 5000.
 */
export function shapiroWilk(xs: Maybe<number>[]): { W: number; p: number; n: number } {
  const x = sortNum(clean(xs));
  const n = x.length;
  if (n < 3) throw new Error('Shapiro–Wilk needs at least 3 values');
  if (n > 5000) throw new Error('Shapiro–Wilk is only valid for up to 5000 values');
  if (x[n - 1] - x[0] < 1e-12 * Math.max(1, Math.abs(x[0]))) throw new Error('All values are identical; normality cannot be tested');

  const nn2 = Math.floor(n / 2);
  const a = new Array<number>(nn2).fill(0);
  const c1 = [0, 0.221157, -0.147981, -2.07119, 4.434685, -2.706056];
  const c2 = [0, 0.042981, -0.293762, -1.752461, 5.682633, -3.582633];
  if (n === 3) {
    a[0] = Math.SQRT1_2;
  } else {
    const an25 = n + 0.25;
    const m = new Array<number>(nn2);
    let summ2 = 0;
    for (let i = 1; i <= nn2; i++) {
      m[i - 1] = normalInv((i - 0.375) / an25);
      summ2 += m[i - 1] * m[i - 1];
    }
    summ2 *= 2;
    const ssumm2 = Math.sqrt(summ2);
    const rsn = 1 / Math.sqrt(n);
    const a1 = poly(c1, rsn) - m[0] / ssumm2;
    let i1: number;
    let fac: number;
    if (n > 5) {
      i1 = 3;
      const a2 = -m[1] / ssumm2 + poly(c2, rsn);
      fac = Math.sqrt((summ2 - 2 * m[0] * m[0] - 2 * m[1] * m[1]) / (1 - 2 * a1 * a1 - 2 * a2 * a2));
      a[1] = a2;
    } else {
      i1 = 2;
      fac = Math.sqrt((summ2 - 2 * m[0] * m[0]) / (1 - 2 * a1 * a1));
    }
    a[0] = a1;
    for (let i = i1; i <= nn2; i++) a[i - 1] = -m[i - 1] / fac;
  }

  const mu = mean(x);
  let ssq = 0;
  for (const v of x) ssq += (v - mu) * (v - mu);
  let num = 0;
  for (let i = 0; i < nn2; i++) num += a[i] * (x[n - 1 - i] - x[i]);
  let W = (num * num) / ssq;
  if (W > 1) W = 1;

  let p: number;
  if (n === 3) {
    const pi6 = 6 / Math.PI;
    const stqr = Math.PI / 3;
    p = Math.max(0, pi6 * (Math.asin(Math.sqrt(W)) - stqr));
  } else {
    const w1 = Math.log(1 - W);
    const lnN = Math.log(n);
    let mm: number;
    let s: number;
    let y = w1;
    if (n <= 11) {
      const gamma = -2.273 + 0.459 * n;
      if (y >= gamma) return { W, p: 1e-99, n };
      y = -Math.log(gamma - y);
      mm = poly([0.544, -0.39978, 0.025054, -6.714e-4], n);
      s = Math.exp(poly([1.3822, -0.77857, 0.062767, -0.0020322], n));
    } else {
      mm = poly([-1.5861, -0.31082, -0.083751, 0.0038915], lnN);
      s = Math.exp(poly([-0.4803, -0.082676, 0.0030302], lnN));
    }
    p = normalSf((y - mm) / s);
  }
  return { W, p, n };
}

/* ------------------------------------------------------------------------ */
/* Crosstabs                                                                 */
/* ------------------------------------------------------------------------ */

function sortLabels(vals: (string | number)[]): (string | number)[] {
  return [...vals].sort(compareValues);
}

function isMissingCat(v: unknown): boolean {
  return v === null || v === undefined || (typeof v === 'number' && !Number.isFinite(v)) || (typeof v === 'string' && v.trim() === '');
}

/** Two-sided Fisher exact p for a 2×2 table, as scipy.stats.fisher_exact (sums tables with P ≤ P_obs·(1+1e-7)). */
function fisherExact2x2(a: number, b: number, c: number, d: number): number {
  const r1 = a + b;
  const r2 = c + d;
  const c1 = a + c;
  const n = r1 + r2;
  const lo = Math.max(0, c1 - r2);
  const hi = Math.min(r1, c1);
  const lf = (k: number) => logGamma(k + 1);
  const logP = (x: number) => lf(r1) + lf(r2) + lf(c1) + lf(n - c1) - lf(n) - lf(x) - lf(r1 - x) - lf(c1 - x) - lf(r2 - c1 + x);
  const pObs = Math.exp(logP(a));
  let p = 0;
  for (let x = lo; x <= hi; x++) {
    const px = Math.exp(logP(x));
    if (px <= pObs * (1 + 1e-7)) p += px;
  }
  return Math.min(1, p);
}

export interface Crosstab {
  rowLabels: (string | number)[];
  colLabels: (string | number)[];
  counts: number[][];
  expected: number[][];
  rowPercents: number[][];
  colPercents: number[][];
  n: number;
  chi2: number;
  df: number;
  p: number;
  yatesChi2?: number;
  yatesP?: number;
  likelihoodRatio: number;
  lrP: number;
  fisherP?: number;
  cramersV: number;
  phi?: number;
  oddsRatio?: number | null;
  oddsRatioCI95?: [number, number] | null;
  cellsExpectedBelow5: number;
  pctCellsExpectedBelow5: number;
  minExpected: number;
}

/**
 * Contingency table of a (rows) × b (columns) with Pearson χ², likelihood-ratio
 * χ² (G), and for 2×2 tables the Yates continuity-corrected χ², two-sided
 * Fisher exact p, signed phi ((ad − bc)/√(r1 r2 c1 c2), as SPSS), and the odds
 * ratio (a·d)/(b·c) with a Woolf (log) 95% CI — null when any cell is zero.
 * Categories are sorted (numbers ascending, then strings). Pairwise deletion.
 */
export function crosstab(a: Maybe<string | number>[], b: Maybe<string | number>[]): Crosstab {
  if (a.length !== b.length) throw new Error('The two variables must have the same number of rows');
  const pairs: [string | number, string | number][] = [];
  for (let i = 0; i < a.length; i++) if (!isMissingCat(a[i]) && !isMissingCat(b[i])) pairs.push([a[i] as string | number, b[i] as string | number]);
  const uniq = (vals: (string | number)[]) => {
    const m = new Map<string, string | number>();
    for (const v of vals) m.set(typeof v + ':' + String(v), v);
    return sortLabels([...m.values()]);
  };
  const rowLabels = uniq(pairs.map((p) => p[0]));
  const colLabels = uniq(pairs.map((p) => p[1]));
  if (rowLabels.length < 2 || colLabels.length < 2) throw new Error('Each variable needs at least 2 categories for a crosstab test');
  const key = (v: string | number) => typeof v + ':' + String(v);
  const ri = new Map(rowLabels.map((v, i) => [key(v), i] as [string, number]));
  const ci = new Map(colLabels.map((v, i) => [key(v), i] as [string, number]));
  const R = rowLabels.length;
  const C = colLabels.length;
  const counts = Array.from({ length: R }, () => new Array<number>(C).fill(0));
  for (const [x, y] of pairs) counts[ri.get(key(x))][ci.get(key(y))]++;
  const n = pairs.length;
  const rowTot = counts.map((r) => sum(r));
  const colTot = colLabels.map((_, j) => sum(counts.map((r) => r[j])));
  const expected = counts.map((r, i) => r.map((_, j) => (rowTot[i] * colTot[j]) / n));
  let chi2 = 0;
  let g = 0;
  let below5 = 0;
  let minExpected = Infinity;
  for (let i = 0; i < R; i++)
    for (let j = 0; j < C; j++) {
      const o = counts[i][j];
      const e = expected[i][j];
      chi2 += ((o - e) * (o - e)) / e;
      if (o > 0) g += 2 * o * Math.log(o / e);
      if (e < 5) below5++;
      minExpected = Math.min(minExpected, e);
    }
  const df = (R - 1) * (C - 1);
  const res: Crosstab = {
    rowLabels,
    colLabels,
    counts,
    expected,
    rowPercents: counts.map((r, i) => r.map((o) => (100 * o) / rowTot[i])),
    colPercents: counts.map((r) => r.map((o, j) => (100 * o) / colTot[j])),
    n,
    chi2,
    df,
    p: chi2Sf(chi2, df),
    likelihoodRatio: g,
    lrP: chi2Sf(g, df),
    cramersV: Math.sqrt(chi2 / (n * (Math.min(R, C) - 1))),
    cellsExpectedBelow5: below5,
    pctCellsExpectedBelow5: (100 * below5) / (R * C),
    minExpected,
  };
  if (R === 2 && C === 2) {
    const [[A, B], [Cc, D]] = counts;
    let y = 0;
    for (let i = 0; i < 2; i++)
      for (let j = 0; j < 2; j++) {
        const dev = Math.max(0, Math.abs(counts[i][j] - expected[i][j]) - 0.5);
        y += (dev * dev) / expected[i][j];
      }
    res.yatesChi2 = y;
    res.yatesP = chi2Sf(y, 1);
    res.fisherP = fisherExact2x2(A, B, Cc, D);
    res.phi = (A * D - B * Cc) / Math.sqrt(rowTot[0] * rowTot[1] * colTot[0] * colTot[1]);
    if (A > 0 && B > 0 && Cc > 0 && D > 0) {
      const or = (A * D) / (B * Cc);
      const seLog = Math.sqrt(1 / A + 1 / B + 1 / Cc + 1 / D);
      res.oddsRatio = or;
      res.oddsRatioCI95 = [Math.exp(Math.log(or) - Z975 * seLog), Math.exp(Math.log(or) + Z975 * seLog)];
    } else {
      res.oddsRatio = null;
      res.oddsRatioCI95 = null;
    }
  }
  return res;
}

/* ------------------------------------------------------------------------ */
/* Group comparisons                                                         */
/* ------------------------------------------------------------------------ */

export interface LeveneResult {
  F: number;
  df1: number;
  df2: number;
  p: number;
}

function anovaCore(groups: number[][]) {
  const k = groups.length;
  const all = groups.flat();
  const N = all.length;
  const grand = mean(all);
  let ssb = 0;
  let ssw = 0;
  for (const g of groups) {
    const m = mean(g);
    ssb += g.length * (m - grand) * (m - grand);
    for (const v of g) ssw += (v - m) * (v - m);
  }
  const df1 = k - 1;
  const df2 = N - k;
  const msb = ssb / df1;
  const msw = ssw / df2;
  const F = msb / msw;
  return { ssb, ssw, df1, df2, msb, msw, F, p: fSf(F, df1, df2), N, k };
}

/** Levene's test based on the mean (SPSS; scipy.stats.levene center='mean'). */
function levene(groups: number[][]): LeveneResult {
  const z = groups.map((g) => {
    const m = mean(g);
    return g.map((v) => Math.abs(v - m));
  });
  const r = anovaCore(z);
  return { F: r.F, df1: r.df1, df2: r.df2, p: r.p };
}

/**
 * Independent-samples t-test as SPSS reports it: Levene's test (mean-centred),
 * Student's pooled-variance t and Welch's unequal-variance t (both with mean
 * difference x̄ − ȳ and 95% CI), Cohen's d (pooled SD) and Hedges' g
 * (d × (1 − 3/(4(n1+n2) − 9))).
 */
export function independentT(x: Maybe<number>[], y: Maybe<number>[]) {
  const a = clean(x);
  const b = clean(y);
  const n1 = a.length;
  const n2 = b.length;
  if (n1 < 2 || n2 < 2) throw new Error('Needs at least 2 values in each group');
  const m1 = mean(a);
  const m2 = mean(b);
  const v1 = variance(a);
  const v2 = variance(b);
  if (v1 === 0 && v2 === 0) throw new Error('Both groups have zero variance; the t-test is undefined');
  const diff = m1 - m2;
  const dfS = n1 + n2 - 2;
  const sp2 = ((n1 - 1) * v1 + (n2 - 1) * v2) / dfS;
  const seS = Math.sqrt(sp2 * (1 / n1 + 1 / n2));
  const tS = diff / seS;
  const tcS = tInv(0.975, dfS);
  const q1 = v1 / n1;
  const q2 = v2 / n2;
  const seW = Math.sqrt(q1 + q2);
  const dfW = ((q1 + q2) * (q1 + q2)) / ((q1 * q1) / (n1 - 1) + (q2 * q2) / (n2 - 1));
  const tW = diff / seW;
  const tcW = tInv(0.975, dfW);
  const d = diff / Math.sqrt(sp2);
  return {
    groups: [
      { n: n1, mean: m1, sd: Math.sqrt(v1), se: Math.sqrt(v1 / n1) },
      { n: n2, mean: m2, sd: Math.sqrt(v2), se: Math.sqrt(v2 / n2) },
    ],
    levene: levene([a, b]),
    student: { t: tS, df: dfS, p: pTwoTailedT(tS, dfS), meanDiff: diff, se: seS, ci95: [diff - tcS * seS, diff + tcS * seS] as [number, number] },
    welch: { t: tW, df: dfW, p: pTwoTailedT(tW, dfW), meanDiff: diff, se: seW, ci95: [diff - tcW * seW, diff + tcW * seW] as [number, number] },
    cohensD: d,
    hedgesG: d * (1 - 3 / (4 * (n1 + n2) - 9)),
  };
}

/** Paired-samples t-test on x − y (pairwise deletion). cohensDz = mean difference / SD of differences. */
export function pairedT(x: Maybe<number>[], y: Maybe<number>[]) {
  const [a, b] = cleanPairs(x, y);
  const n = a.length;
  if (n < 2) throw new Error('Needs at least 2 complete pairs');
  const d = a.map((v, i) => v - b[i]);
  const md = mean(d);
  const sd = Math.sqrt(variance(d));
  if (sd === 0) throw new Error('All paired differences are identical; the t-test is undefined');
  const se = sd / Math.sqrt(n);
  const t = md / se;
  const df = n - 1;
  const tc = tInv(0.975, df);
  return { n, meanDiff: md, sdDiff: sd, se, t, df, p: pTwoTailedT(t, df), ci95: [md - tc * se, md + tc * se] as [number, number], cohensDz: md / sd };
}

/**
 * One-way ANOVA with Levene's test (mean-centred), Welch's ANOVA, effect sizes
 * (η² = SSb/SSt; ω² = (SSb − (k−1)MSw)/(SSt + MSw)) and post-hoc pairs:
 * - p: Bonferroni — the SPSS LSD t-test using the pooled MSw on N − k df,
 *   multiplied by the number of pairs and capped at 1.
 * - pGamesHowell: Games–Howell (unequal variances, Welch df) using the
 *   studentized range distribution.
 */
export function oneWayAnova(groupsIn: Maybe<number>[][]) {
  const groups = groupsIn.map(clean);
  if (groups.length < 2) throw new Error('Needs at least 2 groups');
  if (groups.some((g) => g.length < 2)) throw new Error('Needs at least 2 values in each group');
  const r = anovaCore(groups);
  if (!(r.msw > 0)) throw new Error('There is no variation within groups; ANOVA is undefined');
  const sst = r.ssb + r.ssw;
  const k = r.k;
  const ns = groups.map((g) => g.length);
  const ms = groups.map(mean);
  const vs = groups.map(variance);

  // Welch ANOVA
  let welch: { F: number; df1: number; df2: number; p: number };
  if (vs.some((v) => v === 0)) {
    welch = { F: NaN, df1: k - 1, df2: NaN, p: NaN };
  } else {
    const w = ns.map((n, i) => n / vs[i]);
    const W = sum(w);
    const mw = sum(w.map((wi, i) => wi * ms[i])) / W;
    const A = sum(w.map((wi, i) => wi * (ms[i] - mw) * (ms[i] - mw))) / (k - 1);
    const tmp = sum(w.map((wi, i) => ((1 - wi / W) * (1 - wi / W)) / (ns[i] - 1)));
    const B = 1 + ((2 * (k - 2)) / (k * k - 1)) * tmp;
    const F = A / B;
    const df2 = (k * k - 1) / (3 * tmp);
    welch = { F, df1: k - 1, df2, p: fSf(F, k - 1, df2) };
  }

  const nPairs = (k * (k - 1)) / 2;
  const posthoc: { i: number; j: number; meanDiff: number; se: number; p: number; pGamesHowell?: number }[] = [];
  for (let i = 0; i < k; i++)
    for (let j = i + 1; j < k; j++) {
      const diff = ms[i] - ms[j];
      const se = Math.sqrt(r.msw * (1 / ns[i] + 1 / ns[j]));
      const t = diff / se;
      const p = Math.min(1, pTwoTailedT(t, r.df2) * nPairs);
      const q1 = vs[i] / ns[i];
      const q2 = vs[j] / ns[j];
      let pGH: number | undefined;
      if (q1 + q2 > 0) {
        const dfGH = ((q1 + q2) * (q1 + q2)) / ((q1 * q1) / (ns[i] - 1) + (q2 * q2) / (ns[j] - 1));
        const q = (Math.abs(diff) / Math.sqrt(q1 + q2)) * Math.SQRT2;
        pGH = Math.min(1, Math.max(0, 1 - ptukey(q, k, dfGH)));
      }
      posthoc.push({ i, j, meanDiff: diff, se, p, pGamesHowell: pGH });
    }

  return {
    groups: groups.map((g, i) => ({ n: ns[i], mean: ms[i], sd: Math.sqrt(vs[i]) })),
    F: r.F,
    df1: r.df1,
    df2: r.df2,
    p: r.p,
    ssBetween: r.ssb,
    ssWithin: r.ssw,
    msBetween: r.msb,
    msWithin: r.msw,
    etaSquared: r.ssb / sst,
    omegaSquared: (r.ssb - (k - 1) * r.msw) / (sst + r.msw),
    levene: levene(groups),
    welch,
    posthoc,
  };
}

/**
 * Mann–Whitney U test. p uses the normal approximation with tie correction and
 * no continuity correction (= scipy mannwhitneyu method='asymptotic',
 * use_continuity=False; SPSS "Asymp. Sig.").
 * - U is min(U1, U2) as SPSS reports; U1 (for x) is also returned.
 * - W is SPSS's Wilcoxon W: the rank sum of the smaller group (of x if equal sizes).
 * - z = (U1 − n1n2/2)/σ, positive when x tends to be larger; r = z/√N.
 */
export function mannWhitney(x: Maybe<number>[], y: Maybe<number>[]) {
  const a = clean(x);
  const b = clean(y);
  const n1 = a.length;
  const n2 = b.length;
  if (n1 < 1 || n2 < 1) throw new Error('Needs at least 1 value in each group');
  const all = [...a, ...b];
  const N = all.length;
  const ranks = rankWithTies(all);
  const R1 = sum(ranks.slice(0, n1));
  const R2 = sum(ranks.slice(n1));
  const U1 = R1 - (n1 * (n1 + 1)) / 2;
  const U2 = n1 * n2 - U1;
  const sigma = Math.sqrt(((n1 * n2) / 12) * (N + 1 - tieSum(all) / (N * (N - 1))));
  if (!(sigma > 0)) throw new Error('All values are identical; the test is undefined');
  const z = (U1 - (n1 * n2) / 2) / sigma;
  return {
    U: Math.min(U1, U2),
    U1,
    W: n2 < n1 ? R2 : R1,
    z,
    p: Math.min(1, 2 * normalSf(Math.abs(z))),
    meanRanks: [R1 / n1, R2 / n2] as [number, number],
    rankSums: [R1, R2] as [number, number],
    r: z / Math.sqrt(N),
    n: [n1, n2] as [number, number],
  };
}

/**
 * Wilcoxon signed-rank test on x − y. Zero differences are dropped (as SPSS and
 * scipy zero_method='wilcox'); `n` is the number of non-zero differences.
 * W is min(W+, W−) (scipy's two-sided statistic); wPlus/wMinus are also given.
 * p: normal approximation with tie correction, no continuity correction
 * (scipy method='asymptotic', correction=False). z is negative when W+ < W−.
 */
export function wilcoxonSignedRank(x: Maybe<number>[], y: Maybe<number>[]) {
  const [a, b] = cleanPairs(x, y);
  const d = a.map((v, i) => v - b[i]).filter((v) => v !== 0);
  const n = d.length;
  if (n < 1) throw new Error('All paired differences are zero; the test is undefined');
  const abs = d.map(Math.abs);
  const ranks = rankWithTies(abs);
  let wPlus = 0;
  let wMinus = 0;
  d.forEach((v, i) => (v > 0 ? (wPlus += ranks[i]) : (wMinus += ranks[i])));
  const mu = (n * (n + 1)) / 4;
  const sigma = Math.sqrt((n * (n + 1) * (2 * n + 1)) / 24 - tieSum(abs) / 48);
  const z = (wPlus - mu) / sigma;
  return { n, nPairs: a.length, W: Math.min(wPlus, wMinus), wPlus, wMinus, z, p: Math.min(1, 2 * normalSf(Math.abs(z))) };
}

/**
 * Kruskal–Wallis H test (tie-corrected; scipy.stats.kruskal), with
 * ε² = H/(N − 1) and Dunn's pairwise z tests (tie-corrected; Bonferroni-adjusted,
 * capped at 1).
 */
export function kruskalWallis(groupsIn: Maybe<number>[][]) {
  const groups = groupsIn.map(clean);
  if (groups.length < 2) throw new Error('Needs at least 2 groups');
  if (groups.some((g) => g.length < 1)) throw new Error('Every group needs at least 1 value');
  const all = groups.flat();
  const N = all.length;
  const ranks = rankWithTies(all);
  const ns = groups.map((g) => g.length);
  const meanRanks: number[] = [];
  let off = 0;
  let h = 0;
  for (const n of ns) {
    const R = sum(ranks.slice(off, off + n));
    meanRanks.push(R / n);
    h += (R * R) / n;
    off += n;
  }
  const ts = tieSum(all);
  const corr = 1 - ts / (N * N * N - N);
  if (!(corr > 0)) throw new Error('All values are identical; the test is undefined');
  const H = ((12 / (N * (N + 1))) * h - 3 * (N + 1)) / corr;
  const k = groups.length;
  const df = k - 1;
  const nPairs = (k * (k - 1)) / 2;
  const dunn: { i: number; j: number; z: number; pUnadjusted: number; p: number }[] = [];
  const base = (N * (N + 1)) / 12 - ts / (12 * (N - 1));
  for (let i = 0; i < k; i++)
    for (let j = i + 1; j < k; j++) {
      const z = (meanRanks[i] - meanRanks[j]) / Math.sqrt(base * (1 / ns[i] + 1 / ns[j]));
      const pu = Math.min(1, 2 * normalSf(Math.abs(z)));
      dunn.push({ i, j, z, pUnadjusted: pu, p: Math.min(1, pu * nPairs) });
    }
  return { H, df, p: chi2Sf(H, df), n: N, meanRanks, epsilonSquared: H / (N - 1), dunn };
}

/* ------------------------------------------------------------------------ */
/* Association                                                               */
/* ------------------------------------------------------------------------ */

function pearsonCore(a: number[], b: number[]): number {
  const ma = mean(a);
  const mb = mean(b);
  let sxy = 0;
  let sxx = 0;
  let syy = 0;
  for (let i = 0; i < a.length; i++) {
    const dx = a[i] - ma;
    const dy = b[i] - mb;
    sxy += dx * dy;
    sxx += dx * dx;
    syy += dy * dy;
  }
  if (sxx === 0 || syy === 0) throw new Error('One variable has no variation; correlation is undefined');
  return Math.max(-1, Math.min(1, sxy / Math.sqrt(sxx * syy)));
}

/**
 * Pearson correlation (pairwise deletion). p from t = r√((n−2)/(1−r²)) on n − 2 df
 * (= scipy pearsonr); ci95 via Fisher z: tanh(atanh r ± 1.96/√(n−3)), NaN when n < 4.
 */
export function pearson(x: Maybe<number>[], y: Maybe<number>[]) {
  const [a, b] = cleanPairs(x, y);
  const n = a.length;
  if (n < 3) throw new Error('Needs at least 3 complete pairs');
  const r = pearsonCore(a, b);
  const df = n - 2;
  const t = Math.abs(r) === 1 ? Math.sign(r) * Infinity : r * Math.sqrt(df / (1 - r * r));
  const zr = Math.atanh(r);
  const h = n > 3 ? Z975 / Math.sqrt(n - 3) : NaN;
  return { r, n, t, df, p: pTwoTailedT(t, df), ci95: [Math.tanh(zr - h), Math.tanh(zr + h)] as [number, number], r2: r * r };
}

/** Spearman rank correlation (Pearson on average ranks); p from the t approximation on n − 2 df, as SPSS and scipy spearmanr. */
export function spearman(x: Maybe<number>[], y: Maybe<number>[]) {
  const [a, b] = cleanPairs(x, y);
  const n = a.length;
  if (n < 3) throw new Error('Needs at least 3 complete pairs');
  const rho = pearsonCore(rankWithTies(a), rankWithTies(b));
  const df = n - 2;
  const t = Math.abs(rho) === 1 ? Math.sign(rho) * Infinity : rho * Math.sqrt(df / (1 - rho * rho));
  return { rho, n, t, df, p: pTwoTailedT(t, df) };
}

/* ------------------------------------------------------------------------ */
/* Linear algebra (small dense matrices)                                     */
/* ------------------------------------------------------------------------ */

/** Inverse of a symmetric positive-definite matrix via Cholesky; throws if (near-)singular. */
function invertSPD(A: number[][], what: string): number[][] {
  const p = A.length;
  const L = Array.from({ length: p }, () => new Array<number>(p).fill(0));
  for (let j = 0; j < p; j++) {
    let s = A[j][j];
    for (let k = 0; k < j; k++) s -= L[j][k] * L[j][k];
    if (!(s > 1e-10 * Math.max(Math.abs(A[j][j]), 1e-300))) throw new Error(what);
    L[j][j] = Math.sqrt(s);
    for (let i = j + 1; i < p; i++) {
      let t = A[i][j];
      for (let k = 0; k < j; k++) t -= L[i][k] * L[j][k];
      L[i][j] = t / L[j][j];
    }
  }
  // inv(L)
  const Li = Array.from({ length: p }, () => new Array<number>(p).fill(0));
  for (let i = 0; i < p; i++) {
    Li[i][i] = 1 / L[i][i];
    for (let j = 0; j < i; j++) {
      let s = 0;
      for (let k = j; k < i; k++) s -= L[i][k] * Li[k][j];
      Li[i][j] = s / L[i][i];
    }
  }
  // inv(A) = Li' Li
  const inv = Array.from({ length: p }, () => new Array<number>(p).fill(0));
  for (let i = 0; i < p; i++)
    for (let j = 0; j <= i; j++) {
      let s = 0;
      for (let k = i; k < p; k++) s += Li[k][i] * Li[k][j];
      inv[i][j] = s;
      inv[j][i] = s;
    }
  return inv;
}

function matVec(A: number[][], v: number[]): number[] {
  return A.map((row) => row.reduce((s, a, i) => s + a * v[i], 0));
}

/* ------------------------------------------------------------------------ */
/* Models                                                                    */
/* ------------------------------------------------------------------------ */

function listwise(y: Maybe<number>[], X: Maybe<number>[][], names: string[]) {
  if (X.length !== y.length) throw new Error('Outcome and predictors must have the same number of rows');
  const p = names.length;
  const ys: number[] = [];
  const xs: number[][] = [];
  for (let i = 0; i < y.length; i++) {
    const row = X[i];
    if (!row || row.length !== p) throw new Error(`Row ${i + 1} does not have ${p} predictor values`);
    if (!isPresent(y[i]) || !row.every(isPresent)) continue;
    ys.push(y[i] as number);
    xs.push(row as number[]);
  }
  return { ys, xs, p };
}

/**
 * Ordinary least squares with an intercept (listwise deletion). Coefficients
 * include standardized beta (b·sd(x)/sd(y), null for the constant) as SPSS
 * REGRESSION reports. Solved by Cholesky on XᵀX; a singular or near-singular
 * design (collinear or constant predictor) throws a clear Error.
 */
export function linearRegression(y: Maybe<number>[], X: Maybe<number>[][], names: string[]) {
  const { ys, xs, p } = listwise(y, X, names);
  const n = ys.length;
  const k = p + 1;
  if (n <= k) throw new Error(`Needs more complete cases (${n}) than parameters (${k})`);
  const D = xs.map((r) => [1, ...r]);
  const XtX = Array.from({ length: k }, (_, i) => Array.from({ length: k }, (_, j) => D.reduce((s, r) => s + r[i] * r[j], 0)));
  const Xty = Array.from({ length: k }, (_, i) => D.reduce((s, r, idx) => s + r[i] * ys[idx], 0));
  const inv = invertSPD(XtX, 'The predictors are perfectly collinear (or one is constant); remove a redundant predictor');
  const b = matVec(inv, Xty);
  const fitted = D.map((r) => r.reduce((s, v, i) => s + v * b[i], 0));
  const my = mean(ys);
  let sse = 0;
  let sst = 0;
  ys.forEach((v, i) => {
    sse += (v - fitted[i]) * (v - fitted[i]);
    sst += (v - my) * (v - my);
  });
  if (sst === 0) throw new Error('The outcome has no variation');
  const df2 = n - k;
  const df1 = p;
  const mse = sse / df2;
  const r2 = 1 - sse / sst;
  const F = (sst - sse) / df1 / mse;
  const tc = tInv(0.975, df2);
  const sdY = Math.sqrt(sst / (n - 1));
  const coefficients = b.map((bi, i) => {
    const se = Math.sqrt(mse * inv[i][i]);
    const t = bi / se;
    const sdX = i === 0 ? NaN : Math.sqrt(variance(xs.map((r) => r[i - 1])));
    return {
      name: i === 0 ? '(Constant)' : names[i - 1],
      b: bi,
      se,
      beta: i === 0 ? null : (bi * sdX) / sdY,
      t,
      p: pTwoTailedT(t, df2),
      ci95: [bi - tc * se, bi + tc * se] as [number, number],
    };
  });
  return {
    n,
    coefficients,
    r2,
    adjR2: 1 - ((1 - r2) * (n - 1)) / df2,
    F,
    df1,
    df2,
    p: fSf(F, df1, df2),
    residualSE: Math.sqrt(mse),
  };
}

/**
 * Binary logistic regression with an intercept (listwise deletion), fitted by
 * Newton–Raphson (max 50 iterations). Wald = (b/SE)² on 1 df as SPSS; OR CI =
 * exp(b ± 1.96·SE). Cox & Snell and Nagelkerke R² as SPSS. Classification
 * accuracy uses predicted probability ≥ 0.5 → 1. Complete or quasi-complete
 * separation is flagged (separationWarning) rather than thrown: it is raised
 * when the fit does not converge, any |b| > 15, any SE > 1000, or the
 * information matrix becomes singular.
 */
export function logisticRegression(y: Maybe<number>[], X: Maybe<number>[][], names: string[]) {
  const { ys, xs, p } = listwise(y, X, names);
  if (ys.some((v) => v !== 0 && v !== 1)) throw new Error('The outcome must be coded 0/1');
  const n = ys.length;
  const k = p + 1;
  const n1 = sum(ys);
  if (n1 === 0 || n1 === n) throw new Error('The outcome has only one category; need both 0 and 1');
  if (n <= k) throw new Error(`Needs more complete cases (${n}) than parameters (${k})`);
  const D = xs.map((r) => [1, ...r]);
  const ll = (beta: number[]) => {
    let s = 0;
    D.forEach((r, i) => {
      const eta = r.reduce((acc, v, j) => acc + v * beta[j], 0);
      // log(1+e^eta) computed stably
      const log1pe = eta > 0 ? eta + Math.log1p(Math.exp(-eta)) : Math.log1p(Math.exp(eta));
      s += ys[i] * eta - log1pe;
    });
    return s;
  };
  let b = new Array<number>(k).fill(0);
  let converged = false;
  let iterations = 0;
  let singular = false;
  let cov: number[][] | null = null;
  let llOld = ll(b);
  for (let it = 1; it <= 50; it++) {
    iterations = it;
    const prob = D.map((r) => 1 / (1 + Math.exp(-r.reduce((acc, v, j) => acc + v * b[j], 0))));
    const grad = new Array<number>(k).fill(0);
    const H = Array.from({ length: k }, () => new Array<number>(k).fill(0));
    D.forEach((r, i) => {
      const w = prob[i] * (1 - prob[i]);
      for (let a = 0; a < k; a++) {
        grad[a] += r[a] * (ys[i] - prob[i]);
        for (let c = 0; c <= a; c++) H[a][c] += w * r[a] * r[c];
      }
    });
    for (let a = 0; a < k; a++) for (let c = 0; c < a; c++) H[c][a] = H[a][c];
    let Hinv: number[][];
    try {
      Hinv = invertSPD(H, 'singular');
    } catch {
      singular = true;
      break;
    }
    const delta = matVec(Hinv, grad);
    b = b.map((v, i) => v + delta[i]);
    const llNew = ll(b);
    const maxStep = Math.max(...delta.map(Math.abs));
    if (maxStep < 1e-8 || Math.abs(llNew - llOld) < 1e-12 * (Math.abs(llOld) + 1e-12)) {
      converged = true;
      llOld = llNew;
      break;
    }
    llOld = llNew;
  }
  // Covariance at the final estimate
  const probF = D.map((r) => 1 / (1 + Math.exp(-r.reduce((acc, v, j) => acc + v * b[j], 0))));
  const Hf = Array.from({ length: k }, (_, a) => Array.from({ length: k }, (_, c) => D.reduce((s, r, i) => s + probF[i] * (1 - probF[i]) * r[a] * r[c], 0)));
  try {
    cov = invertSPD(Hf, 'singular');
  } catch {
    singular = true;
    cov = null;
  }
  const llFinal = ll(b);
  const minus2LL = -2 * llFinal;
  const pbar = n1 / n;
  const nullMinus2LL = -2 * (n1 * Math.log(pbar) + (n - n1) * Math.log(1 - pbar));
  const modelChi2 = nullMinus2LL - minus2LL;
  const coxSnellR2 = 1 - Math.exp(-modelChi2 / n);
  const nagelkerkeR2 = coxSnellR2 / (1 - Math.exp(-nullMinus2LL / n));
  const coefficients = b.map((bi, i) => {
    const se = cov ? Math.sqrt(cov[i][i]) : NaN;
    const wald = (bi / se) * (bi / se);
    return {
      name: i === 0 ? '(Constant)' : names[i - 1],
      b: bi,
      se,
      wald,
      p: chi2Sf(wald, 1),
      or: Math.exp(bi),
      orCI95: [Math.exp(bi - Z975 * se), Math.exp(bi + Z975 * se)] as [number, number],
    };
  });
  let correct = 0;
  probF.forEach((pr, i) => {
    if ((pr >= 0.5 ? 1 : 0) === ys[i]) correct++;
  });
  const separationWarning = !converged || singular || coefficients.some((c) => !Number.isFinite(c.se) || c.se > 1000 || Math.abs(c.b) > 15);
  return {
    n,
    coefficients,
    minus2LL,
    nullMinus2LL,
    modelChi2,
    modelDf: p,
    modelP: chi2Sf(modelChi2, p),
    coxSnellR2,
    nagelkerkeR2,
    classificationAccuracy: correct / n,
    iterations,
    converged,
    separationWarning,
  };
}

/* ------------------------------------------------------------------------ */
/* Survival                                                                  */
/* ------------------------------------------------------------------------ */

export interface KMStep {
  t: number;
  atRisk: number;
  events: number;
  censored: number;
  survival: number;
  se: number;
  lo: number;
  hi: number;
}

export interface KMCurve {
  group: string;
  steps: KMStep[];
  medianSurvival: number | null;
  n: number;
  events: number;
}

function kmCurve(group: string, t: number[], e: number[]): KMCurve {
  const times = [...new Set(t)].sort((a, b) => a - b);
  let atRisk = t.length;
  let S = 1;
  let gw = 0; // Greenwood sum Σ d/(n(n−d))
  const steps: KMStep[] = [];
  let median: number | null = null;
  for (const time of times) {
    let d = 0;
    let c = 0;
    for (let i = 0; i < t.length; i++)
      if (t[i] === time) {
        if (e[i] === 1) d++;
        else c++;
      }
    if (d > 0) {
      S *= 1 - d / atRisk;
      gw = atRisk - d > 0 ? gw + d / (atRisk * (atRisk - d)) : Infinity;
    }
    const se = S === 0 ? 0 : S * Math.sqrt(gw);
    let lo: number;
    let hi: number;
    if (S === 1 || gw === 0) {
      lo = 1;
      hi = 1;
    } else if (S === 0 || !Number.isFinite(gw)) {
      lo = 0;
      hi = 0;
    } else {
      // log(−log S) ("exponential Greenwood") interval, as lifelines' default.
      const lnS = Math.log(S);
      const sdC = Math.sqrt(gw / (lnS * lnS));
      const cc = Math.log(-lnS);
      lo = Math.exp(-Math.exp(cc + Z975 * sdC));
      hi = Math.exp(-Math.exp(cc - Z975 * sdC));
    }
    steps.push({ t: time, atRisk, events: d, censored: c, survival: S, se, lo, hi });
    if (median === null && S <= 0.5) median = time;
    atRisk -= d + c;
  }
  return { group, steps, medianSurvival: median, n: t.length, events: sum(e) };
}

/**
 * Kaplan–Meier estimate per group with Greenwood SE and a 95% log(−log)
 * pointwise CI (lifelines' default; SPSS prints only the SE). One step per
 * distinct observed time (event or censoring). Median survival is the first
 * time S(t) ≤ 0.5 (SPSS / lifelines), null if never reached. With 2+ groups,
 * the log-rank (Mantel–Cox) test on k − 1 df is returned.
 */
export function kaplanMeier(times: Maybe<number>[], events: Maybe<number>[], groups?: Maybe<string>[]) {
  if (times.length !== events.length || (groups && groups.length !== times.length)) throw new Error('Times, events and groups must have the same number of rows');
  const T: number[] = [];
  const E: number[] = [];
  const G: string[] = [];
  for (let i = 0; i < times.length; i++) {
    const g = groups ? groups[i] : 'All';
    if (!isPresent(times[i]) || !isPresent(events[i]) || isMissingCat(g)) continue;
    if (events[i] !== 0 && events[i] !== 1) throw new Error('Events must be coded 0 (censored) or 1 (event)');
    if ((times[i] as number) < 0) throw new Error('Survival times cannot be negative');
    T.push(times[i] as number);
    E.push(events[i] as number);
    G.push(String(g));
  }
  if (T.length === 0) throw new Error('No complete cases');
  const labels = [...new Set(G)].sort((a, b) => (a < b ? -1 : a > b ? 1 : 0));
  const curves = labels.map((lab) => {
    const idx = G.map((g, i) => (g === lab ? i : -1)).filter((i) => i >= 0);
    return kmCurve(lab, idx.map((i) => T[i]), idx.map((i) => E[i]));
  });
  if (labels.length < 2) return { curves };

  // Log-rank test
  const k = labels.length;
  const gi = G.map((g) => labels.indexOf(g));
  const eventTimes = [...new Set(T.filter((_, i) => E[i] === 1))].sort((a, b) => a - b);
  const U = new Array<number>(k).fill(0);
  const V = Array.from({ length: k }, () => new Array<number>(k).fill(0));
  for (const time of eventTimes) {
    const nj = new Array<number>(k).fill(0);
    const dj = new Array<number>(k).fill(0);
    for (let i = 0; i < T.length; i++) {
      if (T[i] >= time) nj[gi[i]]++;
      if (T[i] === time && E[i] === 1) dj[gi[i]]++;
    }
    const N = sum(nj);
    const D = sum(dj);
    for (let a = 0; a < k; a++) {
      U[a] += dj[a] - (D * nj[a]) / N;
      if (N > 1)
        for (let c = 0; c < k; c++) {
          const f = (D * (N - D)) / (N - 1);
          V[a][c] += f * (nj[a] / N) * ((a === c ? 1 : 0) - nj[c] / N);
        }
    }
  }
  const Us = U.slice(0, k - 1);
  const Vs = V.slice(0, k - 1).map((r) => r.slice(0, k - 1));
  let chi2: number;
  try {
    const Vi = invertSPD(Vs, 'singular');
    chi2 = Us.reduce((s, u, i) => s + u * matVec(Vi, Us)[i], 0);
  } catch {
    chi2 = NaN;
  }
  return { curves, logRank: { chi2, df: k - 1, p: chi2Sf(chi2, k - 1) } };
}
