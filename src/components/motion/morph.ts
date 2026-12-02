/**
 * Morph origins: pop-ups and pages grow out of what was tapped.
 *
 * One capturing, passive pointerdown listener remembers the last thing pressed
 * and where it was on screen. A dialog opening soon after takes that as the
 * point to zoom out of; a page pushed soon after reveals from its rectangle.
 */

export interface Box {
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface MorphTransform {
  x: number;
  y: number;
  scale: number;
}

export const ORIGIN_SELECTOR =
  '[data-morph-origin], button, a[href], [role="button"], [role="menuitem"], [role="tab"], [role="option"], summary, label, tr, li';

/** A pop-up may claim a tap up to 1.5 s old; a page only 0.9 s (later is a redirect). */
export const POPUP_ORIGIN_MS = 1500;
export const PAGE_ORIGIN_MS = 900;

export const MIN_MORPH_SCALE = 0.12;
export const MAX_MORPH_SCALE = 0.6;

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

export function boxOf(r: { left: number; top: number; width: number; height: number }): Box {
  return { x: r.left, y: r.top, w: r.width, h: r.height };
}

/**
 * Worth morphing from: bigger than 2×2 px, at least partly on screen, and
 * smaller than 60 % of the screen (a full-screen "origin" is no origin).
 */
export function usableBox(box: Box | null | undefined, vw: number, vh: number): boolean {
  if (!box) return false;
  if (!(box.w > 2 && box.h > 2)) return false;
  const onScreen = box.x < vw && box.y < vh && box.x + box.w > 0 && box.y + box.h > 0;
  if (!onScreen) return false;
  return box.w * box.h < 0.6 * vw * vh;
}

/**
 * The transform that puts the panel's centre on the origin's centre, scaled so
 * it covers the origin — clamped so text is never squashed to nothing (0.12)
 * and the zoom is always visible (0.6).
 */
export function morphFrom(origin: Box, panel: Box): MorphTransform {
  const ocx = origin.x + origin.w / 2;
  const ocy = origin.y + origin.h / 2;
  const pcx = panel.x + panel.w / 2;
  const pcy = panel.y + panel.h / 2;
  const raw = Math.max(origin.w / (panel.w || 1), origin.h / (panel.h || 1));
  return {
    x: Math.round(ocx - pcx),
    y: Math.round(ocy - pcy),
    scale: Math.round(clamp(raw, MIN_MORPH_SCALE, MAX_MORPH_SCALE) * 1000) / 1000,
  };
}

export function morphTransformCss(t: MorphTransform): string {
  return `translate3d(${t.x}px, ${t.y}px, 0) scale(${t.scale})`;
}

/**
 * The starting clip for a page revealed from a tapped card. Right and bottom
 * are written as `calc(100% - Npx)` measured from the page's top-left, so a
 * lazily loaded page that grows mid-animation keeps the card's shape.
 */
export function pageMorphClip(card: Box, page: { x: number; y: number }): string {
  const top = Math.max(0, Math.round(card.y - page.y));
  const left = Math.max(0, Math.round(card.x - page.x));
  const right = Math.max(0, Math.round(card.x + card.w - page.x));
  const bottom = Math.max(0, Math.round(card.y + card.h - page.y));
  return `inset(${top}px calc(100% - ${right}px) calc(100% - ${bottom}px) ${left}px round 16px)`;
}

export const PAGE_MORPH_END_CLIP = 'inset(0px 0px 0px 0px round 0px)';

// ── Origin tracking ──────────────────────────────────────────────────────

export interface MorphOrigin {
  el: Element;
  box: Box;
  at: number;
}

let last: MorphOrigin | null = null;
let installed = false;

const now = () => (typeof performance !== 'undefined' ? performance.now() : Date.now());

export function installOriginTracker(doc: Document = document) {
  if (installed) return;
  installed = true;
  doc.addEventListener(
    'pointerdown',
    (e) => {
      const target = e.target as Element | null;
      const el = target && typeof target.closest === 'function' ? target.closest(ORIGIN_SELECTOR) : null;
      if (!el) return;
      last = { el, box: boxOf(el.getBoundingClientRect()), at: now() };
    },
    { capture: true, passive: true },
  );
}

/**
 * The recent tap, if within `windowMs`. It is consumed, so one tap opens one
 * thing. For pop-ups the focused element stands in when there was no tap
 * (a keyboard open).
 */
export function takeOrigin(windowMs: number, opts: { focusFallback?: boolean } = {}): MorphOrigin | null {
  const t = now();
  if (last && t - last.at <= windowMs) {
    const o = last;
    last = null;
    return o;
  }
  if (opts.focusFallback && typeof document !== 'undefined') {
    const el = document.activeElement;
    if (el && el !== document.body && el !== document.documentElement) {
      return { el, box: boxOf(el.getBoundingClientRect()), at: t };
    }
  }
  return null;
}

/** For tests. */
export function _setLastOrigin(o: MorphOrigin | null) { last = o; }
