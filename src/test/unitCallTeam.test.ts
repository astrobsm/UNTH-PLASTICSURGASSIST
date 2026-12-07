// @vitest-environment jsdom
/**
 * Unit call: the team on a day is the on-call unit's own —
 *   senior registrar only  → consultant + senior registrar + house officer
 *   registrar only         → consultant + registrar + house officer
 *   both                   → consultant + senior registrar + registrar + house officer
 * A grade the unit does not have is never borrowed from the other unit.
 */
import { describe, it, expect } from 'vitest';
import { unitCallTeam, callSlotForDay, dayNumberFromYmd, NOT_IN_UNIT_TEAM } from '../../api/_lib/unitCallPattern.js';
import { notInUnitTeam, NOT_IN_UNIT_TEAM as CLIENT_MARK } from '../services/callDutyService';

const p = (id: string) => ({ id, full_name: id });
const DAY = dayNumberFromYmd('2026-09-28')!; // a Monday, unit 1 on call
const slot = callSlotForDay(DAY, DAY);

const unit1 = { consultant: [p('C1a'), p('C1b')], senior_registrar: [p('SR1')], registrar: [], house_officer: [p('HO1a'), p('HO1b')] };
const unit2 = { consultant: [p('C2a')], senior_registrar: [], registrar: [p('R2')], house_officer: [p('HO2')] };
const all = (...us: any[]) => Object.fromEntries(['consultant', 'senior_registrar', 'registrar', 'house_officer'].map((g) => [g, us.flatMap((u) => u[g])]));
const ids = (t: any) => ({
  consultant: t.consultant?.id ?? null, senior_registrar: t.senior_registrar?.id ?? null,
  registrar: t.registrar?.id ?? null, ho: t.ho.ward?.id ?? null,
});

describe('the unit call team', () => {
  it('unit with a senior registrar only: consultant, senior registrar, house officer — no registrar borrowed', () => {
    const t = unitCallTeam({ unit: unit1, other: unit2, all: all(unit1, unit2), slot, dayNum: DAY });
    expect(ids(t)).toMatchObject({ senior_registrar: 'SR1', registrar: null });
    expect(t.consultant.id).toMatch(/^C1/);
    expect(t.ho.ward.id).toMatch(/^HO1/);
    expect(t.inTeam).toEqual({ senior_registrar: true, registrar: false });
  });

  it('unit with a registrar only: consultant, registrar, house officer — no senior registrar borrowed', () => {
    const t = unitCallTeam({ unit: unit2, other: unit1, all: all(unit1, unit2), slot, dayNum: DAY });
    expect(ids(t)).toEqual({ consultant: 'C2a', senior_registrar: null, registrar: 'R2', ho: 'HO2' });
    expect(t.inTeam).toEqual({ senior_registrar: false, registrar: true });
  });

  it('unit with both: consultant, senior registrar, registrar and a house officer', () => {
    const both = { ...unit1, registrar: [p('R1')] };
    const t = unitCallTeam({ unit: both, other: unit2, all: all(both, unit2), slot, dayNum: DAY });
    expect(ids(t)).toMatchObject({ senior_registrar: 'SR1', registrar: 'R1' });
    expect(t.ho.ward).not.toBeNull();
  });

  it('when the unit\'s only senior registrar is on leave, the other unit\'s covers', () => {
    const u2 = { ...unit2, senior_registrar: [p('SR2')] };
    const t = unitCallTeam({ unit: unit1, other: u2, all: all(unit1, u2), slot, dayNum: DAY, isAvailable: (x: any) => x.id !== 'SR1' });
    expect(t.senior_registrar.id).toBe('SR2');
    expect(t.registrar).toBeNull(); // still not borrowed: unit 1 has no registrar
  });

  it('a house officer is always on call — the other unit\'s if the unit has none free', () => {
    const t = unitCallTeam({ unit: { ...unit1, house_officer: [] }, other: unit2, all: all(unit1, unit2), slot, dayNum: DAY });
    expect(t.ho.ward.id).toBe('HO2');
  });

  it('the screens recognise a grade left off the team, and not a real gap', () => {
    expect(CLIENT_MARK).toBe(NOT_IN_UNIT_TEAM);
    expect(notInUnitTeam('', NOT_IN_UNIT_TEAM)).toBe(true);
    expect(notInUnitTeam('', 'TBD')).toBe(false);
    expect(notInUnitTeam('7', NOT_IN_UNIT_TEAM)).toBe(false);
  });
});
