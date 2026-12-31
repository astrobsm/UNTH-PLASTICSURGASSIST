/**
 * Loads the trackers and the outcome audit from GET /api/trackers (read-only)
 * and applies the pure rules in src/clinical/trackers.
 */
import { apiClient } from './apiClient';
import { sortRows, trackWound, type TrackerAssessment, type WoundTrackerRow } from '../clinical/trackers/healingTracker';
import {
  followUpItems, type AppointmentSource, type DischargeSource, type FollowUpItem, type ReviewSource, type VisitEvent,
} from '../clinical/trackers/followUpTracker';
import type { RecordedItem } from '../clinical/trackers/consumablesBill';
import { splitMedicineText } from '../clinical/trackers/consumablesBill';

export interface TrackedWound extends WoundTrackerRow {
  label: string;
  site: string;
  patientName: string;
  hospitalNumber: string;
}

const s = (v: unknown) => (v == null ? '' : String(v));

export async function loadWoundTracker(patientId?: string | number, now = new Date()): Promise<{ rows: TrackedWound[]; unavailable: string[] }> {
  const q = patientId != null ? `&patientId=${encodeURIComponent(String(patientId))}` : '';
  const r: any = await apiClient.get(`/trackers?view=wounds${q}`, { freshRead: true });
  const byWound = new Map<string, TrackerAssessment[]>();
  for (const a of r?.assessments || []) {
    const k = s(a.wound_id);
    if (!byWound.has(k)) byWound.set(k, []);
    byWound.get(k)!.push(a);
  }
  const rows = (r?.wounds || []).map((w: any) => ({
    ...trackWound(w, byWound.get(s(w.id)) || [], now),
    label: s(w.label) || s(w.wound_type) || 'Wound',
    site: [w.body_side, w.anatomical_location].filter(Boolean).join(' '),
    patientName: [w.first_name, w.last_name].filter(Boolean).join(' '),
    hospitalNumber: s(w.hospital_number),
  }));
  return { rows: sortRows(rows), unavailable: r?.unavailable || [] };
}

export interface FollowUpPatient { id: string; name: string; firstName: string; hospitalNumber: string; phone: string }

export async function loadFollowUps(now = new Date()): Promise<{ items: FollowUpItem[]; patients: Record<string, FollowUpPatient>; unavailable: string[] }> {
  const r: any = await apiClient.get('/trackers?view=followups', { freshRead: true });
  const patients: Record<string, FollowUpPatient> = {};
  for (const p of r?.patients || []) {
    patients[s(p.id)] = { id: s(p.id), name: [p.first_name, p.last_name].filter(Boolean).join(' '), firstName: s(p.first_name), hospitalNumber: s(p.hospital_number), phone: s(p.phone) };
  }
  const reviews: ReviewSource[] = (r?.reviews || []).map((e: any) => ({
    encounterId: s(e.id), patientId: s(e.patient_id), kind: s(e.kind), procedureId: e.procedure_id ?? null,
    label: s(e.label).replace(/_/g, ' '), at: s(e.at), status: s(e.status), fuWeeks: e.fu_weeks, nextWeeks: e.next_weeks, next: e.next ?? null,
  }));
  const discharges: DischargeSource[] = (r?.discharges || []).map((d: any) => ({
    id: s(d.id), patientId: s(d.patient_id), dischargeDate: d.discharge_date ?? null, followUpDate: d.follow_up_date ?? null, clinic: d.follow_up_clinic ?? null, status: d.status ?? null,
  }));
  const appointments: AppointmentSource[] = (r?.appointments || []).map((a: any) => {
    const pid = a.patient_id != null ? s(a.patient_id) : `hn:${s(a.patient_number)}`;
    if (!patients[pid]) {
      const name = s(a.patient_name);
      patients[pid] = { id: pid, name, firstName: name.split(/\s+/)[0] || '', hospitalNumber: s(a.patient_number), phone: s(a.phone_number) };
    } else if (!patients[pid].phone && a.phone_number) {
      patients[pid].phone = s(a.phone_number);
    }
    return {
      id: s(a.id), patientId: pid, date: s(a.appointment_date).slice(0, 10), status: a.status ?? null,
      checkedInAt: a.checked_in_at ?? null, completedAt: a.completed_at ?? null, category: a.category ?? null, doctor: a.doctor_assigned ?? null,
    };
  });
  const events: VisitEvent[] = (r?.visits || []).map((v: any) => ({ patientId: s(v.patient_id), at: s(v.at), ...(v.id != null ? { id: s(v.id) } : {}) }));
  const items = followUpItems({ reviews, discharges, appointments, events, inpatients: r?.inpatients || [], now });
  return { items, patients, unavailable: r?.unavailable || [] };
}

export async function loadOutcomeAudit(from: string, to: string): Promise<any> {
  return apiClient.get(`/trackers?view=audit&from=${encodeURIComponent(from)}&to=${encodeURIComponent(to)}`, { freshRead: true });
}

/** Donor sites per month, % healed by day 21, % with a breakdown, causes found (counts only). */
export async function loadDonorAudit(from: string, to: string): Promise<any> {
  return apiClient.get(`/trackers?view=donor_audit&from=${encodeURIComponent(from)}&to=${encodeURIComponent(to)}`, { freshRead: true });
}

export interface ConsumablesData {
  patient: { id: number; name: string; hospital_number: string } | null;
  items: RecordedItem[];
  operations: { kind: string; name: string; date: string; status?: string }[];
  prices: Record<string, { price: number; unit?: string | null }>;
  unavailable: string[];
}

export async function loadConsumablePatients(days = 60): Promise<any[]> {
  const r: any = await apiClient.get(`/trackers?view=consumables&days=${days}`, { freshRead: true });
  return r?.patients || [];
}

export async function loadConsumables(patientId: string | number, days = 60): Promise<ConsumablesData> {
  const r: any = await apiClient.get(`/trackers?view=consumables&patientId=${encodeURIComponent(String(patientId))}&days=${days}`, { freshRead: true });
  const items: RecordedItem[] = [...(r?.items || [])];
  // The post-op note's medicines line is free text: one bill line per written line, marked "check".
  for (const n of r?.postopMedicineText || []) {
    for (const line of splitMedicineText(n.text)) items.push({ name: line, quantity: 1, unit: null, kind: 'drug', source: 'Post-op note medicines', date: n.date, fromText: true });
  }
  return { patient: r?.patient ?? null, items, operations: r?.operations || [], prices: r?.prices || {}, unavailable: r?.unavailable || [] };
}
