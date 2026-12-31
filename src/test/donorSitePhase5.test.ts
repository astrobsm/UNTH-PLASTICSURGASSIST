/**
 * Donor site Phase 5 (owner's brief, section 9): case note, dermatology
 * letter with timeline and photographs, biopsy request, unit audit.
 * Fictional data only.
 */
import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { donorSiteCycles, donorTimelineMarkers } from '../../api/_lib/graftAnalysis.js';
import { buildDonorAudit, causeFromReview } from '../../api/_lib/donorAudit.js';
import { monthsOf } from '../../api/trackers.js';
import { donorReviewEvents } from '../../api/skin-grafts.js';
import { dateOfDay, donorCaseNote, donorDermatologyLetter, donorTimeline, letterPhotos } from '../clinical/donorSite/outputs';

const OP = '2026-01-01';
const DAYS = [14, 21, 35, 49, 63, 84, 105, 126, 150, 175];
const PCTS = [60, 95, 100, 82, 98, 80, 97, 83, 96, 85];
const pts = DAYS.map((day, i) => ({ day, pct: PCTS[i] }));
const cycles = donorSiteCycles(pts);
const markers = donorTimelineMarkers({ cycles, reviews: [{ day: 50, treatments: ['Silicone contact layer'] }], orders: [{ day: 127, kind: 'biopsy', test: 'Donor site biopsy — 3 specimens', resultDay: 140 }] });
const series = DAYS.map((day, i) => ({ assessmentId: i + 1, capturedAt: dateOfDay(OP, day)! + 'T09:00:00Z', day, closurePct: PCTS[i], openAreaCm2: null, imageUrl: i % 3 === 0 ? `/wound-images?ref=r${i}` : null, scaleReliable: true, composition: null })) as any[];
const site: any = {
  id: 5, site_role: 'donor', site_label: 'Left thigh donor site', series, donorCycles: cycles, donorMarkers: markers,
  donorSchedule: { phase: 'open', label: 'weekly while open', nextDue: '2026-07-02', overdue: true, daysOverdue: 8, plan: [], draft: true },
  donorLatestReview: { reviewId: 1, date: '2026-05-10', day: 129, redFlags: [], treatments: ['Silicone contact layer'], steroidStop: '', biopsyTaken: true, histology: 'Awaiting', dif: 'Sent — awaiting the result', patch: 'Not done', recordedBy: 'Dr Test Fictional' },
};
const patient = { name: 'Test Patient Fictional', hospitalNumber: 'TEST-0001' };

describe('timeline and case note', () => {
  it('dates every closure, breakdown, treatment, biopsy and result from the harvest date', () => {
    const t = donorTimeline(OP, cycles, markers);
    expect(t[0]).toBe('2026-01-01 (day 0): harvest');
    expect(t).toContain('2026-01-22 (day 21): closed (on the photograph)');
    expect(t.some((l) => l.startsWith('2026-02-19 (day 49): Breakdown 1'))).toBe(true);
    expect(t.some((l) => l.includes('(day 127): Biopsy sent'))).toBe(true);
    expect(t.some((l) => l.includes('(day 140): Result back'))).toBe(true);
    // Oldest first.
    const days = t.map((l) => Number(/\(day (\d+)\)/.exec(l)![1]));
    expect([...days].sort((a, b) => a - b)).toEqual(days);
  });

  it('the case note carries state, cycles, schedule, review results and open alerts', () => {
    const n = donorCaseNote({ patient, episode: { operation_date: OP }, site, openAlerts: ['Second breakdown of the donor site (POD 84)…'] });
    const all = n.sections.flatMap((s) => s.lines).join('\n');
    expect(n.sections.map((s) => s.heading)).toEqual(['Site', 'Cycles', 'Timeline', 'Review, tests and treatment', 'Open alerts']);
    expect(all).toMatch(/Recurrent breakdown \(cycling\)/);
    expect(all).toMatch(/Breakdowns after closure: 4/);
    expect(all).toMatch(/OVERDUE by 8 days/);
    expect(all).toMatch(/Direct immunofluorescence: Sent — awaiting the result/);
    expect(all).not.toMatch(/Patch test/); // "Not done" is not printed
  });
});

describe('dermatology letter', () => {
  it('asks a question, gives the timeline and lists the chosen photographs', () => {
    const photos = letterPhotos(series).slice(0, 2);
    const l = donorDermatologyLetter({ patient, episode: { operation_date: OP }, site, photos, author: 'Dr Test Fictional', urgent: true });
    expect(l).toMatch(/^REFERRAL TO DERMATOLOGY — URGENT/);
    expect(l).toMatch(/has closed and broken down again 4 times/);
    expect(l).toMatch(/Our question: is there a dermatological cause/);
    expect(l).toMatch(/Timeline:\n {2}- 2026-01-01 \(day 0\): harvest/);
    expect(l).toMatch(/Photographs enclosed:\n {2}- 2026-06-25 \(day 175\), 85% closed\n {2}- 2026-04-16 \(day 105\), 97% closed/);
    expect(l).toMatch(/TEST-0001/);
  });

  it('offers only photographs that exist, newest first', () => {
    expect(letterPhotos(series).map((p) => p.day)).toEqual([175, 105, 49, 14]);
  });
});

describe('unit audit', () => {
  const healedEarly = [{ day: 10, pct: 70 }, { day: 18, pct: 100 }];
  const late = [{ day: 14, pct: 60 }, { day: 30, pct: 100 }];
  const brokeDown = [{ day: 10, pct: 70 }, { day: 20, pct: 100 }, { day: 40, pct: 80 }];

  it('counts sites per month, % healed by day 21 and % with a breakdown, of the measured sites', () => {
    const a = buildDonorAudit({
      months: ['2026-01', '2026-02'],
      sites: [
        { siteId: 1, operationDate: '2026-01-05', points: healedEarly },
        { siteId: 2, operationDate: '2026-01-20', points: late },
        { siteId: 3, operationDate: '2026-02-03', points: brokeDown },
        { siteId: 4, operationDate: '2026-02-10', points: [] },
        { siteId: 5, operationDate: '2025-12-31', points: healedEarly },
      ],
      reviews: [{ siteId: 3, date: '2026-03-01', histology: 'Erosive pustular dermatosis', dif: 'Negative', patch: 'Not done' }],
    });
    expect(a.months[0]).toMatchObject({ month: '2026-01', sites: 2, measured: 2, healedByDay21: 1, healedByDay21Pct: 50, withBreakdown: 0 });
    expect(a.months[1]).toMatchObject({ month: '2026-02', sites: 2, measured: 1, healedByDay21: 1, withBreakdown: 1, withBreakdownPct: 100 });
    expect(a.totals).toMatchObject({ sites: 4, measured: 3, healedByDay21: 2, withBreakdown: 1 });
    expect(a.causes).toEqual([
      { cause: 'Histology: Erosive pustular dermatosis', n: 1 },
      { cause: 'No cause recorded yet', n: 1 }, // site 2; site 4 has no measurement, so it is not counted
    ]);
    expect(JSON.stringify(a)).not.toMatch(/name|hospital/i);
  });

  it('reads a cause from histology, then immunofluorescence, then patch test', () => {
    expect(causeFromReview({ histology: 'Awaiting', dif: 'Positive (immune blistering disease)', patch: '' })).toMatch(/Immune blistering/);
    expect(causeFromReview({ histology: 'Not done', dif: 'Negative', patch: 'Positive (note the product)' })).toMatch(/Contact dermatitis/);
    expect(causeFromReview({ histology: 'Not done', dif: 'Not done', patch: 'Not done' })).toBeNull();
  });

  it('lists the months of the period', () => {
    expect(monthsOf({ from: '2026-11', to: '2027-02' })).toEqual(['2026-11', '2026-12', '2027-01', '2027-02']);
  });

  it('carries histology, immunofluorescence and patch test from signed reviews', () => {
    const ev = donorReviewEvents([{ id: 1, signed_at: '2026-03-01T00:00:00Z', data: { answers: { ds_time: { graft_site_id: 3 }, ds_work: { histology: 'Lichen planus', dif: 'Negative', patch: 'Not done' } } } }], { id: 3 }, { operation_date: OP });
    expect(ev[0]).toMatchObject({ histology: 'Lichen planus', dif: 'Negative', patch: 'Not done' });
  });
});

describe('wiring (source checks)', () => {
  const trackers = readFileSync('api/trackers.js', 'utf8');
  const outputs = readFileSync('src/components/graft/DonorSiteOutputs.tsx', 'utf8');
  const grafts = readFileSync('api/skin-grafts.js', 'utf8');

  it('keeps the donor audit to consultants and administrators, counts only', () => {
    expect(trackers).toMatch(/view === 'donor_audit'\) \{\s*if \(!AUDIT_ROLES\.includes\(auth\.user\?\.role\)\) return res\.status\(403\)/);
    const q = trackers.slice(trackers.indexOf('async function donorAuditView'), trackers.indexOf('async function auditView'));
    expect(q).not.toMatch(/full_name|hospital_number|image_url/);
  });

  it('names the biopsy order so its result raises the donor-site alert, and asks before sending', () => {
    const src = /DONOR_BIOPSY_SOURCE = '([^']+)'/.exec(outputs)![1];
    expect(src.toLowerCase().startsWith('donor site review')).toBe(true);
    expect(grafts).toMatch(/clinical_notes ILIKE 'Donor site review%'/);
    expect(outputs).toMatch(/data-testid="donor-biopsy-confirm"/);
  });

  it('sends nothing automatically: WhatsApp is a link the doctor taps', () => {
    expect(outputs).toMatch(/href=\{whatsAppLetterLink\(letter\)\}/);
  });
});
