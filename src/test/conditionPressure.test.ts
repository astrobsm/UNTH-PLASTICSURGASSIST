/**
 * Pressure sore review (condition review): staging, the plan it builds and the
 * shared care plan (medicines, nutrition, hydration, DVT).
 */
import 'fake-indexeddb/auto';
import { describe, expect, it } from 'vitest';
import { buildPlan, buildTemplate, completeness, computeScores, emptyTemplateData, templateFlags, templateSummary } from '../clinical/templates/engine';
import { PRESSURE_DEF, osteomyelitisLikely, stageOf } from '../clinical/conditions/pressure';
import { careNutrition, packStateFor, suggestedItems } from '../clinical/conditions/carePlan';
import { CONDITIONS } from '../clinical/conditions';
import { collectRequests } from '../clinical/templates/fieldRequests';
import type { Answers } from '../clinical/templates/types';

const base = (): Answers => ({
  pi_red: { temp: 37, hr: 82, emergency: ['None'] },
  pi_pt: { immobility: ['Spinal cord injury — paraplegia'], sensation: 'Absent', urine: 'Suprapubic catheter', faeces: 'Bowel programme', acquired: 'At home / in the community', dm: 'No', kidney: 'None known', allergies: 'None known', meds: 'Baclofen 10 mg TDS' },
  pi_ulcer: { site: 'Sacrum / coccyx', side: 'Midline', stage: 'Stage 3 — full-thickness skin loss (fat visible; no fascia, muscle or bone)', duration_wk: 6, trajectory: 'First review' },
  measure: { length: 6, width: 4 },
  bed: { granulation: 40, slough: 60, necrosis: 0, exudate_amt: 'Moderate', edge: 'Advancing / attached', periwound: ['Healthy'] },
  infection: { local_covert: ['None'], local_overt: ['None'], spreading: ['None'], systemic: ['None'] },
  pi_risk: { braden_0: '2 — very limited', braden_1: '2 — very moist', braden_2: '2 — chairfast', braden_3: '2 — very limited', braden_4: '2 — probably inadequate', braden_5: '1 — problem', surface: 'Ordinary hospital / home mattress', reposition: 'Irregularly', cushion: 'Sits on an ordinary cushion' },
  pi_care: { pain: 3, surgery: 'Not yet considered' },
  nutrition: { sex: 'Male', wh_measured: 'Measured / known', weight: 60, height: 175, muac: 24, wt_loss: '5–10%', acute: 'No' },
});
const t = buildTemplate('condition_review', 'pressure_injury', { ageYears: 34 });
const planText = (a: Answers) => buildPlan(t, a).map(l => `${l.domain}: ${l.text}`).join('\n');
const set = (a: Answers, s: string, patch: Record<string, any>): Answers => ({ ...a, [s]: { ...(a[s] || {}), ...patch } });

describe('the pressure sore review', () => {
  it('is offered in the encounter record and assembles its sections', () => {
    expect(CONDITIONS.map(c => c.id)).toEqual(expect.arrayContaining(['dfu', 'pressure_injury']));
    expect(t.title).toBe('Pressure sore review');
    const ids = t.sections.map(s => s.id);
    expect(ids).toEqual(expect.arrayContaining(['pi_red', 'pi_pt', 'pi_ulcer', 'measure', 'bed', 'infection', 'pi_risk', 'pi_care', 'manage', 'nutrition', 'vte', 'care_consent']));
    expect(emptyTemplateData(t, 34).procedureLabel).toBe('Pressure sore review');
  });

  it('stages, scores Braden and PUSH, and builds the diagnosis', () => {
    const a = base();
    expect(stageOf(a)).toBe(3);
    const sc = Object.fromEntries(computeScores(t, a).map(s => [s.id, s.result]));
    expect(sc.npiap_stage.value).toBe('Stage 3');
    expect(sc.braden.value).toBe(11);
    expect(sc.braden.band).toBe('High risk');
    expect(sc.push).toBeTruthy();
    expect(PRESSURE_DEF.diagnosis(a)).toBe('Stage 3 sacrum/coccyx pressure injury; Braden 11; paraplegia');
    const s = templateSummary(t, { ...emptyTemplateData(t, 34), answers: a, plan: buildPlan(t, a, []) });
    expect(s.diagnosis).toMatch(/^Stage 3 sacrum\/coccyx pressure injury/);
  });

  it('plans off-loading first: repositioning, an active mattress, seating limits, debridement — no antibiotics when uninfected', () => {
    const txt = planText(base());
    expect(txt).toMatch(/Reposition every 2 hours/);
    expect(txt).toMatch(/Active support surface/);
    expect(txt).toMatch(/limit sitting to 60 minutes/);
    expect(txt).toMatch(/Debride devitalised tissue/);
    expect(txt).toMatch(/No systemic antibiotics/);
    expect(PRESSURE_DEF.infection(base())).toBeNull();
    expect(templateFlags(t, base()).some(f => /Braden 12 or below/.test(f.text))).toBe(true);
  });

  it('a stable heel eschar is left alone; an unstable one is an urgent alert', () => {
    const heel = set(base(), 'pi_ulcer', { site: 'Heel', side: 'Right', stage: 'Unstageable — base hidden by slough or eschar', heel_eschar: 'Stable — dry, adherent, intact, no redness' });
    const txt = planText(heel);
    expect(txt).toMatch(/Stable heel eschar: leave it intact/);
    expect(txt).not.toMatch(/Debride devitalised tissue/);
    expect(txt).toMatch(/ABPI \/ foot pulses before treating a heel injury/);
    const unstable = set(heel, 'pi_ulcer', { heel_eschar: 'Unstable — boggy, soft, draining or red at the edge' });
    expect(templateFlags(t, unstable).some(f => f.severity === 'urgent' && /Unstable heel eschar/.test(f.text))).toBe(true);
  });

  it('stage 4 over bone: osteomyelitis work-up, IV antibiotic pack, flap pathway', () => {
    const a = set(set(base(), 'pi_ulcer', { stage: 'Stage 4 — full-thickness tissue loss (fascia, muscle, tendon, cartilage or bone)', probe: 'Positive — bone felt' }), 'bed', { exposed: ['Bone'] });
    expect(osteomyelitisLikely(a)).toBe(true);
    const txt = planText(a);
    expect(txt).toMatch(/Bone biopsy for histology and culture/);
    expect(txt).toMatch(/Plain X-ray, then MRI/);
    expect(txt).toMatch(/Flap reconstruction once optimised/);
    expect(PRESSURE_DEF.infection(a)).toBe('ssti_iv');
    const items = suggestedItems('antibiotics', packStateFor(PRESSURE_DEF, a, 34)).map(i => i.name);
    // Owner decision P2 (30 Dec 2026): the IV skin pack starts with cloxacillin.
    expect(items).toContain('Cloxacillin');
  });

  it('sepsis and crepitus are emergencies; faecal soiling and hospital-acquired injuries are flagged', () => {
    const sep = set(set(base(), 'infection', { systemic: ['Fever > 38 °C', 'Tachycardia'] }), 'pi_red', { temp: 38.9, hr: 118 });
    expect(templateFlags(t, sep).some(f => f.severity === 'urgent' && /sepsis/.test(f.text))).toBe(true);
    expect(planText(sep)).toMatch(/anaerobic cover \(add metronidazole\)/);
    expect(PRESSURE_DEF.infection(set(base(), 'pi_red', { emergency: ['Crepitus / gas in the tissues'] }))).toBe('necrotising');
    const soiled = set(set(base(), 'pi_pt', { faeces: 'Incontinent', acquired: 'In this hospital' }), 'pi_red', { emergency: ['Autonomic dysreflexia (spinal injury at T6 or above: pounding headache, high BP, flushing)'] });
    const flags = templateFlags(t, soiled).map(f => f.text).join('\n');
    expect(flags).toMatch(/Faecal incontinence soiling/);
    expect(flags).toMatch(/incident report/);
    expect(flags).toMatch(/Autonomic dysreflexia/);
  });

  it('feeds the nutrition engine the wound (NPIAP 30–35 kcal/kg) and the care plan its VTE line', () => {
    const nut = careNutrition(PRESSURE_DEF, base(), 34);
    expect(nut.targets.kcal).toBeGreaterThan(1700);
    expect(nut.targets.proteinG).toBeGreaterThan(70);
    const a = set(base(), 'vte', { caprini: ['Bed rest / medical patient at bed rest', 'Acute spinal cord injury (< 1 month)'] });
    expect(planText(a)).toMatch(/Hydration: [\d,]+ mL a day/);
    expect(planText(a)).toMatch(/VTE prophylaxis: Caprini \d+/);
  });

  it('every required question counts, and blank results can be requested', () => {
    expect(completeness(t, {}).missing.length).toBeGreaterThan(10);
    const reqs = collectRequests(t, { ...emptyTemplateData(t, 34), answers: base(), fieldStatus: { 'pi_ulcer.osteo_img': 'requested', 'pi_ulcer.bone_bx': 'requested', 'pi_pt.albumin': 'requested' } } as any);
    expect(reqs.map(r => r.test)).toEqual(expect.arrayContaining(['Plain X-ray ± MRI of the bone under the pressure injury (osteomyelitis)', 'Bone biopsy — histology and culture', 'Serum albumin']));
  });
});
