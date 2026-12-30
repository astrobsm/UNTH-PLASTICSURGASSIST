// @vitest-environment node
/**
 * All-ages nutrition: the age-band figures against their source tables,
 * severe acute malnutrition feeds, and how the assessment and the meal
 * planner use them. Every patient here is fictional.
 */
import { describe, it, expect } from 'vitest';
import {
  ageBandOf, childEnergy, childFluid, childProtein, childSafeProteinPerKg, complementaryOf, hollidaySegar, maternalExtras,
  monthsUnder2, rutfSachets, samOf, PAEDIATRIC_SIGNOFF, OBSTETRIC_SIGNOFF,
} from '../clinical/nutrition/ageBands';
import { assessNutrition } from '../clinical/nutrition/assess';
import { plannerOptionsFrom, proteinCapFor } from '../clinical/nutrition/record';
import { generateMealPlan } from '../clinical/nutrition/planner';
import { seedCatalog } from './nutritionCatalog';

describe('age bands', () => {
  it('sorts ages into bands; months win over years', () => {
    expect(ageBandOf({ ageYears: 0, ageMonths: 4 })).toBe('infant_under6m');
    expect(ageBandOf({ ageYears: 0, ageMonths: 9 })).toBe('infant_6_12m');
    expect(ageBandOf({ ageYears: 1 })).toBe('child_1_9');
    expect(ageBandOf({ ageYears: 9 })).toBe('child_1_9');
    expect(ageBandOf({ ageYears: 10 })).toBe('adolescent_10_17');
    expect(ageBandOf({ ageYears: 17 })).toBe('adolescent_10_17');
    expect(ageBandOf({ ageYears: 18 })).toBe('adult');
    expect(ageBandOf({ ageYears: 65 })).toBe('older');
    expect(ageBandOf({})).toBeNull();
  });

  it('months from a date of birth, only under 2 years', () => {
    const now = new Date('2026-12-25T12:00:00');
    expect(monthsUnder2('2026-03-10', now)).toBe(9);
    expect(monthsUnder2('2026-03-26', now)).toBe(8);
    expect(monthsUnder2('2020-01-01', now)).toBeNull();
    expect(monthsUnder2('nonsense', now)).toBeNull();
  });
});

describe('energy — FAO/WHO/UNU 2004', () => {
  it('infants: Table 3.3, breastfed and not breastfed', () => {
    expect(childEnergy({ ageMonths: 9, sex: 'male' }, 8)[0].value).toBe(77 * 8);
    expect(childEnergy({ ageMonths: 9, sex: 'female', breastfed: false }, 8)[0].value).toBe(81 * 8);
  });
  it('children: Tables 4.5/4.6, moderate; light from 6 years when bedbound', () => {
    expect(childEnergy({ ageYears: 1, sex: 'male' }, 10)[0].value).toBe(820);
    expect(childEnergy({ ageYears: 4, sex: 'female', mobility: 'bedbound' }, 16)[0].value).toBe(74 * 16); // no light value under 6
    expect(childEnergy({ ageYears: 8, sex: 'male', mobility: 'ambulatory' }, 25)[0].value).toBe(69 * 25);
    expect(childEnergy({ ageYears: 8, sex: 'male', mobility: 'bedbound' }, 25)[0].value).toBe(Math.round(69 * 0.85 * 25));
    expect(childEnergy({ ageYears: 17, sex: 'female' }, 55)[0].value).toBe(44 * 55);
  });
  it('the weight equation is offered alongside', () => {
    const eq = childEnergy({ ageYears: 8, sex: 'male' }, 25).find(o => o.id === 'fao_child_eq')!;
    expect(eq.value).toBe(Math.round((1.298 + 0.265 * 25 - 0.0011 * 625) * 239.006));
  });
});

describe('protein — WHO TRS 935 (2007)', () => {
  it('safe levels by age, interpolated', () => {
    expect(childSafeProteinPerKg(6)).toBe(1.31);
    expect(childSafeProteinPerKg(12)).toBe(1.14);
    expect(childSafeProteinPerKg(9)).toBeCloseTo(1.23, 2);
    expect(childSafeProteinPerKg(5 * 12)).toBe(0.85);
    expect(childSafeProteinPerKg(13 * 12, 'female')).toBe(0.88);   // misprinted 1.88 in the PDF
    expect(childSafeProteinPerKg(17 * 12, 'male')).toBe(0.86);
  });
  it('a sick child gets at least 1.5 g/kg', () => {
    expect(childProtein({ ageYears: 5 }, 18, false)!.value).toBe(Math.round(0.85 * 18));
    const ill = childProtein({ ageYears: 5 }, 18, true)!;
    expect(ill.perKg).toBe(1.5);
    expect(ill.value).toBe(27);
  });
});

describe('fluid — Holliday–Segar', () => {
  it('100/50/20 mL/kg with adult caps', () => {
    expect(hollidaySegar(8)).toBe(800);
    expect(hollidaySegar(15)).toBe(1250);
    expect(hollidaySegar(30)).toBe(1700);
    expect(hollidaySegar(80, 'female')).toBe(2000);
    expect(hollidaySegar(80, 'male')).toBe(2500);
    expect(childFluid({ ageYears: 4 }, 15)!.value).toBe(1250);
  });
});

describe('pregnancy and breastfeeding', () => {
  it('trimester increments, and breastfeeding before/after 6 months', () => {
    expect(maternalExtras({ pregnant: true, trimester: 1 })).toMatchObject({ kcal: 85, proteinG: 1 });
    expect(maternalExtras({ pregnant: true, trimester: 3 })).toMatchObject({ kcal: 475, proteinG: 31 });
    expect(maternalExtras({ pregnant: true })!.assumptions.join(' ')).toMatch(/trimester 2 used/);
    expect(maternalExtras({ lactating: true, lactationMonths: 2 })).toMatchObject({ kcal: 505, proteinG: 19 });
    expect(maternalExtras({ lactating: true, lactationMonths: 8 })).toMatchObject({ kcal: 460, proteinG: 12.5 });
    expect(maternalExtras({})).toBeNull();
  });
});

describe('severe acute malnutrition', () => {
  it('WHO criteria for 6–59 months', () => {
    expect(samOf({ ageYears: 2, muacCm: 11.2 }, 9)!.present).toBe(true);
    expect(samOf({ ageYears: 2, whz: -3.4 }, 9)!.present).toBe(true);
    expect(samOf({ ageYears: 2, oedema: 'mild' }, 9)!.present).toBe(true);
    expect(samOf({ ageYears: 2, muacCm: 12.6 }, 9)!.present).toBe(false);
    expect(samOf({ ageYears: 2 }, 9)!.criteria[0]).toMatch(/Not assessed/);
    // MUAC is not a criterion from 5 years
    expect(samOf({ ageYears: 7, muacCm: 11 }, 15)!.present).toBe(false);
    expect(samOf({ ageYears: 7, bmiForAgeZ: -3.2 }, 15)!.present).toBe(true);
  });
  it('stabilisation: F-75 130 mL/kg/day in 12, 8 then 6 feeds; 100 mL/kg with oedema +++', () => {
    const s = samOf({ ageYears: 1, muacCm: 10.9, dangerSign: true }, 7)!;
    expect(s.inpatient).toBe(true);
    expect(s.phase).toBe('stabilisation');
    const txt = s.feeds.map(f => `${f.label}: ${f.detail}`).join('\n');
    expect(txt).toMatch(/910 mL\/day/);
    expect(txt).toMatch(/12 feeds of 77 mL/);
    expect(txt).toMatch(/8 feeds of 112 mL/);
    expect(txt).toMatch(/6 feeds of 154 mL/);
    const oed = samOf({ ageYears: 1, oedema: 'severe' }, 7)!;
    expect(oed.inpatientReasons.join(' ')).toMatch(/Oedema \+\+\+/);
    expect(oed.feeds[0].detail).toMatch(/700 mL\/day \(100 mL\/kg/);
  });
  it('rehabilitation and the RUTF table (Pocket Book p.214)', () => {
    expect(rutfSachets(3.5, 'rehabilitation')).toBeNull();
    expect(rutfSachets(4.5, 'rehabilitation')).toBe(2);
    expect(rutfSachets(7.2, 'transition')).toBe(2.5);
    expect(rutfSachets(13, 'rehabilitation')).toBe(5);
    const r = samOf({ ageYears: 2, muacCm: 11, appetiteTest: 'pass' }, 8)!;
    expect(r.inpatient).toBe(false);
    expect(r.phase).toBe('rehabilitation');
    expect(r.rutfSachetsPerDay).toBe(3);
  });
  it('older children use the 1999 per-hour rates', () => {
    const s = samOf({ ageYears: 12, oedema: 'moderate', samPhase: 'stabilisation' }, 25)!;
    expect(s.feeds[0].detail).toMatch(/88 mL\/hour/);   // 3.5 mL/kg/h × 25
  });
});

describe('infant complementary foods', () => {
  it('200 kcal at 6–8 months and 300 at 9–11 when breastfed', () => {
    const a = complementaryOf({ ageMonths: 7 }, 600, 10)!;
    expect(a).toMatchObject({ kcal: 200, texture: 'pureed', breastfed: true });
    expect(a.proteinG).toBe(Math.round(10 * 200 / 615));
    expect(complementaryOf({ ageMonths: 10 }, 700, 10)!.kcal).toBe(300);
    expect(complementaryOf({ ageMonths: 10, breastfed: false }, 700, 10)!.kcal).toBe(700);
    expect(complementaryOf({ ageMonths: 13 }, 700, 10)).toBeNull();
  });
});

describe('the assessment, by age', () => {
  it('a child gets age-band targets, no adult screening tools, and the paediatric sign-off', () => {
    const a = assessNutrition({ ageYears: 6, sex: 'female', weightKg: 20, heightCm: 115, woundAreaCm2: 10 });
    expect(a.scope.inScope).toBe(true);
    expect(a.scope.signoff).toContain(PAEDIATRIC_SIGNOFF);
    expect(a.energy.selected!.id).toBe('fao_child');
    expect(a.targets.kcal).toBe(69 * 20);
    expect(a.targets.proteinG).toBe(30);           // wound: 1.5 g/kg
    expect(a.targets.fluidMl).toBe(1500);
    expect(a.screening.must).toBeNull();
    expect(a.energy.options.some(o => o.id === 'mifflin')).toBe(false);
  });
  it('weight loss is not planned for a child', () => {
    const a = assessNutrition({ ageYears: 12, sex: 'male', weightKg: 60, heightCm: 150, goal: 'lose' });
    expect(a.goal!.goal).toBe('maintain');
    expect(a.goal!.blocked.join(' ')).toMatch(/paediatric dietitian/);
  });
  it('SAM replaces the targets and the food plan', () => {
    const a = assessNutrition({ ageYears: 2, sex: 'male', weightKg: 8, heightCm: 80, muacCm: 10.8 });
    expect(a.sam!.present).toBe(true);
    expect(a.targets.kcal).toBeNull();
    expect(a.level).toBe('high');
    expect(plannerOptionsFrom(a, 's')).toBeNull();
  });
  it('an infant gets complementary-food targets and infant planner rules', () => {
    const a = assessNutrition({ ageYears: 0, ageMonths: 7, sex: 'female', weightKg: 7.5, heightCm: 67 });
    expect(a.complementary!.kcal).toBe(200);
    const o = plannerOptionsFrom(a, 'inf')!;
    expect(o.targets.kcal).toBe(200);
    expect(o.ageGroup).toBe('infant');
    expect(o.texture).toBe('pureed');
    expect(o.portionFactor).toBe(0.1);
  });
  it('pregnancy adds the trimester increment to energy and protein', () => {
    const base = assessNutrition({ ageYears: 28, sex: 'female', weightKg: 60, heightCm: 162 });
    const preg = assessNutrition({ ageYears: 28, sex: 'female', weightKg: 60, heightCm: 162, pregnant: true, trimester: 3 });
    expect(preg.scope.inScope).toBe(true);
    expect(preg.scope.signoff).toContain(OBSTETRIC_SIGNOFF);
    expect(preg.targets.kcal! - base.targets.kcal!).toBe(475);
    expect(preg.targets.proteinG! - base.targets.proteinG!).toBe(31);
    expect(preg.fluid!.flags.join(' ')).toMatch(/\+300 mL/);
    expect(preg.targets.fluidMl! - base.targets.fluidMl!).toBe(300);
  });
  it('weight loss is not planned in pregnancy', () => {
    const a = assessNutrition({ ageYears: 28, sex: 'female', weightKg: 90, heightCm: 160, pregnant: true, trimester: 2, goal: 'lose' });
    expect(a.goal!.goal).toBe('maintain');
    expect(a.goal!.targetKcal).toBe(a.goal!.baseKcal + 285);
  });
  it('an older adult gets the ESPEN 30 kcal/kg value, ≥ 1.0 g/kg protein and a drinks floor', () => {
    const a = assessNutrition({ ageYears: 78, sex: 'female', weightKg: 55, heightCm: 158, mobility: 'chair' });
    expect(a.energy.selected!.id).toBe('older_kcal_kg');
    expect(a.targets.kcal).toBe(1650);
    expect(a.protein!.perKg).toBeGreaterThanOrEqual(1.0);
    expect(a.targets.fluidMl).toBeGreaterThanOrEqual(1600);
  });
  it('infants under 6 months and dialysis stay with the specialist', () => {
    expect(assessNutrition({ ageYears: 0, ageMonths: 3, weightKg: 5 }).scope.inScope).toBe(false);
    expect(assessNutrition({ ageYears: 0, weightKg: 5 }).scope.reasons[0]).toMatch(/age in months/);
    expect(assessNutrition({ ageYears: 0, ageMonths: 3, weightKg: 5 }).scope.reasons[0]).toMatch(/diluted F-100 = F-100 \+ 35% water/);
  });
});

describe('the planner, by age', () => {
  const cat = seedCatalog();
  it('a 5-year-old gets smaller portions and the plan still meets its targets', () => {
    const a = assessNutrition({ ageYears: 5, sex: 'male', weightKg: 18, heightCm: 108 });
    const o = plannerOptionsFrom(a, 'kid')!;
    expect(o.ageGroup).toBe('child');
    expect(o.portionFactor).toBeLessThan(0.7);
    const plan = generateMealPlan(cat, o);
    expect(plan.weekly.avgKcal).toBeGreaterThan(a.targets.kcal! * 0.9);
    expect(plan.weekly.avgKcal).toBeLessThan(a.targets.kcal! * 1.1);
    expect(plan.warnings.join(' ')).toMatch(/Child portions/);
  });
  it('infant plans meet the complementary-food target (breastfed and not breastfed)', () => {
    for (const x of [{ ageMonths: 7 }, { ageMonths: 10 }, { ageMonths: 10, breastfed: false }]) {
      const a = assessNutrition({ ageYears: 0, sex: 'female', weightKg: 8, heightCm: 70, ...x });
      const plan = generateMealPlan(cat, plannerOptionsFrom(a, 'baby')!);
      expect(plan.weekly.daysWithinTolerance, JSON.stringify(x)).toBeGreaterThanOrEqual(6);
      expect(plan.days[0].items.length).toBeLessThanOrEqual(8);
    }
  });
  it('under 4: protein capped at 15% of energy, no separate meat/fish pieces, targets still met', () => {
    expect(proteinCapFor('young_child', 800, 11)).toBe(30);
    expect(proteinCapFor('young_child', 800, 40)).toBe(44);   // never below the target
    expect(proteinCapFor('child', 1400, 20)).toBeNull();
    for (const [age, kg, seed] of [[1, 10, 'a'], [2, 12, 'b'], [3, 14, 'c'], [3, 15, 'd']] as const) {
      const a = assessNutrition({ ageYears: age, sex: 'female', weightKg: kg, heightCm: 85 });
      const o = plannerOptionsFrom(a, seed)!;
      expect(o.targets.proteinMaxG).toBe(Math.round(a.targets.kcal! * 0.15 / 4));
      const plan = generateMealPlan(cat, o);
      expect(plan.weekly.daysWithinTolerance, `${age} y`).toBeGreaterThanOrEqual(6);
      for (const d of plan.days) {
        expect(d.totals.protein_g ?? 0, `${age} y day ${d.day}`).toBeLessThanOrEqual(o.targets.proteinMaxG! + 0.5);
        expect(d.items.filter(i => i.units && /piece/i.test(i.units.label)).length).toBe(0);
      }
    }
  });
  it('the planner reports a protein-limit breach', () => {
    const plan = generateMealPlan(cat, { targets: { kcal: 1500, proteinG: 20, proteinMaxG: 21 }, seed: 'x', days: 1 });
    expect(plan.days[0].withinTolerance === false || (plan.days[0].totals.protein_g ?? 0) <= 21.5).toBe(true);
  });
  it('infant plans leave out honey, whole nuts and fried food', () => {
    const plan = generateMealPlan(cat, { targets: { kcal: 300, proteinG: 4 }, ageGroup: 'infant', portionFactor: 0.3, texture: 'minced_moist', seed: 'i' });
    const names = plan.days.flatMap(d => d.items.map(i => i.name.toLowerCase())).join(' | ');
    expect(names).not.toMatch(/honey|akara|groundnut \(|roasted/);
    expect(plan.warnings.join(' ')).toMatch(/breast milk continues/);
  });
});
