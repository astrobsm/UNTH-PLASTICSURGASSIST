/** The dietitian's response on a signed condition review's care plan (31 Dec 2026). Synthetic data only. */
import { describe, expect, it, vi } from 'vitest';
import { render, screen, waitFor, renderHook } from '@testing-library/react';

const reviewPlan = vi.fn();
vi.mock('../services/nutritionService', async (orig) => ({
  ...(await orig<any>()),
  nutritionService: { reviewPlan: (...a: any[]) => reviewPlan(...a) },
}));

import { dietitianResponse, DietitianResponseNote, useDietitianResponse } from '../components/clinical/conditions/ReviewDietitianResponse';

const days = (kcal: number) => ({ days: [{ day: 1, totals: { energy_kcal: kcal }, items: [] }], weekly: { avgKcal: kcal } });
const base = { id: 9, patient_id: '1', version: 2, plan: days(1800), solver: { encounter_id: '77', source: 'condition_review' } };

describe('dietitianResponse', () => {
  it('nothing saved yet', () => {
    expect(dietitianResponse({ plan: null, replaced_by: null }).state).toBe('none');
  });
  it('waiting', () => {
    const r = dietitianResponse({ plan: { ...base, status: 'pending_review' } as any, replaced_by: null });
    expect(r.state).toBe('waiting');
    expect(r.plan).toBeNull();
  });
  it('approved: name, date and the approved plan', () => {
    const r = dietitianResponse({ plan: { ...base, status: 'approved', approved_by_name: 'Test Dietitian', approved_by_role: 'dietitian', approved_at: '2026-12-31T10:00:00Z' } as any, replaced_by: null });
    expect(r.state).toBe('approved');
    expect(r.label).toBe('Approved by Test Dietitian (dietitian) on 31 Dec 2026');
    expect(r.amended).toBe(false);
    expect((r.plan as any).weekly.avgKcal).toBe(1800);
  });
  it('approved after amendment: says so and shows the amended version', () => {
    const r = dietitianResponse({ plan: { ...base, plan: days(2100), solver: { ...base.solver, amended_by_name: 'Test Dietitian' }, status: 'approved', approved_by_name: 'Test Dietitian', approved_at: '2026-12-31T10:00:00Z' } as any, replaced_by: null });
    expect(r.amended).toBe(true);
    expect(r.label).toMatch(/amended by Test Dietitian/);
    expect((r.plan as any).weekly.avgKcal).toBe(2100);
  });
  it('replaced by a newer approved plan: shows that plan', () => {
    const r = dietitianResponse({
      plan: { ...base, status: 'superseded', superseded_by: 12 } as any,
      replaced_by: { ...base, id: 12, plan: days(2400), status: 'approved', approved_by_name: 'Other Dietitian', approved_at: '2027-01-02T10:00:00Z' } as any,
    });
    expect(r.state).toBe('approved');
    expect(r.amended).toBe(true);
    expect(r.label).toMatch(/^Approved by Other Dietitian on 2 Jan 2027 — a newer plan replaced/);
    expect((r.plan as any).weekly.avgKcal).toBe(2400);
  });
  it('changes requested, with the reason', () => {
    const r = dietitianResponse({ plan: { ...base, status: 'draft', solver: { ...base.solver, review_return: { reason: 'Too much salt', by_name: 'Test Dietitian', at: '2026-12-31T10:00:00Z' } } } as any, replaced_by: null });
    expect(r.state).toBe('changes_requested');
    expect(r.label).toBe('Changes requested by Test Dietitian on 31 Dec 2026');
    expect(r.reason).toBe('Too much salt');
    expect(r.plan).toBeNull();
  });
  it('draft without a note is being revised; entered in error is withdrawn', () => {
    expect(dietitianResponse({ plan: { ...base, status: 'draft' } as any, replaced_by: null }).state).toBe('revising');
    const w = dietitianResponse({ plan: { ...base, status: 'entered_in_error', error_reason: 'Wrong patient' } as any, replaced_by: null });
    expect(w.state).toBe('withdrawn');
    expect(w.reason).toBe('Wrong patient');
  });
});

describe('DietitianResponseNote + hook', () => {
  it('renders the reason', () => {
    render(<DietitianResponseNote response={{ state: 'changes_requested', label: 'Changes requested by Test Dietitian', reason: 'Too much salt', amended: false, plan: null }} />);
    expect(screen.getByTestId('dietitian-response').getAttribute('data-state')).toBe('changes_requested');
    expect(screen.getByTestId('dietitian-response-reason').textContent).toMatch(/Too much salt/);
  });
  it('loads only for a signed review', async () => {
    reviewPlan.mockResolvedValue({ plan: { ...base, status: 'pending_review' }, replaced_by: null });
    const { result, rerender } = renderHook(({ e }) => useDietitianResponse(e), { initialProps: { e: { id: 77, status: 'draft' } } });
    expect(result.current).toBeNull();
    expect(reviewPlan).not.toHaveBeenCalled();
    rerender({ e: { id: 77, status: 'signed' } });
    await waitFor(() => expect(result.current?.state).toBe('waiting'));
    expect(reviewPlan).toHaveBeenCalledWith(77);
  });
});
