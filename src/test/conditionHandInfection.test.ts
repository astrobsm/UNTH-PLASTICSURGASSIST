/**
 * Hand infection review (condition review): Kanavel and LRINEC, the plan by
 * infection type, antibiotics, bite prophylaxis and the alerts.
 */
import 'fake-indexeddb/auto';
import { describe, expect, it } from 'vitest';
import { buildPlan, buildTemplate, completeness, computeScores, emptyTemplateData, templateFlags } from '../clinical/templates/engine';
import { HAND_INFECTION_DEF, flexorSheath, lrinec, necrotising } from '../clinical/conditions/handInfection';
import { packStateFor, suggestedItems } from '../clinical/conditions/carePlan';
import { CONDITIONS } from '../clinical/conditions';
import { collectRequests } from '../clinical/templates/fieldRequests';
import type { Answers } from '../clinical/templates/types';

const set = (a: Answers, s: string, patch: Record<string, any>): Answers => ({ ...a, [s]: { ...(a[s] || {}), ...patch } });
const base = (): Answers => ({
  hi_red: { temp: 37.4, hr: 88, emergency: ['None'], wbc: 11, hb: 13.8, crp: 40, na: 138, creat: 80, rbs: 6.2 },
  hi_pt: { dominance: 'Right-handed', occupation: 'Trader', conditions: ['None'], smoking: 'Never', tetanus: 'Up to date (within 10 years)', traditional: 'None', allergies: 'None known', meds: 'None' },
  hi_inf: { side: 'Right', where: ['Index'], type: 'Felon (pulp space abscess)', cause: 'Minor cut, splinter or thorn', days: 3, kanavel: ['None'], collection: 'Fluctuant collection', findings: ['None'], xray: 'Not done', us: 'Not done', culture: 'Not done', blood_cx: 'Not needed' },
  hi_plan: { management: 'Drain under local / digital block today', pain: 6 },
});
const t = buildTemplate('condition_review', 'hand_infection', { ageYears: 38 });
const planText = (a: Answers) => buildPlan(t, a).map(l => `${l.domain}: ${l.text}`).join('\n');

describe('hand infection review', () => {
  it('keeps the first five reviews first in the encounter record list', () => {
    expect(CONDITIONS.map(c => c.id).slice(0, 5)).toEqual(['dfu', 'pressure_injury', 'tendon_ul', 'tendon_ll', 'hand_infection']);
    expect(emptyTemplateData(t, 38).procedureLabel).toBe('Hand infection review');
  });

  it('a felon: diagnosis, drainage technique, culture, oral antibiotic pack', () => {
    expect(HAND_INFECTION_DEF.diagnosis(base())).toBe('Right index — felon (pulp space abscess); after minor cut, splinter or thorn; 3 days');
    const txt = planText(base());
    expect(txt).toMatch(/Felon: drain under a digital block through a mid-lateral/);
    expect(txt).toMatch(/Take pus \/ tissue for culture before the first dose/);
    expect(txt).toMatch(/Review the response at 24–48 h/);
    expect(HAND_INFECTION_DEF.infection(base())).toBe('ssti_oral');
    expect(suggestedItems('antibiotics', packStateFor(HAND_INFECTION_DEF, base(), 38)).map(i => i.name)).toContain('Amoxicillin-clavulanate (co-amoxiclav)');
  });

  it('Kanavel 4/4 is flexor tenosynovitis: urgent alert, sheath irrigation, IV pack', () => {
    const a = set(base(), 'hi_inf', { type: 'Cellulitis (no collection)', collection: 'No', kanavel: ['Fusiform swelling of the whole finger', 'Finger held in slight flexion', 'Pain on passive extension', 'Tenderness along the flexor sheath'] });
    expect(flexorSheath(a)).toBe(true);
    expect(computeScores(t, a).find(s => s.id === 'kanavel')!.result).toMatchObject({ value: '4/4', tone: 'danger' });
    expect(templateFlags(t, a).some(f => f.severity === 'urgent' && /Flexor tenosynovitis/.test(f.text))).toBe(true);
    expect(planText(a)).toMatch(/Flexor sheath irrigation in theatre/);
    expect(HAND_INFECTION_DEF.infection(a)).toBe('ssti_iv');
    expect(planText(a)).toMatch(/Hand X-ray/);
  });

  it('LRINEC is computed from the six bloods and only flags — never reassures', () => {
    expect(lrinec(base())).toBe(0);
    const high = set(base(), 'hi_red', { crp: 220, wbc: 27, hb: 10.5, na: 131, creat: 160, rbs: 14 });
    expect(lrinec(high)).toBe(13);
    expect(computeScores(t, base()).find(s => s.id === 'lrinec')!.result.band).toBe('low (does not exclude)');
    expect(templateFlags(t, high).some(f => /LRINEC 6 or more/.test(f.text))).toBe(true);
    expect(lrinec(set(base(), 'hi_red', { na: undefined }))).toBeNull();
  });

  it('necrotising fasciitis: emergency debridement, blood cultures, the necrotising pack, nil by mouth', () => {
    const a = set(set(base(), 'hi_red', { emergency: ['Pain out of proportion, dusky skin, bullae or rapid spread (? necrotising fasciitis)'] }), 'hi_plan', { management: 'Theatre now — emergency debridement' });
    expect(necrotising(a)).toBe(true);
    const txt = planText(a);
    expect(txt).toMatch(/emergency radical debridement/);
    expect(txt).toMatch(/Blood cultures before antibiotics/);
    expect(HAND_INFECTION_DEF.infection(a)).toBe('necrotising');
    expect(HAND_INFECTION_DEF.nilByMouth(a)).toBe(true);
  });

  it('bites: fight bite → theatre washout; dog bite → rabies; human bite → HIV/hepatitis prophylaxis', () => {
    const fight = set(base(), 'hi_inf', { type: 'Bite wound infection', cause: 'Human bite / fight bite (punch to the mouth)', findings: ['Wound over the knuckle (MCP)'], collection: 'No' });
    expect(templateFlags(t, fight).some(f => f.severity === 'urgent' && /Fight bite/.test(f.text))).toBe(true);
    expect(planText(fight)).toMatch(/Arthrotomy and washout in theatre/);
    expect(planText(fight)).toMatch(/HIV, hepatitis B and C risk assessment/);
    expect(HAND_INFECTION_DEF.infection(fight)).toBe('bite');
    const dog = set(base(), 'hi_inf', { type: 'Bite wound infection', cause: 'Dog bite', collection: 'No' });
    expect(planText(dog)).toMatch(/rabies post-exposure prophylaxis by WHO category/);
    expect(templateFlags(t, dog).some(f => /rabies/.test(f.text))).toBe(true);
    expect(planText(dog)).toMatch(/leave open \(no primary closure of a hand bite\)/);
  });

  it('herpetic whitlow is not incised and gets no antibiotic pack', () => {
    const a = set(base(), 'hi_inf', { type: 'Herpetic whitlow', collection: 'No', findings: ['Clustered vesicles (? herpetic whitlow)'] });
    expect(templateFlags(t, a).some(f => /do NOT incise/.test(f.text))).toBe(true);
    const txt = planText(a);
    expect(txt).toMatch(/Herpetic whitlow: no incision; aciclovir/);
    expect(txt).not.toMatch(/Felon: drain/);
    expect(HAND_INFECTION_DEF.infection(a)).toBeNull();
  });

  it('diabetes, a healer\'s incisions and late atypical infection are flagged; tests can be requested', () => {
    const a = set(set(base(), 'hi_pt', { conditions: ['Diabetes'], traditional: 'Incisions or scarification by a healer', tetanus: 'Not up to date / unknown' }), 'hi_inf', { cause: 'Fish, water or soil exposure', days: 21 });
    const flags = templateFlags(t, a).map(f => f.text).join('\n');
    expect(flags).toMatch(/Diabetes or immunosuppression/);
    expect(flags).toMatch(/scarification by a healer/);
    expect(flags).toMatch(/atypical mycobacteria/);
    expect(planText(a)).toMatch(/Tetanus toxoid booster/);
    expect(completeness(t, {}).missing.length).toBeGreaterThan(8);
    const reqs = collectRequests(t, { ...emptyTemplateData(t, 38), answers: base(), fieldStatus: { 'hi_inf.us': 'requested', 'hi_inf.culture': 'requested', 'hi_inf.xray': 'requested' } } as any);
    expect(reqs.map(r => r.test)).toEqual(expect.arrayContaining(['Ultrasound of the hand (collection / flexor sheath)', 'Pus / tissue culture (M/C/S)', 'Hand X-ray']));
  });
});
