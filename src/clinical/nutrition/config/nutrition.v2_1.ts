/**
 * Nutrition coefficients and thresholds — version 2.1.
 *
 * Version 2 unchanged, except the weight and height estimates from knee height
 * (+ MUAC) used when a patient cannot be weighed or stood, which follow the
 * choices confirmed for CAREBRIDGE by the owner (16 Dec 2026):
 *  - weight: Ross Laboratories knee height + MUAC equations, US black adults,
 *    19–59 and 60–80 y; black women 19–59 MUAC × 2.81 (the published table in
 *    Lahner, S Afr J Clin Nutr 2018, Table 1; version 1 had 2.97 from one study);
 *  - height: Chumlea 1994 (18–59 y) / 1998 (60 y and over), US black adults;
 *  - adults only: outside those ages there is no estimate (say why, measure).
 * Versions 1 and 2 stay as they were: assessments made with them cite them.
 */
import { NUTRITION_CONFIG_V2 } from './nutrition.v2';
import type { Coef } from './nutrition.v1';

const c = <T,>(value: T, source: string, note?: string): Coef<T> => ({ value, source, ...(note ? { note } : {}) });

export const CAREBRIDGE_CONFIRMED = 'as confirmed for CAREBRIDGE (owner, 16 Dec 2026)';

/** Age limits of the published knee-height equations; none = any age (versions 1 and 2). */
export interface EstimateAges {
  /** Chumlea 1994 starts at 18 y. */
  heightMinYears: number;
  /** Ross equations: 19–59 and 60–80 y. */
  weightMinYears: number;
  /** First age NOT covered (81). */
  weightBelowYears: number;
  /** The older band starts AT olderFromAge (60 → 60 y uses the older equation). */
  olderInclusive: boolean;
}

const V2 = NUTRITION_CONFIG_V2;

export const NUTRITION_CONFIG_V2_1 = {
  ...V2,
  version: '2.1.0',
  weightFromKneeMuac: {
    ...V2.weightFromKneeMuac,
    adult: {
      ...V2.weightFromKneeMuac.adult,
      black: {
        ...V2.weightFromKneeMuac.adult.black,
        female: c({ a: 1.24, b: 2.81, k: -82.48 }, `Ross Laboratories equations, black women 19–59 y: MUAC × 2.81 (Lahner, S Afr J Clin Nutr 2018, Table 1), ${CAREBRIDGE_CONFIRMED}`),
      },
    },
  },
  estimateAges: c<EstimateAges>({ heightMinYears: 18, weightMinYears: 19, weightBelowYears: 81, olderInclusive: true },
    `Published age bands — Chumlea 1994 (18–59 y) / 1998 (60 y +); Ross 19–59 / 60–80 y. Adults only, ${CAREBRIDGE_CONFIRMED}`),
};

/** Every version the engine can run; `estimateAges` is absent before 2.1. */
export type NutritionConfig = Omit<typeof NUTRITION_CONFIG_V2, 'version'> & { version: string; estimateAges?: Coef<EstimateAges> };
