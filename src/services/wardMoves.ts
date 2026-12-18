/**
 * Two quick actions from the Ward Rounds list (no schema change):
 *
 * - Change ward: the admission and the patient record get the new ward/bed;
 *   the move is logged in patient_transfers (transfer_type 'ward_move').
 * - Express discharge: for a patient no longer on the ward whose discharge was
 *   never done in the app. The admission is closed (which also ends the team
 *   assignment on the server) and a discharge record is filed with status
 *   'express', the discharge type, the reason, and who recorded it, so it
 *   appears in Discharge History and the statistics. No summary is invented.
 *
 * Both go through saveOrQueue: with no network they are kept and sent later.
 */
import { apiClient } from './apiClient';
import { db } from '../db/database';
import { admissionDischargeService } from './admissionDischargeService';

export interface WardMoveAdmission {
  id?: number | string;
  patient_id?: number | string;
  patient_name?: string;
  hospital_number?: string;
  ward_location?: string;
  bed_number?: string;
  admission_date?: string | Date;
  provisional_diagnosis?: string;
  final_diagnosis?: string;
}

export interface ActionResult { queued: boolean }

const isQueued = (r: any) => !!(r && (r._queued || r._offline));

async function updateLocalAdmission(id: number | string | undefined, patch: Record<string, any>) {
  if (id == null) return;
  for (const key of [id, Number(id), String(id)]) {
    try { if (await db.admissions.update(key as any, { ...patch, updated_at: new Date() } as any)) break; } catch { /* next key form */ }
  }
  admissionDischargeService.clearCache();
}

export async function moveWard(
  a: WardMoveAdmission,
  to: { ward: string; bed?: string; reason?: string },
  by: string,
): Promise<ActionResult> {
  if (a.id == null) throw new Error('This admission has no record on the server yet.');
  const bed = to.bed?.trim() || null;
  const r = await apiClient.saveOrQueue(`/admissions/${a.id}`, { ward: to.ward, bed_number: bed }, 'PUT');
  // The patient record carries the ward too (lists and printouts read it).
  if (a.patient_id != null) {
    await apiClient.saveOrQueue(`/patients/${a.patient_id}`, { ward: to.ward, bed_number: bed }, 'PUT').catch(() => {});
  }
  await apiClient.saveOrQueue('/patient-transfers', {
    patient_id: a.patient_id != null ? String(a.patient_id) : null,
    from_ward: a.ward_location || null, to_ward: to.ward,
    from_bed: a.bed_number || null, to_bed: bed,
    transfer_type: 'ward_move', reason: to.reason?.trim() || null,
    authorized_by: by, status: 'completed',
  }).catch(() => { /* the move itself is saved; the log entry is extra */ });
  await updateLocalAdmission(a.id, { ward_location: to.ward, bed_number: bed ?? undefined });
  return { queued: isQueued(r) };
}

export const EXPRESS_REASONS = [
  { key: 'went_home', label: 'Went home; discharge summary not written', type: 'normal' },
  { key: 'on_request', label: 'Discharged on request', type: 'on_request' },
  { key: 'ama', label: 'Left against medical advice', type: 'against_medical_advice' },
  { key: 'absconded', label: 'Absconded', type: 'against_medical_advice' },
  { key: 'transfer', label: 'Transferred to another hospital or unit', type: 'transfer' },
  { key: 'died', label: 'Died', type: 'deceased' },
] as const;
export type ExpressReasonKey = typeof EXPRESS_REASONS[number]['key'];

const ymd = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

/** Why a date cannot be the discharge date; null when it can. */
export function dischargeDateProblem(date: string, admissionDate?: string | Date, today = new Date()): string | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return 'Choose the date the patient left.';
  if (date > ymd(today)) return 'The discharge date cannot be in the future.';
  if (admissionDate) {
    const ad = new Date(admissionDate);
    if (!isNaN(ad.getTime()) && date < ymd(ad)) return 'The discharge date is before the admission date.';
  }
  return null;
}

export function expressNote(reasonLabel: string, note: string, by: string, when = new Date()): string {
  return [
    `Express discharge: ${reasonLabel}.`,
    note.trim() ? `Note: ${note.trim()}` : '',
    `Recorded by ${by || 'unknown'} on ${when.toLocaleString()}. No discharge summary was written in the app.`,
  ].filter(Boolean).join('\n');
}

export async function expressDischarge(
  a: WardMoveAdmission,
  input: { date: string; reason: ExpressReasonKey; note: string },
  by: string,
): Promise<ActionResult> {
  if (a.id == null) throw new Error('This admission has no record on the server yet.');
  const problem = dischargeDateProblem(input.date, a.admission_date);
  if (problem) throw new Error(problem);
  const reason = EXPRESS_REASONS.find((r) => r.key === input.reason);
  if (!reason) throw new Error('Choose why the patient left.');

  // 1. Close the admission (the server also ends the team assignment).
  const r = await apiClient.saveOrQueue(`/admissions/${a.id}`, { status: 'discharged', discharge_date: input.date }, 'PUT');
  await updateLocalAdmission(a.id, { status: 'discharged', discharge_date: input.date });

  // 2. The discharge record, so it is counted and listed. A record that already
  //    exists for this admission (400) is left as it is.
  try {
    await apiClient.saveOrQueue('/discharge-summaries', {
      patient_id: a.patient_id != null ? String(a.patient_id) : null,
      admission_id: String(a.id),
      discharge_date: input.date,
      admission_date: a.admission_date ? ymd(new Date(a.admission_date)) : null,
      patient_name: a.patient_name || null,
      hospital_number: a.hospital_number || null,
      primary_diagnosis: a.final_diagnosis || a.provisional_diagnosis || 'Not recorded',
      discharge_type: reason.type,
      discharging_doctor: by || null,
      notes: expressNote(reason.label, input.note, by),
      status: 'express',
    });
  } catch (e: any) {
    if (Number(e?.status) !== 400) throw new Error(`The admission is closed, but the discharge record could not be saved (${e?.message || 'server error'}). It will not appear in Discharge History.`);
  }
  return { queued: isQueued(r) };
}
