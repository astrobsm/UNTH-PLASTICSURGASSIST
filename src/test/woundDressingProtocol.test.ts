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
    expect(p.primary.join(' ')).toMatch(/Hydrogel/);
    expect(p.cautions.join(' ')).toMatch(/ischaemic/);
  });
});
