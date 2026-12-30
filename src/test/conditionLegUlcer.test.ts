/**
 * Chronic leg ulcer review (condition review): the cause, the ABPI gate before
 * compression, and the plan it builds. Synthetic answers only.
 */
import 'fake-indexeddb/auto';
import { describe, expect, it } from 'vitest';
import { buildPlan, buildTemplate, computeScores, emptyTemplateData, templateFlags, templateSummary } from '../clinical/templates/engine';
import { LEG_ULCER_DEF, compressionBand } from '../clinical/conditions/legUlcer';
import { CONDITIONS } from '../clinical/conditions';
import { packStateFor } from '../clinical/conditions/carePlan';
import { reviewFacts } from '../clinical/templates/reviewMedicines';
import type { Answers } from '../clinical/templates/types';

const base = (): Answers => ({
  lu_red: { temp: 36.8, hr: 78, emergency: ['None'] },
  lu_pt: { dm: 'No', genotype: 'AA', history: ['Deep vein thrombosis'], kidney: 'None known', smoking: 'Never', mobility: 'Walks unaided', hb: 12, albumin: 34, creat: 80, crp: 12, esr: 30, rbs: 5.6, hba1c: 5.4, allergies: 'None known', meds: 'None' },
  lu_ulcer: { side: 'Left', site: 'Gaiter area — medial (above the inner ankle)', ulcer_depth: 'Fat exposed', duration_wk: 12, episode: 'First ulcer', trajectory: 'First review',
    venous_signs: ['Ankle swelling', 'Brown staining (haemosiderin)', 'Venous eczema (itchy, red, scaly skin)'], atypical: ['None'], applied: ['Nothing'], cause: 'Venous' },
  lu_vasc: { pulses: 'Both present', abpi: 0.95, rest_pain: 'No', cap_refill: '2 seconds or less', neuropathy: 'Normal', duplex: 'Not done', art_imaging: 'Not done' },
  measure: { length: 5, width: 4 },
  bed: { granulation: 60, slough: 40, necrosis: 0, exudate_amt: 'Moderate', edge: 'Advancing / attached', periwound: ['Varicose eczema'] },
  infection: { local_covert: ['None'], local_overt: ['None'], spreading: ['None'], systemic: ['None'] },
  lu_comp: { compression_now: 'None', ankle: 'Yes', elevation: 'No', pain: 3, surgery: 'Heal with dressings and compression' },
  nutrition: { sex: 'Female', wh_measured: 'Measured / known', weight: 70, height: 160, acute: 'No' },
});
const t = buildTemplate('condition_review', 'leg_ulcer', { ageYears: 52 });
const planText = (a: Answers) => buildPlan(t, a).map(l => `${l.domain}: ${l.text}`).join('\n');
const set = (a: Answers, s: string, patch: Record<string, any>): Answers => ({ ...a, [s]: { ...(a[s] || {}), ...patch } });

describe('the chronic leg ulcer review', () => {
  it('is in the Quick Actions list and assembles its sections', () => {
    expect(CONDITIONS.map(c => c.id)).toContain('leg_ulcer');
    expect(t.title).toBe('Chronic leg ulcer review');
    expect(t.sections.map(s => s.id)).toEqual(expect.arrayContaining(['lu_red', 'lu_pt', 'lu_ulcer', 'lu_vasc', 'measure', 'bed', 'infection', 'lu_comp', 'manage', 'nutrition', 'vte']));
    expect(emptyTemplateData(t, 52).procedureLabel).toBe('Chronic leg ulcer review');
  });

  it('builds the diagnosis and scores the ABPI band', () => {
    const a = base();
    expect(LEG_ULCER_DEF.diagnosis(a)).toBe('Left medial gaiter venous leg ulcer; 12 weeks; 15.7 cm²; ABPI 0.95');
    const sc = Object.fromEntries(computeScores(t, a).map(s => [s.id, s.result]));
    expect(sc.abpi_band.band).toMatch(/Full compression is safe/);
    const s = templateSummary(t, { ...emptyTemplateData(t, 52), answers: a, plan: buildPlan(t, a, []) });
    expect(s.diagnosis).toMatch(/^Left medial gaiter venous leg ulcer/);
  });

  it('ABPI 0.8–1.3: full compression, eczema care, duplex, ablation referral, pentoxifylline; no antibiotics', () => {
    const txt = planText(base());
    expect(txt).toMatch(/Full compression, about 40 mmHg/);
    expect(txt).toMatch(/Venous eczema: emollient/);
    expect(txt).toMatch(/Venous duplex scan/);
    expect(txt).toMatch(/endovenous ablation/);
    expect(txt).toMatch(/Pentoxifylline 400 mg three times daily/);
    expect(txt).toMatch(/No antibiotics for a leg ulcer/);
    expect(txt).toMatch(/No anti-embolism stockings on a leg with an ulcer/);
    expect(LEG_ULCER_DEF.infection(base())).toBeNull();
  });

  it('a blank ABPI is never normal: no compression, ABPI asked for', () => {
    const a = set(base(), 'lu_vasc', { abpi: undefined });
    expect(compressionBand(a)).toBe('unknown');
    const txt = planText(a);
    expect(txt).toMatch(/No compression until the ABPI is measured/);
    expect(txt).not.toMatch(/Full compression, about 40 mmHg/);
    expect(txt).toMatch(/ABPI of both legs/);
    const onAnyway = set(a, 'lu_comp', { compression_now: 'Full (about 40 mmHg, multilayer or two-layer)' });
    expect(templateFlags(t, onAnyway).some(f => f.severity === 'urgent' && /Compression on with no ABPI/.test(f.text))).toBe(true);
  });

  it('the lowest leg decides; over 1.3 is unreliable', () => {
    const both = set(set(base(), 'lu_ulcer', { side: 'Both legs' }), 'lu_vasc', { abpi: 0.9, abpi_other: 0.65 });
    expect(compressionBand(both)).toBe('reduced');
    expect(planText(both)).toMatch(/Reduced compression only .* ABPI 0.65/);
    expect(planText(both)).toMatch(/Vascular surgery referral/);
    const calcified = set(base(), 'lu_vasc', { abpi: 1.45 });
    expect(compressionBand(calcified)).toBe('none_high');
    expect(planText(calcified)).toMatch(/calcified arteries/);
    expect(planText(calcified)).toMatch(/Toe pressures/);
  });

  it('arterial ulcer: no compression, keep dry necrosis dry, urgent vascular referral, best medical therapy', () => {
    const a = set(set(base(), 'lu_ulcer', { cause: 'Arterial', venous_signs: ['None'] }), 'lu_vasc', { abpi: 0.4, pulses: 'Both absent', rest_pain: 'Yes' });
    const txt = planText(a);
    expect(txt).toMatch(/No compression: ABPI 0.4/);
    expect(txt).toMatch(/keep dry necrosis dry/);
    expect(txt).toMatch(/Urgent vascular surgery referral/);
    expect(txt).toMatch(/best medical therapy/);
    expect(txt).not.toMatch(/Pentoxifylline/);
    expect(templateFlags(t, a).some(f => /ABPI under 0.5/.test(f.text))).toBe(true);
  });

  it('atypical or long-standing ulcers are biopsied; pyoderma is not debrided', () => {
    const a = set(base(), 'lu_ulcer', { duration_wk: 40, atypical: ['Punched-out, very painful, purple / undermined edge'] });
    const txt = planText(a);
    expect(txt).toMatch(/biopsy from the ulcer edge/);
    expect(txt).toMatch(/no aggressive debridement/);
    expect(txt).toMatch(/Vasculitis screen/);
  });

  it('points to the sickle cell and diabetic foot reviews, and passes the facts to the medicines', () => {
    const scd = set(base(), 'lu_pt', { genotype: 'SS' });
    expect(planText(scd)).toMatch(/Sickle cell ulcer review/);
    expect(reviewFacts(t, scd).sickleCell).toBe(true);
    const dm = set(base(), 'lu_pt', { dm: 'Type 2' });
    expect(reviewFacts(t, dm).diabetic).toBe(true);
    // The diabetic pack already carries pentoxifylline: no second line.
    expect(planText(dm)).not.toMatch(/Pentoxifylline 400 mg three times daily/);
    expect(planText(dm)).toMatch(/ABPI may read falsely high/);
  });

  it('Buruli: PCR before treatment and the WHO regimen', () => {
    const a = set(base(), 'lu_ulcer', { cause: 'Buruli ulcer (suspected)', venous_signs: ['None'] });
    expect(planText(a)).toMatch(/IS2404 PCR/);
    expect(planText(a)).toMatch(/rifampicin 10 mg\/kg daily \+ clarithromycin/);
  });

  it('spreading infection opens the oral cellulitis pack; sepsis the IV pack', () => {
    const spread = set(base(), 'infection', { spreading: ['Erythema > 2 cm from the edge'] });
    expect(LEG_ULCER_DEF.infection(spread)).toBe('ssti_oral');
    expect(packStateFor(LEG_ULCER_DEF, spread, 52).infection).toBe('ssti_oral');
    const sick = set(spread, 'infection', { systemic: ['Fever > 38 °C', 'Rigors'] });
    expect(LEG_ULCER_DEF.infection(sick)).toBe('ssti_iv');
    expect(templateFlags(t, sick).some(f => f.severity === 'urgent' && /sepsis/.test(f.text))).toBe(true);
  });

  it('healed: stockings for life', () => {
    const a = set(base(), 'lu_ulcer', { trajectory: 'Healed' });
    expect(planText(a)).toMatch(/compression stockings .* every day for life/);
    expect(planText(a)).not.toMatch(/Full compression, about 40 mmHg/);
  });

  it('flags an ulcer under 40% smaller after 4 weeks', () => {
    const a = set(base(), 'measure', { length: 5, width: 4, baseline_area: 18 });
    expect(templateFlags(t, a).some(f => /Less than 40% smaller/.test(f.text))).toBe(true);
  });
});
