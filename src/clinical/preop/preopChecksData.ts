/**
 * The pre-op readiness card's records, read from the server (preopChecks.ts
 * is pure). One set of reads per patient, shared by every card of that
 * patient for a minute, so a theatre list of many cases does not ask twice.
 *
 *   - /pre-surgical-conference/<id>: the patient, lab requests and results
 *     (lab_orders), active prescriptions — the bundle the pre-operative
 *     workup and the conference already read;
 *   - /investigation-uploads?patientId=: scanned results;
 *   - /preoperative-assessments?patientId=: ASA, fitness, fasting;
 *   - /surgery-planning?patientId=: the booking checklist.
 * A read that fails leaves its part empty: the card then says "not done",
 * never "fine".
 */
import { useEffect, useState } from 'react';
import { apiClient } from '../../services/apiClient';
import type { LabRecord } from './labPoints';
import { recordsFromApi } from '../labs/resultSeries';
import { pendingRepeats } from '../labs/repeatRequests';
import { preopChecks, type PreopAssessment, type PreopBooking, type PreopChecks, type PreopChecksInput, type PreopMedication, type PreopPatient, type PreopPlanning } from './preopChecks';

export type PreopRecords = Omit<PreopChecksInput, 'booking' | 'now' | 'activeBleeding'>;

const TTL = 60_000;
const cache = new Map<string, { at: number; p: Promise<PreopRecords> }>();
const BLEEDING_RE = /active(ly)? bleed|ongoing (bleed|haemorrhage|hemorrhage)|bleeding now|currently bleeding/i;

const list = <T,>(v: unknown, ...keys: string[]): T[] => {
  if (Array.isArray(v)) return v as T[];
  for (const k of keys) { const x = (v as Record<string, unknown> | null)?.[k]; if (Array.isArray(x)) return x as T[]; }
  return [];
};

async function fetchRecords(patientId: string): Promise<PreopRecords> {
  const pid = encodeURIComponent(patientId);
  const [conf, orders, uploads, assessments, planning] = await Promise.all([
    apiClient.get<any>(`/pre-surgical-conference/${pid}`).catch(() => null),
    apiClient.get<any>(`/lab-orders?patientId=${pid}`).catch(() => null),
    apiClient.get<any>(`/investigation-uploads?patientId=${pid}`).catch(() => null),
    apiClient.get<any>(`/preoperative-assessments?patientId=${pid}`).catch(() => null),
    apiClient.getSurgeryPlanning(patientId).catch(() => null),
  ]);
  // The full lab orders (with the repeat-request marker) when they come; else the conference's copy.
  const orderRows = list<LabRecord & { clinical_notes?: string }>(orders, 'labOrders');
  const uploadRows = list<LabRecord>(uploads, 'uploads').filter((u: any) => u && (u.results || u.ocr_text));
  const labRecords: LabRecord[] = [...(orderRows.length ? orderRows : list<LabRecord>(conf?.labResults)), ...uploadRows];
  let repeats: PreopRecords['pendingRepeats'] = [];
  try {
    repeats = pendingRepeats(orderRows.map(o => ({ ...o, patient_id: (o as any).patient_id ?? patientId })),
      { [patientId]: recordsFromApi(orderRows as any[], uploadRows as any[]) });
  } catch { repeats = []; }
  return {
    pendingRepeats: repeats,
    patient: (conf?.patient ?? null) as PreopPatient | null,
    labRecords,
    medications: list<PreopMedication>(conf?.medications),
    assessments: list<PreopAssessment>(assessments, 'assessments'),
    planning: (planning ?? null) as PreopPlanning | null,
    heightCm: null,
  };
}

/** The records for one patient (cached for a minute). */
export function loadPreopRecords(patientId: string, fresh = false): Promise<PreopRecords> {
  const hit = cache.get(patientId);
  if (!fresh && hit && Date.now() - hit.at < TTL) return hit.p;
  const p = fetchRecords(patientId);
  cache.set(patientId, { at: Date.now(), p });
  p.catch(() => cache.delete(patientId));
  return p;
}

/** The card for one booked operation. */
export function checksFor(booking: PreopBooking, records: PreopRecords, now: Date = new Date()): PreopChecks {
  const notes = [booking.pre_op_notes, records.planning?.notes].filter(Boolean).join(' ');
  return preopChecks({ ...records, booking, activeBleeding: BLEEDING_RE.test(notes) ? true : null, now });
}

/** Live card for a booking: undefined while loading. */
export function usePreopChecks(booking: PreopBooking | null | undefined, enabled = true): { checks?: PreopChecks; reload: () => void } {
  const [state, setState] = useState<{ key: string; checks: PreopChecks } | undefined>();
  const [tick, setTick] = useState(0);
  const pid = booking?.patient_id != null ? String(booking.patient_id) : '';
  const key = `${pid}:${booking?.id ?? ''}:${tick}`;
  useEffect(() => {
    if (!enabled || !booking || !pid) return;
    let live = true;
    loadPreopRecords(pid, tick > 0).then(r => { if (live) setState({ key, checks: checksFor(booking, r) }); }).catch(() => { /* the card stays in its loading state */ });
    return () => { live = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, enabled]);
  return { checks: state?.key === key ? state.checks : undefined, reload: () => setTick(t => t + 1) };
}
