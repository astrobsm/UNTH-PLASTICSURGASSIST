/**
 * Open spina bifida, vaginal atresia, scalp tumour and albinism skin cancer
 * reviews. Fictional answers only.
 */
import { describe, it, expect } from 'vitest';
import { CONDITION_BY_ID, CONDITIONS } from '../clinical/conditions';
import { ambulationOutlook } from '../clinical/conditions/spinaBifida';
import { marginAdvice, tumourStage } from '../clinical/conditions/skinTumourShared';
import { scalpReconSuggestion } from '../clinical/conditions/scalpTumour';
import { sunGaps } from '../clinical/conditions/albinismSkinCancer';
import { buildPlan, buildTemplate, templateFlags } from '../clinical/templates/engine';

describe('Open spina bifida', () => {
  it('walking outlook by level, and urgent closure alerts', () => {
    expect(ambulationOutlook('Sacral')).toMatch(/community walking/);
    expect(ambulationOutlook('Thoracic')).toMatch(/wheelchair/);
    const t = buildTemplate('condition_review', 'spina_bifida', { ageYears: 0 });
    const a = {
      sb_red: { age_days: 3, weight: 3.1, temp: 36.8, emergency: ['Sac leaking CSF or ruptured'] },
      sb_lesion: { type: 'Myelomeningocele (open, neural placode)', level: 'Lower lumbar (L4–L5)', sac: 'Leaking CSF', hours: 60 },
      sb_neuro: { us_head: 'Ventriculomegaly', bladder: 'Distended / retention' },
      sb_care: { latex: 'Not yet' },
    };
    const f = templateFlags(t, a).map(x => x.text);
    expect(f.some(x => x.startsWith('Leaking or ruptured sac'))).toBe(true);
    expect(f.some(x => x.startsWith('Open defect more than 48 hours'))).toBe(true);
    expect(f.some(x => x.startsWith('Possible hydrocephalus'))).toBe(true);
    expect(f.some(x => x.startsWith('Latex precautions not yet'))).toBe(true);
    expect(f.some(x => x.startsWith('Urinary retention'))).toBe(true);
    expect(CONDITION_BY_ID.spina_bifida.diagnosis(a)).toBe('Myelomeningocele — lower lumbar; leaking / ruptured sac; 60 h since birth, not yet closed; hydrocephalus');
    expect(CONDITION_BY_ID.spina_bifida.infection(a)).toBe('ssti_iv');
  });
});

describe('Vaginal atresia', () => {
  it('haematocolpos, AIS check, MRKH plan', () => {
    const t = buildTemplate('condition_review', 'vaginal_atresia', { ageYears: 16 });
    const a = {
      va_red: { temp: 37, emergency: ['None'], chaperone: 'Yes' },
      va_hx: { cause: 'Congenital — MRKH (vaginal and uterine agenesis)', menses: 'Not started', mood: 'Distressed / low mood' },
      va_ex: { pubic_hair: 'Absent or scant', external: 'Normal female', length: 2, level: 'Upper third / cervix not felt' },
      va_inv: { uterus: 'Absent', kidneys: 'Not done' },
    };
    const f = templateFlags(t, a).map(x => x.text);
    expect(f.some(x => x.startsWith('No uterus with absent or scant pubic hair'))).toBe(true);
    expect(f.some(x => x.startsWith('MRKH — renal ultrasound'))).toBe(true);
    expect(f.some(x => x.startsWith('Distress'))).toBe(true);
    const plan = buildPlan(t, a).map(l => l.text);
    expect(plan.some(p => p.startsWith('MRKH: vaginal dilator therapy is first line'))).toBe(true);
    expect(plan.some(p => p.startsWith('Karyotype and hormones'))).toBe(true);
    expect(CONDITION_BY_ID.vaginal_atresia.diagnosis(a)).toBe('MRKH (vaginal and uterine agenesis) (congenital); upper third / cervix not felt level; vaginal length 2 cm');
    const hc = { ...a, va_hx: { ...a.va_hx, cause: 'Congenital — transverse vaginal septum' }, va_inv: { uterus: 'Present — distended with blood (haematometra / haematocolpos)' } };
    expect(templateFlags(t, hc).some(x => x.text.startsWith('Obstructed menstrual flow'))).toBe(true);
  });
});

describe('Skin tumours (shared staging)', () => {
  it('stages a cSCC through the AJCC engine and gives margins', () => {
    const a = { st_tumour: { histology: 'Squamous cell carcinoma', basis: 'Clinical', size: 4.5, bone: 'Not involved', nodes: 'Single node up to 3 cm', distant: 'None known', deep: 'No', pni: 'No' } };
    const s = tumourStage(a, 'st_tumour')!;
    expect(s.T).toBe('T3');
    expect(s.N).toBe('N1');
    expect(s.stageGroup).toBe('III');
    expect(marginAdvice(a, 'st_tumour', true)).toMatch(/at least 6 mm/);
    expect(marginAdvice({ st_tumour: { histology: 'Melanoma', breslow: 1.5 } }, 'st_tumour', false)).toMatch(/1–2 cm margin; discuss sentinel node biopsy \(Breslow over 0.8 mm\)/);
    expect(tumourStage({ st_tumour: { histology: 'Benign (cyst, lipoma, pilomatrixoma)' } }, 'st_tumour')).toBeNull();
  });

  it('scalp: reconstruction ladder and the diagnosis', () => {
    expect(scalpReconSuggestion({ st_recon: { layer: 'Galea', defect_l: 2 } })).toMatch(/^Primary closure/);
    expect(scalpReconSuggestion({ st_recon: { layer: 'Full-thickness skull / dura', defect_l: 8 } })).toMatch(/^Cranioplasty/);
    expect(scalpReconSuggestion({ st_recon: { layer: 'Galea', defect_l: 5 }, st_hx: { prior_rt: 'Yes' } })).toMatch(/outside the radiotherapy field/);
    const t = buildTemplate('condition_review', 'scalp_tumour', { ageYears: 62 });
    const a = {
      st_hx: { recurrent: 'No', prior_rt: 'No', risks: ['Burn scar / chronic ulcer (Marjolin)'] },
      st_tumour: { site: 'Vertex', histology: 'Squamous cell carcinoma', basis: 'Clinical', size: 5, bone: 'Not involved', nodes: 'None palpable', distant: 'None known', margins: 'Not excised yet' },
      st_recon: { layer: 'Periosteum / pericranium', imaging: 'Not done', defect_l: 7 },
    };
    expect(templateFlags(t, a).some(x => x.text.startsWith('Chronic scar / ulcer origin'))).toBe(true);
    expect(CONDITION_BY_ID.scalp_tumour.diagnosis(a)).toBe('Squamous cell carcinoma of the scalp — vertex, 5 cm; cT3 cN0 M0 — Stage III; involving periosteum / pericranium');
    expect(buildPlan(t, a).some(l => l.text.startsWith('CT skull (bone windows)'))).toBe(true);
  });

  it('albinism: sun-protection gaps, field damage, several lesions', () => {
    expect(sunGaps({ al_pt: { sun: ['Wide-brimmed hat'] } })).toHaveLength(4);
    const t = buildTemplate('condition_review', 'albinism_skin_cancer', { ageYears: 30 });
    const a = {
      al_pt: { sun: ['None'], vision: 'Low vision — no aids', social: ['Fear for personal safety'] },
      al_skin: { full_exam: 'Yes', count: 4, ak: 'Many (field change)' },
      al_tumour: { site: 'Head and neck', histology: 'Squamous cell carcinoma', basis: 'Clinical', size: 1.5, bone: 'Not involved', nodes: 'None palpable', distant: 'None known' },
    };
    const f = templateFlags(t, a).map(x => x.text);
    for (const s of ['Several suspicious lesions', 'Field sun damage', 'Poor sun protection', 'Fear for personal safety', 'Low vision without aids']) expect(f.some(x => x.startsWith(s))).toBe(true);
    expect(CONDITION_BY_ID.albinism_skin_cancer.diagnosis(a)).toBe('Squamous cell carcinoma — head and neck, in oculocutaneous albinism; cT1 cN0 M0 — Stage I; 4 suspicious lesions; field actinic damage');
    expect(buildPlan(t, a).some(l => l.text.startsWith('Field treatment of actinic keratoses'))).toBe(true);
  });

  it('all 18 reviews are in the Quick Actions list, each with differentials and a checklist', () => {
    expect(CONDITIONS).toHaveLength(18);
    for (const c of CONDITIONS) {
      expect(c.differentials, c.id).toBeTruthy();
      expect(c.bundle, c.id).toBeTruthy();
    }
  });
});
