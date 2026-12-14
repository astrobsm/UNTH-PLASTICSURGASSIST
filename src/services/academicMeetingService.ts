/**
 * The Plastic Surgery Academic Meeting — schedule, topics and settings, from
 * the server (api/academic-meetings.js), so every device sees the same rota.
 */
import { apiClient } from './apiClient';
import type { AcademicConfig, AcademicSession } from '../utils/academicMeeting';

export interface StaffMember { id: string; name: string; role: string; phone?: string | null }
export interface AcademicTopic {
  id: string; source: string; section: string; item: string;
  grade: 'senior_registrar' | 'registrar' | 'house_officer'; title: string; focus: string;
}

export const academicMeetingService = {
  week(date?: string): Promise<{ config: AcademicConfig; date: string; sessions: AcademicSession[] }> {
    return apiClient.get(`/academic-meetings?action=week${date ? `&date=${date}` : ''}`);
  },
  schedule(from: string, weeks = 12): Promise<{
    config: AcademicConfig; sessions: AcademicSession[]; canEdit: boolean;
    staff: Record<'senior_registrar' | 'registrar' | 'house_officer' | 'consultant', StaffMember[]> | null;
  }> {
    return apiClient.get(`/academic-meetings?action=schedule&from=${from}&weeks=${weeks}`, { freshRead: true });
  },
  /** Previous presentations, newest Thursday first; `before` = oldest date already shown. */
  past(before?: string, limit = 12): Promise<{ sessions: AcademicSession[]; more: boolean; canEdit: boolean }> {
    return apiClient.get(`/academic-meetings?action=past&limit=${limit}${before ? `&before=${before}` : ''}`, { freshRead: true });
  },
  topics(): Promise<{ topics: AcademicTopic[]; used: Array<{ topic_id: string; last: string }> }> {
    return apiClient.get('/academic-meetings?action=topics');
  },
  generate(weeks: number, from?: string): Promise<{ created: number; moderated?: number; message?: string }> {
    return apiClient.request('/academic-meetings?action=generate', { method: 'POST', body: JSON.stringify({ weeks, from }), timeout: 30000 } as any);
  },
  update(patch: Partial<AcademicSession> & { id: number }): Promise<{ session: AcademicSession }> {
    return apiClient.request('/academic-meetings?action=update', { method: 'POST', body: JSON.stringify(patch) } as any);
  },
  /** Exchange two sessions' topics — and their presenters unless `presenters` is false. */
  swap(a: number, b: number, presenters = true): Promise<{ sessions: AcademicSession[] }> {
    return apiClient.request('/academic-meetings?action=swap', { method: 'POST', body: JSON.stringify({ a, b, presenters }) } as any);
  },
  setModerator(date: string, moderatorId: string | null): Promise<{ sessions: AcademicSession[] }> {
    return apiClient.request('/academic-meetings?action=moderator', { method: 'POST', body: JSON.stringify({ date, moderator_id: moderatorId }) } as any);
  },
  saveConfig(patch: Partial<AcademicConfig>): Promise<{ config: AcademicConfig }> {
    return apiClient.request('/academic-meetings?action=config', { method: 'POST', body: JSON.stringify(patch) } as any);
  },
};
