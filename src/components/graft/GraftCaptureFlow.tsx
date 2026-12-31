/**
 * Guided photographic capture for a graft site (§33, §34, §57 steps 4–14).
 *
 * TWO WAYS TO GET AN IMAGE, ON PURPOSE
 *
 * The live camera gives what §33 asks for: an alignment guide, a quality meter
 * that moves as the phone moves, and a shutter that will not fire on a
 * photograph the pipeline would refuse. That needs getUserMedia, which needs a
 * secure context and a browser the ward's device management has not locked
 * down.
 *
 * Where it is unavailable the native camera is used instead, through the same
 * `<input capture>` the rest of the app uses. That is not a downgrade for the
 * measurement — the native camera focuses and stabilises better than a video
 * frame — only for the guidance, so the same quality gate runs on the captured
 * frame and sends the clinician back if it fails. Neither path can save a
 * photograph the gate rejects.
 *
 * WHAT HAPPENS AFTER THE SHUTTER
 *
 *   quality gate → calibration → segmentation → overlay → review → save
 *
 * all of it the existing wound pipeline, unchanged. The only graft-specific
 * step is the last: once the assessment is saved, /skin-grafts/analyse turns
 * its area into take, trend, prediction and alerts.
 */

import { useState, useRef, useEffect, useCallback } from 'react';
import {
  Camera, X, Loader2, CheckCircle2, AlertTriangle, RefreshCw, Ruler,
  Upload, Save, ShieldAlert, Info, Pencil, History, Image as ImageIcon,
} from 'lucide-react';
import { aiWoundMeasurement } from '../../services/aiWoundMeasurement';
import { assessImageQuality, type ImageQualityReport } from '../../services/woundImageQuality';
import { renderContourOverlay } from '../../services/woundOverlayRenderer';
import { putLocalImage } from '../../services/woundImageStore';
import { submitCapture } from '../../services/captureQueue';
import { CAPTURE_WAITING_MESSAGE } from '../captures/PendingCapturesBanner';
import toast from 'react-hot-toast';
import type { GraftSite } from '../../services/skinGraftService';
import { RegionTracer, type TraceResult } from '../wound/RegionTracer';
import { LAYER_META, measureLayeredTrace } from '../../services/tracedRegions';
import { measurementAtScale, type PixelMeasurements, type Point as PxPoint } from '../../services/manualScale';
import { ChoosePatientPhoto, type PickedPhoto } from '../photos/ChoosePatientPhoto';
import { assessmentDateFor, todayInputValue } from '../../utils/photoAssessmentDate';
import { refFromImageUrl } from '../../services/woundImageSync';
import { areaFieldsFor } from '../../utils/graftAreaFields';

const PIPELINE_VERSION = '2026.08-cv1';

/** How often the live preview is re-scored. Cheap enough at a quarter second. */
const LIVE_SAMPLE_MS = 250;
/** The live meter downsamples; scoring a full frame every tick is wasteful. */
const LIVE_SAMPLE_WIDTH = 320;

interface Props {
  site: GraftSite;
  patientId: number | string;
  onClose: () => void;
  onSaved: () => void;
  /** Start from this photograph (Upload or a patient's photo chosen elsewhere, e.g. the donor site review). */
  initial?: { file: File; picked?: PickedPhoto | null } | null;
  /** "Build the history": measure these one after another, oldest first. */
  queue?: PickedPhoto[];
}

type Stage = 'capture' | 'analysing' | 'review' | 'tracing' | 'scale' | 'saving';

const TILE = 'flex min-h-[56px] items-center justify-center gap-2 rounded-xl border-2 border-teal-300 bg-white px-3 py-3 text-sm font-semibold text-teal-800 hover:bg-teal-50 disabled:opacity-50';

export function GraftCaptureFlow({ site, patientId, onClose, onSaved, initial = null, queue: startQueue }: Props) {
  const [stage, setStage] = useState<Stage>(initial || startQueue?.length ? 'analysing' : 'capture');
  const [error, setError] = useState('');
  // "Build the history": the photographs still to measure, and how many in all.
  const [queue, setQueue] = useState<PickedPhoto[]>(() => (startQueue || []).slice(1));
  const [historyTotal, setHistoryTotal] = useState(startQueue?.length || 0);
  const [historyDone, setHistoryDone] = useState(0);
  const noCamera = !!initial || !!startQueue?.length;
  const cameraInputRef = useRef<HTMLInputElement | null>(null);
  const bodySite = site.anatomical_location || site.site_label || null;
  const measuredRefs = (site.series || []).map((p) => refFromImageUrl(p.imageUrl)).filter((r): r is string => !!r);

  // Live preview
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const [liveReady, setLiveReady] = useState(false);
  const [liveUnavailable, setLiveUnavailable] = useState<string>('');
  const [liveQuality, setLiveQuality] = useState<ImageQualityReport | null>(null);

  // Captured result
  const [previewUrl, setPreviewUrl] = useState<string>('');
  const [overlayUrl, setOverlayUrl] = useState<string>('');
  const [quality, setQuality] = useState<ImageQualityReport | null>(null);
  const [measurement, setMeasurement] = useState<{
    areaCm2: number; perimeterCm: number; lengthCm: number; widthCm: number;
    calibrated: boolean; scaleReliable: boolean; calibrationType: string;
    pixelsPerCm: number; confidence: number; contourCm: unknown;
  } | null>(null);
  const imageRefRef = useRef<string | null>(null);
  // What the clinician traced, when they did. It supersedes the automated
  // proportion because both of its outlines come from this one photograph.
  const [trace, setTrace] = useState<TraceResult | null>(null);
  const overlayRefRef = useRef<string | null>(null);
  // The pipeline's pixel measurements and the photograph, kept so a scale set
  // by hand can re-measure the same outline (with no marker found, every
  // centimetre figure is 0 and could not be rescaled from).
  const pixelRef = useRef<{
    px: PixelMeasurements; contour: PxPoint[]; centroid: PxPoint; image: ImageData;
  } | null>(null);

  const isDonor = site.site_role === 'donor';
  // A photograph picked from the record keeps its own time and location on the copies made here.
  const pickedRef = useRef<PickedPhoto | null>(null);
  // A picked photograph with no recorded date: the clinician must enter it.
  const [pickedNoDate, setPickedNoDate] = useState(false);
  const [takenOn, setTakenOn] = useState('');
  const pickedStamp = () => {
    const p = pickedRef.current;
    return p ? { capturedAt: p.capturedAt, bodySite: p.bodySite, place: p.place, latitude: p.latitude, longitude: p.longitude, accuracyM: p.accuracyM } : {};
  };

  // ---- the live camera ----------------------------------------------------

  const stopCamera = useCallback(() => {
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
    setLiveReady(false);
  }, []);

  useEffect(() => {
    let cancelled = false;
    // Started from a chosen photograph: no live camera unless asked for.
    if (noCamera) { setLiveUnavailable('Live camera off: measuring a chosen photograph.'); return () => { cancelled = true; }; }
    (async () => {
      if (!navigator.mediaDevices?.getUserMedia) {
        setLiveUnavailable('This browser does not offer a live camera.');
        return;
      }
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: { ideal: 'environment' }, width: { ideal: 1920 }, height: { ideal: 1080 } },
          audio: false,
        });
        if (cancelled) { stream.getTracks().forEach((t) => t.stop()); return; }
        streamRef.current = stream;
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          await videoRef.current.play().catch(() => {});
        }
        setLiveReady(true);
      } catch (e) {
        // Denied, unavailable, or an insecure context. The native camera still
        // works, so this is a note rather than a failure.
        setLiveUnavailable(
          e instanceof Error && e.name === 'NotAllowedError'
            ? 'Camera permission was declined.'
            : 'A live camera is not available on this device.',
        );
      }
    })();
    return () => { cancelled = true; stopCamera(); };
  }, [stopCamera, noCamera]);

  // The <video> only exists once liveReady is true, so the stream cannot be
  // attached where it is obtained — the ref is still null there, and the
  // preview stayed black. Attach it whenever the element is (re)mounted,
  // which also covers coming back to capture after a retake.
  useEffect(() => {
    const v = videoRef.current;
    const stream = streamRef.current;
    if (!liveReady || !v || !stream) return;
    if (v.srcObject !== stream) v.srcObject = stream;
    void v.play().catch(() => {});
  }, [liveReady, stage]);

  // The live quality meter. Scored on a downsampled frame so it can run four
  // times a second without heating the phone.
  useEffect(() => {
    if (!liveReady || stage !== 'capture') return;
    const scratch = document.createElement('canvas');
    const id = window.setInterval(() => {
      const v = videoRef.current;
      if (!v || !v.videoWidth) return;
      const w = LIVE_SAMPLE_WIDTH;
      const h = Math.max(1, Math.round((v.videoHeight / v.videoWidth) * w));
      scratch.width = w; scratch.height = h;
      const ctx = scratch.getContext('2d', { willReadFrequently: true });
      if (!ctx) return;
      ctx.drawImage(v, 0, 0, w, h);
      try {
        setLiveQuality(assessImageQuality(ctx.getImageData(0, 0, w, h).data, w, h));
      } catch { /* a dropped sample is replaced by the next one */ }
    }, LIVE_SAMPLE_MS);
    return () => window.clearInterval(id);
  }, [liveReady, stage]);

  // ---- capture and analyse -------------------------------------------------

  const analyse = useCallback(async (blob: Blob, width: number, height: number, imageData: ImageData) => {
    setStage('analysing');
    setError('');
    try {
      // §5/§34 — the gate, before anything is measured. A blocked photograph
      // never reaches the segmenter, so no number is produced from it.
      const q = assessImageQuality(imageData.data, width, height);
      setQuality(q);
      if (!q.usable) {
        setError(
          'Photograph unsuitable for automated quantitative assessment. '
          + q.findings.filter((f) => f.severity === 'blocking').map((f) => f.message).join(' ')
          + ' Please recapture using the standardized photographic protocol.',
        );
        setStage('capture');
        return;
      }

      // Keep the original before anything touches it — local first, so a ward
      // with no signal still records the photograph.
      try {
        imageRefRef.current = await putLocalImage({
          blob, kind: 'original', width, height,
          woundId: Number(site.wound_id), patientId: Number(patientId), ...pickedStamp(),
        });
      } catch (e) {
        console.warn('[graft] could not store the photograph locally:', e);
      }

      await aiWoundMeasurement.initialize();
      const result = await aiWoundMeasurement.measureWound(imageData);

      if (result.noWoundDetected) {
        setError(
          result.warnings.join(' ')
          || `No measurable ${isDonor ? 'open donor area' : 'open graft area'} was found. `
             + 'If the site has fully closed, record that clinically rather than as a measurement.',
        );
        setStage('capture');
        return;
      }

      // §8/§12 — the traced margin burned onto the photograph it came from, so
      // the measurement can be checked against its own evidence.
      try {
        const overlay = await renderContourOverlay(imageData, {
          contour: result.contourPoints,
          pixelsPerCm: result.measurements.calibrationFactor,
          areaCm2: result.area,
          lengthCm: result.length,
          widthCm: result.width,
          calibrated: Boolean(result.calibrated),
          capturedAt: new Date(),
        });
        if (overlay) {
          setOverlayUrl(URL.createObjectURL(overlay));
          overlayRefRef.current = await putLocalImage({
            blob: overlay, kind: 'overlay', width, height,
            woundId: Number(site.wound_id), patientId: Number(patientId), ...pickedStamp(),
          });
        }
      } catch (e) {
        console.warn('[graft] could not render the margin overlay:', e);
      }

      pixelRef.current = {
        px: result.measurements, contour: result.contourPoints, centroid: result.centroid, image: imageData,
      };
      setMeasurement({
        areaCm2: result.area,
        perimeterCm: result.perimeter,
        lengthCm: result.length,
        widthCm: result.width,
        calibrated: Boolean(result.calibrated),
        scaleReliable: Boolean(result.scaleReliable),
        calibrationType: result.calibrationMethod || 'none',
        pixelsPerCm: result.measurements.calibrationFactor,
        confidence: result.confidence,
        contourCm: result.contourCm,
      });
      stopCamera();
      setStage('review');
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Could not analyse the photograph.');
      setStage('capture');
    }
  }, [site.wound_id, patientId, isDonor, stopCamera]);

  const shoot = useCallback(async () => {
    const v = videoRef.current;
    if (!v || !v.videoWidth) return;
    const canvas = document.createElement('canvas');
    canvas.width = v.videoWidth;
    canvas.height = v.videoHeight;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;
    ctx.drawImage(v, 0, 0);
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const blob: Blob = await new Promise((resolve) =>
      canvas.toBlob((b) => resolve(b as Blob), 'image/jpeg', 0.92));
    pickedRef.current = null;
    setPickedNoDate(false);
    setPreviewUrl(URL.createObjectURL(blob));
    await analyse(blob, canvas.width, canvas.height, imageData);
  }, [analyse]);

  const fromFile = useCallback(async (file: File, picked?: PickedPhoto | null) => {
    pickedRef.current = picked ?? null;
    setPickedNoDate(!!picked && !picked.dateKnown);
    setTakenOn('');
    const bitmap = await createImageBitmap(file);
    const canvas = document.createElement('canvas');
    canvas.width = bitmap.width;
    canvas.height = bitmap.height;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;
    ctx.drawImage(bitmap, 0, 0);
    setPreviewUrl(URL.createObjectURL(file));
    await analyse(file, canvas.width, canvas.height, ctx.getImageData(0, 0, canvas.width, canvas.height));
  }, [analyse]);

  // Clear one photograph's results before the next.
  const resetForNext = () => {
    setMeasurement(null); setTrace(null); setOverlayUrl(''); setQuality(null); setError('');
    imageRefRef.current = null; overlayRefRef.current = null; pixelRef.current = null;
  };

  /** The next photograph of "Build the history", or close when there is none. */
  const nextInHistory = (counted: boolean) => {
    if (counted) setHistoryDone((n) => n + 1);
    const [next, ...rest] = queue;
    if (!next) { onClose(); return; }
    setQueue(rest);
    resetForNext();
    void fromFile(next.file, next);
  };

  const startHistory = (photos: PickedPhoto[]) => {
    if (!photos.length) return;
    stopCamera();
    setHistoryTotal(photos.length); setHistoryDone(0);
    setQueue(photos.slice(1));
    resetForNext();
    void fromFile(photos[0].file, photos[0]);
  };

  // Opened with a photograph already chosen, or a history to build.
  const startedRef = useRef(false);
  useEffect(() => {
    if (startedRef.current) return;
    startedRef.current = true;
    const first = initial || (startQueue && startQueue[0] ? { file: startQueue[0].file, picked: startQueue[0] } : null);
    if (first) void fromFile(first.file, first.picked ?? null);
  }, [initial, startQueue, fromFile]);

  /**
   * The clinician drew along the ruler or marker. Every figure is re-measured
   * from the pipeline's pixels at that scale, the overlay is redrawn so its
   * printed area matches, and any tracing is re-measured too.
   */
  const applyScale = async (pixelsPerCm: number, cm: number) => {
    const raw = pixelRef.current;
    const m = raw ? measurementAtScale(raw.px, raw.contour, raw.centroid, pixelsPerCm) : null;
    if (!raw || !m || !measurement) { setStage('review'); return; }
    setMeasurement({
      ...measurement,
      ...m,
      calibrated: true,
      scaleReliable: true,
      calibrationType: 'two_point',
      pixelsPerCm,
    });
    setTrace((t) => {
      if (!t) return t;
      const lm = measureLayeredTrace(t.totalRegions, t.layers, pixelsPerCm);
      if (!lm) return t;
      return {
        ...t, pixelsPerCm, calibrationSource: 'traced', measurement: lm,
        totalAreaCm2: lm.totalAreaCm2, rawAreaCm2: lm.openAreaCm2,
        healedAreaCm2: lm.healedAreaCm2, healedPct: lm.healedPct,
        composition: Object.fromEntries(lm.layers.map((l) => [l.key, l.pct])) as typeof t.composition,
      };
    });
    setStage('review');
    toast.success(`Scale set: ${pixelsPerCm.toFixed(1)} px/cm from a ${cm} cm line`);
    try {
      const overlay = await renderContourOverlay(raw.image, {
        contour: raw.contour, pixelsPerCm, areaCm2: m.areaCm2, lengthCm: m.lengthCm, widthCm: m.widthCm,
        calibrated: true, capturedAt: new Date(),
      });
      if (overlay) {
        setOverlayUrl(URL.createObjectURL(overlay));
        overlayRefRef.current = await putLocalImage({
          blob: overlay, kind: 'overlay', width: raw.image.width, height: raw.image.height,
          woundId: Number(site.wound_id), patientId: Number(patientId), ...pickedStamp(),
        });
      }
    } catch (e) {
      console.warn('[graft] could not redraw the overlay at the new scale:', e);
    }
  };

  // ---- save ---------------------------------------------------------------

  const save = async () => {
    if (!measurement || stage === 'saving') return;
    // The assessment is dated when the photograph was taken, never "today" for
    // an old photograph — the postoperative day is counted from this date.
    const when = assessmentDateFor(pickedRef.current, takenOn);
    if ('reason' in when) { setError(when.reason); return; }
    setStage('saving');
    setError('');
    try {
      const { visualOnly, ...areaFields } = areaFieldsFor(measurement, trace);
      const assessment = {
        wound_id: Number(site.wound_id),
        patient_id: Number(patientId),
        image_url: imageRefRef.current ? `/wound-images?ref=${imageRefRef.current}` : undefined,
        overlay_url: overlayRefRef.current ? `/wound-images?ref=${overlayRefRef.current}` : undefined,
        ...areaFields,
        notes: visualOnly ? 'Visual record: no scale in the photograph, so no area was measured.' : undefined,
        // Tissue percentages, where the clinician traced them. These columns
        // have existed since the wound module shipped and nothing has ever
        // been allowed to fill them: the colour classifier behind the obvious
        // candidate is unvalidated (TISSUE_MODEL_VALIDATED). A tracing is a
        // clinician's own division of the surface, measured against the
        // calibration marker, so it is recorded as such.
        granulation_pct: trace?.composition.granulation,
        slough_pct: trace?.composition.slough,
        necrotic_pct: trace?.composition.necrotic,
        epithelial_pct: trace?.composition.epithelial,
        tissue_source: trace ? 'clinician' : 'none',
        ai_confidence: measurement.confidence,
        calibration_type: measurement.calibrationType,
        scale_reliable: measurement.scaleReliable,
        contour_cm: (visualOnly ? undefined : measurement.contourCm) as never,
        ai_contour_cm: (visualOnly ? undefined : measurement.contourCm) as never,
        image_quality_score: quality?.score,
        image_quality_flags: quality?.flags as never,
        model_name: 'on-device-cv',
        model_version: PIPELINE_VERSION,
        preprocessing_version: PIPELINE_VERSION,
        assessed_at: when.iso,
      };

      // Kept on the device and sent step by step: the assessment, then its
      // photographs, then the graft-specific half (take, trend, prediction,
      // alerts). With no network the chain waits and completes on its own.
      const { sent } = await submitCapture({
        kind: 'graft',
        label: `Graft assessment${site.site_label ? ` — ${site.site_label}` : ''}`,
        patientId,
        assessment,
        imageRefs: [imageRefRef.current, overlayRefRef.current],
        woundId: Number(site.wound_id),
        graft: {
          siteId: site.id,
          pixelsPerCm: visualOnly ? undefined : (trace?.pixelsPerCm ?? measurement.pixelsPerCm),
          tracedTotalAreaCm2: trace?.totalAreaCm2,
          tracedRawAreaCm2: trace?.rawAreaCm2,
          tracedHealedPct: trace?.healedPct,
        },
      });
      if (!sent) toast(CAPTURE_WAITING_MESSAGE, { icon: '💾', duration: 7000 });

      onSaved();
      if (historyTotal > 0) { nextInHistory(true); return; }
      onClose();
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Could not save the assessment.');
      setStage('review');
    }
  };

  // ---- render -------------------------------------------------------------

  const meter = liveQuality ?? quality;
  const pct = meter ? Math.round(meter.score * 100) : 0;
  const canShoot = liveReady && !!liveQuality?.usable;

  return (
    <div className="fixed inset-0 z-50 bg-black/70 flex items-start sm:items-center justify-center p-0 sm:p-4 overflow-y-auto">
      <div className="bg-white w-full sm:max-w-2xl sm:rounded-2xl overflow-hidden min-h-screen sm:min-h-0">
        <header className="flex items-center gap-3 px-4 py-3 border-b">
          <Camera className="w-5 h-5 text-teal-600 shrink-0" />
          <div className="min-w-0 flex-1">
            <h2 className="font-semibold text-gray-900 truncate">
              Photograph {site.site_label || (isDonor ? 'donor site' : 'recipient site')}
            </h2>
            <p className="text-xs text-gray-500">
              {isDonor ? 'Donor' : 'Recipient'} · place the calibration marker in the plane of the wound
            </p>
          </div>
          <button onClick={() => { stopCamera(); onClose(); }} className="p-1.5 rounded-lg hover:bg-gray-100" aria-label="Close">
            <X className="w-5 h-5 text-gray-400" />
          </button>
        </header>

        {historyTotal > 0 && (
          <div className="px-4 py-2 bg-indigo-50 border-b border-indigo-200 text-sm text-indigo-900 flex flex-wrap items-center gap-2" data-testid="history-banner">
            <span className="font-semibold">Building the history: photograph {Math.min(historyDone + 1, historyTotal)} of {historyTotal}</span>
            <span className="text-xs">({historyDone} saved) · each keeps its own date</span>
            {stage !== 'saving' && stage !== 'analysing' && (
              <button type="button" onClick={() => nextInHistory(false)} className="ml-auto text-xs underline" data-testid="history-skip">
                {queue.length ? 'Skip this photograph' : 'Skip and finish'}
              </button>
            )}
          </div>
        )}

        {/* ---- capture ---- */}
        {(stage === 'capture' || stage === 'analysing') && (
          <div className="p-4 space-y-3">
            <div className="relative bg-black rounded-xl overflow-hidden aspect-[4/3]">
              {liveReady ? (
                <>
                  <video
                    ref={videoRef} playsInline muted
                    className="w-full h-full object-cover"
                  />
                  {/* §33 alignment guide — wound inside the frame, marker in
                      the lower band and in the same plane. */}
                  <div className="absolute inset-0 pointer-events-none">
                    <div className="absolute inset-[12%] border-2 border-white/70 rounded-lg" />
                    <div className="absolute left-[12%] right-[12%] bottom-[14%] h-[10%] border-2 border-dashed border-green-400/80 rounded flex items-center justify-center">
                      <span className="text-[10px] text-green-200 bg-black/50 px-1.5 py-0.5 rounded">
                        calibration marker here
                      </span>
                    </div>
                  </div>
                </>
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center text-center px-6">
                  <Camera className="w-9 h-9 text-white/30 mb-2" />
                  <p className="text-white/70 text-sm">{liveUnavailable || 'Starting the camera…'}</p>
                  <p className="text-white/40 text-xs mt-1">
                    Use the button below to take the photograph with the device camera instead.
                  </p>
                </div>
              )}

              {stage === 'analysing' && (
                <div className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center gap-2">
                  <Loader2 className="w-7 h-7 text-white animate-spin" />
                  <p className="text-white text-sm">Checking quality, calibrating, tracing the margin…</p>
                </div>
              )}
            </div>

            {/* §33 the readout, live where there is a live camera. */}
            {liveReady && (
              <div className="space-y-1.5">
                <div className="flex items-center gap-2">
                  <span className="text-xs text-gray-500 w-24 shrink-0">Image quality</span>
                  <div className="flex-1 h-2 rounded-full bg-gray-200 overflow-hidden">
                    <div
                      className={`h-full transition-all ${
                        pct >= 70 ? 'bg-green-500' : pct >= 45 ? 'bg-amber-500' : 'bg-red-500'
                      }`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <span className="text-xs font-medium tabular-nums w-10 text-right">{pct}%</span>
                </div>

                <ul className="text-xs space-y-0.5">
                  {liveQuality?.usable ? (
                    <li className="flex items-center gap-1.5 text-green-700">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Good enough to measure
                    </li>
                  ) : (
                    (liveQuality?.findings ?? []).slice(0, 3).map((f) => (
                      <li key={f.flag} className={`flex items-start gap-1.5 ${
                        f.severity === 'blocking' ? 'text-red-700' : 'text-amber-700'
                      }`}>
                        <AlertTriangle className="w-3.5 h-3.5 mt-0.5 shrink-0" /> {f.message}
                      </li>
                    ))
                  )}
                </ul>
              </div>
            )}

            {error && (
              <div role="alert" className="flex items-start gap-2 p-3 rounded-xl bg-red-50 border border-red-200 text-sm text-red-800">
                <ShieldAlert className="w-4 h-4 mt-0.5 shrink-0" /> <span>{error}</span>
              </div>
            )}

            {/* Three equal choices (owner's brief, section 8). */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2" data-testid="photo-choices">
              <button
                type="button"
                onClick={() => (liveReady ? void shoot() : cameraInputRef.current?.click())}
                disabled={stage === 'analysing' || (liveReady && !canShoot)}
                data-testid="choice-take"
                className={TILE}
                title={liveReady && !canShoot ? 'The photograph would be refused by the quality gate' : undefined}
              >
                <Camera className="w-5 h-5" /> Take photo
              </button>
              <input
                ref={cameraInputRef}
                type="file" accept="image/*" capture="environment" className="sr-only" tabIndex={-1} aria-hidden
                onChange={(e) => { const f = e.target.files?.[0]; if (f) void fromFile(f); e.target.value = ''; }}
              />
              {/* No capture attribute: on a phone this opens the gallery, not the camera. */}
              <label className={`${TILE} cursor-pointer`} data-testid="choice-upload">
                <Upload className="w-5 h-5" /> Upload
                <input
                  type="file" accept="image/*" className="sr-only"
                  onChange={(e) => { const f = e.target.files?.[0]; if (f) void fromFile(f); e.target.value = ''; }}
                />
              </label>
              <ChoosePatientPhoto patientId={patientId} disabled={stage === 'analysing'}
                woundId={Number(site.wound_id)}
                measuredRefs={measuredRefs}
                preferBodySite={bodySite}
                onPick={(p) => fromFile(p.file, p)}
                className={TILE} testId="choice-patient-photo">
                <ImageIcon className="w-5 h-5" /> Use one of the patient&apos;s photos
              </ChoosePatientPhoto>
            </div>
            {liveReady && (
              <button type="button" onClick={() => cameraInputRef.current?.click()} className="text-xs text-teal-700 underline">
                Use the device camera app instead
              </button>
            )}
            {historyTotal === 0 && (
              <div className="rounded-xl border border-indigo-200 bg-indigo-50/50 p-3 text-xs text-indigo-900 space-y-1.5">
                <p><span className="font-semibold">Build the history:</span> choose several old photographs of this site and measure them one after another, to reconstruct the last months.</p>
                <ChoosePatientPhoto patientId={patientId} disabled={stage === 'analysing'} multiple
                  woundId={Number(site.wound_id)} measuredRefs={measuredRefs} preferBodySite={bodySite}
                  onPick={() => {}} onPickMany={startHistory} testId="choice-build-history"
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-indigo-300 bg-white px-3 text-sm font-medium text-indigo-800 hover:bg-indigo-50 disabled:opacity-50">
                  <History className="w-4 h-4" /> Choose photographs to measure
                </ChoosePatientPhoto>
              </div>
            )}

            {liveReady && !canShoot && (
              <p className="text-xs text-gray-500">
                The shutter is disabled while the photograph would fail the quality gate.
                Improve the lighting or hold steadier — or use the device camera, which
                focuses better than the preview.
              </p>
            )}
          </div>
        )}

        {/* ---- review (§37, §59) ---- */}
        {stage === 'tracing' && measurement && (
          <RegionTracer
            imageUrl={previewUrl}
            detectedPixelsPerCm={measurement.scaleReliable ? measurement.pixelsPerCm : null}
            presetSource={measurement.calibrationType === 'two_point' ? 'traced' : 'detected'}
            siteRole={isDonor ? 'donor' : 'recipient'}
            onCancel={() => setStage('review')}
            onConfirm={(r) => { setTrace(r); setStage('review'); }}
          />
        )}

        {/* Calibrating by hand: a line along the ruler or marker, and its length. */}
        {stage === 'scale' && measurement && (
          <RegionTracer
            imageUrl={previewUrl}
            purpose="scale"
            detectedPixelsPerCm={measurement.scaleReliable ? measurement.pixelsPerCm : null}
            presetSource={measurement.calibrationType === 'two_point' ? 'traced' : 'detected'}
            siteRole={isDonor ? 'donor' : 'recipient'}
            onCancel={() => setStage('review')}
            onScale={(s, cm) => void applyScale(s, cm)}
          />
        )}

        {(stage === 'review' || stage === 'saving') && measurement && (
          <div className="p-4 space-y-4">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              <Cell label="Image quality" value={`${Math.round((quality?.score ?? 0) * 100)}%`}
                    ok={(quality?.score ?? 0) >= 0.6} />
              <Cell label="Calibration"
                    value={measurement.scaleReliable ? 'Valid' : 'Unreliable'}
                    ok={measurement.scaleReliable}
                    hint={measurement.calibrationType} />
              <Cell label={isDonor ? 'Open donor area' : 'Open graft area'}
                    value={`${measurement.areaCm2.toFixed(1)} cm²`} />
              <Cell label="Perimeter" value={`${measurement.perimeterCm.toFixed(1)} cm`} />
            </div>

            {/* The clinician's own division of the site, which is the figure
                the record leads with when it exists. */}
            {trace ? (
              <div className="rounded-xl border border-teal-200 bg-teal-50 p-3.5">
                <div className="flex items-center justify-between gap-3 mb-2">
                  <p className="text-sm font-semibold text-teal-900">
                    {isDonor ? 'Re-epithelialization' : 'Graft take'}, traced
                  </p>
                  <button
                    onClick={() => setStage('tracing')}
                    className="text-xs font-medium text-teal-700 underline hover:no-underline"
                  >
                    Edit tracing
                  </button>
                </div>
                <div className="grid grid-cols-3 gap-2.5">
                  <Cell label="Whole site" value={`${trace.totalAreaCm2.toFixed(1)} cm²`} />
                  <Cell label={isDonor ? 'Still open' : 'Open / non-viable'}
                        value={`${trace.rawAreaCm2.toFixed(1)} cm²`} />
                  <Cell label={isDonor ? 'Epithelialized' : 'Taken'}
                        value={`${trace.healedPct.toFixed(1)}%`} />
                </div>

                {/* The surface broken down, since a wound is rarely one thing. */}
                {trace.measurement.layers.some((l) => l.regions > 0) && (
                  <ul className="mt-2.5 space-y-1">
                    {trace.measurement.layers.filter((l) => l.regions > 0).map((l) => (
                      <li key={l.key} className="flex items-center gap-2 text-xs text-teal-900">
                        <span className="w-2.5 h-2.5 rounded-sm shrink-0"
                              style={{ background: LAYER_META[l.key].colour }} />
                        <span className="flex-1 truncate">
                          {isDonor ? LAYER_META[l.key].label : LAYER_META[l.key].recipientLabel}
                          {l.regions > 1 ? ` (${l.regions} patches)` : ''}
                        </span>
                        <span className="tabular-nums">{l.areaCm2.toFixed(1)} cm²</span>
                        <span className="tabular-nums font-semibold w-12 text-right">
                          {l.pct.toFixed(1)}%
                        </span>
                      </li>
                    ))}
                    {trace.measurement.unclassifiedPct > 0.5 && (
                      <li className="flex items-center gap-2 text-xs text-amber-800">
                        <span className="w-2.5 h-2.5 rounded-sm shrink-0 bg-amber-300" />
                        <span className="flex-1">Unclassified</span>
                        <span className="tabular-nums">
                          {trace.measurement.unclassifiedAreaCm2.toFixed(1)} cm²
                        </span>
                        <span className="tabular-nums font-semibold w-12 text-right">
                          {trace.measurement.unclassifiedPct.toFixed(1)}%
                        </span>
                      </li>
                    )}
                  </ul>
                )}
                <p className="text-[11px] text-teal-800 mt-2">
                  Measured from your two outlines against the calibration marker
                  ({trace.pixelsPerCm.toFixed(1)} px/cm, {trace.calibrationSource}). Recorded as a
                  clinician assessment, not a model output.
                </p>
              </div>
            ) : (
              <button
                onClick={() => setStage('tracing')}
                className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl border-2 border-dashed border-teal-300 text-teal-700 text-sm font-medium hover:bg-teal-50"
              >
                <Pencil className="w-4 h-4" />
                Trace the site and its patches to measure {isDonor ? 're-epithelialization' : 'graft take'}
              </button>
            )}

            {/* Calibration: always reachable, and the first thing offered when no marker was found. */}
            {measurement.scaleReliable ? (
              <div className="flex flex-wrap items-center gap-2 p-3 rounded-xl bg-gray-50 border text-sm text-gray-700"
                   data-testid="graft-scale-panel">
                <Ruler className="w-4 h-4 text-green-600 shrink-0" />
                <span className="flex-1 min-w-0">
                  Scale <strong className="tabular-nums">{measurement.pixelsPerCm.toFixed(1)} px/cm</strong>
                  {measurement.calibrationType === 'two_point' ? ', set by hand' : `, ${measurement.calibrationType}`}
                </span>
                <button
                  onClick={() => setStage('scale')}
                  className="px-3 py-1.5 rounded-lg border border-teal-300 text-teal-700 text-xs font-medium hover:bg-teal-50"
                >
                  Re-calibrate
                </button>
              </div>
            ) : (
              <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-sm text-amber-900 space-y-2"
                   data-testid="graft-scale-panel">
                <div className="flex items-start gap-2">
                  <Ruler className="w-4 h-4 mt-0.5 shrink-0" />
                  <span>
                    No calibration marker was found, so this area is not yet in real-world units and
                    would not count towards the trend. Set the scale against the ruler or marker in the
                    photograph to measure it in centimetres.
                  </span>
                </div>
                <button
                  onClick={() => setStage('scale')}
                  className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700"
                >
                  <Ruler className="w-4 h-4" /> Calibrate — set the scale
                </button>
              </div>
            )}

            <div>
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5">
                {overlayUrl ? 'The margin the pipeline traced' : 'Captured photograph'}
              </p>
              <img
                src={overlayUrl || previewUrl}
                alt="Captured graft site with the traced wound margin"
                className="w-full rounded-xl border bg-gray-50 max-h-80 object-contain"
              />
            </div>

            <p className="text-xs text-gray-500 leading-5">
              <Info className="w-3.5 h-3.5 inline mr-1 -mt-0.5" />
              Check the traced margin against the photograph before saving. If it is wrong, recapture —
              a corrected outline can also be drawn from the wound monitor. Take and trend are
              calculated from this area once it is saved.
            </p>

            {pickedNoDate && (
              <label className="block p-3 rounded-xl bg-amber-50 border border-amber-200 text-sm text-amber-900">
                <span className="font-medium">This photograph has no recorded date.</span> Enter the date it was taken —
                the postoperative day is counted from it.
                <input type="date" required max={todayInputValue()} value={takenOn}
                  onChange={(e) => setTakenOn(e.target.value)} data-testid="graft-photo-date"
                  className="mt-2 block w-full sm:w-56 px-3 py-2 rounded-lg border border-amber-300 bg-white" />
              </label>
            )}

            {error && (
              <div role="alert" className="flex items-start gap-2 p-3 rounded-xl bg-red-50 border border-red-200 text-sm text-red-800">
                <AlertTriangle className="w-4 h-4 mt-0.5 shrink-0" /> <span>{error}</span>
              </div>
            )}

            {areaFieldsFor(measurement, trace).visualOnly && (
              <p className="text-xs text-amber-800" data-testid="visual-record-note">
                No scale: saving now keeps the photograph and its date as a visual record with no area. Set the scale above to measure it.
              </p>
            )}

            <div className="flex gap-2">
              <button
                onClick={() => { setStage('capture'); setMeasurement(null); setError(''); }}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl border font-medium text-gray-700 hover:bg-gray-50"
              >
                <RefreshCw className="w-4 h-4" /> Recapture
              </button>
              <button
                onClick={() => void save()}
                disabled={stage === 'saving' || (pickedNoDate && !takenOn)}
                className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-teal-600 text-white font-semibold hover:bg-teal-700 disabled:opacity-60"
              >
                {stage === 'saving' ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                {stage === 'saving' ? 'Saving…' : areaFieldsFor(measurement, trace).visualOnly ? 'Save as a visual record (no area)' : 'Accept and save'}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function Cell({ label, value, ok, hint }: { label: string; value: string; ok?: boolean; hint?: string }) {
  return (
    <div className="rounded-xl border bg-gray-50 p-2.5">
      <p className="text-[11px] text-gray-500 leading-tight">{label}</p>
      <p className="text-base font-bold text-gray-900 tabular-nums">
        {value}
        {ok === true && <CheckCircle2 className="w-3.5 h-3.5 inline ml-1 -mt-0.5 text-green-600" />}
        {ok === false && <AlertTriangle className="w-3.5 h-3.5 inline ml-1 -mt-0.5 text-amber-500" />}
      </p>
      {hint && <p className="text-[10px] text-gray-400 truncate">{hint}</p>}
    </div>
  );
}

export default GraftCaptureFlow;
