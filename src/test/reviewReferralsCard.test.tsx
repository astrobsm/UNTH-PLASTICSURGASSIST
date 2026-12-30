/** The "Referrals and MDT" card on a condition review's care plan. Synthetic data only. */
import { describe, expect, it, vi } from 'vitest';
import { useState } from 'react';
import { render, screen, waitFor, fireEvent } from '@testing-library/react';

const forEncounter = vi.fn();
vi.mock('../services/reviewReferralsService', () => ({
  reviewReferralsService: { forEncounter: (...a: any[]) => forEncounter(...a), createNow: vi.fn(), unitReviews: vi.fn(), markWeek: vi.fn(), close: vi.fn() },
}));

import { ReviewReferralsCard } from '../components/clinical/conditions/ReviewReferralsCard';
import { CONDITION_BY_ID } from '../clinical/conditions';
import { careNutrition } from '../clinical/conditions/carePlan';
import { buildPlan, buildTemplate, emptyTemplateData } from '../clinical/templates/engine';
import type { TemplateData } from '../clinical/templates/types';

const def = CONDITION_BY_ID.tendon_ll;
const meta = { patientName: 'Test Patient Beta', hospitalNumber: 'UNTH/TEST/002', ageSex: '40 y / Male' };

function startData(): TemplateData {
  const t = buildTemplate('condition_review', def.id, { ageYears: 40 });
  const d = emptyTemplateData(t, 40);
  const answers = { nutrition: { sex: 'Male', weight: 72, height: 175, wh_measured: 'Measured / known' } };
  return { ...d, answers, plan: buildPlan(t, answers, []) };
}

function Harness({ encounter, initial, spy }: { encounter?: { id: number; status: string }; initial: TemplateData; spy?: (d: TemplateData) => void }) {
  const [data, setData] = useState(initial);
  const nut = careNutrition(def, data.answers, 40);
  return (
    <ReviewReferralsCard def={def} data={data} nut={nut} mealPlan={null} fluidMl={2100} patientMeta={meta} userName="Dr Test Writer"
      readOnly={encounter?.status === 'signed'} encounter={encounter ?? null}
      onChange={(p) => setData(d => { const n = { ...d, ...p }; spy?.(n); return n; })} />
  );
}

describe('ReviewReferralsCard', () => {
  it('drafts the dietitian letter (ticked by default) and keeps an untick', async () => {
    let last: TemplateData | null = null;
    render(<Harness initial={startData()} spy={(d) => { last = d; }} />);
    const box = await screen.findByLabelText('Send the letter to Dietetics and Nutrition');
    expect((box as HTMLInputElement).checked).toBe(true);
    expect(last!.referrals!.find(c => c.unit === 'Dietetics and Nutrition')!.letter).toMatch(/Energy: [\d,]+ kcal\/day/);
    fireEvent.click(box);
    await waitFor(() => expect(last!.referrals!.find(c => c.unit === 'Dietetics and Nutrition')!.include).toBe(false));
    expect((screen.getByLabelText('Send the letter to Dietetics and Nutrition') as HTMLInputElement).checked).toBe(false);
  });

  it('previews and edits a letter; an edited letter is kept', async () => {
    let last: TemplateData | null = null;
    render(<Harness initial={startData()} spy={(d) => { last = d; }} />);
    await screen.findByLabelText('Send the letter to Dietetics and Nutrition');
    fireEvent.click(screen.getAllByRole('button', { name: 'Preview letter' })[0]);
    const letter = screen.getByTestId('referral-letter') as HTMLTextAreaElement;
    expect(letter.value).toMatch(/^REFERRAL TO DIETETICS AND NUTRITION/);
    expect(letter.value).toContain('Test Patient Beta');
    fireEvent.change(letter, { target: { value: 'My own letter' } });
    await waitFor(() => expect(last!.referrals![0]).toMatchObject({ letter: 'My own letter', edited: true }));
    expect(screen.getByText('edited')).toBeTruthy();
  });

  it('after signing: shows each letter written, with Print and a WhatsApp link (nothing sent by the app)', async () => {
    forEncounter.mockResolvedValueOnce([{ id: 5, consult_ref: 'DC-2026-ABC', patient_name: 'Test Patient Beta', receiving_unit: 'Physiotherapy', receiver_name: 'To be confirmed', receiver_phone: 'To be confirmed', status: 'delivered', delivered_at: '2026-12-30T10:00:00Z', created_at: '2026-12-30T10:00:00Z', urgency: 'routine', source: 'condition_review', letter_text: 'REFERRAL TO PHYSIOTHERAPY\nSigned: Dr Test Signer, 2026-12-30' }]);
    render(<Harness initial={startData()} encounter={{ id: 77, status: 'signed' }} />);
    expect(await screen.findByText('Physiotherapy')).toBeTruthy();
    expect(forEncounter).toHaveBeenCalledWith(77);
    expect(screen.getByText('letter written')).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Print' })).toBeTruthy();
    const wa = screen.getByRole('link', { name: 'Send on WhatsApp' }) as HTMLAnchorElement;
    expect(wa.href).toMatch(/^https:\/\/wa\.me\/\?text=REFERRAL%20TO%20PHYSIOTHERAPY/);
    expect(screen.queryByLabelText(/Send the letter to/)).toBeNull();
  });
});
