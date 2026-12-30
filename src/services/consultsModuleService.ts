/**
 * Native Consults Module — frontend service.
 * Talks to /api/consults-module/* (path-dispatched serverless function).
 *
 * Two flows:
 *   - Received consults: other units -> our PSU (via shareable public link or staff entry)
 *   - Delivered consults: our PSU -> other units (OCR'd handwritten consult page)
 */

import { apiClient } from './apiClient';
import { SPECIALTY_NAMES } from '../config/specialties';

// ── Types ───────────────────────────────────────────────────────────────
export type ReceivedConsultStatus =
  | 'received' | 'acknowledged' | 'reviewed' | 'plan_approved' | 'plan_implemented' | 'closed' | 'cancelled';

export type DeliveredConsultStatus =
  | 'delivered' | 'acknowledged' | 'responded' | 'closed';

export type Urgency = 'emergency' | 'urgent' | 'routine';

export type AttachmentKind =
  | 'clinical_photo' | 'investigation_ocr' | 'chart_ocr' | 'digital_chart' | 'document';

export interface SubmissionLink {
  id: number;
  token: string;
  unit_label: string;
  description?: string | null;
  is_active: boolean;
  submission_count: number;
  created_at: string;
  last_used_at?: string | null;
}

export interface ReceivedConsult {
  id: number;
  consult_ref: string;
  submission_token?: string | null;
  source: 'public_form' | 'staff_entry' | 'phone_dictation';
  patient_name: string;
  hospital_number?: string | null;
  age?: number | null;
  sex?: string | null;
  ward?: string | null;
  bed_number?: string | null;
  referring_unit: string;
  referring_consultant?: string | null;
  referring_doctor_name: string;
  referring_doctor_role?: string | null;
  referring_phone: string;
  referring_alt_phone?: string | null;
  // Addendum v2.1 — full referring clinical team + referral metadata
  referring_hospital?: string | null;
  referring_department?: string | null;
  referring_consultant_id?: number | null;
  referring_consultant_phone?: string | null;
  referring_senior_registrar_name?: string | null;
  referring_senior_registrar_phone?: string | null;
  referring_registrar_name?: string | null;
  referring_registrar_phone?: string | null;
  referring_house_officer_name?: string | null;
  referring_house_officer_phone?: string | null;
  referring_medical_officer_name?: string | null;
  referring_medical_officer_phone?: string | null;
  referral_priority?: Urgency | string | null;
  reason_for_referral?: string | null;
  referral_datetime?: string | null;
  primary_diagnosis?: string | null;
  presenting_complaint?: string | null;
  history_summary?: string | null;
  examination_summary?: string | null;
  investigations_summary?: string | null;
  indication: string;
  urgency: Urgency;
  requested_input?: string | null;
  status: ReceivedConsultStatus;
  acknowledged_at?: string | null;
  reviewed_at?: string | null;
  plan_approved_at?: string | null;
  plan_implemented_at?: string | null;
  closed_at?: string | null;
  review_notes?: string | null;
  proposed_plan?: string | null;
  plan_approval_notes?: string | null;
  implementation_notes?: string | null;
  created_at: string;
  updated_at?: string | null;
  last_feedback_sent_at?: string | null;
  // On-call routing — the team on call when the consult arrived.
  oncall_consultant_id?: string | null;
  oncall_senior_registrar_id?: string | null;
  oncall_registrar_id?: string | null;
  oncall_house_officer_id?: string | null;
  oncall_ho_ward_id?: string | null;
  oncall_team?: OnCallTeam | null;
  oncall_assigned_at?: string | null;
  /** Returned on create only. */
  responsible?: ResponsibleConsultant | null;
  /** A reminder: the same patient sent again while the first consult was open. */
  first_consult_id?: number | null;
  reminder_number?: number | null;
  /** On a first consult: how many reminders followed it. */
  reminder_count?: number | null;
  last_reminder_at?: string | null;
  /** Returned on create only, when the consult was recorded as a reminder. */
  reminder?: ConsultReminder | null;
}

/** A consult recorded as a reminder to the unit that received the first one. */
export interface ConsultReminder { number: number; first_consult_ref: string; first_sent_at: string; message?: string }

/** "Reminder 2" on a reminder; "3 reminders" on a first consult that has them; else null. */
export function reminderBadge(c: Pick<ReceivedConsult, 'reminder_number' | 'reminder_count'>): string | null {
  if (c.reminder_number) return `Reminder ${c.reminder_number}`;
  const n = Number(c.reminder_count) || 0;
  return n > 0 ? `${n} reminder${n === 1 ? '' : 's'}` : null;
}

export interface OnCallMember { id: string | null; name: string | null; phone?: string }
export interface OnCallTeam {
  shift_id?: number;
  call_day?: string;
  shift_start?: string;
  shift_end?: string;
  unit_key?: string | null;
  unit_name?: string | null;
  call_block?: string | null;
  consultant: OnCallMember;
  senior_registrar: OnCallMember;
  registrar: OnCallMember;
  house_officer: OnCallMember;
  ho_ward?: OnCallMember;
}
/** What a submitter is told about who is responsible for their consult. */
export interface ResponsibleConsultant {
  consultant_name: string;
  unit_name?: string | null;
  call_day?: string | null;
}

/** "Dr X (PS Unit 1)" — or null when no on-call consultant was recorded. */
export function responsibleLabel(r?: ResponsibleConsultant | null): string | null {
  if (!r?.consultant_name) return null;
  return r.unit_name ? `${r.consultant_name} (${r.unit_name})` : r.consultant_name;
}
export function responsibleFromConsult(c: Pick<ReceivedConsult, 'oncall_team'>): ResponsibleConsultant | null {
  const t = c.oncall_team;
  if (!t?.consultant?.name) return null;
  return { consultant_name: t.consultant.name, unit_name: t.unit_name, call_day: t.call_day };
}

export interface DeliveredConsult {
  id: number;
  consult_ref: string;
  patient_name: string;
  hospital_number?: string | null;
  receiving_unit: string;
  receiving_consultant?: string | null;
  receiver_name: string;
  receiver_phone: string;
  receiver_role?: string | null;
  written_by_name?: string | null;
  handwritten_image_url?: string | null;
  ocr_raw_text?: string | null;
  ocr_structured?: Record<string, any> | null;
  consult_summary?: string | null;
  status: DeliveredConsultStatus;
  delivered_at: string;
  acknowledged_at?: string | null;
  response_received_at?: string | null;
  response_text?: string | null;
  created_at: string;
  updated_at?: string | null;
  /** Letters written from a signed condition review (source 'condition_review'). */
  patient_id?: string | null;
  encounter_id?: number | null;
  specialty?: string | null;
  urgency?: 'emergency' | 'urgent' | 'routine' | null;
  source?: string | null;
  letter_text?: string | null;
}

export interface ConsultAttachment {
  id: number;
  kind: AttachmentKind;
  file_name?: string | null;
  mime_type?: string | null;
  ocr_text?: string | null;
  ocr_structured?: Record<string, any> | null;
  metadata?: Record<string, any> | null;
  uploaded_by_name?: string | null;
  created_at: string;
  has_data_url: boolean;
  remote_url?: string | null;
  data_url?: string | null; // populated when uploading; not returned in lists
}

export interface ConsultStatusEvent {
  id: number;
  consult_kind: 'received' | 'delivered';
  consult_id: number;
  from_status?: string | null;
  to_status: string;
  notes?: string | null;
  actor_name?: string | null;
  created_at: string;
}

export interface DigitalChartSeries {
  label: string;
  color: string;
  unit?: string;
  points: { t: string | number; v: number | null }[];
}

export interface ConsultDigitalChart {
  id: number;
  chart_type: 'vital_signs' | 'fluid_balance' | 'glucose' | 'pain_score' | 'custom';
  title?: string | null;
  series: DigitalChartSeries[];
  source_attachment_id?: number | null;
  notes?: string | null;
  created_by_name?: string | null;
  created_at: string;
}

export interface ConsultFeedbackEvent {
  id: number;
  channel: 'sms' | 'whatsapp' | 'email' | 'chase';
  to_phone?: string | null;
  to_name?: string | null;
  message: string;
  status: 'queued' | 'sent' | 'failed';
  provider?: string | null;
  sent_by_name?: string | null;
  created_at: string;
  sent_at?: string | null;
  error_message?: string | null;
}

/** Another consult in the same patient's chain (the first, or a reminder). */
export interface RelatedConsult {
  id: number; consult_ref: string; status: ReceivedConsultStatus; urgency: Urgency;
  referring_unit: string; referring_doctor_name?: string | null; indication?: string | null; created_at: string;
  first_consult_id?: number | null; reminder_number?: number | null; reminder_count?: number | null;
}

export interface ReceivedConsultDetail {
  consult: ReceivedConsult;
  /** The patient's other consults in the same chain, oldest first. */
  related?: RelatedConsult[];
  attachments: ConsultAttachment[];
  history: ConsultStatusEvent[];
  charts: ConsultDigitalChart[];
  feedback: ConsultFeedbackEvent[];
  /** Chases sent to our own on-call team (not feedback to the referrer). */
  chases?: ConsultFeedbackEvent[];
}

export interface DeliveredConsultDetail {
  consult: DeliveredConsult;
  attachments: ConsultAttachment[];
  history: ConsultStatusEvent[];
  feedback: ConsultFeedbackEvent[];
}

interface ListResponse<T> { total: number; page: number; per_page: number; consults: T[] }

/** Snapshot of the referring clinical team copied onto an MDT enrolment. */
export interface Referral {
  referring_hospital?: string | null;
  referring_department?: string | null;
  referring_unit?: string | null;
  referring_consultant?: string | null;   // name
  referring_consultant_id?: number | null;
  referring_consultant_phone?: string | null;
  referring_senior_registrar_name?: string | null;
  referring_senior_registrar_phone?: string | null;
  referring_registrar_name?: string | null;
  referring_registrar_phone?: string | null;
  referring_house_officer_name?: string | null;
  referring_house_officer_phone?: string | null;
  referring_medical_officer_name?: string | null;
  referring_medical_officer_phone?: string | null;
  ward?: string | null;
  bed_number?: string | null;
  referral_priority?: string | null;
  reason_for_referral?: string | null;
  referral_datetime?: string | null;
  consult_ref?: string | null;
  consult_id?: number | null;
}

/** A staff member usable in the searchable referring-consultant dropdown. */
export interface StaffOption {
  id: number;
  full_name: string;
  role: string;
  phone?: string | null;
  email?: string | null;
}

export interface ReferralAnalytics {
  total: number;
  acknowledged: number;
  avg_response_hours: number | null;
  by_department: { label: string; count: number }[];
  by_unit: { label: string; count: number }[];
  by_consultant: { label: string; count: number }[];
  by_ward: { label: string; count: number }[];
  by_priority: { label: string; count: number }[];
  avg_response_by_unit: { label: string; avg_hours: number | null; count: number }[];
  trend: { day: string; count: number }[];
}

const BASE = '/consults-module';

// Suggested values for the referring-team datalists (Addendum v2.1 §1).
export const REFERRING_DEPARTMENTS = SPECIALTY_NAMES;
export const REFERRING_UNITS = [
  'Trauma Unit', 'Burns Unit', 'Spine Unit', 'ICU',
  'Accident & Emergency', 'Surgical Ward', 'Medical Ward',
];

// ── Staff directory (for searchable referring-consultant dropdown) ─────────
export async function listStaff(): Promise<StaffOption[]> {
  const r = await apiClient.get<{ staff: StaffOption[] }>('/medical-team');
  return r.staff || [];
}

// ── Referral analytics ─────────────────────────────────────────────────────
export function getReferralAnalytics(opts: { date_from?: string; date_to?: string } = {}) {
  const p = new URLSearchParams();
  if (opts.date_from) p.set('date_from', opts.date_from);
  if (opts.date_to) p.set('date_to', opts.date_to);
  const qs = p.toString();
  return apiClient.request<ReferralAnalytics>(`${BASE}/received/analytics${qs ? `?${qs}` : ''}`);
}

// ── Submission links ────────────────────────────────────────────────────
export async function listLinks(): Promise<SubmissionLink[]> {
  const r = await apiClient.request<{ links: SubmissionLink[] }>(`${BASE}/links`);
  return r.links || [];
}
export function createLink(unit_label: string, description?: string) {
  return apiClient.post<SubmissionLink>(`${BASE}/links`, { unit_label, description });
}
export function setLinkActive(id: number, is_active: boolean) {
  return apiClient.request<SubmissionLink>(`${BASE}/links/${id}`, {
    method: 'PATCH', body: JSON.stringify({ is_active }),
  });
}

// ── Received ────────────────────────────────────────────────────────────
export async function listReceived(opts: {
  status?: ReceivedConsultStatus | ''; urgency?: Urgency | ''; search?: string; page?: number; per_page?: number;
  referring_department?: string; referring_unit?: string; referring_consultant?: string;
  ward?: string; priority?: string; date_from?: string; date_to?: string;
  /** Only consults routed to the signed-in user as part of the on-call team. */
  mine?: boolean;
  /** Exclude closed and cancelled consults. */
  open?: boolean;
} = {}, init: { freshRead?: boolean } = {}) {
  const p = new URLSearchParams();
  if (opts.mine) p.set('mine', '1');
  if (opts.open) p.set('open', '1');
  if (opts.status) p.set('status', opts.status);
  if (opts.urgency) p.set('urgency', opts.urgency);
  if (opts.search) p.set('search', opts.search);
  if (opts.page) p.set('page', String(opts.page));
  if (opts.per_page) p.set('per_page', String(opts.per_page));
  if (opts.referring_department) p.set('referring_department', opts.referring_department);
  if (opts.referring_unit) p.set('referring_unit', opts.referring_unit);
  if (opts.referring_consultant) p.set('referring_consultant', opts.referring_consultant);
  if (opts.ward) p.set('ward', opts.ward);
  if (opts.priority) p.set('priority', opts.priority);
  if (opts.date_from) p.set('date_from', opts.date_from);
  if (opts.date_to) p.set('date_to', opts.date_to);
  return apiClient.request<ListResponse<ReceivedConsult>>(`${BASE}/received?${p.toString()}`, init);
}
export function getReceivedDetail(id: number) {
  return apiClient.request<ReceivedConsultDetail>(`${BASE}/received/${id}`);
}
export function createReceivedByStaff(payload: Partial<ReceivedConsult> & { notes?: string; source?: 'staff_entry' | 'handwritten_scan' }) {
  return apiClient.post<ReceivedConsult>(`${BASE}/received`, payload);
}

/** Fields Claude read off a handwritten consult; null where the page is silent. */
export interface ScannedConsultFields {
  patient_name: string | null; hospital_number: string | null; age: number | null; sex: string | null;
  ward: string | null; bed_number: string | null;
  referring_hospital: string | null; referring_department: string | null; referring_unit: string | null;
  referring_consultant: string | null; referring_doctor_name: string | null; referring_doctor_role: string | null; referring_phone: string | null;
  urgency: Urgency; indication: string | null;
  primary_diagnosis: string | null; presenting_complaint: string | null; history_summary: string | null;
  examination_summary: string | null; investigations_summary: string | null; requested_input: string | null;
  referral_datetime: string | null;
}
export interface ConsultScanResult { raw_text: string; confidence: number | null; fields: ScannedConsultFields; model: string; pages: number }

/** Claude reads 1-3 photos (data: URIs) of a handwritten consult. Nothing is saved. */
export function scanHandwrittenConsult(images: string[]) {
  return apiClient.request<ConsultScanResult>(`${BASE}/received/scan`, {
    method: 'POST', body: JSON.stringify({ images }), timeout: 40000,
  } as any);
}
export function updateReceivedStatus(id: number, payload: {
  to_status: ReceivedConsultStatus; notes?: string;
  review_notes?: string; proposed_plan?: string; plan_approval_notes?: string; implementation_notes?: string;
}) {
  return apiClient.request<ReceivedConsult>(`${BASE}/received/${id}/status`, {
    method: 'PATCH', body: JSON.stringify(payload),
  });
}

// ── Delivered ───────────────────────────────────────────────────────────
export async function listDelivered(opts: { status?: DeliveredConsultStatus | ''; search?: string; page?: number; per_page?: number; encounter_id?: number; patient_id?: string; source?: string } = {}) {
  const p = new URLSearchParams();
  if (opts.encounter_id) p.set('encounter_id', String(opts.encounter_id));
  if (opts.patient_id) p.set('patient_id', opts.patient_id);
  if (opts.source) p.set('source', opts.source);
  if (opts.status) p.set('status', opts.status);
  if (opts.search) p.set('search', opts.search);
  if (opts.page) p.set('page', String(opts.page));
  if (opts.per_page) p.set('per_page', String(opts.per_page));
  return apiClient.request<ListResponse<DeliveredConsult>>(`${BASE}/delivered?${p.toString()}`);
}
export function getDeliveredDetail(id: number) {
  return apiClient.request<DeliveredConsultDetail>(`${BASE}/delivered/${id}`);
}
export function createDelivered(payload: Partial<DeliveredConsult> & { notes?: string }) {
  return apiClient.post<DeliveredConsult>(`${BASE}/delivered`, payload);
}
export function updateDeliveredStatus(id: number, payload: { to_status: DeliveredConsultStatus; notes?: string; response_text?: string }) {
  return apiClient.request<DeliveredConsult>(`${BASE}/delivered/${id}/status`, {
    method: 'PATCH', body: JSON.stringify(payload),
  });
}

// ── Attachments / charts / feedback (generic) ───────────────────────────
export function addAttachment(kind: 'received' | 'delivered', consultId: number, payload: {
  kind: AttachmentKind; file_name?: string; mime_type?: string;
  data_url?: string; remote_url?: string;
  ocr_text?: string; ocr_structured?: Record<string, any>; metadata?: Record<string, any>;
}) {
  return apiClient.post<ConsultAttachment>(`${BASE}/${kind}/${consultId}/attachments`, payload);
}
export function deleteAttachment(kind: 'received' | 'delivered', consultId: number, attachmentId: number) {
  return apiClient.delete<void>(`${BASE}/${kind}/${consultId}/attachments/${attachmentId}`);
}
export function saveDigitalChart(consultId: number, payload: {
  chart_type: ConsultDigitalChart['chart_type']; title?: string; series: DigitalChartSeries[];
  source_attachment_id?: number; notes?: string;
}) {
  return apiClient.post<ConsultDigitalChart>(`${BASE}/received/${consultId}/charts`, payload);
}
export function sendConsultFeedback(kind: 'received' | 'delivered', consultId: number, payload: {
  message: string; channel?: 'sms' | 'whatsapp' | 'email'; to_phone?: string; to_name?: string;
}) {
  return apiClient.post<ConsultFeedbackEvent>(`${BASE}/${kind}/${consultId}/feedback`, payload);
}

// ── Chase the on-call team ──────────────────────────────────────────────
export type ChaseRole = 'senior_registrar' | 'registrar' | 'house_officer' | 'ho_ward';
export interface ConsultChaseRecipient {
  role: ChaseRole; label: string; id: string | null; name: string | null; phone: string | null;
  message: string; whatsappLink: string | null;
}
export interface ConsultChasePreview {
  open: boolean; status: ReceivedConsultStatus; consult_ref: string;
  recipients: ConsultChaseRecipient[];
  history: { id: number; to_name: string | null; to_phone: string | null; message: string; sent_by_name: string | null; sent_at: string | null; created_at: string }[];
}
/** Roles that may chase (mirrors CHASE_ROLES on the server). */
export const CONSULT_CHASE_ROLES = ['admin', 'super_admin', 'consultant', 'senior_registrar', 'registrar'];
export const CONSULT_OPEN_STATUSES: ReceivedConsultStatus[] = ['received', 'acknowledged', 'reviewed', 'plan_approved', 'plan_implemented'];
export function getConsultChase(consultId: number) {
  return apiClient.get<ConsultChasePreview>(`${BASE}/received/${consultId}/chase`, { freshRead: true } as any);
}
/** Record a chase (and push it in-app to that person). WhatsApp is opened by the caller. */
export function recordConsultChase(consultId: number, role: ChaseRole, message: string) {
  return apiClient.post<ConsultFeedbackEvent>(`${BASE}/received/${consultId}/chase`, { role, message });
}

/** One message per SR/registrar/HO listing every open consult they were on call for. */
export interface ChaseDigestPerson {
  id: string; name: string | null; phone: string | null; roles: string[];
  counts: { emergency: number; urgent: number; routine: number };
  consults: { id: number; consult_ref: string; urgency: Urgency; status: ReceivedConsultStatus; created_at: string }[];
  message: string; whatsappLink: string | null; last_chased_at: string | null;
}
export function getChaseDigest() {
  return apiClient.get<{ people: ChaseDigestPerson[] }>(`${BASE}/received/chase-digest`, { freshRead: true } as any);
}
export function recordChaseDigest(userId: string, message: string) {
  return apiClient.post<{ ok: boolean; consults: number }>(`${BASE}/received/chase-digest`, { user_id: userId, message });
}

// ── Public (no auth) ────────────────────────────────────────────────────
// These hit the API directly because apiClient injects Authorization headers
// the public endpoints intentionally don't require.
const apiBase = (import.meta.env.VITE_API_BASE_URL as string | undefined) || '/api';

export async function publicVerifyLink(token: string): Promise<{ token: string; unit_label: string; description?: string | null; is_active: boolean }> {
  const r = await fetch(`${apiBase}${BASE}/public/link/${encodeURIComponent(token)}`);
  if (!r.ok) throw new Error((await r.json().catch(() => ({}))).error || 'Link invalid');
  return r.json();
}
export async function publicSubmitConsult(token: string, payload: Record<string, any>): Promise<{ success: boolean; consult_ref: string; created_at: string; message: string; responsible?: ResponsibleConsultant | null; reminder?: ConsultReminder | null }> {
  const r = await fetch(`${apiBase}${BASE}/public/submit/${encodeURIComponent(token)}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const data = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(data.error || 'Submission failed');
  return data;
}

// ── Helpers ─────────────────────────────────────────────────────────────
export function buildShareableUrl(token: string, originOverride?: string): string {
  const origin = originOverride || (typeof window !== 'undefined' ? window.location.origin : '');
  return `${origin}/submit-consult/${token}`;
}

export const STATUS_FLOW: ReceivedConsultStatus[] = [
  'received', 'acknowledged', 'reviewed', 'plan_approved', 'plan_implemented', 'closed',
];

export function nextStatus(current: ReceivedConsultStatus): ReceivedConsultStatus | null {
  const i = STATUS_FLOW.indexOf(current);
  if (i < 0 || i === STATUS_FLOW.length - 1) return null;
  return STATUS_FLOW[i + 1];
}

export const STATUS_META: Record<ReceivedConsultStatus, { label: string; color: string; bg: string }> = {
  received:           { label: 'Received',           color: 'text-yellow-800', bg: 'bg-yellow-100' },
  acknowledged:       { label: 'Acknowledged',       color: 'text-blue-800',   bg: 'bg-blue-100' },
  reviewed:           { label: 'Reviewed',           color: 'text-purple-800', bg: 'bg-purple-100' },
  plan_approved:      { label: 'Plan Approved',      color: 'text-cyan-800',   bg: 'bg-cyan-100' },
  plan_implemented:   { label: 'Plan Implemented',   color: 'text-green-800',  bg: 'bg-green-100' },
  closed:             { label: 'Closed',             color: 'text-gray-700',   bg: 'bg-gray-200' },
  cancelled:          { label: 'Cancelled',          color: 'text-gray-600',   bg: 'bg-gray-100' },
};

export const URGENCY_META: Record<Urgency, { label: string; color: string }> = {
  emergency: { label: 'Emergency', color: 'bg-red-100 text-red-800 border-red-300' },
  urgent:    { label: 'Urgent',    color: 'bg-orange-100 text-orange-800 border-orange-300' },
  routine:   { label: 'Routine',   color: 'bg-blue-100 text-blue-800 border-blue-300' },
};
