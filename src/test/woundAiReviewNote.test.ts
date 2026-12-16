import 'fake-indexeddb/auto';
import { describe, it, expect } from 'vitest';
import { PLAN_DOMAINS as TEMPLATE_DOMAINS } from '../clinical/templates/types';
import {
  PLAN_DOMAINS, defaultSelection, emptyReview, orderPhotos, persistableSrc, reviewNarrative, reviewSummary, wasEdited, type WoundAiReviewData,
} from '../services/woundAiReviewService';

const review = () => ({
  ...emptyReview(),
  summary: 'Sloughy ulcer over the medial malleolus.',
  characteristics: { ...emptyReview().characteristics, location: 'Left medial malleolus', tissue: { granulation_pct: 40, slough_pct: 60, necrotic_pct: null, epithelial_pct: null } },
  differential_diagnosis: [{ diagnosis: 'Sickle cell leg ulcer', likelihood: 'Most likely', for: 'Site', against: '' }, { diagnosis: 'Marjolin ulcer', likelihood: 'Must exclude', for: '', against: 'Short history' }],
  red_flags: ['Rolled edge — biopsy'],
  cannot_assess: ['Probe to bone'],
  plan: [{ domain: 'Nutrition', text: 'Dietitian review' }, { domain: 'Surgical / wound management', text: 'Sharp debridement of slough' }],
});

const data = (edited = false): WoundAiReviewData => {
  const ai = review();
  const r = review();
  if (edited) r.plan.push({ domain: 'Investigations', text: 'Wound edge biopsy' });
  return { version: 1, photos: [{ src: '/wound-images?ref=a', captured_at: '2026-11-01T09:00:00Z', label: null, thumb: null }], context: {}, ai: { review: ai, model: 'claude-opus-5-5', prompt_version: 'wound-ai-review-v1', generated_at: '' }, review: r, clinician_note: 'Probes to bone on examination.' };
};

describe('wound AI review — the note', () => {
  it('prints the foreign body found, and an older draft without one prints none', () => {
    const d = data();
    d.review!.characteristics.foreign_body = 'Gravel embedded in the lower third';
    d.review!.characteristics.tissue.foreign_body_pct = 5;
    d.review!.characteristics.exposed_bone = 'Bare tibial cortex, no periosteum';
    d.review!.characteristics.tissue.bone_pct = 10;
    const t = reviewNarrative(d, { author: 'Dr Test' });
    expect(t).toMatch(/Foreign body: Gravel embedded in the lower third/);
    expect(t).toMatch(/Exposed bone: Bare tibial cortex, no periosteum/);
    expect(t).toMatch(/Tissue: granulation 40%, slough 60%, exposed bone 10%, foreign body 5%/);
    const old = reviewNarrative(data(), { author: 'Dr Test' });
    expect(old).not.toMatch(/Foreign body/);
    expect(old).not.toMatch(/Exposed bone/);
  });

  it('the client’s plan domains match the templated reviews', () => { expect([...PLAN_DOMAINS]).toEqual([...TEMPLATE_DOMAINS]); });

  it('the note says Claude drafted it, keeps the clinician’s note, and prints the plan by domain in order', () => {
    const t = reviewNarrative(data(true), { author: 'Dr Test', when: new Date('2026-12-14T10:00:00Z') });
    expect(t).toMatch(/^WOUND REVIEW FROM PHOTOGRAPHS/);
    expect(t).toMatch(/Drafted by Claude \(claude-opus-5-5, wound-ai-review-v1\), edited by the clinician; not valid until approved/);
    expect(t).toMatch(/1\. Sickle cell leg ulcer — Most likely\. For: Site/);
    expect(t).toMatch(/2\. Marjolin ulcer — Must exclude\. Against: Short history/);
    expect(t).toMatch(/Tissue: granulation 40%, slough 60%/);
    expect(t).toMatch(/⚠ Rolled edge — biopsy/);
    expect(t).toMatch(/CHECK AT THE BEDSIDE\n {2}• Probe to bone/);
    expect(t.indexOf('Investigations')).toBeLessThan(t.indexOf('    • Dietitian review'));
    expect(t.indexOf('Surgical / wound management')).toBeLessThan(t.indexOf('  Investigations'));
    expect(t).toMatch(/CLINICIAN'S NOTE\n {2}Probes to bone on examination\./);
  });

  it('records whether the clinician changed the draft', () => {
    expect(wasEdited(data().ai!.review, data().review)).toBe(false);
    expect(wasEdited(data(true).ai!.review, data(true).review)).toBe(true);
    expect(reviewSummary(data(true))).toMatchObject({ title: 'Wound review from photographs (Claude)', diagnosis: 'Sickle cell leg ulcer', edited: true, ai: true });
    expect(reviewNarrative(data(false), { author: 'x' })).not.toMatch(/edited by the clinician/);
  });

  it('photographs: oldest first, earliest and latest chosen, device-only URLs not stored', () => {
    const ps = orderPhotos([{ src: 'c', captured_at: '2026-12-03' }, { src: 'a', captured_at: '2026-12-01' }, { src: 'b', captured_at: '2026-12-02' }]);
    expect(ps.map(p => p.src)).toEqual(['a', 'b', 'c']);
    expect(defaultSelection(ps)).toEqual([0, 2]);
    expect(defaultSelection(ps.slice(0, 2))).toEqual([0, 1]);
    expect(persistableSrc('blob:http://x/1')).toBeNull();
    expect(persistableSrc('data:image/jpeg;base64,AAA')).toBeNull();
    expect(persistableSrc('/wound-images?ref=abc')).toBe('/wound-images?ref=abc');
  });
});
