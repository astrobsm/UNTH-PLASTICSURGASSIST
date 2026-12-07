/** The unit a patient is registered under: named as on the call setup, on-call unit recognised. */
import { describe, it, expect } from 'vitest';
import { unitChoices, unitIdFrom, onCallUnitId } from '../utils/psUnitChoice';

const cfg = { current_units: [{ key: 'u1', name: 'Unit A' }, { key: 'u2', name: 'Unit B' }] };

describe('unit choice at registration', () => {
  it('uses the call setup names, or PS-UNIT 1 / 2 before units are set up', () => {
    expect(unitChoices(cfg)).toEqual([{ id: 'PS-UNIT-1', name: 'Unit A' }, { id: 'PS-UNIT-2', name: 'Unit B' }]);
    expect(unitChoices(null).map((u) => u.name)).toEqual(['PS-UNIT 1', 'PS-UNIT 2']);
  });
  it('recognises a unit by key, name or "Unit 2"', () => {
    expect(unitIdFrom('u2', cfg)).toBe('PS-UNIT-2');
    expect(unitIdFrom('unit a', cfg)).toBe('PS-UNIT-1');
    expect(unitIdFrom('Unit 2')).toBe('PS-UNIT-2');
    expect(unitIdFrom('PS-UNIT-1')).toBe('PS-UNIT-1');
    expect(unitIdFrom('Burns')).toBe('');
  });
  it('finds the unit on call from the roster shift', () => {
    expect(onCallUnitId({ unit_key: 'u2' }, cfg)).toBe('PS-UNIT-2');
    expect(onCallUnitId({ unit_key: null, unit_name: 'Unit A' }, cfg)).toBe('PS-UNIT-1');
    expect(onCallUnitId(null, cfg)).toBe('');
  });
});
