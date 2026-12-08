/**
 * Groups for the Patients page: in-patients, out-patients, and each unit's
 * in-patients by ward, names alphabetical.
 *
 * A patient is an in-patient while they have an active admission. The unit is
 * the one they were admitted under ('PS-UNIT-1' / 'PS-UNIT-2', see
 * psUnitChoice.ts); for older admissions with no unit recorded it is the
 * admitting consultant's unit, when that can be told.
 */
import { unitIdFrom, UNIT_CHOICE_IDS } from './psUnitChoice';

export type PatientView = 'all' | 'inpatients' | 'outpatients' | 'unit1' | 'unit2';

export interface AdmissionLike {
  patient_id?: string | number | null;
  hospital_number?: string | null;
  ward_location?: string | null;
  assigned_unit?: string | null;
  admitting_unit?: string | null;
  admitting_consultant?: string | null;
  status?: string | null;
  admission_date?: string | null;
}

export interface PatientLike {
  id?: string | number;
  first_name?: string;
  last_name?: string;
  hospital_number?: string;
}

interface UnitCfg { consultant_ids?: (string | number)[]; name?: string; key?: string }
export interface UnitConfigLike { current_units?: UnitCfg[]; units?: UnitCfg[] }

export interface InpatientInfo { unit: 0 | 1 | null; ward: string }

export const NO_WARD = 'Ward not recorded';

const hn = (v: unknown) => String(v ?? '').trim().toLowerCase();
const plainName = (v: unknown) =>
  String(v ?? '').toLowerCase().replace(/\b(prof|dr|mr|mrs|ms|miss)\.?\s+/g, '').replace(/[^a-z]+/g, ' ').trim();

export const patientName = (p: PatientLike) => `${p.first_name || ''} ${p.last_name || ''}`.replace(/\s+/g, ' ').trim();

/** The unit (0/1) an admission belongs to, or null when it cannot be told. */
export function admissionUnit(
  a: AdmissionLike,
  cfg: UnitConfigLike | null | undefined,
  consultants: { id: string | number; full_name: string }[] = [],
): 0 | 1 | null {
  const id = unitIdFrom(a.assigned_unit, cfg) || unitIdFrom(a.admitting_unit, cfg);
  if (id) return UNIT_CHOICE_IDS.indexOf(id) as 0 | 1;
  const who = String(a.admitting_consultant ?? '').trim();
  if (!who) return null;
  const units = cfg?.current_units || cfg?.units || [];
  const ids = new Set<string>([who]);
  const name = plainName(who);
  for (const c of consultants) if (name && plainName(c.full_name) === name) ids.add(String(c.id));
  for (let i = 0; i < 2; i++) {
    if ((units[i]?.consultant_ids || []).some((x) => ids.has(String(x)))) return i as 0 | 1;
  }
  return null;
}

/**
 * In-patient details keyed by patient id, for patients with an active
 * admission (matched by patient id, or by hospital number). The most recent
 * active admission wins.
 */
export function inpatientMap(
  patients: PatientLike[],
  admissions: AdmissionLike[],
  cfg: UnitConfigLike | null | undefined,
  consultants: { id: string | number; full_name: string }[] = [],
): Map<string, InpatientInfo> {
  const active = admissions
    .filter((a) => !a.status || a.status === 'active' || a.status === 'admitted')
    .slice()
    .sort((x, y) => String(y.admission_date || '').localeCompare(String(x.admission_date || '')));
  const byId = new Map<string, AdmissionLike>();
  const byHn = new Map<string, AdmissionLike>();
  for (const a of active) {
    const pid = String(a.patient_id ?? '');
    if (pid && !byId.has(pid)) byId.set(pid, a);
    const h = hn(a.hospital_number);
    if (h && !byHn.has(h)) byHn.set(h, a);
  }
  const out = new Map<string, InpatientInfo>();
  for (const p of patients) {
    const a = byId.get(String(p.id ?? '')) || (hn(p.hospital_number) ? byHn.get(hn(p.hospital_number)) : undefined);
    if (!a) continue;
    out.set(String(p.id), {
      unit: admissionUnit(a, cfg, consultants),
      ward: String(a.ward_location ?? '').trim() || NO_WARD,
    });
  }
  return out;
}

/** Whether a patient belongs in a view. */
export function inView(view: PatientView, info: InpatientInfo | undefined): boolean {
  switch (view) {
    case 'inpatients': return !!info;
    case 'outpatients': return !info;
    case 'unit1': return info?.unit === 0;
    case 'unit2': return info?.unit === 1;
    default: return true;
  }
}

const byName = new Intl.Collator('en', { sensitivity: 'base', numeric: true });

/** Patients sorted by name, A–Z. */
export function sortByName<T extends PatientLike>(list: T[]): T[] {
  return list.slice().sort((a, b) => byName.compare(patientName(a), patientName(b)));
}

/** Wards A–Z ("Ward not recorded" last), each with its patients A–Z. */
export function groupByWard<T extends PatientLike>(
  list: T[],
  info: Map<string, InpatientInfo>,
): { ward: string; patients: T[] }[] {
  const wards = new Map<string, T[]>();
  for (const p of list) {
    const ward = info.get(String(p.id))?.ward || NO_WARD;
    if (!wards.has(ward)) wards.set(ward, []);
    wards.get(ward)!.push(p);
  }
  return [...wards.entries()]
    .sort(([a], [b]) => (a === NO_WARD ? 1 : b === NO_WARD ? -1 : byName.compare(a, b)))
    .map(([ward, patients]) => ({ ward, patients: sortByName(patients) }));
}
