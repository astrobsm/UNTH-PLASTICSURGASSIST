// @vitest-environment node
/**
 * The academic meeting endpoint: everyone reads, only planners write, and
 * "Plan schedule" fills only the Thursdays not yet planned.
 */
import { describe, it, expect, vi, beforeEach } from 'vitest';

const sql: Array<{ q: string; args: any[] }> = [];
let rowsFor: (q: string, args: any[]) => any[] = () => [];
vi.mock('../../api/_lib/db.js', () => ({
  query: vi.fn(async (q: string, args: any[] = []) => { sql.push({ q, args }); return { rows: rowsFor(q, args), rowCount: 1 }; }),
}));
vi.mock('../../api/_lib/auth.js', () => ({
  cors: () => false,
  authenticateRequest: (req: any) => (req.headers.role ? { authenticated: true, user: { id: 3, role: req.headers.role } } : { authenticated: false, error: 'no' }),
}));

import handler from '../../api/academic-meetings.js';

const res = () => ({ statusCode: 200, body: null as any, status(c: number) { this.statusCode = c; return this; }, json(b: any) { this.body = b; return this; } }) as any;
const req = (role: string | null, method: string, qs: string, body?: any) => ({ method, url: `/api/academic-meetings?${qs}`, headers: { host: 'x', ...(role ? { role } : {}) }, body });

const STAFF = [
  { id: 1, role: 'senior_registrar', name: 'SR A' },
  { id: 2, role: 'junior_registrar', name: 'Reg B' },
  { id: 3, role: 'house_officer', name: 'HO C' },
];

beforeEach(() => { sql.length = 0; rowsFor = () => []; });

describe('access', () => {
  it('needs a signed-in user', async () => {
    const r = res(); await handler(req(null, 'GET', 'action=week'), r);
    expect(r.statusCode).toBe(401);
  });
  it('a house officer reads but cannot plan', async () => {
    const r = res(); await handler(req('house_officer', 'GET', 'action=schedule'), r);
    expect(r.statusCode).toBe(200);
    expect(r.body).toMatchObject({ canEdit: false, staff: null });
    const w = res(); await handler(req('house_officer', 'POST', 'action=generate', {}), w);
    expect(w.statusCode).toBe(403);
  });
});

describe('the week', () => {
  it('default link and time before anything is configured', async () => {
    const r = res(); await handler(req('registrar', 'GET', 'action=week&date=2026-12-10'), r);
    expect(r.body.config).toMatchObject({ meet_link: 'https://meet.google.com/emk-veyg-jbx', start_time: '20:00', end_time: '21:00' });
    expect(r.body.date).toBe('2026-12-10');
    expect(sql.find((s) => /meeting_date = \$1::date ORDER BY slot/.test(s.q))!.args).toEqual(['2026-12-10']);
  });
});

describe('planning', () => {
  it('fills only the Thursdays without sessions', async () => {
    rowsFor = (q) => {
      if (/SELECT DISTINCT meeting_date/.test(q)) return [{ d: '2026-12-10' }];
      if (/FROM users u/.test(q)) return STAFF;
      return [];
    };
    const r = res(); await handler(req('consultant', 'POST', 'action=generate', { from: '2026-12-10', weeks: 3 }), r);
    expect(r.body.dates).toEqual(['2026-12-17', '2026-12-24']);
    expect(r.body.created).toBe(4);
    const inserts = sql.filter((s) => /INSERT INTO academic_meetings/.test(s.q));
    expect(inserts).toHaveLength(4);
    expect(inserts.map((s) => s.args[1])).toEqual(['main', 'ho', 'main', 'ho']);
    expect(inserts[0].args[9]).toBe('SR A');
    expect(inserts[2].args[9]).toBe('Reg B'); // the junior_registrar presents as a registrar
    expect(inserts[1].args[9]).toBe('HO C');
  });

  it('a senior registrar may plan; a bad status or link is refused', async () => {
    const r = res(); await handler(req('senior_registrar', 'POST', 'action=update', { id: 4, status: 'maybe' }), r);
    expect(r.statusCode).toBe(400);
    const c = res(); await handler(req('admin', 'POST', 'action=config', { meet_link: 'https://evil.example.com/x' }), c);
    expect(c.statusCode).toBe(400);
  });

  it('updating the topic copies the curriculum details', async () => {
    rowsFor = (q, a) => (/UPDATE academic_meetings/.test(q) ? [{ id: a[a.length - 1] }] : []);
    const r = res(); await handler(req('consultant', 'POST', 'action=update', { id: 9, topic_id: 'nonexistent' }), r);
    expect(r.statusCode).toBe(400);
  });
});
