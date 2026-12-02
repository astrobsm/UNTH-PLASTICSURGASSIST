/**
 * Page transitions: only the entering page animates.
 *
 * The old page unmounts at once, exactly as before — nothing is mounted twice,
 * unsaved-changes guards tear down normally, and the Outlet is never wrapped in
 * AnimatePresence. The animation runs from a layout effect keyed on
 * location.key, through the Web Animations API, and leaves no inline style.
 *
 *   forward after a tap   clip-path reveal from the tapped card (MORPH)
 *   forward, no tap       fade + slide in from the right (GENTLE)
 *   back                  fade + settle from scale(1.035) (MORPH)
 *   replace (redirect)    fade, 200 ms
 *   reduced motion        fade, 120 ms
 */
import React from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';
import { springTiming } from './springs';
import { directionFor, slideDistance, type NavigationKind } from './pageDirection';
import { PAGE_MORPH_END_CLIP, PAGE_ORIGIN_MS, pageMorphClip, takeOrigin, usableBox } from './morph';
import { isFxLow, prefersReducedMotion } from './environment';

/** Anything that would be misplaced by a transform on its ancestor. */
const FIXED_SELECTOR = '.fixed, .fab, [role="dialog"], [aria-modal="true"]';
const DIALOG_SELECTOR = '[role="dialog"], [aria-modal="true"]';

function hasShown(root: Element, selector: string): boolean {
  for (const el of Array.from(root.querySelectorAll(selector))) {
    if ((el as HTMLElement).getClientRects().length > 0) return true;
  }
  return false;
}

function historyIdx(): number | null {
  const idx = (window.history.state as { idx?: unknown } | null)?.idx;
  return typeof idx === 'number' ? idx : null;
}

export function usePageTransition(ref: React.RefObject<HTMLElement>) {
  const location = useLocation();
  const navigationType = useNavigationType() as NavigationKind;
  const prev = React.useRef<{ pathname: string; idx: number | null } | null>(null);

  React.useLayoutEffect(() => {
    const before = prev.current;
    const idx = historyIdx();
    prev.current = { pathname: location.pathname, idx };
    const el = ref.current;
    if (!before || !el || typeof el.animate !== 'function') return;
    // A query-string or hash change (tabs, filters) is not a new page.
    if (before.pathname === location.pathname) return;

    const animations: Animation[] = [];
    let observer: MutationObserver | null = null;
    const scroller = document.documentElement;
    const savedOverflowX = scroller.style.overflowX;
    let overflowHidden = false;

    const cleanUp = () => {
      observer?.disconnect();
      observer = null;
      if (overflowHidden) {
        scroller.style.overflowX = savedOverflowX;
        overflowHidden = false;
      }
    };
    const fade = (ms: number) => {
      animations.push(el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: ms, easing: 'ease-out' }));
    };

    if (prefersReducedMotion()) {
      fade(120);
    } else {
      const direction = directionFor(navigationType, before.idx, idx);
      const fixedInside = hasShown(el, FIXED_SELECTOR);
      if (direction === 'fade' || fixedInside) {
        fade(200);
      } else {
        const origin = direction === 'forward' ? takeOrigin(PAGE_ORIGIN_MS) : null;
        const canMorph =
          !!origin && !isFxLow() && usableBox(origin.box, window.innerWidth, window.innerHeight);
        let moving: Animation | null = null;
        let stopOnlyForDialogs = false;

        if (direction === 'forward' && canMorph && origin) {
          const r = el.getBoundingClientRect();
          const t = springTiming('morph');
          moving = el.animate(
            [{ clipPath: pageMorphClip(origin.box, { x: r.left, y: r.top }) }, { clipPath: PAGE_MORPH_END_CLIP }],
            { duration: t.duration, easing: t.easing },
          );
          animations.push(
            moving,
            el.animate([{ opacity: 0.35 }, { opacity: 1, offset: 0.3 }, { opacity: 1 }], { duration: t.duration, easing: 'linear' }),
          );
          stopOnlyForDialogs = true; // no transform, so fixed bars stay put
        } else if (direction === 'forward') {
          const t = springTiming('gentle');
          const dx = slideDistance(el.getBoundingClientRect().width || window.innerWidth);
          moving = el.animate([{ transform: `translateX(${dx}px)` }, { transform: 'none' }], { duration: t.duration, easing: t.easing });
          animations.push(moving);
          fade(200);
        } else {
          const t = springTiming('morph');
          moving = el.animate([{ transform: 'scale(1.035)' }, { transform: 'none' }], { duration: t.duration, easing: t.easing });
          animations.push(moving);
          fade(200);
        }

        if (moving) {
          scroller.style.overflowX = 'hidden';
          overflowHidden = true;
          // A dialog, FAB or fixed bar appearing mid-way would be placed
          // against the moving page rather than the screen: stop moving now.
          const watch = stopOnlyForDialogs ? DIALOG_SELECTOR : FIXED_SELECTOR;
          const m = moving;
          observer = new MutationObserver(() => {
            if (hasShown(el, watch)) { m.cancel(); cleanUp(); }
          });
          observer.observe(el, { childList: true, subtree: true, attributes: true, attributeFilter: ['class', 'role', 'aria-modal'] });
          m.finished.then(cleanUp, cleanUp);
        }
      }
    }

    return () => {
      animations.forEach((a) => a.cancel());
      cleanUp();
    };
  }, [location.key]); // eslint-disable-line react-hooks/exhaustive-deps
}
