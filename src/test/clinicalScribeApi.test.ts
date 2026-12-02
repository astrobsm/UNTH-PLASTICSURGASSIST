// @vitest-environment node
/**
 * The clinical scribe's Claude endpoint: governance switch honoured, the record
 * de-identified before it leaves, the urgency never below the app's, app
 * findings the AI dropped reported, every request audited — and the scribe tab
 * wired into the patient page.
 */
import { describe, it, expect, vi, beforeEach } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';

let aiAllowed = true;
let modelOut: any = {};
const sent: any[] = [];
const audits: any[] = [];
vi.mock('../../api/_lib/auth.js', () => ({ cors: () => false, authenticateRequest: (req: any) => (req.headers.role ? { authenticated: true, user: { id: 1, role: req.headers.role } } : { authenticated: false, error: 'no' }) }));
vi.mock('../../api/_lib/governance.js', () => ({ externalAiAllowed: async () => aiAllowed }));
vi.mock('../../api/_lib/claude.js', () => ({
  getAIKey: () => 'k', AI_MODEL: 'claude-opus-5-5',
  AIError: class extends Error { status: number; constructor(m: string, s = 0) { super(m); this.status = s; } },
  chatJSON: vi.fn(async (params: any) => { sent.push(params); return modelOut; }),
}));
vi.mock('../../api/_lib/deidentify.js', () => ({
  identifiersForPatient: async () => ['Onovo Ugwu', 'PT-23456'],
  deidentifyText: (t: string, ids: string[]) => ids.reduce((s, id) => s.split(id).join(id.startsWith('PT') ? '[HOSPITAL-NO]' : '[PATIENT]'), t),
}));
vi.mock('../../api/_lib/clinicalRecords.js', () => ({ auditClinical: vi.fn(async (_u: any, e: any) => { audits.push(e); }) }));

import handler from '../../api/ai/clinical-scribe.js';

const res = () => ({ statusCode: 200, body: null as any, status(c: number) { this.statusCode = c; return this; }, json(b: any) { this.body = b; return this; } }) as any;
const req = (role: string | null, action: string, body: any) => ({ method: 'POST', url: `/api/ai/clinical-scribe?action=${action}`, headers: { host: 'x', ...(role ? { role } : {}) }, body });

const record = { patient: { ageYears: 33, sex: 'Male', diagnosis: 'Ascending cellulitis' }, vitals: [], recent_notes: [{ text: 'Seen by Onovo Ugwu’s family, PT-23456' }] };
const appReport = { urgency: 'emergency', criticalFindings: [{ text: 'Crepitus / gas in the tissues: gas-forming infection' }] };

beforeEach(() => { aiAllowed = true; modelOut = {}; sent.length = 0; audits.length = 0; });

describe('POST ?action=analyse', () => {
  it('refuses when the unit has switched external AI off, and sends nothing', async () => {
    aiAllowed = false;
    const r = res();
    await handler(req('consultant', 'analyse', { patient_id: 1, record }), r);
    expect(r.statusCode).toBe(403);
    expect(r.body.code).toBe('AI_DISABLED');
    expect(sent).toHaveLength(0);
  });

  it('refuses students', async () => {
    const r = res();
    await handler(req('student', 'analyse', { patient_id: 1, record }), r);
    expect(r.statusCode).toBe(403);
  });

  it('de-identifies the record before it leaves', async () => {
    modelOut = { urgency: 'urgent', analysis: 'Crepitus suggests gas gangrene.' };
    const r = res();
    await handler(req('consultant', 'analyse', { patient_id: 1, record, app_report: appReport }), r);
    expect(r.statusCode).toBe(200);
    const text = JSON.stringify(sent[0].messages);
    expect(text).not.toContain('Onovo Ugwu');
    expect(text).not.toContain('PT-23456');
    expect(text).toContain('[PATIENT]');
  });

  it('never reports a lower urgency than the app', async () => {
    modelOut = { urgency: 'soon', analysis: 'Crepitus noted; gas gangrene possible.' };
    const r = res();
    await handler(req('consultant', 'analyse', { patient_id: 1, record, app_report: appReport }), r);
    expect(r.body.urgency).toBe('emergency');
  });

  it('reports an app finding the AI left out, and audits the request', async () => {
    modelOut = { urgency: 'urgent', analysis: 'Simple cellulitis.' };
    const r = res();
    await handler(req('consultant', 'analyse', { patient_id: 1, record, app_report: appReport }), r);
    expect(r.body.discrepancies.join(' ')).toMatch(/did not address the app's finding/);
    expect(r.body.unaddressed).toEqual([appReport.criticalFindings[0].text]);
    expect(audits[0]).toMatchObject({ action: 'ai_request', entity: 'clinical_scribe' });
    expect(audits[0].detail).toMatchObject({ deidentified: true, ok: true });
  });
});

describe('POST ?action=letter', () => {
  it('sends only the recipient title and institution, de-identified, and returns a letter', async () => {
    modelOut = { subject: 'Re: [PATIENT] ([HOSPITAL-NO]) — Referral', paragraphs: ['I would be grateful for your opinion on [PATIENT].'] };
    const r = res();
    await handler(req('consultant', 'letter', {
      patient_id: 1, purpose: 'referral',
      recipient: { title: 'Consultant Physician', institution: 'Dept of Medicine', email: 'ada@example.com', name: 'Dr Ada' },
      author: { role: 'Consultant', unit: 'Plastic Surgery' },
      summary_text: 'Onovo Ugwu (PT-23456) has ascending cellulitis.',
    }), r);
    expect(r.statusCode).toBe(200);
    const text = JSON.stringify(sent[0].messages);
    expect(text).not.toContain('ada@example.com');
    expect(text).not.toContain('Onovo Ugwu');
    expect(r.body.letter.paragraphs[0]).toContain('[PATIENT]');
  });

  it('needs the summary', async () => {
    const r = res();
    await handler(req('consultant', 'letter', { patient_id: 1, purpose: 'referral' }), r);
    expect(r.statusCode).toBe(400);
  });
});

describe('wiring', () => {
  const ROOT = path.resolve(__dirname, '../..');
  const read = (p: string) => fs.readFileSync(path.join(ROOT, p), 'utf8');

  it('the patient page has a Medical Scribe tab', () => {
    const s = read('src/pages/PatientProfile.tsx');
    expect(s).toContain("{ id: 'scribe', name: 'Medical Scribe'");
    expect(s).toContain('<ClinicalScribePanel patient={patient} />');
  });

  it('the app never sends a report on its own', () => {
    const s = read('src/components/scribe/ClinicalScribePanel.tsx');
    expect(s).toContain('Nothing is sent by the app');
    expect(s).not.toMatch(/fetch\(|sendMail|nodemailer/);
  });

  it('the endpoint uses the shared Claude helper behind the governance switch', () => {
    const s = read('api/ai/clinical-scribe.js');
    expect(s).toContain("from '../_lib/claude.js'");
    expect(s).toContain('externalAiAllowed');
    expect(s).toContain('deidentifyText');
  });
});
