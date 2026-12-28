/**
 * SJS / TEN and drug reaction reviews: classification, SCORTEN, RegiSCAR,
 * the urgent alerts and the working diagnosis. Fictional answers only.
 */
import { describe, it, expect } from 'vitest';
import { CONDITION_BY_ID, CONDITIONS } from '../clinical/conditions';
import { scorten, sjsClass } from '../clinical/conditions/sjs';
import { regiscar } from '../clinical/conditions/drugReaction';
import { buildPlan, buildTemplate, computeScores, templateFlags } from '../clinical/templates/engine';

describe('SJS / TEN', () => {
  it('classifies by BSA detached and scores SCORTEN through the burns calculator', () => {
    expect(sjsClass({ sjs_skin: { bsa: 5 } })).toBe('SJS');
    expect(sjsClass({ sjs_skin: { bsa: 20 } })).toBe('SJS–TEN overlap');
    expect(sjsClass({ sjs_skin: { bsa: 45 } })).toBe('TEN');
    expect(sjsClass({})).toBeNull();
    const a = {
      sjs_red: { hr: 125, urea: 12, hco3: 18, glucose: 9 },
      sjs_skin: { bsa: 35 },
      sjs_drug: { conditions: ['HIV'] },
    };
    // age ≥40, HR ≥120, BSA ≥10, urea >10, HCO3 <20 = 5
    expect(scorten(a, 45)?.score).toBe(5);
    expect(scorten(a, 30)?.score).toBe(4);
    expect(scorten(a, null)).toBeNull();
    expect(scorten({ ...a, sjs_drug: {} }, 45)).toBeNull();
  });

  it('flags the culprit, the eyes and the setting; builds the diagnosis', () => {
    const t = buildTemplate('condition_review', 'sjs_ten', { ageYears: 45 });
    const a = {
      sjs_red: { hr: 125, urea: 12, hco3: 18, glucose: 9, emergency: ['None'] },
      sjs_drug: { culprit: ['Co-trimoxazole / sulfonamide'], stopped: 'Not yet', conditions: ['HIV'] },
      sjs_skin: { bsa: 35, day: 3, mucosa: ['Eyes', 'Mouth / lips'], eye_grade: 'Pseudomembranes or epithelial defect' },
      sjs_care: { setting: 'General ward' },
    };
    const f = templateFlags(t, a).map(x => x.text);
    expect(f.some(x => x.startsWith('Suspect drugs not yet stopped'))).toBe(true);
    expect(f.some(x => x.startsWith('Eye involvement'))).toBe(true);
    expect(f.some(x => x.startsWith('SCORTEN 3 or more'))).toBe(true);
    expect(f.some(x => x.startsWith('Sulfonamide culprit'))).toBe(true);
    expect(f.some(x => x.startsWith('HIV:'))).toBe(true);
    expect(computeScores(t, a).map(s => s.id)).toEqual(expect.arrayContaining(['sjs_class', 'scorten']));
    expect(CONDITION_BY_ID.sjs_ten.diagnosis(a)).toBe('Toxic epidermal necrolysis (35% BSA detached); suspected culprit: co-trimoxazole / sulfonamide; mucosa: eyes, mouth / lips; day 3');
    expect(CONDITION_BY_ID.sjs_ten.nutrition(a)).toMatchObject({ stress: 'burns', tbsaPct: 35 });
    expect(buildPlan(t, a).some(l => l.text.startsWith('No silver sulfadiazine'))).toBe(true);
  });
});

describe('Drug reaction', () => {
  it('scores RegiSCAR only when every item is answered', () => {
    const full = { fever: '(0) Yes', nodes: '(1) Yes', eos: '(2) ≥ 1.5 × 10⁹/L (or ≥ 20%)', atypical: '(0) No / unknown', extent: '(1) Yes',
      features: '(1) Yes', biopsy: '(0) Yes / not done', organs: '(1) One organ', resolution: '(-1) No / unknown', others: '(1) Yes' };
    expect(regiscar({ dr_dress: full })).toBe(6);
    expect(regiscar({ dr_dress: { ...full, fever: '(-1) No / unknown', others: '(0) No / unknown' } })).toBe(4);
    expect(regiscar({ dr_dress: { ...full, organs: undefined } })).toBeNull();
  });

  it('puts anaphylaxis and detachment first, and records the culprit as an allergy', () => {
    const t = buildTemplate('condition_review', 'drug_reaction', { ageYears: 30 });
    const a = {
      dr_red: { emergency: ['Anaphylaxis (airway, breathing or circulation problem)', 'Skin detaching or Nikolsky positive (? SJS / TEN)'] },
      dr_drug: { culprit: ['Penicillin / amoxicillin'], stopped: 'Not yet', allergies: 'NKDA before' },
      dr_rx: { type: 'Urticaria / angioedema', bsa: 40 },
      dr_wound: { loss: 'None — skin intact' },
    };
    const f = templateFlags(t, a);
    expect(f.find(x => x.text.startsWith('Anaphylaxis'))?.severity).toBe('urgent');
    expect(f.some(x => x.text.startsWith('Skin detaching'))).toBe(true);
    expect(f.some(x => x.text.startsWith('Suspect drug not yet stopped'))).toBe(true);
    const d = CONDITION_BY_ID.drug_reaction;
    expect(d.diagnosis(a)).toBe('Urticaria / angioedema (40% of the body); suspected: penicillin / amoxicillin');
    expect(d.allergies(a)).toBe('NKDA before; Penicillin / amoxicillin');
    expect(buildPlan(t, a).some(l => l.text.startsWith('Mast-cell tryptase'))).toBe(true);
  });

  it('extravasation: urgent alert within 24 h and wound-care lines', () => {
    const t = buildTemplate('condition_review', 'drug_reaction', { ageYears: 60 });
    const a = { dr_rx: { type: 'Extravasation / injection-site injury' }, dr_wound: { loss: 'Extravasation injury', hours_ext: 3, infected: 'No signs' } };
    expect(templateFlags(t, a).some(x => x.text.startsWith('Extravasation'))).toBe(true);
    expect(buildPlan(t, a).some(l => l.text.startsWith('Extravasation: mark the area'))).toBe(true);
    expect(templateFlags(t, { ...a, dr_wound: { ...a.dr_wound, hours_ext: 48 } }).some(x => x.text.startsWith('Extravasation'))).toBe(false);
  });

  it('both appear in the Quick Actions list with checklists', () => {
    for (const id of ['sjs_ten', 'drug_reaction']) {
      const c = CONDITIONS.find(x => x.id === id)!;
      expect(c).toBeTruthy();
      expect(c.differentials!({ ageYears: 30, minor: false } as any).length).toBeGreaterThan(4);
      expect(c.bundle!({ ageYears: 30, minor: false } as any).length).toBeGreaterThan(5);
    }
  });
});
