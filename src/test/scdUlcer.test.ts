/**
 * Sickle cell leg ulcer module — the protocol's numbers (v1.0, 24 Dec 2026)
 * and the review template built on them. Every expected value below is read
 * straight from the protocol document; if one changes, the protocol changed.
 */
import { beforeAll, describe, expect, it } from 'vitest';
import {
  abpiFrom, compressionAdvice, cupSchedule, fluidTarget, kidneyStatusOf, nutritionTargets, numbersAllowed, pctReduction,
  progressStatus, redFlags, sizePrognosis, ulcerArea,
} from '../clinical/scdUlcer/rules';
import { handoutSections, shoppingList } from '../clinical/scdUlcer/handout';
import { buildPlan, buildTemplate, completeness, computeScores, emptyTemplateData, templateFlags, templateForData, templateNarrative } from '../clinical/templates/engine';
import { SCD_ULCER_ID } from '../clinical/templates/scdUlcerReview';
import { buildTemplatePdf } from '../clinical/templates/pdf';
import { loadPdfLibrary } from '../utils/pdfUtils';
import { answersFromSeries, monitorSeries } from '../components/clinical/templates/ScdMonitorLink';

beforeAll(async () => { await loadPdfLibrary(); });

describe('sickle cell ulcer protocol — arithmetic', () => {
  it('area is length × width, and % reduction is from the first area', () => {
    expect(ulcerArea(4, 3)).toBe(12);
    expect(ulcerArea(2.5, 1.5)).toBe(3.8);
    expect(ulcerArea(null, 3)).toBeNull();
    expect(pctReduction(12, 6)).toBe(50);
    expect(pctReduction(10, 12)).toBe(-20);
    expect(pctReduction(null, 5)).toBeNull();
  });

  it('under 8 cm² or under 9 weeks is the better-odds group', () => {
    expect(sizePrognosis(7.9, 20)?.better).toBe(true);
    expect(sizePrognosis(12, 8)?.better).toBe(true);
    expect(sizePrognosis(8, 9)?.better).toBe(false);
  });

  it('ABPI is the higher ankle over the higher arm, and gates compression exactly as the table says', () => {
    expect(abpiFrom([110, 120], [130, 140])).toBe(0.86);
    expect(abpiFrom([], [130])).toBeNull();
    expect(compressionAdvice(null).level).toBe('not_measured');
    expect(compressionAdvice(null).allowsFull).toBe(false);
    expect(compressionAdvice(0.49).level).toBe('none_urgent');
    expect(compressionAdvice(0.5).level).toBe('none_refer');
    expect(compressionAdvice(0.79).level).toBe('none_refer');
    expect(compressionAdvice(0.8).allowsFull).toBe(true);
    expect(compressionAdvice(1.3).allowsFull).toBe(true);
    expect(compressionAdvice(1.31).level).toBe('unreliable');
    expect(compressionAdvice(0.9).text).toMatch(/30–40 mmHg/);
  });

  it('fluid: the CHOP table, interpolated, only from 45 to 75 kg, never with a restriction, age-band targets for a minor or in pregnancy (marked for sign-off)', () => {
    expect(fluidTarget({ weightKg: 45, restrictionReasons: [] }).target).toMatchObject({ low: 2.0, high: 3.0, start: 2.0, cups250: 8 });
    expect(fluidTarget({ weightKg: 75, restrictionReasons: [] }).target).toMatchObject({ low: 2.8, high: 4.1 });
    const t60 = fluidTarget({ weightKg: 60, restrictionReasons: [] }).target!;
    expect(t60.low).toBe(2.4);   // 2.3 + 0.5 × 0.2
    expect(t60.high).toBe(3.6);  // 3.4 + 0.5 × 0.4
    expect(t60.arithmetic).toMatch(/55 kg.*65 kg/);
    expect(fluidTarget({ weightKg: 44, restrictionReasons: [] }).withheld).toMatch(/outside the 45–75 kg/);
    expect(fluidTarget({ weightKg: 80, restrictionReasons: [] }).target).toBeNull();
    expect(fluidTarget({ weightKg: 60, restrictionReasons: ['Heart failure'] }).withheld).toMatch(/individual limit/);
    const teen = fluidTarget({ weightKg: 60, ageYears: 15, restrictionReasons: [] }).target!;
    expect(teen.specialist).toMatch(/paediatric/i);
    const child = fluidTarget({ weightKg: 20, ageYears: 6, restrictionReasons: [] }).target!;
    expect(child.low).toBe(1.5);      // Holliday–Segar 1000 + 500
    expect(child.high).toBe(2.3);     // × 1.5 = 2.25
    expect(child.specialist).toMatch(/paediatric/i);
    expect(fluidTarget({ weightKg: 20, ageYears: 6, restrictionReasons: ['Heart failure'] }).target).toBeNull();
    const preg = fluidTarget({ weightKg: 60, pregnancy: 'Pregnant', restrictionReasons: [] }).target!;
    expect(preg.low).toBe(2.7);
    expect(preg.specialist).toMatch(/obstetric/i);
    expect(fluidTarget({ weightKg: 60, pregnancy: 'Not pregnant or breastfeeding', restrictionReasons: [] }).target).not.toBeNull();
    expect(fluidTarget({ weightKg: null, restrictionReasons: [] }).withheld).toMatch(/Weight not provided/);
    expect(fluidTarget({ weightKg: 60, restrictionReasons: [], usualLitres: 1.5 }).target!.vsUsual).toMatch(/gradually/);
  });

  it('cups are spread from waking to evening and add up', () => {
    const s = cupSchedule(10);
    expect(s.reduce((n, c) => n + c.cups, 0)).toBe(10);
    expect(s[0].time).toBe('06:00');
    expect(s[s.length - 1].time).toBe('20:00');
    expect(Math.max(...s.map(c => c.cups))).toBeLessThanOrEqual(2);
  });

  it('nutrition: 30–35 kcal/kg and 1.25–1.5 g/kg only when kidneys are known to be normal', () => {
    const ok = nutritionTargets({ weightKg: 60, kidney: 'normal' });
    expect(ok.kcal).toMatchObject({ low: 1800, high: 2100 });
    expect(ok.protein).toMatchObject({ low: 75, high: 90 });
    expect(ok.canPlanMeals).toBe(true);
    const ckd = nutritionTargets({ weightKg: 60, kidney: 'disease' });
    expect(ckd.protein).toBeNull();
    expect(ckd.warnings.join(' ')).toMatch(/dietitian or nephrology/);
    const unk = nutritionTargets({ weightKg: 60, kidney: 'unknown' });
    expect(unk.protein).toBeNull();
    expect(unk.kcal).not.toBeNull();
    const kid = nutritionTargets({ weightKg: 40, kidney: 'normal', ageYears: 12, sex: 'female' });
    expect(kid.withheld).toBeNull();
    expect(kid.kcal!.low).toBe(52 * 40);            // FAO girls 12–13 y, moderate
    expect(kid.kcal!.plan).toBe(Math.round(52 * 40 * 1.1));
    expect(kid.protein!.plan).toBe(60);              // 1.5 g/kg illness floor
    expect(kid.specialist).toMatch(/paediatric/i);
    expect(kid.canPlanMeals).toBe(true);
    const bf = nutritionTargets({ weightKg: 60, kidney: 'normal', pregnancy: 'Breastfeeding' });
    expect(bf.kcal!.low).toBe(1800 + 505);
    expect(bf.protein!.low).toBe(75 + 19);
    expect(bf.specialist).toMatch(/obstetric/i);
    expect(nutritionTargets({ weightKg: 8, kidney: 'normal', ageYears: 0 }).withheld).toMatch(/Under 1 year/);
    expect(nutritionTargets({ weightKg: 38, heightCm: 160, kidney: 'normal' }).warnings.join(' ')).toMatch(/Refeeding/);  // BMI 14.8
    expect(nutritionTargets({ weightKg: 60, kidney: 'normal', g6pdDeficient: true }).warnings.join(' ')).toMatch(/fava/);
    expect(kidneyStatusOf('No', 45)).toBe('disease');   // an eGFR under 60 overrides "No"
    expect(kidneyStatusOf(undefined, 90)).toBe('normal');
    expect(kidneyStatusOf('Unknown', null)).toBe('unknown');
    expect(numbersAllowed(null, null).ok).toBe(true);
  });

  it('progress: red when larger or a red flag, amber under 40% at 4 weeks, green when shrinking', () => {
    const base = { firstArea: 10, previousArea: 8, currentArea: 7, weeksSinceFirst: 2, painControlled: true, newInfection: false, anyRedFlag: false };
    expect(progressStatus(base).status).toBe('green');
    expect(progressStatus({ ...base, currentArea: 9 }).status).toBe('red');
    expect(progressStatus({ ...base, anyRedFlag: true }).status).toBe('red');
    expect(progressStatus({ ...base, weeksSinceFirst: 4, currentArea: 7, previousArea: 7.5 }).status).toBe('amber'); // 30% at 4 weeks
    expect(progressStatus({ ...base, weeksSinceFirst: 4, currentArea: 5, previousArea: 6 }).status).toBe('green');   // 50%
    expect(progressStatus({ ...base, previousArea: 7 }).status).toBe('amber');  // no change
  });

  it('red flags map to the protocol\'s actions', () => {
    const acts = (i: Parameters<typeof redFlags>[0]) => redFlags(i).map(f => f.action).join(' | ');
    expect(acts({ tempC: 38, systemic: [], limb: [] })).toMatch(/sepsis/);
    expect(acts({ tempC: 37.9, systemic: [], limb: [] })).toBe('');
    expect(acts({ systemic: [], limb: [], abpi: 0.45 })).toMatch(/vascular referral. No compression/);
    expect(acts({ systemic: [], limb: [], hb: 6.5, baselineHb: 8.5 })).toMatch(/haematology/);
    expect(acts({ systemic: [], limb: [], hb: 7, baselineHb: 8.5 })).toBe('');
    expect(acts({ systemic: ['Seizure'], limb: [] })).toMatch(/stroke/);
    expect(acts({ systemic: [], limb: ['Crepitus'] })).toMatch(/necrotising/);
    expect(acts({ tempC: 38.5, systemic: [], limb: [], deepUlcer: true })).toMatch(/osteomyelitis/);
  });
});

describe('sickle cell ulcer review template', () => {
  const t = buildTemplate('wound_review', SCD_ULCER_ID, { ageYears: 30 });

  it('builds with unique ids, valid red flags and the photograph measurement section', () => {
    expect(t.id).toBe('wound_review:scd_ulcer');
    expect(t.procedureId).toBe(SCD_ULCER_ID);
    const ids = t.sections.map(s => s.id);
    expect(new Set(ids).size).toBe(ids.length);
    expect(ids[0]).toBe('scd_redflags');                       // red flags first
    expect(ids).toEqual(expect.arrayContaining(['measure', 'bed', 'infection', 'perfusion', 'manage', 'nutrition', 'psych', 'counselling', 'care_consent']));
    const measure = t.sections.find(s => s.id === 'measure')!;
    expect(measure.questions.map(q => q.id)).toEqual(expect.arrayContaining(['length', 'width', 'area', 'baseline_area', 'prev_area', 'weeks_since_first']));
    for (const s of t.sections) {
      const qids = s.questions.map(q => q.id);
      expect(new Set(qids).size, s.id).toBe(qids.length);
      for (const q of s.questions) {
        if (q.type === 'select' || q.type === 'multiselect') expect(q.options?.length, q.id).toBeGreaterThan(1);
        for (const rf of q.redFlags || []) expect(q.options, `${s.id}/${q.id} "${rf}"`).toContain(rf);
        if (q.showIf) expect(qids, `${q.id} showIf`).toContain(q.showIf.q);
      }
    }
    // The generic wound review is untouched.
    expect(buildTemplate('wound_review', null).id).toBe('wound_review');
    expect(templateForData({ kind: 'wound_review', procedureId: SCD_ULCER_ID, ageYears: 30 }).id).toBe(t.id);
    expect(emptyTemplateData(t, 30).procedureLabel).toBe('Sickle cell ulcer review');
  });

  it('never throws on an empty form, and no plan line is blank', () => {
    expect(() => templateFlags(t, {})).not.toThrow();
    expect(() => computeScores(t, {})).not.toThrow();
    const plan = buildPlan(t, {}, []);
    expect(plan.every(l => l.text.trim().length > 0)).toBe(true);
    expect(() => templateNarrative(t, { ...emptyTemplateData(t, 30), plan }, { patientLabel: 'Test Patient · TEST-1', author: 'Dr Test' })).not.toThrow();
  });

  const full = {
    scd_redflags: { temp: 36.8, systemic: ['None'], limb: ['None'] },
    scd_patient: { pregnancy: 'Not pregnant or breastfeeding', allergies: 'None known', kidney: 'No', heart: 'No', fluid_limits: ['None'], hydroxyurea: 'Started or dose increased before the ulcer began or worsened', meds: 'Hydroxyurea, folic acid', g6pd: 'Normal', baseline_hb: 8 },
    wound_hx: { site: 'Medial malleolus', side: 'Left', duration_wk: 14, trajectory: 'Static' },
    measure: { length: 4, width: 3, baseline_area: 15, prev_area: 12, weeks_since_first: 6, probe_bone: 'No' },
    bed: { granulation: 60, slough: 40, necrosis: 0, exudate_amt: 'Heavy', edge: 'Advancing / attached', periwound: ['Healthy'] },
    infection: { local_covert: ['None'], local_overt: ['None'], spreading: ['None'], systemic: ['None'] },
    perfusion: { abpi_l: 0.6, abpi_r: 1.0, pain_rest: 5, pain_dressing: 8, duplex: 'Not done' },
    scd_tests: { hb: 7.8, egfr: 95 },
    nutrition: { weight: 60, height: 165 },
    manage: { compression: 'Strong multilayer (30–40 mmHg)', frequency: 'Twice weekly' },
  };

  it('a full review: scores, flags and plan follow the protocol', () => {
    const scores = Object.fromEntries(computeScores(t, full).map(s => [s.id, s.result]));
    expect(scores.scd_area.value).toBe('12 cm²');
    expect(scores.scd_area.band).toMatch(/20% smaller than the first visit/);
    expect(scores.scd_abpi.value).toBe(0.6);                  // the LEFT leg, the ulcer side
    expect(scores.scd_status.value).toBe('AMBER');            // 20% at 6 weeks
    expect(String(scores.scd_nutrition.value)).toMatch(/1800–2100 kcal · 75–90 g protein/);
    expect(String(scores.scd_fluid.value)).toBe('2.4–3.6 L/day');

    const flags = templateFlags(t, full).map(f => f.text).join(' | ');
    expect(flags).toMatch(/Compression chosen but the ABPI forbids it/);
    expect(flags).toMatch(/Hydroxyurea started or increased/);
    expect(flags).toMatch(/refer early/i);                    // 12 cm², 14 weeks

    const plan = buildPlan(t, full, []);
    const text = plan.map(l => `${l.text} ${l.why || ''}`).join('\n');
    expect(text).toMatch(/alginate or hydrofibre/);           // heavy exudate
    expect(text).toMatch(/\[SCD\]/);
    expect(text).toMatch(/no strong compression/i);
    expect(text).toMatch(/do not stop it by reflex/);
    expect(text).toMatch(/Venous duplex/);
    expect(text).toMatch(/1\.25–1\.5 g\/kg/);
    expect(text).not.toMatch(/flucloxacillin/);              // no infection, no antibiotic
    expect(text).not.toMatch(/2\.0 g\/kg|500–1000 mg|Zinc \(elemental\)/);   // the old module's supplement doses are gone
    expect(completeness(t, full).missing.length).toBeGreaterThan(0);  // psych, counselling, consent still to do
  });

  it('infection: the adult option only when allowed; alternatives with penicillin allergy; no dose for a minor', () => {
    const infected = { ...full, infection: { ...full.infection, local_overt: ['Erythema', 'Warmth'] } };
    expect(buildPlan(t, infected, []).map(l => l.text).join(' ')).toMatch(/flucloxacillin 500 mg to 1 g four times daily for 7 days/);
    const allergic = { ...infected, scd_patient: { ...full.scd_patient, allergies: 'Penicillin — rash' } };
    const ap = buildPlan(t, allergic, []).map(l => l.text).join(' ');
    expect(ap).not.toMatch(/flucloxacillin 500/);
    expect(ap).toMatch(/doxycycline/);
    const child = buildTemplate('wound_review', SCD_ULCER_ID, { ageYears: 15 });
    const cp = buildPlan(child, infected, []).map(l => l.text).join(' ');
    expect(cp).not.toMatch(/flucloxacillin 500/);
    expect(cp).not.toMatch(/1\.25–1\.5 g\/kg/);
    expect(templateFlags(child, infected).map(f => f.text).join(' ')).toMatch(/Under 18/);
  });

  it('kidney disease removes the raised protein target and questions NSAIDs', () => {
    const ckd = { ...full, scd_patient: { ...full.scd_patient, kidney: 'Yes — CKD, eGFR below 60 or albuminuria' }, scd_tests: { hb: 7.8, egfr: 40 } };
    const text = buildPlan(t, ckd, []).map(l => l.text).join('\n');
    expect(text).not.toMatch(/1\.25–1\.5 g\/kg/);
    expect(text).toMatch(/no raised protein target/i);
    expect(text).toMatch(/Avoid or question NSAIDs: kidney disease/);
  });

  it('a red flag leads the plan as urgent', () => {
    const hot = { ...full, scd_redflags: { temp: 38.6, systemic: ['Rigors'], limb: ['None'] } };
    expect(templateFlags(t, hot).some(f => f.severity === 'urgent' && /sepsis/i.test(f.text))).toBe(true);
    const plan = buildPlan(t, hot, []);
    expect(plan.find(l => /sepsis/.test(l.text))?.priority).toBe('urgent');
    expect(computeScores(t, hot).find(s => s.id === 'scd_status')?.result.value).toBe('RED');
  });

  it('prints to PDF', () => {
    const d = { ...emptyTemplateData(t, 30), answers: full, plan: buildPlan(t, full, []) };
    expect(() => buildTemplatePdf(t, d, { patientName: 'Test Patient', author: 'Dr Test', status: 'draft' } as any)).not.toThrow();
  });
});

describe('WoundProgress Monitor link and the handout', () => {
  it('reads the monitor timeline as length × width, oldest first', () => {
    const s = monitorSeries([
      { wound_id: 1, patient_id: 1, assessed_at: '2026-12-20T10:00:00Z', length_cm: 3, width_cm: 3, area_cm2: 7.1 },
      { wound_id: 1, patient_id: 1, assessed_at: '2026-11-22T10:00:00Z', length_cm: 4, width_cm: 4, area_cm2: 12.6 },
      { wound_id: 1, patient_id: 1, assessed_at: '2026-12-06T10:00:00Z', area_cm2: 10 },
      { wound_id: 1, patient_id: 1, assessed_at: '2026-12-10T10:00:00Z', no_wound_detected: true, area_cm2: 0 },
    ]);
    expect(s.map(p => p.lw)).toEqual([16, 10, 9]);
    expect(s[1].usedArea).toBe(true);
    const a = answersFromSeries(s, new Date('2026-12-25T10:00:00Z'));
    expect(a).toEqual({ baseline_area: 16, prev_area: 9, weeks_since_first: 4.7 });
    expect(answersFromSeries([])).toEqual({});
  });

  it('the shopping list adds up the week, and the handout says no number it was not given', () => {
    const plan: any = { days: [
      { day: 1, items: [{ name: 'Moi moi', rawG: 0, servedG: 150, ingredients: [{ name: 'Beans', rawG: 80 }] }, { name: 'Egg', rawG: 50, servedG: 50 }] },
      { day: 2, items: [{ name: 'Egg', rawG: 100, servedG: 100 }] },
    ] };
    expect(shoppingList(plan)).toEqual([{ name: 'Egg', grams: 150 }, { name: 'Beans', grams: 80 }]);
    const fl = fluidTarget({ weightKg: 60, restrictionReasons: [] }).target;
    const withTargets = handoutSections({ patientName: 'Test', nutrition: nutritionTargets({ weightKg: 60, kidney: 'normal' }), fluid: fl });
    expect(withTargets.flatMap(s => s.lines).join(' ')).toMatch(/10 cups of 250 mL/);
    const without = handoutSections({ patientName: 'Test', nutrition: null, fluid: null, fluidWithheld: 'Heart failure' }).flatMap(s => s.lines).join(' ');
    expect(without).not.toMatch(/\d+ cups/);
    expect(without).toMatch(/doctor will tell you how much to drink/);
  });
});
