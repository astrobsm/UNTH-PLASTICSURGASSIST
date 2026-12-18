/**
 * Ward Rounds page: choose a ward, a unit and/or a consultant, see the
 * admitted patients that match, and go straight to a patient's record,
 * today's ward round note, or discharge; move a patient to another ward, or
 * express-discharge one who has already left.
 */
import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRightLeft, BedDouble, ClipboardList, DoorOpen, LogOut, RefreshCw, Search, User } from 'lucide-react';
import { admissionDischargeService } from '../../services/admissionDischargeService';
import { PS_UNIT_MAP } from '../../config/psUnits';
import { canonicalWard } from '../../config/wards';
import { useAuthStore } from '../../store/authStore';
import { ChangeWardDialog, ExpressDischargeDialog } from './WardPatientDialogs';

const WARD_KEY = 'ward_panel_ward';
const UNIT_KEY = 'ward_panel_unit';
const CONSULTANT_KEY = 'ward_panel_consultant';
export const ALL_WARDS = '__all__';
const NONE = 'unassigned';

export interface WardAdmission {
  id?: number | string;
  patient_id?: number | string;
  patient_name?: string;
  hospital_number?: string;
  ward_location?: string;
  bed_number?: string;
  provisional_diagnosis?: string;
  final_diagnosis?: string;
  admission_date?: string | Date;
  status?: string;
  /** 'PS-UNIT-1' / 'PS-UNIT-2' */
  assigned_unit?: string | null;
  /** The consultant on the patient's team (server), else the admitting consultant typed at admission. */
  team_consultant_name?: string | null;
  admitting_consultant?: string | null;
}

export function unitKeyOf(a: WardAdmission): string {
  return (a.assigned_unit || '').trim().toUpperCase() || NONE;
}
export function unitName(key: string): string {
  if (key === NONE) return 'No unit recorded';
  return PS_UNIT_MAP[key]?.name || key;
}

export function consultantOf(a: WardAdmission): string {
  return (a.team_consultant_name || a.admitting_consultant || '').replace(/\s+/g, ' ').trim();
}
/** "Dr. Eze C. B" and "dr eze c b" are one consultant. */
export function consultantKey(name: string): string {
  return name.toLowerCase().replace(/^(dr|prof|mr|mrs|ms)(\.\s*|\s+)/, '').replace(/[.\s]+/g, ' ').trim() || NONE;
}

type Option = { key: string; name: string; count: number };
function countBy(admissions: WardAdmission[], keyOf: (a: WardAdmission) => string, nameOf: (a: WardAdmission, key: string) => string): Option[] {
  const m = new Map<string, Option>();
  for (const a of admissions) {
    const key = keyOf(a);
    const e = m.get(key);
    if (e) e.count++; else m.set(key, { key, name: nameOf(a, key), count: 1 });
  }
  // "Not recorded" last.
  return [...m.values()].sort((x, y) => Number(x.key === NONE) - Number(y.key === NONE) || x.name.localeCompare(y.name, undefined, { numeric: true }));
}
export const unitsOf = (list: WardAdmission[]) => countBy(list, unitKeyOf, (_a, k) => unitName(k));
export const consultantsOf = (list: WardAdmission[]) =>
  countBy(list, (a) => consultantKey(consultantOf(a)), (a, k) => (k === NONE ? 'No consultant recorded' : consultantOf(a)));

/** The ward as typed at admission, tidied so "ward 5 " and "Ward 5" are one ward. */
export function wardKey(w?: string | null): string {
  // The list's spelling when it is a known ward ('ward_2', 'ward 2 ' -> 'ward 2').
  return (canonicalWard(w) ?? (w || '')).replace(/\s+/g, ' ').trim().toLowerCase();
}

/** Wards with at least one patient, by name, with their counts. */
export function wardsOf(admissions: WardAdmission[]): { key: string; name: string; count: number }[] {
  const m = new Map<string, { key: string; name: string; count: number }>();
  for (const a of admissions) {
    const key = wardKey(a.ward_location) || 'unassigned';
    const name = canonicalWard(a.ward_location) || (a.ward_location || '').replace(/\s+/g, ' ').trim() || 'No ward recorded';
    const e = m.get(key);
    if (e) e.count++; else m.set(key, { key, name, count: 1 });
  }
  return [...m.values()].sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true }));
}

/** Day of admission, counted from 1 on the day admitted. */
export function dayOfStay(date?: string | Date, now = new Date()): number | null {
  if (!date) return null;
  const d = new Date(date);
  if (isNaN(d.getTime())) return null;
  const a = Date.UTC(d.getFullYear(), d.getMonth(), d.getDate());
  const b = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  return Math.max(1, Math.floor((b - a) / 86_400_000) + 1);
}

const byBed = (a: WardAdmission, b: WardAdmission) =>
  String(a.bed_number || '~').localeCompare(String(b.bed_number || '~'), undefined, { numeric: true }) ||
  String(a.patient_name || '').localeCompare(String(b.patient_name || ''));

export default function WardPatientsPanel() {
  const [admissions, setAdmissions] = useState<WardAdmission[]>([]);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);
  const saved = (k: string) => { try { return localStorage.getItem(k) || ''; } catch { return ''; } };
  const [ward, setWard] = useState<string>(() => saved(WARD_KEY));
  const [unit, setUnit] = useState<string>(() => saved(UNIT_KEY));
  const [consultant, setConsultant] = useState<string>(() => saved(CONSULTANT_KEY));
  const [q, setQ] = useState('');
  const user = useAuthStore((st: any) => st.user);
  const by = user?.full_name || user?.name || '';
  // Students see the list but do not move or discharge patients.
  const canAct = !!user && user.role !== 'student';
  const [dialog, setDialog] = useState<{ kind: 'ward' | 'express'; a: WardAdmission } | null>(null);

  const load = async (fresh = false) => {
    setLoading(true); setFailed(false);
    try {
      if (fresh) admissionDischargeService.clearCache();
      const list = await admissionDischargeService.getActiveAdmissions();
      setAdmissions((list as any[]).filter((a) => (a.status || 'active') === 'active'));
    } catch {
      setFailed(true);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => { void load(); }, []);

  const keep = (k: string, set: (v: string) => void) => (v: string) => {
    set(v);
    try { localStorage.setItem(k, v); } catch { /* private mode */ }
  };
  const choose = keep(WARD_KEY, setWard);
  const chooseUnit = keep(UNIT_KEY, setUnit);
  const chooseConsultant = keep(CONSULTANT_KEY, setConsultant);

  // Each list narrows the next: ward -> unit -> consultant. No choice = all.
  const inWard = useMemo(() => admissions.filter((a) => !ward || ward === ALL_WARDS || (wardKey(a.ward_location) || NONE) === ward), [admissions, ward]);
  const inUnit = useMemo(() => inWard.filter((a) => !unit || unitKeyOf(a) === unit), [inWard, unit]);
  const wards = useMemo(() => wardsOf(admissions), [admissions]);
  const units = useMemo(() => unitsOf(inWard), [inWard]);
  const consultants = useMemo(() => consultantsOf(inUnit), [inUnit]);

  const chosen = !!(ward || unit || consultant);
  const shown = useMemo(() => {
    if (!chosen) return [];
    const needle = q.trim().toLowerCase();
    return inUnit
      .filter((a) => !consultant || consultantKey(consultantOf(a)) === consultant)
      .filter((a) => !needle || `${a.patient_name} ${a.hospital_number} ${a.bed_number}`.toLowerCase().includes(needle))
      .sort(byBed);
  }, [inUnit, consultant, q, chosen]);

  const wardKnown = !ward || ward === ALL_WARDS || wards.some((w) => w.key === ward);
  const showWardColumn = !ward || ward === ALL_WARDS;

  return (
    <section className="bg-white rounded-xl border border-gray-200 shadow-sm" aria-labelledby="ward-patients-title" data-testid="ward-patients">
      <div className="px-4 py-3 border-b border-gray-100 flex flex-wrap items-center gap-3">
        <h2 id="ward-patients-title" className="text-base font-semibold text-gray-900 flex items-center gap-2 mr-auto">
          <BedDouble className="w-5 h-5 text-primary-600" /> Patients on the ward
        </h2>
        <select
          value={ward}
          onChange={(e) => choose(e.target.value)}
          className="px-3 py-2 border border-gray-300 rounded-lg text-sm min-w-[10rem]"
          aria-label="Choose a ward"
        >
          <option value="">{unit || consultant ? 'Any ward' : 'Choose a ward…'}</option>
          {wards.map((w) => <option key={w.key} value={w.key}>{w.name} ({w.count})</option>)}
          {admissions.length > 0 && <option value={ALL_WARDS}>All wards ({admissions.length})</option>}
        </select>
        <select
          value={unit}
          onChange={(e) => { chooseUnit(e.target.value); chooseConsultant(''); }}
          className="px-3 py-2 border border-gray-300 rounded-lg text-sm min-w-[9rem]"
          aria-label="Choose a unit"
        >
          <option value="">All units</option>
          {units.map((u) => <option key={u.key} value={u.key}>{u.name} ({u.count})</option>)}
        </select>
        <select
          value={consultant}
          onChange={(e) => chooseConsultant(e.target.value)}
          className="px-3 py-2 border border-gray-300 rounded-lg text-sm min-w-[11rem]"
          aria-label="Choose a consultant"
        >
          <option value="">All consultants</option>
          {consultants.map((c) => <option key={c.key} value={c.key}>{c.name} ({c.count})</option>)}
        </select>
        <button type="button" onClick={() => void load(true)} disabled={loading}
          className="p-2 rounded-lg text-gray-500 hover:bg-gray-100 disabled:opacity-50" title="Refresh the list" aria-label="Refresh the list">
          <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
        </button>
      </div>

      <div className="p-4">
        {failed && <p className="text-sm text-red-700">The admissions could not be loaded. Check the connection and refresh.</p>}
        {!failed && !loading && admissions.length === 0 && <p className="text-sm text-gray-500">No patient is admitted at the moment.</p>}
        {!failed && admissions.length > 0 && !chosen && <p className="text-sm text-gray-500">Choose a ward, a unit or a consultant to see the patients admitted.</p>}
        {!wardKnown && <p className="text-sm text-gray-500">No patient is on that ward now. Choose another ward.</p>}

        {chosen && wardKnown && (
          <>
            {shown.length > 6 || q ? (
              <label className="relative block mb-3">
                <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Find by name, hospital number or bed"
                  className="w-full pl-9 pr-3 py-2 border border-gray-300 rounded-lg text-sm" aria-label="Find a patient in this list" />
              </label>
            ) : null}
            {shown.length === 0 ? (
              <p className="text-sm text-gray-500">No patient matches.</p>
            ) : (
              <ul className="divide-y divide-gray-100" data-testid="ward-patient-list">
                {shown.map((a) => {
                  const day = dayOfStay(a.admission_date);
                  const pid = a.patient_id;
                  const name = a.patient_name?.trim() || 'Name not recorded';
                  return (
                    <li key={String(a.id)} className="py-3 flex flex-wrap items-center gap-x-4 gap-y-2" data-testid="ward-patient">
                      <div className="min-w-0 flex-1">
                        {pid != null ? (
                          <Link to={`/patients/${pid}`} className="font-semibold text-primary-700 hover:underline inline-flex items-center gap-1.5">
                            <User className="w-4 h-4" /> {name}
                          </Link>
                        ) : <span className="font-semibold text-gray-900">{name}</span>}
                        <div className="text-xs text-gray-600 mt-0.5 flex flex-wrap gap-x-3">
                          {a.hospital_number && <span>{a.hospital_number}</span>}
                          {a.bed_number && <span>Bed {a.bed_number}</span>}
                          {showWardColumn && a.ward_location && <span>{a.ward_location}</span>}
                          {!unit && unitKeyOf(a) !== NONE && <span>{unitName(unitKeyOf(a))}</span>}
                          {!consultant && consultantOf(a) && <span>{consultantOf(a)}</span>}
                          {day != null && <span>Day {day}</span>}
                        </div>
                        {(a.final_diagnosis || a.provisional_diagnosis) && (
                          <div className="text-xs text-gray-700 mt-0.5 truncate">{a.final_diagnosis || a.provisional_diagnosis}</div>
                        )}
                      </div>
                      <div className="flex gap-2">
                        {pid != null && (
                          <Link to={`/ward-rounds?patientId=${pid}`}
                            className="px-3 py-1.5 rounded-lg border border-gray-300 text-sm text-gray-700 hover:bg-gray-50 inline-flex items-center gap-1">
                            <ClipboardList className="w-4 h-4" /> Ward round note
                          </Link>
                        )}
                        {canAct && a.id != null && (
                          <Link to={`/admission-discharge?tab=discharge&admission=${a.id}`}
                            className="px-3 py-1.5 rounded-lg border border-amber-300 text-sm text-amber-800 bg-amber-50 hover:bg-amber-100 inline-flex items-center gap-1">
                            <LogOut className="w-4 h-4" /> Discharge
                          </Link>
                        )}
                        {canAct && a.id != null && (() => {
                          // An admission saved offline has no server record yet: nothing to move or close.
                          const local = (a as any).synced === false;
                          const why = local ? 'This admission has not reached the server yet; sync first' : undefined;
                          return (<>
                            <button type="button" disabled={local} title={why} onClick={() => setDialog({ kind: 'ward', a })}
                              className="px-3 py-1.5 rounded-lg border border-blue-300 text-sm text-blue-800 bg-blue-50 hover:bg-blue-100 inline-flex items-center gap-1 disabled:opacity-50">
                              <ArrowRightLeft className="w-4 h-4" /> Change ward
                            </button>
                            <button type="button" disabled={local} title={why ?? 'The patient has already left the ward'} onClick={() => setDialog({ kind: 'express', a })}
                              className="px-3 py-1.5 rounded-lg border border-gray-300 text-sm text-gray-700 hover:bg-gray-50 inline-flex items-center gap-1 disabled:opacity-50">
                              <DoorOpen className="w-4 h-4" /> Express discharge
                            </button>
                          </>);
                        })()}
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
          </>
        )}
      </div>
      {dialog?.kind === 'ward' && (
        <ChangeWardDialog admission={dialog.a} by={by} onClose={() => setDialog(null)}
          onDone={(ward, bed) => setAdmissions((list) => list.map((x) => (x.id === dialog.a.id ? { ...x, ward_location: ward, bed_number: bed ?? undefined } : x)))} />
      )}
      {dialog?.kind === 'express' && (
        <ExpressDischargeDialog admission={dialog.a} by={by} onClose={() => setDialog(null)}
          onDone={() => setAdmissions((list) => list.filter((x) => x.id !== dialog.a.id))} />
      )}
    </section>
  );
}
