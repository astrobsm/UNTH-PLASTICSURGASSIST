import { describe, it, expect } from 'vitest';
import { dressingProtocol, woundPhase } from '../services/woundDressingProtocol';

describe('wound phase', () => {
  it('is driven by the dominant tissue', () => {
    expect(woundPhase({ necrotic_pct: 30, granulation_pct: 70 })).toBe('necrotic');
    expect(woundPhase({ tissue_types: ['eschar'] })).toBe('necrotic');
    expect(woundPhase({ slough_pct: 40, granulation_pct: 60 })).toBe('sloughy');
    expect(woundPhase({ granulation_pct: 87.5, slough_pct: 12.5 })).toBe('granulating');
    expect(woundPhase({ epithelial_pct: 70, granulation_pct: 30 })).toBe('epithelialising');
    expect(woundPhase({})).toBe('unknown');
  });
});

describe('dressing protocol', () => {
  it('heavy exudate on granulation → foam/alginate, daily, barrier film', () => {
    const p = dressingProtocol({ granulation_pct: 90, exudate_amount: 'heavy' });
    expect(p.primary.join(' ')).toMatch(/Foam/);
    expect(p.frequency).toMatch(/Daily/);
    expect(p.cautions.join(' ')).toMatch(/barrier film/);
    expect(p.infection.suspected).toBe(false);
  });
  it('purulent discharge or two major signs → antimicrobial, swab, senior review', () => {
    const p = dressingProtocol({ granulation_pct: 80, signs_of_infection: ['Erythema', 'Warmth'] });
    expect(p.infection.suspected).toBe(true);
    expect(p.primary[0]).toMatch(/Antimicrobial/);
    expect(p.infection.actions.join(' ')).toMatch(/swab/);
    expect(dressingProtocol({ exudate_type: 'purulent' }).infection.suspected).toBe(true);
    expect(dressingProtocol({ signs_of_infection: ['Delayed healing'] }).infection.suspected).toBe(false);
  });
  it('malodour adds odour control; dry eschar warns about ischaemia', () => {
    const p = dressingProtocol({ necrotic_pct: 50, malodour: true });
    expect(p.odour.join(' ')).toMatch(/Charcoal/);
    expect(p.primary.join(' ')).toMatch(/Hera wound gel \(hydrogel\)/);
    expect(p.cautions.join(' ')).toMatch(/ischaemic/);
  });
});

describe("the unit's own products", () => {
  it('cleanses with Wound-Clex, secures with Coban, offers Stopain for painful changes', () => {
    const p = dressingProtocol({ granulation_pct: 90, exudate_amount: 'moderate', pain_score: 5 });
    expect(p.cleansing).toMatch(/^Cleanse with Wound-Clex spray solution/);
    expect(p.secondary).toMatch(/Coban/);
    expect(p.cautions.join(' ')).toMatch(/Stopain spray/);
    expect(dressingProtocol({ pain_score: 2 }).cautions.join(' ')).not.toMatch(/Stopain/);
  });
  it('honey gauze for slough and infection, Hera gel for a dry bed', () => {
    expect(dressingProtocol({ slough_pct: 60, exudate_amount: 'heavy' }).primary[0]).toMatch(/Wound-care honey gauze/);
    expect(dressingProtocol({ slough_pct: 60, exudate_amount: 'light' }).primary[0]).toMatch(/Hera wound gel/);
    expect(dressingProtocol({ granulation_pct: 80, signs_of_infection: ['Erythema', 'Warmth'] }).primary[0]).toMatch(/honey gauze/);
    expect(dressingProtocol({ exudate_type: 'purulent' }).cleansing).toMatch(/Wound-Clex.*every change/);
  });
});

describe('exposed bone', () => {
  it('a traced or typed % puts bone first: kept moist, daily, osteomyelitis and cover', () => {
    const p = dressingProtocol({ granulation_pct: 80, bone_pct: 20, exudate_amount: 'light' });
    expect(p.exposedBone.present).toBe(true);
    expect(p.exposedBone.pct).toBe(20);
    expect(p.primary[0]).toMatch(/exposed bone: keep it moist/);
    expect(p.frequency).toMatch(/Daily, so the exposed bone never dries out/);
    expect(p.exposedBone.actions.join(' ')).toMatch(/osteomyelitis/);
    expect(p.exposedBone.actions.join(' ')).toMatch(/will not take a skin graft/);
    expect(p.cautions.join(' ')).toMatch(/do not let it dry out/);
  });
  it('the chip alone counts, with no %', () => {
    const p = dressingProtocol({ tissue_types: ['granulation', 'exposed bone'] });
    expect(p.exposedBone.present).toBe(true);
    expect(p.exposedBone.pct).toBeNull();
  });
  it('a trace saved before the column still counts', () => {
    const p = dressingProtocol({ granulation_pct: 90, trace_px: { composition: { bone: 10 } } as any });
    expect(p.exposedBone.pct).toBe(10);
  });
  it('infection still comes first, and keeps its daily change', () => {
    const p = dressingProtocol({ bone_pct: 5, exudate_type: 'purulent' });
    expect(p.primary[0]).toMatch(/Antimicrobial/);
    expect(p.primary[1]).toMatch(/exposed bone/);
    expect(p.frequency).toMatch(/strike-through/);
  });
  it('nothing about bone when there is none', () => {
    const p = dressingProtocol({ granulation_pct: 100, bone_pct: 0 });
    expect(p.exposedBone.present).toBe(false);
    expect(p.exposedBone.actions).toEqual([]);
    expect(p.primary.join(' ')).not.toMatch(/bone/);
  });
});

describe('foreign body', () => {
  it('remove loose debris before dressing; embedded or surgical material goes to the surgeon', () => {
    const p = dressingProtocol({ granulation_pct: 90, foreign_body_pct: 5 });
    expect(p.foreignBody.present).toBe(true);
    expect(p.foreignBody.pct).toBe(5);
    expect(p.primary[0]).toMatch(/remove loose debris/);
    const actions = p.foreignBody.actions.join(' ');
    expect(actions).toMatch(/X-ray/);
    expect(actions).toMatch(/do not remove on the ward/);
    expect(actions).toMatch(/tetanus/);
    expect(p.cautions.join(' ')).toMatch(/never pull out embedded or surgical material/);
  });
  it('the chip alone counts; a trace saved before the column counts', () => {
    expect(dressingProtocol({ tissue_types: ['foreign body'] }).foreignBody.present).toBe(true);
    expect(dressingProtocol({ trace_px: { composition: { foreign_body: 3 } } as any }).foreignBody.pct).toBe(3);
  });
  it('order: antimicrobial, then exposed bone, then foreign body', () => {
    const p = dressingProtocol({ bone_pct: 5, foreign_body_pct: 2, exudate_type: 'purulent' });
    expect(p.primary[0]).toMatch(/Antimicrobial/);
    expect(p.primary[1]).toMatch(/exposed bone/);
    expect(p.primary[2]).toMatch(/Foreign material/);
  });
  it('nothing about a foreign body when there is none', () => {
    const p = dressingProtocol({ granulation_pct: 100 });
    expect(p.foreignBody.present).toBe(false);
    expect(p.primary.join(' ')).not.toMatch(/Foreign/);
    expect(p.cautions.join(' ')).not.toMatch(/Foreign/);
  });
});
