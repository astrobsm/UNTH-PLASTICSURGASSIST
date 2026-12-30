/**
 * Every burns screen shows the same numbers (owner decisions 30 Dec 2026):
 * the burns review (clinical/conditions/burns.ts) now takes its fluid plan,
 * child rule, major-burn threshold, urine targets and ABSI from
 * burnCareService, which the burn care module and the calculator also use.
 * Synthetic patients only.
 */
import { describe, expect, it } from 'vitest';
import { absiOf, burnFluidPlan, isFluidChild } from '../clinical/conditions/burns';
import { BURN_ALERT_THRESHOLDS, burnCareService, type BurnPatient } from '../services/burnCareService';

const t0 = new Date('2026-10-18T00:00:00Z');
const at = (h: number) => new Date(t0.getTime() + h * 3600_000);

describe('burns review and burn care service agree', () => {
  it('fluid plan: same 24-h volume and rate now as the service', () => {
    for (const [w, t, age, hrs, hv] of [[70, 30, 40, 3, false], [20, 20, 6, 1, false], [70, 30, 40, 0, true], [25, 12, null, 5, false], [63.4, 17.5, 22, 7.9, false]] as const) {
      const review = burnFluidPlan(w, t, age, hrs, hv);
      const svc = burnCareService.calculateParklandFormula(w, t, t0, at(hrs), age, { highVoltage: hv });
      expect(review.total24h).toBe(svc.totalVolume24h);
      expect(review.rateNow).toBe(svc.currentRate);
      expect(review.mlPerKg).toBe(burnCareService.atlsMlPerKg(w, age, hv));
    }
  });

  it('ATLS rates: 2 mL adults, 3 mL under 14, 4 mL high-voltage', () => {
    expect(burnFluidPlan(70, 30, 40, 0, false).total24h).toBe(4200);
    expect(burnFluidPlan(20, 20, 6, 0, false).total24h).toBe(1200);
    expect(burnFluidPlan(70, 30, 40, 0, true).total24h).toBe(8400);
  });

  it('one child rule: under 14, or 30 kg or less when the age is unknown', () => {
    expect(isFluidChild(13, 60)).toBe(true);
    expect(isFluidChild(14, 25)).toBe(false);
    expect(isFluidChild(null, 30)).toBe(true);
    expect(isFluidChild(null, 31)).toBe(false);
    // The volume and the urine target never disagree about who is a child.
    const p = burnCareService.calculateParklandFormula(25, 20, t0, t0, 40);
    expect(burnCareService.atlsMlPerKg(25, 40)).toBe(2);
    expect(p.urineOutputTarget).toEqual({ min: BURN_ALERT_THRESHOLDS.urineOutput.adultLow, max: BURN_ALERT_THRESHOLDS.urineOutput.adultHigh });
  });

  it('urine targets come from BURN_ALERT_THRESHOLDS', () => {
    expect(burnCareService.urineOutputTarget(70, 40)).toEqual({ min: 0.5, max: 1.0 });
    expect(burnCareService.urineOutputTarget(20, 6)).toEqual({ min: 1.0, max: 1.5 });
    expect(burnCareService.urineOutputTarget(70, 40, { pigment: true })).toEqual({ min: 1.0, max: 1.5 });
    expect(burnCareService.calculateParklandFormula(70, 30, t0, t0, 40, { highVoltage: true }).urineOutputTarget).toEqual({ min: 1.0, max: 1.5 });
    expect(burnFluidPlan(70, 30, 40, 0, false).urineTarget).toBe('0.5 mL/kg/h (adult)');
    expect(burnFluidPlan(70, 30, 40, 0, true).urineTarget).toBe('1–1.5 mL/kg/h until the urine is clear of pigment');
  });

  it('major burn: 15% adults, 10% children', () => {
    expect(burnCareService.majorBurnThreshold(70, 40)).toBe(15);
    expect(burnCareService.majorBurnThreshold(20, 6)).toBe(10);
  });

  it('ABSI: the review range brackets the service score for each sex', () => {
    for (const [age, tbsa, inh, ft] of [[35, 25, false, true], [70, 55, true, true], [5, 8, false, false], [85, 95, true, false]] as const) {
      const m = burnCareService.calculateABSI(age, 'male', tbsa, ft, inh).totalScore;
      const f = burnCareService.calculateABSI(age, 'female', tbsa, ft, inh).totalScore;
      expect(absiOf(age, 'male', tbsa, inh, ft)).toEqual({ min: m, max: m });
      expect(absiOf(age, 'female', tbsa, inh, ft)).toEqual({ min: f, max: f });
      expect(absiOf(age, null, tbsa, inh, ft)).toEqual({ min: m, max: f });
    }
  });

  it('ABSI bands: the mortality the module shows matches the survival the review shows', () => {
    expect(burnCareService.interpretABSI(3)).toMatchObject({ label: 'Very low threat', survival: 'about 99%', mortality: '≤1%' });
    expect(burnCareService.interpretABSI(7)).toMatchObject({ label: 'Moderately severe', survival: 'about 80–90%', mortality: '10-20%' });
    expect(burnCareService.interpretABSI(12)).toMatchObject({ label: 'Maximum', mortality: '≥90%' });
    expect(burnCareService.calculateABSI(30, 'female', 25, true, false).mortalityRisk).toBe(burnCareService.interpretABSI(7).mortality);
  });

  it('saved patients are re-scored from their inputs (old male +1 records show the Tobiasen score)', () => {
    const saved = {
      age: 30, gender: 'male', weight: 70, timeOfBurn: t0,
      tbsaAssessment: { method: 'lund_browder', totalTBSA: 25, regions: [{ region: 'chest', percentBurned: 100, depth: 'full_thickness', isCircumferential: false }], assessmentDate: t0, assessedBy: 'test' },
      inhalationInjury: { suspected: false, confirmed: false },
      absiScore: { agePoints: 2, sexPoints: 1, tbsaPoints: 3, fullThicknessPoints: 1, inhalationInjuryPoints: 0, totalScore: 7, mortalityRisk: '10-20%' },
      resuscitation: { totalVolume24h: 7000 },
    } as unknown as BurnPatient;
    expect(burnCareService.absiForPatient(saved)?.totalScore).toBe(6);
    expect(burnCareService.resuscitationForPatient(saved, at(2))?.totalVolume24h).toBe(3500);
    // Missing inputs fall back to what was stored.
    expect(burnCareService.absiForPatient({ absiScore: saved.absiScore })?.totalScore).toBe(7);
  });

  it('modified Brooke is 2 mL/kg/%TBSA on the same timing', () => {
    const b = burnCareService.calculateModifiedBrookeFormula(70, 30, t0);
    expect(b.totalVolume24h).toBe(4200);
    expect(b.protocol).toBe('modified_brooke');
  });
});
