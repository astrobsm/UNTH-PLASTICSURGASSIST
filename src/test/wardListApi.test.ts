// @vitest-environment node
/**
 * The ward list endpoint: who may use it, what the preview suggests, and what
 * Apply writes — new patients registered and admitted in their unit, matched
 * ones kept and updated, ticked admissions discharged, all audited.
 */
import { describe, it, expect, vi, beforeEach } from 'vitest';

const sql: Array<{ q: string; args: any[] }> = [];
let rowsFor: (q: string, args: any[]) => any[] = () => [];
vi.mock('../../api/_lib/db.js', () => ({
  query: vi.fn(async (q: string, args: any[] = []) => { sql.push({ q, args }); return { rows: rowsFor(q, args), rowCount: 1 }; }),
}));
vi.mock('../../api/_lib/auth.js', () => ({
  cors: () => false,
  authenticateRequest: (req: any) => (req.headers.role ? { authenticated: true, user: { id: 3, role: req.headers.role, full_name: 'Dr Douglas' } } : { authenticated: false, error: 'no' }),
}));
const team = vi.fn(async (..._args: any[]) => ({ consultant: '11' }));
vi.mock('../../api/_lib/teamAssignment.js', () => ({
  UNIT_IDS: ['PS-UNIT-1', 'PS-UNIT-2'],
  unitIndexFromId: (v: any) => { const m = /unit[\s_-]*([12])/i.exec(String(v || '')); return m ? Number(m[1]) - 1 : undefined; },
  currentUnitMembership: async () => null,
  pickForUnit: async () => '11',
  assignFullTeam: (...a: any[]) => team(...a),
  applyUnitMembership: async () => ({}),
  deactivateAssignmentsForPatients: vi.fn(async () => 1),
}));

import handler from '../../api/ward-list.js';

const res = () => ({ statusCode: 200, body: null as any, status(c: number) { this.statusCode = c; return this; }, json(b: any) { this.body = b; return this; } }) as any;
const req = (role: string | null, action: string, body: any) => ({ method: 'POST', url: `/api/ward-list?action=${action}`, headers: { host: 'x', ...(role ? { role } : {}) }, body });

beforeEach(() => { sql.length = 0; team.mockClear(); rowsFor = () => []; });

describe('access', () => {
  it('only consultants and administrators', async () => {
    for (const role of ['house_officer', 'senior_registrar', 'student']) {
      const r = res();
      await handler(req(role, 'preview', { entries: [] }), r);
      expect(r.statusCode, role).toBe(403);
    }
  });
});

describe('preview', () => {
  it('suggests candidates with their admission, and flags consult admissions', async () => {
    rowsFor = (q) => {
      if (/FROM patients p/.test(q)) return [{ id: 7, first_name: 'Jacinta', last_name: 'Mbah', hospital_number: 'PT-1' }, { id: 8, first_name: 'Jacinta', last_name: 'Mba', hospital_number: 'PT-2' }];
      if (/FROM admissions a/.test(q)) return [
        { id: 70, patient_id: 7, ward: 'Ward 1', bed_number: '8', assigned_unit: 'PS-UNIT-1', admission_date: '2026-10-01', notes: '', patient_name: 'Jacinta Mbah', hospital_number: 'PT-1' },
        { id: 90, patient_id: 9, ward: 'Ward 2', assigned_unit: null, admission_date: '2026-11-20', notes: 'Auto-admitted from consult CR-5', patient_name: 'Someone Else', hospital_number: 'CONSULT-CR-5' },
      ];
      return [];
    };
    const r = res();
    await handler(req('consultant', 'preview', { entries: [{ index: 0, surname: 'Mbah', firstName: 'Jacinta', status: 'admitted' }] }), r);
    const c = r.body.entries[0].candidates;
    expect(c[0]).toMatchObject({ patientId: 7, score: 100, admitted: true, admissionId: 70, unit: 1 });
    expect(c[1]).toMatchObject({ patientId: 8, admitted: false });
    expect(r.body.admitted.find((a: any) => a.admissionId === 90).consult).toBe(true);
  });
});

describe('apply', () => {
  it('registers and admits a new patient in the chosen unit, with the unit team', async () => {
    rowsFor = (q) => (/INSERT INTO patients/.test(q) ? [{ id: 500 }] : []);
    const r = res();
    await handler(req('admin', 'apply', { entries: [{ index: 0, action: 'new', surname: 'Okafor', firstName: 'Ifeoma', ward: 'Ward 10', bed: '7', unit: 2, status: 'admitted', notes: [] }], discharge: [] }), r);
    expect(r.body.report).toMatchObject({ registered: 1, admitted: 1 });
    const pat = sql.find((s) => /INSERT INTO patients/.test(s.q))!;
    expect(pat.args.slice(1, 3)).toEqual(['Ifeoma', 'Okafor']);
    const adm = sql.find((s) => /INSERT INTO admissions/.test(s.q))!;
    expect(adm.args).toEqual(expect.arrayContaining([500, 'Ward 10', '7', 'PS-UNIT-2']));
    expect(team).toHaveBeenCalledWith(500, expect.any(String), null);
  });

  it('keeps a matched admitted patient, updating ward, bed and unit', async () => {
    rowsFor = (q) => (/SELECT hospital_number FROM patients/.test(q) ? [{ hospital_number: 'PT-1' }] : /SELECT id FROM admissions/.test(q) ? [{ id: 70 }] : []);
    const r = res();
    await handler(req('consultant', 'apply', { entries: [{ index: 0, action: 'match', patientId: 7, surname: 'Mbah', ward: 'Ward 1', bed: '8', unit: 1, status: 'admitted' }], discharge: [] }), r);
    expect(r.body.report).toMatchObject({ updated: 1, registered: 0 });
    const up = sql.find((s) => /UPDATE admissions SET ward/.test(s.q))!;
    expect(up.args).toEqual([70, 'Ward 1', '8', 'PS-UNIT-1']);
  });

  it('discharges exactly the ticked admissions, and a patient the list says has gone', async () => {
    rowsFor = (q, args) => {
      if (/UPDATE admissions SET status = 'discharged'/.test(q)) return [{ id: args[0], patient_id: args[0] === 81 ? 18 : 7 }];
      if (/SELECT id FROM admissions WHERE patient_id/.test(q)) return [{ id: 81 }];
      return [];
    };
    const r = res();
    await handler(req('admin', 'apply', {
      entries: [{ index: 0, action: 'match', patientId: 18, surname: 'Eze', status: 'discharged' }],
      discharge: [70, 71],
    }), r);
    const closed = sql.filter((s) => /UPDATE admissions SET status = 'discharged'/.test(s.q)).map((s) => s.args[0]);
    expect(closed.sort()).toEqual([70, 71, 81]);
    expect(r.body.report.discharged).toBe(3);
    expect(sql.some((s) => /INSERT INTO audit_logs/.test(s.q) && /ward_round_list_reconcile/.test(s.q))).toBe(true);
  });

  it('a skipped row changes nothing', async () => {
    const r = res();
    await handler(req('admin', 'apply', { entries: [{ index: 0, action: 'skip', surname: 'X', status: 'admitted' }], discharge: [] }), r);
    expect(sql.some((s) => /INSERT INTO (patients|admissions)|UPDATE admissions SET (ward|status)/.test(s.q))).toBe(false);
    expect(r.body.report.skipped).toBe(1);
  });
});
