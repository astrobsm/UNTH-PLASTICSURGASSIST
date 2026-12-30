/**
 * Consult letters, MDT units and weekly unit reviews created when a condition
 * review is signed (api/_lib/reviewReferrals.js). Online only: these are read
 * from the server and changed there.
 */
import { apiClient } from './apiClient';
import { listDelivered, type DeliveredConsult } from './consultsModuleService';

export interface UnitReviewSlot {
  week: number;
  due_date: string;
  status: 'done' | 'missed' | 'overdue' | 'due' | 'upcoming';
  note: string | null;
  by: string | null;
  at: string | null;
}

export interface UnitReview {
  id: number;
  patient_id: string;
  unit: string;
  delivered_consult_id: number | null;
  encounter_id: number | null;
  start_date: string;
  status: 'active' | 'closed';
  closed_at: string | null;
  closed_reason: string | null;
  discharged_on: string | null;
  slots: UnitReviewSlot[];
}

export const reviewReferralsService = {
  /** The delivered consults a signed review created. */
  async forEncounter(encounterId: number): Promise<DeliveredConsult[]> {
    const r = await listDelivered({ encounter_id: encounterId, per_page: 100 });
    return r.consults || [];
  },
  /** Run the sign step again for a signed review (idempotent) — when the first run failed. */
  async createNow(encounterId: number) {
    return apiClient.post<{ referrals: { consults: { unit: string; id: number; created: boolean }[]; errors: string[] } }>(
      `/clinical-encounters?action=referrals&id=${encounterId}`, {});
  },
  async unitReviews(patientId: string): Promise<UnitReview[]> {
    const r = await apiClient.get<{ reviews: UnitReview[] }>(`/mdt/unit-reviews/${encodeURIComponent(patientId)}`);
    return r?.reviews || [];
  },
  async markWeek(id: number, dueDate: string, status: 'done' | 'missed', note?: string) {
    return apiClient.post(`/mdt/unit-reviews/${id}/week`, { due_date: dueDate, status, note });
  },
  async close(id: number, reason: string) {
    return apiClient.post(`/mdt/unit-reviews/${id}/close`, { reason });
  },
};
