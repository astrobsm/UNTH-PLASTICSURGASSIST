/**
 * Every condition review leaves nothing missed: a head-to-toe screen, the
 * differentials marked, and a treatment checklist — open items become alerts
 * and plan lines. Fictional answers only.
 */
import { describe, it, expect } from 'vitest';
import { CONDITIONS, CONDITION_BY_ID } from '../clinical/conditions';
import { buildTemplate, templateFlags } from '../clinical/templates/engine';
import { buildPlan } from '../clinical/templates/engine';
import { careSummary } from '../clinical/templates/careSummary';
import type { TemplateData } from '../clinical/templates/types';

const tpl = (id: string, ageYears = 45) => buildTemplate('condition_review', id, { ageYears });

describe('complete assessment in every condition review', () => {
  it('every condition has differentials, a checklist, and the shared sections in order', () => {
    for (const c of CONDITIONS) {
      for (const age of [45, 6]) {
        const t = tpl(c.id, age);
        const ids = t.sections.map(s => s.id);
        expect(ids[1], c.id).toBe('complete');
        expect(ids, c.id).toContain('bundle');
        expect(ids.indexOf('bundle'), c.id).toBeLessThan(ids.indexOf('vte'));
        expect(c.differentials?.({ ageYears: age, minor: age < 18, under16: age < 16, under13: age < 13 }).length, c.id).toBeGreaterThan(2);
        const complete = t.sections[1];
        expect(complete.questions.find(q => q.id === 'general')?.required).toBe(true);
        // A child's screen asks about growth and development.
        expect(complete.questions.find(q => q.id === 'general')!.options!.some(o => /growing/.test(o))).toBe(age < 18);
      }
    }
  });

  it('an open differential becomes an alert and an investigation line; excluded ones reach the summary', () => {
    const t = tpl('hand_infection');
    const a = {
      complete: { general: ['None — general examination normal'], systems: ['Respiratory'], dd_nsti: 'Excluded', dd_septic_joint: 'Still possible — work up', dd_gout: 'Excluded' },
      bundle: { tetanus: 'Not yet', mark: 'Done' },
    };
    const flags = templateFlags(t, a).map(f => f.text);
    expect(flags).toContain('Not yet excluded: Septic arthritis (fight bite over a knuckle) — X-ray, surgical exploration and washout of the joint');
    expect(flags.some(f => f.startsWith('Not yet excluded: Necrotising'))).toBe(false);
    expect(flags.some(f => f.startsWith('Not yet done: Tetanus'))).toBe(true);
    expect(flags.some(f => f.startsWith('Abnormal systems review'))).toBe(true);
    const plan = buildPlan(t, a as any).map(l => l.text);
    expect(plan).toContain('X-ray, surgical exploration and washout of the joint — to exclude septic arthritis (fight bite over a knuckle)');
    expect(plan.some(p => p.startsWith('Abnormal systems (respiratory)'))).toBe(true);

    const data: TemplateData = { version: 1, templateId: t.id, kind: t.kind, procedureId: t.procedureId, answers: a, plan: buildPlan(t, a as any), ageYears: 45 } as any;
    const findings = careSummary(t, data).sections.find(s => s.id === 'findings')!.lines.join('\n');
    expect(findings).toContain('General examination: normal');
    expect(findings).toContain('Systems review: respiratory');
    expect(findings).toContain('Excluded: Necrotising fasciitis; Gout or pseudogout');
  });

  it('a must-exclude differential left "not assessed" is urgent; a checklist item that does not apply stays quiet', () => {
    const t = tpl('pressure_injury');
    expect(templateFlags(t, { complete: { dd_masd: 'Not assessed' } }).some(f => /Moisture/.test(f.text))).toBe(false); // not must-exclude
    const dfu = tpl('dfu');
    const f = templateFlags(dfu, { complete: { dd_nsti: 'Not assessed' } }).find(x => /Necrotising/.test(x.text));
    expect(f?.severity).toBe('urgent');
    // Incident report applies only to a hospital-acquired injury.
    expect(templateFlags(t, { bundle: { incident: 'Not yet' }, pi_pt: { acquired: 'At home / in the community' } }).some(x => /Incident report/.test(x.text))).toBe(false);
    expect(templateFlags(t, { bundle: { incident: 'Not yet' }, pi_pt: { acquired: 'In this hospital' } }).some(x => /Incident report/.test(x.text))).toBe(true);
    expect(CONDITION_BY_ID.dfu.bundle!({ ageYears: 50, minor: false, under16: false, under13: false }).length).toBeGreaterThan(5);
  });
});
