/**
 * Fournier's gangrene and open fracture reviews: the severity scores, the
 * urgent alerts and the working diagnosis. Fictional answers only.
 */
import { describe, it, expect } from 'vitest';
import { CONDITION_BY_ID } from '../clinical/conditions';
import { fgsi, ufgsi, qsofa } from '../clinical/conditions/fournier';
import { gustilo, mess } from '../clinical/conditions/openFracture';
import { buildPlan, buildTemplate, computeScores, templateFlags } from '../clinical/templates/engine';
import { careSummary } from '../clinical/templates/careSummary';

const BLOODS = { temp: 39.5, hr: 120, rr: 28, sbp: 95, na: 132, k: 5.0, creat: 177, hct: 35, wbc: 22, hco3: 18, crp: 220, hb: 10.5, rbs: 14 };

describe("Fournier's gangrene", () => {
  it('FGSI adds the nine parameters (creatinine converted from µmol/L); UFGSI adds age and spread', () => {
    // 3 + 2 + 1 + 0 + 0 + 3 (177 µmol/L = 2.0 mg/dL) + 0 + 2 + 2
    expect(fgsi({ fg_red: BLOODS })).toBe(13);
    expect(fgsi({ fg_red: { ...BLOODS, hco3: null } })).toBeNull();
    const a = { fg_red: BLOODS, fg_ext: { areas: ['Scrotum', 'Perineum'] } };
    expect(ufgsi(a, 55)).toBe(13 + 1 + 1);
    expect(ufgsi({ ...a, fg_ext: { areas: ['Scrotum', 'Thigh'] } }, 40)).toBe(13 + 0 + 6);
    expect(fgsi({ fg_red: { temp: 37, hr: 80, rr: 16, na: 140, k: 4, creat: 80, hct: 40, wbc: 8, hco3: 25 } })).toBe(0);
    expect(qsofa({ fg_red: { rr: 24, sbp: 95 }, })).toBe(2);
  });

  it('demands debridement, flags shock and sphincter involvement, and builds the diagnosis', () => {
    const t = buildTemplate('condition_review', 'fournier', { ageYears: 58 });
    const a = {
      fg_red: { ...BLOODS, emergency: ['Septic shock (low blood pressure despite fluids)'] },
      fg_pt: { conditions: ['Diabetes'], source: ['Anorectal (perianal / ischiorectal abscess, fissure, fistula)'] },
      fg_ext: { areas: ['Scrotum', 'Perianal skin'], sphincter: 'Involved / exposed' },
      fg_plan: { debridement: 'Not yet' },
    };
    const f = templateFlags(t, a);
    expect(f.find(x => x.text.startsWith('Not yet debrided'))?.severity).toBe('urgent');
    expect(f.some(x => x.text.startsWith('Septic shock'))).toBe(true);
    expect(f.some(x => x.text.startsWith('Anal sphincter involved'))).toBe(true);
    expect(f.some(x => x.text.startsWith('FGSI above 9'))).toBe(true);
    expect(CONDITION_BY_ID.fournier.diagnosis(a)).toBe("Fournier's gangrene — scrotum, perianal skin; source: anorectal; septic shock; FGSI 13; diabetes");
    expect(CONDITION_BY_ID.fournier.infection(a)).toBe('necrotising');
    expect(CONDITION_BY_ID.fournier.nilByMouth(a)).toBe(true);
    const scores = computeScores(t, a).map(s => s.id);
    expect(scores).toEqual(expect.arrayContaining(['lrinec', 'fgsi', 'ufgsi', 'qsofa']));
    const plan = buildPlan(t, a).map(l => l.text);
    expect(plan.some(p => p.startsWith('Emergency radical debridement'))).toBe(true);
    expect(plan.some(p => p.startsWith('Diverting colostomy'))).toBe(true);
  });
});

describe('Open fracture', () => {
  it('suggests the Gustilo grade, and a chosen grade wins', () => {
    expect(gustilo({ of_inj: { wound_cm: 0.5, contamination: 'Clean', energy: 'Low (simple transverse / oblique)', cover: 'Adequate — bone can be covered', perfusion: 'Normal pulses and capillary refill' } })).toBe('I');
    expect(gustilo({ of_inj: { wound_cm: 4, contamination: 'Minor (some dirt / debris)', energy: 'Low (simple transverse / oblique)' } })).toBe('II');
    expect(gustilo({ of_inj: { wound_cm: 4, energy: 'High (segmental, comminuted, crush)' } })).toBe('IIIA');
    expect(gustilo({ of_inj: { wound_cm: 6, cover: 'Bone exposed — will need a flap' } })).toBe('IIIB');
    expect(gustilo({ of_inj: { wound_cm: 6, perfusion: 'Pulseless — cool, pale' } })).toBe('IIIC');
    expect(gustilo({ of_inj: { wound_cm: 6, gustilo: 'IIIA (high energy / extensive, but bone can be covered)' } })).toBe('IIIA');
  });

  it('MESS doubles ischaemia beyond 6 hours and adds the age points', () => {
    const p = { mess_energy: '3 High energy (close-range gunshot, crush)', mess_ischaemia: '2 Pulseless, paraesthesia, slow capillary refill', mess_long: 'Yes', mess_shock: '1 Transient hypotension' };
    expect(mess({ of_plan: p }, 55)).toBe(3 + 4 + 1 + 2);
    expect(mess({ of_plan: { ...p, mess_long: 'No' } }, 25)).toBe(3 + 2 + 1 + 0);
    expect(mess({ of_plan: p }, null)).toBeNull();
  });

  it('flags missing antibiotics, a pulseless limb and IIIB cover; DVT floor for the lower limb; reaches the summary', () => {
    const t = buildTemplate('condition_review', 'open_fracture', { ageYears: 34 });
    const a = {
      of_pt: { abx: 'Not yet', hours: 3, tetanus: 'Not up to date / unknown' },
      of_inj: { bone: ['Tibia / fibula'], side: 'Left', wound_cm: 8, cover: 'Bone exposed — will need a flap', perfusion: 'Normal pulses and capillary refill', contamination: 'Minor (some dirt / debris)' },
      of_plan: { debride_time: 'Not yet booked', joint: 'Not yet' },
    };
    const f = templateFlags(t, a).map(x => x.text);
    expect(f.some(x => x.startsWith('No antibiotic yet'))).toBe(true);
    expect(f.some(x => x.startsWith('Gustilo IIIB'))).toBe(true);
    expect(f.some(x => x.startsWith('No joint orthopaedic'))).toBe(true);
    expect(f.some(x => x.startsWith('Pulseless limb'))).toBe(false);
    expect(CONDITION_BY_ID.open_fracture.diagnosis(a)).toBe('Open fracture — left tibia / fibula, Gustilo–Anderson IIIB; 3 h since injury');
    expect(CONDITION_BY_ID.open_fracture.vteFloor!(a)).toMatchObject({ band: 'high' });
    expect(CONDITION_BY_ID.open_fracture.infection(a)).toBe('open_fracture');
    const plan = buildPlan(t, a);
    expect(plan.some(l => /within 12 hours \(high-energy\)/.test(l.text))).toBe(true);
    const data = { version: 1, templateId: t.id, kind: t.kind, procedureId: t.procedureId, answers: a, plan, ageYears: 34 } as any;
    const s = careSummary(t, data);
    expect(s.sections.find(x => x.id === 'diagnosis')!.lines[0]).toContain('Gustilo–Anderson IIIB');
  });
});
