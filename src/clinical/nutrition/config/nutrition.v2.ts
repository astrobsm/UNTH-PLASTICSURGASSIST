/**
 * Nutrition coefficients and thresholds — version 2.
 *
 * Version 1 unchanged, plus stature from medial tibial length for patients
 * who cannot stand to be measured (the unit takes tibial length and MUAC on
 * the ward). Version 1 stays as it was: assessments made with it cite it.
 */
import { NUTRITION_CONFIG_V1, type Coef } from './nutrition.v1';

const c = <T,>(value: T, source: string, note?: string): Coef<T> => ({ value, source, ...(note ? { note } : {}) });

const SALAWU_2025 = 'Salawu AA, Ikpa JO, Raji-Salawu MO. Prediction of stature from percutaneous anthropometric dimensions of the femur and tibia among adult Nigerians. Cureus 2025;17(11):e96603, Table 7 (right medial tibia length; 255 adults, Lagos, 18–65 y)';

export const NUTRITION_CONFIG_V2 = {
  ...NUTRITION_CONFIG_V1,
  version: '2.0.0',

  /**
   * Stature (cm) = a + b × medial tibial length (cm): the most palpable part
   * of the medial tibial condyle to the most palpable part of the medial
   * malleolus, measured seated with the leg crossed over the other knee.
   * SEE is the published standard error of the estimate.
   */
  tibia: {
    male: c({ a: 112.81, b: 1.543, see: 5.89 }, SALAWU_2025),
    female: c({ a: 116.97, b: 1.203, see: 16.03 }, SALAWU_2025),
    combined: c({ a: 102.29, b: 1.689, see: 12.79 }, `${SALAWU_2025} — sexes combined`),
    landmarks: 'Medial tibial condyle (knee joint line) to medial malleolus, seated, right leg',
    note: 'Derived in Lagos adults (ethnic groups not reported); estimates for women are wide (SEE about ±16 cm).',
  },
} as const;

export type NutritionConfig = typeof NUTRITION_CONFIG_V2;
