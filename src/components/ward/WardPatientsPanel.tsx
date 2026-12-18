/**
 * Ward Rounds page: choose a ward, see everyone admitted there, and go
 * straight to a patient's record, today's ward round note, or discharge.
 */
import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { BedDouble, ClipboardList, LogOut, RefreshCw, Search, User } from 'lucide-react';
import { admissionDischargeService } from '../../services/admissionDischargeService';

const WARD_KEY = 'ward_panel_ward';
export const ALL_WARDS = '__all__';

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
}

/** The ward as typed at admission, tidied so "ward 5 " and "Ward 5" are one ward. */
export function wardKey(w?: string | null): string {
  return (w || '').replace(/\s+/g, ' ').trim().toLowerCase();
}

/** Wards with at least one patient, by name, with their counts. */
export function wardsOf(admissions: WardAdmission[]): { key: string; name: string; count: number }[] {
  const m = new Map<string, { key: string; name: string; count: number }>();
  for (const a of admissions) {
    const key = wardKey(a.ward_location) || 'unassigned';
    const name = (a.ward_location || '').replace(/\s+/g, ' ').trim() || 'No ward recorded';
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
  const [ward, setWard] = useState<string>(() => {
    try { return localStorage.getItem(WARD_KEY) || ''; } catch { return ''; }
  });
  const [q, setQ] = useState('');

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

  const wards = useMemo(() => wardsOf(admissions), [admissions]);
  const choose = (w: string) => {
    setWard(w);
    try { localStorage.setItem(WARD_KEY, w); } catch { /* private mode */ }
  };

  const shown = useMemo(() => {
    if (!ward) return [];
    const needle = q.trim().toLowerCase();
    return admissions
      .filter((a) => ward === ALL_WARDS || (wardKey(a.ward_location) || 'unassigned') === ward)
      .filter((a) => !needle || `${a.patient_name} ${a.hospital_number} ${a.bed_number}`.toLowerCase().includes(needle))
      .sort(byBed);
  }, [admissions, ward, q]);

  const wardKnown = !ward || ward === ALL_WARDS || wards.some((w) => w.key === ward);

  return (
    <section className="bg-white rounded-xl border border-gray-200 shadow-sm" aria-labelledby="ward-patients-title" data-testid="ward-patients">
      <div className="px-4 py-3 border-b border-gray-100 flex flex-wrap items-center gap-3">
        <h2 id="ward-patients-title" className="text-base font-semibold text-gray-900 flex items-center gap-2 mr-auto">
          <BedDouble className="w-5 h-5 text-primary-600" /> Patients on the ward
        </h2>
        <select
          value={ward}
          onChange={(e) => choose(e.target.value)}
          className="px-3 py-2 border border-gray-300 rounded-lg text-sm min-w-[12rem]"
          aria-label="Choose a ward"
        >
          <option value="">Choose a ward…</option>
          {wards.map((w) => <option key={w.key} value={w.key}>{w.name} ({w.count})</option>)}
          {admissions.length > 0 && <option value={ALL_WARDS}>All wards ({admissions.length})</option>}
        </select>
        <button type="button" onClick={() => void load(true)} disabled={loading}
          className="p-2 rounded-lg text-gray-500 hover:bg-gray-100 disabled:opacity-50" title="Refresh the list" aria-label="Refresh the list">
          <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
        </button>
      </div>

      <div className="p-4">
        {failed && <p className="text-sm text-red-700">The admissions could not be loaded. Check the connection and refresh.</p>}
        {!failed && !loading && admissions.length === 0 && <p className="text-sm text-gray-500">No patient is admitted at the moment.</p>}
        {!failed && admissions.length > 0 && !ward && <p className="text-sm text-gray-500">Choose a ward to see the patients admitted there.</p>}
        {!wardKnown && <p className="text-sm text-gray-500">No patient is on that ward now. Choose another ward.</p>}

        {ward && wardKnown && (
          <>
            {shown.length > 6 || q ? (
              <label className="relative block mb-3">
                <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Find by name, hospital number or bed"
                  className="w-full pl-9 pr-3 py-2 border border-gray-300 rounded-lg text-sm" aria-label="Find a patient on this ward" />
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
                          {ward === ALL_WARDS && a.ward_location && <span>{a.ward_location}</span>}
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
                        {a.id != null && (
                          <Link to={`/admission-discharge?tab=discharge&admission=${a.id}`}
                            className="px-3 py-1.5 rounded-lg border border-amber-300 text-sm text-amber-800 bg-amber-50 hover:bg-amber-100 inline-flex items-center gap-1">
                            <LogOut className="w-4 h-4" /> Discharge
                          </Link>
                        )}
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
          </>
        )}
      </div>
    </section>
  );
}
