/**
 * Sickle cell ulcer review → Measurements: the link to the WoundProgress
 * Monitor, so the review and the healing curve are one measurement series.
 *
 *  - Pick the tracked ulcer: the first and the previous length × width and
 *    the weeks since the first measurement are filled from its timeline.
 *  - Not tracked yet: start tracking it (wound type "Sickle cell ulcer").
 *  - Record today's measurement on the monitor, once per review.
 *
 * The protocol compares length × width, so the history is read as length ×
 * width; an assessment without both dimensions falls back to its recorded
 * area and says so.
 */
import React, { useCallback, useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { Activity, Loader2, Plus } from 'lucide-react';
import { addAssessment, createWound, getWoundTimeline, listWounds, type Wound, type WoundAssessment } from '../../../services/woundMonitorService';
import { ulcerArea } from '../../../clinical/scdUlcer/rules';

const SCD_TYPE = 'Sickle cell ulcer';

export interface MonitorPoint { at: string; lw: number | null; area: number | null; usedArea: boolean }

/** Each assessment as length × width (the protocol's method), oldest first. */
export function monitorSeries(rows: WoundAssessment[]): MonitorPoint[] {
  return rows
    .filter(r => !r.no_wound_detected)
    .map(r => {
      const lw = ulcerArea(r.length_cm, r.width_cm);
      const area = r.area_cm2 != null && Number(r.area_cm2) > 0 ? Number(r.area_cm2) : null;
      return { at: String(r.assessed_at || r.created_at || ''), lw: lw ?? area, area, usedArea: lw == null && area != null };
    })
    .filter(p => p.lw != null && p.at)
    .sort((a, b) => a.at.localeCompare(b.at));
}

/** First and previous measurements, and weeks since the first, as answers. */
export function answersFromSeries(series: MonitorPoint[], now = new Date()): Record<string, any> {
  if (!series.length) return {};
  const first = series[0], prev = series[series.length - 1];
  const weeks = Math.round(((now.getTime() - new Date(first.at).getTime()) / (7 * 86400000)) * 10) / 10;
  return { baseline_area: first.lw, prev_area: prev.lw, weeks_since_first: weeks >= 0 ? weeks : null };
}

export const ScdMonitorLink: React.FC<{
  patientId: string;
  answers: Record<string, Record<string, any>>;
  readOnly?: boolean;
  onFill: (measure: Record<string, any>) => void;
}> = ({ patientId, answers, readOnly, onFill }) => {
  const measure = answers.measure || {};
  const [wounds, setWounds] = useState<Wound[] | null>(null);
  const [busy, setBusy] = useState(false);
  const [series, setSeries] = useState<MonitorPoint[]>([]);
  const woundId = measure.monitor_wound_id ?? null;

  const load = useCallback(async () => {
    try { setWounds(await listWounds(patientId)); } catch { setWounds([]); }
  }, [patientId]);
  useEffect(() => { void load(); }, [load]);

  const pick = async (id: string | number) => {
    setBusy(true);
    try {
      const s = monitorSeries(await getWoundTimeline(id));
      setSeries(s);
      onFill({ monitor_wound_id: id, ...answersFromSeries(s) });
      toast.success(s.length ? `Filled from ${s.length} monitor measurement(s) — check them` : 'Linked. No measurement on the monitor yet — today\'s becomes the first');
    } finally { setBusy(false); }
  };

  useEffect(() => {
    if (woundId == null || series.length) return;
    getWoundTimeline(woundId).then(r => setSeries(monitorSeries(r))).catch(() => undefined);
  }, [woundId]); // eslint-disable-line react-hooks/exhaustive-deps

  const track = async () => {
    setBusy(true);
    try {
      const w = answers.wound_hx || {};
      const created = await createWound({
        patient_id: patientId, label: [SCD_TYPE, w.side, w.site].filter(Boolean).join(' — '),
        wound_type: SCD_TYPE, anatomical_location: w.site, body_side: w.side,
        date_first_seen: new Date().toISOString().slice(0, 10), status: 'active',
      });
      await load();
      if (created?.id != null) onFill({ monitor_wound_id: created.id });
      toast.success('This ulcer is now tracked on the WoundProgress Monitor');
    } catch (e: any) {
      toast.error(String(e?.message || 'Could not start tracking'));
    } finally { setBusy(false); }
  };

  const lw = ulcerArea(measure.length, measure.width);
  const record = async () => {
    if (woundId == null || lw == null) return;
    setBusy(true);
    try {
      const bed = answers.bed || {}, perf = answers.perfusion || {};
      const traced = Number(measure.area) > 0 ? Number(measure.area) : null;
      const num = (v: any) => (v === '' || v == null || !Number.isFinite(Number(v)) ? null : Number(v));
      await addAssessment({
        wound_id: woundId, patient_id: patientId,
        length_cm: num(measure.length), width_cm: num(measure.width), depth_cm: num(measure.depth),
        // A traced area when there is one; otherwise the protocol's length × width, said so in the note.
        area_cm2: traced ?? lw,
        granulation_pct: num(bed.granulation), slough_pct: num(bed.slough), necrotic_pct: num(bed.necrosis), epithelial_pct: num(bed.epithelial),
        tissue_source: [bed.granulation, bed.slough, bed.necrosis, bed.epithelial].some(v => num(v) != null) ? 'clinician' : 'none',
        exudate_amount: bed.exudate_amt, exudate_type: bed.exudate_type, pain_score: num(perf.pain_rest),
        overlay_url: measure.trace_overlay || undefined, image_url: measure.trace_original || undefined,
        notes: `From the sickle cell ulcer review. ${traced ? `Traced area ${traced} cm²` : `Area entered as length × width (${lw} cm²)`}.`,
      });
      onFill({ monitor_recorded_at: new Date().toISOString(), monitor_recorded_lw: lw });
      toast.success('Today\'s measurement recorded on the WoundProgress Monitor');
    } catch (e: any) {
      toast.error(String(e?.message || 'Could not record the measurement'));
    } finally { setBusy(false); }
  };

  const scd = (wounds || []).filter(w => w.status !== 'archived');
  const recordedSame = measure.monitor_recorded_at && Number(measure.monitor_recorded_lw) === lw;

  return (
    <div className="mb-3 rounded-lg border border-indigo-200 bg-indigo-50/60 p-3 space-y-2" data-testid="scd-monitor-link">
      <div className="flex items-center justify-between gap-2">
        <p className="text-sm font-semibold text-indigo-900 flex items-center gap-1.5"><Activity className="w-4 h-4" /> WoundProgress Monitor</p>
        <a href="/wound-monitor" target="_blank" rel="noopener noreferrer" className="text-xs text-indigo-700 underline">Open the monitor (new tab, keeps this review)</a>
      </div>
      {wounds === null ? <Loader2 className="w-4 h-4 animate-spin text-indigo-600" /> : (
        <>
          {scd.length > 0 && (
            <label className="block text-xs text-indigo-900">Tracked ulcer
              <select disabled={readOnly || busy} value={woundId ?? ''} onChange={e => e.target.value && pick(e.target.value)}
                className="mt-1 w-full rounded-lg border border-indigo-200 px-2 py-1.5 text-sm bg-white">
                <option value="">Choose the ulcer this review measures…</option>
                {scd.map(w => <option key={String(w.id)} value={String(w.id)}>{w.label || w.wound_type || 'Wound'}{w.latest_area_cm2 != null ? ` · ${Number(w.latest_area_cm2).toFixed(1)} cm²` : ''}{w.assessment_count ? ` · ${w.assessment_count} measurement(s)` : ''}</option>)}
              </select>
            </label>
          )}
          {!readOnly && woundId == null && (
            <button type="button" onClick={track} disabled={busy} className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs rounded-lg border border-indigo-300 text-indigo-800 bg-white">
              <Plus className="w-3.5 h-3.5" /> {scd.length ? 'Not listed — track this ulcer' : 'Track this ulcer on the monitor'}
            </button>
          )}
          {series.length > 0 && (
            <div className="overflow-x-auto">
              <table className="text-xs w-full">
                <thead className="text-indigo-900"><tr><th className="text-left pr-3">Date</th><th className="text-left pr-3">L × W (cm²)</th><th className="text-left">% change from first</th></tr></thead>
                <tbody>
                  {series.map((p, i) => (
                    <tr key={i}><td className="pr-3">{new Date(p.at).toLocaleDateString()}</td><td className="pr-3">{p.lw}{p.usedArea ? ' (recorded area)' : ''}</td>
                      <td>{i === 0 ? 'first' : `${Math.round(((series[0].lw! - p.lw!) / series[0].lw!) * 100)}% ${p.lw! <= series[0].lw! ? 'smaller' : 'larger'}`}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          {!readOnly && woundId != null && (
            <button type="button" onClick={record} disabled={busy || lw == null || !!recordedSame}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs rounded-lg bg-indigo-600 text-white disabled:opacity-50">
              {busy ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Activity className="w-3.5 h-3.5" />}
              {recordedSame ? 'Today\'s measurement is on the monitor' : lw == null ? 'Enter length and width to record on the monitor' : `Record today's ${lw} cm² on the monitor`}
            </button>
          )}
        </>
      )}
    </div>
  );
};

export default ScdMonitorLink;
