/**
 * The motion system's pure parts: springs, morph geometry, page direction,
 * the Sheet's close sequence and dismiss policy, the async button, progress,
 * and low-end detection. Wiring guards are in motionWiring.test.ts.
 */
import { describe, it, expect, vi } from 'vitest';
import {
  SNAPPY, GENTLE, SHEET, MORPH, SPRINGS, simulateSpring, sampleSpring, springTiming,
  _setLinearSupport, CUBIC_FALLBACK,
} from '../components/motion/springs';
import { morphFrom, usableBox, pageMorphClip, MIN_MORPH_SCALE, MAX_MORPH_SCALE } from '../components/motion/morph';
import { directionFor, slideDistance } from '../components/motion/pageDirection';
import { createCloseSequence, dismissDecision, dragShouldClose } from '../components/motion/dismiss';
import { resolveButtonFace } from '../components/motion/AsyncButton';
import { stageFraction } from '../components/motion/TaskProgress';
import { isLowEndDevice } from '../components/motion/environment';

describe('springs', () => {
  it.each([
    ['snappy', SNAPPY],
    ['gentle', GENTLE],
    ['sheet', SHEET],
  ] as const)('%s settles in about 180–450 ms', (_, p) => {
    const { duration } = simulateSpring(p);
    expect(duration).toBeGreaterThanOrEqual(180);
    expect(duration).toBeLessThanOrEqual(450);
  });

  it('morph settles under 700 ms with no visible bounce', () => {
    const sim = simulateSpring(MORPH);
    expect(sim.duration).toBeLessThan(700);
    expect(sim.peak).toBeLessThan(1.01);
  });

  it('gentle overshoots by less than 3 %', () => {
    expect(simulateSpring(GENTLE).peak).toBeLessThan(1.03);
  });

  it('sheet has a touch of overshoot, snappy barely any', () => {
    expect(simulateSpring(SHEET).peak).toBeGreaterThan(1.0);
    expect(simulateSpring(SNAPPY).peak).toBeLessThan(1.01);
  });

  it.each(Object.entries(SPRINGS))('%s linear() starts at 0, ends at 1, about 40 stops, under 800 chars', (_, p) => {
    const { linear } = sampleSpring(p);
    expect(linear.startsWith('linear(0, ')).toBe(true);
    expect(linear.endsWith(', 1)')).toBe(true);
    expect(linear.length).toBeLessThan(800);
    const stops = linear.slice(7, -1).split(', ');
    expect(stops.length).toBeGreaterThanOrEqual(38);
    expect(stops.length).toBeLessThanOrEqual(42);
  });

  it('falls back to cubic-bezier at 75 % of the duration, capped at 380 ms', () => {
    _setLinearSupport(false);
    for (const name of ['snappy', 'gentle', 'sheet', 'morph'] as const) {
      const t = springTiming(name);
      expect(t.easing).toBe(CUBIC_FALLBACK[name]);
      expect(t.duration).toBe(Math.min(380, Math.round(simulateSpring(SPRINGS[name]).duration * 0.75)));
    }
    _setLinearSupport(true);
    expect(springTiming('snappy').easing.startsWith('linear(')).toBe(true);
    _setLinearSupport(null);
  });
});

describe('morph', () => {
  const panel = { x: 400, y: 200, w: 400, h: 300 };

  it('centres the panel on the button', () => {
    const btn = { x: 100, y: 50, w: 80, h: 40 };
    const m = morphFrom(btn, panel);
    // button centre (140, 70); panel centre (600, 350)
    expect(m.x).toBe(-460);
    expect(m.y).toBe(-280);
    expect(m.scale).toBe(0.2); // max(80/400, 40/300)
  });

  it('clamps scale to 0.12–0.6', () => {
    expect(morphFrom({ x: 0, y: 0, w: 4, h: 4 }, panel).scale).toBe(MIN_MORPH_SCALE);
    expect(morphFrom({ x: 0, y: 0, w: 390, h: 290 }, panel).scale).toBe(MAX_MORPH_SCALE);
  });

  it('rounds to whole pixels and 3 decimals', () => {
    const m = morphFrom({ x: 10.3, y: 10.7, w: 33, h: 21 }, { x: 0, y: 0, w: 101, h: 77 });
    expect(Number.isInteger(m.x) && Number.isInteger(m.y)).toBe(true);
    expect(m.scale).toBe(Math.round((33 / 101) * 1000) / 1000);
  });

  it('usableBox rejects empty, off-screen and near-full-screen boxes', () => {
    expect(usableBox({ x: 10, y: 10, w: 2, h: 40 }, 1000, 800)).toBe(false);
    expect(usableBox({ x: 10, y: 10, w: 0, h: 0 }, 1000, 800)).toBe(false);
    expect(usableBox({ x: 1200, y: 10, w: 50, h: 40 }, 1000, 800)).toBe(false);
    expect(usableBox({ x: 10, y: -100, w: 50, h: 40 }, 1000, 800)).toBe(false);
    expect(usableBox({ x: 0, y: 0, w: 1000, h: 600 }, 1000, 800)).toBe(false);
    expect(usableBox(null, 1000, 800)).toBe(false);
    expect(usableBox({ x: 10, y: 10, w: 120, h: 40 }, 1000, 800)).toBe(true);
    expect(usableBox({ x: -20, y: 10, w: 120, h: 40 }, 1000, 800)).toBe(true); // partly on screen
  });

  it('the page morph start clip does not depend on the page height', () => {
    // Measured from the page's top-left only: a page that grows mid-reveal
    // keeps the card's shape.
    const card = { x: 140, y: 260, w: 300, h: 120 };
    const clip = pageMorphClip(card, { x: 40, y: 60 });
    expect(clip).toBe('inset(200px calc(100% - 400px) calc(100% - 320px) 100px round 16px)');
    expect(pageMorphClip.length).toBe(2);
  });
});

describe('page direction', () => {
  it('push is forward, replace is a fade', () => {
    expect(directionFor('PUSH', 3, 4)).toBe('forward');
    expect(directionFor('REPLACE', 3, 3)).toBe('fade');
  });
  it('pop to a higher index is forward, otherwise back', () => {
    expect(directionFor('POP', 2, 3)).toBe('forward');
    expect(directionFor('POP', 3, 2)).toBe('back');
  });
  it('pop with a missing index is back', () => {
    expect(directionFor('POP', undefined, 2)).toBe('back');
    expect(directionFor('POP', 3, null)).toBe('back');
  });
  it('slide distance is clamp(24px, 8%, 48px)', () => {
    expect(slideDistance(200)).toBe(24);
    expect(slideDistance(400)).toBe(32);
    expect(slideDistance(1400)).toBe(48);
  });
});

describe('sheet close sequence', () => {
  function make(reduced = false) {
    const onClose = vi.fn();
    const timers: Array<() => void> = [];
    const seq = createCloseSequence({
      onClose,
      reducedMotion: () => reduced,
      setTimer: (fn) => { timers.push(fn); return timers.length; },
      clearTimer: () => {},
    });
    return { seq, onClose, timers };
  }

  it('plays the exit before onClose', () => {
    const { seq, onClose } = make();
    expect(seq.request()).toBe(true);
    expect(onClose).not.toHaveBeenCalled();
    seq.finish();
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('reduced motion closes at once', () => {
    const { seq, onClose } = make(true);
    expect(seq.request()).toBe(false);
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('calls onClose once for repeated requests', () => {
    const { seq, onClose, timers } = make();
    seq.request();
    seq.request();
    seq.request();
    seq.finish();
    timers.forEach((t) => t()); // the fallback fires late
    seq.finish();
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('the fallback timer closes when the exit never finishes (hidden tab)', () => {
    const { seq, onClose, timers } = make();
    seq.request();
    timers[0]();
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('reset() abandons the close without calling onClose', () => {
    const { seq, onClose } = make();
    seq.request();
    seq.reset();
    seq.finish();
    expect(onClose).not.toHaveBeenCalled();
    expect(seq.closing).toBe(false);
  });
});

describe('dismiss policy: never lose typed data', () => {
  const base = { dismissible: true, closeOnBackdrop: true };
  it.each([
    // reason, overrides, dirty, expected
    ['button', {}, true, 'close'],
    ['button', { dismissible: false }, true, 'close'],
    ['escape', { dismissible: false }, false, 'ignore'],
    ['backdrop', { dismissible: false }, false, 'ignore'],
    ['swipe', { dismissible: false }, false, 'ignore'],
    ['backdrop', { closeOnBackdrop: false }, false, 'ignore'],
    ['escape', {}, false, 'close'],
    ['backdrop', {}, false, 'close'],
    ['swipe', {}, false, 'close'],
    ['escape', {}, true, 'ignore'],
    ['backdrop', {}, true, 'confirm'],
    ['swipe', {}, true, 'confirm'],
  ] as const)('%s %o dirty=%s → %s', (reason, over, dirty, expected) => {
    expect(dismissDecision({ ...base, ...over, reason, dirty })).toBe(expected);
  });

  it('drag thresholds', () => {
    expect(dragShouldClose(30, 100)).toBe(false);
    expect(dragShouldClose(130, 0)).toBe(true);
    expect(dragShouldClose(40, 900)).toBe(true);
    expect(dragShouldClose(10, 2000)).toBe(false);
  });
});

describe('async button', () => {
  it('the busy flag wins over the remembered outcome', () => {
    expect(resolveButtonFace(true, 'done')).toBe('working');
    expect(resolveButtonFace(true, 'error')).toBe('working');
    expect(resolveButtonFace(true, 'idle')).toBe('working');
  });
  it('shows the outcome once the page is no longer busy', () => {
    expect(resolveButtonFace(false, 'done')).toBe('done');
    expect(resolveButtonFace(false, 'error')).toBe('error');
    expect(resolveButtonFace(false, 'working')).toBe('idle');
    expect(resolveButtonFace(undefined, 'working')).toBe('working');
    expect(resolveButtonFace(undefined, 'idle')).toBe('idle');
  });
});

describe('progress', () => {
  it('the stage fraction never reaches 1', () => {
    for (const n of [1, 2, 3, 7]) {
      for (let s = -1; s <= n + 2; s++) expect(stageFraction(s, n)).toBeLessThan(1);
    }
    expect(stageFraction(1, 3)).toBeCloseTo(0.5);
    expect(stageFraction(0, 0)).toBe(0);
  });
});

describe('low-end detection', () => {
  it('flags Data Saver, 2 GB of memory and 4 cores', () => {
    expect(isLowEndDevice({ saveData: true, deviceMemory: 8, hardwareConcurrency: 8 })).toBe(true);
    expect(isLowEndDevice({ deviceMemory: 2, hardwareConcurrency: 8 })).toBe(true);
    expect(isLowEndDevice({ deviceMemory: 8, hardwareConcurrency: 4 })).toBe(true);
  });
  it('does not flag 8 cores with 8 GB', () => {
    expect(isLowEndDevice({ deviceMemory: 8, hardwareConcurrency: 8 })).toBe(false);
    expect(isLowEndDevice({})).toBe(false);
  });
});
