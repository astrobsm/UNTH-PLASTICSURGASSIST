/**
 * Registration without a phone number, and with an age instead of a date of
 * birth: the estimated date of birth is recorded and marked as estimated.
 */
import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { estimatedDobFromAge, ageFrom, ageLabel } from '../utils/estimatedDob';
// @ts-ignore plain JS server helper
import { dobEstimatedFrom } from '../../api/_lib/patientDob.js';

const NOW = new Date(2026, 11, 7); // 7 Dec 2026

describe('estimated date of birth', () => {
  it('is today minus the age, so the age shown is the age given', () => {
    expect(estimatedDobFromAge(34, 0, NOW)).toBe('1992-12-07');
    expect(ageFrom('1992-12-07', NOW)).toEqual({ years: 34, months: 0 });
  });
  it('takes months, for infants', () => {
    expect(estimatedDobFromAge(0, 7, NOW)).toBe('2026-05-07');
    expect(ageLabel('2026-05-07', true, NOW)).toBe('about 7 months');
    expect(ageLabel(estimatedDobFromAge(1, 3, NOW), true, NOW)).toBe('about 1 year 3 months');
  });
  it('steps back to the last day of a shorter month', () => {
    expect(estimatedDobFromAge(0, 1, new Date(2026, 2, 31))).toBe('2026-02-28');
    expect(estimatedDobFromAge(2, 0, new Date(2028, 1, 29))).toBe('2026-02-28');
  });
  it('refuses an empty or impossible age', () => {
    expect(estimatedDobFromAge(0, 0, NOW)).toBeNull();
    expect(estimatedDobFromAge(null, null, NOW)).toBeNull();
    expect(estimatedDobFromAge(-1, 0, NOW)).toBeNull();
    expect(estimatedDobFromAge(140, 0, NOW)).toBeNull();
    expect(estimatedDobFromAge(5, 12, NOW)).toBeNull();
  });
  it('an exact date of birth is labelled without "about"', () => {
    expect(ageLabel('1990-01-01', false, NOW)).toBe('36 years');
  });
});

describe('the server flag', () => {
  it('reads either spelling, and is absent when not sent', () => {
    expect(dobEstimatedFrom({ dob_estimated: true })).toBe(true);
    expect(dobEstimatedFrom({ dobEstimated: 'false' })).toBe(false);
    expect(dobEstimatedFrom({})).toBeUndefined();
  });
});

describe('wiring', () => {
  const ROOT = path.resolve(__dirname, '../..');
  const read = (p: string) => fs.readFileSync(path.join(ROOT, p), 'utf8');
  it('registration: phone optional, date of birth or age', () => {
    const s = read('src/components/PatientRegistrationForm.tsx');
    expect(s).toMatch(/Phone Number <span className="font-normal text-gray-500">\(optional\)<\/span>/);
    expect(s).not.toMatch(/type="tel"\s+required/);
    expect(s).toContain('<DobOrAgeInput');
  });
  it('the server stores the flag on create and update', () => {
    expect(read('api/patients/index.js')).toContain('UPDATE patients SET dob_estimated = $1 WHERE id = $2');
    expect(read('api/patients/[id].js')).toContain("['dob_estimated', ['dob_estimated', 'dobEstimated']]");
  });
});
