import { apiClient } from './apiClient';

export interface SickleCellUlcerAssessment {
  id?: number;
  patient_id: string;
  patient_name?: string;
  hospital_number?: string;
  scores: Record<string, number>;
  total_score: number;
  max_score: number;
  readiness: string;
  wound_bed?: string;
  wound_agents?: string[];
  recommendations?: string[];
  notes?: string;
  assessed_by_name?: string;
  created_at?: string;
  severity?: string;
  clinical?: Record<string, any>;
  nutrition_needs?: Record<string, any>;
  protocols?: Record<string, any>;
  meal_plan?: any[];
}

export type ScdDraftTask = 'NEW' | 'PLAN' | 'REVIEW' | 'MEALS' | 'FLUIDS' | 'PREVENT' | 'HANDOUT';
export interface ScdDraftRequest {
  patient_id: string; task: ScdDraftTask; language?: string; age_years?: number | null; sex?: string | null;
  answers?: Record<string, any>; app?: Record<string, any>; trend?: any[]; note?: string;
}
export interface ScdDraftResponse { draft: string; model: string; prompt_version: string; deidentified: boolean; task: ScdDraftTask }

class SickleCellUlcerService {
  async getAssessments(patientId: string | number): Promise<SickleCellUlcerAssessment[]> {
    try {
      const data = await apiClient.request(`/sickle-cell-ulcer?patientId=${patientId}`);
      return data.assessments || [];
    } catch (e) {
      console.error('getAssessments (sickle cell ulcer):', e);
      return [];
    }
  }

  async saveAssessment(payload: SickleCellUlcerAssessment): Promise<SickleCellUlcerAssessment | null> {
    const data = await apiClient.request('/sickle-cell-ulcer', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
    return data.assessment || null;
  }

  /**
   * "Draft with Claude": the unit protocol as the system prompt, this case as
   * the message. Online only (never queued); the server allows up to 120 s.
   */
  async draftWithClaude(body: ScdDraftRequest): Promise<ScdDraftResponse> {
    return apiClient.request('/sickle-cell-ulcer?action=draft', {
      method: 'POST', body: JSON.stringify(body), noQueue: true, timeout: 125000,
    } as any);
  }

  async deleteAssessment(id: number): Promise<void> {
    await apiClient.request(`/sickle-cell-ulcer?id=${id}`, { method: 'DELETE' });
  }
}

export const sickleCellUlcerService = new SickleCellUlcerService();
