import { describe, it, expect } from 'vitest';
import { DIABETIC_PACK, includedMeds, medText, reviewFacts, syncDiabeticPack } from '../clinical/templates/reviewMedicines';
import { buildTemplate, emptyTemplateData, templateNarrative } from '../clinical/templates/engine';
import { SCD_ULCER_ID } from '../clinical/templates/scdUlcerReview';
import { DFU_ID } from '../clinical/conditions/dfu';
import { HAND_INFECTION_ID } from '../clinical/conditions/handInfection';

const wound = { kind: 'wound_review' as const, procedureId: null };
const diabetic = { healing: { factors: ['Diabetes mellitus'] } };

describe('diabetic wound-healing pack', () => {
  it("holds the owner's five medicines with the owner's doses", () => {
    expect(DIABETIC_PACK.map(p => medText({ ...p }))).toEqual([
      'Vitamin A 10,000 IU (1 capsule) oral Daily for 3 weeks',
      'Vitamin C 500 mg (1 tablet) oral Daily for 3 weeks',
      'Astyfer 1 capsule oral Daily for 4 weeks',
      'Pentoxifylline 400 mg (1 tablet) oral TDS for 3 weeks',
      'Neurovite Forte 1 tablet oral BD for 3 weeks',
    ]);
  });

  it('is added when diabetes is recorded, all ticked, and taken off again when it is not', () => {
    const on = syncDiabeticPack([], reviewFacts(wound, diabetic));
    expect(on).toHaveLength(5);
    expect(includedMeds(on)).toHaveLength(5);
    expect(syncDiabeticPack(on, reviewFacts(wound, diabetic))).toBe(on); // stable
    expect(syncDiabeticPack(on, reviewFacts(wound, {}))).toEqual([]);
  });

  it('recognises diabetes from the wound aetiology, the DFU review and condition comorbidities', () => {
    expect(reviewFacts(wound, { wound_hx: { aetiology: 'Diabetic foot ulcer' } }).diabetic).toBe(true);
    expect(reviewFacts({ kind: 'condition_review', procedureId: DFU_ID }, {}).diabetic).toBe(true);
    expect(reviewFacts({ kind: 'condition_review', procedureId: HAND_INFECTION_ID }, { hi_pt: { conditions: ['Diabetes'] } }).diabetic).toBe(true);
    expect(reviewFacts({ kind: 'condition_review', procedureId: HAND_INFECTION_ID }, { hi_pt: { conditions: ['None'] } }).diabetic).toBe(false);
  });

  it('starts Astyfer unticked in sickle cell disease, pentoxifylline with bleeding, vitamin A in pregnancy — with the reason', () => {
    const f = reviewFacts({ kind: 'wound_review', procedureId: SCD_ULCER_ID }, { ...diabetic, patient: { pregnancy: 'Pregnant' }, vte: { bleeding_risk: 'Yes — mechanical only' } });
    expect(f).toMatchObject({ diabetic: true, sickleCell: true, pregnant: true, bleeding: true });
    const meds = syncDiabeticPack([], f);
    const held = meds.filter(m => m.include === false).map(m => m.name).sort();
    expect(held).toEqual(['Astyfer', 'Pentoxifylline', 'Vitamin A']);
    expect(meds.find(m => m.name === 'Astyfer')!.hold).toMatch(/iron/);
  });

  it("leaves a line the reviewer changed alone", () => {
    const on = syncDiabeticPack([], reviewFacts(wound, diabetic));
    const edited = on.map(m => (m.name === 'Vitamin C' ? { ...m, dosage: '1 g', edited: true } : m));
    const off = syncDiabeticPack(edited, reviewFacts(wound, {}));
    expect(off.map(m => m.name)).toEqual(['Vitamin C']);
    expect(off[0].dosage).toBe('1 g');
  });

  it('prints the ticked medicines in the note', () => {
    const t = buildTemplate('wound_review', null);
    const meds = syncDiabeticPack([], reviewFacts(wound, diabetic));
    meds.push({ pack: 'added', id: 'added:x', include: true, name: 'Paracetamol', dosage: '1 g', route: 'oral', frequency: 'QDS', duration: '5 days', notes: '' });
    meds[0] = { ...meds[0], include: false };
    const note = templateNarrative(t, { ...emptyTemplateData(t), answers: diabetic, medications: meds }, { patientLabel: 'Test Patient', author: 'Dr Test' });
    expect(note).toContain('MEDICINES (to prescribe)');
    expect(note).toContain('Paracetamol 1 g oral QDS for 5 days');
    expect(note).toContain('Pentoxifylline 400 mg (1 tablet) oral TDS for 3 weeks');
    expect(note).not.toContain('Vitamin A 10,000');
  });
});
