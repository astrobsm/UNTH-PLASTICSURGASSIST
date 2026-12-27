import { beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';

const saveOrQueue = vi.fn();
vi.mock('../services/apiClient', () => ({ apiClient: { saveOrQueue: (...a: any[]) => saveOrQueue(...a) } }));

import { loadPdfLibrary } from '../utils/pdfUtils';
import { buildPlan, buildTemplate, completeness, emptyTemplateData, templateNarrative, templateSummary } from '../clinical/templates/engine';
import { PROCEDURES } from '../clinical/templates/procedures';
import { REVIEW_KINDS, type TemplateData } from '../clinical/templates/types';
import { SCD_ULCER_ID } from '../clinical/templates/scdUlcerReview';
import { buildTemplatePdf } from '../clinical/templates/pdf';
import {
  NUMBER_TESTS, SELECT_TESTS, canMarkNotAvailable, collectRequests, fieldStatus, requestableFor, statusSummary,
} from '../clinical/templates/fieldRequests';
import { createReviewRequests } from '../services/reviewRequestService';
import { CONDITIONS } from '../clinical/conditions';

beforeAll(async () => { await loadPdfLibrary(); });

const scd = () => buildTemplate('wound_review', SCD_ULCER_ID, { ageYears: 30 });
const withData = (t: ReturnType<typeof scd>, patch: Partial<TemplateData>): TemplateData => {
  const d = { ...emptyTemplateData(t, 30), ...patch };
  return { ...d, plan: buildPlan(t, d.answers, []) };
};

describe('Not available / Request on review value fields', () => {
  it('every mapped test still exists in some template (a renamed field would lose its Request button)', () => {
    const selects = new Set<string>();
    const numbers = new Set<string>();
    const all = [buildTemplate('wound_review', null), scd()];
    for (const age of [4, 12, 40]) for (const p of PROCEDURES) for (const k of REVIEW_KINDS.map(x => x.kind).filter(k => k !== 'wound_review' && k !== 'condition_review')) all.push(buildTemplate(k, p.id, { ageYears: age }));
    for (const age of [4, 12, 40]) for (const c of CONDITIONS) all.push(buildTemplate('condition_review', c.id, { ageYears: age }));
    for (const t of all) for (const s of t.sections) for (const q of s.questions) {
      if (q.type === 'select') selects.add(`${q.id}|${q.label}`);
      if (q.type === 'number') numbers.add(q.id);
    }
    for (const k of Object.keys(SELECT_TESTS)) expect(selects, k).toContain(k);
    for (const k of Object.keys(NUMBER_TESTS)) expect(numbers, k).toContain(k);
  });

  it('labs get Request; bedside measures get Not available only; history fields get neither', () => {
    const q = (id: string, label: string, type: any = 'number') => ({ id, label, type });
    expect(requestableFor(q('albumin', 'Serum albumin'))?.test).toBe('Serum albumin');
    expect(requestableFor(q('hb', 'Haemoglobin'))?.category).toBe('hematology');
    expect(requestableFor(q('glucose', 'Capillary glucose (range today)'))).toBeNull();
    expect(requestableFor(q('abpi', 'ABPI (affected limb)'))).toBeNull();
    expect(canMarkNotAvailable(q('abpi', 'ABPI (affected limb)'))).toBe(true);
    expect(canMarkNotAvailable(q('baseline_hb', 'Usual (steady-state) haemoglobin'))).toBe(true);
    expect(requestableFor(q('baseline_hb', 'Usual (steady-state) haemoglobin'))).toBeNull();
    expect(canMarkNotAvailable(q('next_weeks', 'Review again in'))).toBe(false);
    expect(requestableFor(q('xray', 'X-ray of the limb', 'select'))?.type).toBe('imaging');
  });

  it('collects one request per test, keeps the fields that asked, and drops a request once a result is typed', () => {
    const t = scd();
    const d = withData(t, {
      answers: { scd_tests: { xray: 'Not done' } },
      fieldStatus: { 'scd_tests.creat': 'requested', 'scd_tests.egfr': 'requested', 'scd_tests.albumin_x': 'requested', 'scd_tests.xray': 'requested', 'scd_tests.crp': 'na' },
      requestPriority: { 'Urea, electrolytes and creatinine': 'urgent' },
    });
    const r = collectRequests(t, d);
    expect(r.map(x => x.test)).toEqual(['Urea, electrolytes and creatinine', 'X-ray of the affected limb']);
    expect(r[0].fields).toEqual(['Creatinine', 'eGFR']);
    expect(r[0].priority).toBe('urgent');
    expect(r[0].keys).toEqual(['scd_tests.creat', 'scd_tests.egfr']);

    // A result arrives: the creatinine field no longer counts as requested; eGFR still does.
    const d2 = { ...d, answers: { scd_tests: { xray: 'Normal', creat: 80 } } };
    expect(collectRequests(t, d2).map(x => x.fields)).toEqual([['eGFR']]);
    const creatQ = t.sections.find(s => s.id === 'scd_tests')!.questions.find(q => q.id === 'creat')!;
    expect(fieldStatus(creatQ, 'scd_tests', 80, d.fieldStatus)).toBeUndefined();
  });

  it('a required field marked Not available is documented; the note and summary say so', () => {
    const t = scd();
    const base = completeness(t, {}).missing.map(m => m.label);
    expect(base).toContain('Temperature');
    const d = withData(t, { fieldStatus: { 'scd_redflags.temp': 'na', 'scd_tests.hb': 'requested' } });
    expect(completeness(t, d.answers, d.fieldStatus).missing.map(m => m.label)).not.toContain('Temperature');
    expect(statusSummary(t, d)).toEqual({ notAvailable: ['Temperature'], requested: ['Haemoglobin'] });
    const note = templateNarrative(t, d, { patientLabel: 'Test Patient', author: 'Dr Test' });
    expect(note).toContain('Requested (result awaited): Haemoglobin');
    expect(note).toContain('Not available: Temperature');
    expect(templateSummary(t, d).requested_tests).toEqual(['Full blood count (FBC)']);
    // The answers themselves are untouched — no value is invented.
    expect(d.answers.scd_redflags?.temp).toBeUndefined();
    expect(() => buildTemplatePdf(t, d, { patientName: 'Test Patient', author: 'Dr Test' } as any)).not.toThrow();
  });
});

describe('creating the requested tests', () => {
  beforeEach(() => saveOrQueue.mockReset());

  it('makes one lab order per new test, skips tests already sent, and reports what failed', async () => {
    saveOrQueue
      .mockResolvedValueOnce({ labOrder: { id: 41 } })
      .mockResolvedValueOnce({ _queued: true })
      .mockRejectedValueOnce(Object.assign(new Error('[HTTP 403] Not allowed'), { status: 403 }));
    const reqs = [
      { test: 'Serum albumin', category: 'liver_function', type: 'lab' as const, priority: 'routine' as const, fields: ['Serum albumin'] },
      { test: 'Full blood count (FBC)', category: 'hematology', type: 'lab' as const, priority: 'urgent' as const, fields: ['Haemoglobin'], orderId: 7 },
      { test: 'Foot X-ray', category: 'imaging', type: 'imaging' as const, priority: 'routine' as const, fields: ['Foot X-ray'] },
      { test: 'CD4 count', category: 'immunology', type: 'lab' as const, priority: 'routine' as const, fields: ['CD4 count'] },
    ];
    const r = await createReviewRequests('12', reqs, 'Pre-operative review', 'Fasting sample');
    expect(saveOrQueue).toHaveBeenCalledTimes(3);
    expect(saveOrQueue.mock.calls[0]).toEqual(['/lab-orders', {
      patient_id: '12', test_type: 'liver_function', test_name: 'Serum albumin', priority: 'routine', status: 'pending',
      clinical_notes: 'Pre-operative review: Serum albumin — Fasting sample',
    }]);
    expect(r.orders).toEqual({ 'Serum albumin': 41, 'Foot X-ray': 'queued' });
    expect(r.failed).toEqual([{ test: 'CD4 count', error: 'Not allowed' }]);
  });
});
