/**
 * Donor site Phase 5 (owner's brief, section 9): the words of the printed
 * outputs — the dated timeline, the one-page case note and the referral
 * letter to dermatology. PURE: the PDFs (src/services/donorSitePdf.ts) and
 * the screen only lay these out.
 *
 * Every number comes from the record (photographs, signed reviews, results).
 * Nothing here diagnoses: the letter asks dermatology a question.
 */
import type { DonorCycles, DonorMarker, DonorReviewEvent, DonorSchedule, GraftEpisode, GraftSite, SeriesPoint } from '../../services/skinGraftService';
import { OUR_UNIT } from '../conditions/referrals';

export const DONOR_STATE_LABEL: Record<DonorCycles['state'], string> = {
  no_data: 'No photographs yet', expected: 'Healing within the expected time', delayed: 'Healing slower than expected (open after day 21)',
  non_healing: 'Non-healing (open at day 28 or later)', closed_unconfirmed: 'Closed, durability not yet confirmed', durably_healed: 'Durably healed',
  breakdown: 'Broke down after closing', cycling: 'Recurrent breakdown (cycling)',
};

const DAY = 86400000;
/** The calendar date of a postoperative day, 'YYYY-MM-DD', or null. */
export function dateOfDay(operationDate: string | null | undefined, day: number | null | undefined): string | null {
  if (!operationDate || day == null) return null;
  const t = Date.parse(`${String(operationDate).slice(0, 10)}T00:00:00Z`);
  return Number.isNaN(t) ? null : new Date(t + day * DAY).toISOString().slice(0, 10);
}
const when = (op: string | null | undefined, day: number) => `${dateOfDay(op, day) ?? '?'} (day ${day})`;

/** The donor site's history, one dated line per event, oldest first. */
export function donorTimeline(op: string | null | undefined, c: DonorCycles | null | undefined, markers: DonorMarker[] = []): string[] {
  const ev: { day: number; order: number; text: string }[] = [];
  if (op) ev.push({ day: 0, order: 0, text: `${String(op).slice(0, 10)} (day 0): harvest` });
  for (const x of c?.cycles || []) {
    if (x.closedDay != null) ev.push({ day: x.closedDay, order: 1, text: `${when(op, x.closedDay)}: closed${x.closedSource === 'clinician' ? ' (confirmed by the clinician)' : ' (on the photograph)'}` });
  }
  for (const m of markers) ev.push({ day: m.day, order: m.kind === 'breakdown' ? 2 : 3, text: `${when(op, m.day)}: ${m.label}` });
  return ev.sort((a, b) => a.day - b.day || a.order - b.order).map((e) => e.text);
}

/** The cycle figures in words. */
export function donorCycleLines(c: DonorCycles | null | undefined): string[] {
  if (!c || c.state === 'no_data') return ['No measured photographs yet.'];
  const spells = c.cycles.filter((x) => x.daysClosed != null).map((x) => `${x.daysClosed} days`);
  const trend = c.closedIntervalTrend === 'lengthening' ? 'getting longer (better)' : c.closedIntervalTrend === 'shortening' ? 'getting shorter (worse)' : c.closedIntervalTrend === 'unchanged' ? 'about the same' : null;
  return [
    `State: ${DONOR_STATE_LABEL[c.state]}.`,
    `Breakdowns after closure: ${c.breakdownCount}.`,
    `Closed spells: ${spells.join(', ') || 'none'}${c.longestClosedDays != null ? `; longest ${c.longestClosedDays} days` : ''}${trend ? `; ${trend}` : ''}.`,
    `Peak open area in each cycle: ${c.cycles.map((x) => (x.peakOpenPct == null ? '—' : `${x.peakOpenPct}%`)).join(', ')} of baseline.`,
    `Total days open: ${c.totalDaysOpen}.`,
    ...(c.ignoredForScale ? [`${c.ignoredForScale} photograph(s) without a reliable scale: area not used.`] : []),
  ];
}

/** What the latest signed review recorded about tests and treatment. */
export function donorReviewLines(r: DonorReviewEvent | null | undefined): string[] {
  if (!r) return ['No signed donor site review yet.'];
  const shown = (v?: string) => (v && !/^Not done/.test(v) ? v : null);
  return [
    `Latest signed review: ${r.date ?? '?'}${r.recordedBy ? `, ${r.recordedBy}` : ''}.`,
    ...(r.redFlags.length ? [`Red flags recorded: ${r.redFlags.join('; ')}.`] : []),
    ...(r.biopsyTaken ? ['Biopsy taken.'] : []),
    ...(shown(r.histology) ? [`Histology: ${r.histology}.`] : []),
    ...(shown(r.dif) ? [`Direct immunofluorescence: ${r.dif}.`] : []),
    ...(shown(r.patch) ? [`Patch test: ${r.patch}.`] : []),
    ...(r.treatments.length ? [`Treatment accepted: ${r.treatments.join('; ')}.`] : []),
    ...(r.steroidStop ? [`Topical steroid stop date: ${r.steroidStop}.`] : []),
  ];
}

export interface DonorPatient { name: string; hospitalNumber?: string | null }

export const patientOf = (e: Pick<GraftEpisode, 'patient_name' | 'hospital_number' | 'patient_id'> | null | undefined): DonorPatient => ({
  name: e?.patient_name || (e?.patient_id != null ? `Patient ${e.patient_id}` : 'Patient'),
  hospitalNumber: e?.hospital_number || null,
});

const siteName = (s: Pick<GraftSite, 'site_label' | 'anatomical_location'>) => s.site_label || s.anatomical_location || 'Donor site';

/** The one-page case note: sections of short lines. */
export function donorCaseNote(opts: {
  patient: DonorPatient; episode: Pick<GraftEpisode, 'operation_date' | 'episode_label'>; site: GraftSite; openAlerts?: string[];
}): { title: string; sections: { heading: string; lines: string[] }[] } {
  const { site, episode } = opts;
  const op = episode.operation_date ? String(episode.operation_date).slice(0, 10) : null;
  const sch: DonorSchedule | null | undefined = site.donorSchedule;
  return {
    title: 'Donor site: case note',
    sections: [
      { heading: 'Site', lines: [
        `${siteName(site)}${site.anatomical_location && site.site_label ? ` (${site.anatomical_location})` : ''}; harvested ${op ?? 'date not recorded'}${episode.episode_label ? `; ${episode.episode_label}` : ''}.`,
        ...(sch ? [`Next review: ${sch.nextDue ?? 'schedule complete'}${sch.overdue ? ` — OVERDUE by ${sch.daysOverdue} days` : ''} (${sch.label}).`] : []),
      ] },
      { heading: 'Cycles', lines: donorCycleLines(site.donorCycles) },
      { heading: 'Timeline', lines: donorTimeline(op, site.donorCycles, site.donorMarkers) },
      { heading: 'Review, tests and treatment', lines: donorReviewLines(site.donorLatestReview) },
      ...(opts.openAlerts?.length ? [{ heading: 'Open alerts', lines: opts.openAlerts }] : []),
    ],
  };
}

/** Photographs offered for the letter: those with an image, newest first. */
export const letterPhotos = (series: SeriesPoint[]) => series.filter((p) => p.imageUrl).slice().reverse();
export const LETTER_PHOTO_MAX = 4;

/** Referral letter to dermatology with the timeline and the chosen photographs. DRAFT: edit before sending. */
export function donorDermatologyLetter(opts: {
  patient: DonorPatient; episode: Pick<GraftEpisode, 'operation_date'>; site: GraftSite;
  photos: SeriesPoint[]; author: string; urgent?: boolean;
}): string {
  const { site, patient } = opts;
  const op = opts.episode.operation_date ? String(opts.episode.operation_date).slice(0, 10) : null;
  const c = site.donorCycles;
  const story = !c || c.state === 'no_data' ? 'has not healed as expected'
    : c.breakdownCount >= 2 ? `has closed and broken down again ${c.breakdownCount} times`
    : c.breakdownCount === 1 ? 'closed and then broke down' : 'has not healed as expected';
  const bullet = (xs: string[]) => xs.map((x) => `  - ${x}`);
  return [
    `REFERRAL TO DERMATOLOGY${opts.urgent ? ' — URGENT' : ''}`,
    'To: The consultant, Dermatology',
    `From: ${OUR_UNIT}, UNTH`,
    `Patient: ${patient.name} · Hospital number: ${patient.hospitalNumber || '________'}`,
    '',
    'Dear colleague,',
    '',
    `We would be grateful for your opinion on a split-skin graft donor site (${siteName(site)}), harvested on ${op ?? '________'}, that ${story}.`,
    '',
    'Our question: is there a dermatological cause — immune blistering disease, an inflammatory condition (for example erosive pustular dermatosis, pyoderma gangrenosum, lichen planus or contact dermatitis) or another skin disease — and how would you advise managing it?',
    '',
    'Course of the donor site:',
    ...bullet(donorCycleLines(c)),
    '',
    'Timeline:',
    ...bullet(donorTimeline(op, c, site.donorMarkers)),
    '',
    'Tests and treatment so far:',
    ...bullet(donorReviewLines(site.donorLatestReview)),
    ...(opts.photos.length ? ['', 'Photographs enclosed:', ...bullet(opts.photos.map((p) => `${String(p.capturedAt).slice(0, 10)}${p.day != null ? ` (day ${p.day})` : ''}${p.closurePct != null ? `, ${p.closurePct.toFixed(0)}% closed` : ''}${p.scaleReliable ? '' : ', no scale'}`))] : []),
    '',
    'Thank you for seeing the patient. Please record your review in the notes and let us know your plan.',
    '',
    'Yours sincerely,',
    opts.author,
    OUR_UNIT,
    'Phone: ____________________',
  ].join('\n');
}
