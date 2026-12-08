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
