/**
 * Server helpers of the Wound Monitor upgrade: grouping old Wound Care records
 * into wounds, reading their free-text sizes without inventing an area, and the
 * extra assessment fields.
 */
import { describe, it, expect, vi } from 'vitest';
vi.mock('../../api/_lib/db.js', () => ({ query: vi.fn(), getPool: vi.fn() }));
vi.mock('../../api/_lib/auth.js', () => ({ cors: () => false, authenticateRequest: () => ({ authenticated: false }) }));
import { legacyGroupKey, parseLegacySize, monitorExtras } from '../../api/wounds.js';

describe('legacy import', () => {
  it('groups by patient, site and type, ignoring case and spacing', () => {
    const a = legacyGroupKey({ patient_id: 7, wound_location: ' Right  Heel', wound_type: 'Pressure Ulcer' });
    const b = legacyGroupKey({ patient_id: 7, wound_location: 'right heel', wound_type: 'pressure ulcer' });
    expect(a).toBe(b);
    expect(a).toBe('wcr:7:right heel:pressure ulcer');
    expect(legacyGroupKey({ patient_id: 7 })).toBe('wcr:7:unspecified:unspecified');
    expect(legacyGroupKey({ patient_id: 8, wound_location: 'right heel', wound_type: 'pressure ulcer' })).not.toBe(a);
  });
  it('reads "L x W" sizes, in cm or mm, and invents nothing else', () => {
    expect(parseLegacySize('4 x 3 cm')).toEqual({ length_cm: 4, width_cm: 3 });
    expect(parseLegacySize('2,5cm by 6cm')).toEqual({ length_cm: 6, width_cm: 2.5 });
    expect(parseLegacySize('30mm × 20mm')).toEqual({ length_cm: 3, width_cm: 2 });
    expect(parseLegacySize('large, sloughy')).toEqual({ length_cm: null, width_cm: null });
    expect(parseLegacySize(null)).toEqual({ length_cm: null, width_cm: null });
  });
});

describe('assessment extras', () => {
  it('null when none of the new fields were sent (scar/graft writers unaffected)', () => {
    expect(monitorExtras({ area_cm2: 3 })).toBeNull();
  });
  it('serialises the new fields', () => {
    const trace = { version: 1, pixelsPerCm: 100, woundPx: [], patches: [] };
    const e = monitorExtras({ tissue_types: ['slough'], malodour: false, dressing_type: 'Foam', dressing_frequency: 'Daily', trace_px: trace, pixels_per_cm: '100', photos: [{ ref: 'r1' }] })!;
    expect(e[0]).toBe('["slough"]');
    expect(e[1]).toBe(false);
    expect(e[2]).toBe('Foam');
    expect(e[3]).toBe('Daily');
    expect(JSON.parse(e[4] as string)).toEqual(trace);
    expect(e[5]).toBe(100);
    expect(JSON.parse(e[6] as string)).toEqual([{ ref: 'r1' }]);
    expect(e[7]).toBeNull();
    expect(e[8]).toBeNull();
  });
  it('stores exposed bone and foreign body, kept within 0-100 %', () => {
    const e = monitorExtras({ bone_pct: '12.5', foreign_body_pct: 140 })!;
    expect(e).not.toBeNull();
    expect(e[7]).toBe(12.5);
    expect(e[8]).toBe(100);
    expect(monitorExtras({ bone_pct: -4 })![7]).toBe(0);
  });
});
