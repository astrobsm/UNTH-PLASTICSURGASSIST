/** The condition review's 7-day meal plan: built without a click, kept in the review, and the same plan the summary prints. */
import { describe, expect, it, vi } from 'vitest';
import { renderHook, waitFor } from '@testing-library/react';
import { seedCatalog } from './nutritionCatalog';

vi.mock('../components/nutrition/QuickMealPlan', () => ({ loadCatalog: () => Promise.resolve({ ...seedCatalog(), food_data_version: 'test-1' }) }));

import { useReviewMealPlan } from '../components/clinical/conditions/useReviewMealPlan';
import { CONDITION_BY_ID } from '../clinical/conditions';
import { careNutrition } from '../clinical/conditions/carePlan';
import { careSummary } from '../clinical/templates/careSummary';
import { buildTemplate, emptyTemplateData } from '../clinical/templates/engine';

describe('useReviewMealPlan', () => {
  const def = CONDITION_BY_ID.dfu;
  const t = buildTemplate('condition_review', def.id, { ageYears: 50 });
  const data = { ...emptyTemplateData(t, 50), answers: { nutrition: { sex: 'Female', weight: 64, height: 160, wh_measured: 'Measured / known' } } };
  const nut = careNutrition(def, data.answers, 50);

  it('builds the plan automatically and stores it with the options the printed summary uses', async () => {
    const onChange = vi.fn();
    const { result } = renderHook(() => useReviewMealPlan(t.id, data, nut, false, onChange));
    await waitFor(() => expect(result.current.plan?.days.length).toBe(7));
    const draft = onChange.mock.calls[0][0].mealPlanDraft;
    expect(draft.food_data_version).toBe('test-1');
    expect(draft.plan.days).toHaveLength(7);
    // print = screen: the summary's options are the ones the stored plan was built with
    expect(JSON.stringify(draft.solver.options)).toBe(JSON.stringify(careSummary(t, data).mealOptions));
  });

  it('a stored plan that still fits is reused, not rebuilt', async () => {
    const first = vi.fn();
    const a = renderHook(() => useReviewMealPlan(t.id, data, nut, false, first));
    await waitFor(() => expect(first).toHaveBeenCalled());
    const withDraft = { ...data, mealPlanDraft: first.mock.calls[0][0].mealPlanDraft };
    a.unmount();
    const second = vi.fn();
    const { result } = renderHook(() => useReviewMealPlan(t.id, withDraft, nut, false, second));
    expect(result.current.plan?.days).toHaveLength(7);
    expect(second).not.toHaveBeenCalled();
  });
});
