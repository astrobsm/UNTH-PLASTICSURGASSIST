/** Research & Analytics — the de-identified consult dataset, PubMed references and the paper writer. */
import { apiClient } from './apiClient';
import type { Row, Variable } from '../research/analysis';
import type { Reference } from '../research/paper';

export interface Dataset {
  variables: Variable[];
  rows: Row[];
  meta: { n: number; from: string | null; to: string | null; ethics_reference: string; generated_at: string; deidentified: boolean };
}

export const researchService = {
  dataset(): Promise<Dataset> {
    return apiClient.get('/research?action=dataset', { freshRead: true });
  },
  references(q: string, max = 15): Promise<{ references: Reference[] }> {
    return apiClient.request(`/research?action=references&q=${encodeURIComponent(q)}&max=${max}`, { freshRead: true, timeout: 30000 } as any);
  },
  write(section: string, context: any): Promise<{ text?: string; title?: string; running_title?: string; keywords?: string[]; unsupported?: string[] }> {
    return apiClient.request('/research?action=write', { method: 'POST', body: JSON.stringify({ section, context }), timeout: 62000 } as any);
  },
  topics(profile: any): Promise<{ topics: any[] }> {
    return apiClient.request('/research?action=topics', { method: 'POST', body: JSON.stringify({ profile }), timeout: 62000 } as any);
  },
};
