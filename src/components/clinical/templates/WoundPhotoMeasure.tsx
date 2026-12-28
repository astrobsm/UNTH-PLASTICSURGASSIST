/**
 * Wound care review → Measurements: measure the wound from a photograph with
 * the Wound Monitor's own tool (TraceCapture: photograph, set the scale, trace
 * the margin and tissue patches). Length, width, traced area and the tissue
 * percentages are filled in for the clinician to check; depth stays manual —
 * a photograph cannot show it. The annotated photograph is kept with the
 * review so the measurement can be checked later.
 */
import React, { Suspense, lazy, useState } from 'react';
import { Loader2, Ruler, X } from 'lucide-react';
import type { TraceApplied } from '../../wound/TraceCapture';
import { StoredWoundImage } from '../../wound/StoredWoundImage';
import { ClaudeWoundReviewButton } from '../../wound/ClaudeWoundReview';

const TraceCapture = lazy(() => import('../../wound/TraceCapture'));

/** What a trace fills in: the Measurements answers and the tissue (TIME) answers. */
export function answersFromTrace(a: TraceApplied): { measure: Record<string, any>; bed: Record<string, any> | null } {
  const { result, trace } = a.out;
  const r1 = (x: number) => Math.round(x * 10) / 10;
  const measure: Record<string, any> = {
    length: r1(result.margin.lengthCm),
    width: r1(result.margin.widthCm),
    area: r1(result.margin.areaCm2),
    photo: 'Yes',
    trace_perimeter: r1(result.margin.perimeterCm),
    trace_scale: `${trace.pixelsPerCm.toFixed(1)} px/cm, ${trace.calibration.method === 'two_point' ? `two-point line of ${trace.calibration.cm} cm` : 'detected marker'}`,
    trace_overlay: a.overlayRef ? `/wound-images?ref=${a.overlayRef}` : null,
    trace_original: a.originalRef ? `/wound-images?ref=${a.originalRef}` : null,
    trace_at: new Date().toISOString(),
  };
  const traced = trace.patches.length > 0 || (!!trace.remainder && trace.remainder !== 'unassigned');
  const bed = traced ? {
    granulation: r1(result.tissues.granulation.finalPct),
    slough: r1(result.tissues.slough.finalPct),
    necrosis: r1(result.tissues.necrotic.finalPct),
    epithelial: r1(result.tissues.epithelial.finalPct),
  } : null;
  return { measure, bed };
}

export const WoundPhotoMeasure: React.FC<{
  patientId: string;
  /** The Measurements answers (to show the last trace). */
  measure: Record<string, any>;
  readOnly?: boolean;
  onApply: (filled: { measure: Record<string, any>; bed: Record<string, any> | null }) => void;
}> = ({ patientId, measure, readOnly, onApply }) => {
  const [open, setOpen] = useState(false);
  const pid = Number(patientId);
  const hasTrace = !!measure?.trace_at;

  return (
    <div className="mb-3 rounded-lg border border-teal-200 bg-teal-50/60 p-3" data-testid="wound-photo-measure">
      {hasTrace && (
        <div className="flex gap-3 items-start mb-2">
          {measure.trace_overlay && (
            <StoredWoundImage src={measure.trace_overlay} alt="The wound photograph with the scale line and traced margin"
              className="w-28 h-28 object-cover rounded border border-teal-200 bg-white" />
          )}
          <p className="text-xs text-teal-900" data-testid="wound-trace-summary">
            Measured from a photograph: {measure.length} × {measure.width} cm, area {measure.area} cm²
            {measure.trace_perimeter ? `, perimeter ${measure.trace_perimeter} cm` : ''}.
            <br />Scale {measure.trace_scale}. {new Date(measure.trace_at).toLocaleString()}.
            <br />Length is the longest dimension and width the widest at right angles to it, as in the Wound Monitor.
            Depth is not measured from a photograph — enter it below.
          </p>
        </div>
      )}
      {hasTrace && (measure.trace_original || measure.trace_overlay) && (
        <div className="mb-2">
          <ClaudeWoundReviewButton patientId={patientId}
            photos={[{ src: measure.trace_original || measure.trace_overlay, captured_at: measure.trace_at || null }]}
            context={{ size_from_photograph: `${measure.length} × ${measure.width} cm, area ${measure.area} cm²` }} />
        </div>
      )}
      {!readOnly && !open && (
        <button type="button" onClick={() => setOpen(true)}
          className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-teal-600 text-white text-sm font-medium hover:bg-teal-700">
          <Ruler className="w-4 h-4" /> {hasTrace ? 'Measure again from a photograph' : 'Measure from a photograph'}
        </button>
      )}
      {!readOnly && !open && !hasTrace && (
        <p className="text-[11px] text-teal-900 mt-1.5">
          As in the Wound Monitor: photograph the wound with a ruler or the printed marker beside it (or choose one of the patient&apos;s photographs), set the scale, and trace the edge.
          Length, width, area and the tissue percentages are filled in for you to check.
        </p>
      )}
      {open && (
        <div className="rounded-lg bg-white border border-gray-200 p-2">
          <div className="flex justify-end">
            <button type="button" onClick={() => setOpen(false)} className="p-1 text-gray-500 hover:text-gray-800" aria-label="Close the measuring tool"><X className="w-4 h-4" /></button>
          </div>
          <Suspense fallback={<Loader2 className="w-5 h-5 animate-spin text-teal-600" />}>
            <TraceCapture woundId={null} patientId={Number.isFinite(pid) ? pid : null} saved={null} pickFromRecord
              onApplied={(a) => { onApply(answersFromTrace(a)); setOpen(false); }} />
          </Suspense>
        </div>
      )}
    </div>
  );
};

export default WoundPhotoMeasure;
