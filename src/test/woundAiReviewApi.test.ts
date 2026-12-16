// @vitest-environment node
/**
 * Claude's review of wound photographs (POST /clinical-encounters?action=wound_ai_review):
 * the governance switch is honoured, only bounded image data URLs are sent,
 * names and numbers never leave (age and sex are added from the record), the
 * answer is coerced to the shape the editor uses, and every request is audited.
 */
import { describe, it, expect, vi, beforeEach } from 'vitest';

let aiAllowed = true;
let modelOut: any = {};
let modelError: any = null;
const sent: any[] = [];
const audits: any[] = [];
vi.mock('../../api/_lib/auth.js', () => ({ cors: () => false, authenticateRequest: (req: any) => (req.headers.role ? { authenticated: true, user: { id: 1, role: req.headers.role } } : { authenticated: false, error: 'no' }) }));
vi.mock('../../api/_lib/governance.js', () => ({ externalAiAllowed: async () => aiAllowed }));
vi.mock('../../api/_lib/claude.js', () => ({
  getAIKey: () => 'k', AI_MODEL: 'claude-opus-5-5',
  AIError: class extends Error { status: number; constructor(m: string, s = 0) { super(m); this.status = s; } },
  chatJSON: vi.fn(async (params: any, opts: any) => { sent.push({ params, opts }); if (modelError) throw modelError; return modelOut; }),
}));
vi.mock('../../api/_lib/deidentify.js', () => ({
  identifiersForPatient: async () => ['Testname Patient', 'PT-123'],
  deidentifyText: (t: string, ids: string[]) => ids.reduce((s, id) => s.split(id).join('[REDACTED]'), t),
}));
vi.mock('../../api/_lib/db.js', () => ({ query: vi.fn(async () => ({ rows: [{ date_of_birth: '2016-03-01', gender: 'female' }] })) }));
vi.mock('../../api/_lib/clinicalRecords.js', () => ({ auditClinical: vi.fn(async (_u: any, e: any) => { audits.push(e); }) }));
vi.mock('../../api/_lib/clinicalEncounters.js', () => ({
  ensureEncounterTables: async () => {}, listForPatient: async () => ({}), getEncounter: async () => null, saveEncounter: async () => ({}),
  submitEncounter: async () => ({}), markEncounterInError: async () => ({}), updateTracked: async () => ({}), canSign: async () => false,
  AI_SYSTEM_PROMPT: '', normaliseAiSuggestions: (x: any) => x,
}));

import handler from '../../api/clinical-encounters.js';
import { PLAN_DOMAINS, ageFrom, checkImages, normaliseWoundReview, MAX_IMAGES, WOUND_AI_SYSTEM_PROMPT } from '../../api/_lib/woundAiReview.js';
import { PLAN_DOMAINS as TEMPLATE_DOMAINS } from '../clinical/templates/types';

const IMG = 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAEBAQ==';
const res = () => ({ statusCode: 200, body: null as any, status(c: number) { this.statusCode = c; return this; }, json(b: any) { this.body = b; return this; } }) as any;
const req = (role: string | null, body: any) => ({ method: 'POST', url: '/api/clinical-encounters?action=wound_ai_review', headers: { host: 'x', ...(role ? { role } : {}) }, body });
const call = async (body: any, role: string | null = 'house_officer') => { const r = res(); await handler(req(role, body) as any, r); return r; };

beforeEach(() => { aiAllowed = true; modelOut = {}; modelError = null; sent.length = 0; audits.length = 0; });

describe('wound AI review — input and output', () => {
  it('the server’s plan domains match the templated reviews', () => {
    expect(PLAN_DOMAINS).toEqual([...TEMPLATE_DOMAINS]);
  });

  it('accepts only bounded image data URLs', () => {
    expect(checkImages([]).error).toBeTruthy();
    expect(checkImages(['https://example.org/x.jpg']).error).toMatch(/JPEG, PNG or WebP/);
    expect(checkImages(['data:image/svg+xml;base64,PHN2Zz4=']).error).toBeTruthy();
    expect(checkImages(Array(MAX_IMAGES + 1).fill(IMG)).error).toMatch(/At most/);
    expect(checkImages([`data:image/jpeg;base64,${'A'.repeat(2_100_000)}`]).error).toMatch(/too large/);
    expect(checkImages([{ data_url: IMG, captured_at: '2026-12-01T10:00:00Z', label: '4.2 cm²' }]).images).toEqual([{ url: IMG, taken: '2026-12-01', label: '4.2 cm²' }]);
  });

  it('coerces any answer into the editor’s shape', () => {
    const n = normaliseWoundReview('nonsense');
    expect(n.differential_diagnosis).toEqual([]);
    expect(n.plan).toEqual([]);
    expect(n.characteristics.tissue).toEqual({ granulation_pct: null, slough_pct: null, necrotic_pct: null, epithelial_pct: null, foreign_body_pct: null });
    expect(n.characteristics.foreign_body).toBe('');
    expect(n.progress).toBeNull();
    const m = normaliseWoundReview({
      characteristics: { tissue: { granulation_pct: '140', slough_pct: -5, necrotic_pct: '', epithelial_pct: 12.6, foreign_body_pct: '4' }, foreign_body: 'Gravel in the lower third' },
      differential_diagnosis: [{ diagnosis: 'Sickle cell leg ulcer', likelihood: 'most likely' }, { diagnosis: 'Marjolin ulcer', likelihood: 'certain' }, { diagnosis: '' }],
      plan: [{ domain: 'nutrition', text: 'Dietitian' }, { domain: 'Dressings', text: 'Alginate' }, { domain: 'Nutrition', text: '' }],
      red_flags: 'Exposed tendon',
      image_quality: { adequate: false, issues: ['Blurred'] },
    });
    expect(m.characteristics.tissue).toEqual({ granulation_pct: 100, slough_pct: 0, necrotic_pct: null, epithelial_pct: 13, foreign_body_pct: 4 });
    expect(m.characteristics.foreign_body).toBe('Gravel in the lower third');
    expect(m.differential_diagnosis.map(d => d.likelihood)).toEqual(['Most likely', 'Possible']);
    expect(m.plan).toEqual([{ domain: 'Nutrition', text: 'Dietitian' }, { domain: 'Surgical / wound management', text: 'Alginate' }]);
    expect(m.red_flags).toEqual(['Exposed tendon']);
    expect(m.image_quality).toEqual({ adequate: false, issues: ['Blurred'] });
  });

  it('the prompt asks for foreign material, its limits and what to do about it', () => {
    expect(WOUND_AI_SYSTEM_PROMPT).toMatch(/"foreign_body": string/);
    expect(WOUND_AI_SYSTEM_PROMPT).toMatch(/"foreign_body_pct": number\|null/);
    expect(WOUND_AI_SYSTEM_PROMPT).toMatch(/cannot exclude a deep, embedded or radiolucent foreign body/);
    expect(WOUND_AI_SYSTEM_PROMPT).toMatch(/surgical material is never removed on the ward/);
    expect(WOUND_AI_SYSTEM_PROMPT).toMatch(/exposed surgical metalwork or implant, an embedded foreign body/);
  });

  it('age from the date of birth', () => {
    expect(ageFrom('2016-03-01', new Date('2026-12-14'))).toBe(10);
    expect(ageFrom('2016-12-15', new Date('2026-12-14'))).toBe(9);
    expect(ageFrom(null)).toBeNull();
    expect(ageFrom('not a date')).toBeNull();
  });
});

describe('POST /clinical-encounters?action=wound_ai_review', () => {
  it('refuses when the unit has switched external AI off, and without a photograph or patient', async () => {
    aiAllowed = false;
    expect((await call({ patient_id: '7', images: [IMG] })).statusCode).toBe(403);
    aiAllowed = true;
    expect((await call({ images: [IMG] })).statusCode).toBe(400);
    expect((await call({ patient_id: '7', images: [] })).statusCode).toBe(400);
    expect((await call({ patient_id: '7', images: [IMG] }, null)).statusCode).toBe(401);
    expect(sent).toHaveLength(0);
  });

  it('sends the photographs with de-identified context plus age and sex, and returns the normalised draft', async () => {
    modelOut = { summary: 'Sloughy ulcer', differential_diagnosis: [{ diagnosis: 'Sickle cell leg ulcer', likelihood: 'Most likely', for: 'medial malleolus', against: '' }], plan: [{ domain: 'Nutrition', text: 'Dietitian review' }] };
    const r = await call({ patient_id: '7', images: [{ data_url: IMG, captured_at: '2026-11-01' }, { data_url: IMG, captured_at: '2026-12-01' }], context: { clinician_notes: 'Testname Patient, PT-123, ulcer for 8 weeks' } });
    expect(r.statusCode).toBe(200);
    expect(r.body.review.summary).toBe('Sloughy ulcer');
    expect(r.body.review.plan).toEqual([{ domain: 'Nutrition', text: 'Dietitian review' }]);
    expect(r.body.prompt_version).toBe('wound-ai-review-v2');
    const user = sent[0].params.messages.find((m: any) => m.role === 'user');
    const images = user.content.filter((p: any) => p.type === 'image_url');
    const text = user.content.find((p: any) => p.type === 'text').text;
    expect(images).toHaveLength(2);
    expect(text).not.toMatch(/Testname Patient|PT-123/);
    expect(text).toMatch(/\[REDACTED\]/);
    expect(text).toMatch(/Age: 10 years/);
    expect(text).toMatch(/Sex: female/);
    expect(text).toMatch(/1 taken 2026-11-01; 2 taken 2026-12-01/);
    expect(sent[0].opts.timeoutMs).toBeLessThan(60000);
    expect(audits[0]).toMatchObject({ action: 'ai_request', detail: { purpose: 'wound_ai_review', ok: true, images: 2 } });
  });

  it('a failed or declined request is audited and reported plainly', async () => {
    const { AIError } = await import('../../api/_lib/claude.js');
    modelError = new (AIError as any)('declined', 422);
    const r = await call({ patient_id: '7', images: [IMG] });
    expect(r.statusCode).toBe(422);
    expect(r.body.error).toMatch(/declined/);
    expect(audits[0]).toMatchObject({ detail: { purpose: 'wound_ai_review', ok: false } });
  });
});
