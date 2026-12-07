/** The units' week: Mon U1 ward round; Tue U2 ward round + U1 clinic; Wed U1 theatre + U2 clinic; Thu U2 theatre. */
import { describe, it, expect } from 'vitest';
import { UNIT_WEEK, clinicUnitOn, clinicDayAt, unitTeamOn, unitNames, ymd } from '../utils/unitWeek';

const d = (s: string) => new Date(`${s}T10:00:00`);
const CONFIG = {
  anchor_date: '2026-11-30',
  rotation: { enabled: true, start_date: '2026-11-30', weeks: { senior_registrar: 0, registrar: 0, house_officer: 2 } },
  units: [
    { key: 'u1', name: 'Unit A', consultant_ids: ['c1'], senior_registrar_ids: ['s1'], registrar_ids: [], house_officer_ids: ['h1'] },
    { key: 'u2', name: 'Unit B', consultant_ids: ['c2'], senior_registrar_ids: [], registrar_ids: ['r2'], house_officer_ids: ['h2'] },
  ],
};

describe('the units\' week', () => {
  it('matches the department pattern', () => {
    const show = (dow: number) => UNIT_WEEK[dow].map((s) => `U${s.unit + 1} ${s.activity}`);
    expect(show(1)).toEqual(['U1 ward_round']);
    expect(show(2)).toEqual(['U2 ward_round', 'U1 clinic']);
    expect(show(3)).toEqual(['U1 theatre', 'U2 clinic']);
    expect(show(4)).toEqual(['U2 theatre']);
  });
  it('Tuesday is Unit 1\'s clinic, Wednesday Unit 2\'s, no clinic otherwise', () => {
    expect(clinicUnitOn(d('2026-12-08'))).toBe(0);
    expect(clinicUnitOn(d('2026-12-09'))).toBe(1);
    expect(clinicUnitOn(d('2026-12-07'))).toBeNull();
    expect(clinicUnitOn(d('2026-12-10'))).toBeNull();
  });
  it('steps through clinic days only', () => {
    const mon = d('2026-12-07');
    expect([0, 1, 2, 3, -1].map((o) => ymd(clinicDayAt(o, mon)))).toEqual(['2026-12-08', '2026-12-09', '2026-12-15', '2026-12-16', '2026-12-02']);
    expect(ymd(clinicDayAt(0, d('2026-12-09')))).toBe('2026-12-09'); // today is a clinic day
    expect(ymd(clinicDayAt(0, d('2026-12-10')))).toBe('2026-12-15');
  });
  it('the clinic team is the unit\'s on that date, rotation included', () => {
    expect(unitTeamOn(CONFIG, 0, d('2026-12-08'))).toMatchObject({ name: 'Unit A', senior_registrar_ids: ['s1'], registrar_ids: [], house_officer_ids: ['h1'] });
    // House officers swap units every 2 weeks from 30 Nov: on 15 Dec they have rotated.
    expect(unitTeamOn(CONFIG, 0, d('2026-12-15'))!.house_officer_ids).toEqual(['h2']);
    expect(unitTeamOn(null, 0, d('2026-12-08'))).toBeNull();
    expect(unitNames(null)).toEqual(['Unit 1', 'Unit 2']);
  });
});
