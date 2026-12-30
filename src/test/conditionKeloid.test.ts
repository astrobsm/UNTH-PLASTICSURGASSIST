/**
 * Keloid / hypertrophic scar review (condition review): scar type, the VSS and
 * POSAS scores, the triamcinolone dose limit by age and weight, never excision
 * alone, radiotherapy timing, and the age sweep. Synthetic answers only.
 */
import 'fake-indexeddb/auto';
import { describe, expect, it } from 'vitest';
import { buildPlan, buildTemplate, computeScores, completeness, emptyTemplateData, templateFlags, templateSummary } from '../clinical/templates/engine';
import { KELOID_DEF, radiotherapyDose, triamcinoloneMaxMg, vssTotal } from '../clinical/conditions/keloidScar';
import { CONDITION_BY_ID } from '../clinical/conditions';
import { packStateFor } from '../clinical/conditions/carePlan';
import type { Answers } from '../clinical/templates/types';

// Until the coordinator registers it in CONDITIONS, make it reachable to the engine for this test.
if (!CONDITION_BY_ID.keloid_scar) CONDITION_BY_ID.keloid_scar = KELOID_DEF;

const base = (): Answers => ({
  kl_red: { warning: ['None'] },
  kl_pt: { sex: 'Female', pregnancy: 'Not pregnant', dm: 'No', conditions: ['None'], fitzpatrick: 'VI — never burns (deeply pigmented skin)', family_history: 'No', allergies: 'None known', meds: 'None' },
  kl_scar: { scar_kind: 'Keloid — grows beyond the edges of the original wound', site: 'Earlobe', site_detail: 'Right lobe', cause: 'Ear piercing', size_cm: 3, number: 'Single', months: 24, symptoms: ['Itch'], function: 'No' },
  kl_scale: { vss_vascularity: '1 — Pink', vss_pigmentation: '3 — Hyperpigmentation', vss_pliability: '3 — Firm', vss_height: '3 — More than 5 mm', posas_pain: '5', posas_itch: '8' },
  kl_hx: { previous: ['None'], recurred: 'Never excised', plan: 'Intralesional triamcinolone (± 5-fluorouracil) series', commitment: 'Yes' },
  kl_resp: { status: 'First visit — not yet treated' },
  nutrition: { sex: 'Female', wh_measured: 'Measured / known', weight: 60, height: 162, acute: 'No' },
});
const t = buildTemplate('condition_review', 'keloid_scar', { ageYears: 28 });
const planText = (tt: typeof t, a: Answers) => buildPlan(tt, a).map(l => `${l.domain}: ${l.text}`).join('\n');
const set = (a: Answers, s: string, patch: Record<string, any>): Answers => ({ ...a, [s]: { ...(a[s] || {}), ...patch } });
const flags = (tt: typeof t, a: Answers) => templateFlags(tt, a).map(f => `${f.severity}: ${f.text}`).join('\n');

describe('the keloid / hypertrophic scar review', () => {
  it('assembles its sections, with plain unique labels and same-section showIf', () => {
    expect(t.title).toBe('Keloid / hypertrophic scar review');
    expect(t.sections.map(s => s.id)).toEqual(expect.arrayContaining(['kl_red', 'kl_pt', 'kl_scar', 'kl_scale', 'kl_hx', 'kl_resp', 'nutrition', 'vte', 'care_consent']));
    const own = KELOID_DEF.sections({ ageYears: 28, minor: false, under16: false, under13: false });
    const labels = own.flatMap(s => s.questions.map(q => q.label));
    expect(new Set(labels).size).toBe(labels.length);
    const allLabels = t.sections.flatMap(s => s.questions.map(q => q.label));
    for (const l of labels) expect(allLabels.filter(x => x === l), l).toHaveLength(1);
    for (const s of own) for (const q of s.questions) if (q.showIf) expect(s.questions.map(x => x.id)).toContain(q.showIf.q);
    // Bundle items are not also questions.
    const bundle = KELOID_DEF.bundle!({ ageYears: 28, minor: false, under16: false, under13: false });
    for (const b of bundle) expect(labels).not.toContain(b.label);
    expect(KELOID_DEF.differentials!({ ageYears: 28, minor: false, under16: false, under13: false }).length).toBeGreaterThanOrEqual(3);
  });

  it('scores the VSS and POSAS with the Scar Monitor scales and builds the diagnosis', () => {
    const a = set(base(), 'kl_scale', { posas_colour: '6', posas_stiffness: '7', posas_thickness: '9', posas_irregularity: '6' });
    expect(vssTotal(a)).toBe(10);
    const sc = Object.fromEntries(computeScores(t, a).map(s => [s.id, s.result]));
    expect(sc.kl_vss.value).toBe('10/14');
    expect(sc.kl_posas.value).toBe('41/60');
    expect(sc.kl_recurrence.value).toBe('Lower');
    expect(sc.kl_tac_max.value).toBe('40 mg');
    // A partly answered POSAS is not totalled.
    expect(Object.fromEntries(computeScores(t, base()).map(s => [s.id, s.result])).kl_posas.value).toBe('2/6 items');
    expect(KELOID_DEF.diagnosis(a)).toBe('Keloid of the earlobe; 3 cm; 24 months; after ear piercing; VSS 10/14');
    const s = templateSummary(t, { ...emptyTemplateData(t, 28), answers: a, plan: buildPlan(t, a, []) });
    expect(s.diagnosis).toMatch(/^Keloid of the earlobe/);
  });

  it('steroid series: dose limit, 4–6 weekly, pre-injection tests incl. pregnancy test, dark-skin counselling', () => {
    const txt = planText(t, base());
    expect(txt).toMatch(/Triamcinolone acetonide intralesional, up to 40 mg this session \(adult\): 10–40 mg\/mL into the scar only/);
    expect(txt).toMatch(/every 4–6 weeks/);
    expect(txt).toMatch(/Before the first triamcinolone injection: full blood count, fasting blood sugar, mantoux test \(latent tb\), pregnancy test/);
    expect(txt).toMatch(/Steroid in dark skin/);
    expect(txt).toMatch(/5-fluorouracil 50 mg\/mL/);
    expect(txt).toMatch(/Review every 4–6 weeks while injecting/);
    const male = set(base(), 'kl_pt', { sex: 'Male', pregnancy: undefined });
    expect(planText(t, male)).not.toMatch(/pregnancy test/);
  });

  it('children: weight-based triamcinolone limit, MDT before radiotherapy', () => {
    expect(triamcinoloneMaxMg(8, 25)).toEqual({ mg: 25, why: 'child, 25 kg' });
    expect(triamcinoloneMaxMg(15, 70)).toEqual({ mg: 40, why: 'child, 70 kg' });
    expect('missing' in triamcinoloneMaxMg(8, null)).toBe(true);
    expect('missing' in triamcinoloneMaxMg(null, 60)).toBe(true);
    const child = buildTemplate('condition_review', 'keloid_scar', { ageYears: 9 });
    const a = set(base(), 'nutrition', { weight: 28 });
    expect(planText(child, a)).toMatch(/up to 28 mg this session \(child, 28 kg\)/);
    const noWeight = set(base(), 'nutrition', { weight: undefined });
    expect(planText(child, noWeight)).toMatch(/Child: record the weight/);
    expect(flags(child, noWeight)).toMatch(/record the weight/);
    const rt = set(a, 'kl_hx', { plan: 'Excision + post-operative radiotherapy', rt_access: 'Booked to start within 72 hours of excision' });
    expect(flags(child, rt)).toMatch(/urgent: Radiotherapy for a benign condition in a child or adolescent: only after careful MDT/);
    expect(flags(t, rt)).not.toMatch(/child or adolescent/);
  });

  it('never excision alone; radiotherapy within 72 hours at the site dose; earlobe pressure', () => {
    const alone = set(base(), 'kl_hx', { plan: 'Excision alone', technique: 'Extramarginal (complete) excision' });
    expect(flags(t, alone)).toMatch(/urgent: Excision alone planned/);
    expect(planText(t, alone)).toMatch(/Add an adjuvant/);
    expect(planText(t, alone)).toMatch(/pressure earring or clip worn at least 12 hours a day for 6–12 months/);
    expect(planText(t, alone)).toMatch(/histology/);
    const rt = set(base(), 'kl_hx', { plan: 'Excision + post-operative radiotherapy', rt_access: 'Available, but only later' });
    expect(radiotherapyDose(rt)).toBe('10 Gy in 2 fractions');
    expect(planText(t, rt)).toMatch(/within 24–72 hours of excision; published site-based dose 10 Gy in 2 fractions/);
    expect(flags(t, rt)).toMatch(/reschedule the excision/);
    const chest = set(set(base(), 'kl_scar', { site: 'Presternal chest' }), 'kl_hx', { plan: 'Excision + intralesional steroid' });
    expect(radiotherapyDose(chest)).toBe('20 Gy in 4 fractions');
    expect(planText(t, chest)).toMatch(/Chest, shoulder and suprapubic keloids recur most/);
    expect(planText(t, chest)).toMatch(/Inject triamcinolone into the wound edges at closure/);
    expect(Object.fromEntries(computeScores(t, chest).map(s => [s.id, s.result])).kl_recurrence.value).toBe('High');
    const preg = set(rt, 'kl_pt', { pregnancy: 'Pregnant' });
    expect(flags(t, preg)).toMatch(/radiotherapy is contraindicated/);
    expect(planText(t, preg)).not.toMatch(/published site-based dose/);
  });

  it('atypical lesion: biopsy before treatment; spreading infection opens the oral pack', () => {
    const a = set(base(), 'kl_red', { warning: ['Ulceration or bleeding', 'Rapid growth (over weeks to months)'] });
    expect(flags(t, a)).toMatch(/urgent: .*dermatofibrosarcoma protuberans/);
    expect(planText(t, a)).toMatch(/Biopsy before treatment/);
    expect(KELOID_DEF.infection(a)).toBeNull();
    const inf = set(base(), 'kl_red', { warning: ['Discharge, abscess or sinus', 'Spreading redness or fever'] });
    expect(KELOID_DEF.infection(inf)).toBe('ssti_oral');
    expect(packStateFor(KELOID_DEF, inf, 28).infection).toBe('ssti_oral');
    expect(planText(t, inf)).toMatch(/Drain abscesses, lay open sinuses/);
  });

  it('hypertrophic scar gets its own plan; contracture gets release', () => {
    const h = set(set(base(), 'kl_scar', { scar_kind: 'Hypertrophic scar — raised but within the edges of the wound', cause: 'Burn or injury', site: 'Limb' }), 'kl_hx', { plan: 'Silicone / pressure only' });
    const txt = planText(t, h);
    expect(txt).toMatch(/Silicone gel or sheet over the scar at least 12 hours a day/);
    expect(txt).toMatch(/only after the scar has matured \(12–18 months\)/);
    expect(txt).not.toMatch(/5-fluorouracil 50 mg/);
    expect(txt).not.toMatch(/Triamcinolone acetonide intralesional/);
    const c = set(set(h, 'kl_scar', { scar_kind: 'Scar contracture — a tight band that limits movement', function: 'Yes — limits daily activity', joint: 'Elbow, 40° extension lost' }), 'kl_hx', { plan: 'Contracture release (Z-plasty, local flap or skin graft)' });
    expect(planText(t, c)).toMatch(/Scar contracture: release the band/);
    expect(flags(t, c)).toMatch(/contracture limiting daily activity/);
  });

  it('follow-up: recurrence, steroid side effects, adherence', () => {
    const a = set(base(), 'kl_resp', { status: 'Early recurrence (firm, itchy nodule at the scar)', injections: 3, side_effects: ['Hypopigmentation'], adherence: 'Irregular / stopped' });
    expect(flags(t, a)).toMatch(/inject now/);
    expect(planText(t, a)).toMatch(/Restart intralesional triamcinolone/);
    expect(planText(t, a)).toMatch(/Reduce the steroid concentration/);
    expect(flags(t, a)).toMatch(/daily use for months/);
    expect(planText(t, a)).not.toMatch(/Before the first triamcinolone injection/);
  });

  it('builds at every age and never throws', () => {
    for (const age of [null, 0, 3, 12, 14, 16, 17, 30, 80]) {
      const tt = buildTemplate('condition_review', 'keloid_scar', { ageYears: age });
      const full: Answers = {};
      for (const s of tt.sections) {
        full[s.id] = {};
        for (const q of s.questions) {
          if (q.showIf) expect(s.questions.map(x => x.id), `${q.id} showIf`).toContain(q.showIf.q);
          for (const rf of q.redFlags || []) expect(q.options).toContain(rf);
          full[s.id][q.id] = q.type === 'number' ? 1 : q.type === 'multiselect' ? [q.options![1] ?? q.options![0]] : q.options ? q.options[q.options.length - 1] : 'x';
        }
      }
      for (const a of [{}, full, base()]) {
        expect(() => { computeScores(tt, a); templateFlags(tt, a); buildPlan(tt, a, []); completeness(tt, a); templateSummary(tt, { ...emptyTemplateData(tt), answers: a, plan: buildPlan(tt, a, []) }); }, `age ${age}`).not.toThrow();
      }
    }
  });
});
