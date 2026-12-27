import { describe, expect, it } from 'vitest';
import { buildPlan, buildTemplate, completeness, computeScores, templateFlags, templateForData, emptyTemplateData } from '../clinical/templates/engine';
import { PROCEDURES } from '../clinical/templates/procedures';
import { REVIEW_KINDS, type Answers, type ClinicalTemplate } from '../clinical/templates/types';
import { ageProfile, obsOutOfRange } from '../clinical/templates/paediatric';

const qids = (t: ClinicalTemplate, section: string) => t.sections.find(s => s.id === section)?.questions.map(q => q.id) || [];
const allIds = (t: ClinicalTemplate) => t.sections.flatMap(s => s.questions.map(q => `${s.id}.${q.id}`));
const scoreIds = (t: ClinicalTemplate) => t.scores.map(s => s.id);

describe('age-aware review templates', () => {
  it('unknown age and adults keep the adult review exactly', () => {
    const unknown = buildTemplate('preop_review', 'syndactyly');
    const adult = buildTemplate('preop_review', 'syndactyly', { ageYears: 40 });
    expect(allIds(adult)).toEqual(allIds(unknown));
    expect(qids(adult, 'psych')).toContain('phq_1');
    expect(qids(adult, 'nutrition')).toContain('wt_loss');
    expect(qids(adult, 'vte')).toContain('caprini');
    expect(qids(adult, 'consent')).toContain('capacity');
    expect(scoreIds(adult)).toEqual(expect.arrayContaining(['must', 'caprini', 'stopbang', 'rcri', 'phq2']));
    expect(adult.subtitle).not.toMatch(/paediatric/);
  });

  it('a 2-year-old gets the child tools, not MUST, PHQ-2, Caprini, STOP-BANG or capacity', () => {
    const t = buildTemplate('preop_review', 'syndactyly', { ageYears: 2 });
    expect(t.subtitle).toMatch(/Child \(2 y\)/);
    expect(qids(t, 'psych')).not.toContain('phq_1');
    expect(qids(t, 'psych')).toEqual(expect.arrayContaining(['parent_coping', 'safeguarding', 'child_coping']));
    expect(qids(t, 'nutrition')).toEqual(expect.arrayContaining(['sk_disease', 'sk_clinical', 'sk_intake', 'sk_weight', 'weight']));
    expect(qids(t, 'nutrition')).not.toContain('wt_loss');
    expect(qids(t, 'vte')).toEqual(['child_vte', 'vte_plan']);
    expect(qids(t, 'consent')).toEqual(expect.arrayContaining(['consent_by', 'assent']));
    expect(qids(t, 'consent')).not.toContain('capacity');
    expect(qids(t, 'fitness')).toEqual(expect.arrayContaining(['born', 'urti', 'sdb', 'immunisation']));
    expect(qids(t, 'fitness')).not.toContain('stopbang');
    expect(qids(t, 'fitness')).not.toContain('rcri');
    expect(scoreIds(t)).toEqual(expect.arrayContaining(['asa', 'strongkids']));
    for (const adultScore of ['must', 'bmi', 'height', 'caprini', 'stopbang', 'rcri', 'phq2', 'gad2']) expect(scoreIds(t)).not.toContain(adultScore);
    const checks = t.sections.find(s => s.id === 'day')!.questions.find(q => q.id === 'checks')!.options!;
    expect(checks.some(o => /clear fluids 1 h/.test(o))).toBe(true);
    expect(t.sections.find(s => s.id === 'healing')!.questions[0].options).not.toContain('Advanced age (> 70)');
  });

  it('each question is asked once: the procedure module drops what the child sections ask', () => {
    const t = buildTemplate('preop_review', 'syndactyly', { ageYears: 1 });
    expect(qids(t, 'procedure')).not.toContain('urti');
    expect(qids(t, 'procedure')).not.toContain('consent_by');
    expect(qids(t, 'procedure')).not.toContain('weight_kg');
    expect(qids(t, 'procedure')).toContain('age_mo');
    const cleft = buildTemplate('preop_review', 'cleft_lip', { ageYears: 0 });
    expect(qids(cleft, 'procedure')).toContain('age_wk');
    expect(qids(cleft, 'procedure')).not.toContain('urti');
    // The adult review keeps the module as written.
    expect(qids(buildTemplate('preop_review', 'syndactyly'), 'procedure')).toEqual(expect.arrayContaining(['urti', 'consent_by', 'weight_kg']));
  });

  it('13–15: PHQ-2 / GAD-2 return (validated from 13) with safeguarding; physiology is still a child’s', () => {
    const t = buildTemplate('preop_review', 'otoplasty', { ageYears: 14 });
    expect(qids(t, 'psych')).toEqual(expect.arrayContaining(['phq_1', 'phq_2', 'safeguarding']));
    expect(scoreIds(t)).toEqual(expect.arrayContaining(['phq2', 'gad2', 'strongkids']));
    expect(qids(t, 'vte')).toContain('child_vte');
    expect(qids(t, 'fitness')).toContain('born');
  });

  it('16–17: adult physiology (Caprini, adult fitness) but child nutrition, consent and safeguarding', () => {
    const t = buildTemplate('preop_review', 'otoplasty', { ageYears: 17 });
    expect(qids(t, 'vte')).toContain('caprini');
    expect(qids(t, 'fitness')).toContain('stopbang');
    expect(qids(t, 'consent')).toContain('assent');
    expect(qids(t, 'nutrition')).toContain('sk_disease');
    expect(qids(t, 'psych')).toContain('safeguarding');
    expect(buildTemplate('preop_review', 'otoplasty', { ageYears: 18 }).sections.find(s => s.id === 'consent')!.questions.map(q => q.id)).toContain('capacity');
  });

  it('every procedure × review kind builds at every age, with unique question ids and no rule that throws on empty or full answers', () => {
    for (const age of [null, 0, 3, 12, 14, 16, 17, 30]) {
      for (const p of PROCEDURES) {
        for (const { kind } of REVIEW_KINDS) {
          if (kind === 'wound_review' || kind === 'condition_review') continue; // condition reviews: clinicalTemplates.test
          const t = buildTemplate(kind, p.id, { ageYears: age });
          for (const s of t.sections) {
            const ids = s.questions.map(q => q.id);
            expect(new Set(ids).size, `${t.id} age ${age} ${s.id}`).toBe(ids.length);
          }
          const full: Answers = {};
          for (const s of t.sections) {
            full[s.id] = {};
            for (const q of s.questions) full[s.id][q.id] = q.type === 'number' ? 1 : q.type === 'multiselect' ? [q.options![1] ?? q.options![0]] : q.options ? q.options[q.options.length - 1] : 'x';
          }
          for (const a of [{}, full]) {
            expect(() => { computeScores(t, a); templateFlags(t, a); buildPlan(t, a); completeness(t, a); }, `${t.id} age ${age}`).not.toThrow();
          }
        }
      }
      expect(() => buildTemplate('wound_review', null, { ageYears: age })).not.toThrow();
    }
  });

  it('STRONGkids scores and drives the alert and the dietitian line', () => {
    const t = buildTemplate('preop_review', 'polydactyly', { ageYears: 3 });
    const medium: Answers = { nutrition: { sk_disease: 'Yes', sk_clinical: 'Yes', sk_intake: 'No', sk_weight: 'No' } };
    expect(computeScores(t, medium).find(s => s.id === 'strongkids')!.result.value).toBe(3);
    const high: Answers = { nutrition: { sk_disease: 'Yes', sk_clinical: 'Yes', sk_intake: 'Yes', sk_weight: 'No' } };
    expect(computeScores(t, high).find(s => s.id === 'strongkids')!.result.tone).toBe('danger');
    expect(templateFlags(t, high).some(f => /STRONGkids ≥ 4/.test(f.text))).toBe(true);
    expect(buildPlan(t, high).some(l => /WHO growth charts/.test(l.text))).toBe(true);
    // Adult nutrition targets are not proposed for a child.
    expect(buildPlan(t, { ...high, nutrition: { ...high.nutrition, albumin: 20 } }).some(l => /1\.25–1\.5 g\/kg/.test(l.text))).toBe(false);
  });

  it('WHO acute malnutrition from MUAC only from 6 months; oedema at any age', () => {
    const t2 = buildTemplate('preop_review', 'syndactyly', { ageYears: 2 });
    expect(templateFlags(t2, { nutrition: { muac: 11 } }).some(f => f.severity === 'urgent' && /Severe acute malnutrition/.test(f.text))).toBe(true);
    expect(computeScores(t2, { nutrition: { muac: 12 } }).find(s => s.id === 'child_muac')!.result.value).toBe('Moderate');
    const baby = buildTemplate('preop_review', 'cleft_lip', { ageYears: 0 });
    expect(computeScores(baby, { nutrition: { muac: 10 }, procedure: { age_wk: 12 } }).find(s => s.id === 'child_muac')).toBeUndefined();
    expect(computeScores(baby, { nutrition: { muac: 10 }, procedure: { age_wk: 30 } }).find(s => s.id === 'child_muac')!.result.value).toBe('Severe');
    const teen = buildTemplate('preop_review', 'otoplasty', { ageYears: 10 });
    expect(templateFlags(teen, { nutrition: { oedema: 'Yes' } }).some(f => /Severe acute malnutrition/.test(f.text))).toBe(true);
  });

  it('child pre-op plan: no enoxaparin, child fasting, apnoea monitoring for an ex-preterm', () => {
    const t = buildTemplate('preop_review', 'syndactyly', { ageYears: 0 });
    const plan = buildPlan(t, { vte: { child_vte: ['None'], vte_plan: 'Early mobilisation and hydration — no prophylaxis' }, fitness: { born: 'Preterm — under 60 weeks post-conceptual age (apnoea risk)' } });
    const text = plan.map(l => l.text).join('\n');
    expect(text).not.toMatch(/enoxaparin/);
    expect(text).toMatch(/not routine in children/);
    expect(text).toMatch(/breast milk 4 h, clear fluids 1 h/);
    expect(text).toMatch(/Overnight apnoea monitoring/);
    expect(templateFlags(t, { fitness: { born: 'Preterm — under 60 weeks post-conceptual age (apnoea risk)' } }).some(f => /post-operative apnoea/.test(f.text))).toBe(true);
  });

  it('post-op: no NEWS2 under 16; observations are read against the range for age', () => {
    const t = buildTemplate('postop_review', 'syndactyly', { ageYears: 2 });
    expect(scoreIds(t)).not.toContain('news2');
    expect(scoreIds(t)).toContain('child_obs');
    // Normal for a 2-year-old, but NEWS2 would have scored this as an emergency.
    const normal: Answers = { obs: { rr: 28, hr: 120, sbp: 90, spo2: 98, temp: 36.8, avpu: 'Alert' } };
    expect(computeScores(t, normal).find(s => s.id === 'child_obs')!.result.tone).toBe('ok');
    expect(templateFlags(t, normal).filter(f => /range for age|NEWS2/.test(f.text))).toEqual([]);
    const sick: Answers = { obs: { rr: 45, hr: 175, sbp: 90, spo2: 98, temp: 36.8, avpu: 'Alert' } };
    expect(obsOutOfRange(sick, 2)).toHaveLength(2);
    expect(templateFlags(t, sick).some(f => f.severity === 'urgent' && /range for age/.test(f.text))).toBe(true);
    expect(buildPlan(t, sick).some(l => l.priority === 'urgent' && /paediatric \/ surgical review/.test(l.text))).toBe(true);
    // Adults keep NEWS2.
    expect(scoreIds(buildTemplate('postop_review', 'syndactyly', { ageYears: 40 }))).toContain('news2');
  });

  it('a saved review re-opens at the age it was written; older reviews without an age open as adult', () => {
    const t = buildTemplate('preop_review', 'microtia', { ageYears: 7 });
    const d = emptyTemplateData(t, 7);
    expect(d.ageYears).toBe(7);
    expect(qids(templateForData(d), 'psych')).toContain('parent_coping');
    expect(qids(templateForData({ ...d, ageYears: undefined }), 'psych')).toContain('phq_1');
    expect(emptyTemplateData(t, null).ageYears).toBeUndefined();
  });

  it('age profile thresholds', () => {
    expect(ageProfile(12)).toMatchObject({ minor: true, under16: true, under13: true });
    expect(ageProfile(13)).toMatchObject({ minor: true, under16: true, under13: false });
    expect(ageProfile(16)).toMatchObject({ minor: true, under16: false });
    expect(ageProfile(18)).toMatchObject({ minor: false });
    expect(ageProfile(null).minor).toBe(false);
    expect(ageProfile(-1).ageYears).toBeNull();
  });
});
