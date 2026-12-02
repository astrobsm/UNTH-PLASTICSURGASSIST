/**
 * The app's one pop-up: a bottom sheet on phones, a centred dialog elsewhere.
 *
 *   portalled into <body>, so a page transition's transform can never misplace it
 *   zooms out of the button that opened it, and shrinks back into it on close
 *   plays its exit before onClose; a fallback timer closes anyway (hidden tabs
 *   pause animations); repeated close requests call onClose once
 *   never loses typed text: see dismissDecision()
 *   traps focus, stacks (one Escape closes one layer), returns focus to the opener
 */
import React from 'react';
import { createPortal } from 'react-dom';
import {
  AnimatePresence,
  animate,
  motion,
  useDragControls,
  useMotionValue,
  usePresence,
  useReducedMotion,
  type AnimationPlaybackControls,
} from 'framer-motion';
import { X } from 'lucide-react';
import { MORPH, SHEET, SNAPPY, spring } from './springs';
import { boxOf, morphFrom, takeOrigin, usableBox, POPUP_ORIGIN_MS, type MorphOrigin } from './morph';
import {
  createCloseSequence,
  dismissDecision,
  dragShouldClose,
  DISCARD_PROMPT,
  type DismissReason,
} from './dismiss';

export type SheetSize = 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl' | '4xl' | '5xl' | '6xl' | '7xl';

// Whole class names, so Tailwind generates every one of them.
const SIZE_CLASS: Record<SheetSize, string> = {
  sm: 'max-w-sm',
  md: 'max-w-md',
  lg: 'max-w-lg',
  xl: 'max-w-xl',
  '2xl': 'max-w-2xl',
  '3xl': 'max-w-3xl',
  '4xl': 'max-w-4xl',
  '5xl': 'max-w-5xl',
  '6xl': 'max-w-6xl',
  '7xl': 'max-w-7xl',
};

export interface SheetProps {
  open: boolean;
  /** Called once the sheet has finished closing (after its exit animation). */
  onClose: () => void;
  children: React.ReactNode | ((close: () => void) => React.ReactNode);
  /** Accessible name. Use this, labelledBy, or title. */
  label?: string;
  labelledBy?: string;
  /** Renders a standard header with the title and a close button. */
  title?: React.ReactNode;
  size?: SheetSize;
  /** 'auto': bottom sheet under 640 px, centred dialog above. */
  placement?: 'auto' | 'center';
  /** false: only the dialog's own buttons close it. */
  dismissible?: boolean;
  closeOnBackdrop?: boolean;
  /** Overrides the "something was typed" detection. */
  hasUnsavedInput?: boolean;
  /** Off by default, so a form is never swiped away. */
  dragToDismiss?: boolean;
  /** Extra classes for the panel. */
  className?: string;
  /**
   * true (default): the Sheet scrolls its content. false: the content lays
   * itself out (its own header, scrolling body and footer) as a flex column.
   */
  scroll?: boolean;
  /** Stacking level; above the app's legacy z-50 overlays by default. */
  zIndex?: number;
}

const SheetCloseContext = React.createContext<(() => void) | null>(null);

/** The animated close for anything inside a Sheet. */
export function useSheetClose(): () => void {
  const close = React.useContext(SheetCloseContext);
  return close ?? (() => {});
}

// ── Module state: the stack of open sheets, and the scroll lock ──────────
const trapStack: symbol[] = [];
let scrollLocks = 0;
let savedOverflow = '';

function lockScroll() {
  if (scrollLocks++ === 0) {
    savedOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
  }
}
function unlockScroll() {
  if (scrollLocks > 0 && --scrollLocks === 0) document.body.style.overflow = savedOverflow;
}

const FOCUSABLE =
  'a[href], area[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"]), [contenteditable="true"]';

function focusables(root: HTMLElement): HTMLElement[] {
  return Array.from(root.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
    (el) => el.getClientRects().length > 0,
  );
}

export function Sheet(props: SheetProps) {
  const { open } = props;
  const reduced = !!useReducedMotion();
  const reducedRef = React.useRef(reduced);
  reducedRef.current = reduced;

  const onCloseRef = React.useRef(props.onClose);
  onCloseRef.current = props.onClose;

  // Set when the Sheet itself starts the close; the exit plays, then onClose.
  const [closingSelf, setClosingSelf] = React.useState(false);
  const seq = React.useMemo(
    () =>
      createCloseSequence({
        onClose: () => {
          onCloseRef.current();
          setClosingSelf(false);
        },
        reducedMotion: () => reducedRef.current,
      }),
    [],
  );

  // The opener, recorded at render time: an autoFocus field steals focus
  // before any effect runs.
  const openerRef = React.useRef<Element | null>(null);
  const wasOpen = React.useRef(false);
  if (open && !wasOpen.current && typeof document !== 'undefined') {
    openerRef.current = document.activeElement;
  }
  wasOpen.current = open;

  React.useEffect(() => {
    if (!open) {
      // The parent closed it: the exit still plays, but onClose is not called.
      seq.reset();
      setClosingSelf(false);
    }
  }, [open, seq]);

  const dirtyRef = React.useRef(false);
  const exitModeRef = React.useRef<'normal' | 'swipe'>('normal');

  const propsRef = React.useRef(props);
  propsRef.current = props;

  const request = React.useCallback(
    (reason: DismissReason): boolean => {
      const p = propsRef.current;
      const dirty = p.hasUnsavedInput ?? dirtyRef.current;
      const decision = dismissDecision({
        reason,
        dismissible: p.dismissible,
        closeOnBackdrop: p.closeOnBackdrop,
        dirty,
      });
      if (decision === 'ignore') return false;
      if (decision === 'confirm' && !window.confirm(DISCARD_PROMPT)) return false;
      exitModeRef.current = reason === 'swipe' ? 'swipe' : 'normal';
      if (seq.request()) setClosingSelf(true);
      return true;
    },
    [seq],
  );

  const closeFromButton = React.useCallback(() => { request('button'); }, [request]);

  const shown = open && !closingSelf;
  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence
      onExitComplete={() => {
        seq.finish();
      }}
    >
      {shown && (
        <SheetLayer
          key="sheet"
          sheet={props}
          reduced={reduced}
          request={request}
          close={closeFromButton}
          exitModeRef={exitModeRef}
          openerRef={openerRef}
          dirtyRef={dirtyRef}
        />
      )}
    </AnimatePresence>,
    document.body,
  );
}

type Mode = 'morph' | 'sheet' | 'dialog' | 'fade';

function SheetLayer({
  sheet,
  reduced,
  request,
  close,
  exitModeRef,
  openerRef,
  dirtyRef,
}: {
  sheet: SheetProps;
  reduced: boolean;
  request: (reason: DismissReason) => boolean;
  close: () => void;
  exitModeRef: React.MutableRefObject<'normal' | 'swipe'>;
  openerRef: React.MutableRefObject<Element | null>;
  dirtyRef: React.MutableRefObject<boolean>;
}) {
  const [isPresent, safeToRemove] = usePresence();
  const panelRef = React.useRef<HTMLDivElement>(null);
  const titleId = React.useId();
  const dragControls = useDragControls();

  const [layout] = React.useState(() => {
    const bottomSheet = sheet.placement !== 'center' && window.innerWidth < 640;
    const origin = reduced ? null : takeOrigin(POPUP_ORIGIN_MS, { focusFallback: true });
    const morphable = !!origin && usableBox(origin.box, window.innerWidth, window.innerHeight);
    const mode: Mode = reduced ? 'fade' : morphable ? 'morph' : bottomSheet ? 'sheet' : 'dialog';
    return { bottomSheet, origin: origin as MorphOrigin | null, mode };
  });

  const x = useMotionValue(0);
  const y = useMotionValue(layout.mode === 'sheet' ? window.innerHeight : 0);
  const scale = useMotionValue(1);
  const opacity = useMotionValue(layout.mode === 'sheet' ? 1 : 0);
  const backdrop = useMotionValue(0);
  const running = React.useRef<AnimationPlaybackControls[]>([]);
  const run = (c: AnimationPlaybackControls) => { running.current.push(c); return c; };
  const stopAll = () => { running.current.forEach((c) => c.stop()); running.current = []; };

  // ── Entrance ──
  React.useLayoutEffect(() => {
    dirtyRef.current = false;
    const panel = panelRef.current;
    if (!panel) return;
    run(animate(backdrop, 1, { duration: reduced ? 0.12 : 0.18, ease: 'easeOut' }));
    if (layout.mode === 'fade') {
      run(animate(opacity, 1, { duration: 0.16, ease: 'easeOut' }));
    } else if (layout.mode === 'morph' && layout.origin) {
      const m = morphFrom(layout.origin.box, boxOf(panel.getBoundingClientRect()));
      x.set(m.x); y.set(m.y); scale.set(m.scale);
      const s = spring(MORPH);
      run(animate(x, 0, s)); run(animate(y, 0, s)); run(animate(scale, 1, s));
      run(animate(opacity, 1, { duration: 0.18, ease: 'easeOut' }));
    } else if (layout.mode === 'sheet') {
      y.set(panel.offsetHeight || window.innerHeight);
      run(animate(y, 0, spring(SHEET)));
    } else {
      scale.set(0.95);
      run(animate(scale, 1, spring(SNAPPY)));
      run(animate(opacity, 1, { duration: 0.15, ease: 'easeOut' }));
    }
    return stopAll;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ── Exit ──
  React.useEffect(() => {
    if (isPresent) return;
    const panel = panelRef.current;
    if (!panel) { safeToRemove?.(); return; }
    stopAll();
    const parts: AnimationPlaybackControls[] = [];
    parts.push(animate(backdrop, 0, { duration: reduced ? 0.12 : 0.2, ease: 'easeOut' }));
    const originEl = layout.origin?.el ?? openerRef.current;
    const originBox = originEl && originEl.isConnected ? boxOf(originEl.getBoundingClientRect()) : null;
    if (reduced) {
      parts.push(animate(opacity, 0, { duration: 0.16 }));
    } else if (exitModeRef.current === 'swipe' && layout.bottomSheet) {
      parts.push(animate(y, panel.offsetHeight || window.innerHeight, spring(SHEET)));
    } else if (originBox && usableBox(originBox, window.innerWidth, window.innerHeight)) {
      const r = panel.getBoundingClientRect();
      // Measure the panel at rest: undo whatever transform it is mid-way through.
      const s0 = scale.get() || 1;
      const restW = r.width / s0, restH = r.height / s0;
      const restBox = { x: r.left + r.width / 2 - x.get() - restW / 2, y: r.top + r.height / 2 - y.get() - restH / 2, w: restW, h: restH };
      const m = morphFrom(originBox, restBox);
      const t = { duration: 0.34, ease: [0.32, 0.72, 0, 1] as [number, number, number, number] };
      parts.push(animate(x, m.x, t), animate(y, m.y, t), animate(scale, m.scale, t));
      parts.push(animate(opacity, 0, { duration: 0.2, delay: 0.14 }));
    } else {
      parts.push(animate(scale, 0.94, { duration: 0.2, ease: 'easeOut' }));
      parts.push(animate(opacity, 0, { duration: 0.2, ease: 'easeOut' }));
    }
    Promise.all(parts).then(() => safeToRemove?.(), () => safeToRemove?.());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isPresent]);

  // ── Focus, keyboard, scroll lock, stacking ──
  React.useEffect(() => {
    const me = Symbol('sheet');
    trapStack.push(me);
    lockScroll();
    const panel = panelRef.current;
    const raf = requestAnimationFrame(() => {
      if (!panel || panel.contains(document.activeElement)) return; // an autoFocus field has it
      const first = focusables(panel)[0];
      (first ?? panel).focus({ preventScroll: true });
    });
    const onKey = (e: KeyboardEvent) => {
      if (trapStack[trapStack.length - 1] !== me || !panel) return;
      if (e.key === 'Escape') {
        e.stopPropagation();
        request('escape');
        return;
      }
      if (e.key !== 'Tab') return;
      const list = focusables(panel);
      if (list.length === 0) { e.preventDefault(); panel.focus(); return; }
      const first = list[0], last = list[list.length - 1];
      const active = document.activeElement;
      if (e.shiftKey && (active === first || !panel.contains(active))) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && (active === last || !panel.contains(active))) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener('keydown', onKey, true);
    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener('keydown', onKey, true);
      const i = trapStack.indexOf(me);
      if (i >= 0) trapStack.splice(i, 1);
      unlockScroll();
      const opener = openerRef.current as HTMLElement | null;
      if (opener && opener.isConnected && typeof opener.focus === 'function') {
        try { opener.focus({ preventScroll: true }); } catch { /* ignore */ }
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const drag = !!sheet.dragToDismiss && layout.bottomSheet && !reduced;
  const labelledBy = sheet.labelledBy ?? (sheet.title ? titleId : undefined);
  const body = typeof sheet.children === 'function' ? sheet.children(close) : sheet.children;

  const panelClass = layout.bottomSheet
    ? 'w-full max-h-[92vh] rounded-t-2xl pb-[env(safe-area-inset-bottom)]'
    : `w-full ${SIZE_CLASS[sheet.size ?? 'lg']} max-h-[90vh] rounded-2xl`;

  return (
    <SheetCloseContext.Provider value={close}>
      <div
        data-motion="sheet"
        className={`fixed inset-0 flex justify-center ${layout.bottomSheet ? 'items-end' : 'items-center p-4'}`}
        style={{ zIndex: sheet.zIndex ?? 100 }}
      >
        <motion.div
          aria-hidden="true"
          className="fx-sheet-backdrop absolute inset-0 bg-slate-900/45"
          style={{ opacity: backdrop }}
          onClick={() => request('backdrop')}
        />
        <motion.div
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-label={labelledBy ? undefined : sheet.label}
          aria-labelledby={labelledBy}
          tabIndex={-1}
          className={`relative flex flex-col overflow-hidden bg-white shadow-2xl outline-none ${panelClass} ${sheet.className ?? ''}`}
          style={{ x, y, scale, opacity }}
          onInput={() => { dirtyRef.current = true; }}
          drag={drag ? 'y' : false}
          dragControls={dragControls}
          dragListener={false}
          dragConstraints={{ top: 0 }}
          dragElastic={{ top: 0, bottom: 1 }}
          dragMomentum={false}
          onDragEnd={(_, info) => {
            if (dragShouldClose(info.offset.y, info.velocity.y) && request('swipe')) return;
            animate(y, 0, spring(SHEET));
          }}
        >
          {layout.bottomSheet && (
            <div
              className="flex justify-center pt-2 pb-1 shrink-0 touch-none"
              onPointerDown={drag ? (e) => dragControls.start(e) : undefined}
              aria-hidden="true"
            >
              <span className="h-1.5 w-10 rounded-full bg-gray-300" />
            </div>
          )}
          {sheet.title && (
            <div className="flex items-start justify-between gap-3 px-4 sm:px-5 pt-3 pb-3 border-b border-gray-100 shrink-0">
              <h2 id={titleId} className="text-base sm:text-lg font-semibold text-gray-900">{sheet.title}</h2>
              <button
                type="button"
                onClick={close}
                className="p-1.5 -m-1 rounded-lg text-gray-500 hover:bg-gray-100 hover:text-gray-700 transition-colors"
                aria-label="Close"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          )}
          {sheet.scroll === false ? (
            <div className="flex min-h-0 flex-1 flex-col">{body}</div>
          ) : (
            <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">{body}</div>
          )}
        </motion.div>
      </div>
    </SheetCloseContext.Provider>
  );
}

export default Sheet;
