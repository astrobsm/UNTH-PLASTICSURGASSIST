/**
 * Completing a discharge from the patient's Discharge section: record the
 * discharge and close the admission — on the server, so every device sees
 * the patient as discharged.
 *
 * This used to do nothing at all: "Complete Discharge" showed "Discharge plan
 * completed successfully!" and threw the plan away (saveDischargeDetails was an
 * empty stub), and the patient stayed on admission everywhere.
 *
 *   1. the discharge summary is recorded (discharge-summaries), status
 *      'pending_approval', so it reaches the consultant's approval queue;
 *   2. the active admission is closed (status 'discharged', date, diagnosis) —
 *      the admissions API also ends the patient's team assignment.
 * Both go through saveOrQueue: offline or during a server failure they are
 * queued and replayed, never left on this device alone.
 */
import { apiClient } from './apiClient';
import type { DischargeDetails } from './unthPatientService';

export interface DischargeOutcome {
  admissionId: number | null;
  summaryRecorded: boolean;
  admissionClosed: boolean;
  /** Saved on this device and queued: it reaches the server when it can. */
  queued: boolean;
}

const TYPE_FOR_SUMMARY: Record<string, string> = {
  home: 'normal', transfer: 'transfer', absconded: 'absconded', against_medical_advice: 'against_medical_advice', death: 'deceased',
};

const lines = (xs: unknown[] | undefined, f: (x: any) => string) => (xs || []).map(f).filter(Boolean).join('\n');

export function summaryBody(plan: Partial<DischargeDetails>, ctx: { patientId: string; admission: any | null; patient: any; preparedBy: string; today: string }) {
  const a = ctx.admission || {};
  const p = ctx.patient || {};
  return {
    patient_id: ctx.patientId,
    admission_id: a.id ?? null,
    discharge_date: ctx.today,
    admission_date: a.admission_date || null,
    patient_name: p.full_name || [p.first_name, p.last_name].filter(Boolean).join(' ') || a.patient_name || '',
    hospital_number: p.hospital_number || a.hospital_number || '',
    gender: p.gender || p.sex || null,
    primary_diagnosis: (plan.final_diagnosis || []).filter(Boolean).join('; ') || a.admitting_diagnosis || a.provisional_diagnosis || '',
    hospital_course: plan.hospital_course || plan.discharge_summary || '',
    procedures_performed: plan.procedures_performed || [],
    discharge_medications: plan.medications_on_discharge || [],
    follow_up_instructions: lines(plan.follow_up_instructions, (f) => [f.clinic, f.date, f.doctor, f.instructions].filter(Boolean).join(' · ')),
    activity_restrictions: (plan.activity_restrictions || []).join('; '),
    warning_symptoms: plan.warning_signs || [],
    condition_at_discharge: plan.condition_on_discharge || '',
    discharge_type: TYPE_FOR_SUMMARY[plan.discharge_type || 'home'] || 'normal',
    discharging_doctor: ctx.preparedBy,
    notes: [
      plan.discharge_destination ? `Destination: ${plan.discharge_destination}` : '',
      plan.patient_counseled ? 'Patient counselled' : '',
      plan.relative_counseled ? 'Relative counselled' : '',
      plan.certificates_issued?.length ? `Certificates: ${plan.certificates_issued.join(', ')}` : '',
    ].filter(Boolean).join('. '),
    status: 'pending_approval',
  };
}

export async function completeDischarge(params: {
  patientId: string;
  patient: any;
  plan: Partial<DischargeDetails>;
  preparedBy: string;
}): Promise<DischargeOutcome> {
  const today = new Date().toISOString().slice(0, 10);
  let admission: any = null;
  try {
    const r = await apiClient.get<any>(`/admissions?patientId=${encodeURIComponent(params.patientId)}&status=active`, { freshRead: true });
    admission = (r?.admissions || [])[0] || null;
  } catch { /* offline: record the discharge; the admission is closed below only if known */ }

  let queued = false;
  let summaryRecorded = false;
  try {
    const res: any = await apiClient.saveOrQueue('/discharge-summaries', summaryBody(params.plan, { ...params, admission, today }));
    summaryRecorded = true;
    queued = queued || !!res?._queued;
  } catch (e: any) {
    // One summary per admission: if it already exists the discharge is recorded.
    if (e?.data?.existingSummaryId) summaryRecorded = true;
    else throw e;
  }

  let admissionClosed = false;
  if (admission?.id != null) {
    const res: any = await apiClient.saveOrQueue(`/admissions/${admission.id}`, {
      status: 'discharged',
      discharge_date: today,
      dischargeDiagnosis: (params.plan.final_diagnosis || []).filter(Boolean).join('; ') || undefined,
    }, 'PUT');
    admissionClosed = true;
    queued = queued || !!res?._queued;
  }

  return { admissionId: admission?.id ?? null, summaryRecorded, admissionClosed, queued };
}
