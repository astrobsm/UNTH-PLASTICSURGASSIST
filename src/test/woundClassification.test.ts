/**
 * Wounds are classed acute or chronic first, and the types offered follow.
 * One classification, used by every wound module.
 */
import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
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
