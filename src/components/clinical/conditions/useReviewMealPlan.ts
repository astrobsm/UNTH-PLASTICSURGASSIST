/**
 * The condition review's 7-day meal plan: built automatically from the
 * nutrition targets (no "Show" click), kept in the review (data.mealPlanDraft)
 * so the printed summary, the dietitian letter and the plan saved for approval
 * on signing are the same plan as on screen. Rebuilt only when the targets or
 * the nutrition answers change; a read-only review shows the saved plan.
 */
import { useEffect, useMemo, useState } from 'react';
import type { NutritionAssessment } from '../../../clinical/nutrition/assess';
import { NUTRITION_CONFIG } from '../../../clinical/nutrition';
import { generateMealPlan, type MealPlan } from '../../../clinical/nutrition/planner';
import { plannerOptionsFrom } from '../../../clinical/nutrition/record';
import { mealPlanSeed } from '../../../clinical/templates/careSummary';
import type { TemplateData } from '../../../clinical/templates/types';
import { loadCatalog } from '../../nutrition/QuickMealPlan';

export function useReviewMealPlan(templateId: string, data: TemplateData, nut: NutritionAssessment, readOnly: boolean, onChange: (patch: Partial<TemplateData>) => void) {
  const seed = mealPlanSeed(templateId, data.answers);
  const opts = useMemo(() => (nut.sam?.present ? null : plannerOptionsFrom(nut, seed)), [nut, seed]);
  const optsKey = JSON.stringify(opts);
  const stored = data.mealPlanDraft ?? null;
  const fits = !!stored && !!opts && JSON.stringify(stored.solver?.options ?? null) === optsKey;
  const [plan, setPlan] = useState<MealPlan | null>(fits || readOnly ? (stored?.plan as MealPlan) ?? null : null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (readOnly) { setPlan((stored?.plan as MealPlan) ?? null); return; }
    if (!opts) {
      setPlan(null);
      if (stored) onChange({ mealPlanDraft: null });
      return;
    }
    if (fits) { setPlan(stored!.plan as MealPlan); return; }
    let live = true;
    setPlan(null); setError(null);
    loadCatalog().then(cat => {
      if (!live) return;
      if (!cat.recipes.length) { setError('The food database has no recipes yet (Clinical Nutrition → foods).'); return; }
      const p = generateMealPlan(cat as any, opts);
      setPlan(p);
      onChange({
        mealPlanDraft: {
          seed, config_version: NUTRITION_CONFIG.version, food_data_version: (cat as any).food_data_version ?? null,
          targets: opts.targets, plan: p, solver: { options: opts, suggestions: p.suggestions, warnings: p.warnings },
        },
      });
    }).catch(e => live && setError(String(e?.message || e)));
    return () => { live = false; };
  }, [optsKey, fits, readOnly]); // eslint-disable-line react-hooks/exhaustive-deps

  return { plan, error, hasTargets: !!opts };
}
