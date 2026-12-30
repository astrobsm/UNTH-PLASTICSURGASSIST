/**
 * Diabetic foot ulcer review (condition review): grading, the plan it builds
 * and the shared care plan (medicines, nutrition, hydration, DVT).
 */
import 'fake-indexeddb/auto';
import { describe, expect, it } from 'vitest';
import { buildPlan, buildTemplate, completeness, computeScores, templateSummary, emptyTemplateData } from '../clinical/templates/engine';
import { DFU_DEF, dfuDecision, dfuLimbSalvage, iwgdfGrade, sinbad } from '../clinical/conditions/dfu';
import { diabeticFootService } from '../services/diabeticFootService';
import { templateFlags } from '../clinical/templates/engine';
import { careNutrition, hydrationPlan, packStateFor, suggestedItems } from '../clinical/conditions/carePlan';
import { CONDITIONS } from '../clinical/conditions';
import { collectRequests } from '../clinical/templates/fieldRequests';
import { catalogueDrugIdFor } from '../services/prescriptionSaveService';
import { buildPack, INFECTION_LABEL, type InfectionKind } from '../clinical/prescribing/quickPacks';
import type { Answers } from '../clinical/templates/types';

const base = (): Answers => ({
  dfu_red: { temp: 37.2, hr: 84, rr: 16, wbc: 9, emergency: ['None'] },
  dfu_dm: { dm_type: 'Type 2', dm_tx: ['Metformin'], kidney: 'None known', smoking: 'Never', allergies: 'None known', meds: 'Metformin 1 g BD' },
  dfu_ulcer: { side: 'Right', site: 'Forefoot — plantar (metatarsal heads)', duration_wk: 3, cause: 'Neuropathic', depth: 'Superficial — skin and subcutis only', gangrene: 'None', wagner: '1 — superficial ulcer', trajectory: 'First review' },
  measure: { length: 2, width: 1.5 },
  dfu_perf: { dp: 'Palpable', pt: 'Palpable', abi: 1.0 },
  dfu_neuro: { monofilament: 'Not felt at one or more sites — protective sensation lost' },
  dfu_inf: { local: ['None'] },
  dfu_off: { offload: 'Own footwear' },
  nutrition: { sex: 'Male', wh_measured: 'Measured / known', weight: 70, height: 172, muac: 28, wt_loss: '< 5%', acute: 'No' },
});
const t = buildTemplate('condition_review', 'dfu', { ageYears: 55 });
const planText = (a: Answers, tt = t) => buildPlan(tt, a).map(l => `${l.domain}: ${l.text}`).join('\n');
const set = (a: Answers, s: string, patch: Record<string, any>): Answers => ({ ...a, [s]: { ...(a[s] || {}), ...patch } });

describe('the template', () => {
  it('assembles the condition sections, then nutrition, psychological, counselling, VTE and consent', () => {
    expect(t.id).toBe('condition_review:dfu');
    expect(t.title).toBe('Diabetic foot ulcer review');
    const ids = t.sections.map(s => s.id);
    // Red flags, then the shared "complete assessment" (head-to-toe screen and differentials).
    expect(ids.slice(0, 5)).toEqual(['dfu_red', 'complete', 'dfu_dm', 'dfu_ulcer', 'measure']);
    expect(ids).toEqual(expect.arrayContaining(['dfu_perf', 'dfu_neuro', 'dfu_inf', 'dfu_off', 'manage', 'bundle', 'nutrition', 'psych', 'counselling', 'vte', 'care_consent']));
    expect(emptyTemplateData(t, 55).procedureLabel).toBe('Diabetic foot ulcer review');
    expect(CONDITIONS.map(c => c.id)).toContain('dfu');
  });

  it('a child gets the child sections and no adult doses', () => {
    const c = buildTemplate('condition_review', 'dfu', { ageYears: 12 });
    expect(c.sections.find(s => s.id === 'vte')!.title).toMatch(/child/);
    const a = set(set(base(), 'dfu_inf', { local: ['Swelling or induration', 'Local warmth'] }), 'dfu_off', { pain: 5 });
    const txt = planText(a, c);
    expect(txt).toMatch(/weight-based child doses/);
    expect(txt).not.toMatch(/Ceftriaxone|Co-amoxiclav|co-amoxiclav \)/i);
  });
});

describe('IWGDF / IDSA infection grade', () => {
  it('grades from the local signs, erythema, deep involvement and SIRS', () => {
    expect(iwgdfGrade({})).toBeNull();
    expect(iwgdfGrade(base())).toBe(1);
    const mild = set(base(), 'dfu_inf', { local: ['Swelling or induration', 'Local warmth'], erythema: '0.5–2 cm from the edge' });
    expect(iwgdfGrade(mild)).toBe(2);
    expect(iwgdfGrade(set(mild, 'dfu_inf', { erythema: 'More than 2 cm from the edge' }))).toBe(3);
    expect(iwgdfGrade(set(base(), 'dfu_inf', { local: ['Purulent discharge'], deep: ['Abscess'] }))).toBe(3);
    expect(iwgdfGrade(set(mild, 'dfu_red', { temp: 38.9, hr: 112 }))).toBe(4);
    // SIRS without infection does not make it severe.
    expect(iwgdfGrade(set(base(), 'dfu_red', { temp: 38.9, hr: 112 }))).toBe(1);
    const osteo = set(mild, 'dfu_inf', { xray: 'Osteomyelitis changes' });
    expect(computeScores(t, osteo).find(s => s.id === 'iwgdf')!.result.value).toBe('2(O)');
  });

  it('SINBAD needs all six parts', () => {
    expect(sinbad(base())).toEqual({ total: 2, parts: ['neuropathy', 'area ≥ 1 cm²'] });
    expect(sinbad(set(base(), 'dfu_perf', { pt: undefined }))).toBeNull();
  });
});

describe('the plan it builds', () => {
  it('an uninfected neuropathic plantar ulcer: no antibiotics, non-removable offloading, X-ray and Doppler requested', () => {
    const txt = planText(base());
    expect(txt).toMatch(/No antibiotics for an uninfected ulcer/);
    expect(txt).not.toMatch(/Suggested antibiotics/);
    expect(txt).toMatch(/Non-removable knee-high offloading/);
    expect(txt).toMatch(/Plain X-ray of the foot/);
    expect(txt).toMatch(/Arterial Doppler with ABPI and toe pressures/);
    expect(txt).toMatch(/HbA1c/);
  });

  it('moderate infection: IV ceftriaxone + metronidazole suggested; penicillin allergy switches to ciprofloxacin + clindamycin', () => {
    const mod = set(base(), 'dfu_inf', { local: ['Swelling or induration', 'Local warmth', 'Purulent discharge'], erythema: 'More than 2 cm from the edge' });
    expect(DFU_DEF.infection(mod)).toBe('diabetic_foot');
    const txt = planText(mod);
    expect(txt).toMatch(/Suggested antibiotics \(diabetic foot infection\).*Ceftriaxone 2 g IV.*Metronidazole 500 mg IV/);
    expect(txt).toMatch(/Deep tissue sample/);
    expect(txt).toMatch(/Removable knee-high walker/);
    expect(txt).not.toMatch(/Non-removable knee-high offloading/);
    const allergic = set(mod, 'dfu_dm', { allergies: 'Penicillin — rash' });
    const txt2 = planText(allergic);
    expect(txt2).toMatch(/Ciprofloxacin 500 mg oral.*Clindamycin 300 mg oral/);
    expect(txt2).not.toMatch(/Ceftriaxone 2 g/);
  });

  it('a mild infection gets the oral pack; wet gangrene the necrotising pack and urgent surgery', () => {
    const mild = set(base(), 'dfu_inf', { local: ['Swelling or induration', 'Local warmth'] });
    expect(DFU_DEF.infection(mild)).toBe('ssti_oral');
    const wet = set(mild, 'dfu_ulcer', { gangrene: 'Wet gangrene' });
    expect(DFU_DEF.infection(wet)).toBe('necrotising');
    const plan = buildPlan(t, wet);
    expect(plan.some(l => l.priority === 'urgent' && /Urgent surgical debridement/.test(l.text))).toBe(true);
  });

  it('severe ischaemia: urgent vascular referral, no sharp debridement, no non-removable cast', () => {
    const isch = set(base(), 'dfu_perf', { dp: 'Absent', pt: 'Absent', toe_p: 22 });
    const plan = buildPlan(t, isch);
    expect(plan.some(l => l.priority === 'urgent' && /Urgent vascular surgery referral/.test(l.text))).toBe(true);
    const txt = planText(isch);
    expect(txt).toMatch(/keep dry gangrene dry/);
    expect(txt).not.toMatch(/Sharp debridement of callus/);
    expect(txt).not.toMatch(/Non-removable knee-high offloading/);
    expect(txt).toMatch(/Statin and an antiplatelet/);
    expect(computeScores(t, isch).find(s => s.id === 'wifi')!.result.value).toBe('W1 I3 fI0');
  });

  it('nutrition, hydration and DVT prophylaxis come from the shared engines', () => {
    const a = set(base(), 'vte', { caprini: ['Age 41–60', 'Bed rest / medical patient at bed rest', 'Malignancy (present or previous)'] });
    const txt = planText(a);
    expect(txt).toMatch(/Nutrition: Energy ≈ [\d,]+ kcal\/day and protein ≈ \d+ g\/day/);
    expect(txt).toMatch(/Carbohydrate control/);
    expect(txt).toMatch(/Hydration: [\d,]+ mL a day ≈ \d+ cups/);
    expect(txt).toMatch(/VTE prophylaxis: Caprini 4 \(high risk\): .*Enoxaparin 40 mg SC/);
    const nut = careNutrition(DFU_DEF, a, 55);
    expect(nut.targets.kcal).toBeGreaterThan(1200);
    expect(hydrationPlan(nut, false)!.ml).toBeGreaterThan(1000);
    // No weight: the plan asks for one rather than guessing.
    const noWt = set(a, 'nutrition', { wh_measured: 'Not measurable', weight: undefined, height: undefined, muac: undefined, tibia: undefined });
    expect(planText(noWt)).toMatch(/Weigh the patient/);
  });

  it('kidney disease: heparin instead of enoxaparin, and the renal line', () => {
    const a = set(set(base(), 'dfu_dm', { kidney: 'CKD — not on dialysis', egfr: 25 }), 'vte', { caprini: ['Age 61–74', 'Bed rest / medical patient at bed rest', 'Malignancy (present or previous)'] });
    const items = suggestedItems('vte', packStateFor(DFU_DEF, a, 65)).map(i => i.key);
    expect(items).toContain('heparin');
    expect(items).not.toContain('enoxaparin');
    expect(planText(a)).toMatch(/Kidney disease: renally adjusted doses/);
  });

  it('the summary carries the working diagnosis', () => {
    const a = set(base(), 'dfu_inf', { local: ['Swelling or induration', 'Local warmth'] });
    const d = { ...emptyTemplateData(t, 55), answers: a, plan: buildPlan(t, a) };
    expect(templateSummary(t, d).diagnosis).toBe('Right forefoot — plantar (metatarsal heads) neuropathic diabetic foot ulcer; Wagner 1; IWGDF infection grade 2 (mild); type 2 diabetes');
  });

  it('required items are counted for completeness', () => {
    const c = completeness(t, {});
    expect(c.missing.map(m => m.label)).toEqual(expect.arrayContaining(['Wagner grade', 'Temperature', 'Allergies', '10 g monofilament (3 sites each foot)']));
  });
});

describe('requests from the review', () => {
  it('Doppler, culture, blood cultures and WBC are requestable', () => {
    const a = set(set(base(), 'dfu_perf', { doppler: 'Not done' }), 'dfu_red', { wbc: undefined });
    const d = { ...emptyTemplateData(t, 55), answers: a, plan: [], fieldStatus: { 'dfu_perf.doppler': 'requested' as const, 'dfu_red.wbc': 'requested' as const, 'dfu_inf.culture': 'requested' as const } };
    expect(collectRequests(t, d).map(r => r.test)).toEqual(expect.arrayContaining([
      'Arterial Doppler ultrasound of the lower limbs with ABPI and toe pressures', 'Full blood count (FBC)', 'Deep tissue / bone culture (M/C/S)',
    ]));
  });
});

describe('Prescribe: pack medicines resolve to catalogue drugs', () => {
  it('every drug the DFU-relevant packs can suggest has a catalogue entry', () => {
    // Every pack kind, so a new regimen cannot slip in without a catalogue entry.
    const kinds = Object.keys(INFECTION_LABEL) as InfectionKind[];
    const screen = { conditions: [] as any[], otherAllergies: '' };
    const names = new Set<string>();
    for (const infection of kinds) for (const pen of [false, true]) {
      const s = { ageYears: 50, screen: { ...screen, conditions: (pen ? ['penicillin_allergy'] : []) as any[] }, pain: 'severe' as const, nilByMouth: false, infection, vte: 'highest' as const, bleedingRisk: false, cancerSurgery: false };
      for (const k of ['antibiotics', 'analgesia', 'vte'] as const) buildPack(k, s).items.filter(i => i.route !== 'other').forEach(i => names.add(i.name));
    }
    // Not in the prescribing catalogue: prescribed as written, without the catalogue's "how to take it" line.
    const NOT_IN_CATALOGUE = ['Pantoprazole', 'Flucloxacillin', 'Tetanus toxoid'];
    const missing = [...names].filter(n => !catalogueDrugIdFor(n) && !NOT_IN_CATALOGUE.includes(n));
    expect(missing).toEqual([]);
    expect(catalogueDrugIdFor('Unfractionated heparin')).toBeTruthy();
  });
  it('the awkward names map to the right drug', () => {
    expect(catalogueDrugIdFor('Amoxicillin-clavulanate (co-amoxiclav)')).toBeTruthy();
    expect(catalogueDrugIdFor('Amoxicillin-clavulanate (co-amoxiclav)')).not.toBe(catalogueDrugIdFor('Amoxicillin'));
  });
});

describe('limb salvage or amputation — the Limb Salvage pathway, reused', () => {
  const complete = (a: Answers) => set(set(set(a, 'dfu_dm', { egfr: 85, hba1c: 7.2, rbs: 8, dm_years: 6 }), 'dfu_inf', { xray: 'Normal' }), 'dfu_off', { ambulation: 'Walks independently' });

  it('needs the Wagner grade before it scores', () => {
    expect(dfuLimbSalvage(set(base(), 'dfu_ulcer', { wagner: undefined }), 55)).toBeNull();
    expect(dfuDecision({}, 55)).toBeNull();
  });

  it('a superficial neuropathic ulcer with good perfusion: salvage likely, not provisional', () => {
    const r = dfuLimbSalvage(complete(base()), 55)!;
    expect(r.riskCategory).toBe('low_risk_limb_salvage_likely');
    expect(r.limbSalvageProbability).toBe(90);
    expect(r.provisional).toBe(false);
    expect(r.intervention).not.toMatch(/amputation/);
    // The total is the sum of the scored parts — the service's own arithmetic.
    expect(r.totalScore).toBe(r.components.reduce((s, c) => s + (c.score ?? 0), 0));
    const sc = computeScores(t, complete(base())).find(x => x.id === 'limb_salvage')!;
    expect(sc.result.band).toBe('Low Risk - Limb Salvage Likely');
    expect(planText(complete(base()))).toMatch(/Limb salvage vs amputation \(Limb Salvage pathway\): low risk - limb salvage likely — score \d+, salvage ≈ 90%/);
  });

  it('agrees with the Limb Salvage page: the same parts give the same Wagner and WIfI scores', () => {
    const r = dfuLimbSalvage(complete(base()), 55)!;
    expect(r.components.find(c => c.name === 'Wagner')!.score).toBe(diabeticFootService.calculateWagnerScore(1).score);
    expect(r.components.find(c => c.name === 'WIfI')!.score).toBe(diabeticFootService.calculateWIfIScore(1, 0, 0).score);
  });

  it('whole-foot gangrene with sepsis and no flow points to a major amputation, with an alert and a plan line', () => {
    let a = complete(base());
    a = set(a, 'dfu_red', { temp: 39, hr: 120, rr: 26, wbc: 19, sbp: 95, emergency: ['Wet gangrene'] });
    a = set(a, 'dfu_ulcer', { wagner: '5 — gangrene of the whole foot', gangrene: 'Gangrene beyond the toes', depth: 'Deep — bone or joint' });
    a = set(a, 'dfu_perf', { dp: 'Absent', pt: 'Absent', abi: 0.55, doppler: 'Absent signal' });
    a = set(a, 'dfu_inf', { local: ['Swelling or induration', 'Purulent discharge'], erythema: 'More than 2 cm from the edge', crp: 180 });
    const r = dfuLimbSalvage(a, 72)!;
    expect(r.intervention).toBe('above_knee_amputation');
    expect(r.tone).toBe('danger');
    expect(templateFlags(t, a).some(f => /Limb Salvage pathway: high risk to the limb/.test(f.text))).toBe(true);
    expect(planText(a)).toMatch(/leading option: Above-Knee Amputation \(AKA\)\. The decision is the consultant's/);
    const d = dfuDecision(a, 72)!;
    expect(d.option).toMatch(/^Above-Knee Amputation/);
    expect(d.recommendations.length).toBeGreaterThan(3);
    // An ABPI under 0.5 no longer overrides source control: whole-foot gangrene
    // with sepsis stays an amputation, with the vascular work-up deciding the level.
    const isch = dfuLimbSalvage(set(a, 'dfu_perf', { abi: 0.35 }), 72)!;
    expect(isch.intervention).toBe('above_knee_amputation');
    expect(isch.recommendations.some(r => /Not revascularisation first/.test(r))).toBe(true);
  });

  it('severe ischaemia without sepsis or whole-foot gangrene: revascularisation first', () => {
    let a = complete(base());
    a = set(a, 'dfu_ulcer', { wagner: '4 — gangrene of the toes or forefoot', gangrene: 'Dry gangrene — toe(s)', depth: 'Deep — bone or joint' });
    a = set(a, 'dfu_perf', { dp: 'Absent', pt: 'Absent', abi: 0.35, doppler: 'Monophasic' });
    a = set(a, 'dfu_inf', { local: ['Swelling or induration', 'Local warmth'], erythema: '0.5–2 cm from the edge', xray: 'Normal' });
    const r = dfuLimbSalvage(a, 66)!;
    expect(r.intervention).toBe('revascularization_first');
    // ...but definite sepsis puts source control first.
    const septic = set(a, 'dfu_red', { temp: 39, hr: 120, rr: 26, wbc: 19, sbp: 95 });
    expect(dfuLimbSalvage(septic, 66)!.intervention).not.toBe('revascularization_first');
  });

  it('lists what is missing and stays provisional while perfusion is unknown', () => {
    const a = set(base(), 'dfu_perf', { dp: undefined, pt: undefined, abi: undefined });
    const r = dfuLimbSalvage(a, null)!;
    expect(r.provisional).toBe(true);
    expect(r.missing).toEqual(expect.arrayContaining(['Pulses, ABPI, toe pressure or Doppler (arterial)', 'eGFR (kidney)', 'Age (patient record)', 'Walking before the ulcer']));
    expect(planText(a)).toMatch(/provisional until assessed/);
  });
});

describe('the Limb Salvage pathway text follows IWGDF / IDSA 2023', () => {
  it('no 6-week IV-only rule and no mg/dL glucose targets', () => {
    let a = set(base(), 'dfu_ulcer', { wagner: '3 — deep ulcer with abscess, osteomyelitis or septic arthritis', depth: 'Deep — bone or joint', probe: 'Positive — bone felt' });
    a = set(a, 'dfu_inf', { local: ['Swelling or induration', 'Local warmth'], deep: ['Osteomyelitis'], xray: 'Osteomyelitis changes' });
    const r = dfuLimbSalvage(set(a, 'dfu_dm', { egfr: 85 }), 55)!;
    const all = r.recommendations.join('\n');
    expect(all).not.toMatch(/mg\/dL|6-week course of targeted IV/);
    expect(all).toMatch(/6 weeks if no bone is resected, about 3 weeks after a minor amputation/);
    expect(all).toMatch(/target 6–10 mmol\/L/);
  });
});
