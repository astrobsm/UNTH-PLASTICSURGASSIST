/**
 * Tests requested during a review → real lab orders + the printed request form.
 *
 * One lab order per test (the department chase list and result entry work per
 * order). Creation goes through saveOrQueue, so a server failure or no signal
 * queues the order for replay with an idempotency key instead of losing it.
 * Tests that already have an order are never sent again.
 */
import { apiClient } from './apiClient';
import { investigationPdfService } from './investigationPdfService';

export interface ReviewRequest {
  test: string;
  category: string;
  type: 'lab' | 'imaging';
  priority: 'routine' | 'urgent';
  /** The fields that asked for it (printed in the form's "For" column). */
  fields: string[];
  orderId?: string | number;
  /** Printed with the test (e.g. a biopsy's specimen checklist). */
  checklist?: string[];
}

export interface CreateResult {
  /** test name → order id ("queued" when waiting for the network). */
  orders: Record<string, string | number>;
  failed: { test: string; error: string }[];
}

/** `source` names the review, e.g. "Sickle cell ulcer review"; it starts each order's clinical note. */
export async function createReviewRequests(patientId: string, requests: ReviewRequest[], source: string, note?: string): Promise<CreateResult> {
  const orders: Record<string, string | number> = {};
  const failed: CreateResult['failed'] = [];
  for (const r of requests) {
    if (r.orderId) continue;
    try {
      const res: any = await apiClient.saveOrQueue('/lab-orders', {
        patient_id: patientId, test_type: r.category, test_name: r.test, priority: r.priority, status: 'pending',
        clinical_notes: [`${source}: ${r.fields.join(', ')}`, ...(r.checklist || []), note?.trim()].filter(Boolean).join(' — '),
      });
      orders[r.test] = res?._queued ? 'queued' : (res?.labOrder?.id ?? res?.id ?? 'created');
    } catch (e: any) {
      failed.push({ test: r.test, error: String(e?.message || 'Could not create').replace(/^\[HTTP \d+\]\s*/, '') });
    }
  }
  return { orders, failed };
}

export interface RequestFormPatient {
  patientName: string;
  hospitalNumber?: string;
  age?: string | number;
  gender?: string;
  diagnosis?: string;
}

export async function printReviewRequestForm(patient: RequestFormPatient, requests: ReviewRequest[], opts: { requestedBy: string; note?: string }): Promise<void> {
  const urgent = requests.some(r => r.priority === 'urgent');
  await investigationPdfService.generateInvestigationRequestPDF({
    patientName: patient.patientName,
    hospitalNumber: patient.hospitalNumber || '',
    patientAge: patient.age,
    patientGender: patient.gender,
    diagnosis: patient.diagnosis || '',
    investigations: [],
    requestRows: requests.map(r => ({ name: r.test, type: r.type === 'imaging' ? 'Imaging' : 'Lab', priority: r.priority, note: [r.fields.join(', '), ...(r.checklist?.length ? ['SPECIMEN CHECKLIST:', ...r.checklist] : [])].join(' ') })),
    requestedBy: opts.requestedBy,
    requestDate: new Date(),
    clinicalIndication: opts.note?.trim() || undefined,
    urgency: urgent ? 'urgent' : 'routine',
  });
}
