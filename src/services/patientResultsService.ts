/**
 * A patient's results and the record details the results features read
 * (results-aware prescribing, trend charts, repeat tests): one loader so
 * every screen reads the same results.
 *
 * Results live in two places: lab orders' results (/lab-results) and scanned
 * result uploads (/investigation-uploads). Each fetch degrades on its own;
 * apiClient serves the cached copy when offline. Read-only: nothing is saved.
 */
import { useEffect, useState } from 'react';
import { apiClient } from './apiClient';
import { recordsFromApi, type ResultRecord, type ResultSex, type SurgeryForRisk } from '../clinical/labs/resultSeries';

export interface ResultsPatient {
  ageYears: number | null;
  sex: ResultSex | null;
  heightCm: number | null;
  surgeries: SurgeryForRisk[];
}

const q = (id: string | number) => encodeURIComponent(String(id));

function ageFrom(dob: unknown): number | null {
  if (!dob) return null;
  const d = new Date(String(dob));
  if (Number.isNaN(d.getTime())) return null;
  const now = new Date();
  let age = now.getFullYear() - d.getFullYear();
  const m = now.getMonth() - d.getMonth();
  if (m < 0 || (m === 0 && now.getDate() < d.getDate())) age--;
  return age >= 0 && age < 130 ? age : null;
}

export const sexFrom = (g: unknown): ResultSex | null => {
  const s = String(g ?? '').trim().toLowerCase();
  return s === 'male' || s === 'm' ? 'male' : s === 'female' || s === 'f' ? 'female' : null;
};

/** Every dated result for the patient, oldest first. */
export async function loadResultRecords(patientId: string | number): Promise<ResultRecord[]> {
  const [lab, uploads] = await Promise.all([
    apiClient.get<any>(`/lab-results?patientId=${q(patientId)}`).catch(() => null),
    apiClient.get<any>(`/investigation-uploads?patientId=${q(patientId)}`).catch(() => null),
  ]);
  return recordsFromApi(lab?.labResults || [], uploads?.uploads || (Array.isArray(uploads) ? uploads : []));
}

/** Age, sex, height and booked operations from the record (nothing assumed when missing). */
export async function loadResultsPatient(patientId: string | number): Promise<ResultsPatient> {
  const [row, surg] = await Promise.all([
    apiClient.get<any>(`/patients/${q(patientId)}`).catch(() => null),
    apiClient.get<any>(`/surgeries?patientId=${q(patientId)}`).catch(() => null),
  ]);
  const p: any = row?.patient || row || {};
  const height = Number(p.height ?? p.height_cm);
  return {
    ageYears: ageFrom(p.date_of_birth ?? p.dateOfBirth),
    sex: sexFrom(p.gender ?? p.sex),
    heightCm: Number.isFinite(height) && height > 0 ? height : null,
    surgeries: (surg?.surgeries || []).map((s: any) => ({ scheduledDate: s.scheduled_date ?? s.scheduledDate, status: s.status })),
  };
}

/** The patient's results and record details, loaded once per patient. */
export function usePatientResults(patientId: string | number | null | undefined) {
  const [state, setState] = useState<{ records: ResultRecord[]; patient: ResultsPatient | null; loading: boolean }>({ records: [], patient: null, loading: !!patientId });
  useEffect(() => {
    let live = true;
    if (patientId == null || patientId === '') { setState({ records: [], patient: null, loading: false }); return; }
    setState(s => ({ ...s, loading: true }));
    Promise.all([loadResultRecords(patientId), loadResultsPatient(patientId)])
      .then(([records, patient]) => { if (live) setState({ records, patient, loading: false }); })
      .catch(() => { if (live) setState({ records: [], patient: null, loading: false }); });
    return () => { live = false; };
  }, [patientId]);
  return state;
}
