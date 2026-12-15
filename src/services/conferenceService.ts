/** Meeting decks (conference, mortality review, VTE audit) — one section, written by Claude on the server. */
import { apiClient } from './apiClient';
import type { AiSection, DeckId } from '../utils/conferenceDeck';

export const conferenceService = {
  section(input: { deck?: DeckId; topic: string; section: string; patient_id?: string | null; case_text?: string }): Promise<AiSection & { model?: string }> {
    return apiClient.request('/clinical-conference?action=section', {
      method: 'POST', body: JSON.stringify(input), timeout: 65000,
    } as any);
  },
};
