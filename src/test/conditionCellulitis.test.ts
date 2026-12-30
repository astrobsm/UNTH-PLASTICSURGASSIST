/**
 * Cellulitis / abscess / necrotising soft-tissue infection review (condition
 * review): Eron class, drainage, the necrotising red flags and the antibiotic
 * choices. Synthetic answers only.
 */
import 'fake-indexeddb/auto';
import { describe, expect, it } from 'vitest';
import { buildPlan, buildTemplate, completeness, computeScores, emptyTemplateData, templateFlags, templateSummary } from '../clinical/templates/engine';
import { CELLULITIS_DEF, drainedOnly, necrotising } from '../clinical/conditions/cellulitis';
import { CONDITION_BY_ID } from '../clinical/conditions';
import { packStateFor } from '../clinical/conditions/carePlan';
import type { Answers } from '../clinical/templates/types';

// Until the coordinator registers it in CONDITIONS, make the engine find it.
if (!CONDITION_BY_ID.cellulitis) CONDITION_BY_ID.cellulitis = CELLULITIS_DEF;

const ERON_II = 'Class II — unwell (fever, feeling ill) or an illness that may slow recovery (diabetes, obesity, lymphoedema, kidney or liver disease)';
const ERON_III = 'Class III — very unwell (confusion, fast pulse, fast breathing, low blood pressure), unstable illness, or the limb is threatened';

const base = (): Answers => ({
  cl_red: { temp: 37.9, hr: 92, rr: 16, sbp: 128, nsti: ['None'], eron: ERON_II, wbc: 12, hb: 13, crp: 60, na: 138, creat: 80, rbs: 6.1 },
  cl_pt: { conditions: ['None'], mrsa: 'No', pregnant: 'Not applicable', tetanus: 'Up to date (within 10 years)', abx_allergy: 'None known', allergies: 'None known', meds: 'None' },
  cl_inf: { type: 'Cellulitis (spreading redness, no pus collection)', site: 'Thigh or leg', side: 'Left', days: 3, cause: "Broken skin: athlete's foot (tinea), eczema, scratching",
    extent_cm: 12, edge_marked: 'Yes', trend: 'First visit — not marked before', both_legs: 'No', recurrence: ["Athlete's foot (tinea pedis)"], us: 'Not done', xray: 'Not done', culture: 'Not done', blood_cx: 'Not done' },
  cl_plan: { management: 'Home on tablets — review in 48 hours', route: 'None', pain: 5 },
  nutrition: { sex: 'Male', wh_measured: 'Measured / known', weight: 72, height: 172, acute: 'No' },
});
const t = buildTemplate('condition_review', 'cellulitis', { ageYears: 40 });
const planOf = (a: Answers, tt = t) => buildPlan(tt, a).map(l => `${l.domain}: ${l.text}`).join('\n');
const set = (a: Answers, s: string, patch: Record<string, any>): Answers => ({ ...a, [s]: { ...(a[s] || {}), ...patch } });

describe('the cellulitis / abscess / NSTI review', () => {
  it('assembles its sections at every age, with unique labels, valid showIf and rules that never throw', () => {
    for (const age of [null, 0, 3, 12, 14, 16, 17, 30, 80]) {
      const tt = buildTemplate('condition_review', 'cellulitis', { ageYears: age });
      const ids = tt.sections.map(s => s.id);
      expect(ids).toEqual(expect.arrayContaining(['cl_red', 'complete', 'cl_pt', 'cl_inf', 'cl_plan', 'bundle', 'nutrition', 'psych', 'counselling', 'care_consent']));
      expect(new Set(ids).size).toBe(ids.length);
      const labels = tt.sections.flatMap(s => s.questions.map(q => q.label));
      const dupes = labels.filter((l, i) => labels.indexOf(l) !== i);
      expect(dupes, `age ${age}`).toEqual([]);
      const full: Answers = {};
      for (const s of tt.sections) {
        const qids = s.questions.map(q => q.id);
        full[s.id] = {};
        for (const q of s.questions) {
          if (q.showIf) expect(qids, `${s.id}/${q.id}`).toContain(q.showIf.q);
          for (const rf of q.redFlags || []) expect(q.options).toContain(rf);
          full[s.id][q.id] = q.type === 'number' ? 1 : q.type === 'multiselect' ? [q.options![1] ?? q.options![0]] : q.options ? q.options[q.options.length - 1] : 'x';
        }
      }
      for (const a of [{}, full, base()]) {
        expect(() => { computeScores(tt, a); templateFlags(tt, a); buildPlan(tt, a, []); completeness(tt, a); templateSummary(tt, { ...emptyTemplateData(tt), answers: a, plan: buildPlan(tt, a, []) }); }).not.toThrow();
      }
    }
    expect(CELLULITIS_DEF.differentials!({ ageYears: 40, minor: false, under16: false, under13: false }).filter(d => d.mustExclude).map(d => d.id)).toEqual(['nsti']);
  });

  it('builds the diagnosis, the Eron score and LRINEC (reused)', () => {
    const a = base();
    expect(CELLULITIS_DEF.diagnosis(a)).toBe('Cellulitis of the left thigh or leg; Eron II; 3 days');
    const sc = Object.fromEntries(computeScores(t, a).map(s => [s.id, s.result]));
    expect(sc.eron.value).toBe('II');
    expect(sc.lrinec.value).toBe('1/13'); // WBC 12 → 0, Hb 13 → 1
    expect(templateSummary(t, { ...emptyTemplateData(t, 40), answers: a, plan: buildPlan(t, a, []) }).diagnosis).toMatch(/^Cellulitis of the left thigh/);
  });

  it('Eron II, by mouth: cloxacillin first line, the oral pack, elevation, tinea, review at 48 h', () => {
    const a = base();
    expect(CELLULITIS_DEF.infection(a)).toBe('ssti_oral');
    expect(packStateFor(CELLULITIS_DEF, a, 40).infection).toBe('ssti_oral');
    const txt = planOf(a);
    expect(txt).toMatch(/cloxacillin 500 mg four times daily/);
    expect(txt).toMatch(/Raise the leg above the hip/);
    expect(txt).toMatch(/athlete's foot/);
    expect(txt).toMatch(/Review at 48 hours/);
    expect(txt).toMatch(/think of venous eczema, DVT or gout/);
    expect(txt).toMatch(/No anti-embolism stockings on an infected leg/);
    expect(txt).not.toMatch(/Mark the edge of the redness/);
    expect(planOf(set(a, 'cl_inf', { edge_marked: 'No' }))).toMatch(/Mark the edge of the redness/);
  });

  it('penicillin allergy → clindamycin; face → co-amoxiclav; MRSA → doxycycline', () => {
    expect(planOf(set(base(), 'cl_pt', { abx_allergy: 'Penicillin — mild (rash only)' }))).toMatch(/clindamycin 300 mg four times daily/);
    expect(planOf(set(base(), 'cl_inf', { site: 'Face' }))).toMatch(/near the eyes or nose: co-amoxiclav 625 mg/);
    expect(planOf(set(base(), 'cl_pt', { mrsa: 'Yes' }))).toMatch(/MRSA risk: add doxycycline 100 mg/);
  });

  it('Eron III: admit, IV cloxacillin, blood cultures, IV-to-oral switch; MRSA adds vancomycin', () => {
    const a = set(base(), 'cl_red', { eron: ERON_III });
    expect(CELLULITIS_DEF.infection(a)).toBe('ssti_iv');
    const txt = planOf(a);
    expect(txt).toMatch(/Admit for IV antibiotics/);
    expect(txt).toMatch(/cloxacillin 2 g 6-hourly/);
    expect(txt).toMatch(/Blood cultures before the first IV dose/);
    expect(txt).toMatch(/Switch IV to tablets/);
    expect(planOf(set(a, 'cl_pt', { mrsa: 'Yes' }))).toMatch(/vancomycin 15 mg\/kg/);
    expect(planOf(set(a, 'cl_pt', { conditions: ['Diabetes'] }))).toMatch(/co-amoxiclav 1.2 g 8-hourly/);
  });

  it('red flags: surgery today and ceftriaxone + metronidazole + clindamycin at once; severe allergy swaps in ciprofloxacin', () => {
    const a = set(base(), 'cl_red', { nsti: ['Pain out of proportion to what is seen', 'Crackling under the skin (gas)'] });
    expect(necrotising(a)).toBe(true);
    expect(CELLULITIS_DEF.infection(a)).toBe('necrotising');
    expect(templateFlags(t, a).some(f => f.severity === 'urgent' && /surgery today/.test(f.text))).toBe(true);
    const txt = planOf(a);
    expect(txt).toMatch(/emergency exploration \/ debridement/);
    expect(txt).toMatch(/ceftriaxone 2 g once daily \+ metronidazole 500 mg 8-hourly \+ clindamycin 600 mg 8-hourly/);
    expect(txt).not.toMatch(/cloxacillin 500 mg/);
    const allergic = planOf(set(a, 'cl_pt', { abx_allergy: 'Severe beta-lactam allergy (anaphylaxis, angioedema, severe skin reaction)' }));
    expect(allergic).toMatch(/ciprofloxacin 400 mg IV 12-hourly in place of ceftriaxone/);
    expect(planOf(set(a, 'cl_pt', { mrsa: 'Yes' }))).toMatch(/vancomycin/);
    // Perineum: Fournier pointer.
    expect(planOf(set(a, 'cl_inf', { site: 'Perineum, genitals or around the anus' }))).toMatch(/Fournier’s gangrene review/);
  });

  it('LRINEC 6 or more flags surgical exclusion even without a red flag', () => {
    const a = set(base(), 'cl_red', { crp: 200, wbc: 20, hb: 10, na: 130 });
    expect(templateFlags(t, a).some(f => /LRINEC 6 or more/.test(f.text))).toBe(true);
  });

  it('abscess: drain it; a drained simple abscess needs no antibiotic', () => {
    const abs = set(set(base(), 'cl_red', { eron: 'Class I — well, no fever, no uncontrolled illness' }), 'cl_inf', { type: 'Abscess (a collection of pus), little redness around it', site: 'Buttock', abscess_cm: 4, fluctuant: 'Fluctuant / pointing', drained: 'Needed, not done yet' });
    expect(CELLULITIS_DEF.infection(abs)).toBeNull();
    expect(planOf(abs)).toMatch(/Incision and drainage of the abscess/);
    expect(planOf(abs)).toMatch(/Drain the abscess first/);
    const done = set(abs, 'cl_inf', { drained: 'Drained at the bedside / in clinic', packing: 'Loosely packed — remove in 24–48 h' });
    expect(drainedOnly(done)).toBe(true);
    expect(planOf(done)).toMatch(/no antibiotic needed/);
    expect(planOf(done)).toMatch(/Packing: remove or change/);
  });

  it('eye signs: same-day ophthalmology and ENT, CT orbits', () => {
    const a = set(base(), 'cl_inf', { site: 'Around the eye (eyelids)', eye: ['Eye pushed forward'] });
    expect(templateFlags(t, a).some(f => f.severity === 'urgent' && /CT of the orbits/.test(f.text))).toBe(true);
    expect(planOf(a)).toMatch(/ophthalmology and ENT today/);
  });

  it('bites, hand and leg-ulcer pointers', () => {
    const dog = set(base(), 'cl_inf', { cause: 'Dog bite' });
    expect(CELLULITIS_DEF.infection(dog)).toBe('bite');
    expect(planOf(dog)).toMatch(/rabies post-exposure prophylaxis/);
    expect(planOf(set(base(), 'cl_inf', { site: 'Hand or finger', side: 'Right' }))).toMatch(/Hand infection review/);
    expect(planOf(set(base(), 'cl_inf', { recurrence: ['Venous disease or leg ulcer', 'Lymphoedema or chronic leg swelling'] }))).toMatch(/Chronic leg ulcer review[\s\S]*Lymphoedema service|Lymphoedema service[\s\S]*Chronic leg ulcer review/);
  });

  it('children get no adult regimen', () => {
    const child = buildTemplate('condition_review', 'cellulitis', { ageYears: 8 });
    const a = set(base(), 'cl_red', { nsti: ['Grey or black skin'] });
    const txt = planOf(a, child);
    expect(txt).toMatch(/Child: antibiotic and dose by weight/);
    expect(txt).not.toMatch(/ceftriaxone 2 g once daily/);
    expect(planOf(base(), child)).not.toMatch(/cloxacillin 500 mg/);
    expect(planOf(base(), buildTemplate('condition_review', 'cellulitis', { ageYears: null }))).toMatch(/Age not recorded: antibiotic and dose by weight/);
  });
});
