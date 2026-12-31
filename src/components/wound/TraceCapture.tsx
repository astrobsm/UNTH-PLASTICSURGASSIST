/**
 * "Trace the margin" and "Guided capture" tabs of a new wound assessment:
 * take or upload the photograph, then calibrate and trace it in MarginTracer.
 * The photograph is stored locally first (works with no signal), and the
 * annotated, downscaled copy — scale line labelled, margin and coloured
 * patches drawn — is stored as the overlay so the measurement can be checked.
 */
import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { Camera, CheckCircle2, Image as ImageIcon, Loader2, Pencil, Printer, Upload } from 'lucide-react';
import { putLocalImage } from '../../services/woundImageStore';
import { assessImageQuality, qualitySummary, type ImageQualityReport } from '../../services/woundImageQuality';
import type { MarginTraceOutput } from './MarginTracer';
import type { SavedTrace } from '../../services/woundPatchTrace';
import type { WoundPhotoMeta } from '../../services/woundMonitorService';
import { capturedAtOf } from '../../services/photoLocation';
import { ChoosePatientPhoto, type PickedPhoto } from '../photos/ChoosePatientPhoto';
import { PhotoLocationFields, initialLocation, type LocationDraft } from '../photos/PhotoLocationFields';

const MarginTracer = lazy(() => import('./MarginTracer'));

export interface TraceApplied {
  out: MarginTraceOutput;
  originalRef: string | null;
  overlayRef: string | null;
  overlayUrl: string | null;
  photos: WoundPhotoMeta[];
  calibrationType: 'two_point' | 'green_marker';
}

/** Where the photograph was taken, saved with it and with its annotated copy. */
type Where = { bodySite?: string | null; place?: string | null; latitude?: number | null; longitude?: number | null; accuracyM?: number | null };
interface Loaded { bitmap: ImageBitmap; w: number; h: number; ref: string | null; takenAt: string; where: Where; quality: ImageQualityReport | null; detectedPxPerCm: number | null }

const GUIDE_STEPS = [
  'Print the calibration markers (or have a ruler or bank card ready).',
  'Clean the wound and place the marker flat beside it, on the same surface and at the same height.',
  'Use good, even light. Avoid flash glare on a wet wound bed.',
  'Hold the camera square to the wound (not at an angle) and fill most of the frame with the wound and the marker.',
];

export const TraceCapture: React.FC<{
  woundId: number | null;
  patientId: number | null;
  guided?: boolean;
  /** The trace from this assessment's last Done, to reopen. */
  saved: SavedTrace | null;
  onApplied: (a: TraceApplied) => void;
  /** A photo taken earlier (clinic photos), opened straight away. */
  initialFile?: File | null;
  /** When that photo was taken. */
  initialTakenAt?: string | null;
  /** Where that photo was taken (a photo picked from the record keeps its own). */
  initialWhere?: Where | null;
  /** The body site, when the screen knows it (e.g. the wound's location). */
  bodySite?: string | null;
  /** Offer "From the patient's photos" beside Take / Upload. */
  pickFromRecord?: boolean;
  /** The screen's own patient-photo picker, offered as a third equal choice. */
  onUsePatientPhoto?: () => void;
}> = ({ woundId, patientId, guided, saved, onApplied, initialFile, initialTakenAt, initialWhere, bodySite, pickFromRecord, onUsePatientPhoto }) => {
  const [where, setWhere] = useState<LocationDraft>(() => initialLocation(bodySite));
  const cameraRef = useRef<HTMLInputElement>(null);
  const galleryRef = useRef<HTMLInputElement>(null);
  const [loaded, setLoaded] = useState<Loaded | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [tracing, setTracing] = useState(false);
  const [checked, setChecked] = useState<boolean[]>(GUIDE_STEPS.map(() => false));
  const [traceSaved, setTraceSaved] = useState<SavedTrace | null>(saved);
  useEffect(() => () => { try { loaded?.bitmap.close(); } catch { /* released */ } }, [loaded]);

  /**
   * `takenAt`/`picked`: an existing photograph keeps its own time and location.
   * A new or uploaded one takes the file's own time and the location entered here.
   */
  const load = async (file: File, takenAt?: string | null, picked?: Where | null) => {
    setBusy(true); setError('');
    try {
      const bitmap = await createImageBitmap(file);
      // Quality and marker detection on a reduced copy: fast on a phone.
      const k = Math.min(1, 1024 / Math.max(bitmap.width, bitmap.height));
      const c = document.createElement('canvas');
      c.width = Math.round(bitmap.width * k); c.height = Math.round(bitmap.height * k);
      const ctx = c.getContext('2d')!; ctx.drawImage(bitmap, 0, 0, c.width, c.height);
      const small = ctx.getImageData(0, 0, c.width, c.height);
      let quality: ImageQualityReport | null = null;
      try { quality = assessImageQuality(small.data, c.width, c.height); } catch { quality = null; }
      let detectedPxPerCm: number | null = null;
      try {
        const { aiWoundMeasurement } = await import('../../services/aiWoundMeasurement');
        await aiWoundMeasurement.initialize();
        const cal = await aiWoundMeasurement.detectCalibration(small);
        // Only the printed green marker is trusted enough to offer, and even
        // then only as a button: a misread scale corrupts every number.
        if (cal.type === 'green_marker' && !(cal as any).requiresConfirmation && cal.pixelSize > 0) detectedPxPerCm = cal.pixelSize / k;
      } catch { detectedPxPerCm = null; }
      const at = takenAt || capturedAtOf(file);
      const w: Where = picked
        ? { bodySite: picked.bodySite || where.bodySite || null, place: picked.place ?? null, latitude: picked.latitude ?? null, longitude: picked.longitude ?? null, accuracyM: picked.accuracyM ?? null }
        : { bodySite: where.bodySite || null, place: where.place || null };
      let ref: string | null = null;
      try {
        ref = await putLocalImage({ blob: file, kind: 'original', width: bitmap.width, height: bitmap.height, woundId, patientId, capturedAt: at, ...w });
      } catch (e) { console.warn('[wound] could not store photograph locally:', e); }
      setLoaded({ bitmap, w: bitmap.width, h: bitmap.height, ref, takenAt: at, where: w, quality, detectedPxPerCm });
      setTraceSaved(null);
      setTracing(true);
    } catch (e: any) {
      setError(e?.message || 'That photograph could not be opened.');
    } finally { setBusy(false); }
  };

  const done = async (out: MarginTraceOutput) => {
    setTracing(false);
    setTraceSaved(out.trace);
    let overlayRef: string | null = null, overlayUrl: string | null = null;
    if (out.overlay) {
      overlayUrl = URL.createObjectURL(out.overlay);
      try {
        overlayRef = await putLocalImage({ blob: out.overlay, kind: 'overlay', width: out.overlayWidth, height: out.overlayHeight, woundId, patientId,
          capturedAt: loaded?.takenAt ?? null, ...(loaded?.where ?? {}) });
      } catch (e) { console.warn('[wound] could not store the annotated photograph:', e); }
    }
    const calibrationType = out.trace.calibration.method === 'detected_marker' ? 'green_marker' : 'two_point';
    const photos: WoundPhotoMeta[] = [
      ...(loaded ? [{ ref: loaded.ref, url: loaded.ref ? `/wound-images?ref=${loaded.ref}` : null, takenAt: loaded.takenAt,
        widthPx: loaded.w, heightPx: loaded.h, pixelsPerCm: out.trace.pixelsPerCm, calibrationMethod: calibrationType,
        scaleReliable: true, hasContourOverlay: false, contourPointCount: 0 } as WoundPhotoMeta] : []),
      ...(overlayRef ? [{ ref: overlayRef, url: `/wound-images?ref=${overlayRef}`, takenAt: loaded?.takenAt || new Date().toISOString(),
        widthPx: out.overlayWidth, heightPx: out.overlayHeight, pixelsPerCm: Math.round(out.overlayPixelsPerCm * 1000) / 1000,
        calibrationMethod: calibrationType, scaleReliable: true, hasContourOverlay: true,
        contourPointCount: out.trace.woundPx.length } as WoundPhotoMeta] : []),
    ];
    onApplied({ out, originalRef: loaded?.ref ?? null, overlayRef, overlayUrl, photos, calibrationType });
  };

  const allChecked = checked.every(Boolean);
  const pickers = (
    <>
      <input ref={cameraRef} type="file" accept="image/*" capture="environment" className="hidden"
        onChange={e => { const f = e.target.files?.[0]; if (f) load(f); e.target.value = ''; }} />
      <input ref={galleryRef} type="file" accept="image/*" className="hidden"
        onChange={e => { const f = e.target.files?.[0]; if (f) load(f); e.target.value = ''; }} />
      <PhotoLocationFields value={where} onChange={setWhere} />
      <div className={`grid ${onUsePatientPhoto ? 'grid-cols-3' : 'grid-cols-2'} gap-2`}>
        <button type="button" onClick={() => cameraRef.current?.click()} disabled={busy || (guided && !allChecked)}
          className="py-5 border-2 border-dashed border-teal-300 rounded-xl text-teal-700 hover:bg-teal-50 flex flex-col items-center gap-1.5 disabled:opacity-50">
          {busy ? <Loader2 className="w-6 h-6 animate-spin" /> : <Camera className="w-6 h-6" />}
          <span className="text-sm font-medium">{busy ? 'Opening…' : 'Take photo'}</span>
        </button>
        <button type="button" onClick={() => galleryRef.current?.click()} disabled={busy || (guided && !allChecked)}
          className="py-5 border-2 border-dashed border-teal-300 rounded-xl text-teal-700 hover:bg-teal-50 flex flex-col items-center gap-1.5 disabled:opacity-50">
          <Upload className="w-6 h-6" /><span className="text-sm font-medium">Upload from device</span>
        </button>
        {onUsePatientPhoto && (
          <button type="button" onClick={onUsePatientPhoto} disabled={busy || (guided && !allChecked)} data-testid="use-patient-photo"
            className="py-5 px-1 border-2 border-dashed border-teal-300 rounded-xl text-teal-700 hover:bg-teal-50 flex flex-col items-center gap-1.5 text-center disabled:opacity-50">
            <ImageIcon className="w-6 h-6" /><span className="text-sm font-medium">Use one of the patient&apos;s photos</span>
          </button>
        )}
      </div>
      {pickFromRecord && (
        <ChoosePatientPhoto patientId={patientId} disabled={busy || (guided && !allChecked)}
          onPick={(p: PickedPhoto) => load(p.file, p.capturedAt, p)} />
      )}
    </>
  );

  // A clinic photo opens straight into the scale and tracing steps.
  const openedInitial = useRef(false);
  useEffect(() => {
    if (initialFile && !openedInitial.current) { openedInitial.current = true; load(initialFile, initialTakenAt, initialWhere); }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialFile]);

  return (
    <div className="space-y-3 mb-4">
      {guided ? (
        <ol className="space-y-1.5">
          {GUIDE_STEPS.map((s, i) => (
            <li key={i}>
              <label className="flex items-start gap-2 text-sm">
                <input type="checkbox" className="mt-0.5" checked={checked[i]} onChange={e => setChecked(c => c.map((v, j) => (j === i ? e.target.checked : v)))} />
                <span><b>Step {i + 1}.</b> {s}</span>
              </label>
            </li>
          ))}
          <li className="text-sm"><b>Step 5.</b> Take the photo, then set the scale with two taps and trace the wound.</li>
        </ol>
      ) : (
        <p className="text-xs text-gray-600">
          Photograph the wound with a reference marker beside it (the printed marker, a ruler or a bank card), flat and in the
          same plane as the wound, camera square to it. You then set the scale with two taps and trace the margin and tissue patches.
        </p>
      )}
      <button type="button" onClick={async () => { const { downloadMarkerSheet } = await import('../../services/woundMarkerPdfService'); downloadMarkerSheet(); }}
        className="text-xs text-teal-700 underline inline-flex items-center gap-1"><Printer className="w-3 h-3" /> Print calibration markers</button>
      {pickers}
      {guided && !allChecked && <p className="text-xs text-gray-500">Tick each step to continue.</p>}
      {error && <p className="text-sm text-red-600">{error}</p>}
      {loaded?.quality && !loaded.quality.usable && (
        <p className="text-xs text-amber-800 bg-amber-50 rounded p-2">{qualitySummary(loaded.quality)} You can still trace it, but consider retaking the photo.</p>
      )}
      {loaded && !tracing && (
        <div className="flex items-center justify-between gap-2 rounded-lg border border-teal-200 bg-teal-50/60 p-2 text-sm">
          <span className="inline-flex items-center gap-1.5">
            {traceSaved ? <><CheckCircle2 className="w-4 h-4 text-green-600" /> Traced — the form below has been filled in.</> : 'Photograph ready.'}
          </span>
          <button type="button" onClick={() => setTracing(true)} className="px-2.5 py-1.5 rounded-lg bg-teal-600 text-white text-xs inline-flex items-center gap-1">
            <Pencil className="w-3.5 h-3.5" /> {traceSaved ? 'Edit tracing' : 'Trace'}
          </button>
        </div>
      )}
      {tracing && loaded && (
        <Suspense fallback={null}>
          <MarginTracer source={loaded.bitmap} width={loaded.w} height={loaded.h} initial={traceSaved}
            detectedPixelsPerCm={loaded.detectedPxPerCm} onCancel={() => setTracing(false)} onDone={done} />
        </Suspense>
      )}
    </div>
  );
};

export default TraceCapture;
