/**
 * Trace the margin — calibrate, trace the wound, trace tissue patches in any
 * order and label them, assign the untraced remainder, review.
 *
 * All geometry is held in IMAGE PIXELS of the photograph; the screen is only a
 * view onto it (zoom/pan), so a measurement never depends on window size. The
 * maths lives in services/woundPatchTrace.ts and is unit-tested.
 */
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Check, ChevronLeft, Hand, MousePointer2, Pencil, Redo2, RotateCcw, Ruler, Trash2, Undo2, X, ZoomIn, ZoomOut, Spline, Maximize } from 'lucide-react';
import {
  PATCH_STYLE, PATCH_TISSUES, REMAINDER_TISSUES, SCALE_QUICK_PICKS, closesShape, computePatchTrace, distancePx, parseCm,
  scaleFromLine, shortLineWarning, type PatchTissue, type PatchTraceResult, type Point, type RemainderChoice,
  type SavedTrace, type TracedPatch,
} from '../../services/woundPatchTrace';
import { pointInPolygon, simplify } from '../../services/tracedRegions';

export interface MarginTraceOutput {
  trace: SavedTrace;
  result: PatchTraceResult;
  /** Downscaled photograph with the scale line, margin and patches drawn on it. */
  overlay: Blob | null;
  overlayWidth: number;
  overlayHeight: number;
  /** px/cm of the overlay image (the stored photograph). */
  overlayPixelsPerCm: number;
}

type Step = 'scale' | 'wound' | 'patches' | 'remainder' | 'review';
type Tool = 'draw' | 'move' | 'select';
type DrawMethod = 'freehand' | 'points';

const STEPS: { key: Step; label: string }[] = [
  { key: 'scale', label: 'Scale' }, { key: 'wound', label: 'Wound' }, { key: 'patches', label: 'Patches' },
  { key: 'remainder', label: 'Remainder' }, { key: 'review', label: 'Review' },
];
const METHOD_KEY = 'woundTracer.drawMethod';
const OVERLAY_MAX = 1600;
let patchSeq = 0;
const newId = () => `p${Date.now().toString(36)}${(patchSeq++).toString(36)}`;

function readMethod(): DrawMethod {
  try { return localStorage.getItem(METHOD_KEY) === 'points' ? 'points' : 'freehand'; } catch { return 'freehand'; }
}

const tissueLabel = (t: PatchTissue) => PATCH_STYLE[t].label;
const fmt = (n: number, d = 2) => (Number.isFinite(n) ? n.toFixed(d) : '—');

function pathOf(ctx: CanvasRenderingContext2D, pts: Point[], close = true) {
  ctx.beginPath();
  pts.forEach((p, i) => (i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)));
  if (close) ctx.closePath();
}

/** Draw the finished annotation (no drawing aids) in image coordinates scaled by k. */
export function drawAnnotation(ctx: CanvasRenderingContext2D, k: number, trace: { cal: { a?: Point; b?: Point; cm?: number }; woundPx: Point[] | null; patches: TracedPatch[] }, lineW: number) {
  const s = (p: Point) => ({ x: p.x * k, y: p.y * k });
  const wound = trace.woundPx?.map(s) || null;
  // Patches, clipped to the wound, earliest on top (the earliest owns an overlap).
  if (wound) {
    ctx.save();
    pathOf(ctx, wound); ctx.clip();
    for (const p of [...trace.patches].reverse()) {
      const st = PATCH_STYLE[p.tissue];
      pathOf(ctx, p.points.map(s));
      ctx.fillStyle = st.fill; ctx.fill();
      ctx.strokeStyle = st.stroke; ctx.lineWidth = lineW; ctx.stroke();
    }
    ctx.restore();
    pathOf(ctx, wound);
    ctx.strokeStyle = '#ffffff'; ctx.lineWidth = lineW * 2.2; ctx.stroke();
    ctx.strokeStyle = PATCH_STYLE.wound.stroke; ctx.lineWidth = lineW; ctx.stroke();
  }
  const { a, b, cm } = trace.cal;
  if (a && b) {
    const A = s(a), B = s(b);
    ctx.strokeStyle = '#ffffff'; ctx.lineWidth = lineW * 2.4;
    ctx.beginPath(); ctx.moveTo(A.x, A.y); ctx.lineTo(B.x, B.y); ctx.stroke();
    ctx.strokeStyle = PATCH_STYLE.scale.stroke; ctx.lineWidth = lineW;
    ctx.beginPath(); ctx.moveTo(A.x, A.y); ctx.lineTo(B.x, B.y); ctx.stroke();
    for (const P of [A, B]) { ctx.beginPath(); ctx.arc(P.x, P.y, lineW * 2.5, 0, Math.PI * 2); ctx.fillStyle = PATCH_STYLE.scale.stroke; ctx.fill(); }
    if (cm) {
      const label = `${cm} cm`;
      ctx.font = `bold ${Math.round(lineW * 9)}px Helvetica, Arial, sans-serif`;
      const mx = (A.x + B.x) / 2, my = (A.y + B.y) / 2 - lineW * 5;
      const w = ctx.measureText(label).width;
      ctx.fillStyle = 'rgba(255,255,255,0.9)'; ctx.fillRect(mx - w / 2 - lineW * 2, my - lineW * 9, w + lineW * 4, lineW * 11);
      ctx.fillStyle = PATCH_STYLE.scale.stroke; ctx.textAlign = 'center'; ctx.fillText(label, mx, my);
    }
  }
}

export const MarginTracer: React.FC<{
  source: ImageBitmap | HTMLCanvasElement | HTMLImageElement;
  width: number;
  height: number;
  initial?: SavedTrace | null;
  /** A marker found automatically, offered as a button — never applied silently. */
  detectedPixelsPerCm?: number | null;
  onCancel: () => void;
  onDone: (out: MarginTraceOutput) => void;
}> = ({ source, width, height, initial, detectedPixelsPerCm, onCancel, onDone }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);

  // ── Trace state (image pixels) ───────────────────────────────────────────
  const [cal, setCal] = useState<{ a?: Point; b?: Point; cm?: number; method: 'two_point' | 'detected_marker' }>(
    initial?.calibration ? { ...initial.calibration } : { method: 'two_point' });
  const [pxPerCm, setPxPerCm] = useState<number>(initial?.pixelsPerCm || 0);
  const [woundPx, setWoundPx] = useState<Point[] | null>(initial?.woundPx?.length ? initial.woundPx : null);
  const [patches, setPatches] = useState<TracedPatch[]>(initial?.patches || []);
  const [remainder, setRemainder] = useState<RemainderChoice | null>(initial?.remainder ?? null);
  const [step, setStep] = useState<Step>(initial ? 'review' : 'scale');
  const [history, setHistory] = useState<{ undo: TracedPatch[][]; redo: TracedPatch[][] }>({ undo: [], redo: [] });

  // ── Interaction state ────────────────────────────────────────────────────
  const [tool, setTool] = useState<Tool>('draw');
  const [method, setMethodState] = useState<DrawMethod>(readMethod);
  const setMethod = (m: DrawMethod) => { setMethodState(m); setDraft([]); try { localStorage.setItem(METHOD_KEY, m); } catch { /* storage unavailable */ } };
  const [draft, setDraft] = useState<Point[]>([]);
  const [pendingPatch, setPendingPatch] = useState<Point[] | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [cmPopup, setCmPopup] = useState(false);
  const [cmInput, setCmInput] = useState(initial?.calibration?.cm ? String(initial.calibration.cm) : '');
  const [notice, setNotice] = useState<string | null>(null);
  const [view, setView] = useState({ zoom: 1, ox: 0, oy: 0, fit: 1, cw: 0, ch: 0 });
  const viewRef = useRef(view); viewRef.current = view;

  // ── Layout: fit the photo into the canvas ───────────────────────────────
  const fitView = useCallback(() => {
    const wrap = wrapRef.current, cv = canvasRef.current;
    if (!wrap || !cv) return;
    const cw = wrap.clientWidth, ch = wrap.clientHeight;
    const dpr = window.devicePixelRatio || 1;
    cv.width = Math.round(cw * dpr); cv.height = Math.round(ch * dpr);
    cv.style.width = `${cw}px`; cv.style.height = `${ch}px`;
    const fit = Math.min(cw / width, ch / height);
    setView({ zoom: 1, fit, cw, ch, ox: (cw - width * fit) / 2, oy: (ch - height * fit) / 2 });
  }, [width, height]);
  useEffect(() => { fitView(); window.addEventListener('resize', fitView); return () => window.removeEventListener('resize', fitView); }, [fitView]);

  const scale = view.fit * view.zoom;
  const toImage = useCallback((clientX: number, clientY: number): Point => {
    const r = canvasRef.current!.getBoundingClientRect();
    const v = viewRef.current, sc = v.fit * v.zoom;
    return { x: (clientX - r.left - v.ox) / sc, y: (clientY - r.top - v.oy) / sc };
  }, []);

  const zoomAt = (factor: number, sx?: number, sy?: number) => {
    setView(v => {
      const zoom = Math.min(20, Math.max(1, v.zoom * factor));
      const cx = sx ?? v.cw / 2, cy = sy ?? v.ch / 2;
      const old = v.fit * v.zoom, nw = v.fit * zoom;
      return { ...v, zoom, ox: cx - ((cx - v.ox) / old) * nw, oy: cy - ((cy - v.oy) / old) * nw };
    });
  };

  // ── Derived measurement ─────────────────────────────────────────────────
  const result = useMemo(() => (woundPx && pxPerCm > 0
    ? computePatchTrace({ woundPx, patches, pixelsPerCm: pxPerCm, remainder: step === 'remainder' || step === 'review' ? remainder : null })
    : null), [woundPx, patches, pxPerCm, remainder, step]);

  // ── Draw ─────────────────────────────────────────────────────────────────
  useEffect(() => {
    const cv = canvasRef.current; if (!cv) return;
    const ctx = cv.getContext('2d')!;
    const dpr = window.devicePixelRatio || 1;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.fillStyle = '#111827'; ctx.fillRect(0, 0, cv.width, cv.height);
    ctx.setTransform(dpr * scale, 0, 0, dpr * scale, dpr * view.ox, dpr * view.oy);
    ctx.drawImage(source as CanvasImageSource, 0, 0, width, height);
    const lw = 2 / scale;
    drawAnnotation(ctx, 1, { cal: cal.method === 'two_point' ? cal : {}, woundPx, patches }, lw);
    // Drawing aids: the selected patch, the patch awaiting a label, the draft.
    const sel = patches.find(p => p.id === selectedId);
    if (sel) { pathOf(ctx, sel.points); ctx.setLineDash([6 / scale, 4 / scale]); ctx.strokeStyle = '#2563eb'; ctx.lineWidth = lw * 1.5; ctx.stroke(); ctx.setLineDash([]); }
    if (pendingPatch) { pathOf(ctx, pendingPatch); ctx.fillStyle = 'rgba(37,99,235,0.25)'; ctx.fill(); ctx.strokeStyle = '#2563eb'; ctx.lineWidth = lw; ctx.stroke(); }
    if (cal.a && !cal.b) { ctx.beginPath(); ctx.arc(cal.a.x, cal.a.y, 5 / scale, 0, Math.PI * 2); ctx.fillStyle = PATCH_STYLE.scale.stroke; ctx.fill(); }
    if (draft.length) {
      pathOf(ctx, draft, false);
      ctx.strokeStyle = step === 'wound' ? '#f59e0b' : '#2563eb'; ctx.lineWidth = lw * 1.2; ctx.stroke();
      if (method === 'points') {
        for (const p of draft) { ctx.beginPath(); ctx.arc(p.x, p.y, 3.5 / scale, 0, Math.PI * 2); ctx.fillStyle = '#fff'; ctx.fill(); ctx.stroke(); }
        if (draft.length >= 3) { ctx.beginPath(); ctx.arc(draft[0].x, draft[0].y, 12 / scale, 0, Math.PI * 2); ctx.strokeStyle = '#16a34a'; ctx.lineWidth = lw; ctx.stroke(); }
      }
    }
  }, [source, width, height, view, scale, cal, woundPx, patches, draft, pendingPatch, selectedId, step, method]);

  // ── Shape completion ────────────────────────────────────────────────────
  const commitPatches = (next: TracedPatch[]) => {
    setHistory(h => ({ undo: [...h.undo, patches], redo: [] }));
    setPatches(next);
  };

  const finishShape = (pts: Point[]) => {
    const shape = method === 'freehand' ? simplify(pts, 1.5 / scale) : pts;
    setDraft([]);
    if (shape.length < 3) { setNotice('That shape was too small — trace again.'); return; }
    if (step === 'wound') {
      setWoundPx(shape);
      setNotice(null);
      setStep('patches');
    } else if (step === 'patches') {
      setPendingPatch(shape);
    }
  };

  const labelPending = (t: PatchTissue | 'discard') => {
    if (!pendingPatch) return;
    if (t !== 'discard') {
      const patch = { id: newId(), tissue: t, points: pendingPatch };
      const next = [...patches, patch];
      commitPatches(next);
      const r = woundPx ? computePatchTrace({ woundPx, patches: next, pixelsPerCm: pxPerCm, remainder: null }) : null;
      const msgs: string[] = [];
      if (r?.outsideIds.includes(patch.id)) msgs.push('Part of this patch was outside the wound margin and was not counted.');
      if (r?.overlapIds.includes(patch.id)) msgs.push('This patch overlaps an earlier one; the overlap is counted once, for the earlier patch.');
      setNotice(msgs.join(' ') || null);
    }
    setPendingPatch(null);
  };

  // ── Pointer handling ────────────────────────────────────────────────────
  const pointers = useRef(new Map<number, { x: number; y: number }>());
  const gesture = useRef<{ kind: 'none' | 'pan' | 'draw' | 'drag-a' | 'drag-b' | 'pinch'; sx: number; sy: number; ox: number; oy: number; dist?: number; moved: boolean }>({ kind: 'none', sx: 0, sy: 0, ox: 0, oy: 0, moved: false });

  const onPointerDown = (e: React.PointerEvent) => {
    (e.target as Element).setPointerCapture?.(e.pointerId);
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pointers.current.size === 2) {
      const [p, q] = [...pointers.current.values()];
      gesture.current = { kind: 'pinch', sx: (p.x + q.x) / 2, sy: (p.y + q.y) / 2, ox: 0, oy: 0, dist: Math.hypot(p.x - q.x, p.y - q.y), moved: true };
      if (method === 'freehand') setDraft([]);
      return;
    }
    const pt = toImage(e.clientX, e.clientY);
    const g = { sx: e.clientX, sy: e.clientY, ox: view.ox, oy: view.oy, moved: false };
    if (tool === 'move' || e.button === 1) { gesture.current = { kind: 'pan', ...g }; return; }
    if (step === 'scale' && cal.a && cal.b && cal.method === 'two_point') {
      const near = 14 / scale;
      if (distancePx(pt, cal.a) < near) { gesture.current = { kind: 'drag-a', ...g }; return; }
      if (distancePx(pt, cal.b) < near) { gesture.current = { kind: 'drag-b', ...g }; return; }
    }
    if (tool === 'draw' && method === 'freehand' && (step === 'wound' || (step === 'patches' && !pendingPatch))) {
      gesture.current = { kind: 'draw', ...g };
      setDraft([pt]);
      return;
    }
    gesture.current = { kind: 'none', ...g };
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (!pointers.current.has(e.pointerId)) return;
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    const g = gesture.current;
    if (g.kind === 'pinch' && pointers.current.size === 2) {
      const [p, q] = [...pointers.current.values()];
      const dist = Math.hypot(p.x - q.x, p.y - q.y), mx = (p.x + q.x) / 2, my = (p.y + q.y) / 2;
      const r = canvasRef.current!.getBoundingClientRect();
      if (g.dist) zoomAt(dist / g.dist, mx - r.left, my - r.top);
      setView(v => ({ ...v, ox: v.ox + (mx - g.sx), oy: v.oy + (my - g.sy) }));
      gesture.current = { ...g, dist, sx: mx, sy: my };
      return;
    }
    if (Math.hypot(e.clientX - g.sx, e.clientY - g.sy) > 4) g.moved = true;
    if (g.kind === 'pan') { setView(v => ({ ...v, ox: g.ox + (e.clientX - g.sx), oy: g.oy + (e.clientY - g.sy) })); return; }
    const pt = toImage(e.clientX, e.clientY);
    if (g.kind === 'drag-a' || g.kind === 'drag-b') {
      setCal(c => {
        const next = { ...c, [g.kind === 'drag-a' ? 'a' : 'b']: pt };
        if (next.a && next.b && next.cm) setPxPerCm(scaleFromLine(next.a, next.b, next.cm) || 0);
        return next;
      });
      return;
    }
    if (g.kind === 'draw') {
      setDraft(d => (d.length && distancePx(d[d.length - 1], pt) * scale < 2 ? d : [...d, pt]));
    }
  };

  const onPointerUp = (e: React.PointerEvent) => {
    pointers.current.delete(e.pointerId);
    const g = gesture.current;
    if (g.kind === 'pinch') { if (pointers.current.size === 0) gesture.current = { ...g, kind: 'none' }; return; }
    gesture.current = { ...g, kind: 'none' };
    if (g.kind === 'draw') { finishShape(draftRef.current); return; }
    if (g.kind !== 'none' || g.moved) return;
    // A tap.
    const pt = toImage(e.clientX, e.clientY);
    if (pt.x < 0 || pt.y < 0 || pt.x > width || pt.y > height) return;
    if (step === 'scale' && cal.method === 'two_point') {
      if (!cal.a || (cal.a && cal.b)) { setCal({ a: pt, method: 'two_point' }); setPxPerCm(0); }
      else { setCal(c => ({ ...c, b: pt })); setCmPopup(true); }
      return;
    }
    if (tool === 'select' && step === 'patches') {
      const hit = patches.find(p => pointInPolygon(pt, p.points));
      setSelectedId(hit ? hit.id : null);
      return;
    }
    if (tool === 'draw' && method === 'points' && (step === 'wound' || (step === 'patches' && !pendingPatch))) {
      if (closesShape(draftRef.current, pt, 12 / scale)) finishShape(draftRef.current);
      else setDraft(d => [...d, pt]);
    }
  };
  const draftRef = useRef(draft); draftRef.current = draft;

  const onWheel = (e: React.WheelEvent) => {
    const r = canvasRef.current!.getBoundingClientRect();
    zoomAt(e.deltaY < 0 ? 1.15 : 1 / 1.15, e.clientX - r.left, e.clientY - r.top);
  };

  // ── Scale actions ───────────────────────────────────────────────────────
  const lineCm = parseCm(cmInput);
  const livePx = cal.a && cal.b && lineCm ? scaleFromLine(cal.a, cal.b, lineCm) : null;
  const shortWarn = cal.a && cal.b ? shortLineWarning(cal.a, cal.b, width, height) : null;
  const confirmCm = () => {
    if (!cal.a || !cal.b || !lineCm) return;
    setCal(c => ({ ...c, cm: lineCm, method: 'two_point' }));
    setPxPerCm(scaleFromLine(cal.a, cal.b, lineCm) || 0);
    setCmPopup(false);
  };
  const recalibrate = () => { setCal({ method: 'two_point' }); setPxPerCm(0); setCmInput(''); setStep('scale'); };
  const useDetected = () => {
    if (!detectedPixelsPerCm) return;
    setCal({ method: 'detected_marker' }); setPxPerCm(detectedPixelsPerCm); setCmPopup(false);
  };

  // ── Undo / redo (patches) ───────────────────────────────────────────────
  const undo = () => {
    if (!history.undo.length) return;
    const prev = history.undo[history.undo.length - 1];
    setHistory({ undo: history.undo.slice(0, -1), redo: [...history.redo, patches] });
    setPatches(prev); setSelectedId(null);
  };
  const redo = () => {
    if (!history.redo.length) return;
    const next = history.redo[history.redo.length - 1];
    setHistory({ undo: [...history.undo, patches], redo: history.redo.slice(0, -1) });
    setPatches(next);
  };
  const relabel = (id: string, t: PatchTissue) => commitPatches(patches.map(p => (p.id === id ? { ...p, tissue: t } : p)));
  const removePatch = (id: string) => { commitPatches(patches.filter(p => p.id !== id)); setSelectedId(null); };

  // ── Finish ──────────────────────────────────────────────────────────────
  const savedTrace = (): SavedTrace => ({
    version: 1, imageWidth: width, imageHeight: height, pixelsPerCm: pxPerCm,
    calibration: cal.method === 'two_point' ? { a: cal.a, b: cal.b, cm: cal.cm, method: 'two_point' } : { method: 'detected_marker' },
    woundPx: woundPx || [], patches, remainder,
  });

  const done = async () => {
    if (!woundPx || !result) return;
    const k = Math.min(1, OVERLAY_MAX / Math.max(width, height));
    const ow = Math.round(width * k), oh = Math.round(height * k);
    let overlay: Blob | null = null;
    try {
      const c = document.createElement('canvas'); c.width = ow; c.height = oh;
      const ctx = c.getContext('2d')!;
      ctx.drawImage(source as CanvasImageSource, 0, 0, ow, oh);
      drawAnnotation(ctx, k, { cal: cal.method === 'two_point' ? cal : {}, woundPx, patches }, Math.max(2, ow / 500));
      overlay = await new Promise<Blob | null>(res => c.toBlob(b => res(b), 'image/jpeg', 0.85));
    } catch { overlay = null; }
    onDone({ trace: savedTrace(), result, overlay, overlayWidth: ow, overlayHeight: oh, overlayPixelsPerCm: pxPerCm * k });
  };

  // ── Step gating ─────────────────────────────────────────────────────────
  const canGo = (s: Step) => {
    if (s === 'scale') return true;
    if (s === 'wound') return pxPerCm > 0;
    if (s === 'patches' || s === 'remainder') return pxPerCm > 0 && !!woundPx;
    return pxPerCm > 0 && !!woundPx && remainder !== null;
  };
  const chipText = (s: Step) => {
    if (s === 'scale') return pxPerCm > 0 ? `${fmt(pxPerCm, 1)} px/cm` : '';
    if (s === 'wound') return result ? `${fmt(result.margin.areaCm2)} cm²` : '';
    if (s === 'patches') return patches.length ? `${patches.length}` : '';
    if (s === 'remainder') return remainder ? (remainder === 'unassigned' ? 'unassigned' : `mostly ${tissueLabel(remainder).toLowerCase()}`) : '';
    return '';
  };
  const instruction = (() => {
    if (step === 'scale') {
      if (cal.method === 'detected_marker' && pxPerCm > 0) return 'Scale taken from the detected marker.';
      if (!cal.a) return 'Tap one end of the reference marker.';
      if (!cal.b) return 'Now tap the other end.';
      return pxPerCm > 0 ? 'Drag either end to adjust, or continue to the wound.' : 'Enter the length of the line.';
    }
    if (step === 'wound') return method === 'freehand' ? 'Trace the whole wound margin: drag along the edge and lift to close.' : 'Tap points along the wound margin; tap the first point (ringed) or press Close shape to finish.';
    if (step === 'patches') return tool === 'select' ? 'Tap a patch to change its label or delete it.' : 'Trace any patch of tissue, in any order. You will be asked what it is when it closes.';
    if (step === 'remainder') return 'Choose what the untraced area mostly is, or leave it unassigned.';
    return 'Check the result, then press Done.';
  })();
  const drawing = step === 'wound' || step === 'patches';

  return (
    <div className="fixed inset-0 z-[70] bg-gray-900 flex flex-col" role="dialog" aria-modal="true" aria-label="Trace the margin">
      {/* Steps */}
      <div className="flex items-center gap-1 px-2 py-2 bg-white border-b overflow-x-auto">
        <button onClick={onCancel} className="p-1.5 rounded hover:bg-gray-100 shrink-0" aria-label="Cancel tracing"><X className="w-5 h-5" /></button>
        {STEPS.map((s, i) => {
          const active = s.key === step, ok = canGo(s.key);
          return (
            <React.Fragment key={s.key}>
              {i > 0 && <span className="text-gray-300 text-xs">→</span>}
              <button disabled={!ok} onClick={() => { setDraft([]); setPendingPatch(null); setSelectedId(null); setStep(s.key); }}
                className={`shrink-0 px-2.5 py-1 rounded-full text-xs font-medium border ${active ? 'bg-teal-600 text-white border-teal-600' : ok ? 'bg-white text-gray-700 border-gray-300' : 'bg-gray-50 text-gray-300 border-gray-200'}`}>
                {s.label}{chipText(s.key) && <span className={active ? 'text-teal-100' : 'text-gray-500'}> · {chipText(s.key)}</span>}
              </button>
            </React.Fragment>
          );
        })}
      </div>

      {/* Toolbar */}
      <div className="flex flex-wrap items-center gap-1 px-2 py-1.5 bg-gray-50 border-b text-xs">
        <ToolBtn active={tool === 'draw'} onClick={() => setTool('draw')} icon={<Pencil className="w-3.5 h-3.5" />} label={step === 'scale' ? 'Tap' : 'Draw'} />
        <ToolBtn active={tool === 'move'} onClick={() => setTool('move')} icon={<Hand className="w-3.5 h-3.5" />} label="Move" />
        {step === 'patches' && <ToolBtn active={tool === 'select'} onClick={() => setTool('select')} icon={<MousePointer2 className="w-3.5 h-3.5" />} label="Select" />}
        <span className="w-px h-5 bg-gray-300 mx-1" />
        <button onClick={() => zoomAt(1.4)} className="p-1.5 rounded hover:bg-gray-200" aria-label="Zoom in"><ZoomIn className="w-4 h-4" /></button>
        <button onClick={() => zoomAt(1 / 1.4)} className="p-1.5 rounded hover:bg-gray-200" aria-label="Zoom out"><ZoomOut className="w-4 h-4" /></button>
        <button onClick={fitView} className="p-1.5 rounded hover:bg-gray-200" aria-label="Fit photo"><Maximize className="w-4 h-4" /></button>
        {drawing && (<>
          <span className="w-px h-5 bg-gray-300 mx-1" />
          <ToolBtn active={method === 'freehand'} onClick={() => setMethod('freehand')} icon={<Spline className="w-3.5 h-3.5" />} label="Freehand" />
          <ToolBtn active={method === 'points'} onClick={() => setMethod('points')} icon={<MousePointer2 className="w-3.5 h-3.5" />} label="Click points" />
          {method === 'points' && draft.length > 0 && (<>
            <button onClick={() => draft.length >= 3 && finishShape(draft)} disabled={draft.length < 3} className="px-2 py-1 rounded bg-teal-600 text-white disabled:opacity-40">Close shape</button>
            <button onClick={() => setDraft(d => d.slice(0, -1))} className="px-2 py-1 rounded border bg-white">Undo last point</button>
            <button onClick={() => setDraft([])} className="px-2 py-1 rounded border bg-white">Discard</button>
          </>)}
        </>)}
        {step === 'patches' && (<>
          <span className="w-px h-5 bg-gray-300 mx-1" />
          <button onClick={undo} disabled={!history.undo.length} className="p-1.5 rounded hover:bg-gray-200 disabled:opacity-30" aria-label="Undo"><Undo2 className="w-4 h-4" /></button>
          <button onClick={redo} disabled={!history.redo.length} className="p-1.5 rounded hover:bg-gray-200 disabled:opacity-30" aria-label="Redo"><Redo2 className="w-4 h-4" /></button>
        </>)}
        <span className="ml-auto text-gray-500 tabular-nums">{Math.round(view.zoom * 100)}%</span>
      </div>

      <div className="px-3 py-1.5 bg-teal-50 text-teal-900 text-sm border-b">{instruction}</div>
      {notice && <div className="px-3 py-1.5 bg-amber-50 text-amber-900 text-xs border-b flex items-start gap-2"><span className="flex-1">{notice}</span><button onClick={() => setNotice(null)} aria-label="Dismiss"><X className="w-3.5 h-3.5" /></button></div>}

      <div className="flex-1 min-h-0 flex flex-col lg:flex-row">
        <div ref={wrapRef} className="relative flex-1 min-h-[45vh] touch-none select-none">
          <canvas ref={canvasRef} className={`absolute inset-0 ${tool === 'move' ? 'cursor-grab' : 'cursor-crosshair'}`}
            onPointerDown={onPointerDown} onPointerMove={onPointerMove} onPointerUp={onPointerUp} onPointerCancel={onPointerUp}
            onWheel={onWheel} data-testid="margin-tracer-canvas" />
        </div>

        {/* Side panel */}
        <div className="lg:w-80 bg-white border-t lg:border-t-0 lg:border-l p-3 overflow-y-auto max-h-[40vh] lg:max-h-none text-sm space-y-3">
          {step === 'scale' && (
            <div className="space-y-2">
              {pxPerCm > 0 && (
                <div className="rounded bg-green-50 border border-green-200 p-2 text-green-900">
                  Scale {fmt(pxPerCm, 1)} px/cm ({cal.method === 'two_point' ? `two-point line, ${cal.cm} cm` : 'detected marker'})
                </div>
              )}
              <div className="flex flex-wrap gap-2">
                <button onClick={recalibrate} className="px-2.5 py-1.5 rounded border text-xs inline-flex items-center gap-1"><RotateCcw className="w-3.5 h-3.5" /> Recalibrate</button>
                {detectedPixelsPerCm ? <button onClick={useDetected} className="px-2.5 py-1.5 rounded border text-xs inline-flex items-center gap-1"><Ruler className="w-3.5 h-3.5" /> Use detected marker</button> : null}
                {cal.a && cal.b && cal.method === 'two_point' && <button onClick={() => setCmPopup(true)} className="px-2.5 py-1.5 rounded border text-xs">Change length</button>}
              </div>
              <p className="text-xs text-gray-500">The marker must lie flat in the same plane as the wound, and the photo must be taken square to it.</p>
              <button disabled={!(pxPerCm > 0)} onClick={() => setStep('wound')} className="w-full py-2 rounded bg-teal-600 text-white disabled:opacity-40">Continue to the wound</button>
            </div>
          )}

          {(step === 'wound' || step === 'patches' || step === 'remainder') && result && (
            <Totals result={result} showFinal={step === 'remainder'} />
          )}
          {step === 'wound' && woundPx && <button onClick={() => setStep('patches')} className="w-full py-2 rounded bg-teal-600 text-white">Continue to patches</button>}
          {step === 'wound' && woundPx && <button onClick={() => { setWoundPx(null); setDraft([]); }} className="w-full py-1.5 rounded border text-xs">Redraw the wound margin</button>}

          {step === 'patches' && (
            <>
              {selectedId && (() => {
                const p = patches.find(x => x.id === selectedId); if (!p) return null;
                return (
                  <div className="rounded border border-blue-200 bg-blue-50 p-2 space-y-1.5">
                    <div className="text-xs font-medium">Selected patch — {tissueLabel(p.tissue)}</div>
                    <div className="flex flex-wrap gap-1">
                      {PATCH_TISSUES.map(t => <TissueBtn key={t} t={t} active={p.tissue === t} onClick={() => relabel(p.id, t)} />)}
                    </div>
                    <button onClick={() => removePatch(p.id)} className="text-xs text-red-700 inline-flex items-center gap-1"><Trash2 className="w-3.5 h-3.5" /> Delete patch</button>
                  </div>
                );
              })()}
              <button onClick={() => { setTool('draw'); setStep('remainder'); }} className="w-full py-2 rounded bg-teal-600 text-white">Continue to the remainder</button>
            </>
          )}

          {step === 'remainder' && result && (
            <div className="space-y-2">
              <div className="text-sm">Untraced: <b>{fmt(result.untracedCm2)} cm²</b> ({result.untracedPct}%)</div>
              <div className="grid grid-cols-1 gap-1">
                {REMAINDER_TISSUES.map(t => (
                  <button key={t} onClick={() => setRemainder(t)} className={`text-left px-2.5 py-1.5 rounded border text-xs ${remainder === t ? 'bg-teal-600 text-white border-teal-600' : 'bg-white'}`}>
                    Mostly {tissueLabel(t).toLowerCase()}
                  </button>
                ))}
                <button onClick={() => setRemainder('unassigned')} className={`text-left px-2.5 py-1.5 rounded border text-xs ${remainder === 'unassigned' ? 'bg-teal-600 text-white border-teal-600' : 'bg-white'}`}>Leave unassigned</button>
              </div>
              <button disabled={remainder === null} onClick={() => setStep('review')} className="w-full py-2 rounded bg-teal-600 text-white disabled:opacity-40">Review the result</button>
            </div>
          )}

          {step === 'review' && result && (
            <div className="space-y-2">
              <div className="grid grid-cols-2 gap-1 text-xs">
                <div>Area <b>{fmt(result.margin.areaCm2)} cm²</b></div>
                <div>Perimeter <b>{fmt(result.margin.perimeterCm)} cm</b></div>
                <div>Length <b>{fmt(result.margin.lengthCm)} cm</b></div>
                <div>Width <b>{fmt(result.margin.widthCm)} cm</b></div>
              </div>
              <table className="w-full text-xs" data-testid="trace-review-table">
                <thead><tr className="text-gray-500 text-left"><th>Tissue</th><th className="text-right">Traced cm²</th><th className="text-right">Remainder</th><th className="text-right">Final %</th></tr></thead>
                <tbody>
                  {PATCH_TISSUES.map(t => (
                    <tr key={t} className="border-t">
                      <td><span className="inline-block w-2.5 h-2.5 rounded-sm mr-1 align-middle" style={{ background: PATCH_STYLE[t].stroke }} />{tissueLabel(t)}</td>
                      <td className="text-right tabular-nums">{fmt(result.tissues[t].tracedCm2)}</td>
                      <td className="text-right tabular-nums">{result.tissues[t].remainderCm2 ? fmt(result.tissues[t].remainderCm2) : '—'}</td>
                      <td className="text-right tabular-nums font-medium">{result.tissues[t].finalPct}</td>
                    </tr>
                  ))}
                  {result.unassignedPct > 0 && <tr className="border-t text-gray-500"><td>Unassigned</td><td /><td /><td className="text-right">{result.unassignedPct}</td></tr>}
                </tbody>
              </table>
              <div className="flex gap-2">
                <button onClick={() => setStep('patches')} className="flex-1 py-2 rounded border inline-flex items-center justify-center gap-1"><ChevronLeft className="w-4 h-4" /> Back</button>
                <button onClick={done} className="flex-1 py-2 rounded bg-teal-600 text-white inline-flex items-center justify-center gap-1"><Check className="w-4 h-4" /> Done</button>
              </div>
              <button onClick={onCancel} className="w-full py-1.5 text-xs text-gray-600">Cancel (keep the form as it was)</button>
            </div>
          )}
        </div>
      </div>

      {/* Length of the calibration line */}
      {cmPopup && (
        <div className="fixed inset-0 z-[80] bg-black/50 flex items-end sm:items-center justify-center p-3">
          <div className="bg-white rounded-xl w-full max-w-sm p-4 space-y-3">
            <div className="font-semibold">Length of this line in cm</div>
            <input autoFocus inputMode="decimal" value={cmInput} onChange={e => setCmInput(e.target.value)}
              onKeyDown={e => { if (e.key === 'Enter') confirmCm(); }}
              className="w-full border rounded-lg px-3 py-2 text-lg tabular-nums" placeholder="e.g. 5 or 2,5" aria-label="Length of this line in cm" />
            <div className="flex flex-wrap gap-1.5">
              {SCALE_QUICK_PICKS.map(q => (
                <button key={q.label} onClick={() => setCmInput(String(q.cm))} className="px-2 py-1 rounded-full border text-xs hover:bg-gray-50">{q.label}</button>
              ))}
            </div>
            <div className="text-xs text-gray-600">
              {livePx ? <>Scale <b>{fmt(livePx, 1)} px/cm</b></> : 'Enter a length to see the scale.'}
              {cal.a && cal.b && <> · line {Math.round(distancePx(cal.a, cal.b))} px</>}
            </div>
            {shortWarn && <div className="text-xs text-amber-800 bg-amber-50 rounded p-2">{shortWarn}</div>}
            <div className="flex gap-2">
              <button onClick={() => { setCmPopup(false); if (!cal.cm) { setCal({ method: 'two_point' }); } }} className="flex-1 py-2 rounded border">Cancel</button>
              <button onClick={confirmCm} disabled={!lineCm} className="flex-1 py-2 rounded bg-teal-600 text-white disabled:opacity-40">Set scale</button>
            </div>
          </div>
        </div>
      )}

      {/* What is this patch? */}
      {pendingPatch && (
        <div className="fixed inset-x-0 bottom-0 z-[80] p-3 sm:inset-0 sm:flex sm:items-center sm:justify-center sm:bg-black/30">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-sm p-4 space-y-2 mx-auto">
            <div className="font-semibold">What is this?</div>
            <div className="grid grid-cols-2 gap-2">
              {PATCH_TISSUES.map(t => <TissueBtn key={t} t={t} onClick={() => labelPending(t)} big />)}
            </div>
            <button onClick={() => labelPending('discard')} className="w-full py-2 rounded border text-sm text-gray-700">Discard</button>
          </div>
        </div>
      )}
    </div>
  );
};

const ToolBtn: React.FC<{ active: boolean; onClick: () => void; icon: React.ReactNode; label: string }> = ({ active, onClick, icon, label }) => (
  <button onClick={onClick} aria-pressed={active}
    className={`px-2 py-1 rounded inline-flex items-center gap-1 ${active ? 'bg-teal-600 text-white' : 'bg-white border text-gray-700'}`}>{icon}{label}</button>
);

const TissueBtn: React.FC<{ t: PatchTissue; onClick: () => void; active?: boolean; big?: boolean }> = ({ t, onClick, active, big }) => (
  <button onClick={onClick}
    className={`${big ? 'py-2.5 text-sm' : 'py-1 text-xs'} px-2 rounded border inline-flex items-center gap-1.5 ${active ? 'ring-2 ring-blue-500' : ''}`}
    style={{ borderColor: PATCH_STYLE[t].stroke }}>
    <span className="inline-block w-3 h-3 rounded-sm" style={{ background: PATCH_STYLE[t].stroke }} />{tissueLabel(t)}
  </button>
);

const Totals: React.FC<{ result: PatchTraceResult; showFinal: boolean }> = ({ result, showFinal }) => (
  <div className="space-y-1" data-testid="trace-totals">
    <div className="text-xs text-gray-500">Wound {fmt(result.margin.areaCm2)} cm² · perimeter {fmt(result.margin.perimeterCm)} cm · {fmt(result.margin.lengthCm)} × {fmt(result.margin.widthCm)} cm</div>
    {PATCH_TISSUES.map(t => (
      <div key={t} className="flex items-center justify-between text-xs">
        <span><span className="inline-block w-2.5 h-2.5 rounded-sm mr-1.5 align-middle" style={{ background: PATCH_STYLE[t].stroke }} />{tissueLabel(t)}</span>
        <span className="tabular-nums">{fmt(result.tissues[t].tracedCm2)} cm² · {showFinal ? result.tissues[t].finalPct : result.tissues[t].tracedPct}%</span>
      </div>
    ))}
    <div className="flex items-center justify-between text-xs font-medium border-t pt-1">
      <span>Untraced</span><span className="tabular-nums">{fmt(result.untracedCm2)} cm² ({result.untracedPct}%)</span>
    </div>
  </div>
);

export default MarginTracer;
