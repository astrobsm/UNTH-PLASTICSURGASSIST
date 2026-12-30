/**
 * Burns review (condition review): airway, %TBSA, ATLS fluids timed from the
 * burn, dressings by depth, infection, referral and safeguarding.
 * Synthetic answers only.
 */
import 'fake-indexeddb/auto';
import { describe, expect, it } from 'vitest';
import { buildPlan, buildTemplate, completeness, computeScores, emptyTemplateData, templateFlags, templateSummary } from '../clinical/templates/engine';
import { BURNS_DEF, absiOf, burnFluidPlan, extentCode, majorBurn } from '../clinical/conditions/burns';
import { CONDITION_BY_ID } from '../clinical/conditions';
import { packStateFor } from '../clinical/conditions/carePlan';
import type { Answers } from '../clinical/templates/types';

// Until the coordinator registers it in conditions/index.ts.
if (!CONDITION_BY_ID.burns) CONDITION_BY_ID.burns = BURNS_DEF;

const adult = (): Answers => ({
  bu_red: { emergency: ['None'], temp: 37.2, hr: 104, sbp: 118, rr: 20, spo2: 97, avpu: 'Alert' },
  bu_burn: { mechanism: 'Flame', intent: 'Accidental — consistent history', hours_since: 4, first_aid: 'Cool running water for about 20 minutes', applied: ['Nothing'],
    tbsa: 25, deep_pct: 10, ft_pct: 5, depths: ['Superficial partial thickness (blisters, pink, moist, very painful)', 'Deep partial thickness (blotchy red or white, slow refill, less feeling)', 'Full thickness (white, brown or black, leathery, painless)'],
    special: ['Hands'], limbs: ['Right arm', 'Left arm'], healing_expected: 'Not within 3 weeks (deep dermal or full thickness)', trajectory: 'First review' },
  bu_air: { inhalation: 'No features', airway: 'Own airway, no concern', escharotomy: 'Not needed — circulation and breathing adequate' },
  bu_fluid: { route: 'IV resuscitation running', catheter: 'In place', uo: 0.6, urine_colour: 'Clear or yellow', hb: 14, creat: 80 },
  bu_pt: { dm: 'No', history: ['None'], tetanus: 'Up to date (booster within 10 years)', safeguarding_burn: ['None'], allergies: 'None known', meds: 'None' },
  bu_care: { wound_infection: 'None — clean wound, no spreading redness', pain: 6, pain_dressing: 8, setting: 'Ward', surgery: 'Early excision and grafting (first week)' },
  nutrition: { sex: 'Male', wh_measured: 'Measured / known', weight: 70, height: 172, acute: 'No' },
});
const set = (a: Answers, s: string, patch: Record<string, any>): Answers => ({ ...a, [s]: { ...(a[s] || {}), ...patch } });
const t = buildTemplate('condition_review', 'burns', { ageYears: 35 });
const planText = (tpl: ReturnType<typeof buildTemplate>, a: Answers) => buildPlan(tpl, a).map(l => `${l.domain}: ${l.text}`).join('\n');

describe('the burns review', () => {
  it('builds at every age with unique ids, unique labels and showIf in the same section', () => {
    for (const age of [null, 0, 3, 12, 14, 16, 17, 30, 80]) {
      const tpl = buildTemplate('condition_review', 'burns', { ageYears: age });
      const ids = tpl.sections.map(s => s.id);
      expect(new Set(ids).size).toBe(ids.length);
      const labels = tpl.sections.flatMap(s => s.questions.map(q => q.label));
      expect(labels.filter((l, i) => labels.indexOf(l) !== i), `age ${age}`).toEqual([]);
      const full: Answers = {};
      for (const s of tpl.sections) {
        const qids = s.questions.map(q => q.id);
        full[s.id] = {};
        for (const q of s.questions) {
          if (q.showIf) expect(qids).toContain(q.showIf.q);
          for (const rf of q.redFlags || []) expect(q.options).toContain(rf);
          full[s.id][q.id] = q.type === 'number' ? 1 : q.type === 'multiselect' ? [q.options![1] ?? q.options![0]] : q.options ? q.options[q.options.length - 1] : 'x';
        }
      }
      for (const a of [{}, full, adult()]) {
        expect(() => { computeScores(tpl, a); templateFlags(tpl, a); buildPlan(tpl, a, []); completeness(tpl, a); templateSummary(tpl, { ...emptyTemplateData(tpl), answers: a, plan: buildPlan(tpl, a, []) }); }).not.toThrow();
      }
    }
    expect(BURNS_DEF.differentials!({ ageYears: 35, minor: false, under16: false, under13: false }).length).toBeGreaterThanOrEqual(3);
    expect(t.sections.map(s => s.id)).toEqual(expect.arrayContaining(['bu_red', 'bu_burn', 'bu_air', 'bu_fluid', 'bu_pt', 'bu_care', 'nutrition', 'vte', 'care_consent']));
  });

  it('builds the diagnosis with the ICD-10 extent code', () => {
    expect(BURNS_DEF.diagnosis(adult())).toBe('Flame burn, 25% TBSA (5% full thickness); hands; 4 h after the burn; ICD-10 T31.20');
    expect(extentCode(45, 22, true)).toBe('T32.42');
    expect(extentCode(6, 0, false)).toBe('T31.0');
  });

  it('adult major burn: ATLS 2 mL/kg/%TBSA from the time of the burn, urine target 0.5, no maintenance', () => {
    const p = burnFluidPlan(70, 25, 35, 4, false);
    expect(p).toMatchObject({ mlPerKg: 2, total24h: 3500, first8h: 1750, next16h: 1750, maintenanceMlPerHour: null });
    expect(p.rateNow).toBe(438); // 1750 mL over the 4 h left
    const txt = planText(t, adult());
    expect(txt).toMatch(/ATLS 10th edition 2 mL\/kg\/%TBSA \(14 and over\): 3500 mL in 24 h/);
    expect(txt).toMatch(/target 0\.5 mL\/kg\/h \(adult\)/);
    expect(txt).toMatch(/fluids follow the IV resuscitation plan/);
    const sc = Object.fromEntries(computeScores(t, adult()).map(s => [s.id, s.result]));
    expect(sc.burn_fluids.value).toBe('3500 mL');
    expect(sc.burn_size.band).toMatch(/Major burn/);
    expect(sc.rbaux.value).toBe(60);
    expect(sc.absi.value).toBe(6); // age 2 + male 0 + TBSA 3 + FT 1
  });

  it('child: 3 mL/kg/%TBSA plus Holliday–Segar maintenance, urine 1 mL/kg/h, major from 10%', () => {
    const c = buildTemplate('condition_review', 'burns', { ageYears: 3 });
    const a = set(set(adult(), 'bu_burn', { tbsa: 12, ft_pct: 0, deep_pct: 4, hours_since: 2 }), 'nutrition', { weight: 14 });
    expect(majorBurn(a, 3)).toBe(true);
    expect(majorBurn(a, 30)).toBe(false);
    const p = burnFluidPlan(14, 12, 3, 2, false);
    expect(p.mlPerKg).toBe(3);
    expect(p.total24h).toBe(504);
    expect(p.maintenanceMlPerHour).toBe(50); // 1200 mL/day
    const txt = planText(c, a);
    expect(txt).toMatch(/child under 14/);
    expect(txt).toMatch(/maintenance with dextrose .* about 50 mL\/h/);
    expect(txt).toMatch(/target 1 mL\/kg\/h \(child\)/);
    expect(computeScores(c, a).find(s => s.id === 'rbaux')).toBeUndefined();
  });

  it('high-voltage electrical: 4 mL/kg/%TBSA, cardiac monitoring, CK and myoglobin', () => {
    const a = set(set(adult(), 'bu_burn', { mechanism: 'Electrical — high voltage (1000 V or more) or lightning' }), 'bu_fluid', { urine_colour: 'Dark red or brown (pigment)' });
    expect(burnFluidPlan(70, 25, 35, 4, true).mlPerKg).toBe(4);
    const txt = planText(t, a);
    expect(txt).toMatch(/4 mL\/kg\/%TBSA \(high-voltage electrical\)/);
    expect(txt).toMatch(/Continuous cardiac monitoring for at least 24 hours/);
    expect(txt).toMatch(/1–1\.5 mL\/kg\/h until the urine is clear/);
    expect(templateFlags(t, a).some(f => f.severity === 'urgent' && /myoglobinuria/.test(f.text))).toBe(true);
  });

  it('a small burn gets oral fluids, dressings by depth and no antibiotics', () => {
    const a = set(set(adult(), 'bu_burn', { tbsa: 4, deep_pct: 0, ft_pct: 0, depths: ['Superficial partial thickness (blisters, pink, moist, very painful)'], special: ['None'], healing_expected: 'Within 2 weeks' }), 'bu_care', { surgery: 'Heal with dressings', setting: 'Outpatient / dressing clinic' });
    const txt = planText(t, a);
    expect(txt).toMatch(/oral fluids, no formal IV resuscitation/);
    expect(txt).toMatch(/Partial-thickness areas: clean with water or saline/);
    expect(txt).not.toMatch(/Silver sulfadiazine 1% cream/);
    expect(txt).toMatch(/No prophylactic systemic antibiotics/);
    expect(BURNS_DEF.infection(a)).toBeNull();
    expect(computeScores(t, a).find(s => s.id === 'burn_fluids')).toBeUndefined();
  });

  it('silver sulfadiazine for deep burns, withheld for a sulfonamide allergy', () => {
    expect(planText(t, adult())).toMatch(/Silver sulfadiazine 1% cream, a 3–5 mm layer/);
    const allergic = set(adult(), 'bu_pt', { allergies: 'Sulphonamide — rash' });
    expect(planText(t, allergic)).toMatch(/Sulfonamide allergy recorded: no silver sulfadiazine/);
  });

  it('airway, escharotomy and carbon monoxide are urgent', () => {
    const a = set(set(adult(), 'bu_red', { emergency: ['Airway at risk: hoarse voice, stridor, burns inside the mouth, soot in the mouth or sputum'] }),
      'bu_air', { inhalation: 'Suspected (enclosed space, facial burns, singed nasal hair, soot, hoarse voice)', cohb: 18, escharotomy: 'Needed — circulation beyond the burn or breathing compromised' });
    const fl = templateFlags(t, a).filter(f => f.severity === 'urgent').map(f => f.text).join('\n');
    expect(fl).toMatch(/Airway at risk/);
    expect(fl).toMatch(/Escharotomy needed/);
    expect(fl).toMatch(/Carbon monoxide/);
    const txt = planText(t, a);
    expect(txt).toMatch(/Arterial blood gas with carboxyhaemoglobin/);
    expect(txt).toMatch(/Escharotomy now: mid-axial incisions/);
    expect(txt).toMatch(/burns unit/);
  });

  it('infection opens the burn pack; invasive infection is urgent', () => {
    const local = set(adult(), 'bu_care', { wound_infection: 'Spreading redness, swelling or pus around the burn (cellulitis)' });
    expect(BURNS_DEF.infection(local)).toBe('burn');
    expect(packStateFor(BURNS_DEF, local, 35).infection).toBe('burn');
    const inv = set(adult(), 'bu_care', { wound_infection: 'Wound changing colour, graft or healing lost, or the patient is unwell (fever, fast pulse, confusion)' });
    expect(planText(t, inv)).toMatch(/IV antibiotics now by the burns-unit antibiogram .*piperacillin-tazobactam 4\.5 g 6-hourly ± vancomycin/);
    // Owner decision P9 (30 Dec 2026): the invasive-infection pack suggests piperacillin-tazobactam, not tetanus alone.
    expect(BURNS_DEF.infection(inv)).toBe('burn_invasive');
    expect(planText(t, inv)).toMatch(/Suggested antibiotics \(invasive burn wound infection\).*Piperacillin-tazobactam 4\.5 g IV QDS/);
    expect(templateFlags(t, inv).some(f => f.severity === 'urgent' && /Invasive burn wound infection/.test(f.text))).toBe(true);
  });

  it('safeguarding: alerting features in a toddler give a skeletal survey and the safeguarding lead', () => {
    const c = buildTemplate('condition_review', 'burns', { ageYears: 1 });
    const a = set(set(adult(), 'bu_burn', { mechanism: 'Scald (hot liquid or steam)', scald_agent: 'Hot bath water', tbsa: 8 }), 'bu_pt', { safeguarding_burn: ['Immersion pattern (glove or stocking, sharp tide-lines, flexures or buttocks spared)'] });
    const txt = planText(c, a);
    expect(txt).toMatch(/Skeletal survey/);
    expect(txt).toMatch(/safeguarding \/ child-protection lead/);
    expect(templateFlags(c, a).some(f => f.severity === 'urgent' && /non-accidental/.test(f.text))).toBe(true);
  });

  it('passes burn facts to nutrition and raises VTE for a major burn', () => {
    const nut = BURNS_DEF.nutrition(adult());
    expect(nut).toMatchObject({ stress: 'burns', tbsaPct: 25, daysSinceInjury: 0 });
    expect(BURNS_DEF.vteFloor!(adult())?.band).toBe('high');
    expect(planText(t, adult())).toMatch(/Enteral feeding within 24 hours/);
    const legs = set(adult(), 'bu_burn', { limbs: ['Left leg'] });
    expect(planText(t, legs)).toMatch(/No anti-embolism stockings over burned legs/);
  });

  it('ABSI never assumes the sex', () => {
    expect(absiOf(35, null, 25, false, true)).toEqual({ min: 6, max: 7 });
    expect(absiOf(35, 'female', 25, false, true)).toEqual({ min: 7, max: 7 });
  });
});
