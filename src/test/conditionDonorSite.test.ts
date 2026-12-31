/**
 * Donor site review (the 23rd condition review) — owner's brief sections 5
 * and 6, 31 Dec 2026. Synthetic answers only; no real patient.
 */
import 'fake-indexeddb/auto';
import { describe, expect, it } from 'vitest';
import { CONDITIONS, CONDITION_BY_ID } from '../clinical/conditions';
import { DONOR_SITE_DEF, DONOR_SITE_ID, DS, EXCL_OPTIONS, donorFindings } from '../clinical/conditions/donorSite';
import { PATTERNS, RED_FLAGS, SPECIMEN_CHECKLIST, differential, steroidGate, BASIS_TAGS, DONOR_SITE_REFS } from '../clinical/donorSite/rules';
import { buildPlan, buildTemplate, templateFlags } from '../clinical/templates/engine';
import { SELECT_TESTS } from '../clinical/templates/fieldRequests';
import type { Answers } from '../clinical/templates/types';
import { prefillFromDonorSite, daysSince } from '../components/clinical/templates/DonorSiteLink';
import { reviewFindingPoints } from '../../api/skin-grafts.js';
import { donorSiteCycles } from '../../api/_lib/graftAnalysis.js';

const t = () => buildTemplate('condition_review', DONOR_SITE_ID, { ageYears: 45 });
const base = (): Answers => ({
  [DS.red]: { emergency: ['None'] },
  [DS.time]: { review: 'First review of this donor site', harvest_date: '2026-11-21', day: 40, site: 'Thigh — anterior / lateral', side: 'Right', prev_harvest: 'No — first harvest', n_breakdowns: 0, open_wk: 2, trajectory: 'Getting smaller' },
  [DS.pattern]: { pattern: [PATTERNS.never_closed], extent: 'Confined to the donor rectangle', elsewhere: ['None'] },
  [DS.pt]: { dm: 'No', genotype: 'AA', hiv: 'Negative', allergies: 'None known', access: 'Can get and afford them' },
  measure: { length: 4, width: 3 },
  bed: { granulation: 80, slough: 10, necrosis: 0, exudate_amt: 'Light', edge: 'Advancing / attached', periwound: ['Healthy'] },
  infection: { local_covert: ['None'], local_overt: ['None'], spreading: ['None'], systemic: ['None'] },
  [DS.exam]: { pain: 3, itch: 0, stability: 'Not yet closed', peel_today: 'No', closed: 'No — open areas', dressing_needed: 'Yes' },
  [DS.products]: { removal: 'Painless', asked: 'Yes' },
});
const set = (a: Answers, s: string, v: Record<string, any>): Answers => ({ ...a, [s]: { ...(a[s] || {}), ...v } });
const planText = (a: Answers) => buildPlan(t(), a).map(l => l.text);
const flagText = (a: Answers) => templateFlags(t(), a).map(f => f.text);
const ALL_EXCLUDED = { ex_infection: 'Excluded', ex_mycobacterial: 'Excluded', ex_fungal: 'Excluded', ex_herpes: 'Excluded', ex_malignancy: 'Excluded' };

describe('registration and draft status', () => {
  it('is the 23rd condition review, registered and buildable at every age', () => {
    expect(CONDITIONS).toHaveLength(23);
    expect(CONDITIONS[22].id).toBe(DONOR_SITE_ID);
    expect(CONDITION_BY_ID[DONOR_SITE_ID]).toBe(DONOR_SITE_DEF);
    for (const age of [null, 3, 16, 45, 80]) expect(() => buildTemplate('condition_review', DONOR_SITE_ID, { ageYears: age })).not.toThrow();
  });
  it('is DRAFT: not confirmed by the owner', () => {
    expect(DONOR_SITE_DEF.confirmed).toBeUndefined();
  });
  it('keeps the brief order: red flags, timeline, pattern, patient, examination, products', () => {
    const ids = t().sections.map(s => s.id);
    const order = [DS.red, DS.time, DS.pattern, DS.pt, 'measure', DS.exam, DS.products, DS.work].map(i => ids.indexOf(i));
    expect(order.every(i => i >= 0)).toBe(true);
    expect([...order].sort((x, y) => x - y)).toEqual(order);
  });
  it('lists every reference from the brief, unverified ones marked', () => {
    expect(DONOR_SITE_REFS).toHaveLength(20);
    expect(DONOR_SITE_DEF.references.filter(r => /not yet verified/.test(r)).length).toBe(DONOR_SITE_REFS.filter(r => !r.verified).length);
  });
});

describe('A. red flags escalate', () => {
  it('every red flag raises an urgent same-day alert', () => {
    for (const v of Object.values(RED_FLAGS)) {
      const f = templateFlags(t(), set(base(), DS.red, { emergency: [v] })).filter(x => x.severity === 'urgent');
      expect(f.length, v).toBeGreaterThan(0);
    }
    expect(flagText(set(base(), DS.red, { emergency: [RED_FLAGS.spreading] })).some(x => /same-day senior review/.test(x))).toBe(true);
  });
  it('a growing lump asks for an urgent biopsy, not only escalation', () => {
    expect(flagText(set(base(), DS.red, { emergency: [RED_FLAGS.lump] })).some(x => /URGENT biopsy/.test(x))).toBe(true);
  });
});

describe('biopsy (tier 3)', () => {
  it('a nodule on day 40 gives the urgent biopsy prompt (not only after years)', () => {
    const a = set(set(base(), DS.pattern, { pattern: [PATTERNS.nodule] }), DS.time, { day: 40, open_wk: 1 });
    expect(flagText(a).some(x => /Nodule .*URGENT biopsy/.test(x))).toBe(true);
    const line = buildPlan(t(), a).find(l => /URGENT biopsy/.test(l.text))!;
    expect(line.priority).toBe('urgent');
    expect(line.include).toBe(true);
  });
  const biopsyLine = (a: Answers) => planText(a).find(x => /Biopsy \(tier 3\)|URGENT biopsy \(tier 3\)/.test(x));
  it('open 6 weeks or more', () => {
    expect(biopsyLine(set(base(), DS.time, { open_wk: 5 }))).toBeUndefined();
    expect(biopsyLine(set(base(), DS.time, { open_wk: 6 }))).toMatch(/open 6 weeks/);
  });
  it('2 or more breakdowns', () => {
    expect(biopsyLine(set(base(), DS.time, { n_breakdowns: 1 }))).toBeUndefined();
    expect(biopsyLine(set(base(), DS.time, { n_breakdowns: 2 }))).toMatch(/2 breakdowns/);
  });
  it('earlier for a blister or a pustule', () => {
    expect(biopsyLine(set(base(), DS.pattern, { pattern: [PATTERNS.blister] }))).toMatch(/blisters/);
    expect(biopsyLine(set(base(), DS.pattern, { pattern: [PATTERNS.pustule] }))).toMatch(/pustules/);
  });
  it('the specimen checklist never puts the immunofluorescence specimen in formalin', () => {
    const dif = SPECIMEN_CHECKLIST.find(s => /immunofluorescence/i.test(s))!;
    expect(dif).toMatch(/Michel/i);
    expect(dif).toMatch(/NEVER formalin/);
    expect(dif.replace(/NEVER formalin/, '')).not.toMatch(/formalin/i);
    const req = SELECT_TESTS['biopsy|Donor site biopsy (3 specimens)'];
    expect(req.category).toBe('histopathology');
    expect(req.checklist).toEqual(SPECIMEN_CHECKLIST);
  });
});

describe('investigations by tier', () => {
  const tier2 = (a: Answers) => planText(a).filter(x => x.startsWith('Tier 2'));
  it('tier 2 from day 28', () => {
    expect(tier2(set(base(), DS.time, { day: 27 }))).toEqual([]);
    expect(tier2(set(base(), DS.time, { day: 28 })).length).toBeGreaterThan(0);
  });
  it('tier 2 after any breakdown, even early', () => {
    expect(tier2(set(base(), DS.time, { day: 20, n_breakdowns: 1 })).length).toBeGreaterThan(0);
  });
  it('a swab only with signs of infection or a stall', () => {
    const swab = (a: Answers) => planText(a).some(x => /wound swab/i.test(x));
    expect(swab(base())).toBe(false);
    expect(swab(set(base(), 'infection', { local_overt: ['Purulent discharge'] }))).toBe(true);
    expect(swab(set(base(), DS.time, { trajectory: 'No change (stalled)' }))).toBe(true);
  });
  it('tier 1 includes the HbA1c caveat', () => {
    expect(planText(base()).some(x => /HbA1c can mislead in sickle cell disease, anaemia or after a recent transfusion/.test(x))).toBe(true);
  });
});

describe('the topical steroid safety gate', () => {
  const hyper = () => set(base(), DS.pattern, { pattern: [PATTERNS.hypergranulation] });
  const steroidOffered = (a: Answers) => planText(a).some(x => /course of topical corticosteroid —/.test(x));
  it('stays blocked until every one of the five exclusions is recorded', () => {
    const keys = Object.keys(ALL_EXCLUDED);
    for (let i = 0; i < keys.length; i++) {
      const partial = Object.fromEntries(keys.map((k, j) => [k, j === i ? EXCL_OPTIONS[0] : 'Excluded']));
      const a = set(hyper(), DS.work, { ...partial, steroid_stop: '2027-01-07', steroid_review: '2027-01-07' });
      expect(steroidOffered(a), keys[i]).toBe(false);
      expect(steroidGate(donorFindings(a)).allowed).toBe(false);
    }
  });
  it('needs a stop date and a review date as well', () => {
    expect(steroidOffered(set(hyper(), DS.work, { ...ALL_EXCLUDED }))).toBe(false);
    expect(steroidOffered(set(hyper(), DS.work, { ...ALL_EXCLUDED, steroid_stop: '2027-01-07' }))).toBe(false);
    const ok = set(hyper(), DS.work, { ...ALL_EXCLUDED, steroid_stop: '2027-01-07', steroid_review: '2027-01-05' });
    expect(steroidOffered(ok)).toBe(true);
    const line = buildPlan(t(), ok).find(l => /course of topical corticosteroid/.test(l.text))!;
    expect(line.text).toMatch(/skin thinning/);
    expect(line.text).toMatch(/stop 2027-01-07, review 2027-01-05/);
  });
  it('says plainly what blocks it, and warns', () => {
    expect(planText(hyper()).some(x => /Topical corticosteroid NOT offered yet/.test(x))).toBe(true);
    expect(flagText(hyper()).some(x => /Topical corticosteroid blocked/.test(x))).toBe(true);
  });
});

describe('treatment ladder safety', () => {
  it('no debridement suggested when pyoderma is suspected', () => {
    const a = set(set(set(base(), DS.pattern, { pattern: [PATTERNS.pg_edge] }), 'infection', { local_overt: ['Purulent discharge'] }), DS.time, { open_wk: 10 });
    const lines = planText(a).filter(x => /debrid|remove slough/i.test(x));
    expect(lines.length).toBeGreaterThan(0);
    for (const l of lines) expect(l, l).toMatch(/NO debridement|no debridement/);
    expect(flagText(a).some(x => /NO debridement/.test(x))).toBe(true);
  });
  it('occlusive hydrocolloid is not suggested on an infected site', () => {
    const clean = planText(base());
    expect(clean.some(x => /hydrocolloid has the most consistent/.test(x))).toBe(true);
    const inf = planText(set(base(), 'infection', { local_overt: ['Purulent discharge'] }));
    expect(inf.some(x => /hydrocolloid has the most consistent/.test(x))).toBe(false);
    expect(inf.some(x => /Do NOT use occlusive hydrocolloid/.test(x))).toBe(true);
  });
  it('ladder lines start unticked for the clinician to accept, edit or reject', () => {
    const plan = buildPlan(t(), base());
    const ladder = plan.filter(l => /^Step [012]/.test(l.text));
    expect(ladder.length).toBeGreaterThan(3);
    for (const l of ladder) { expect(l.include, l.text).toBe(false); expect(l.accept).toBe(true); }
  });
});

describe('differential engine', () => {
  it('each cause has supporting, against, missing and next test, and no percentage', () => {
    const a = set(set(base(), DS.pattern, { pattern: [PATTERNS.peel, PATTERNS.blister] }), DS.time, { n_breakdowns: 2 });
    const rows = differential(donorFindings(a, 45));
    expect(rows.map(r => r.id)).toEqual(['fragile', 'inflammatory', 'autoimmune', 'infection', 'harvest', 'perfusion', 'systemic', 'malignancy', 'behavioural']);
    for (const r of rows) {
      expect(Array.isArray(r.supporting) && Array.isArray(r.against) && Array.isArray(r.missing)).toBe(true);
      expect(r.nextTest.length).toBeGreaterThan(3);
      expect(BASIS_TAGS).toContain(r.tag);
      expect(JSON.stringify(r)).not.toMatch(/\d\s*%/);
    }
    const fragile = rows.find(r => r.id === 'fragile')!;
    expect(fragile.supporting.join(' ')).toMatch(/Confined to the donor site/);
    expect(fragile.missing.join(' ')).toMatch(/Immunofluorescence/);
    expect(DONOR_SITE_DEF.diagnosis(a)).not.toMatch(/%/);
  });
});

describe('tags', () => {
  it('every rule line and alert of the review carries an evidence tag', () => {
    const tag = /\[(Donor|General|Judgement)\]/;
    const a = set(set(set(base(), DS.pattern, { pattern: Object.values(PATTERNS) }), DS.red, { emergency: Object.values(RED_FLAGS) }), DS.time, { open_wk: 10, n_breakdowns: 3, day: 90, site: 'Lower leg (below the knee)' });
    const own = DONOR_SITE_DEF.plan({ ageYears: 70 } as any);
    for (const r of own) {
      let txt = '';
      try { txt = typeof r.text === 'function' ? r.text(a) : r.text; } catch { txt = ''; }
      expect(`${txt} ${r.why || ''}`, txt).toMatch(tag);
    }
    for (const f of DONOR_SITE_DEF.flags({ ageYears: 70 } as any)) expect(f.text).toMatch(tag);
  });
});

describe('graft monitor link', () => {
  it('prefills the timeline from the donor site photographs', () => {
    const p = prefillFromDonorSite(
      { id: 7, operation_date: '2026-10-01', graft_thickness_mm: 0.3, mesh_ratio: '1:1' },
      { id: 11, site_label: 'Right thigh donor', anatomical_location: null, donorCycles: { state: 'cycling', closedNow: false, durable: false, breakdownCount: 2, breakdowns: [{ day: 30, openPct: 12, clinicianRecorded: false }, { day: 50, openPct: null, clinicianRecorded: true }], cycles: [{ cycle: 1, startDay: 0, closedDay: 18, brokeDownDay: 30, daysClosed: 12, peakOpenPct: 100 }, { cycle: 2, startDay: 30, closedDay: 40, brokeDownDay: 50, daysClosed: 10, peakOpenPct: 12 }, { cycle: 3, startDay: 50, closedDay: null, brokeDownDay: null, daysClosed: null, peakOpenPct: null }], longestClosedDays: 12, totalDaysOpen: 40, closedIntervalTrend: null, draft: true } as any },
      new Date('2026-11-10T10:00:00Z'));
    expect(p).toMatchObject({ harvest_date: '2026-10-01', day: 40, n_breakdowns: 2, graft_site_id: 11, graft_episode_id: 7, first_closed: '2026-10-19 (day 18)' });
    expect(p.breakdown_dates).toMatch(/Broke down 2026-11-20 \(day 50\) — peel \/ blister recorded by a clinician/);
    expect(p.photo_prefill).toMatch(/From the photographs/);
    expect(daysSince('2026-12-01', new Date('2026-12-31T08:00:00Z'))).toBe(30);
  });
  it('signed review findings join the cycle engine for that site', () => {
    const episode = { operation_date: '2026-10-01' };
    const review = (date: string, ex: Record<string, any>, siteId = 11) => ({ id: 1, signed_at: `${date}T12:00:00Z`, data: { answers: { ds_time: { graft_site_id: siteId }, ds_exam: ex } } });
    const pts = reviewFindingPoints([
      review('2026-10-20', { closed: 'Yes — closed today', dressing_needed: 'No — no dressing needed', peel_today: 'No' }),
      review('2026-11-05', { closed: 'Yes — closed today', dressing_needed: 'No — no dressing needed', peel_today: 'No' }),
      review('2026-11-06', { peel_today: 'Yes' }, 99),
    ], { id: 11 }, episode);
    expect(pts).toEqual([
      { day: 19, clinicianClosed: true, noDressing: true, reviewId: 1 },
      { day: 35, clinicianClosed: true, noDressing: true, reviewId: 1 },
    ]);
    expect(donorSiteCycles([{ day: 10, pct: 60 }, ...pts]).state).toBe('durably_healed');
    const peel = reviewFindingPoints([review('2026-11-10', { peel_today: 'Yes' })], { id: 11 }, episode);
    expect(donorSiteCycles([{ day: 10, pct: 60 }, { day: 20, pct: 100 }, ...peel]).breakdownCount).toBe(1);
  });
});
