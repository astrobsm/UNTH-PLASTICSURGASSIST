// @vitest-environment node
/**
 * Two fixes (31 Dec 2026):
 * 1. Burn charts were saved with the HOSPITAL NUMBER as patient_id, and sync's
 *    parseInt turned "2024/015" into patient 2024. Charts now link by the
 *    patient's database id, resolved through the hospital number on sync.
 * 2. Any signed-in user could change or withdraw a prescription. Now only the
 *    prescribing grades and administrators can.
 * Fictional hospital numbers only.
 */
import { describe, it, expect, vi, beforeEach } from 'vitest';

const sqlSeen: string[] = [];

vi.mock('../../api/_lib/auth.js', () => ({
  cors: () => false,
  authenticateRequest: (req: any) => (req.headers.role
    ? { authenticated: true, user: { id: 7, role: req.headers.role, name: 'Test User' } }
    : { authenticated: false, error: 'no' }),
}));
vi.mock('../../api/_lib/clinicalRecords.js', () => ({
  ensureRecordStatus: vi.fn(async () => {}),
  notInError: () => 'TRUE',
  reasonFrom: () => null,
  auditClinical: vi.fn(async () => {}),
  markEnteredInError: vi.fn(async (_t: string, id: string) => ({ id })),
}));
vi.mock('../../api/_lib/idempotency.js', () => ({ idempotent: async () => false, rememberResponse: async () => {} }));
vi.mock('../../api/_lib/db.js', () => ({
  query: vi.fn(async (sql: string) => {
    sqlSeen.push(sql);
    if (sql.startsWith('UPDATE prescriptions')) return { rows: [{ id: 5 }] };
    return { rows: [] };
  }),
}));

import handler from '../../api/prescriptions.js';
import { PRESCRIPTION_EDIT_ROLES, canEditPrescription } from '../../api/_lib/prescriptionRoles.js';
import { resolveBurnPatientLink, strictIntId } from '../../api/_lib/burnPatientLink.js';
import { readFileSync } from 'node:fs';

const res = () => ({ statusCode: 200, body: null as any, status(c: number) { this.statusCode = c; return this; }, json(b: any) { this.body = b; return this; } }) as any;
const req = (method: string, role: string | null, body?: any) => ({ method, url: '/api/prescriptions?id=5', headers: { host: 'x', ...(role ? { role } : {}) }, body });

beforeEach(() => { sqlSeen.length = 0; });

describe('prescription changes are for doctors and administrators', () => {
  it('matches the list the stewardship screen uses', () => {
    const screen = readFileSync('src/components/stewardship/AbxStewardship.tsx', 'utf8');
    const m = screen.match(/const DOCTOR = \/\^\(([^)]+)\)\$\//);
    expect(m).not.toBeNull();
    expect(m![1].split('|').sort()).toEqual([...PRESCRIPTION_EDIT_ROLES].sort());
  });

  it.each(['nurse', 'student', 'dietitian', 'pharmacy', 'lab', '', undefined])('refuses %s', (role) => {
    expect(canEditPrescription(role === undefined ? undefined : { role })).toBe(false);
  });

  for (const method of ['PUT', 'PATCH', 'DELETE']) {
    it(`${method}: a nurse gets 403 and nothing is written`, async () => {
      const r = res();
      await handler(req(method, 'nurse', { instructions: 'x' }), r);
      expect(r.statusCode).toBe(403);
      expect(sqlSeen.some(s => s.startsWith('UPDATE prescriptions'))).toBe(false);
    });
  }

  it('a house officer can still change one', async () => {
    const r = res();
    await handler(req('PUT', 'house_officer', { instructions: 'review 3 Jan' }), r);
    expect(r.statusCode).toBe(200);
    expect(sqlSeen.some(s => s.startsWith('UPDATE prescriptions'))).toBe(true);
  });

  it('a consultant can withdraw one; signed-out is still 401', async () => {
    const a = res(); await handler(req('DELETE', 'consultant'), a);
    expect(a.statusCode).toBe(200);
    const b = res(); await handler(req('PUT', null, {}), b);
    expect(b.statusCode).toBe(401);
  });
});

describe('burn charts link to the right patient', () => {
  const book: Record<string, number[]> = { 'TEST/2024/015': [41], '55012': [9], 'DUP-1': [3, 4] };
  const find = async (hn: string) => book[hn.toUpperCase()] ?? [];

  it('strictIntId never reads part of a string as an id', () => {
    expect(strictIntId('2024/015')).toBeNull();
    expect(strictIntId('3f2a-uuid')).toBeNull();
    expect(strictIntId(' 41 ')).toBe(41);
    expect(strictIntId(12)).toBe(12);
    expect(strictIntId('')).toBeNull();
  });

  it('a chart from the fixed form links through its hospital number', async () => {
    const out = await resolveBurnPatientLink({ patient_id: '41', hospital_number: 'TEST/2024/015' }, find);
    expect(out.patient_id).toBe(41);
  });

  it('an old queued chart (hospital number in patient_id) finds the real patient, not patient 2024', async () => {
    const out = await resolveBurnPatientLink({ patient_id: 'test/2024/015' }, find);
    expect(out.patient_id).toBe(41);
    expect(out.hospital_number).toBe('test/2024/015');
  });

  it('an old chart with an all-digit hospital number is looked up, not taken as an id', async () => {
    const out = await resolveBurnPatientLink({ patient_id: '55012' }, find);
    expect(out.patient_id).toBe(9);
  });

  it('no match or two matches: kept unlinked, never guessed', async () => {
    expect((await resolveBurnPatientLink({ patient_id: 'NOT-REGISTERED' }, find)).patient_id).toBeNull();
    expect((await resolveBurnPatientLink({ patient_id: 'DUP-1' }, find)).patient_id).toBeNull();
    expect((await resolveBurnPatientLink({ patient_id: '3', hospital_number: 'DUP-1' }, find)).patient_id).toBeNull();
  });

  it('the form sends the database id and the hospital number separately', () => {
    const form = readFileSync('src/components/burnCare/BurnAdmissionForm.tsx', 'utf8');
    expect(form).toContain("patientId: String(selectedPatient?.id ?? '')");
    expect(form).toContain('hospitalNumber,');
    expect(form).toContain('return !!selectedPatient && age > 0 && weight > 0;');
    expect(form).not.toMatch(/patientId,\s*\n/);
  });

  it('sync no longer uses parseInt on patient_id for the integer tables', () => {
    const sync = readFileSync('api/sync/index.js', 'utf8');
    expect(sync).not.toContain('parseInt(snakePayload.patient_id');
    expect(sync).toContain("resolvedEntityType === 'burn_patients'");
  });
});
