// @vitest-environment node
/**
 * GET /api/trackers: read-only, the audit is for consultants and administrators,
 * and the audit's SQL never selects a name — even if a row came back with one,
 * the report would not carry it. Synthetic data only.
 */
import { describe, it, expect, vi, beforeEach } from 'vitest';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Json = any;
const query = vi.fn();
const authenticateRequest = vi.fn();
vi.mock('../../api/_lib/db.js', () => ({ query: (...a: Json[]) => query(...a) }));
vi.mock('../../api/_lib/auth.js', () => ({ cors: () => false, authenticateRequest: (...a: Json[]) => authenticateRequest(...a) }));

const { default: handler, auditPeriod } = await import('../../api/trackers.js');

function call(url: string, method = 'GET') {
  const res: Json = { statusCode: 0, body: null, status(c: number) { this.statusCode = c; return this; }, json(b: Json) { this.body = b; return this; } };
  return Promise.resolve(handler({ method, url, headers: { host: 'x' } } as Json, res)).then(() => res);
}

beforeEach(() => {
  query.mockReset();
  authenticateRequest.mockReset();
});

describe('api/trackers', () => {
  it('refuses writes', async () => {
    authenticateRequest.mockReturnValue({ authenticated: true, user: { id: 1, role: 'consultant' } });
    expect((await call('/api/trackers?view=wounds', 'POST')).statusCode).toBe(405);
  });

  it('the audit is refused to a house officer', async () => {
    authenticateRequest.mockReturnValue({ authenticated: true, user: { id: 2, role: 'house_officer' } });
    const r = await call('/api/trackers?view=audit&from=2026-11&to=2026-12');
    expect(r.statusCode).toBe(403);
    expect(query).not.toHaveBeenCalled();
  });

  it('audit period validation', () => {
    const sp = (f: string, t: string) => new URLSearchParams({ from: f, to: t });
    expect(auditPeriod(sp('2026-11', '2026-12'))).toEqual({ from: '2026-11', to: '2026-12', start: '2026-11-01', end: '2027-01-01' });
    expect(auditPeriod(sp('2026-12', '2026-11'))).toBeNull();
    expect(auditPeriod(sp('2024-01', '2026-12'))).toBeNull();
    expect(auditPeriod(sp('2026-13', '2026-12'))).toBeNull();
  });

  it('a consultant gets the audit; no audit query selects a name, and names on rows do not reach the report', async () => {
    authenticateRequest.mockReturnValue({ authenticated: true, user: { id: 3, role: 'consultant' } });
    query.mockImplementation(async (sql: string) => {
      if (/FROM admissions/.test(sql)) {
        return { rows: [{ id: 1, patient_id: 1, hospital_number: 'HN-T1', first_name: 'Testfirst', last_name: 'Testlast', admission_date: '2026-12-02T10:00:00Z', discharge_date: null, status: 'deceased' }] };
      }
      return { rows: [] };
    });
    const r = await call('/api/trackers?view=audit&from=2026-11&to=2026-12');
    expect(r.statusCode).toBe(200);
    const sqls = query.mock.calls.map(c => String(c[0]));
    expect(sqls.length).toBeGreaterThan(0);
    for (const sql of sqls) expect(sql).not.toMatch(/first_name|last_name|full_name|patient_name|phone|address/i);
    for (const sql of sqls) expect(sql).not.toMatch(/\b(INSERT|UPDATE|DELETE|ALTER|CREATE|DROP)\b/i);
    const body = JSON.stringify(r.body);
    expect(body).not.toContain('Testfirst');
    expect(body).not.toContain('Testlast');
    expect(r.body.totals.admissions).toBe(1);
    expect(r.body.events.deaths[0].hospitalNumber).toBe('HN-T1');
  });

  it('a source that cannot be read is reported, not fatal', async () => {
    authenticateRequest.mockReturnValue({ authenticated: true, user: { id: 3, role: 'admin' } });
    query.mockImplementation(async (sql: string) => { if (/graft_site_analyses/.test(sql)) throw new Error('relation does not exist'); return { rows: [] }; });
    const r = await call('/api/trackers?view=audit&from=2026-12&to=2026-12');
    expect(r.statusCode).toBe(200);
    expect(r.body.unavailable).toContain('graft analyses');
  });

  it('every view only reads', async () => {
    authenticateRequest.mockReturnValue({ authenticated: true, user: { id: 3, role: 'consultant' } });
    query.mockResolvedValue({ rows: [] });
    for (const v of ['wounds', 'wounds&patientId=4', 'followups', 'consumables', 'consumables&patientId=4']) {
      expect((await call(`/api/trackers?view=${v}`)).statusCode).toBe(200);
    }
    for (const c of query.mock.calls) expect(String(c[0])).not.toMatch(/\b(INSERT|UPDATE|DELETE|ALTER|CREATE|DROP)\b/i);
  });
});
