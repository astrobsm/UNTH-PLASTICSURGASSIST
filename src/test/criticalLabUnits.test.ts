import { describe, it, expect } from 'vitest';
import { LAB_PANELS } from '../clinical/critical/catalogue';
import { analyseCriticalWithEngine, readLabs } from '../clinical/critical/analyse';
import type { CcInput } from '../clinical/critical/types';
import { matchAnalyte } from '../services/clinicianAssistant/analyteMapping';
import { unitRecognised, unitRuleForName } from '../services/clinicianAssistant/engine/units';

const base = (labs: CcInput['labs']): CcInput => ({
  patient: { age_years: 40, sex: 'male', weight_kg: 70 }, comorbidities: [], allergies: [], symptoms: [], signs: [],
  vitals: [], labs, medications: [], imaging_ecg: [], fluid_balance: {}, ventilation: {},
});
const t = '2026-12-27T08:00';

describe('critical care lab dropdowns', () => {
  it('offers only units the engine converts', () => {
    const bad: string[] = [];
    for (const tests of Object.values(LAB_PANELS)) {
      for (const x of tests) {
        if (/fio2/i.test(x.test)) continue; // read by analyse.ts itself
        const def = matchAnalyte(x.test);
        if (!def) continue; // analyse.ts's own list, or kept as text
        for (const u of x.units) {
          if (u === 'text') continue;
          if (!unitRecognised(unitRuleForName(def.unitRule, x.test), u)) bad.push(`${x.test} [${u}] → ${def.key}`);
        }
      }
    }
    expect(bad).toEqual([]);
  });

  it('converts the report unit before the analysis uses it', () => {
    const L = readLabs(base([
      { panel: 'Electrolytes and renal', test: 'BUN (urea nitrogen)', value: 28, unit: 'mg/dL', time: t },
      { panel: 'Electrolytes and renal', test: 'Sodium', value: 140, unit: 'mEq/L', time: t },
      { panel: 'Haematology', test: 'WBC', value: 15000, unit: 'cells/mm³', time: t },
      { panel: 'Arterial / venous gas', test: 'Lactate', value: 36, unit: 'mg/dL', time: t },
    ]));
    const v = (k: string) => L.latest.get(k)?.value;
    expect(v('urea')).toBeCloseTo(10, 1);
    expect(v('na')).toBe(140);
    expect(v('wbc')).toBe(15);
    expect(v('lactate')).toBeCloseTo(4, 1);
  });

  it('keeps a unit it cannot convert out of the calculations', () => {
    const { report } = analyseCriticalWithEngine(base([
      { panel: 'Electrolytes and renal', test: 'Creatinine', value: 2, unit: 'g/L', time: t },
    ]));
    expect(report.data_quality.implausible_values.join(' ')).toMatch(/Creatinine 2 g\/L — this unit cannot be converted/);
    expect(report.calculations.some(c => /CKD-EPI/.test(c.name))).toBe(false);
  });
});
