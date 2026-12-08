import { describe, it, expect } from 'vitest';
import { buildPack, mergeScreen, vteBandFromCaprini, infectionFromDiagnosis, type PackState } from '../clinical/prescribing/quickPacks';

const base = (over: Partial<PackState> = {}): PackState => ({
  ageYears: 40, screen: { conditions: [], otherAllergies: '' }, pain: 'moderate', nilByMouth: false,
  infection: 'ssti_oral', vte: 'high', bleedingRisk: false, cancerSurgery: false, ...over,
});
const get = (p: ReturnType<typeof buildPack>, key: string) => p.items.find(i => i.key === key)!;

describe('analgesia pack', () => {
  it('moderate pain: paracetamol, an NSAID and tramadol suggested, each with route, dose, frequency and duration', () => {
    const p = buildPack('analgesia', base());
    const suggested = p.items.filter(i => i.suggested).map(i => i.key);
    expect(suggested).toEqual(expect.arrayContaining(['paracetamol', 'diclofenac', 'tramadol']));
    expect(suggested).not.toContain('morphine');
    for (const i of p.items) for (const f of ['dosage', 'route', 'frequency', 'duration'] as const) expect(i[f]).toBeTruthy();
  });

  it('kidney impairment or peptic ulcer: NSAIDs cannot be chosen, with the reason', () => {
    for (const c of ['renal', 'peptic_ulcer'] as const) {
      const p = buildPack('analgesia', base({ screen: { conditions: [c], otherAllergies: '' } }));
      expect(get(p, 'diclofenac').excluded).toBeTruthy();
      expect(get(p, 'ibuprofen').excluded).toBeTruthy();
      expect(get(p, 'diclofenac').suggested).toBe(false);
    }
  });

  it('severe pain suggests morphine and a laxative; kidney impairment lowers the morphine dose and cautions', () => {
    const p = buildPack('analgesia', base({ pain: 'severe', screen: { conditions: ['renal'], otherAllergies: '' } }));
    expect(get(p, 'morphine').suggested).toBe(true);
    expect(get(p, 'morphine').dosage).toBe('2.5 mg');
    expect(get(p, 'morphine').cautions.join(' ')).toMatch(/Kidney/);
    expect(get(p, 'lactulose').suggested).toBe(true);
  });

  it('nil by mouth switches to parenteral routes', () => {
    const p = buildPack('analgesia', base({ nilByMouth: true }));
    expect(get(p, 'paracetamol').route).toBe('IV');
    expect(get(p, 'diclofenac').route).toBe('IM');
  });
});

describe('antibiotic pack', () => {
  it('penicillin allergy: co-amoxiclav cannot be chosen and clindamycin is suggested instead', () => {
    const p = buildPack('antibiotics', base({ screen: mergeScreen(null, 'Penicillin (rash)', '') }));
    expect(get(p, 'coamox').excluded).toMatch(/Penicillin/);
    expect(get(p, 'clindamycin_po').suggested).toBe(true);
  });

  it('necrotising infection: ceftriaxone, metronidazole and clindamycin suggested, with the debridement note', () => {
    const p = buildPack('antibiotics', base({ infection: 'necrotising' }));
    expect(p.items.filter(i => i.suggested).map(i => i.key)).toEqual(expect.arrayContaining(['ceftriaxone', 'metronidazole_iv', 'clindamycin_iv']));
    expect(p.notes.join(' ')).toMatch(/debridement/);
  });

  it('burns: no routine antibiotic, only tetanus', () => {
    const p = buildPack('antibiotics', base({ infection: 'burn' }));
    expect(p.items.map(i => i.key)).toEqual(['tetanus']);
    expect(p.notes[0]).toMatch(/not recommended/);
  });

  it('reads the likely indication from the diagnosis', () => {
    expect(infectionFromDiagnosis('Necrotising fasciitis of the thigh')).toBe('necrotising');
    expect(infectionFromDiagnosis('Right diabetic foot ulcer')).toBe('diabetic_foot');
    expect(infectionFromDiagnosis('Flame burn 20% TBSA')).toBe('burn');
    expect(infectionFromDiagnosis('Elective scar revision')).toBe('prophylaxis');
  });
});

describe('DVT prophylaxis pack', () => {
  it('Caprini bands', () => {
    expect([0, 2, 3, 5].map(vteBandFromCaprini)).toEqual(['low', 'moderate', 'high', 'highest']);
  });

  it('low risk: mobilisation only', () => {
    expect(buildPack('vte', base({ vte: 'low' })).items.map(i => i.key)).toEqual(['mobilise']);
  });

  it('high risk: enoxaparin 40 mg SC OD suggested with stockings', () => {
    const p = buildPack('vte', base());
    const e = get(p, 'enoxaparin');
    expect([e.dosage, e.route, e.frequency, e.suggested]).toEqual(['40 mg', 'SC', 'OD (once daily)', true]);
    expect(get(p, 'stockings').suggested).toBe(true);
  });

  it('kidney impairment: heparin suggested instead, enoxaparin dose reduced', () => {
    const p = buildPack('vte', base({ screen: { conditions: ['renal'], otherAllergies: '' } }));
    expect(get(p, 'heparin').suggested).toBe(true);
    expect(get(p, 'enoxaparin').suggested).toBe(false);
    expect(get(p, 'enoxaparin').dosage).toBe('20 mg');
  });

  it('bleeding risk: no anticoagulant can be chosen', () => {
    const p = buildPack('vte', base({ bleedingRisk: true }));
    expect(get(p, 'enoxaparin').excluded).toMatch(/Bleeding/);
    expect(get(p, 'heparin').excluded).toMatch(/Bleeding/);
  });

  it('cancer surgery extends to 28 days', () => {
    expect(get(buildPack('vte', base({ cancerSurgery: true })), 'enoxaparin').duration).toMatch(/28 days/);
  });
});
