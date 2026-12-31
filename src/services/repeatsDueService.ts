/**
 * Repeat tests due or overdue across the ward (for the ward round): the open
 * lab orders requested as repeats (repeatRequests.ts marker), less those
 * already answered by a newer result. Two reads for the whole list:
 * /lab-orders?open=1 and /lab-results?recent=1. Read-only; students get
 * nothing (the department lists are not theirs).
 */
import { useEffect, useState } from 'react';
import { apiClient } from './apiClient';
import { recordsFromApi, type ResultRecord } from '../clinical/labs/resultSeries';
import { pendingRepeats, repeatDueOf, type PendingRepeat } from '../clinical/labs/repeatRequests';

export async function loadRepeatsDue(now: Date = new Date()): Promise<Map<string, PendingRepeat[]>> {
  const orders: any[] = (await apiClient.get<any>('/lab-orders?open=1').catch(() => null))?.labOrders || [];
  const repeatOrders = orders.filter(o => repeatDueOf(o?.clinical_notes));
  const out = new Map<string, PendingRepeat[]>();
  if (!repeatOrders.length) return out;
  const flat: any[] = (await apiClient.get<any>('/lab-results?recent=1').catch(() => null))?.labResults || [];
  const byPatient = new Map<string, any[]>();
  for (const r of flat) {
    const pid = String(r?.patient_id ?? '');
    (byPatient.get(pid) ?? byPatient.set(pid, []).get(pid)!).push(r);
  }
  const records = new Map<string, ResultRecord[]>();
  for (const pid of new Set(repeatOrders.map(o => String(o.patient_id)))) records.set(pid, recordsFromApi(byPatient.get(pid) ?? []));
  for (const p of pendingRepeats(repeatOrders, records, now)) (out.get(p.patientId) ?? out.set(p.patientId, []).get(p.patientId)!).push(p);
  return out;
}

export function useRepeatsDue(): Map<string, PendingRepeat[]> {
  const [map, setMap] = useState<Map<string, PendingRepeat[]>>(new Map());
  useEffect(() => {
    let live = true;
    loadRepeatsDue().then(m => { if (live) setMap(m); }).catch(() => { /* none shown */ });
    return () => { live = false; };
  }, []);
  return map;
}
