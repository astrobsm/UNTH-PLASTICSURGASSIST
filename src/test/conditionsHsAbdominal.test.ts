/**
 * Hidradenitis suppurativa (owner's protocol v1.0 port) and abdominal wound
 * breakdown reviews. Fictional answers only.
 */
import { describe, it, expect } from 'vitest';
import { CONDITION_BY_ID } from '../clinical/conditions';
import { hsCategory, hsExclusion, ihs4 } from '../clinical/conditions/hidradenitis';
import { fistulaBand } from '../clinical/conditions/abdominalWound';
import { buildPlan, buildTemplate, templateFlags } from '../clinical/templates/engine';
import { ageProfile } from '../clinical/templates/paediatric';

const H2 = 'II — tunnels and scarring, lesions widely separated';

describe('Hidradenitis suppurativa', () => {
  it('IHS4 and the plan category follow the protocol (the higher of Hurley and IHS4; refractory raises it)', () => {
    expect(ihs4({ hs_ext: { nodules: 2, abscesses: 1, tunnels: 1 } })).toBe(2 + 2 + 4);
    expect(hsCategory({ hs_ext: { nodules: 1, abscesses: 0, tunnels: 0, hurley: 'I — nodules / abscesses, no tunnels or scarring' } }).cat).toBe('mild');
    expect(hsCategory({ hs_ext: { nodules: 2, abscesses: 1, tunnels: 0, hurley: 'I — nodules / abscesses, no tunnels or scarring' } }).cat).toBe('moderate');
    expect(hsCategory({ hs_ext: { nodules: 1, abscesses: 0, tunnels: 3, hurley: H2 } }).cat).toBe('severe');
    expect(hsCategory({ hs_ext: { nodules: 1, abscesses: 0, tunnels: 0, hurley: H2 }, hs_pt: { failed: ['Tetracycline 12 weeks', 'Clindamycin + rifampicin 10–12 weeks'] } }).cat).toBe('severe');
  });

  it('withholds what the protocol excludes', () => {
    const age = ageProfile(28);
    expect(hsExclusion('tetracycline', { hs_pt: { sex: 'Female', pregnancy: 'Possibly pregnant' } }, age)).toMatch(/pregnancy/);
    expect(hsExclusion('rifampicin', { hs_pt: { sex: 'Male', tb: 'Unknown' } }, age)).toMatch(/TB status not known/);
    expect(hsExclusion('rifampicin', { hs_pt: { sex: 'Male', tb: 'None / screen negative' } }, age)).toBeNull();
    expect(hsExclusion('spironolactone', { hs_pt: { sex: 'Male' } }, age)).toBe('women only');
    expect(hsExclusion('tetracycline', {}, ageProfile(10))).toBe('under 12 years');
  });

  it('moderate disease: doxycycline step 1; after a failed tetracycline with TB unknown, no rifampicin and a TB screen', () => {
    const t = buildTemplate('condition_review', 'hidradenitis', { ageYears: 30 });
    const a = {
      hs_ext: { areas: ['Left armpit', 'Right groin'], nodules: 3, abscesses: 1, tunnels: 1, hurley: H2, flare: 'No', chronic: 'Yes — 2 or more episodes in 6 months' },
      hs_pt: { sex: 'Male', tb: 'Unknown', failed: ['None'], weight: 110, height: 175, conditions: ['None'] },
      hs_qol: { pain: 6, phq2: 1 },
    };
    const plan = buildPlan(t, a).map(l => l.text);
    expect(plan.some(p => p.startsWith('Moderate HS, step 1: Doxycycline 100 mg'))).toBe(true);
    expect(plan.some(p => p.startsWith('Metformin 500 mg'))).toBe(true); // BMI 35.9
    expect(CONDITION_BY_ID.hidradenitis.diagnosis(a)).toBe('Hidradenitis suppurativa (left armpit, right groin); Hurley II; IHS4 9 (moderate); plan category moderate');
    const after = { ...a, hs_pt: { ...a.hs_pt, failed: ['Tetracycline 12 weeks'] } };
    const p2 = buildPlan(t, after).map(l => l.text);
    expect(p2.some(p => p.startsWith('Rifampicin not for this patient (TB status not known'))).toBe(true);
    expect(p2.some(p => p.startsWith('TB screen'))).toBe(true);
  });

  it('red flags: SCC, self-harm, Fournier', () => {
    const t = buildTemplate('condition_review', 'hidradenitis', { ageYears: 50 });
    const f = templateFlags(t, {
      hs_red: { emergency: ['Thoughts of self-harm (PHQ-9 item 9 above 0, or disclosed)', "Perineal / genital spreading swelling with systemic illness (? Fournier's)"] },
      hs_ext: { findings: ['Non-healing ulcer over 3 months'] },
    }).map(x => x.text);
    expect(f.some(x => x.startsWith('Thoughts of self-harm'))).toBe(true);
    expect(f.some(x => x.startsWith('Necrotising infection or spreading perineal'))).toBe(true);
    expect(f.some(x => x.startsWith('Possible squamous cell carcinoma'))).toBe(true);
  });
});

describe('Abdominal wound breakdown', () => {
  it('bands fistula output', () => {
    expect(fistulaBand(150)).toBe('low');
    expect(fistulaBand(350)).toBe('moderate');
    expect(fistulaBand(800)).toBe('high');
    expect(fistulaBand(null)).toBeNull();
  });

  it('burst abdomen: emergency cover and theatre, nil by mouth', () => {
    const t = buildTemplate('condition_review', 'abdominal_wound', { ageYears: 45 });
    const a = {
      aw_red: { temp: 38.4, hr: 110, sbp: 100, emergency: ['None'] },
      aw_op: { operation: 'Emergency laparotomy', pod: 7 },
      aw_wound: { depth: 'Fascia open — bowel / omentum visible or out (burst abdomen)', fistula: 'No' },
    };
    const f = templateFlags(t, a).map(x => x.text);
    expect(f.some(x => x.startsWith('Burst abdomen'))).toBe(true);
    expect(f.some(x => x.startsWith('Sepsis'))).toBe(true);
    expect(CONDITION_BY_ID.abdominal_wound.nilByMouth(a)).toBe(true);
    expect(CONDITION_BY_ID.abdominal_wound.diagnosis(a)).toBe('Burst abdomen (fascial dehiscence with evisceration); day 7 after emergency laparotomy; sepsis');
    expect(buildPlan(t, a).some(l => l.text.startsWith('Burst abdomen: warm saline-soaked'))).toBe(true);
  });

  it('high-output fistula: urgent alert, SNAP and loss replacement', () => {
    const t = buildTemplate('condition_review', 'abdominal_wound', { ageYears: 45 });
    const a = { aw_wound: { depth: 'Subcutaneous — fascia intact', probe: 'Fascia intact on probing', fistula: 'Yes — enterocutaneous fistula', output: 900, skin: 'Macerated / excoriated' } };
    expect(templateFlags(t, a).some(x => x.text.startsWith('High-output fistula'))).toBe(true);
    const plan = buildPlan(t, a).map(l => l.text);
    expect(plan.some(p => p.startsWith('Fistula (SNAP)'))).toBe(true);
    expect(plan.some(p => p.startsWith('High output: PPI'))).toBe(true);
    expect(CONDITION_BY_ID.abdominal_wound.diagnosis(a)).toContain('enterocutaneous fistula (high output, 900 mL/24 h)');
  });
});
