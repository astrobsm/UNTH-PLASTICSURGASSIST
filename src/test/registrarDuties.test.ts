// @vitest-environment node
/**
 * Registrar duties and the trimmed house officer list: what each grade is
 * told, and the acknowledgment the registrar gives at the next sign-in.
 */
import { describe, it, expect, vi, beforeEach } from 'vitest';

const sql: Array<{ q: string; args: any[] }> = [];
let rowsFor: (q: string) => any[] = () => [];
vi.mock('../../api/_lib/db.js', () => ({
  query: vi.fn(async (q: string, args: any[] = []) => { sql.push({ q, args }); return { rows: rowsFor(q), rowCount: 1 }; }),
}));
vi.mock('../../api/_lib/auth.js', () => ({
  cors: () => false,
  authenticateRequest: () => ({ authenticated: true, user: { id: 42, role: 'registrar' } }),
}));

import handler from '../../api/users/ho-acknowledgment.js';
import { RESPONSIBILITIES_SECTIONS, SIGNOUT_CRITERIA } from '../components/HOResponsibilitiesGuide';
import { REGISTRAR_SECTIONS, REGISTRAR_ROLES, REGISTRAR_DUTIES_VERSION } from '../data/registrarDuties';

const res = () => ({ statusCode: 200, body: null as any, status(c: number) { this.statusCode = c; return this; }, json(b: any) { this.body = b; return this; } }) as any;
beforeEach(() => { sql.length = 0; rowsFor = () => []; });

const hoText = () => RESPONSIBILITIES_SECTIONS.flatMap((s) => [s.title, ...s.responsibilities, ...s.appUsage]).join('\n');
const regText = () => REGISTRAR_SECTIONS.flatMap((s) => [s.title, ...s.responsibilities, ...s.appUsage]).join('\n');

describe('house officer list', () => {
  const removed = [
    'Perform daily wound assessments and dressing changes.',
    'Document wound dimensions, type, and healing phase.',
    'Report any wound deterioration to the senior registrar.',
    'Write operative notes immediately after procedures.',
    'Process all new admissions and ensure bed allocation.',
    'Respond to all calls promptly',
    'Hand over all overnight events to the morning team.',
    'Ensure adequate supplies for dressings',
    'Document all items used per patient for auditing.',
    'Record dressing materials used for consumables tracking.',
  ];
  it('no longer carries the removed duties', () => {
    for (const r of removed) expect(hoText(), r).not.toContain(r);
    expect(RESPONSIBILITIES_SECTIONS.map((s) => s.title)).toEqual([
      '1. Patient Documentation & Clerking', '2. Ward Rounds Preparation & Follow-Up', '3. Investigation & Lab Orders',
      '4. Prescriptions & Medication Management', '5. Theatre & Surgical Duties', '6. Admissions & Discharges',
      '7. Continuous Medical Education (CME)',
    ]);
  });
  it('the sign-out criteria no longer require the removed duties', () => {
    expect(SIGNOUT_CRITERIA).toHaveLength(10);
    expect(SIGNOUT_CRITERIA.join(' ')).not.toMatch(/Wound assessments must be completed|On-call handover notes/);
  });
  it('the duties taken off the house officers are the registrars\' now — except admissions and consumables', () => {
    const dropped = /Process all new admissions|Ensure adequate supplies|Document all items used/;
    for (const r of removed.filter((x) => !dropped.test(x))) expect(regText(), r).toContain(r.replace(/\.$/, ''));
    for (const r of removed.filter((x) => dropped.test(x))) expect(regText(), r).not.toContain(r.replace(/\.$/, ''));
    expect(REGISTRAR_SECTIONS.map((x) => x.title)).toEqual([
      '1. Ward Care & Supervision of House Officers', '2. Wound Care & Dressings', '3. Theatre & Operative Duties',
      '4. On-Call & Emergency Duties', '5. Consults from Other Departments', '6. Teaching, Academics & Training',
    ]);
  });
});

describe('registrar duties', () => {
  it('apply to both registrar role names, numbered in order', () => {
    expect(REGISTRAR_ROLES).toEqual(['registrar', 'junior_registrar']);
    REGISTRAR_SECTIONS.forEach((s, i) => expect(s.title.startsWith(`${i + 1}. `)).toBe(true));
    expect(REGISTRAR_DUTIES_VERSION).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  });

  it('acknowledgment is recorded for the signed-in user and this version', async () => {
    const r = res();
    await handler({ method: 'POST', query: {}, body: { kind: 'registrar', version: 'v1', userId: 7 }, headers: {} }, r);
    expect(r.body).toEqual({ success: true });
    const ins = sql.find((s) => /INSERT INTO duty_acknowledgments/.test(s.q))!;
    expect(ins.args).toEqual(['42', 'v1']); // never another user's id
  });

  it('reports not acknowledged until this version is', async () => {
    const r = res();
    await handler({ method: 'GET', query: { kind: 'registrar', version: 'v2' }, headers: {} }, r);
    expect(r.body.acknowledged).toBe(false);
    rowsFor = (q) => (/SELECT acknowledged_at FROM duty_acknowledgments/.test(q) ? [{ acknowledged_at: '2026-12-07' }] : []);
    const r2 = res();
    await handler({ method: 'GET', query: { kind: 'registrar', version: 'v2' }, headers: {} }, r2);
    expect(r2.body.acknowledged).toBe(true);
    expect(sql.some((s) => /ho_responsibilities_acknowledged_at/.test(s.q))).toBe(false);
  });

  it('a version is required', async () => {
    const r = res();
    await handler({ method: 'GET', query: { kind: 'registrar' }, headers: {} }, r);
    expect(r.statusCode).toBe(400);
  });
});
