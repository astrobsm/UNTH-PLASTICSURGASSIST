/**
 * Weight and height when the patient cannot be weighed or stood: knee height
 * (+ MUAC), Ross Laboratories weight and Chumlea height equations, US black
 * adults, adults only — as confirmed for CAREBRIDGE (owner, 16 Dec 2026).
 * Expected values are CAREBRIDGE's own test values (vitalsEstimate.test.ts).
 * Synthetic data only.
 */
import React from 'react';
import { readFileSync } from 'fs';
import { join } from 'path';
import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { estimateHeightFromKnee, estimateWeightFromKneeMuac, weightOf, heightOf } from '../clinical/nutrition/anthropometry';
import { NUTRITION_CONFIG } from '../clinical/nutrition/config';
import { NUTRITION_CONFIG_V2 } from '../clinical/nutrition/config/nutrition.v2';
import { inputsFromMeasurements } from '../clinical/nutrition/fromRecord';
import { KneeMuacEstimate } from '../components/vitals/KneeMuacEstimate';

describe('estimates (published coefficients)', () => {
  it('woman 40: weight 1.24×50 + 2.81×28 − 82.48 = 58.2 kg; height 68.10 + 1.86×50 − 0.06×40 = 158.7 cm', () => {
    const i = { kneeHeightCm: 50, muacCm: 28, ageYears: 40, sex: 'female' as const };
    expect(estimateWeightFromKneeMuac(i)).toMatchObject({ value: 58.2, reason: null });
    expect(estimateHeightFromKnee(i)).toMatchObject({ value: 158.7, reason: null });
    expect(estimateWeightFromKneeMuac(i).equation).toMatch(/Ross, black women 19–59/);
    expect(estimateHeightFromKnee(i).equation).toMatch(/Chumlea 1994, black women 18–59/);
  });
  it('man 45: weight 1.09×52 + 3.14×22 − 83.72 = 42.0 kg; height 73.42 + 1.79×52 = 166.5 cm', () => {
    const i = { kneeHeightCm: 52, muacCm: 22, ageYears: 45, sex: 'male' as const };
    expect(estimateWeightFromKneeMuac(i).value).toBe(42);
    expect(estimateHeightFromKnee(i).value).toBe(166.5);
  });
  it('man 70: weight 0.44×52 + 2.86×24 − 39.21 = 52.3 kg; height 79.69 + 1.85×52 − 0.14×70 = 166.1 cm', () => {
    const i = { kneeHeightCm: 52, muacCm: 24, ageYears: 70, sex: 'male' as const };
    expect(estimateWeightFromKneeMuac(i).value).toBe(52.3);
    expect(estimateHeightFromKnee(i).value).toBe(166.1);
  });
  it('60 is in the older band (19–59 / 60–80; 18–59 / 60+)', () => {
    const i = { kneeHeightCm: 50, muacCm: 28, ageYears: 60, sex: 'female' as const };
    expect(estimateWeightFromKneeMuac(i).equation).toMatch(/60–80/);
    expect(estimateWeightFromKneeMuac(i).value).toBe(63); // 1.50×50 + 2.58×28 − 84.22 = 63.02
  });
  it('height needs only the knee height; weight needs both', () => {
    const i = { kneeHeightCm: 50, ageYears: 40, sex: 'female' as const };
    expect(estimateHeightFromKnee(i).value).toBe(158.7);
    expect(estimateWeightFromKneeMuac(i)).toMatchObject({ value: null, reason: 'Enter the knee height and the MUAC.' });
  });
  it('adults only: no estimate for a child; no weight over 80 (height still, Chumlea 60+)', () => {
    const child = { kneeHeightCm: 40, muacCm: 18, ageYears: 12, sex: 'male' as const };
    expect(estimateWeightFromKneeMuac(child).value).toBeNull();
    expect(estimateWeightFromKneeMuac(child).reason).toMatch(/adults aged 19–80/);
    expect(estimateHeightFromKnee(child).value).toBeNull();
    expect(estimateHeightFromKnee(child).reason).toMatch(/for adults/);
    const old = { kneeHeightCm: 48, muacCm: 25, ageYears: 85, sex: 'female' as const };
    expect(estimateWeightFromKneeMuac(old).value).toBeNull();
    expect(estimateWeightFromKneeMuac(old).reason).toMatch(/stop at 80/);
    expect(estimateHeightFromKnee(old).value).not.toBeNull();
    expect(estimateWeightFromKneeMuac({ ...old, ageYears: 18 }).value).toBeNull(); // Ross starts at 19
    expect(estimateHeightFromKnee({ ...old, ageYears: 18 }).value).not.toBeNull();  // Chumlea starts at 18
  });
  it('no age or sex on the record: says so', () => {
    expect(estimateWeightFromKneeMuac({ kneeHeightCm: 50, muacCm: 28, ageYears: null, sex: 'female' }).reason).toMatch(/age and sex/);
    expect(estimateHeightFromKnee({ kneeHeightCm: 50, ageYears: 40, sex: null }).reason).toMatch(/age and sex/);
  });
  it('the sources say the choice was confirmed for CAREBRIDGE', () => {
    expect(estimateWeightFromKneeMuac({ kneeHeightCm: 50, muacCm: 28, ageYears: 40, sex: 'female' }).source).toMatch(/as confirmed for CAREBRIDGE/);
    expect(NUTRITION_CONFIG.estimateAges?.source).toMatch(/as confirmed for CAREBRIDGE/);
  });
  it('config version 2 is left as it was (2.97, no age limits)', () => {
    expect(NUTRITION_CONFIG_V2.weightFromKneeMuac.adult.black.female.value.b).toBe(2.97);
    expect(estimateWeightFromKneeMuac({ kneeHeightCm: 40, muacCm: 18, ageYears: 12, sex: 'male' }, NUTRITION_CONFIG_V2 as any).value).not.toBeNull();
  });
});

describe('one engine: the nutrition assessment uses the same equations', () => {
  it('weightOf estimates with the same numbers, and not for a child', () => {
    const w = weightOf({ kneeHeightCm: 50, muacCm: 28, ageYears: 40, sex: 'female' } as any, NUTRITION_CONFIG)!;
    expect(w.value).toBe(58.2);
    expect(w.estimated).toBe(true);
    expect(weightOf({ kneeHeightCm: 40, muacCm: 18, ageYears: 12, sex: 'male' } as any, NUTRITION_CONFIG)).toBeNull();
    expect(heightOf({ kneeHeightCm: 50, ageYears: 40, sex: 'female' } as any, NUTRITION_CONFIG)!.value).toBe(158.7);
  });
  it('a saved estimate stays an estimate, and weight change ignores it', () => {
    const w = weightOf({ weightKg: 58.2, weightMethod: 'knee_height_muac' } as any, NUTRITION_CONFIG)!;
    expect(w.estimated).toBe(true);
    expect(w.assumptions.join(' ')).toMatch(/not for drug dosing/);
    const i = inputsFromMeasurements([
      { id: 1, kind: 'weight', value: 60, unit: 'kg', method: 'measured', measured_at: '2026-11-01T08:00:00Z' },
      { id: 2, kind: 'weight', value: 58.2, unit: 'kg', method: 'knee_height_muac', measured_at: '2026-12-16T08:00:00Z' },
      { id: 3, kind: 'height', value: 158.7, unit: 'cm', method: 'knee_height', measured_at: '2026-12-16T08:00:00Z' },
    ]);
    expect(i.weightMethod).toBe('knee_height_muac');
    expect(i.weightHistory).toEqual([{ date: '2026-11-01T08:00:00Z', kg: 60 }]);
    expect(i.heightMeasured).toBe(false);
  });
});

describe('the "Can\'t weigh?" panel', () => {
  it('fills weight and height from knee height + MUAC, with the method note', () => {
    const onUse = vi.fn();
    render(<KneeMuacEstimate ageYears={40} sex="Female" onUse={onUse} />);
    fireEvent.click(screen.getByText(/Can't weigh\? Estimate from knee height \+ MUAC/));
    fireEvent.change(screen.getByLabelText('Knee height (cm)'), { target: { value: '50' } });
    fireEvent.change(screen.getByLabelText('MUAC (cm)'), { target: { value: '28' } });
    expect(screen.getByTestId('knee-muac-estimate-weight').textContent).toMatch(/58\.2 kg.*est\. from knee height \+ MUAC/);
    expect(screen.getByTestId('knee-muac-estimate-height').textContent).toMatch(/158\.7 cm.*est\. from knee height/);
    fireEvent.click(screen.getByTestId('knee-muac-estimate-use'));
    expect(onUse).toHaveBeenCalledWith({ kneeHeightCm: 50, muacCm: 28, weightKg: 58.2, heightCm: 158.7, note: '(estimated from knee height 50 cm, MUAC 28 cm)' });
  });
  it('a child gets no estimate, the reason, and no Use button', () => {
    render(<KneeMuacEstimate ageYears={9} sex="M" onUse={() => {}} testId="kid" />);
    fireEvent.click(screen.getByTestId('kid-open'));
    fireEvent.change(screen.getByLabelText('Knee height (cm)'), { target: { value: '38' } });
    fireEvent.change(screen.getByLabelText('MUAC (cm)'), { target: { value: '17' } });
    expect(screen.getByTestId('kid-weight').textContent).toMatch(/adults aged 19–80\. Weigh the patient/);
    expect(screen.getByTestId('kid-height').textContent).toMatch(/Measure the height/);
    expect((screen.getByTestId('kid-use') as HTMLButtonElement).disabled).toBe(true);
  });
});

describe('wiring', () => {
  const root = join(__dirname, '..', '..');
  const read = (f: string) => readFileSync(join(root, f), 'utf8');
  it('the vitals tab offers the estimate, labels it est. and saves the method and tape figures', () => {
    const s = read('src/pages/PatientProfile.tsx');
    expect(s).toMatch(/<KneeMuacEstimate ageYears=\{ageYears\} sex=\{sex\}/);
    expect(s).toMatch(/weight_method: 'knee_height_muac'/);
    expect(s).toMatch(/Weight \(kg\)\{row\.weight_method === 'knee_height_muac' \? ' — est\.' : ''\}/);
    expect(s).toMatch(/knee_height_cm: row\.knee_height_cm, muac_cm: row\.muac_cm, notes: row\.notes/);
  });
  it('the API saves the estimate only into columns that exist (no schema change from code)', () => {
    const s = read('api/vital-signs.js');
    expect(s).toMatch(/information_schema\.columns/);
    expect(s).not.toMatch(/ALTER TABLE/);
    expect(read('api/_lib/nutrition.js')).toMatch(/to_jsonb\(vital_signs\) ->> 'weight_method'/);
  });
  it('the panel never carries its own coefficients', () => {
    expect(read('src/components/vitals/KneeMuacEstimate.tsx')).not.toMatch(/2\.81|1\.24|82\.48|73\.42/);
  });
  it('the nutrition measurements tab offers it for weight and height', () => {
    const s = read('src/components/nutrition/MeasurementsPanel.tsx');
    expect(s).toMatch(/kind === 'weight' \|\| kind === 'height'/);
    expect(s).toMatch(/method: WEIGHT_ESTIMATE_METHOD/);
  });
});
