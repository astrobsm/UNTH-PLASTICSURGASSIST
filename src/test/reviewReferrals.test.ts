/**
 * Condition review consult letters (owner, 30 Dec 2026): the typed referral
 * markers on the plan rules, the consults a review proposes, and the letters.
 */
import { describe, it, expect } from 'vitest';
import { CONDITIONS, CONDITION_BY_ID } from '../clinical/conditions';
import { careNutrition } from '../clinical/conditions/carePlan';
import { consultLetter, dietitianLetter, letterContext, proposedConsults, syncConsults, withDietitian } from '../clinical/conditions/referrals';
import { DIETETICS_UNIT, UNIT, refer } from '../clinical/conditions/referralUnits';
import { buildTemplate } from '../clinical/templates/engine';
import type { ClinicalTemplate, PlanRule, TemplateData } from '../clinical/templates/types';
import { SPECIALTY_NAMES, canonicalSpecialty } from '../config/specialties';

const AGES = [40, 8, 0];
const sourceOf = (r: PlanRule) => (typeof r.text === 'string' ? r.text : r.text.toString());

// A plan line that asks a named unit to act: a referral verb and a unit word.
const VERB = /\b(refer|referral|review|opinion|assessment|liaison|input|follow-up|today|counselling)\b/i;
const UNIT_WORD = /\b(vascular surgery|vascular referral|vascular assessment|ophthalmolog\w*|physiotherap\w*|hand therap\w*|occupational therap\w*|dermatolog\w*|genetic\w*|radiotherap\w*|oncolog\w*|allergy clinic|fistula centre|endocrin\w*|diabetes team|haematolog\w*|psychiatr\w*|clinical psycholog\w*|social work\w*|orthotist|speech and language|audiolog\w*|orthodont\w*|neurosurg\w*|urolog\w*|gynaecolog\w*|dietitian|ENT|nephrolog\w*|cardiolog\w*|gastroenterolog\w*|rheumatolog\w*|ICU)\b/i;

// Lines that name a unit but are deliberately NOT a consult letter (with the reason).
const NOT_A_REFERRAL: [RegExp, string][] = [
  [/burns unit under a burns consultant/, 'our own unit (Burns, Plastic and Reconstructive Surgery)'],
  [/supermicrosurgery centre/, 'reconstructive microsurgery — our own unit or an outside centre'],
  [/skin cancer MDT/, 'a meeting, not a unit'],
  [/Smoking cessation/i, 'no cessation unit on the hospital list'],
  [/refer as needed/, 'generic — the unit is not named'],
  [/Keloid Care pathway/, 'our own pathway'],
  [/the dermatology plan/, 'continues an existing plan'],
  [/final dose by clinical oncology/, 'the radiotherapy referral line already asks'],
  [/re-excision only with radiotherapy|excision with radiotherapy|or radiotherapy within 72 hours|radiotherapy where available|radiotherapy if re-excision/, 'treatment option, the referral line asks'],
  [/specialist dietitian input required|dietitian if no improvement/, 'the dietitian letter is always sent'],
  [/ophthalmology if the eyes were involved/, 'the eye line asks ophthalmology while in hospital'],
  [/haematology advice|haematology review|with haematology|unit protocol v1\.0 — haematology/, 'covered where a marker exists, or advice only'],
  [/microbiology/, 'antibiotic choice with the lab, not a consult'],
  [/vascular advice/, 'the vascular referral line asks'],
  [/physiotherapy \(shoulder abduction\) after axillary surgery|with physiotherapy$|progressive bending .* with physiotherapy/, 'post-operative rehabilitation, asked by the physiotherapy referral line'],
  [/psychological section/, 'within this review'],
  [/oncology team|surgical review now|senior surgical review/, 'covered or our own team'],
];

describe('referral markers on the plan rules', () => {
  it('every marked unit is a canonical unit on the hospital list', () => {
    const bad: string[] = [];
    for (const u of Object.values(UNIT)) if (!SPECIALTY_NAMES.includes(u)) bad.push(`UNIT: ${u}`);
    for (const d of CONDITIONS) for (const age of AGES) {
      const t = buildTemplate('condition_review', d.id, { ageYears: age });
      for (const r of t.plan) for (const ref of r.referrals || []) if (canonicalSpecialty(ref.unit) !== ref.unit) bad.push(`${d.id}: ${ref.unit}`);
    }
    expect(bad).toEqual([]);
  });

  it('every plan line that refers to a named unit carries a referral marker (sweep over all 23 reviews)', () => {
    const missing = new Set<string>();
    for (const d of CONDITIONS) for (const age of AGES) {
      const t = buildTemplate('condition_review', d.id, { ageYears: age });
      for (const r of t.plan) {
        if (r.referrals?.length) continue;
        const src = sourceOf(r);
        if (!VERB.test(src) || !UNIT_WORD.test(src)) continue;
        if (NOT_A_REFERRAL.some(([re]) => re.test(src))) continue;
        missing.add(`${d.id}: ${src.slice(0, 140)}`);
      }
    }
    expect([...missing]).toEqual([]);
  });

  it('there are referral markers in every review', () => {
    for (const d of CONDITIONS) {
      const t = buildTemplate('condition_review', d.id, { ageYears: d.id === 'cleft' || d.id === 'spina_bifida' || d.id === 'congenital_hand' ? 1 : 40 });
      expect(t.plan.some(r => r.referrals?.length), d.id).toBe(true);
    }
  });

  it('refer() reads an optional trailing urgency', () => {
    expect(refer(UNIT.vascular)).toEqual([{ unit: 'Vascular Surgery' }]);
    expect(refer(UNIT.ophthalmology, UNIT.ent, 'emergency')).toEqual([
      { unit: 'Ophthalmology', urgency: 'emergency' }, { unit: 'ENT (Ear, Nose and Throat)', urgency: 'emergency' }]);
  });
});

const fakeTemplate = (plan: PlanRule[]): ClinicalTemplate => ({
  id: 'condition_review:x', kind: 'condition_review', procedureId: 'x', title: 'X', subtitle: '', sections: [], scores: [], flags: [], plan, references: [],
});

describe('proposedConsults', () => {
  const plan: PlanRule[] = [
    { domain: 'Follow-up and safety-netting', text: 'Vascular surgery referral', referrals: refer(UNIT.vascular), when: (a) => a.x?.pad === 'Yes' },
    { domain: 'Surgical / wound management', priority: 'urgent', text: 'Threatened limb: vascular repair first', referrals: refer(UNIT.vascular, 'emergency'), when: (a) => a.x?.threat === 'Yes' },
    { domain: 'Rehabilitation and function', text: 'Physiotherapy referral', referrals: refer(UNIT.physio) },
    { domain: 'Psychological and social care', priority: 'urgent', text: 'Social work today', referrals: refer(UNIT.socialWork) },
  ];
  const t = fakeTemplate(plan);

  it('only lines whose condition holds, one entry per unit, the most urgent wins', () => {
    const none = proposedConsults(t, { answers: {}, plan: [] });
    expect(none.map(c => c.unit)).toEqual(['Medical Social Work', 'Physiotherapy']);
    expect(none.find(c => c.unit === 'Medical Social Work')!.urgency).toBe('urgent'); // urgent line, no explicit urgency
    const both = proposedConsults(t, { answers: { x: { pad: 'Yes', threat: 'Yes' } }, plan: [] });
    const v = both.find(c => c.unit === 'Vascular Surgery')!;
    expect(v.urgency).toBe('emergency');
    expect(v.reasons).toEqual(['Vascular surgery referral', 'Threatened limb: vascular repair first']);
    expect(both[0].unit).toBe('Vascular Surgery'); // most urgent first
  });

  it('a line the reviewer unticked proposes nothing; an edited line gives its wording', () => {
    const r = proposedConsults(t, { answers: {}, plan: [
      { id: 't2:Rehabilitati', domain: 'Rehabilitation and function', text: 'Physiotherapy referral — chest and mobility', kind: 'treatment', source: 'template', include: true, edited: true },
      { id: 't3:Psychologica', domain: 'Psychological and social care', text: 'Social work today', kind: 'treatment', source: 'template', include: false },
    ] });
    expect(r.map(c => c.unit)).toEqual(['Physiotherapy']);
    expect(r[0].reasons).toEqual(['Physiotherapy referral — chest and mobility']);
  });

  it('the dietitian is always proposed, merged with any dietitian line', () => {
    const withLine = fakeTemplate([{ domain: 'Nutrition', text: 'Dietitian referral', referrals: refer(UNIT.dietetics) }]);
    const list = withDietitian(proposedConsults(withLine, { answers: {}, plan: [] }), null);
    expect(list.filter(c => c.unit === DIETETICS_UNIT)).toHaveLength(1);
    expect(list[0]).toMatchObject({ unit: DIETETICS_UNIT, dietitian: true });
    expect(list[0].reasons).toContain('Dietitian referral');
    expect(withDietitian([], null)[0].unit).toBe(DIETETICS_UNIT);
  });

  it('a real review: tendon (lower limb) proposes physiotherapy when a tendon is repaired', () => {
    const def = CONDITION_BY_ID.tendon_ll;
    const t2 = buildTemplate('condition_review', def.id, { ageYears: 40 });
    const physioRule = t2.plan.find(r => r.text === 'Physiotherapy referral')!;
    expect(physioRule.referrals).toEqual([{ unit: 'Physiotherapy' }]);
  });
});

describe('letters', () => {
  const def = CONDITION_BY_ID.dfu;
  const answers = { nutrition: { sex: 'Male', weight: 70, height: 172, wh_measured: 'Measured / known' } };
  const nut = careNutrition(def, answers, 55);
  const ctx = letterContext({
    data: { medications: [{ pack: 'added', name: 'Metformin', dosage: '500 mg', route: 'oral', frequency: 'twice daily', duration: 'ongoing', notes: '' }] },
    condition: def.title, diagnosis: 'Right diabetic foot ulcer, infected', findings: ['Size 3 × 2 cm'],
    patient: { name: 'Test Patient Alpha', hospitalNumber: 'UNTH/TEST/001', ageSex: '55 y / Male' }, author: 'Dr Test Writer',
  });

  it('the dietitian letter states the energy, protein and fluid needs, how they were worked out, and the condition', () => {
    expect(nut.targets.kcal).toBeGreaterThan(0);
    const letter = dietitianLetter({ urgency: 'routine', reason: 'Nutritional assessment' }, ctx, nut, { fluidMl: 2100 });
    expect(letter).toMatch(new RegExp(`Energy: ${nut.targets.kcal!.toLocaleString('en-GB')} kcal/day`));
    expect(letter).toMatch(new RegExp(`Protein: ${nut.targets.proteinG} g/day`));
    expect(letter).toMatch(/Fluid: 2,100 mL\/day/);
    expect(letter).toMatch(/Weight: 70 kg — Weighed/);
    expect(letter).toContain(nut.protein!.method);
    expect(letter).toContain(def.title.toLowerCase());
    expect(letter).toContain('Working diagnosis: Right diabetic foot ulcer, infected');
    expect(letter).toContain('Metformin 500 mg');
    expect(letter).toContain('REFERRAL TO DIETETICS AND NUTRITION');
    expect(letter).toMatch(/7-day meal plan: not drafted/);
  });

  it('a consult letter names the unit, the urgency and the question', () => {
    const letter = consultLetter({ unit: 'Vascular Surgery', urgency: 'urgent', reason: 'Urgent vascular surgery referral for imaging and revascularisation' }, ctx);
    expect(letter).toMatch(/^REFERRAL TO VASCULAR SURGERY — URGENT/);
    expect(letter).toContain('To: The consultant, Vascular Surgery');
    expect(letter).toContain('please see within 24 hours');
    expect(letter).toContain('  - Urgent vascular surgery referral for imaging and revascularisation');
    expect(letter).toContain('Hospital number: UNTH/TEST/001');
    expect(letter).toContain('Dr Test Writer');
  });

  it('syncConsults keeps an unticked choice and an edited letter, rebuilds the rest, drops what is no longer proposed', () => {
    const build = (p: { unit: string; reason: string }) => `LETTER ${p.unit}: ${p.reason}`;
    const saved: TemplateData['referrals'] = [
      { unit: 'Physiotherapy', urgency: 'routine', reason: 'old', include: false, letter: 'LETTER Physiotherapy: old' },
      { unit: 'Vascular Surgery', urgency: 'urgent', reason: 'mine', letter: 'my own letter', edited: true },
      { unit: 'Urology', urgency: 'routine', reason: 'gone', letter: 'x' },
    ];
    const next = syncConsults(saved, [
      { unit: 'Physiotherapy', urgency: 'routine', reasons: ['new reason'] },
      { unit: 'Vascular Surgery', urgency: 'emergency', reasons: ['new'] },
    ], build);
    expect(next.find(c => c.unit === 'Physiotherapy')).toMatchObject({ include: false, reason: 'new reason', letter: 'LETTER Physiotherapy: new reason' });
    expect(next.find(c => c.unit === 'Vascular Surgery')).toMatchObject({ letter: 'my own letter', urgency: 'urgent', edited: true });
    expect(next.some(c => c.unit === 'Urology')).toBe(false);
  });
});
