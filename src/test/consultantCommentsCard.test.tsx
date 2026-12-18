/**
 * The dashboard card: shows comments for my action and replies to mine,
 * opens the submitted item with the thread, and the recipient can reply.
 */
import React from 'react';
import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';

const comment = {
  id: 'c1', entity_type: 'investigation', entity_id: '8', comment: 'Why no albumin?', author_name: 'Dr Test Consultant',
  author_role: 'consultant', created_at: '2026-12-18T09:00:00Z', patient_id: 'p1', patient_name: 'Test Patient',
  hospital_number: 'PT-100', item_label: 'Investigation result', recipients_source: 'submitter', submitter_name: 'Dr Test HO',
};
const reply = vi.fn(async (..._a: any[]) => ({}));
const seen = vi.fn(async (..._a: any[]) => ({}));
vi.mock('../services/commentInboxService', async (orig) => {
  const real: any = await orig();
  return {
    ...real,
    getCommentInbox: vi.fn(async () => ({ toAct: [comment], replies: [], awaiting: [] })),
    getComment: vi.fn(async () => ({
      comment: { ...comment, item_snapshot: { kind: 'Investigation result', text: 'Tests: LFT', fields: [['Albumin', '22 g/L']] } },
      thread: [comment], permissions: { canReply: true, canClose: false, isRecipient: true },
    })),
    markCommentSeen: (...a: any[]) => seen(...a),
    replyToComment: (...a: any[]) => reply(...a),
  };
});
vi.mock('../services/clinicalPhotoService', () => ({ photoUrl: vi.fn(async () => null) }));
vi.mock('react-hot-toast', () => ({ default: Object.assign(vi.fn(), { success: vi.fn(), error: vi.fn() }) }));

import ConsultantCommentsCard from '../components/ConsultantCommentsCard';

describe('ConsultantCommentsCard', () => {
  it('lists the comment for action, opens the item and sends a reply', async () => {
    render(<MemoryRouter><ConsultantCommentsCard /></MemoryRouter>);
    await waitFor(() => expect(screen.getByText(/For your action/)).toBeTruthy());
    expect(screen.getByText('1 need you')).toBeTruthy();
    fireEvent.click(screen.getByText(/Why no albumin\?/));
    await waitFor(() => expect(screen.getByText('22 g/L')).toBeTruthy());
    expect(screen.getByText('Tests: LFT')).toBeTruthy();
    expect(seen).toHaveBeenCalledWith('c1');
    fireEvent.change(screen.getByLabelText(/Your reply/), { target: { value: 'Albumin sent today' } });
    fireEvent.click(screen.getByText('Send reply'));
    await waitFor(() => expect(reply).toHaveBeenCalledWith('c1', 'Albumin sent today'));
  });

  it('opens straight from a push notification link', async () => {
    render(<MemoryRouter initialEntries={['/?comment=c1']}><ConsultantCommentsCard /></MemoryRouter>);
    await waitFor(() => expect(screen.getByText('22 g/L')).toBeTruthy());
  });
});
