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
const CONSULTANTS = [{ id: 21, role: 'consultant', name: 'Prof Zed' }, { id: 20, role: 'consultant', name: 'Dr Ama' }];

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

  it('gives each Thursday a consultant moderator in turn, after the last one', async () => {
    rowsFor = (q) => {
      if (/SELECT DISTINCT meeting_date::text AS d FROM academic_meetings\s+WHERE meeting_date = ANY\(\$1::date\[\]\) AND moderator_id IS NULL/.test(q)) return [{ d: '2026-12-10' }, { d: '2026-12-17' }, { d: '2026-12-24' }];
      if (/SELECT DISTINCT meeting_date/.test(q)) return [{ d: '2026-12-10' }];
      if (/SELECT moderator_id FROM academic_meetings/.test(q)) return [{ moderator_id: '20' }];
      if (/u.role = 'consultant'/.test(q)) return CONSULTANTS;
      if (/FROM users u/.test(q)) return STAFF;
      return [];
    };
    const r = res(); await handler(req('consultant', 'POST', 'action=generate', { from: '2026-12-10', weeks: 3 }), r);
    expect(r.body.moderated).toBe(3);
    const ups = sql.filter((s) => /UPDATE academic_meetings SET moderator_id/.test(s.q));
    expect(ups.map((s) => [s.args[1], s.args[2]])).toEqual([['Prof Zed', '2026-12-10'], ['Dr Ama', '2026-12-17'], ['Prof Zed', '2026-12-24']]);
    expect(ups.every((s) => /moderator_id IS NULL/.test(s.q))).toBe(true); // never overwrites a chosen moderator
  });

  it('fills moderators even when every Thursday is already planned', async () => {
    rowsFor = (q) => {
      if (/moderator_id IS NULL ORDER BY 1/.test(q)) return [{ d: '2026-12-10' }];
      if (/SELECT DISTINCT meeting_date/.test(q)) return [{ d: '2026-12-10' }];
      if (/u.role = 'consultant'/.test(q)) return CONSULTANTS;
      return [];
    };
    const r = res(); await handler(req('consultant', 'POST', 'action=generate', { from: '2026-12-10', weeks: 1 }), r);
    expect(r.body).toMatchObject({ created: 0, moderated: 1 });
    expect(sql.find((s) => /UPDATE academic_meetings SET moderator_id/.test(s.q))!.args).toEqual(['20', 'Dr Ama', '2026-12-10']);
  });

  it('the moderator chosen by hand must be a consultant', async () => {
    rowsFor = (q) => (/u.role = 'consultant'/.test(q) ? CONSULTANTS : /UPDATE academic_meetings/.test(q) ? [{ id: 1 }, { id: 2 }] : []);
    const bad = res(); await handler(req('senior_registrar', 'POST', 'action=moderator', { date: '2026-12-10', moderator_id: '3' }), bad);
    expect(bad.statusCode).toBe(400);
    const ok = res(); await handler(req('senior_registrar', 'POST', 'action=moderator', { date: '2026-12-10', moderator_id: '21' }), ok);
    expect(ok.body.sessions).toHaveLength(2);
    expect(sql.filter((s) => /SET moderator_id/.test(s.q)).pop()!.args).toEqual(['21', 'Prof Zed', '2026-12-10']);
    const no = res(); await handler(req('house_officer', 'POST', 'action=moderator', { date: '2026-12-10', moderator_id: '21' }), no);
    expect(no.statusCode).toBe(403);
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

describe('previous presentations', () => {
  it('pages back newest first and says when there is more', async () => {
    rowsFor = (q, args) => {
      if (/SELECT DISTINCT meeting_date::text AS d FROM academic_meetings WHERE meeting_date < \$1::date ORDER BY d DESC LIMIT \$2/.test(q)) {
        return ['2026-12-10', '2026-12-03', '2026-11-26'].slice(0, args[1]).map((d) => ({ d }));
      }
      if (/meeting_date = ANY\(\$1::date\[\]\) ORDER BY meeting_date DESC/.test(q)) return args[0].map((d: string, i: number) => ({ id: i, meeting_date: d }));
      return [];
    };
    const r = res(); await handler(req('house_officer', 'GET', 'action=past&before=2026-12-14&limit=2'), r);
    expect(r.statusCode).toBe(200);
    expect(r.body.more).toBe(true);
    expect(r.body.canEdit).toBe(false);
    expect(r.body.sessions.map((s: any) => s.meeting_date)).toEqual(['2026-12-10', '2026-12-03']);
    const dates = sql.find((s) => /ORDER BY d DESC/.test(s.q))!;
    expect(dates.args).toEqual(['2026-12-14', 3]);
    // a past read never re-shares presenters
    expect(sql.some((s) => /UPDATE academic_meetings/.test(s.q))).toBe(false);
  });

  it('the last page has no more, and a bad date falls back to today', async () => {
    rowsFor = (q) => (/ORDER BY d DESC/.test(q) ? [{ d: '2026-11-26' }] : /= ANY/.test(q) ? [{ id: 1, meeting_date: '2026-11-26' }] : []);
    const r = res(); await handler(req('consultant', 'GET', 'action=past&before=yesterday'), r);
    expect(r.body).toMatchObject({ more: false, canEdit: true });
    expect(sql.find((s) => /ORDER BY d DESC/.test(s.q))!.args[0]).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  });

  it('nothing held yet', async () => {
    const r = res(); await handler(req('registrar', 'GET', 'action=past'), r);
    expect(r.body).toMatchObject({ sessions: [], more: false });
  });
});

describe('swap', () => {
  const pair = (slots: string[]) => (q: string) => (/SELECT id, slot FROM academic_meetings/.test(q) ? slots.map((slot, i) => ({ id: i + 1, slot })) : /UPDATE academic_meetings m/.test(q) ? [{ id: 1 }, { id: 2 }] : []);

  it('exchanges topics and presenters in one statement', async () => {
    rowsFor = pair(['ho', 'ho']);
    const r = res(); await handler(req('consultant', 'POST', 'action=swap', { a: 1, b: 2 }), r);
    expect(r.statusCode).toBe(200);
    expect(r.body.sessions).toHaveLength(2);
    const u = sql.filter((s) => /UPDATE academic_meetings m/.test(s.q));
    expect(u).toHaveLength(1);
    expect(u[0].q).toMatch(/topic_id = o\.topic_id/);
    expect(u[0].q).toMatch(/presenter_id = o\.presenter_id/);
    expect(u[0].q).not.toMatch(/status = o\.|notes = o\.|moderator_id = o\.|meeting_date = o\./);
    expect(u[0].args).toEqual([1, 2]);
  });

  it('can leave the presenters where they are', async () => {
    rowsFor = pair(['main', 'main']);
    const r = res(); await handler(req('senior_registrar', 'POST', 'action=swap', { a: 1, b: 2, presenters: false }), r);
    expect(r.statusCode).toBe(200);
    expect(sql.find((s) => /UPDATE academic_meetings m/.test(s.q))!.q).not.toMatch(/presenter_id = o\./);
  });

  it('refuses a main with a house officer slot, the same session twice, a missing one, and a reader', async () => {
    rowsFor = pair(['main', 'ho']);
    let r = res(); await handler(req('consultant', 'POST', 'action=swap', { a: 1, b: 2 }), r);
    expect(r.statusCode).toBe(400);
    r = res(); await handler(req('consultant', 'POST', 'action=swap', { a: 1, b: 1 }), r);
    expect(r.statusCode).toBe(400);
    rowsFor = pair(['ho']);
    r = res(); await handler(req('consultant', 'POST', 'action=swap', { a: 1, b: 9 }), r);
    expect(r.statusCode).toBe(404);
    r = res(); await handler(req('house_officer', 'POST', 'action=swap', { a: 1, b: 2 }), r);
    expect(r.statusCode).toBe(403);
    expect(sql.some((s) => /UPDATE academic_meetings m/.test(s.q))).toBe(false);
  });
});
