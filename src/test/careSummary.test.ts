import { describe, expect, it } from 'vitest';
import { buildTemplate, emptyTemplateData, buildPlan } from '../clinical/templates/engine';
import { careSummary, summaryNarrative, PRESSURE_CARE } from '../clinical/templates/careSummary';
import { buildDressingPlan, detectPhase, protocolContext, protocolMaterials, dressingPlanText } from '../clinical/wound/phaseProtocol';
import { CLEANSER, HERA_GEL, HONEY_GAUZE } from '../clinical/wound/unitFormulary';
import { syncDiabeticPack, reviewFacts } from '../clinical/templates/reviewMedicines';
import type { Answers, TemplateData } from '../clinical/templates/types';

const bed = (granulation: number, slough = 0, necrosis = 0, extra: Record<string, any> = {}) => ({ bed: { granulation, slough, necrosis, exudate_amt: 'Light', edge: 'Advancing / attached', ...extra } });

describe('wound phase', () => {
  it('reads the phase from granulation', () => {
    expect(detectPhase(bed(0, 40, 60)).phase).toBe('extension');
    expect(detectPhase(bed(30, 70)).phase).toBe('transition');
    expect(detectPhase(bed(41, 59)).phase).toBe('repair');
    expect(detectPhase(bed(90)).phase).toBe('repair');
  });
  it('a wound getting worse is in extension whatever the granulation', () => {
    expect(detectPhase({ ...bed(60), wound_hx: { trajectory: 'Deteriorating' } }).phase).toBe('extension');
    expect(detectPhase({ ...bed(60), measure: { area: 20, prev_area: 12 } }).phase).toBe('extension');
    expect(detectPhase({ ...bed(60), infection: { spreading: ['Lymphangitis'] } }).phase).toBe('extension');
    expect(detectPhase({ ...bed(60), infection: { spreading: ['None'] } }).phase).toBe('repair');
    // Diabetic foot: IWGDF section and red flags.
    expect(detectPhase({ ...bed(60), dfu_inf: { erythema: 'More than 2 cm from the edge' } }).phase).toBe('extension');
    expect(detectPhase({ ...bed(60), dfu_inf: { erythema: '0.5–2 cm from the edge', deep: ['None'] } }).phase).toBe('repair');
    expect(detectPhase({ ...bed(60), dfu_red: { emergency: ['Wet gangrene'] } }).phase).toBe('extension');
    expect(detectPhase({ ...bed(60), pi_red: { emergency: ['None'] } }).phase).toBe('repair');
  });
  it('a callused edge or a static chronic wound is indolent', () => {
    expect(detectPhase(bed(50, 0, 0, { edge: 'Callused' })).phase).toBe('indolent');
    expect(detectPhase({ ...bed(30), wound_hx: { trajectory: 'Static', duration_wk: 10 } }).phase).toBe('indolent');
    expect(detectPhase({ ...bed(30), dfu_ulcer: { duration_wk: 8 }, measure: { area: 10, prev_area: 10.4 } }).phase).toBe('indolent');
    // Static but only 2 weeks old: still transition.
    expect(detectPhase({ ...bed(30), wound_hx: { trajectory: 'Static', duration_wk: 2 } }).phase).toBe('transition');
  });
  it('waits for the bed to be scored', () => {
    expect(detectPhase({}).phase).toBeNull();
    expect(buildDressingPlan({})).toBeNull();
  });
  it('builds the unit protocol with its products and frequency', () => {
    const ext = buildDressingPlan(bed(0, 50, 50))!;
    expect(ext.frequency).toBe('Daily');
    expect(ext.steps.join('\n')).toContain(CLEANSER);
    expect(ext.steps.join('\n')).toContain(HERA_GEL);
    expect(ext.steps.join('\n')).toContain(HONEY_GAUZE);
    const rep = buildDressingPlan(bed(80))!;
    expect(rep.frequency).toBe('Alternate days');
    expect(rep.steps.join('\n')).not.toContain(HERA_GEL);
    const ind = buildDressingPlan(bed(50, 0, 0, { edge: 'Callused' }))!;
    expect(ind.steps.join('\n')).toMatch(/biopsy the edge/);
    expect(dressingPlanText(ind)[0]).toMatch(/draft, awaiting consultant sign-off/);
  });
  it('no sharp debridement on an ischaemic diabetic foot', () => {
    const a: Answers = { ...bed(0, 30, 70), dfu_perf: { dp: 'Absent', pt: 'Absent' } };
    expect(protocolContext(a).noSharpDebridement).toBe(true);
    expect(buildDressingPlan(a)!.steps.join('\n')).toMatch(/Do NOT sharp-debride/);
    expect(protocolMaterials('extension', protocolContext(a)).find(m => m.name === 'Surgical blade')!.include).toBe(false);
  });
  it('scales the materials with the number of changes', () => {
    const c = protocolContext(bed(0, 50, 50));
    const daily = protocolMaterials('extension', c, 7);
    expect(daily.find(m => m.name === HONEY_GAUZE)!.qty).toBe(7);
    const alt = protocolMaterials('repair', protocolContext(bed(80)), 14);
    expect(alt.find(m => m.name === HONEY_GAUZE)!.qty).toBe(8);
    expect(alt.find(m => m.name === CLEANSER)!.qty).toBe(2);
    expect(alt.find(m => m.name === HERA_GEL)!.include).toBe(false);
    expect(daily.some(m => /crepe bandage/i.test(m.name))).toBe(true);
  });
});

function review(kind: any, proc: string | null, answers: Answers, extra: Partial<TemplateData> = {}) {
  const t = buildTemplate(kind, proc);
  const d = { ...emptyTemplateData(t, 45), answers, ...extra } as TemplateData;
  d.plan = buildPlan(t, answers, []);
  return { t, d };
}

describe('structured summary', () => {
  it('lists the sections in the owner\'s order, without references', () => {
    const { t, d } = review('wound_review', null, {
      wound_hx: { aetiology: 'Traumatic', site: 'Left leg', duration_wk: 3, trajectory: 'Improving' },
      measure: { length: 4, width: 3, depth: 0.5, area: 12 },
      ...bed(30, 70),
      healing: { factors: ['Diabetes mellitus'] },
    });
    d.medications = syncDiabeticPack([], reviewFacts(t, d.answers));
    const s = careSummary(t, d);
    expect(s.sections.map(x => x.id)).toEqual(['complaint', 'findings', 'diagnosis', 'investigations', 'medicines', 'nutrition', 'vte', 'pressure', 'dressing', 'plan']);
    expect(s.sections[0].lines[0]).toMatch(/Left leg/);
    expect(s.sections.find(x => x.id === 'findings')!.lines.join('\n')).toMatch(/granulation 30%/);
    expect(s.sections.find(x => x.id === 'medicines')!.lines.join('\n')).toMatch(/Pentoxifylline 400 mg/);
    expect(s.dressing!.phase).toBe('transition');
    expect(s.dressingApproved).toBe(false);
    const text = summaryNarrative(t, d, { patientLabel: 'Test Patient · H1', author: 'Dr Test' });
    expect(text).not.toMatch(/Basis:/);
    expect(text).toMatch(/DRESSING PROTOCOL \(SUGGESTED — NOT YET APPROVED\)/);
    expect(text).toMatch(/PRESSURE INJURY CARE PLAN/);
  });
  it('uses the reviewer\'s approved dressing plan', () => {
    const answers = { ...bed(80) };
    const plan = { ...buildDressingPlan(answers)!, approvedAt: '2026-12-27T10:00:00Z', approvedBy: 'Dr Test', steps: ['Custom step'] };
    const { t, d } = review('wound_review', null, answers, { dressing: plan });
    const s = careSummary(t, d);
    expect(s.dressingApproved).toBe(true);
    expect(s.sections.find(x => x.id === 'dressing')!.title).toBe('Dressing protocol');
    expect(s.sections.find(x => x.id === 'dressing')!.lines).toContain('1. Custom step');
  });
  it('pressure injury review always carries the pressure care bundle', () => {
    const { t, d } = review('condition_review', 'pressure_injury', { ...bed(50) });
    const s = careSummary(t, d);
    expect(s.sections.find(x => x.id === 'pressure')!.lines).toEqual(expect.arrayContaining(PRESSURE_CARE));
  });
  it('a pre-op review has no dressing section and names the procedure', () => {
    const { t, d } = review('preop_review', 'stsg', { indication: { diagnosis: 'Burn contracture', procedure_planned: 'STSG' } });
    const s = careSummary(t, d);
    expect(s.sections.some(x => x.id === 'dressing')).toBe(false);
    expect(s.sections.find(x => x.id === 'diagnosis')!.lines[0]).toBe('Burn contracture');
    expect(s.sections.find(x => x.id === 'vte')!.lines[0]).toMatch(/Caprini not scored/);
  });
  it('nutrition targets come from the engine once a weight is recorded', () => {
    const { t, d } = review('wound_review', null, { ...bed(50), nutrition: { sex: 'Female', wh_measured: 'Measured / known', weight: 60, height: 160 } });
    const s = careSummary(t, d);
    expect(s.sections.find(x => x.id === 'nutrition')!.lines[0]).toMatch(/kcal and protein \d+ g a day/);
    expect(s.mealOptions).not.toBeNull();
  });
});
