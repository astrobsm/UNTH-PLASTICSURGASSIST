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
    expect(n.characteristics.tissue).toEqual({ granulation_pct: null, slough_pct: null, necrotic_pct: null, epithelial_pct: null, bone_pct: null, foreign_body_pct: null });
    expect(n.characteristics.foreign_body).toBe('');
    expect(n.characteristics.exposed_bone).toBe('');
    expect(n.progress).toBeNull();
    const m = normaliseWoundReview({
      characteristics: { tissue: { granulation_pct: '140', slough_pct: -5, necrotic_pct: '', epithelial_pct: 12.6, bone_pct: 7, foreign_body_pct: '4' }, foreign_body: 'Gravel in the lower third', exposed_bone: 'Bare tibial cortex' },
      differential_diagnosis: [{ diagnosis: 'Sickle cell leg ulcer', likelihood: 'most likely' }, { diagnosis: 'Marjolin ulcer', likelihood: 'certain' }, { diagnosis: '' }],
      plan: [{ domain: 'nutrition', text: 'Dietitian' }, { domain: 'Dressings', text: 'Alginate' }, { domain: 'Nutrition', text: '' }],
      red_flags: 'Exposed tendon',
      image_quality: { adequate: false, issues: ['Blurred'] },
    });
    expect(m.characteristics.tissue).toEqual({ granulation_pct: 100, slough_pct: 0, necrotic_pct: null, epithelial_pct: 13, bone_pct: 7, foreign_body_pct: 4 });
    expect(m.characteristics.foreign_body).toBe('Gravel in the lower third');
    expect(m.characteristics.exposed_bone).toBe('Bare tibial cortex');
    expect(m.differential_diagnosis.map(d => d.likelihood)).toEqual(['Most likely', 'Possible']);
    // Bone was reported with no plan for it, so the app's four lines follow Claude's.
    expect(m.plan.slice(0, 2)).toEqual([{ domain: 'Nutrition', text: 'Dietitian' }, { domain: 'Surgical / wound management', text: 'Alginate' }]);
    expect(m.plan.slice(2).every(p => /added by the app/.test(p.text))).toBe(true);
    expect(m.red_flags).toEqual(['Exposed tendon']);
    expect(m.image_quality).toEqual({ adequate: false, issues: ['Blurred'] });
  });

  it('the prompt asks for foreign material, its limits and what to do about it', () => {
    expect(WOUND_AI_SYSTEM_PROMPT).toMatch(/"foreign_body": string/);
    expect(WOUND_AI_SYSTEM_PROMPT).toMatch(/"foreign_body_pct": number\|null/);
    expect(WOUND_AI_SYSTEM_PROMPT).toMatch(/cannot exclude a deep, embedded or radiolucent foreign body/);
    expect(WOUND_AI_SYSTEM_PROMPT).toMatch(/surgical material \(plate, screw, wire, mesh, implant\) is never removed on the ward/);
    expect(WOUND_AI_SYSTEM_PROMPT).toMatch(/exposed surgical metalwork or implant, an embedded foreign body/);
  });

  it('the prompt asks for exposed bone, what a photograph cannot show, and what to do', () => {
    expect(WOUND_AI_SYSTEM_PROMPT).toMatch(/"exposed_bone": string/);
    expect(WOUND_AI_SYSTEM_PROMPT).toMatch(/"bone_pct": number\|null/);
    expect(WOUND_AI_SYSTEM_PROMPT).toMatch(/cannot reliably tell bone from tendon, fascia or slough/);
    expect(WOUND_AI_SYSTEM_PROMPT).toMatch(/possible osteomyelitis/i);
    expect(WOUND_AI_SYSTEM_PROMPT).toMatch(/will not take a skin graft/);
  });

  it('exposed bone with no plan for it gets the standard lines, marked as added by the app', () => {
    const r = normaliseWoundReview({
      characteristics: { exposed_bone: 'Bare tibial cortex at the base', tissue: { bone_pct: 10 } },
      plan: [{ domain: 'Nutrition', text: 'Dietitian review' }],
    });
    const text = r.plan.map(p => `${p.domain}: ${p.text}`).join('\n');
    expect(text).toMatch(/Surgical \/ wound management: Exposed bone: keep it moist/);
    expect(text).toMatch(/will not take a skin graft/);
    expect(text).toMatch(/Infection control and antimicrobials: Treat as possible osteomyelitis/);
    expect(text).toMatch(/Investigations: Exposed bone: probe to bone/);
    expect(r.plan.filter(p => /added by the app/.test(p.text))).toHaveLength(4);
    expect(r.plan[0].text).toBe('Dietitian review');
  });

  it('a plan that already covers the bone is left alone; "None seen" is not bone', () => {
    const covered = normaliseWoundReview({
      characteristics: { exposed_bone: 'Exposed calcaneus' },
      plan: [{ domain: 'Investigations', text: 'MRI for osteomyelitis' }],
    });
    expect(covered.plan).toHaveLength(1);
    for (const none of ['None seen', 'No exposed bone', 'not visible', '']) {
      expect(normaliseWoundReview({ characteristics: { exposed_bone: none }, plan: [] }).plan).toEqual([]);
    }
  });

  it('a foreign body with no plan for it gets the standard lines, marked as added by the app', () => {
    const r = normaliseWoundReview({
      characteristics: { foreign_body: 'Gravel in the lower third', tissue: { foreign_body_pct: 3 } },
      plan: [{ domain: 'Nutrition', text: 'Dietitian review' }],
    });
    const text = r.plan.map(p => `${p.domain}: ${p.text}`).join('\n');
    expect(text).toMatch(/Surgical \/ wound management: Foreign body: after cleansing, remove loose material/);
    expect(text).toMatch(/never remove on the ward; inform the operating surgeon/);
    expect(text).toMatch(/Infection control and antimicrobials: Check tetanus immunisation/);
    expect(text).toMatch(/Investigations: Foreign body: X-ray for metal, glass or stone/);
    expect(r.plan.filter(p => /a foreign body was reported/.test(p.text))).toHaveLength(4);
  });

  it('a plan that already covers the foreign body is left alone; "None seen" is not one', () => {
    const covered = normaliseWoundReview({
      characteristics: { foreign_body: 'Exposed plate over the tibia' },
      plan: [{ domain: 'Surgical / wound management', text: 'Inform the orthopaedic surgeon about the exposed plate' }],
    });
    expect(covered.plan).toHaveLength(1);
    for (const none of ['None seen', 'No foreign material', 'Nil', '']) {
      expect(normaliseWoundReview({ characteristics: { foreign_body: none }, plan: [] }).plan).toEqual([]);
    }
  });

  it('bone and a foreign body together get both sets, bone first', () => {
    const r = normaliseWoundReview({ characteristics: { exposed_bone: 'Bare cortex', foreign_body: 'Wood splinter' }, plan: [] });
    expect(r.plan).toHaveLength(8);
    expect(r.plan[0].text).toMatch(/exposed bone was reported/);
    expect(r.plan[7].text).toMatch(/a foreign body was reported/);
  });

  it('the prompt lists the foreign-body plan by domain', () => {
    expect(WOUND_AI_SYSTEM_PROMPT).toMatch(/When foreign material is present or suspected the plan must address it/);
    expect(WOUND_AI_SYSTEM_PROMPT).toMatch(/exposed surgical metalwork usually means deep infection/);
    expect(WOUND_AI_SYSTEM_PROMPT).toMatch(/record when the foreign body has been removed/);
  });

  it('the prompt lists the exposed-bone plan by domain', () => {
    expect(WOUND_AI_SYSTEM_PROMPT).toMatch(/When bone is exposed the plan must address it/);
    expect(WOUND_AI_SYSTEM_PROMPT).toMatch(/Infection control and antimicrobials: treat as possible osteomyelitis/);
    expect(WOUND_AI_SYSTEM_PROMPT).toMatch(/Follow-up and safety-netting: daily review of the dressing over the bone/);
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
    expect(r.body.prompt_version).toBe('wound-ai-review-v4');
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
