/**
 * Prescribing safety: G6PD deficiency, sulfonamide allergy, peptic ulcer
 * disease and the rest ticked before prescribing, and every medicine checked
 * against them — in every place medicines are prescribed or planned.
 */
import { describe, it, expect, vi } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { checkMedications, screenFromRecord, screenSummary, type PrescribingScreen } from '../clinical/prescribing/safety';

const screen = (conditions: PrescribingScreen['conditions'], otherAllergies = ''): PrescribingScreen => ({ conditions, otherAllergies });
const levelOf = (med: string, s: PrescribingScreen) => checkMedications([med], s)[0]?.level ?? null;

describe('G6PD', () => {
  const g6pd = screen(['g6pd_deficient']);
  it.each(['Co-trimoxazole 960 mg', 'Septrin', 'Dapsone', 'Primaquine', 'Nitrofurantoin', 'Ciprofloxacin', 'Sulfadoxine-pyrimethamine (Fansidar)', 'Methylene blue'])(
    '%s is avoided in G6PD deficiency', (m) => expect(levelOf(m, g6pd)).toBe('avoid'));
  it('chloroquine and aspirin are cautions', () => {
    expect(levelOf('Chloroquine', g6pd)).toBe('caution');
    expect(levelOf('Aspirin 75 mg', g6pd)).toBe('caution');
  });
  it('an untested patient gets a caution with the advice to screen', () => {
    const f = checkMedications(['Dapsone'], screen(['g6pd_unknown']))[0];
    expect(f.level).toBe('caution');
    expect(f.advice).toMatch(/G6PD screen/);
  });
});

describe('sulfonamide allergy', () => {
  const sulfa = screen(['sulfa_allergy']);
  it('antibacterial sulfonamides are avoided, including silver sulfadiazine for burns', () => {
    expect(levelOf('Silver sulfadiazine 1% cream', sulfa)).toBe('avoid');
    expect(levelOf('Co-trimoxazole', sulfa)).toBe('avoid');
    expect(checkMedications(['Flamazine'], sulfa)[0].advice).toMatch(/burns/);
  });
  it('non-antibiotic sulfonamides are a caution', () => {
    expect(levelOf('Furosemide 40 mg', sulfa)).toBe('caution');
    expect(levelOf('Glibenclamide', sulfa)).toBe('caution');
  });
});

describe('peptic ulcer disease', () => {
  const pud = screen(['peptic_ulcer']);
  it.each(['Diclofenac 75 mg', 'Ibuprofen', 'Voltaren', 'Ketorolac', 'Aspirin'])('%s is avoided', (m) => expect(levelOf(m, pud)).toBe('avoid'));
  it('steroids, anticoagulants and coxibs are cautions with gastroprotection advice', () => {
    for (const m of ['Prednisolone', 'Enoxaparin', 'Celecoxib']) {
      const f = checkMedications([m], pud)[0];
      expect(f.level, m).toBe('caution');
      expect(f.advice, m).toMatch(/PPI/);
    }
  });
  it('paracetamol and omeprazole are fine', () => {
    expect(checkMedications(['Paracetamol 1 g', 'Omeprazole 20 mg'], pud)).toEqual([]);
  });
});

describe('other conditions and allergies', () => {
  it('penicillin allergy: penicillins avoided, cephalosporins a caution', () => {
    const p = screen(['penicillin_allergy']);
    expect(levelOf('Augmentin 625 mg', p)).toBe('avoid');
    expect(levelOf('Ampiclox', p)).toBe('avoid');
    expect(levelOf('Ceftriaxone 1 g', p)).toBe('caution');
  });
  it('the avoid rule wins over the caution rule for the same condition', () => {
    const f = checkMedications(['Diclofenac'], screen(['nsaid_allergy']));
    expect(f).toHaveLength(1);
    expect(f[0].level).toBe('avoid');
  });
  it('several conditions give one finding each, avoid first', () => {
    const f = checkMedications(['Diclofenac'], screen(['peptic_ulcer', 'renal', 'asthma']));
    expect(f.map((x) => x.condition).sort()).toEqual(['asthma', 'peptic_ulcer', 'renal']);
    expect(f[0].level).toBe('avoid');
    expect(f[f.length - 1].level).toBe('caution');
  });
  it('a recorded allergy to a named drug is an avoid', () => {
    const f = checkMedications(['Metronidazole 500 mg IV'], screen([], 'metronidazole, tramadol'));
    expect(f[0]).toMatchObject({ level: 'avoid', condition: 'other_allergy' });
  });
  it('word boundaries: nystatin is not a statin, and no screen means no findings', () => {
    expect(checkMedications(['Nystatin'], screen(['pregnancy']))).toEqual([]);
    expect(checkMedications(['Septrin'], null)).toEqual([]);
  });
  it('pethidine is avoided in sickle cell disease', () => {
    expect(levelOf('Pethidine 50 mg', screen(['sickle_cell']))).toBe('avoid');
  });
});

describe('from the record', () => {
  it('suggests ticks from recorded allergies and comorbidities, and keeps the rest as other allergies', () => {
    const s = screenFromRecord('Septrin, penicillin, tramadol', 'Known PUD; diabetes mellitus');
    expect(s.conditions).toEqual(expect.arrayContaining(['sulfa_allergy', 'penicillin_allergy', 'peptic_ulcer', 'diabetes']));
    expect(s.otherAllergies).toBe('tramadol');
  });
  it('NKDA is not an allergy', () => {
    expect(screenFromRecord('NKDA').otherAllergies).toBe('');
  });
  it('the summary records the screen and any override', () => {
    const t = screenSummary(screen(['g6pd_deficient']), { 'Septrin (G6PD deficiency)': 'no alternative; Hb monitored daily' });
    expect(t).toMatch(/Safety screen: G6PD deficiency/);
    expect(t).toMatch(/prescribed despite warning — no alternative/);
  });
});

describe('the screen endpoint', () => {
  it('keeps only known conditions, and G6PD cannot be both deficient and unknown', async () => {
    vi.resetModules();
    const { normaliseConditions } = await import('../../api/prescribing-screen.js');
    expect(normaliseConditions(['g6pd_deficient', 'g6pd_unknown', 'bogus', 'peptic_ulcer', 'peptic_ulcer'])).toEqual(['g6pd_deficient', 'peptic_ulcer']);
  });
});

describe('every place medicines are prescribed or planned is gated', () => {
  const ROOT = path.resolve(__dirname, '../..');
  const read = (p: string) => fs.readFileSync(path.join(ROOT, p), 'utf8');
  it.each([
    ['src/components/prescriptions/PrescriptionBuilder.tsx', /disabled=\{saving \|\| !gate\.ready\}/],
    ['src/components/PrescriptionModal.tsx', /disabled=\{saving \|\| !gate\.ready\}/],
    ['src/components/MedicationOrderingModal.tsx', /disabled=\{!gate\.ready\}/],
    ['src/pages/PrescriptionsPage.tsx', /disabled=\{!safetyGate\.ready\}/],
    ['src/components/ComprehensiveTreatmentPlanForm.tsx', /medications\.length > 0 && !safetyGate\.ready/],
  ])('%s', (file, gated) => {
    const s = read(file);
    expect(s).toContain('<PrescribingSafetyPanel');
    expect(s).toMatch(gated);
    expect(s).toContain('withOverride(');
  });
});
