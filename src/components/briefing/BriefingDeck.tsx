/**
 * The briefing slideshow: next/previous (buttons, keys, swipe), first/last,
 * zoom with panning, an overview of every slide, presenter notes and full
 * screen. When the record changes the deck is rebuilt and the viewer stays on
 * the same slide (matched by id).
 *
 * Keys: → PageDown Space Enter next · ← PageUp Backspace previous · Home/End ·
 * + − 0 zoom · G overview · N notes · F full screen · Esc closes the overview,
 * then the deck.
 */
import { useCallback, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { ChevronLeft, ChevronRight, LayoutGrid, Maximize2, MessageSquare, Minimize2, RefreshCw, X, ZoomIn, ZoomOut } from 'lucide-react';
import type { Briefing } from '../../services/briefing/types';
import { SECTION_LABEL } from '../../services/briefing/types';
import { SlideView, STAGE_H, STAGE_W } from './SlideView';

/** Toolbar button style (at least 44 px), for buttons passed in through `actions`. */
export const DECK_BUTTON = 'inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-1 rounded-lg px-2 text-sm font-medium text-white/90 hover:bg-white/15 disabled:opacity-40 focus:outline-none focus-visible:ring-2 focus-visible:ring-white';

export const ZOOM_STEPS = [0.5, 0.75, 1, 1.25, 1.5, 2, 2.5, 3];
const ONE = ZOOM_STEPS.indexOf(1);
const THUMB_W = 240;

const hhmm = (d: Date) => d.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });

export function BriefingDeck({ briefing, onClose, note, actions, hideNotes, onRefresh, refreshing, warning }: {
  briefing: Briefing;
  onClose: () => void;
  /** Replaces "Updated hh:mm" under the title (a shared copy: "Published hh:mm"). */
  note?: string;
  /** Extra toolbar buttons (staff only: PowerPoint, share). */
  actions?: ReactNode;
  /** A shared family copy: no presenter notes. */
  hideNotes?: boolean;
  /** Fetch the record again now. */
  onRefresh?: () => void;
  refreshing?: boolean;
  /** A line shown above the slide (e.g. records that could not be loaded). */
  warning?: string;
}) {
  const slides = briefing.slides;
  const [index, setIndex] = useState(0);
  const [zoomAt, setZoomAt] = useState(ONE);
  const [overview, setOverview] = useState(false);
  const [notes, setNotes] = useState(false);
  const [full, setFull] = useState(false);
  const [box, setBox] = useState({ w: 0, h: 0 });
  const rootRef = useRef<HTMLDivElement>(null);
  const viewRef = useRef<HTMLDivElement>(null);
  const currentId = useRef<string | undefined>(slides[0]?.id);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const pinch = useRef<{ d: number; z: number } | null>(null);
  const zoom = ZOOM_STEPS[zoomAt];

  // After a rebuild, stay on the slide with the same id (or the nearest place).
  useEffect(() => {
    const at = slides.findIndex((s) => s.id === currentId.current);
    setIndex((i) => (at >= 0 ? at : Math.min(i, Math.max(0, slides.length - 1))));
  }, [slides]);
  useEffect(() => { currentId.current = slides[index]?.id; }, [index, slides]);

  useLayoutEffect(() => {
    const el = viewRef.current;
    if (!el) return undefined;
    const measure = () => setBox({ w: el.clientWidth, h: el.clientHeight });
    measure();
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(measure) : null;
    ro?.observe(el);
    window.addEventListener('resize', measure);
    return () => { ro?.disconnect(); window.removeEventListener('resize', measure); };
  }, [overview, notes]);

  const go = useCallback((to: number) => {
    setIndex(Math.max(0, Math.min(slides.length - 1, to)));
    setOverview(false);
  }, [slides.length]);
  const zoomBy = useCallback((d: number) => setZoomAt((z) => Math.max(0, Math.min(ZOOM_STEPS.length - 1, z + d))), []);

  const toggleFull = useCallback(() => {
    if (!document.fullscreenElement) rootRef.current?.requestFullscreen?.().catch(() => undefined);
    else document.exitFullscreen?.().catch(() => undefined);
  }, []);
  useEffect(() => {
    const on = () => setFull(!!document.fullscreenElement);
    document.addEventListener('fullscreenchange', on);
    return () => document.removeEventListener('fullscreenchange', on);
  }, []);

  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.tagName === 'SELECT' || t.isContentEditable)) return;
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      // Enter/Space on a focused toolbar button press that button instead.
      if ((e.key === 'Enter' || e.key === ' ') && t?.tagName === 'BUTTON') return;
      const k = e.key;
      if (['ArrowRight', 'PageDown', ' ', 'Enter'].includes(k)) { e.preventDefault(); go(index + 1); }
      else if (['ArrowLeft', 'PageUp', 'Backspace'].includes(k)) { e.preventDefault(); go(index - 1); }
      else if (k === 'Home') { e.preventDefault(); go(0); }
      else if (k === 'End') { e.preventDefault(); go(slides.length - 1); }
      else if (k === '+' || k === '=') zoomBy(1);
      else if (k === '-' || k === '_') zoomBy(-1);
      else if (k === '0') setZoomAt(ONE);
      else if (k === 'g' || k === 'G') setOverview((o) => !o);
      else if ((k === 'n' || k === 'N') && !hideNotes) setNotes((o) => !o);
      else if (k === 'f' || k === 'F') toggleFull();
      else if (k === 'Escape' && !document.fullscreenElement) { if (overview) setOverview(false); else onClose(); }
    };
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, [go, index, slides.length, zoomBy, toggleFull, overview, onClose, hideNotes]);

  // Ctrl + wheel (and a trackpad pinch, which arrives as one) zooms.
  useEffect(() => {
    const el = viewRef.current;
    if (!el) return undefined;
    const wheel = (e: WheelEvent) => { if (e.ctrlKey) { e.preventDefault(); zoomBy(e.deltaY < 0 ? 1 : -1); } };
    el.addEventListener('wheel', wheel, { passive: false });
    return () => el.removeEventListener('wheel', wheel);
  }, [zoomBy, overview]);

  const fit = box.w && box.h ? Math.min(box.w / STAGE_W, box.h / STAGE_H) : 0.25;
  const scale = fit * zoom;
  const slide = slides[index];
  const btn = DECK_BUTTON;
  const dist = (t: React.TouchList) => Math.hypot(t[0].clientX - t[1].clientX, t[0].clientY - t[1].clientY);

  return (
    <div ref={rootRef} data-testid="briefing-deck" className="fixed inset-0 z-[60] flex flex-col bg-slate-900 text-white" role="dialog" aria-modal="true" aria-label={`${briefing.patientName}: briefing`}>
      <div className="flex flex-wrap items-center gap-0.5 bg-slate-950/80 px-1 py-1">
        <div className="min-w-0 flex-1 basis-40 px-2">
          <div className="truncate text-sm font-semibold">{briefing.patientName}: briefing</div>
          <div className="truncate text-xs text-white/60" data-testid="briefing-updated">
            {slide ? SECTION_LABEL[slide.section] : ''} · {note ?? `Updated ${hhmm(briefing.builtAt)}`}
          </div>
        </div>
        {onRefresh && (
          <button type="button" className={btn} onClick={onRefresh} disabled={refreshing} aria-label="Refresh from the record" data-testid="briefing-refresh">
            <RefreshCw className={`h-5 w-5 ${refreshing ? 'animate-spin' : ''}`} />
          </button>
        )}
        <button type="button" className={btn} onClick={() => zoomBy(-1)} disabled={zoomAt === 0} aria-label="Zoom out" data-testid="zoom-out"><ZoomOut className="h-5 w-5" /></button>
        <button type="button" className={`${btn} tabular-nums`} onClick={() => setZoomAt(ONE)} aria-label="Reset zoom" data-testid="zoom-level">{Math.round(zoom * 100)}%</button>
        <button type="button" className={btn} onClick={() => zoomBy(1)} disabled={zoomAt === ZOOM_STEPS.length - 1} aria-label="Zoom in" data-testid="zoom-in"><ZoomIn className="h-5 w-5" /></button>
        <button type="button" className={btn} onClick={() => setOverview((o) => !o)} aria-pressed={overview} aria-label="All slides" data-testid="overview-toggle"><LayoutGrid className="h-5 w-5" /></button>
        {!hideNotes && (
          <button type="button" className={btn} onClick={() => setNotes((o) => !o)} aria-pressed={notes} aria-label="Presenter notes" data-testid="notes-toggle"><MessageSquare className="h-5 w-5" /></button>
        )}
        {actions}
        <button type="button" className={btn} onClick={toggleFull} aria-label={full ? 'Leave full screen' : 'Full screen'} data-testid="fullscreen-toggle">
          {full ? <Minimize2 className="h-5 w-5" /> : <Maximize2 className="h-5 w-5" />}
        </button>
        <button type="button" className={btn} onClick={onClose} aria-label="Close briefing" data-testid="briefing-close"><X className="h-5 w-5" /></button>
      </div>

      <div className="h-1 bg-white/10">
        <div className="h-full bg-sky-400 transition-[width] duration-300" style={{ width: `${slides.length ? ((index + 1) / slides.length) * 100 : 0}%` }} />
      </div>
      {warning && <div className="bg-amber-100 px-3 py-1.5 text-xs text-amber-900" data-testid="briefing-warning">{warning}</div>}

      {overview ? (
        <div className="flex-1 overflow-auto p-3" data-testid="briefing-overview">
          <div className="grid gap-3" style={{ gridTemplateColumns: `repeat(auto-fill, ${THUMB_W}px)`, justifyContent: 'center' }}>
            {slides.map((s, i) => (
              <button key={s.id} type="button" onClick={() => go(i)} data-testid="overview-slide" aria-label={`Slide ${i + 1}: ${s.title}`}
                className={`overflow-hidden rounded-lg text-left ring-2 ${i === index ? 'ring-sky-400' : 'ring-transparent hover:ring-white/40'}`}>
                <div style={{ width: THUMB_W, height: (THUMB_W * STAGE_H) / STAGE_W, overflow: 'hidden' }} aria-hidden="true">
                  <div style={{ transform: `scale(${THUMB_W / STAGE_W})`, transformOrigin: 'top left' }}>
                    <SlideView slide={s} index={i} total={slides.length} briefing={briefing} />
                  </div>
                </div>
                <div className="truncate bg-slate-800 px-2 py-1 text-xs">{i + 1}. {s.title}</div>
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="flex min-h-0 flex-1">
          <div ref={viewRef} className={`relative min-w-0 flex-1 ${zoom > 1 ? 'overflow-auto' : 'overflow-hidden'}`} data-testid="briefing-stage"
            onTouchStart={(e) => {
              if (e.touches.length === 2) { pinch.current = { d: dist(e.touches), z: zoomAt }; touch.current = null; return; }
              touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
            }}
            onTouchMove={(e) => {
              const p = pinch.current;
              if (!p || e.touches.length !== 2) return;
              const ratio = dist(e.touches) / p.d;
              const target = ZOOM_STEPS[p.z] * ratio;
              let best = 0;
              ZOOM_STEPS.forEach((z, i) => { if (Math.abs(z - target) < Math.abs(ZOOM_STEPS[best] - target)) best = i; });
              setZoomAt(best);
            }}
            onTouchEnd={(e) => {
              if (pinch.current) { if (e.touches.length < 2) pinch.current = null; return; }
              const t = touch.current; touch.current = null;
              if (!t || zoom > 1) return;
              const dx = e.changedTouches[0].clientX - t.x; const dy = e.changedTouches[0].clientY - t.y;
              if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) go(index + (dx < 0 ? 1 : -1));
            }}>
            {slide ? (
              <div style={{ width: Math.max(STAGE_W * scale, box.w), height: Math.max(STAGE_H * scale, box.h), display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <div style={{ width: STAGE_W * scale, height: STAGE_H * scale, flex: '0 0 auto', boxShadow: '0 10px 40px rgba(0,0,0,0.45)' }}>
                  <div key={slide.id} className="briefing-slide-enter" style={{ transform: `scale(${scale})`, transformOrigin: 'top left', width: STAGE_W, height: STAGE_H }}>
                    <SlideView slide={slide} index={index} total={slides.length} briefing={briefing} />
                  </div>
                </div>
              </div>
            ) : (
              <div className="p-6 text-center text-white/70">This record has nothing to show yet.</div>
            )}
          </div>
          {notes && !hideNotes && (
            <aside className="w-80 max-w-[45%] shrink-0 overflow-auto bg-slate-800 p-3 text-sm" data-testid="briefing-notes">
              <div className="mb-2 font-semibold">Presenter notes</div>
              {slide?.notes.length
                ? <ul className="list-disc space-y-1.5 pl-5">{slide.notes.map((n, i) => <li key={i}>{n}</li>)}</ul>
                : <p className="text-white/60">No notes for this slide.</p>}
              {slides[index + 1] && <div className="mt-4 text-xs text-white/60">Next: {slides[index + 1].title}</div>}
            </aside>
          )}
        </div>
      )}

      <div className="flex items-center justify-center gap-3 bg-slate-950/80 px-2 py-1">
        <button type="button" className={btn} onClick={() => go(index - 1)} disabled={index === 0} aria-label="Previous slide" data-testid="slide-prev">
          <ChevronLeft className="h-6 w-6" /><span className="hidden sm:inline">Back</span>
        </button>
        <span className="text-sm tabular-nums" data-testid="slide-counter">{slides.length ? index + 1 : 0} / {slides.length}</span>
        <button type="button" className={btn} onClick={() => go(index + 1)} disabled={index >= slides.length - 1} aria-label="Next slide" data-testid="slide-next">
          <span className="hidden sm:inline">Next</span><ChevronRight className="h-6 w-6" />
        </button>
      </div>
      <style>{`
        .briefing-slide-enter { animation: briefing-in 220ms ease-out; }
        @keyframes briefing-in { from { opacity: 0; } to { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .briefing-slide-enter { animation: none; } }
      `}</style>
    </div>
  );
}
