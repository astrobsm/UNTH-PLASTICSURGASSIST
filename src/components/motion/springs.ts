/**
 * The app's "feel": four springs, used two ways.
 *
 *   framer-motion   { type: 'spring', stiffness, damping, mass }
 *   CSS / WAAPI     a `linear()` easing sampled from the same spring
 *
 * Keeping both on one source means a dialog animated by framer-motion and a
 * page animated by the Web Animations API settle with the same curve.
 */

export interface SpringPreset {
  stiffness: number;
  damping: number;
  mass: number;
}

export const SNAPPY: SpringPreset = { stiffness: 960, damping: 58, mass: 1 };
export const GENTLE: SpringPreset = { stiffness: 640, damping: 48, mass: 1 };
export const SHEET: SpringPreset = { stiffness: 540, damping: 38, mass: 1 };
export const MORPH: SpringPreset = { stiffness: 380, damping: 39, mass: 1 };

export type SpringName = 'snappy' | 'gentle' | 'sheet' | 'morph';

export const SPRINGS: Record<SpringName, SpringPreset> = {
  snappy: SNAPPY,
  gentle: GENTLE,
  sheet: SHEET,
  morph: MORPH,
};

/** Cubic-bezier stand-ins for browsers without CSS `linear()`. */
export const CUBIC_FALLBACK: Record<SpringName, string> = {
  snappy: 'cubic-bezier(0.2, 0.9, 0.25, 1)',
  gentle: 'cubic-bezier(0.22, 1, 0.36, 1)',
  sheet: 'cubic-bezier(0.18, 1.12, 0.3, 1)',
  morph: 'cubic-bezier(0.32, 0.72, 0, 1)',
};

/** framer-motion transition for a preset. */
export function spring(p: SpringPreset) {
  return { type: 'spring' as const, stiffness: p.stiffness, damping: p.damping, mass: p.mass };
}

export interface SpringSimulation {
  /** Position at each step, from 0 towards 1. */
  values: number[];
  /** Seconds per step. */
  dt: number;
  /** Milliseconds until the spring is at rest. */
  duration: number;
  /** Highest value reached (1 = no overshoot). */
  peak: number;
}

const STEPS_PER_SECOND = 240;
const REST_DISTANCE = 0.003;
const REST_VELOCITY = 0.05;
const REST_HOLD_MS = 30;
const MAX_SECONDS = 3;

/**
 * Integrates the spring from 0 to 1 (semi-implicit Euler, 240 steps a second).
 * At rest = within 0.3 % of the target, moving slower than 0.05 /s, for 30 ms.
 * The duration is the moment rest began.
 */
export function simulateSpring(p: SpringPreset): SpringSimulation {
  const dt = 1 / STEPS_PER_SECOND;
  const holdSteps = Math.ceil((REST_HOLD_MS / 1000) * STEPS_PER_SECOND);
  let x = 0;
  let v = 0;
  let peak = 0;
  let restStart = -1;
  const values = [0];
  const maxSteps = MAX_SECONDS * STEPS_PER_SECOND;
  for (let i = 1; i <= maxSteps; i++) {
    const a = (-p.stiffness * (x - 1) - p.damping * v) / p.mass;
    v += a * dt;
    x += v * dt;
    values.push(x);
    if (x > peak) peak = x;
    const resting = Math.abs(x - 1) < REST_DISTANCE && Math.abs(v) < REST_VELOCITY;
    if (resting) {
      if (restStart < 0) restStart = i;
      if (i - restStart >= holdSteps) break;
    } else {
      restStart = -1;
    }
  }
  const restStep = restStart < 0 ? values.length - 1 : restStart;
  return { values: values.slice(0, restStep + 1), dt, duration: Math.round(restStep * dt * 1000), peak };
}

const trim = (n: number, d: number) => String(Number(n.toFixed(d)));

export interface SampledSpring {
  /** e.g. `linear(0, 0.1234 2.5%, …, 1)` */
  linear: string;
  /** Milliseconds. */
  duration: number;
}

const STOPS = 40;

/** A CSS `linear()` easing of about forty stops, sampled from the spring. */
export function sampleSpring(p: SpringPreset): SampledSpring {
  const sim = simulateSpring(p);
  const last = sim.values.length - 1;
  const parts = ['0'];
  for (let s = 1; s < STOPS; s++) {
    const t = s / STOPS;
    const pos = t * last;
    const i = Math.floor(pos);
    const f = pos - i;
    const v = sim.values[i] + (sim.values[Math.min(i + 1, last)] - sim.values[i]) * f;
    parts.push(`${trim(v, 4)} ${trim(t * 100, 1)}%`);
  }
  parts.push('1');
  return { linear: `linear(${parts.join(', ')})`, duration: sim.duration };
}

const sampled: Partial<Record<SpringName, SampledSpring>> = {};
export function sampledSpring(name: SpringName): SampledSpring {
  return (sampled[name] ??= sampleSpring(SPRINGS[name]));
}

let linearSupport: boolean | null = null;
export function supportsLinearEasing(): boolean {
  if (linearSupport !== null) return linearSupport;
  try {
    linearSupport =
      typeof CSS !== 'undefined' && typeof CSS.supports === 'function' &&
      CSS.supports('animation-timing-function', 'linear(0, 0.5 50%, 1)');
  } catch {
    linearSupport = false;
  }
  return linearSupport;
}

/** For tests. */
export function _setLinearSupport(v: boolean | null) { linearSupport = v; }

export interface SpringTiming {
  easing: string;
  /** Milliseconds. */
  duration: number;
}

/**
 * Easing + duration for CSS or the Web Animations API. Where `linear()` is not
 * supported the cubic-bezier stand-in is used, trimmed to 75 % of the spring's
 * duration (a bezier has no long tail) and capped at 380 ms.
 */
export function springTiming(name: SpringName): SpringTiming {
  const s = sampledSpring(name);
  if (supportsLinearEasing()) return { easing: s.linear, duration: s.duration };
  return { easing: CUBIC_FALLBACK[name], duration: Math.min(380, Math.round(s.duration * 0.75)) };
}

/** Writes --spring-snappy, --spring-snappy-ms … onto :root. */
export function writeSpringVariables(root: HTMLElement) {
  for (const name of ['snappy', 'gentle', 'sheet'] as const) {
    const t = springTiming(name);
    root.style.setProperty(`--spring-${name}`, t.easing);
    root.style.setProperty(`--spring-${name}-ms`, `${t.duration}ms`);
  }
}
