import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { getDrugById } from '../data/bnfDrugDatabase';
import { generateRecommendations, _internals } from '../services/prescriptionRecommendationEngine';

describe('prescription recommendation engine — drug ids', () => {
  it('every drug a rule names exists in the BNF database (a missing id was skipped silently)', () => {
    const ids = new Set([..._internals.DIAGNOSIS_RULES, ..._internals.COMORBIDITY_RULES].flatMap(r => r.drugIds));
    // Ids passed straight to addCandidate in the source, outside the rule tables.
    const src = readFileSync(resolve(__dirname, '../services/prescriptionRecommendationEngine.ts'), 'utf8');
    for (const m of src.matchAll(/addCandidate\('([^']+)'/g)) ids.add(m[1]);
    const missing = [...ids].filter(id => !getDrugById(id));
    expect(missing).toEqual([]);
  });

  const patient = (over: object = {}) => ({ allergies: [], comorbidities: [], diagnoses: [], currentMedications: [], age: 45, ...over });
  const ids = (p: object) => generateRecommendations(patient(p) as any).map(d => d.drug.id);

  it('now recommends co-amoxiclav, the haematinics and the wound micronutrients', () => {
    expect(ids({ diagnoses: ['Cellulitis of the leg'] })).toContain('amoxicillin_clavulanate');
    expect(ids({ diagnoses: ['Iron deficiency anaemia'] })).toEqual(expect.arrayContaining(['ferrous_sulfate', 'folic_acid']));
    expect(ids({ diagnoses: ['Pressure ulcer, sacrum'] })).toEqual(expect.arrayContaining(['ascorbic_acid', 'zinc_sulfate', 'multivitamin']));
    expect(ids({ diagnoses: ['Necrotising fasciitis'] })).toContain('piperacillin_tazobactam');
    expect(ids({ diagnoses: ['Peripheral neuropathy'] })).toEqual(expect.arrayContaining(['gabapentin', 'amitriptyline']));
  });

  it('still screens: penicillin allergy removes co-amoxiclav and piperacillin-tazobactam', () => {
    expect(ids({ diagnoses: ['Cellulitis'], allergies: ['Penicillin'] })).not.toContain('amoxicillin_clavulanate');
    expect(ids({ diagnoses: ['Necrotising fasciitis'], allergies: ['Penicillin'] })).not.toContain('piperacillin_tazobactam');
  });

  it('pairs a PPI with an NSAID when there is GI risk', () => {
    expect(ids({ diagnoses: ['Post-op pain'], comorbidities: ['Gastritis'] })).toContain('omeprazole');
  });
});
