/**
 * Donor site review → Timeline: the link to the donor site on the patient's
 * graft episode (Skin Graft Monitoring), like ScdMonitorLink for the sickle
 * cell ulcer.
 *
 *  - Pick the graft episode and its donor site: the harvest date, days since
 *    the harvest, the breakdowns and the first closure are filled from the
 *    photographs (heal-peel-heal cycles, api/_lib/graftAnalysis.js), shown as
 *    "from the photographs" and editable.
 *  - The cycle summary (breakdowns, closed spells) is shown with a link to
 *    the site on the monitor.
 *  - Once this review is signed, its "clinician records a peel or blister"
 *    and "clinician confirms closed / no dressing" answers join that site's
 *    cycles on the server (api/skin-grafts.js).
 */
import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import toast from 'react-hot-toast';
import { Activity, Camera, Image as ImageIcon, Loader2, Upload } from 'lucide-react';
import { ChoosePatientPhoto, type PickedPhoto } from '../../photos/ChoosePatientPhoto';
import { refFromImageUrl } from '../../../services/woundImageSync';

// The capture flow carries the measuring pipeline: loaded only when used.
const GraftCaptureFlow = lazy(() => import('../../graft/GraftCaptureFlow'));
const TILE = 'flex min-h-[48px] items-center justify-center gap-1.5 rounded-lg border-2 border-indigo-300 bg-white px-2 py-2 text-xs font-semibold text-indigo-800 hover:bg-indigo-50 text-center';
import { skinGraftService, type DonorCycles, type GraftEpisode, type GraftSite } from '../../../services/skinGraftService';

const DAY = 86400000;
const iso = (d: Date) => d.toISOString().slice(0, 10);
const utc = (s: string) => { const d = new Date(s); return Number.isNaN(d.getTime()) ? null : Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()); };

/** Whole days from the harvest date to `now`, or null. */
export function daysSince(harvest: string | null | undefined, now = new Date()): number | null {
  if (!harvest || !/^\d{4}-\d{2}-\d{2}/.test(String(harvest))) return null;
  const a = utc(String(harvest)), b = utc(now.toISOString());
  if (a == null || b == null) return null;
  const d = Math.floor((b - a) / DAY);
  return d >= 0 ? d : null;
}

const podDate = (op: string | null | undefined, day: number | null | undefined) => {
  const a = op ? utc(op) : null;
  return a == null || day == null ? `day ${day}` : `${iso(new Date(a + day * DAY))} (day ${day})`;
};

export const CYCLE_STATE: Record<DonorCycles['state'], string> = {
  no_data: 'No photographs yet', expected: 'Healing within the expected time', delayed: 'Healing slower than expected',
  non_healing: 'Non-healing', closed_unconfirmed: 'Closed — durability not yet confirmed', durably_healed: 'Durably healed',
  breakdown: 'Broke down after closing', cycling: 'Recurrent breakdown (cycling)',
};

/** The timeline answers filled from a donor site's photographs. Editable afterwards. */
export function prefillFromDonorSite(episode: Pick<GraftEpisode, 'id' | 'operation_date' | 'graft_thickness_mm' | 'mesh_ratio'>, site: Pick<GraftSite, 'id' | 'site_label' | 'anatomical_location' | 'donorCycles'>, now = new Date()): Record<string, any> {
  const op = episode.operation_date ? String(episode.operation_date).slice(0, 10) : '';
  const c = site.donorCycles || null;
  const out: Record<string, any> = {
    graft_episode_id: episode.id, graft_site_id: site.id,
    site_detail: site.site_label || site.anatomical_location || '',
  };
  if (op) { out.harvest_date = op; const d = daysSince(op, now); if (d != null) out.day = d; }
  if (episode.graft_thickness_mm != null) out.thickness = `${episode.graft_thickness_mm} mm (graft episode)`;
  if (c) {
    out.n_breakdowns = c.breakdownCount;
    const first = c.cycles.find(x => x.closedDay != null);
    out.first_closed = first ? podDate(op, first.closedDay) : 'never (on the photographs)';
    const lines: string[] = [];
    c.cycles.forEach(x => {
      if (x.closedDay != null) lines.push(`Closed ${podDate(op, x.closedDay)}`);
      if (x.brokeDownDay != null) {
        const b = c.breakdowns.find(y => y.day === x.brokeDownDay);
        lines.push(`Broke down ${podDate(op, x.brokeDownDay)}${b?.clinicianRecorded ? ' — peel / blister recorded by a clinician' : ''}`);
      }
    });
    out.breakdown_dates = lines.join('\n');
  }
  out.photo_prefill = `From the photographs: graft episode ${episode.id}, donor site ${site.site_label || site.id} — check and edit`;
  return out;
}

export const DonorSiteLink: React.FC<{
  patientId: string;
  answers: Record<string, Record<string, any>>;
  readOnly?: boolean;
  onFill: (patch: Record<string, any>) => void;
}> = ({ patientId, answers, readOnly, onFill }) => {
  const t = answers.ds_time || {};
  const [episodes, setEpisodes] = useState<GraftEpisode[] | null>(null);
  const [episodeId, setEpisodeId] = useState<string>(t.graft_episode_id != null ? String(t.graft_episode_id) : '');
  const [detail, setDetail] = useState<{ episode: GraftEpisode; sites: GraftSite[] } | null>(null);
  const [busy, setBusy] = useState(false);
  // Photographing the linked donor site from the review.
  const [capture, setCapture] = useState<null | { initial?: { file: File; picked?: PickedPhoto | null } }>(null);
  const [reload, setReload] = useState(0);
  const uploadRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    skinGraftService.episodesFor(patientId).then(r => setEpisodes(Array.isArray(r?.episodes) ? r.episodes : [])).catch(() => setEpisodes([]));
  }, [patientId]);

  useEffect(() => {
    if (!episodeId) { setDetail(null); return; }
    setBusy(true);
    skinGraftService.episode(episodeId)
      .then(r => setDetail(r?.episode ? { episode: r.episode, sites: (r.sites || []).filter(s => s.site_role === 'donor') } : null))
      .catch(() => setDetail(null))
      .finally(() => setBusy(false));
  }, [episodeId, reload]);

  const site = detail?.sites.find(s => String(s.id) === String(t.graft_site_id)) || null;
  const c = site?.donorCycles || null;
  const days = daysSince(t.harvest_date);

  const pickSite = (id: string) => {
    const s = detail?.sites.find(x => String(x.id) === id);
    if (!s || !detail) return;
    onFill(prefillFromDonorSite(detail.episode, s));
    toast.success('Filled from the photographs — check and edit them');
  };

  return (
    <div className="mb-3 rounded-lg border border-indigo-200 bg-indigo-50/60 p-3 space-y-2 min-w-0" data-testid="donor-site-link">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm font-semibold text-indigo-900 flex items-center gap-1.5"><Activity className="w-4 h-4" /> Graft episode and donor site</p>
        {t.graft_episode_id != null && (
          <a href={`/skin-grafts/${t.graft_episode_id}`} target="_blank" rel="noopener noreferrer" className="text-xs text-indigo-700 underline">Open the donor site on the monitor (new tab)</a>
        )}
      </div>
      {episodes === null ? <Loader2 className="w-4 h-4 animate-spin text-indigo-600" /> : episodes.length === 0 ? (
        <p className="text-xs text-indigo-900">No graft episode on this patient's record — enter the timeline by hand.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          <label className="block text-xs text-indigo-900 min-w-0">Graft episode
            <select disabled={readOnly || busy} value={episodeId} onChange={e => setEpisodeId(e.target.value)} className="mt-1 w-full rounded-lg border border-indigo-200 px-2 py-1.5 text-sm bg-white">
              <option value="">Choose the episode…</option>
              {episodes.map(e => <option key={e.id} value={String(e.id)}>{e.episode_label || 'Skin graft'}{e.operation_date ? ` · ${String(e.operation_date).slice(0, 10)}` : ''}</option>)}
            </select>
          </label>
          {detail && (
            <label className="block text-xs text-indigo-900 min-w-0">Donor site
              <select disabled={readOnly || busy || !detail.sites.length} value={t.graft_site_id != null ? String(t.graft_site_id) : ''} onChange={e => e.target.value && pickSite(e.target.value)} className="mt-1 w-full rounded-lg border border-indigo-200 px-2 py-1.5 text-sm bg-white">
                <option value="">{detail.sites.length ? 'Choose the donor site…' : 'No donor site on this episode'}</option>
                {detail.sites.map(s => <option key={s.id} value={String(s.id)}>{s.site_label || s.anatomical_location || `Site ${s.id}`}</option>)}
              </select>
            </label>
          )}
        </div>
      )}
      {t.photo_prefill && <p className="text-[11px] text-indigo-800" data-testid="donor-prefill-note">{t.photo_prefill}</p>}
      {c && (
        <div className="text-xs rounded border border-indigo-200 bg-white p-2 space-y-0.5" data-testid="donor-cycle-link-summary">
          <p className="font-semibold">{CYCLE_STATE[c.state]} · {c.breakdownCount} breakdown{c.breakdownCount === 1 ? '' : 's'}</p>
          <p>Closed spells: {c.cycles.filter(x => x.daysClosed != null).map(x => `${x.daysClosed} d`).join(', ') || 'none'}{c.longestClosedDays != null ? ` · longest ${c.longestClosedDays} d` : ''} · total days open {c.totalDaysOpen}</p>
          {c.draft && <p className="italic text-gray-600">Draft thresholds: awaiting consultant approval.</p>}
        </div>
      )}
      {!readOnly && site && (
        <div className="space-y-1" data-testid="donor-photo-choices">
          <p className="text-xs font-semibold text-indigo-900">Photograph this donor site</p>
          <div className="grid grid-cols-3 gap-1.5">
            <button type="button" className={TILE} onClick={() => setCapture({})} data-testid="donor-take-photo">
              <Camera className="w-4 h-4 shrink-0" /> Take photo
            </button>
            <button type="button" className={TILE} onClick={() => uploadRef.current?.click()} data-testid="donor-upload-photo">
              <Upload className="w-4 h-4 shrink-0" /> Upload
            </button>
            <ChoosePatientPhoto patientId={patientId} woundId={Number(site.wound_id)} className={TILE} testId="donor-patient-photo"
              preferBodySite={site.anatomical_location || site.site_label || null}
              measuredRefs={(site.series || []).map(p => refFromImageUrl(p.imageUrl)).filter((r): r is string => !!r)}
              onPick={(p) => setCapture({ initial: { file: p.file, picked: p } })}>
              <ImageIcon className="w-4 h-4 shrink-0" /> Patient&apos;s photos
            </ChoosePatientPhoto>
          </div>
          <input ref={uploadRef} type="file" accept="image/*" className="sr-only" tabIndex={-1} aria-hidden
            onChange={e => { const f = e.target.files?.[0]; if (f) setCapture({ initial: { file: f } }); e.target.value = ''; }} />
          <p className="text-[11px] text-indigo-800">Measured on the donor site&apos;s timeline (quality check, scale, your tracing). Saved photos update the cycles above.</p>
        </div>
      )}
      {capture && site && (
        <Suspense fallback={<Loader2 className="w-4 h-4 animate-spin text-indigo-600" />}>
          <GraftCaptureFlow site={site} patientId={patientId} initial={capture.initial ?? null}
            onClose={() => setCapture(null)}
            onSaved={() => { setReload(n => n + 1); toast.success('Photograph saved to the donor site'); }} />
        </Suspense>
      )}
      {!readOnly && days != null && Number(t.day) !== days && (
        <button type="button" onClick={() => onFill({ day: days })} className="text-xs px-2.5 py-1 rounded border border-indigo-300 text-indigo-800 bg-white" data-testid="donor-days-from-date">
          Set days since the harvest to {days} (from the harvest date)
        </button>
      )}
    </div>
  );
};

export default DonorSiteLink;
