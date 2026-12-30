/**
 * Lymphoedema review (condition review): ISL stage, excess volume, the ABPI
 * gate before leg compression, attacks and prophylaxis, filariasis in Nigeria
 * (no DEC), red flags and every age. Synthetic answers only.
 */
import 'fake-indexeddb/auto';
import { describe, expect, it } from 'vitest';
import { buildPlan, buildTemplate, completeness, computeScores, emptyTemplateData, templateFlags, templateSummary } from '../clinical/templates/engine';
import { LYMPHOEDEMA_DEF, bandFromAbpi, excessVolume, lymphCompressionBand } from '../clinical/conditions/lymphoedema';
import { CONDITION_BY_ID } from '../clinical/conditions';
import { packStateFor } from '../clinical/conditions/carePlan';
import { ageProfile } from '../clinical/templates/paediatric';
import type { Answers } from '../clinical/templates/types';

// Registered by the coordinator in conditions/index.ts; until then, add it here so the engine can build it.
if (!CONDITION_BY_ID.lymphoedema) CONDITION_BY_ID.lymphoedema = LYMPHOEDEMA_DEF;

const base = (): Answers => ({
  ly_red: { temp: 36.7, hr: 80, attack_now: 'No', emergency: ['None'] },
  ly_pt: { dm: 'No', history: ['None'], mobility: 'Walks unaided', pregnant: 'No', hb: 12.5, albumin: 38, creat: 75, crp: 6, rbs: 5.2, urine_protein: 'Negative / trace', allergies: 'None known', meds: 'None' },
  ly_cause: { limbs: ['Left leg'], duration_yr: 6, exposure: ['Lives or lived in a filariasis area'], attacks: 1, on_proph: 'No', cause: 'Lymphatic filariasis', hydrocele: 'Not applicable' },
  ly_exam: { stage: 'Stage II — does not go down when raised; still pits', stemmer: 'Positive — no fold can be pinched', pitting: 'Pits only with firm pressure',
    skin: ['Fungal infection between the toes or in the folds'], circ_aff: 40, circ_other: 34, pulses: 'Both present', abpi: 1.0, dvt_scan: 'No DVT', filaria_test: 'Antigen test positive', lymph_imaging: 'Not done' },
  ly_care: { compression_now: 'None', therapist: 'No', daily_life: 'Some difficulty', stigma: 'No', pain: 3, surgery: 'Conservative care only' },
  nutrition: { sex: 'Female', wh_measured: 'Measured / known', weight: 70, height: 160, acute: 'No' },
});
const t = buildTemplate('condition_review', 'lymphoedema', { ageYears: 40 });
const planOf = (tt: ReturnType<typeof buildTemplate>, a: Answers) => buildPlan(tt, a).map(l => `${l.domain}: ${l.text}`).join('\n');
const planText = (a: Answers) => planOf(t, a);
const set = (a: Answers, s: string, patch: Record<string, any>): Answers => ({ ...a, [s]: { ...(a[s] || {}), ...patch } });
const adult = ageProfile(40);

describe('the lymphoedema review', () => {
  it('assembles its sections with the engine', () => {
    expect(t.title).toBe('Lymphoedema review');
    expect(t.sections.map(s => s.id)).toEqual(expect.arrayContaining(['ly_red', 'ly_pt', 'ly_cause', 'ly_exam', 'ly_care', 'bundle', 'nutrition', 'psych', 'counselling', 'vte', 'care_consent']));
    expect(emptyTemplateData(t, 40).procedureLabel).toBe('Lymphoedema review');
  });

  it('builds the diagnosis, the ISL stage and the excess volume', () => {
    const a = base();
    // (40/34)² − 1 = 38%
    expect(excessVolume(a)).toEqual({ pct: 38, basis: 'circumference' });
    expect(excessVolume(set(a, 'ly_exam', { vol_aff: 3000, vol_other: 2000 }))).toEqual({ pct: 50, basis: 'volume' });
    expect(LYMPHOEDEMA_DEF.diagnosis(a)).toBe('Lymphoedema of the left leg (filarial); ISL stage II; excess volume 38% (moderate); 1 attack in 12 months');
    const sc = Object.fromEntries(computeScores(t, a).map(s => [s.id, s.result]));
    expect(sc.isl_stage.value).toBe('II');
    expect(sc.excess_volume.band).toMatch(/^Moderate/);
    expect(sc.ly_compression.band).toMatch(/Full compression is safe/);
    const s = templateSummary(t, { ...emptyTemplateData(t, 40), answers: a, plan: buildPlan(t, a, []) });
    expect(s.diagnosis).toMatch(/^Lymphoedema of the left leg/);
  });

  it('ABPI 0.8–1.3: decongestive therapy and garments; skin and antifungal care', () => {
    const txt = planText(base());
    expect(txt).toMatch(/Decongestive therapy, intensive phase/);
    expect(txt).toMatch(/flat-knit compression garment/);
    expect(txt).toMatch(/wash the whole limb .* soap and clean water/);
    expect(txt).toMatch(/clotrimazole 1% cream twice daily/);
    expect(LYMPHOEDEMA_DEF.infection(base())).toBeNull();
  });

  it('uses the same ABPI bands as the leg ulcer review; a blank ABPI is never normal', () => {
    expect(bandFromAbpi([])).toBe('unknown');
    expect(bandFromAbpi([0.8])).toBe('full');
    expect(bandFromAbpi([1.3])).toBe('full');
    expect(bandFromAbpi([0.79])).toBe('reduced');
    expect(bandFromAbpi([0.5])).toBe('reduced');
    expect(bandFromAbpi([0.49])).toBe('none_low');
    expect(bandFromAbpi([1.31])).toBe('none_high');
    const blank = set(base(), 'ly_exam', { abpi: undefined });
    expect(lymphCompressionBand(blank, adult)).toBe('unknown');
    const txt = planText(blank);
    expect(txt).toMatch(/No leg compression until the ABPI is measured/);
    expect(txt).not.toMatch(/Decongestive therapy, intensive phase/);
    const onAnyway = set(blank, 'ly_care', { compression_now: 'Multilayer short-stretch bandaging' });
    expect(templateFlags(t, onAnyway).some(f => f.severity === 'urgent' && /Leg compression on with no ABPI/.test(f.text))).toBe(true);
    const both = set(set(base(), 'ly_cause', { limbs: ['Right leg', 'Left leg'] }), 'ly_exam', { abpi: 0.9, abpi_other: 0.65 });
    expect(lymphCompressionBand(both, adult)).toBe('reduced');
    expect(planText(both)).toMatch(/Reduced compression only .* ABPI 0.65/);
    expect(planText(both)).toMatch(/Vascular surgery referral/);
    const low = set(base(), 'ly_exam', { abpi: 0.4 });
    expect(planText(low)).toMatch(/No leg compression: ABPI 0.4/);
    expect(templateFlags(t, low).some(f => /ABPI under 0.5/.test(f.text))).toBe(true);
  });

  it('an arm needs no ABPI', () => {
    const arm = set(set(base(), 'ly_cause', { limbs: ['Right arm'], cause: 'After cancer surgery / radiotherapy', exposure: ['None'] }), 'ly_exam', { abpi: undefined, pulses: 'Not applicable (arm only)', filaria_test: 'Not done' });
    expect(lymphCompressionBand(arm, adult)).toBe('not_leg');
    const txt = planText(arm);
    expect(txt).not.toMatch(/No leg compression until/);
    expect(txt).toMatch(/flat-knit compression garment/);
    expect(txt).toMatch(/After cancer treatment: tell the oncology team/);
  });

  it('filariasis in Nigeria: no DEC, ivermectin + albendazole, programme link', () => {
    const txt = planText(base());
    expect(txt).toMatch(/do NOT use DEC/);
    expect(txt).toMatch(/albendazole 400 mg \+ ivermectin 200 µg\/kg/);
    expect(txt).toMatch(/state NTD \/ LF programme/);
    expect(templateFlags(t, base()).some(f => /do NOT give DEC/.test(f.text))).toBe(true);
    const preg = set(base(), 'ly_pt', { pregnant: 'Pregnant' });
    expect(planText(preg)).toMatch(/defer ivermectin and albendazole/);
    const unknown = set(set(base(), 'ly_cause', { cause: 'Not clear yet' }), 'ly_exam', { filaria_test: 'Not done' });
    expect(planText(unknown)).toMatch(/Filarial antigen test/);
  });

  it('2 or more attacks a year: penicillin V prophylaxis (dose by BMI, allergy alternative)', () => {
    const a = set(base(), 'ly_cause', { attacks: 3 });
    expect(planText(a)).toMatch(/phenoxymethylpenicillin 250 mg twice daily for 1 year/);
    const heavy = set(a, 'nutrition', { weight: 100, height: 165 });
    expect(planText(heavy)).toMatch(/phenoxymethylpenicillin 500 mg twice daily/);
    expect(planText(heavy)).toMatch(/Weight management: BMI 36.7/);
    const allergic = set(a, 'ly_pt', { allergies: 'Penicillin — rash' });
    expect(planText(allergic)).toMatch(/clarithromycin 250 mg once daily/);
    expect(planText(allergic)).not.toMatch(/phenoxymethylpenicillin 250 mg/);
    expect(planText(set(a, 'ly_cause', { on_proph: 'Yes' }))).not.toMatch(/Antibiotic prophylaxis for 2 or more/);
  });

  it('an acute attack opens the oral pack; sepsis the IV pack; crepitus the necrotising pack', () => {
    const attack = set(base(), 'ly_red', { attack_now: 'Yes', temp: 38.4 });
    // Owner decision P6 (30 Dec 2026): BLS 2016 — amoxicillin for at least 14 days.
    expect(LYMPHOEDEMA_DEF.infection(attack)).toBe('lymphoedema_attack');
    expect(packStateFor(LYMPHOEDEMA_DEF, attack, 40).infection).toBe('lymphoedema_attack');
    expect(planText(attack)).toMatch(/at least 14 days/);
    expect(planText(attack)).toMatch(/Amoxicillin 500 mg oral TDS \(8-hourly\), At least 14 days/);
    expect(planText(attack)).toMatch(/amoxicillin 500 mg three times daily \(flucloxacillin if Staph\. aureus/);
    expect(planText(attack)).not.toMatch(/Decongestive therapy, intensive phase/);
    const sick = set(attack, 'ly_red', { emergency: ['Sepsis signs (confused, low blood pressure, rigors)'] });
    expect(LYMPHOEDEMA_DEF.infection(sick)).toBe('ssti_iv');
    expect(templateFlags(t, sick).some(f => f.severity === 'urgent' && /sepsis/.test(f.text))).toBe(true);
    const nsti = set(base(), 'ly_red', { emergency: ['Crepitus or rapidly spreading redness / necrosis'] });
    expect(LYMPHOEDEMA_DEF.infection(nsti)).toBe('necrotising');
  });

  it('red flags: DVT, cancer returning, lymphangiosarcoma', () => {
    const a = set(set(base(), 'ly_red', { emergency: ['Sudden new swelling or calf pain (? DVT)', 'New swelling after cancer treatment (? cancer returning)', 'Purple or bruise-like nodules, or a growing lump, on the swollen limb'] }), 'ly_exam', { dvt_scan: 'Not done' });
    const urgent = templateFlags(t, a).filter(f => f.severity === 'urgent').map(f => f.text).join('\n');
    expect(urgent).toMatch(/exclude DVT today/);
    expect(urgent).toMatch(/cancer returning/);
    expect(urgent).toMatch(/Stewart–Treves/);
    const txt = planText(a);
    expect(txt).toMatch(/Venous duplex of the leg to exclude DVT/);
    expect(txt).toMatch(/biopsy of the nodule/);
    expect(txt).toMatch(/Imaging of the draining node basin/);
  });

  it('podoconiosis: shoes and socks; advanced stage points to excisional surgery', () => {
    const a = set(set(base(), 'ly_cause', { limbs: ['Right leg', 'Left leg'], cause: 'Podoconiosis (barefoot on red-clay soil)', exposure: ['Walks barefoot or in open shoes most days', 'Farms or works on red-clay (volcanic) soil'] }),
      'ly_exam', { stage: 'Stage III — elephantiasis (skin changes, folds, warty skin)', abpi: 1.0, abpi_other: 1.1, filaria_test: 'Antigen test negative', skin: ['Mossy foot (podoconiosis nodules)', 'Warty skin (papillomatosis)'] });
    const txt = planText(set(a, 'ly_care', { surgery: 'Not yet decided' }));
    expect(txt).toMatch(/socks and closed shoes every day/);
    expect(txt).toMatch(/Debulking \/ excision for advanced stage/);
    expect(txt).not.toMatch(/do NOT use DEC/);
  });

  it('children: no adult doses; low-pressure compression without an ABPI when pulses are present', () => {
    for (const age of [0, 3, 12, 16]) {
      const tc = buildTemplate('condition_review', 'lymphoedema', { ageYears: age });
      const a = set(set(base(), 'ly_cause', { attacks: 3, cause: 'Primary — congenital (from birth or before 2 years)' }), 'ly_exam', { abpi: undefined });
      const txt = planOf(tc, a);
      expect(txt, `age ${age}`).not.toMatch(/250 mg twice daily|500 mg twice daily|clarithromycin 250|Adults: albendazole|urea 10%|salicylic acid 5%/);
      expect(txt, `age ${age}`).toMatch(/phenoxymethylpenicillin by weight/);
      expect(txt, `age ${age}`).toMatch(/Child: compression at lower pressures/);
      expect(txt, `age ${age}`).toMatch(/associated syndrome \(Milroy/);
      expect(lymphCompressionBand(a, ageProfile(age))).toBe('child_pulses');
    }
    const infant = buildTemplate('condition_review', 'lymphoedema', { ageYears: 0 });
    expect(planOf(infant, base())).toMatch(/Under 1 year: no antifilarial drugs/);
    const three = buildTemplate('condition_review', 'lymphoedema', { ageYears: 3 });
    expect(planOf(three, base())).toMatch(/ivermectin 200 µg\/kg only from 15 kg/);
  });

  it('builds at every age with valid structure: same-section showIf, unique labels, ≥3 differentials, a bundle', () => {
    for (const age of [null, 0, 3, 12, 14, 16, 17, 30, 80]) {
      const p = ageProfile(age);
      const tt = buildTemplate('condition_review', 'lymphoedema', { ageYears: age });
      const own = LYMPHOEDEMA_DEF.sections(p);
      const labels = own.flatMap(s => s.questions.map(q => q.label));
      expect(new Set(labels).size, `labels age ${age}`).toBe(labels.length);
      const full: Answers = {};
      for (const s of tt.sections) {
        const qids = s.questions.map(q => q.id);
        expect(new Set(qids).size).toBe(qids.length);
        full[s.id] = {};
        for (const q of s.questions) {
          if (q.showIf) expect(qids, `${s.id}/${q.id} showIf`).toContain(q.showIf.q);
          for (const rf of q.redFlags || []) expect(q.options).toContain(rf);
          full[s.id][q.id] = q.type === 'number' ? 1 : q.type === 'multiselect' ? [q.options![1] ?? q.options![0]] : q.options ? q.options[q.options.length - 1] : 'x';
        }
      }
      for (const a of [{}, full, base()]) {
        expect(() => { computeScores(tt, a); templateFlags(tt, a); buildPlan(tt, a, []); completeness(tt, a); templateSummary(tt, { ...emptyTemplateData(tt), answers: a, plan: buildPlan(tt, a, []) }); }, `age ${age}`).not.toThrow();
      }
      const diffs = LYMPHOEDEMA_DEF.differentials!(p);
      expect(diffs.length).toBeGreaterThanOrEqual(3);
      expect(diffs.find(d => d.id === 'dvt')?.mustExclude).toBe(true);
      const bundle = LYMPHOEDEMA_DEF.bundle!(p);
      expect(bundle.length).toBeGreaterThan(5);
      for (const b of bundle) {
        expect((b as any).redFlags, b.id).toBeUndefined();
        expect(labels, b.id).not.toContain(b.label);
      }
      expect(tt.references.length).toBeGreaterThan(2);
    }
  });
});
