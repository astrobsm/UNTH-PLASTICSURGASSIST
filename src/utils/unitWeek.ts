/**
 * The units' week. Every activity belongs to a unit and is done by that
 * unit's own team:
 *
 *   Monday     Unit 1 consultant ward round
 *   Tuesday    Unit 2 consultant ward round · Unit 1 clinic
 *   Wednesday  Unit 1 theatre · Unit 2 clinic
 *   Thursday   Unit 2 theatre
 *
 * Unit 1 / Unit 2 are the first and second units on Call Duty → Unit call
 * pattern; who is in each on a date follows that setup, rotation included.
 */
import { effectiveUnits, dayNumberFromYmd } from '../../api/_lib/unitCallPattern.js';

export type UnitIndex = 0 | 1;
export type UnitActivity = 'ward_round' | 'clinic' | 'theatre';
export interface UnitSession { unit: UnitIndex; activity: UnitActivity }

export const ACTIVITY_LABEL: Record<UnitActivity, string> = {
  ward_round: 'Consultant ward round',
  clinic: 'Clinic',
  theatre: 'Theatre',
};

/** By day of the week (0 = Sunday … 6 = Saturday). */
export const UNIT_WEEK: Record<number, UnitSession[]> = {
  1: [{ unit: 0, activity: 'ward_round' }],
  2: [{ unit: 1, activity: 'ward_round' }, { unit: 0, activity: 'clinic' }],
  3: [{ unit: 0, activity: 'theatre' }, { unit: 1, activity: 'clinic' }],
  4: [{ unit: 1, activity: 'theatre' }],
};

/** The unit holding clinic on a date, or null when there is no clinic that day. */
export function clinicUnitOn(date: Date): UnitIndex | null {
  return (UNIT_WEEK[date.getDay()] || []).find((s) => s.activity === 'clinic')?.unit ?? null;
}

const midnight = (d: Date) => { const x = new Date(d); x.setHours(0, 0, 0, 0); return x; };

/**
 * The clinic day `offset` clinic days from the next one (today if today is a
 * clinic day). Clinic days are Tuesdays (Unit 1) and Wednesdays (Unit 2).
 */
export function clinicDayAt(offset: number, today: Date = new Date()): Date {
  const d = midnight(today);
  while (clinicUnitOn(d) === null) d.setDate(d.getDate() + 1);
  const step = offset >= 0 ? 1 : -1;
  for (let n = Math.abs(offset); n > 0;) {
    d.setDate(d.getDate() + step);
    if (clinicUnitOn(d) !== null) n--;
  }
  return d;
}

/** yyyy-mm-dd of a local date. */
export function ymd(d: Date): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export interface UnitTeamIds {
  name: string;
  consultant_ids: string[];
  senior_registrar_ids: string[];
  registrar_ids: string[];
  house_officer_ids: string[];
}

/**
 * Who is in a unit on a date, from the unit setup (base lists + rotation).
 * Null when the units are not set up.
 */
export function unitTeamOn(config: any, unit: UnitIndex, date: Date): UnitTeamIds | null {
  if (!config || !Array.isArray(config.units) || config.units.length !== 2) return null;
  const day = dayNumberFromYmd(ymd(date));
  const u = effectiveUnits(config, day)[unit] || {};
  const ids = (v: any) => (Array.isArray(v) ? v.map(String) : []);
  return {
    name: (u.name || '').trim() || `Unit ${unit + 1}`,
    consultant_ids: ids(u.consultant_ids),
    senior_registrar_ids: ids(u.senior_registrar_ids),
    registrar_ids: ids(u.registrar_ids),
    house_officer_ids: ids(u.house_officer_ids),
  };
}

/** The unit names for the week strip, "Unit 1" / "Unit 2" before setup. */
export function unitNames(config: any): [string, string] {
  const u = config?.current_units || config?.units || [];
  return [(u[0]?.name || '').trim() || 'Unit 1', (u[1]?.name || '').trim() || 'Unit 2'];
}
