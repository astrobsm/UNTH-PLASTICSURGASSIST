/** Congenital anomaly pre-op / post-op / follow-up templates. */
import { describe, expect, it } from 'vitest';
import { buildTemplate, templateFlags } from '../clinical/templates/engine';
import { PROCEDURES, searchProcedures } from '../clinical/templates/procedures';

const ids = (term: string) => searchProcedures(term).map((p) => p.id);
const flags = (kind: any, id: string, answers: any) => templateFlags(buildTemplate(kind, id), answers).map((f) => f.text);

describe('congenital templates', () => {
  it('are listed and found by the words clinicians type', () => {
    expect(ids('macro')).toContain('macrodactyly');
    expect(ids('syndactyly')).toContain('syndactyly');
    expect(ids('webbed')).toContain('syndactyly');
    expect(ids('extra finger')).toContain('polydactyly');
    expect(ids('amniotic')).toContain('constriction_ring');
    expect(ids('pollicisation')).toContain('radial_deficiency');
    expect(ids('hemangioma')).toContain('vascular_anomaly');
    expect(ids('bat ears')).toContain('otoplasty');
    expect(ids('microtia')).toContain('microtia');
    expect(ids('giant naevus')).toContain('cmn');
    expect(ids('preauricular')).toContain('congenital_sinus_cyst');
    // "congenital" lists every congenital module, including the existing cleft and hypospadias ones.
    for (const id of ['cleft_lip', 'cleft_palate', 'hypospadias', 'syndactyly', 'polydactyly', 'macrodactyly', 'vascular_anomaly', 'cmn'])
      expect(ids('congenital')).toContain(id);
  });

  it('every congenital pre-op asks the paediatric basics (except otoplasty, which asks age in years)', () => {
    for (const p of PROCEDURES.filter((x) => x.group.startsWith('Congenital') && x.id !== 'otoplasty')) {
      const qids = p.preop.map((q) => q.id);
      for (const q of ['age_mo', 'weight_kg', 'urti', 'assoc', 'consent_by']) expect(qids, `${p.id}: ${q}`).toContain(q);
    }
  });

  it('radial deficiency: low platelets, Fanconi and a missing echo are flagged before surgery', () => {
    const f = flags('preop_review', 'radial_deficiency', { procedure: { fbc: 'Low platelets', breakage: 'Positive', echo: 'Not done' } });
    expect(f.some((t) => /platelets/i.test(t))).toBe(true);
    expect(f.some((t) => /Fanconi/.test(t))).toBe(true);
    expect(f.some((t) => /Echocardiogram not done/.test(t))).toBe(true);
  });

  it('a threatened circulation distal to a constriction ring is urgent', () => {
    expect(flags('preop_review', 'constriction_ring', { procedure: { distal: 'Circulation threatened' } }).join()).toMatch(/urgent release/);
  });

  it('a child in a hand dressing with pale fingertips raises an urgent flag', () => {
    for (const id of ['syndactyly', 'polydactyly', 'macrodactyly']) {
      expect(flags('postop_review', id, { monitor: { tips: 'Pale / dusky / cold' } }).join(), id).toMatch(/Fingertip perfusion compromised/);
    }
  });

  it('naevus with many satellites asks for MRI; a midline nasal dermoid without MRI is flagged', () => {
    expect(flags('preop_review', 'cmn', { procedure: { satellites: '> 20' } }).join()).toMatch(/MRI brain and spine/);
    expect(flags('preop_review', 'congenital_sinus_cyst', { procedure: { lesion: 'Midline nasal dermoid', imaging_c: 'Not needed' } }).join()).toMatch(/intracranial/);
  });

  it('venous malformation coagulopathy and otoplasty haematoma pain are flagged', () => {
    expect(flags('preop_review', 'vascular_anomaly', { procedure: { coag: 'Raised D-dimer / low fibrinogen' } }).join()).toMatch(/LMWH/);
    expect(flags('postop_review', 'otoplasty', { monitor: { pain_ear: 'Severe or one-sided pain' } }).join()).toMatch(/haematoma/);
  });
});
