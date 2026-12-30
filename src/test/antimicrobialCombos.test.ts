import { describe, it, expect } from 'vitest';
import { checkAntimicrobialCombinations as check } from '../clinical/prescribing/antimicrobialCombos';
import { checkMedications } from '../clinical/prescribing/safety';
import { findInteractions } from '../data/drugInteractions';
import { buildPack, type PackState } from '../clinical/prescribing/quickPacks';
import { generateRecommendations } from '../services/prescriptionRecommendationEngine';

const rec = (diagnoses: string[], allergies: string[] = []) =>
  generateRecommendations({ allergies, comorbidities: [], diagnoses, currentMedications: [], age: 45 } as any).filter(d => d.indication === 'infection');
const reasons = (meds: string[], ageYears?: number | null) => check(meds, { ageYears }).map(w => w.reason).join(' | ');

describe('antimicrobial combination check', () => {
  it('nothing for a sensible regimen or a list with no antimicrobial', () => {
    expect(check(['Ceftriaxone', 'Metronidazole'])).toEqual([]);
    expect(check(['Cloxacillin'])).toEqual([]);
    expect(check(['Paracetamol', 'Enoxaparin'])).toEqual([]);
  });

  it('redundant anaerobic cover', () => {
    for (const pair of [['Co-amoxiclav', 'Metronidazole'], ['Piperacillin-tazobactam', 'Metronidazole'], ['Meropenem', 'Metronidazole'], ['Augmentin', 'Flagyl']]) {
      expect(reasons(pair)).toMatch(/Redundant anaerobic cover/);
    }
    // Clindamycin for toxin suppression: a lower-level note, with the exception explained.
    const w = check(['Clindamycin', 'Metronidazole']);
    expect(w).toHaveLength(1);
    expect(w[0].severity).toBe('minor');
    expect(w[0].advice).toMatch(/toxin suppression/);
  });

  it('two beta-lactams, but not aztreonam with a cephalosporin', () => {
    expect(reasons(['Ceftriaxone', 'Cloxacillin'])).toMatch(/Two beta-lactams/);
    expect(reasons(['Piperacillin-tazobactam', 'Meropenem'])).toMatch(/Two beta-lactams/);
    expect(reasons(['Aztreonam', 'Ceftazidime-avibactam'])).not.toMatch(/Two beta-lactams/);
    expect(reasons(['Ampiclox'])).not.toMatch(/Two beta-lactams/); // one product
  });

  it('two anti-MRSA agents', () => {
    expect(reasons(['Vancomycin', 'Linezolid'])).toMatch(/Two anti-MRSA/);
    expect(reasons(['Teicoplanin', 'Vancomycin'])).toMatch(/Two anti-MRSA/);
  });

  it('nephrotoxicity, serotonin, INR and QT rules are reused from the class rules', () => {
    expect(check(['Gentamicin', 'Vancomycin']).some(w => /nephro/i.test(w.reason) && /levels/.test(w.advice))).toBe(true);
    expect(reasons(['Gentamicin', 'Furosemide'])).toMatch(/nephro/i);
    expect(reasons(['Linezolid', 'Sertraline'])).toMatch(/Serotonin syndrome/);
    expect(reasons(['Linezolid', 'Phenelzine'])).toMatch(/Serotonin syndrome/);
    expect(reasons(['Metronidazole', 'Warfarin'])).toMatch(/INR/);
    expect(reasons(['Clarithromycin', 'Ciprofloxacin'])).toMatch(/QT/);
    expect(reasons(['Fluconazole', 'Ondansetron'])).toMatch(/QT/);
    // Two non-antimicrobials are not this check's business.
    expect(check(['Ondansetron', 'Haloperidol'])).toEqual([]);
  });

  it('rifampicin alone, but not with a partner drug', () => {
    expect(reasons(['Rifampicin'])).toMatch(/only antibacterial/);
    expect(reasons(['Rifampicin', 'Paracetamol'])).toMatch(/only antibacterial/);
    expect(reasons(['Rifampicin', 'Clindamycin'])).not.toMatch(/only antibacterial/);
    expect(reasons(['Rifampicin', 'Isoniazid', 'Pyrazinamide', 'Ethambutol'])).not.toMatch(/only antibacterial/);
    expect(reasons(['Rifampicin', 'Fluconazole'])).toMatch(/only antibacterial/); // an antifungal is no partner
  });

  it('ceftriaxone with IV calcium in a neonate', () => {
    const w = check(['Ceftriaxone', 'Calcium gluconate 10%'], { ageYears: 10 / 365 });
    expect(w[0].severity).toBe('contraindicated');
    expect(w[0].advice).toMatch(/cefotaxime/);
    expect(check(["Ceftriaxone", "Hartmann's solution"], { ageYears: 0 })[0].severity).toBe('major'); // age stored as whole years
    expect(reasons(['Ceftriaxone', 'Calcium gluconate'], 5)).not.toMatch(/calcium/i);
    expect(reasons(['Ceftriaxone', 'Calcium gluconate'], null)).not.toMatch(/calcium/i);
  });

  it('fluoroquinolone under 18 and tetracycline under 12', () => {
    expect(reasons(['Ciprofloxacin'], 10)).toMatch(/Fluoroquinolone in a child/);
    expect(reasons(['Ciprofloxacin'], 30)).toBe('');
    expect(check(['Doxycycline'], { ageYears: 6 })[0].severity).toBe('major');
    expect(check(['Doxycycline'], { ageYears: 10 })[0].severity).toBe('moderate');
    expect(reasons(['Doxycycline'], 14)).toBe('');
    expect(reasons(['Doxycycline'])).toBe(''); // age unknown: skipped
  });

  it('warnings never block: the same pairs reach the shared interaction checker', () => {
    expect(findInteractions(['Co-amoxiclav', 'Metronidazole']).some(i => /anaerobic/.test(i.mechanism))).toBe(true);
    expect(findInteractions(['Vancomycin', 'Linezolid']).some(i => /anti-MRSA/.test(i.mechanism))).toBe(true);
  });
});

describe('allergy recorded by drug class (e.g. an SJS culprit)', () => {
  const screen = (otherAllergies: string) => ({ conditions: [], otherAllergies });
  it('matches every drug in the class', () => {
    expect(checkMedications(['Ceftriaxone'], screen('Cephalosporin')).map(f => f.level)).toEqual(['avoid']);
    expect(checkMedications(['Ciprofloxacin'], screen('Quinolone')).map(f => f.level)).toEqual(['avoid']);
    expect(checkMedications(['Doxycycline'], screen('Tetracycline')).map(f => f.level)).toEqual(['avoid']);
    expect(checkMedications(['Rifampicin'], screen('Anti-TB drugs')).map(f => f.level)).toEqual(['avoid']);
    expect(checkMedications(['Cloxacillin'], screen('Cephalosporin'))).toEqual([]);
  });
  it('a severe penicillin reaction is named in the cephalosporin caution', () => {
    const f = checkMedications(['Ceftriaxone'], { conditions: ['penicillin_allergy'], otherAllergies: '' });
    expect(f[0].advice).toMatch(/SJS\/TEN/);
  });
});

describe('quick packs and the recommendation engine', () => {
  const base: PackState = { ageYears: 40, screen: { conditions: [], otherAllergies: '' }, pain: 'mild', nilByMouth: false, infection: 'necrotising', vte: 'low', bleedingRisk: false, cancerSurgery: false };
  it('necrotising pack: metronidazole is marked not-with-meropenem', () => {
    const metro = buildPack('antibiotics', base).items.find(i => i.key === 'metronidazole_iv')!;
    expect(metro.notes).toMatch(/not with piperacillin-tazobactam or meropenem/);
  });
  it('a child gets the fluoroquinolone and tetracycline cautions in the pack', () => {
    const pen = { conditions: ['penicillin_allergy'] as any[], otherAllergies: '' };
    const cipro = buildPack('antibiotics', { ...base, ageYears: 9, infection: 'diabetic_foot', screen: pen }).items.find(i => i.key === 'ciprofloxacin')!;
    expect(cipro.cautions.join(' ')).toMatch(/Fluoroquinolone in a child/);
    const doxy = buildPack('antibiotics', { ...base, ageYears: 9, infection: 'bite', screen: pen }).items.find(i => i.key === 'doxycycline')!;
    expect(doxy.cautions.join(' ')).toMatch(/Tetracycline in a child/);
  });
  it('antibiotic alternatives are not pre-selected together', () => {
    const nf = rec(['Necrotising fasciitis']);
    const chosen = nf.filter(d => !d.alternative).map(d => d.drug.id).sort();
    expect(chosen).toEqual(['clindamycin', 'piperacillin_tazobactam', 'vancomycin']);
    expect(nf.find(d => d.drug.id === 'meropenem')?.alternative).toMatch(/Alternative/);
    const dfu = rec(['Diabetic foot ulcer']);
    expect(dfu.filter(d => !d.alternative).map(d => d.drug.id)).toEqual(['amoxicillin_clavulanate']);
    const cell = rec(['Cellulitis of the leg']);
    expect(cell.filter(d => !d.alternative).map(d => d.drug.id)).toEqual(['cloxacillin']);
  });
  it('penicillin allergy falls through to the next regimen', () => {
    const cell = rec(['Cellulitis'], ['Penicillin']);
    expect(cell.filter(d => !d.alternative).map(d => d.drug.id)).toEqual(['clindamycin']);
  });
});

// Regimens owner-confirmed 30 Dec 2026 (antimicrobial audit proposals P1–P18).
import { CONDITION_BY_ID } from '../clinical/conditions';
import { packStateFor, suggestedItems } from '../clinical/conditions/carePlan';
import { buildPlan, buildTemplate } from '../clinical/templates/engine';
import { TREATMENT_PROTOCOLS } from '../data/softTissueInfectionProtocol';
import { infectionFromDiagnosis, isMildPenicillinAllergy } from '../clinical/prescribing/quickPacks';

describe('owner-confirmed regimens (30 Dec 2026)', () => {
  const st = (over: Partial<PackState>): PackState => ({ ageYears: 40, screen: { conditions: [], otherAllergies: '' }, pain: 'mild', nilByMouth: false, infection: 'ssti_iv', vte: 'low', bleedingRisk: false, cancerSurgery: false, ...over });
  const pen = { conditions: ['penicillin_allergy'] as any[], otherAllergies: '' };
  const ticked = (s: PackState) => buildPack('antibiotics', s).items.filter(i => i.suggested && !i.excluded).map(i => `${i.name} ${i.dosage} ${i.route}`);
  const keys = (s: PackState) => buildPack('antibiotics', s).items.map(i => i.key);
  const plan = (id: string, a: object, age = 45) => buildPlan(buildTemplate('condition_review', id, { ageYears: age }), a as any).map(l => l.text).join('\n');

  it('P1/P17: necrotising pack — ceftriaxone + metronidazole + clindamycin; pip-taz offered, not ticked; vancomycin loading and AUC', () => {
    expect(ticked(st({ infection: 'necrotising' }))).toEqual(['Ceftriaxone 2 g IV', 'Metronidazole 500 mg IV', 'Clindamycin 600–900 mg IV']);
    const items = buildPack('antibiotics', st({ infection: 'necrotising' })).items;
    expect(items.find(i => i.key === 'piptaz')).toMatchObject({ suggested: false, group: 'broad' });
    expect(items.find(i => i.key === 'vancomycin')!.dosage).toMatch(/loading 25–30 mg\/kg/);
    expect(items.find(i => i.key === 'vancomycin')!.notes).toMatch(/AUC 400–600/);
    expect(plan('fournier', {})).toMatch(/ceftriaxone \+ metronidazole \+ clindamycin for toxin suppression; piperacillin-tazobactam or meropenem \+ clindamycin instead if hospital-acquired/);
  });

  it('metronidazole is unticked when the fallback beta-lactam already covers anaerobes', () => {
    const cephAllergy = st({ infection: 'necrotising', screen: { conditions: [], otherAllergies: 'Cephalosporin' } });
    const t = ticked(cephAllergy);
    expect(t).toContain('Piperacillin-tazobactam 4.5 g IV');
    expect(t.join()).not.toMatch(/Metronidazole/);
  });

  it('P2: IV skin pack — cloxacillin first; ceftriaxone for a mild penicillin allergy; clindamycin for a severe one; IV co-amoxiclav offered', () => {
    expect(ticked(st({}))).toEqual(['Cloxacillin 2 g IV']);
    expect(keys(st({}))).toContain('coamox_iv');
    expect(ticked(st({ screen: pen, mildPenicillinAllergy: true }))).toEqual(['Ceftriaxone 2 g IV']);
    expect(ticked(st({ screen: pen }))).toEqual(['Clindamycin 600 mg IV']);
    expect(isMildPenicillinAllergy('Penicillin — rash')).toBe(true);
    expect(isMildPenicillinAllergy('penicillin allergy — mild (rash only)')).toBe(true);
    expect(isMildPenicillinAllergy('Penicillin — anaphylaxis')).toBe(false);
    expect(isMildPenicillinAllergy('penicillin allergy — severe')).toBe(false);
  });

  it('P3: bites with penicillin allergy — doxycycline + metronidazole (pack and tendon review)', () => {
    expect(ticked(st({ infection: 'bite' }))).toEqual(['Amoxicillin-clavulanate (co-amoxiclav) 625 mg oral', 'Tetanus toxoid 0.5 ml IM']);
    expect(ticked(st({ infection: 'bite', screen: pen }))).toEqual(['Doxycycline 100 mg oral', 'Metronidazole 400 mg oral', 'Tetanus toxoid 0.5 ml IM']);
    expect(keys(st({ infection: 'bite' }))).not.toContain('ciprofloxacin');
  });

  it('P4: open fractures (BAPRAS/BOAST) — co-amoxiclav alternative; gentamicin 1.5 mg/kg; vancomycin 1 g at closure', () => {
    const items = buildPack('antibiotics', st({ infection: 'open_fracture' })).items;
    expect(items.find(i => i.key === 'coamox_iv')).toMatchObject({ dosage: '1.2 g', route: 'IV', group: 'open_fx', suggested: false });
    expect(items.find(i => i.key === 'gentamicin')!.dosage).toBe('1.5 mg/kg');
    expect(items.find(i => i.key === 'vancomycin')).toMatchObject({ dosage: '1 g' });
    expect(items.find(i => i.key === 'cefuroxime')!.duration).toMatch(/at most 72 hours/);
    expect(plan('open_fracture', {})).toMatch(/gentamicin 1\.5 mg\/kg \+ vancomycin 1 g \(or teicoplanin 800 mg\) at definitive fixation \/ soft-tissue closure for every open fracture/);
  });

  it('P5: intra-abdominal pack for abdominal wound sepsis and pyocolpos', () => {
    expect(ticked(st({ infection: 'intra_abdominal' }))).toEqual(['Ceftriaxone 2 g IV', 'Metronidazole 500 mg IV']);
    expect(keys(st({ infection: 'intra_abdominal' }))).toContain('piptaz');
    const burst = { aw_red: { temp: 38.4, hr: 110, sbp: 100, emergency: ['None'] }, aw_op: { operation: 'Emergency laparotomy', pod: 7 }, aw_wound: { depth: 'Fascia open — bowel / omentum visible or out (burst abdomen)', fistula: 'No' } };
    expect(CONDITION_BY_ID.abdominal_wound.infection(burst as any)).toBe('intra_abdominal');
    expect(CONDITION_BY_ID.vaginal_atresia.infection({ va_red: { emergency: ['Fever with a pelvic mass (? pyocolpos / pyometra)'] } } as any)).toBe('intra_abdominal');
    expect(infectionFromDiagnosis('Generalised peritonitis')).toBe('intra_abdominal');
  });

  it('P6: lymphoedema attack — amoxicillin at least 14 days; clindamycin if allergic', () => {
    expect(ticked(st({ infection: 'lymphoedema_attack' }))).toEqual(['Amoxicillin 500 mg oral']);
    expect(ticked(st({ infection: 'lymphoedema_attack', screen: pen }))).toEqual(['Clindamycin 300 mg oral']);
    expect(buildPack('antibiotics', st({ infection: 'lymphoedema_attack' })).items[0].duration).toMatch(/At least 14 days/);
  });

  it('P7: severe diabetic foot — IV clindamycin + IV ciprofloxacin for penicillin allergy; pip-taz offered; cipro 750 mg note', () => {
    expect(ticked(st({ infection: 'diabetic_foot_severe', screen: pen }))).toEqual(['Clindamycin 600 mg IV', 'Ciprofloxacin 400 mg IV']);
    expect(ticked(st({ infection: 'diabetic_foot_severe' }))).toEqual(['Ceftriaxone 2 g IV', 'Metronidazole 500 mg IV']);
    expect(keys(st({ infection: 'diabetic_foot' }))).toContain('piptaz');
    expect(buildPack('antibiotics', st({ infection: 'diabetic_foot' })).items.find(i => i.key === 'ciprofloxacin')!.notes).toMatch(/750 mg BD/);
  });

  it('P8: SJS/TEN sepsis — pip-taz by culture, never with a beta-lactam culprit', () => {
    const def = CONDITION_BY_ID.sjs_ten;
    const septic = { sjs_red: { emergency: ['Sepsis signs (rigors, confusion)'] }, sjs_drug: { culprit: ['Allopurinol'] } };
    expect(def.infection(septic as any)).toBe('sjs_sepsis');
    expect(suggestedItems('antibiotics', packStateFor(def, septic as any, 40)).map(i => i.name)).toEqual(['Piperacillin-tazobactam']);
    const cephCulprit = { ...septic, sjs_drug: { culprit: ['Cephalosporin'] } };
    expect(suggestedItems('antibiotics', packStateFor(def, cephCulprit as any, 40))).toEqual([]);
    expect(plan('sjs_ten', cephCulprit)).toMatch(/the culprit was a beta-lactam: no penicillin, cephalosporin or carbapenem/);
  });

  it('P9: invasive burn infection — pip-taz ± vancomycin by the antibiogram', () => {
    expect(ticked(st({ infection: 'burn_invasive' }))).toEqual(['Piperacillin-tazobactam 4.5 g IV', 'Tetanus toxoid 0.5 ml IM']);
    expect(ticked(st({ infection: 'burn' }))).toEqual(['Tetanus toxoid 0.5 ml IM']);
  });

  it('P10/P11/P12/P13: the soft-tissue infection protocol', () => {
    const inpatient = TREATMENT_PROTOCOLS.find(p => p.id === 'cellulitis-inpatient')!;
    expect(inpatient.antibiotics[0].drug).toBe('Flucloxacillin');
    expect(inpatient.antibiotics[1].indication).toMatch(/ALTERNATIVE to flucloxacillin, not with it/);
    const nsti = TREATMENT_PROTOCOLS.find(p => p.id === 'nsti-protocol')!;
    expect(nsti.antibiotics[0].duration).toMatch(/afebrile for 48-72 h/);
    expect(nsti.antibiotics.find(x => x.drug === 'Vancomycin')!.renalAdjustment).toMatch(/AUC 400-600/);
    const gas = TREATMENT_PROTOCOLS.find(p => p.id === 'gas-gangrene-protocol')!;
    expect(gas.antibiotics.map(x => x.drug)).toEqual(['Benzylpenicillin (Penicillin G)', 'Clindamycin']);
    const out = TREATMENT_PROTOCOLS.find(p => p.id === 'cellulitis-outpatient')!;
    expect(out.antibiotics[0].duration).toMatch(/^5-7 days/);
  });

  it('P14: recommendation engine — Access first', () => {
    expect(rec(['Urinary tract infection']).filter(d => !d.alternative).map(d => d.drug.id)).toEqual(['nitrofurantoin']);
    expect(rec(['Community-acquired pneumonia']).filter(d => !d.alternative).map(d => d.drug.id).sort()).toEqual(['amoxicillin', 'clarithromycin']);
    expect(rec(['Diabetic foot ulcer'], ['Penicillin']).filter(d => !d.alternative).map(d => d.drug.id).sort()).toEqual(['ciprofloxacin', 'clindamycin']);
  });
});
