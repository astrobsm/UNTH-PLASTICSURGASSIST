/**
 * Sickle cell ulcer "Draft with Claude" (api/sickle-cell-ulcer.js ?action=draft).
 * The owner's protocol is the system prompt word for word, the request is
 * de-identified and audited, the unit's AI switch is obeyed, and nothing is
 * sent for roles without access. Claude itself is mocked.
 */
import { describe, it, expect, vi, beforeEach } from 'vitest';
import crypto from 'crypto';

const m = vi.hoisted(() => ({
  aiAllowed: true, key: 'test-key' as string | null,
  calls: [] as any[], audits: [] as any[], reply: '**Red flags:** absent' as string | Error,
}));
vi.mock('../../api/_lib/db.js', () => ({ query: async () => ({ rows: [] }), getPool: () => ({}) }));
vi.mock('../../api/_lib/presence.js', () => ({ touchLastSeen: () => {} }));
vi.mock('../../api/_lib/governance.js', () => ({ externalAiAllowed: async () => m.aiAllowed }));
vi.mock('../../api/_lib/clinicalRecords.js', () => ({ auditClinical: async (_u: unknown, a: unknown) => { m.audits.push(a); } }));
vi.mock('../../api/_lib/deidentify.js', () => ({
  identifiersForPatient: async () => ['Fictionala', 'Testpatient', 'TEST-0001'],
  deidentifyText: (t: string, ids: string[]) => ids.reduce((s, id) => s.split(id).join('[PATIENT]'), t),
}));
vi.mock('../../api/_lib/claude.js', async (orig) => {
  const real: any = await orig();
  return {
    ...real,
    getAIKey: () => m.key,
    chatCompletion: async (params: any) => {
      m.calls.push(params);
      if (m.reply instanceof Error) throw m.reply;
      return m.reply;
    },
  };
});

import handler, { buildScdUserMessage, patientCode, SCD_TASKS } from '../../api/sickle-cell-ulcer.js';
import { SCD_ULCER_SYSTEM_PROMPT, SCD_PROMPT_SHA256, SCD_PROMPT_VERSION } from '../../api/_lib/scdUlcerPrompt.js';
import { AIError } from '../../api/_lib/claude.js';
import { signToken } from '../../api/_lib/auth.js';

function call(body: unknown, role?: string) {
  const req: any = { method: 'POST', url: '/api/sickle-cell-ulcer?action=draft', headers: { host: 'localhost' }, body, query: {} };
  if (role) req.headers.authorization = `Bearer ${signToken({ id: 1, role, email: 'doctor@example.test' })}`;
  const res: any = {
    statusCode: 200, body: undefined as any,
    status(c: number) { this.statusCode = c; return this; },
    json(b: unknown) { this.body = b; return this; },
    setHeader() {}, end() { return this; },
  };
  return Promise.resolve(handler(req, res)).then(() => res);
}

const CASE = {
  patient_id: '42', task: 'PLAN', age_years: 30, sex: 'Female',
  answers: { wound_hx: { site: 'Medial malleolus', side: 'Left' }, measure: { length: 4, width: 3 } },
  app: { area_cm2_length_x_width: 12 },
  note: 'Fictionala Testpatient sells at the market, TEST-0001',
};

beforeEach(() => { m.aiAllowed = true; m.key = 'test-key'; m.calls = []; m.audits = []; m.reply = '**Red flags:** absent'; });

describe('the protocol prompt', () => {
  it('is the owner\'s document verbatim (pinned hash)', () => {
    expect(crypto.createHash('sha256').update(SCD_ULCER_SYSTEM_PROMPT).digest('hex')).toBe(SCD_PROMPT_SHA256);
    expect(SCD_PROMPT_SHA256).toBe('552e09344464753d967336854ec4fb14dd0c4d7fef9c3fbd220ee847a326f331');
    expect(SCD_ULCER_SYSTEM_PROMPT).toMatch(/^# Sickle cell leg ulcer care assistant/);
    expect(SCD_ULCER_SYSTEM_PROMPT).toMatch(/Draft for clinician review\. Checked by: ________ Date: ________/);
    expect(SCD_PROMPT_VERSION).toBe('scd-ulcer-1.0');
  });
});

describe('the user message', () => {
  it('carries the task, a code instead of the id, the case and the app\'s numbers', () => {
    const t = buildScdUserMessage(CASE);
    expect(t).toMatch(/^Task: PLAN/);
    expect(t).toContain(`Patient code: ${patientCode('42')}`);
    expect(patientCode('42')).toMatch(/^SCD-[0-9A-F]{6}$/);
    expect(t).toContain('"site":"Medial malleolus"');
    expect(t).toContain('recompute them');
    expect(t).not.toMatch(/Handout language/);
    expect(buildScdUserMessage({ ...CASE, task: 'HANDOUT', language: 'Igbo' })).toContain('Handout language: Igbo');
    expect(buildScdUserMessage({ ...CASE, task: 'HANDOUT', language: 'Klingon' })).toContain('Handout language: English');
    expect(buildScdUserMessage({ patient_id: '1', task: 'NEW' })).toContain('Age: not provided; sex: not provided');
  });
});

describe('POST ?action=draft', () => {
  it('refuses without sign-in, for students and lab, and for an unknown task', async () => {
    expect((await call(CASE)).statusCode).toBe(401);
    expect((await call(CASE, 'student')).statusCode).toBe(401);  // student tokens are refused by default
    expect((await call(CASE, 'lab')).statusCode).toBe(403);
    expect((await call({ ...CASE, task: 'FULL' }, 'consultant')).statusCode).toBe(400);
    expect((await call({ ...CASE, patient_id: '' }, 'consultant')).statusCode).toBe(400);
    expect(m.calls).toHaveLength(0);
    expect(SCD_TASKS).not.toContain('FULL');
  });

  it('obeys the unit\'s external-AI switch and a missing key', async () => {
    m.aiAllowed = false;
    expect((await call(CASE, 'consultant')).body.code).toBe('AI_DISABLED');
    m.aiAllowed = true; m.key = null;
    expect((await call(CASE, 'consultant')).statusCode).toBe(503);
    expect(m.calls).toHaveLength(0);
  });

  it('sends the protocol as the system prompt, the case de-identified, and audits it', async () => {
    const r = await call(CASE, 'registrar');
    expect(r.statusCode).toBe(200);
    expect(r.body).toMatchObject({ draft: '**Red flags:** absent', prompt_version: 'scd-ulcer-1.0', deidentified: true, task: 'PLAN' });
    const sent = m.calls[0];
    expect(sent.messages[0]).toEqual({ role: 'system', content: SCD_ULCER_SYSTEM_PROMPT });
    const user = sent.messages[1].content as string;
    expect(user).not.toMatch(/Fictionala|Testpatient|TEST-0001/);
    expect(user).toContain('[PATIENT] [PATIENT] sells at the market');
    expect(sent.max_tokens).toBe(4500);
    expect(m.audits[0]).toMatchObject({ action: 'ai_request', entity: 'scd_ulcer_draft', patientId: '42' });
    expect(m.audits[0].detail).toMatchObject({ task: 'PLAN', ok: true, deidentified: true });
    await call({ ...CASE, task: 'MEALS' }, 'registrar');
    expect(m.calls[1].max_tokens).toBe(7000);
  });

  it('reports a timeout or a busy service without leaking the error, and audits the failure', async () => {
    m.reply = new AIError('Claude request timed out', 504);
    const r = await call(CASE, 'consultant');
    expect(r.statusCode).toBe(502);
    expect(r.body.error).toMatch(/did not complete in time/);
    expect(m.audits[0].detail).toMatchObject({ ok: false, status: 504 });
    m.reply = new AIError('rate', 429);
    expect((await call(CASE, 'consultant')).statusCode).toBe(429);
  });
});
