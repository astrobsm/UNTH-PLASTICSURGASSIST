/** "Reviews awaiting approval" dashboard card: titles, links, and who sees it. Synthetic data. */
import 'fake-indexeddb/auto';
import { describe, expect, it, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';

const pending = vi.fn();
vi.mock('../services/clinicalEncounterService', async (orig) => ({ ...(await orig<any>()), clinicalEncounterService: { pending: () => pending() } }));

import PendingReviewsCard, { reviewLink, reviewTitle } from '../components/PendingReviewsCard';

const row = (x: any) => ({ id: 7, patient_id: 'p-1', encounter_type: 'condition_review', procedure_id: 'leg_ulcer', created_by_name: 'Dr Test House', created_by_role: 'house_officer', submitted_at: new Date().toISOString(), first_name: 'Ada', last_name: 'Testpatient', hospital_number: 'TST-001', ...x });

describe('reviews awaiting approval', () => {
  beforeEach(() => pending.mockReset());

  it('names the review and links straight to it', () => {
    expect(reviewTitle(row({}))).toBe('Chronic leg ulcer review');
    expect(reviewLink(row({}))).toBe('/patients/p-1?section=condition%3Aleg_ulcer&review=7');
    expect(reviewLink(row({ encounter_type: 'wound_review', procedure_id: null }))).toBe('/patients/p-1?review=7');
    expect(reviewTitle(row({ encounter_type: 'initial', procedure_id: null }))).toBe('Initial clerking');
  });

  it('lists pending reviews for a signer, flagging ones over a day old', async () => {
    pending.mockResolvedValue({ can_sign: true, reviews: [row({}), row({ id: 8, encounter_type: 'follow_up', procedure_id: null, submitted_at: new Date(Date.now() - 30 * 3600000).toISOString() })] });
    render(<MemoryRouter><PendingReviewsCard /></MemoryRouter>);
    await waitFor(() => expect(screen.getByTestId('pending-reviews-card')).toBeTruthy());
    expect(screen.getByText('Reviews awaiting approval')).toBeTruthy();
    expect(screen.getByText('Chronic leg ulcer review')).toBeTruthy();
    expect(screen.getByText('Over a day')).toBeTruthy();
    expect(screen.getByTestId('pending-review-7').getAttribute('href')).toBe('/patients/p-1?section=condition%3Aleg_ulcer&review=7');
  });

  it('shows nothing to staff who cannot approve', async () => {
    pending.mockResolvedValue({ can_sign: false, reviews: [] });
    const { container } = render(<MemoryRouter><PendingReviewsCard /></MemoryRouter>);
    await waitFor(() => expect(pending).toHaveBeenCalled());
    expect(container.innerHTML).toBe('');
  });
});
