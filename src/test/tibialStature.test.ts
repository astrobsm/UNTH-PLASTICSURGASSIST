/**
 * Height from medial tibial length (medial condyle → medial malleolus), for
 * patients who cannot stand to be measured. Equations: Salawu et al., Cureus
 * 2025, Table 7 (right medial tibia length, 255 Lagos adults).
 */
import { describe, it, expect } from 'vitest';
import { heightOf } from '../clinical/nutrition/anthropometry';
import { NUTRITION_CONFIG } from '../clinical/nutrition/config';
import { NUTRITION_CONFIG_V1 } from '../clinical/nutrition/config/nutrition.v1';
import { buildInputs } from '../clinical/nutrition';
import { heightScore, bmiOf, mustOf } from '../clinical/templates/holistic';

const h = (tibiaCm: number, sex: 'male' | 'female' | null, extra: object = {}) => heightOf({ tibiaCm, sex, ...extra } as any, NUTRITION_CONFIG);

describe('stature from medial tibial length', () => {
  it('uses the published sex-specific equations', () => {
    expect(h(36, 'male')!.value).toBe(168.4);    // 112.81 + 1.543 × 36 = 168.358
    expect(h(34, 'female')!.value).toBe(157.9);  // 116.97 + 1.203 × 34 = 157.872
    expect(h(36, null)!.value).toBe(163.1);      // 102.29 + 1.689 × 36 = 163.094
  });
  it('says it is an estimate, how wide, and where it came from', () => {
    const m = h(36, 'male')!;
    expect(m.method).toMatch(/Tibial length \(Salawu 2025, male\)/);
    expect(m.assumptions[0]).toBe('Estimated stature — SEE about ±6 cm');
    expect(h(34, 'female')!.assumptions[0]).toBe('Estimated stature — SEE about ±16 cm');
    expect(m.source).toMatch(/Cureus 2025/);
  });
  it('a measured height wins; knee height (validated, with age) is used before tibia', () => {
    expect(h(36, 'male', { heightCm: 172 })!.method).toBe('Measured');
    expect(h(36, 'male', { kneeHeightCm: 52, ageYears: 40 })!.method).toMatch(/Knee height/);
  });
  it('a tibial-length measurement on the record reaches the engine', () => {
    const inputs = buildInputs([{ id: 't', kind: 'tibial_length', value: 36, unit: 'cm', measured_at: '2026-12-08T10:00:00Z', source: 'nutrition' } as any], {}, { sex: 'Male', ageYears: 40 });
    expect((inputs as any).tibiaCm).toBe(36);
  });
  it('is a new configuration version; version 1 is left as it was', () => {
    expect(NUTRITION_CONFIG.version).toBe('2.1.0'); // 2.1: knee-height estimate age limits (adults only)
    expect(NUTRITION_CONFIG_V1.version).toBe('1.0.0');
    expect((NUTRITION_CONFIG_V1 as any).tibia).toBeUndefined();
    expect(NUTRITION_CONFIG.kneeHeight).toBe(NUTRITION_CONFIG_V1.kneeHeight);
  });
});

describe('review templates', () => {
  it('show the estimated height, and use it for BMI when a weight is known', () => {
    const a = { nutrition: { tibia: 36, sex: 'Male' } };
    expect(heightScore.compute(a)!.value).toBe('168.4 cm');
    expect(heightScore.compute(a)!.band).toMatch(/^Estimated — Tibial length/);
    expect(bmiOf(a)).toBeNull(); // no weight
    expect(bmiOf({ nutrition: { tibia: 36, sex: 'Male', weight: 50 } })).toBeCloseTo(17.6, 1); // 50 / 1.684²
    // No weight: MUST still runs from MUAC.
    expect(mustOf({ nutrition: { tibia: 36, sex: 'Male', muac: 21, wt_loss: '< 5%', acute: 'No' } })).toBe(1);
  });
});
