/**
 * One saved assessment, reopened: the photograph with its scale line, wound
 * margin and labelled tissue patches redrawn from the saved trace (image
 * pixels, rescaled to whatever size the stored photograph now has), and the
 * per-tissue table recomputed from that trace.
 */
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { drawAnnotation } from './MarginTracer';
import { StoredWoundImage, refFromStoredUrl } from './StoredWoundImage';
import { resolveWoundImageUrl } from '../../services/woundImageSync';
import { PATCH_STYLE, PATCH_TISSUES, computePatchTrace } from '../../services/woundPatchTrace';
import type { WoundAssessment } from '../../services/woundMonitorService';
import { ClaudeWoundReviewButton } from './ClaudeWoundReview';
import type { ReviewPhoto, WoundReviewContext } from '../../services/woundAiReviewService';

const fmt = (v: unknown, d = 2) => (v == null || !Number.isFinite(Number(v)) ? '—' : Number(v).toFixed(d));

export const AssessmentTraceView: React.FC<{
  assessment: WoundAssessment; onClose: () => void;
  /** For "Claude review": the patient, the photographs to offer (this one first) and the wound's context. */
  patientId?: string | number | null; reviewPhotos?: ReviewPhoto[]; reviewContext?: WoundReviewContext;
}> = ({ assessment: a, onClose, patientId, reviewPhotos, reviewContext }) => {
  const trace = a.trace_px && a.trace_px.woundPx?.length >= 3 ? a.trace_px : null;
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [drawn, setDrawn] = useState<'pending' | 'ok' | 'failed'>('pending');

  useEffect(() => {
    if (!trace || !a.image_url) { setDrawn('failed'); return; }
    let live = true;
    (async () => {
      try {
        const ref = refFromStoredUrl(a.image_url);
        const url = ref ? await resolveWoundImageUrl(ref) : a.image_url!;
        if (!url) throw new Error('no image');
        const img = await new Promise<HTMLImageElement>((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = url; });
        if (!live || !canvasRef.current) return;
        const c = canvasRef.current;
        c.width = img.naturalWidth; c.height = img.naturalHeight;
        const ctx = c.getContext('2d')!;
        ctx.drawImage(img, 0, 0);
        // The stored original may have been downscaled on upload.
        const k = img.naturalWidth / (trace.imageWidth || img.naturalWidth);
        drawAnnotation(ctx, k, { cal: trace.calibration.method === 'two_point' ? trace.calibration : {}, woundPx: trace.woundPx, patches: trace.patches }, Math.max(2, img.naturalWidth / 500));
        setDrawn('ok');
      } catch { if (live) setDrawn('failed'); }
    })();
    return () => { live = false; };
  }, [a.image_url, trace]);

  const result = useMemo(() => (trace ? computePatchTrace({ woundPx: trace.woundPx, patches: trace.patches, pixelsPerCm: trace.pixelsPerCm, remainder: trace.remainder }) : null), [trace]);

  return (
    <div className="fixed inset-0 z-[60] bg-black/50 flex items-start sm:items-center justify-center p-3 overflow-y-auto" role="dialog" aria-modal="true">
      <div className="bg-white rounded-2xl w-full max-w-3xl my-4">
        <div className="flex items-center justify-between p-3 border-b">
          <div>
            <div className="font-semibold text-gray-900">Assessment — {a.assessed_at ? new Date(a.assessed_at).toLocaleString() : ''}</div>
            <div className="text-xs text-gray-500">{(a as any).assessed_by_name ? `By ${(a as any).assessed_by_name}` : ''}</div>
          </div>
          <div className="flex items-center gap-2">
            <ClaudeWoundReviewButton patientId={patientId} context={reviewContext}
              photos={reviewPhotos || (a.image_url ? [{ src: a.image_url, captured_at: a.assessed_at || null }] : [])}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium bg-violet-600 hover:bg-violet-700 text-white" />
            <button onClick={onClose} className="p-1.5 rounded hover:bg-gray-100" aria-label="Close"><X className="w-4 h-4" /></button>
          </div>
        </div>
        <div className="p-3 space-y-3">
          {trace && drawn !== 'failed' ? (
            <canvas ref={canvasRef} className="w-full h-auto rounded-lg border" aria-label="Photograph with the saved tracing" />
          ) : (
            <StoredWoundImage src={a.overlay_url || a.image_url} alt="Wound photograph" className="w-full rounded-lg border" />
          )}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-sm">
            <div>Area <b>{fmt(a.area_cm2)} cm²</b></div>
            <div>Perimeter <b>{fmt(a.perimeter_cm)} cm</b></div>
            <div>Length <b>{fmt(a.length_cm)} cm</b></div>
            <div>Width <b>{fmt(a.width_cm)} cm</b></div>
          </div>
          {result ? (
            <table className="w-full text-xs">
              <thead><tr className="text-left text-gray-500"><th>Tissue</th><th className="text-right">Traced cm²</th><th className="text-right">Remainder cm²</th><th className="text-right">Final %</th></tr></thead>
              <tbody>
                {PATCH_TISSUES.map(t => (
                  <tr key={t} className="border-t">
                    <td><span className="inline-block w-2.5 h-2.5 rounded-sm mr-1 align-middle" style={{ background: PATCH_STYLE[t].stroke }} />{PATCH_STYLE[t].label}</td>
                    <td className="text-right">{fmt(result.tissues[t].tracedCm2)}</td>
                    <td className="text-right">{result.tissues[t].remainderCm2 ? fmt(result.tissues[t].remainderCm2) : '—'}</td>
                    <td className="text-right font-medium">{result.tissues[t].finalPct}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <div className="text-xs text-gray-600">
              Granulation {fmt(a.granulation_pct, 0)}% · Slough {fmt(a.slough_pct, 0)}% · Eschar {fmt(a.necrotic_pct, 0)}% · Epithelial {fmt(a.epithelial_pct, 0)}%
              {a.bone_pct != null && <> · Exposed bone {fmt(a.bone_pct, 0)}%</>}
              {a.foreign_body_pct != null && <> · Foreign body {fmt(a.foreign_body_pct, 0)}%</>}
            </div>
          )}
          <div className="text-xs text-gray-600 space-y-0.5">
            {trace && <div>Scale {fmt(trace.pixelsPerCm, 1)} px/cm ({trace.calibration.method === 'two_point' ? `two-point line, ${trace.calibration.cm} cm` : 'detected marker'})</div>}
            {a.exudate_amount && <div>Exudate: {a.exudate_amount}{a.exudate_type ? ` (${a.exudate_type})` : ''}</div>}
            {a.malodour != null && <div>Malodour: {a.malodour ? 'yes' : 'no'}</div>}
            {a.pain_score != null && <div>Pain: {a.pain_score}/10</div>}
            {Array.isArray(a.signs_of_infection) && a.signs_of_infection.length > 0 && <div>Infection signs: {a.signs_of_infection.join(', ')}</div>}
            {a.dressing_type && <div>Dressing: {a.dressing_type}{a.dressing_frequency ? `, ${a.dressing_frequency}` : ''}</div>}
            {a.clinical_description && <div className="whitespace-pre-wrap">{a.clinical_description}</div>}
            {a.notes && <div className="whitespace-pre-wrap text-gray-500">{a.notes}</div>}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AssessmentTraceView;
