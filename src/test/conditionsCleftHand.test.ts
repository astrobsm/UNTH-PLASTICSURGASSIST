/**
 * Cleft lip / palate and congenital hand reviews. Fictional answers only.
 */
import { describe, it, expect } from 'vitest';
import { CONDITION_BY_ID } from '../clinical/conditions';
import { cleftNextStage, ruleOfTens } from '../clinical/conditions/cleft';
import { chTiming, omtGroup } from '../clinical/conditions/congenitalHand';
import { buildPlan, buildTemplate, templateFlags } from '../clinical/templates/engine';
import { ageProfile } from '../clinical/templates/paediatric';

describe('Cleft lip and palate', () => {
  const infant = ageProfile(0);
  it('rule of 10s lists what is missing', () => {
    const a = { cl_red: { age_mo: 4, weight: 5.2 }, cl_cleft: { lip: 'Unilateral complete' }, cl_child: { hb: 9.5 } };
    expect(ruleOfTens(a, infant)).toEqual({ met: false, missing: ['Hb under 10 g/dL'] });
    expect(ruleOfTens({ ...a, cl_child: { hb: 11 } }, infant).met).toBe(true);
    expect(ruleOfTens({ cl_red: { age_mo: 1, weight: 3.8 } }, infant).missing).toEqual(['age under 10 weeks', 'weight under 4.5 kg', 'Hb']);
  });

  it('says what is due now on the pathway', () => {
    expect(cleftNextStage({ cl_red: { age_mo: 2 }, cl_cleft: { lip: 'Unilateral complete', palate: 'Hard and soft palate — unilateral' } }, infant)).toMatch(/^Lip repair at 3–6 months/);
    expect(cleftNextStage({ cl_red: { age_mo: 10 }, cl_cleft: { lip: 'Repaired', palate: 'Hard and soft palate — unilateral' } }, infant)).toMatch(/^Palate repair now/);
    expect(cleftNextStage({ cl_red: { age_mo: 30 }, cl_cleft: { lip: 'No cleft lip', palate: 'Soft palate only' } }, infant)).toMatch(/OVERDUE/);
    expect(cleftNextStage({ cl_red: { age_mo: 108 }, cl_cleft: { lip: 'Repaired', palate: 'Repaired', alveolus: 'Cleft alveolus — not grafted' } }, infant)).toMatch(/^Alveolar bone graft/);
  });

  it('airway first, late palate urgent, and the diagnosis', () => {
    const t = buildTemplate('condition_review', 'cleft', { ageYears: 2 });
    const a = {
      cl_red: { age_mo: 24, weight: 10, emergency: ['Obstructive apnoea, desaturation or retractions (? Pierre Robin)'] },
      cl_cleft: { lip: 'No cleft lip', palate: 'Soft palate only' },
      cl_child: { assoc: ['Pierre Robin sequence (small jaw, tongue falls back)'], hearing: 'Not yet assessed' },
    };
    const f = templateFlags(t, a).map(x => x.text);
    expect(f.some(x => x.startsWith('Airway obstruction'))).toBe(true);
    expect(f.some(x => x.startsWith('Palate still open after 18 months'))).toBe(true);
    expect(f.some(x => x.startsWith('Hearing not yet assessed'))).toBe(true);
    expect(CONDITION_BY_ID.cleft.diagnosis(a)).toBe('Cleft palate — soft palate only; with pierre robin sequence');
    expect(buildPlan(t, a).some(l => l.text.startsWith('Overnight pulse oximetry'))).toBe(true);
  });
});

describe('Congenital hand', () => {
  it('maps the diagnosis to its OMT group and timing', () => {
    expect(omtGroup('Constriction ring (amniotic band)')).toBe('Deformation');
    expect(omtGroup('Thumb hypoplasia / radial longitudinal deficiency')).toMatch(/radial–ulnar axis/);
    expect(chTiming({ ch_hand: { dx: 'Syndactyly — simple (skin only)', digits: 'Border digits (thumb–index or ring–little)' } })).toMatch(/^Release at 6–12 months/);
    expect(chTiming({ ch_hand: { dx: 'Constriction ring (amniotic band)' }, ch_red: { emergency: ['Constriction band with swelling / poor colour beyond it'] } })).toMatch(/^URGENT/);
  });

  it('radial deficiency: screening, the elbow check, and the diagnosis with grades', () => {
    const t = buildTemplate('condition_review', 'congenital_hand', { ageYears: 1 });
    const a = {
      ch_red: { age_mo: 8, weight: 8, emergency: ['None'] },
      ch_hand: { dx: 'Thumb hypoplasia / radial longitudinal deficiency', side: 'Left', blauth: 'IIIB — unstable CMC (no stable base)', bayne: '4 — total absence', elbow: 'Limited', perfusion: 'Normal' },
      ch_body: { assoc: ['Heart anomaly / murmur'], echo: 'Not done', fbc: 'Low platelets' },
    };
    const f = templateFlags(t, a).map(x => x.text);
    expect(f.some(x => x.startsWith('Radial-side anomaly'))).toBe(true);
    expect(f.some(x => x.startsWith('Echocardiogram not done'))).toBe(true);
    expect(f.some(x => x.startsWith('Limited elbow flexion'))).toBe(true);
    expect(f.some(x => x.startsWith('Unstable thumb base'))).toBe(true);
    expect(f.some(x => x.startsWith('Bleeding, bruising or pallor'))).toBe(true);
    expect(CONDITION_BY_ID.congenital_hand.diagnosis(a)).toBe('Thumb hypoplasia / radial longitudinal deficiency — left (Blauth IIIB, Bayne 4); with heart anomaly / murmur');
    expect(CONDITION_BY_ID.congenital_hand.bleedingRisk(a)).toBe(true);
    expect(buildPlan(t, a).some(l => l.text.startsWith('Timing: Stretching and splinting from birth'))).toBe(true);
  });
});
