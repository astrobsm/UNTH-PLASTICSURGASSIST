/**
 * Reads the patient's latest record from the server and builds the
 * discharge draft (clinical/discharge/dischargeDraft.ts). Every source is
 * read on its own: one that fails is named in `missing` and the draft is
 * built from the rest.
 */
import { apiClient } from './apiClient';
import { clinicalEncounterService } from './clinicalEncounterService';
import { scribePlanService } from './scribe/scribePlanService';
import { rowsOf, currentAdmission } from './briefing/load';
import { buildDischargeDraft, type DischargeDraft } from '../clinical/discharge/dischargeDraft';

export interface LoadedDischargeDraft { draft: DischargeDraft; missing: string[]; admission: any | null }

export async function loadDischargeDraft(patientId: string, patient: any, today = new Date()): Promise<LoadedDischargeDraft> {
  const missing: string[] = [];
  const safe = async <T>(label: string, f: () => Promise<T>, empty: T): Promise<T> => {
    try { return await f(); } catch { missing.push(label); return empty; }
  };
  const get = (url: string) => apiClient.get(url, { freshRead: true });
  const q = encodeURIComponent(patientId);

  const [admissions, clinical, prescriptions, surgeries, scribe, labOrders, vitals] = await Promise.all([
    safe('admissions', async () => rowsOf(await apiClient.getAdmissions(undefined, patientId)), [] as any[]),
    safe('reviews and problems', () => clinicalEncounterService.list(patientId), null as any),
    safe('prescriptions', async () => rowsOf(await apiClient.getPrescriptions(patientId)), [] as any[]),
    safe('operations', async () => rowsOf(await apiClient.getSurgeries(patientId)), [] as any[]),
    safe('ward-round plans', () => scribePlanService.forPatient(patientId), null as any),
    safe('lab requests', async () => rowsOf(await get(`/lab-orders?patientId=${q}`)), [] as any[]),
    safe('vital signs', async () => rowsOf(await get(`/vital-signs?patientId=${q}`)), [] as any[]),
  ]);

  // Only this patient's rows (some list endpoints ignore the filter when offline-cached).
  const mine = (rows: any[]) => rows.filter((r) => r?.patient_id == null || String(r.patient_id) === String(patientId));
  const admission = currentAdmission(mine(admissions) as any);

  const draft = buildDischargeDraft({
    patient,
    admission,
    encounters: clinical?.encounters ?? [],
    problems: clinical?.problems ?? [],
    planItems: clinical?.plan_items ?? [],
    prescriptions: mine(prescriptions),
    surgeries: mine(surgeries),
    scribePlans: scribe?.plans ?? [],
    labOrders: mine(labOrders),
    vitals: mine(vitals),
    today,
  });
  return { draft, missing, admission };
}
