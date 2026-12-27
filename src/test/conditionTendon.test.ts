/**
 * Tendon injury reviews (upper and lower limb): zones, closed injuries, the
 * plan they build, antibiotics by wound, and DVT prophylaxis raised for a
 * lower-limb cast or boot (NICE NG89).
 */
import 'fake-indexeddb/auto';
import { describe, expect, it } from 'vitest';
import { buildPlan, buildTemplate, completeness, computeScores, emptyTemplateData, templateFlags } from '../clinical/templates/engine';
import { TENDON_LL_DEF, TENDON_UL_DEF } from '../clinical/conditions/tendon';
import { packStateFor, suggestedItems, vteBandFor } from '../clinical/conditions/carePlan';
import { CONDITIONS } from '../clinical/conditions';
import { collectRequests } from '../clinical/templates/fieldRequests';
import type { Answers } from '../clinical/templates/types';

const set = (a: Answers, s: string, patch: Record<string, any>): Answers => ({ ...a, [s]: { ...(a[s] || {}), ...patch } });
const pt = { dominance: 'Right-handed', occupation: 'Carpenter', demand: 'Heavy manual work', conditions: ['None'], smoking: 'Never', tetanus: 'Up to date (within 10 years)', anticoag: 'None', allergies: 'None known', meds: 'None' };

const ul = (): Answers => ({
  tu_red: { emergency: ['None'] },
  tendon_pt: pt,
  tendon_wound: { side: 'Right', open: 'Open wound', mechanism: 'Glass', days: 0.5, contamination: 'Clean', infected: 'None', xray: 'Normal' },
  tu_tendon: { system: 'Flexor', digits: ['Index', 'Middle'], flexor_zone: 'Zone II — A1 pulley to the FDS insertion', flexors: ['FDP', 'FDS'], extent: 'Complete', cascade: 'Disturbed — a finger lies straight', fdp: 'Absent', fds: 'Absent' },
  tu_nv: { sensation: ['Reduced on one side of a digit (? digital nerve)'], motor: ['Normal'], crt: 'Under 2 s in every digit' },
  tu_plan: { timing: 'Next trauma list (within 24–72 h)', therapy: 'Not yet referred', pain: 5 },
});
const tu = buildTemplate('condition_review', 'tendon_ul', { ageYears: 32 });
const ulPlan = (a: Answers, t = tu) => buildPlan(t, a).map(l => `${l.domain}: ${l.text}`).join('\n');

describe('tendon injury — upper limb', () => {
  it('is in the encounter record with both tendon reviews', () => {
    expect(CONDITIONS.map(c => c.id)).toEqual(expect.arrayContaining(['dfu', 'pressure_injury', 'tendon_ul', 'tendon_ll']));
    expect(emptyTemplateData(tu, 32).procedureLabel).toBe('Tendon injury review — upper limb');
  });

  it('builds the diagnosis and the zone score', () => {
    expect(TENDON_UL_DEF.diagnosis(ul())).toBe('Right index and middle fingers flexor tendon injury, flexor zone ii; FDP + FDS; complete; with nerve injury; 12 h old; right-handed (dominant hand)');
    const sc = Object.fromEntries(computeScores(tu, ul()).map(s => [s.id, s.result]));
    expect(sc.tendon_zone.value).toBe('Flexor Zone II');
    expect(sc.tendon_zone.band).toMatch(/specialist hand surgeon/);
    expect(sc.tendon_timing.band).toBe('primary repair window');
  });

  it('plans a zone II repair with nerve repair, early active motion and hand therapy; clean wound → single prophylactic dose', () => {
    const txt = ulPlan(ul());
    expect(txt).toMatch(/Primary flexor tendon repair \(zone II\): 4–6-strand core suture/);
    expect(txt).toMatch(/Repair cut digital nerves/);
    expect(txt).toMatch(/early active motion: dorsal blocking splint/);
    expect(txt).toMatch(/Hand therapy referral/);
    expect(txt).toMatch(/single prophylactic dose at surgery/);
    expect(TENDON_UL_DEF.infection(ul())).toBeNull();
    expect(templateFlags(tu, ul()).some(f => /Zone II flexor injury/.test(f.text))).toBe(true);
  });

  it('a young child is protected in a cast instead of early active motion', () => {
    const child = buildTemplate('condition_review', 'tendon_ul', { ageYears: 6 });
    const txt = ulPlan(ul(), child);
    expect(txt).toMatch(/Young child: protect the repair in a cast/);
    expect(txt).not.toMatch(/dorsal blocking splint/);
  });

  it('closed injuries: mallet finger splinting with an X-ray; jersey finger repaired early', () => {
    const mallet = set(set(ul(), 'tendon_wound', { open: 'Closed injury', closed_type: 'Mallet finger — tendon only', mechanism: 'Closed — sudden forced bending or straightening', xray: 'Not done' }), 'tu_tendon', { system: 'Extensor', digits: ['Ring'], extensor_zone: 'Zone I — DIP joint' });
    expect(TENDON_UL_DEF.diagnosis(mallet)).toBe('Right ring — mallet finger — tendon only');
    const txt = ulPlan(mallet);
    expect(txt).toMatch(/Lateral X-ray of the finger/);
    expect(txt).toMatch(/DIP extension splint worn continuously for 6 weeks/);
    const jersey = set(mallet, 'tendon_wound', { closed_type: 'Jersey finger (FDP avulsion)' });
    expect(templateFlags(tu, jersey).some(f => /Jersey finger — repair within 7–10 days/.test(f.text))).toBe(true);
  });

  it('wound-driven antibiotics: bite → bite pack, heavy contamination → open-fracture pack, pus → IV; emergencies alert', () => {
    const fight = set(set(ul(), 'tendon_wound', { mechanism: 'Bite or fight bite', contamination: 'Contaminated (soil, dirty object)' }), 'tu_tendon', { system: 'Extensor', extensor_zone: 'Zone V — MCP joint' });
    expect(TENDON_UL_DEF.infection(fight)).toBe('bite');
    expect(templateFlags(tu, fight).some(f => f.severity === 'urgent' && /Fight bite/.test(f.text))).toBe(true);
    expect(suggestedItems('antibiotics', packStateFor(TENDON_UL_DEF, fight, 32)).map(i => i.name)).toContain('Amoxicillin-clavulanate (co-amoxiclav)');
    expect(TENDON_UL_DEF.infection(set(ul(), 'tendon_wound', { contamination: 'Heavily contaminated / devitalised tissue' }))).toBe('open_fracture');
    expect(TENDON_UL_DEF.infection(set(ul(), 'tendon_wound', { infected: 'Pus / abscess / tenosynovitis' }))).toBe('ssti_iv');
    const isch = set(set(ul(), 'tu_nv', { crt: 'Absent in a digit' }), 'tu_red', { emergency: ['High-pressure injection injury'] });
    const flags = templateFlags(tu, isch).filter(f => f.severity === 'urgent').map(f => f.text).join('\n');
    expect(flags).toMatch(/Ischaemic digit/);
    expect(flags).toMatch(/High-pressure injection/);
    expect(ulPlan(set(ul(), 'tendon_pt', { tetanus: 'Not up to date / unknown' }))).toMatch(/Tetanus: toxoid booster now/);
  });

  it('a late flexor injury points to staged reconstruction', () => {
    const late = set(ul(), 'tendon_wound', { days: 30 });
    expect(computeScores(tu, late).find(s => s.id === 'tendon_timing')!.result.tone).toBe('danger');
    expect(ulPlan(late)).toMatch(/staged flexor reconstruction/);
    expect(ulPlan(late)).not.toMatch(/Primary flexor tendon repair/);
  });
});

const ll = (): Answers => ({
  tl_red: { emergency: ['None'] },
  tendon_pt: { ...pt, dominance: undefined, demand: 'Recreational sport', occupation: 'Teacher' },
  tendon_wound: { side: 'Left', open: 'Closed injury', closed_type: 'Achilles tendon rupture', mechanism: 'Closed — push-off or jump (sport)', days: 2, infected: 'None' },
  tl_tendon: { tendons: ['Achilles'], extent: 'Complete', achilles_level: 'Mid-substance (2–6 cm above the insertion)', thompson: 'Positive — no plantarflexion', gap: 'Yes', sensation: ['Normal'], pulses: 'Dorsalis pedis and posterior tibial palpable', us: 'Not done' },
  tl_plan: { management: 'Non-operative — functional rehabilitation in a boot', immobilised: 'Boot with heel wedges (equinus)', wb: 'Full / as tolerated in the device', pain: 3 },
});
const tl = buildTemplate('condition_review', 'tendon_ll', { ageYears: 41 });
const llPlan = (a: Answers) => buildPlan(tl, a).map(l => `${l.domain}: ${l.text}`).join('\n');

describe('tendon injury — lower limb', () => {
  it('builds the Achilles diagnosis and plan (shared decision, functional rehabilitation)', () => {
    expect(TENDON_LL_DEF.diagnosis(ll())).toBe('Left Achilles tendon rupture (closed, mid-substance); Thompson positive; 2 days old');
    const txt = llPlan(ll());
    expect(txt).toMatch(/shared decision — non-operative functional rehabilitation/);
    expect(txt).toMatch(/boot with heel wedges/);
    expect(txt).toMatch(/no driving in a boot on the right leg/);
  });

  it('a lower-limb boot raises DVT prophylaxis to LMWH (NICE NG89), even with a low Caprini', () => {
    const a = set(ll(), 'vte', { caprini: ['Age 41–60'] });
    expect(vteBandFor(TENDON_LL_DEF, a)).toBe('high');
    const txt = llPlan(a);
    expect(txt).toMatch(/VTE prophylaxis: Caprini 1 \(high risk — raised for lower-limb immobilisation \(NICE NG89\)\): .*Enoxaparin 40 mg SC/);
    expect(txt).toMatch(/LMWH while immobilised \(NICE NG89\)/);
    expect(templateFlags(tl, a).some(f => /NICE NG89/.test(f.text))).toBe(true);
    // Not immobilised, or already anticoagulated: no floor.
    expect(vteBandFor(TENDON_LL_DEF, set(a, 'tl_plan', { immobilised: 'Not immobilised' }))).toBe('moderate');
    expect(TENDON_LL_DEF.vteFloor!(set(a, 'tendon_pt', { anticoag: 'Anticoagulant (warfarin / DOAC / heparin)' }))).toBeNull();
    // The upper limb never raises it.
    expect(vteBandFor(TENDON_UL_DEF, set(ul(), 'vte', { caprini: ['Age 41–60'] }))).toBe('moderate');
  });

  it('extensor mechanism, late Achilles, fluoroquinolone and ischaemia alerts', () => {
    const knee = set(set(ll(), 'tendon_wound', { closed_type: 'Quadriceps tendon rupture' }), 'tl_tendon', { tendons: ['Quadriceps tendon'], slr: 'Cannot straight-leg raise' });
    expect(templateFlags(tl, knee).some(f => /Cannot straight-leg raise/.test(f.text))).toBe(true);
    expect(llPlan(knee)).toMatch(/Patellar \/ quadriceps tendon rupture: early surgical repair/);
    const late = set(set(ll(), 'tendon_wound', { days: 20 }), 'tendon_pt', { conditions: ['Fluoroquinolone (e.g. ciprofloxacin) in the last 6 months'] });
    const flags = templateFlags(tl, late).map(f => f.text).join('\n');
    expect(flags).toMatch(/over 2 weeks old/);
    expect(flags).toMatch(/fluoroquinolone/);
    expect(llPlan(late)).toMatch(/Ultrasound of the tendon/);
    expect(templateFlags(tl, set(ll(), 'tl_tendon', { pulses: 'Absent' })).some(f => f.severity === 'urgent' && /vascular/.test(f.text))).toBe(true);
  });

  it('an open Achilles laceration: washout and repair, wound-closure alert, tetanus', () => {
    const open = set(set(ll(), 'tendon_wound', { open: 'Open wound', mechanism: 'Glass', contamination: 'Clean', closed_type: undefined, xray: 'Normal' }), 'tendon_pt', { tetanus: 'Not up to date / unknown' });
    const txt = llPlan(open);
    expect(txt).toMatch(/Open Achilles laceration: washout/);
    expect(txt).toMatch(/Tetanus: toxoid booster now/);
    expect(templateFlags(tl, open).some(f => /thin skin/.test(f.text))).toBe(true);
  });

  it('requests and completeness work', () => {
    expect(completeness(tl, {}).missing.length).toBeGreaterThan(8);
    const reqs = collectRequests(tl, { ...emptyTemplateData(tl, 41), answers: ll(), fieldStatus: { 'tl_tendon.us': 'requested', 'tendon_wound.xray': 'requested' } } as any);
    expect(reqs.map(r => r.test)).toEqual(expect.arrayContaining(['Ultrasound of the injured tendon', 'X-ray of the affected limb']));
  });
});
