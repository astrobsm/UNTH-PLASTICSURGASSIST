/**
 * Wounds are classed acute or chronic first, and the types offered follow.
 * One classification, used by every wound module.
 */
import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import * as tax from '../data/woundTaxonomy';
import {
  ACUTE_WOUND_TYPES, CHRONIC_WOUND_TYPES, WOUND_TYPES, OTHER_OPTION, LEGACY_WOUND_TYPES,
  chronicityOf, canonicalWoundType, encodeOtherWoundType, otherWoundTypeText, flatten,
} from '../data/woundTaxonomy';

const acute = flatten(ACUTE_WOUND_TYPES);
const chronic = flatten(CHRONIC_WOUND_TYPES);

describe('the two lists', () => {
  it('no type is both acute and chronic (case-insensitively)', () => {
    const a = new Set(acute.map((t) => t.toLowerCase()));
    expect(chronic.filter((t) => a.has(t.toLowerCase()))).toEqual([]);
  });

  it('no duplicates, blanks, stray whitespace or the Other sentinel', () => {
    expect(new Set(WOUND_TYPES.map((t) => t.toLowerCase())).size).toBe(WOUND_TYPES.length);
    for (const t of WOUND_TYPES) {
      expect(t).toBe(t.trim());
      expect(t.length).toBeGreaterThan(2);
      expect(t).not.toBe(OTHER_OPTION);
    }
  });

  it('are exhaustive enough to be worth a list', () => {
    expect(acute.length).toBeGreaterThanOrEqual(60);
    expect(chronic.length).toBeGreaterThanOrEqual(70);
  });

  it('keep keloid and hypertrophic scar out (they belong to the scar monitor)', () => {
    expect(WOUND_TYPES.filter((t) => /keloid|hypertrophic/i.test(t))).toEqual([]);
  });

  it.each(['Traumatic wound', 'Crush injury', 'Avulsion injury', 'Degloving injury', 'Laceration', 'Burn', 'Surgical wound', 'Necrotising fasciitis'])(
    '%s is acute', (t) => expect(chronicityOf(t)).toBe('acute'),
  );

  it.each([
    'Diabetic foot ulcer', 'Post-traumatic venous ulcer', 'Neoplastic (malignant) wound', 'Sickle cell ulcer',
    'Neuropathic ulcer (non-diabetic)', 'Pressure sore', "Marjolin's ulcer", 'Buruli ulcer', 'Venous leg ulcer',
  ])('%s is chronic', (t) => expect(chronicityOf(t)).toBe('chronic'));
});

describe('reading a stored type back', () => {
  it('is case-insensitive', () => {
    expect(chronicityOf('crush INJURY')).toBe('acute');
    expect(canonicalWoundType('crush INJURY')).toBe('Crush injury');
  });

  it('maps the names and codes used before this classification', () => {
    for (const [legacy, now] of Object.entries(LEGACY_WOUND_TYPES)) {
      expect(WOUND_TYPES, legacy).toContain(now);
      expect(canonicalWoundType(legacy)).toBe(now);
    }
    expect(chronicityOf('Pressure Ulcer')).toBe('chronic');
    expect(chronicityOf('Traumatic Wound')).toBe('acute');
    expect(chronicityOf('surgical')).toBe('acute');
    expect(chronicityOf('Burn Wound')).toBe('acute');
  });

  it('classifies the presets the specialty modules start a wound with', () => {
    expect(chronicityOf('Burn')).toBe('acute');
    expect(chronicityOf('Pressure sore')).toBe('chronic');
    expect(chronicityOf('Sickle cell ulcer')).toBe('chronic');
    expect(chronicityOf('Lymphoedema')).toBe('chronic');
  });

  it('a type typed under Other keeps its class', () => {
    const v = encodeOtherWoundType('chronic', 'Post-irradiation sinus');
    expect(v).toBe('Chronic wound — Post-irradiation sinus');
    expect(chronicityOf(v)).toBe('chronic');
    expect(otherWoundTypeText(v)).toBe('Post-irradiation sinus');
    expect(encodeOtherWoundType('acute', '')).toBe('');
  });

  it('cannot tell for unclassified free text', () => {
    expect(chronicityOf('Wound')).toBeNull();
    expect(chronicityOf('')).toBeNull();
    expect(canonicalWoundType('Something odd')).toBe('Something odd');
  });
});

describe('every wound-classifying form uses the shared picker', () => {
  const ROOT = path.resolve(__dirname, '../..');
  const read = (p: string) => fs.readFileSync(path.join(ROOT, p), 'utf8');
  it.each([
    'src/pages/WoundProgressMonitorPage.tsx',
    'src/pages/WoundCarePage.tsx',
    'src/components/procedures/WoundCareAssessment.tsx',
  ])('%s', (f) => {
    const s = read(f);
    expect(s).toContain('<WoundClassificationSelect');
    expect(s).not.toMatch(/const WOUND_TYPES\s*=/);
    expect(s).not.toContain('<option value="surgical">');
  });
});

describe('the cause list follows the class', () => {
  const opts = (c: 'acute' | 'chronic' | null) => tax.flatten(tax.etiologiesFor(c));
  const groups = (c: 'acute' | 'chronic' | null) => tax.etiologiesFor(c).map((g) => g.group);

  it('offers every cause until the wound is classified', () => {
    expect(opts(null)).toEqual(tax.flatten(tax.WOUND_ETIOLOGIES));
  });

  it('an acute wound is not offered pressure, vascular or chronic-infection causes', () => {
    const a = opts('acute');
    for (const t of ['Pressure injury', 'Diabetic foot ulcer', 'Venous leg ulcer', 'Sickle cell ulcer', 'Buruli ulcer', "Marjolin's ulcer"]) {
      expect(a, t).not.toContain(t);
    }
    for (const t of ['Crush injury', 'Avulsion injury', 'Road traffic accident', 'Flame burn', 'Dog bite', 'Necrotising fasciitis', 'Compartment syndrome sequela', 'Squamous cell carcinoma']) {
      expect(a, t).toContain(t);
    }
  });

  it('a chronic wound is not offered acute-only causes', () => {
    const c = opts('chronic');
    for (const t of ['Stevens-Johnson syndrome / TEN', 'Abscess', 'Gas gangrene', 'Skin graft donor site', 'Keloid']) {
      expect(c, t).not.toContain(t);
    }
    for (const t of ['Diabetic foot ulcer', 'Venous leg ulcer', 'Sickle cell ulcer', 'Pressure injury', "Marjolin's ulcer", 'Buruli ulcer']) {
      expect(c, t).toContain(t);
    }
  });

  it('a chronic wound keeps the injury it began as, listed after the chronic causes', () => {
    const c = opts('chronic');
    expect(c).toContain('Road traffic accident');
    expect(c).toContain('Flame burn');
    const g = groups('chronic');
    expect(g).toContain('Original injury — trauma');
    expect(g.indexOf('Original injury — trauma')).toBeGreaterThan(g.indexOf('Vascular'));
    expect(g[g.length - 1]).toBe('Other causes');
  });

  it('both classes can say the cause is unknown', () => {
    expect(opts('acute')).toContain('Cause unknown');
    expect(opts('chronic')).toContain('Cause unknown');
  });

  it('no group is left empty', () => {
    for (const c of ['acute', 'chronic'] as const) for (const g of tax.etiologiesFor(c)) expect(g.options.length, g.group).toBeGreaterThan(0);
  });

  it('every excluded name is a real cause (no typo silently excluding nothing)', () => {
    const all = new Set(tax.flatten(tax.WOUND_ETIOLOGIES));
    for (const name of [...tax.NOT_FOR_ACUTE, ...tax.NOT_FOR_CHRONIC]) expect(all.has(name), name).toBe(true);
    expect(opts('acute').length).toBe(all.size - tax.NOT_FOR_ACUTE.size);
    expect(opts('chronic').length).toBe(all.size - tax.NOT_FOR_CHRONIC.size);
  });

  it('a cause that no longer applies is cleared; one that does, or free text, is kept', () => {
    expect(tax.etiologyStillApplies('Abscess', 'chronic')).toBe(false);
    expect(tax.etiologyStillApplies('Diabetic foot ulcer', 'acute')).toBe(false);
    expect(tax.etiologyStillApplies('Road traffic accident', 'chronic')).toBe(true);
    expect(tax.etiologyStillApplies('Road traffic accident', 'acute')).toBe(true);
    expect(tax.etiologyStillApplies('Fell off a ladder at the market', 'chronic')).toBe(true);
    expect(tax.etiologyStillApplies('', 'acute')).toBe(true);
  });
});
