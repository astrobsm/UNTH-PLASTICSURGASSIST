/** Transfusion vitals: a reading not taken is null, never a normal-looking default or 0. */
import 'fake-indexeddb/auto';
import { describe, it, expect } from 'vitest';
import { readingFrom, hasAnyReading } from '../services/bloodTransfusionService';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

describe('readingFrom', () => {
  it('blank or not a number is null; a number is kept', () => {
    expect(readingFrom('')).toBeNull();
    expect(readingFrom('  ')).toBeNull();
    expect(readingFrom('abc')).toBeNull();
    expect(readingFrom('37.4')).toBe(37.4);
    expect(readingFrom('0')).toBe(0);
    expect(readingFrom('88.6', true)).toBe(88);
  });
});

describe('hasAnyReading', () => {
  it('false for an untouched row, true once one reading is entered', () => {
    const blank = { temperature: null, pulse: null, bp_systolic: null, bp_diastolic: null, respiratory_rate: null, spo2: null };
    expect(hasAnyReading(blank)).toBe(false);
    expect(hasAnyReading(undefined)).toBe(false);
    expect(hasAnyReading({ ...blank, spo2: 94 })).toBe(true);
  });
});

describe('no invented defaults in the entry screens', () => {
  const read = (p: string) => readFileSync(resolve(__dirname, '..', p), 'utf8');
  it.each(['components/BloodTransfusionTab.tsx', 'components/BloodTransfusionForm.tsx'])('%s', (file) => {
    const src = read(file);
    expect(src).not.toMatch(/temperature:\s*3[5-7](\.\d)?\s*,/);
    expect(src).not.toMatch(/pulse:\s*80\s*,/);
    expect(src).not.toMatch(/spo2:\s*98/);
    expect(src).not.toMatch(/\|\|\s*0\s*\}\)/); // a cleared box turned into 0
  });
});
