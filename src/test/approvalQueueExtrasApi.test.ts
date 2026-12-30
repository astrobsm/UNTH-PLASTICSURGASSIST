// @vitest-environment node
/**
 * Approval queue extras (owner, 30 Dec 2026): the menu-badge counts, the
 * turnaround report, and telling a doctor their discharge summary was approved
 * or sent back. Synthetic data only.
 */
import { describe, it, expect, vi, beforeEach } from 'vitest';
import fs from 'fs';
import path from 'path';

const state: {
  calls: { sql: string; params: any[] }[];
  summary: any; status: string; columns: { table_name: string; column_name: string }[];
  turnaroundRows: any[]; failCounts: RegExp | null;
} = { calls: [], summary: null, status: 'pending_approval', columns: [], turnaroundRows: [], failCounts: null };

const query = vi.fn(async (sql: string, params: any[] = []) => {
  const s = String(sql);
  state.calls.push({ sql: s, params });
  if (state.failCounts && state.failCounts.test(s)) throw new Error('relation does not exist');
  if (/COUNT\(\*\)::int AS n FROM clinical_encounters/.test(s)) return { rows: [{ n: 2 }] };
  if (/FROM nutrition_assessments WHERE status = 'pending_review'/.test(s)) return { rows: [{ n: '3' }] };
  if (/COUNT\(\*\)::int AS n FROM scribe_treatment_plans/.test(s)) return { rows: [{ n: 1 }] };
  if (/COUNT\(\*\)::int AS n FROM discharge_summaries/.test(s)) return { rows: [{ n: 4 }] };
  if (/information_schema\.columns/.test(s)) return { rows: state.columns };
  if (/WITH items AS/.test(s)) return { rows: state.turnaroundRows };
  if (/SELECT status FROM discharge_summaries WHERE id/.test(s)) return { rows: [{ status: state.status }] };
  if (/FROM discharge_summaries ds\s+LEFT JOIN users u ON u\.id::text = ds\.prepared_by::text/.test(s)) return { rows: state.summary ? [state.summary] : [] };
  if (/INSERT INTO consultant_comments/.test(s)) return { rows: [{ id: params[0], recipient_ids: params[15], inserted: true }] };
  if (/FROM patient_assignments/.test(s)) return { rows: [] };
  return { rows: [] };
});
vi.mock('../../api/_lib/db.js', () => ({ query: (...a: any[]) => (query as any)(...a), getPool: () => ({}) }));

const notifyUsers = vi.fn(async (_to?: string[], _n?: any) => ({ sent: 1, failed: 0 }));
vi.mock('../../api/_lib/notify.js', () => ({ notifyUsers: (to: string[], n: any) => notifyUsers(to, n) }));
vi.mock('../../api/_lib/auth.js', () => ({
  cors: () => false,
  authenticateRequest: (req: any) => (req.headers.role
    ? { authenticated: true, user: { id: Number(req.headers.uid || 2), role: req.headers.role, full_name: 'Dr Test Consultant' } }
    : { authenticated: false, error: 'no' }),
}));
vi.mock('../../api/_lib/idempotency.js', () => ({ idempotent: async () => false, rememberResponse: async () => {} }));

import {
  approvalCounts, approvalTurnaround, turnaroundSql, TURNAROUND_SOURCES, clampDays, notifyDischargeDecision,
} from '../../api/_lib/approvalQueue.js';
import dischargeHandler from '../../api/discharge-summaries.js';

const allColumns = () => TURNAROUND_SOURCES.flatMap(s => s.columns.map(c => ({ table_name: s.table, column_name: c })));
const summary = (x: any = {}) => ({
  id: 31, patient_id: 'p-4', prepared_by: '7', patient_name: 'Dayo Fictional', hospital_number: 'TST-031',
  primary_diagnosis: 'Healed burn', created_at: '2026-12-28T08:00:00Z', prepared_by_name: 'Dr Test Registrar', ...x,
});

function mockRes() {
  const res: any = { statusCode: 0, body: null };
  res.status = (c: number) => { res.statusCode = c; return res; };
  res.json = (b: any) => { res.body = b; return res; };
  res.setHeader = () => res;
  return res;
}
const put = (action: string, body: any, role = 'consultant', uid = 2) =>
  ({ method: 'PUT', query: { action }, body, headers: { role, uid: String(uid), host: 'x' }, url: `/api/discharge-summaries?action=${action}` });

beforeEach(() => {
  state.calls = []; state.summary = summary(); state.status = 'pending_approval'; state.columns = allColumns(); state.turnaroundRows = []; state.failCounts = null;
  query.mockClear(); notifyUsers.mockReset(); notifyUsers.mockResolvedValue({ sent: 1, failed: 0 });
});

describe('menu badge counts', () => {
  it('counts every queue a consultant sees on /approvals', async () => {
    const r = await approvalCounts(query, { id: 2, role: 'consultant' }, { canSignReviews: true });
    expect(r.counts).toEqual({ review: 2, nutrition: 3, scribe_plan: 1, discharge_summary: 4 });
    expect(r.total).toBe(10);
  });

  it('counts only the queues the role may see', async () => {
    const reg = await approvalCounts(query, { id: 3, role: 'registrar' }, { canSignReviews: true });
    expect(reg.counts).toEqual({ review: 2, nutrition: null, scribe_plan: null, discharge_summary: null });
    expect(reg.total).toBe(2);
    const diet = await approvalCounts(query, { id: 4, role: 'dietitian' }, { canSignReviews: false });
    expect(diet.counts).toEqual({ review: null, nutrition: 3, scribe_plan: null, discharge_summary: null });
    const ho = await approvalCounts(query, { id: 5, role: 'house_officer' }, { canSignReviews: false });
    expect(ho.total).toBe(0);
  });

  it('a queue that cannot be read counts as unknown, never fails the rest', async () => {
    state.failCounts = /scribe_treatment_plans/;
    const r = await approvalCounts(query, { id: 1, role: 'admin' }, { canSignReviews: true });
    expect(r.counts.scribe_plan).toBeNull();
    expect(r.total).toBe(2 + 3 + 4);
  });
});

describe('turnaround report', () => {
  it('aggregates median and longest in SQL, by type, by approver and overall', () => {
    const sql = turnaroundSql(TURNAROUND_SOURCES);
    expect(sql).toMatch(/percentile_cont\(0\.5\) WITHIN GROUP \(ORDER BY secs\)/);
    expect(sql).toMatch(/GROUPING SETS \(\(kind\), \(approver_key\), \(\)\)/);
    expect(sql).toMatch(/signed_at - submitted_at/);
    expect(sql).toMatch(/ds\.approved_at - ds\.created_at/);
    expect(sql).toMatch(/reviewed_at - generated_at/);
    // Self-approved items never waited and are left out.
    expect(sql).toMatch(/signed_by IS DISTINCT FROM created_by/);
    expect(sql).toMatch(/approved_by::text IS DISTINCT FROM ds\.prepared_by::text/);
    expect(sql).not.toMatch(/\b(UPDATE|INSERT|DELETE)\b/);
  });

  it('clamps the period', () => {
    expect(clampDays('90')).toBe(90);
    expect(clampDays(undefined)).toBe(30);
    expect(clampDays('abc')).toBe(30);
    expect(clampDays(5000)).toBe(365);
  });

  it('shapes the rows and passes the period as a parameter', async () => {
    state.turnaroundRows = [
      { grp: 'all', kind: null, approver_key: null, approver_name: 'Dr Test Consultant', n: 5, median_secs: '7200', max_secs: '90000' },
      { grp: 'approver', kind: null, approver_key: '2', approver_name: 'Dr Test Consultant', n: 5, median_secs: '7200', max_secs: '90000' },
      { grp: 'type', kind: 'review', approver_key: null, approver_name: 'Dr Test Consultant', n: 3, median_secs: '3600', max_secs: '7200' },
      { grp: 'type', kind: 'discharge_summary', approver_key: null, approver_name: null, n: 2, median_secs: '86400', max_secs: '90000' },
    ];
    const r = await approvalTurnaround(query, 90);
    expect(r.days).toBe(90);
    expect(r.all).toEqual({ n: 5, median_secs: 7200, max_secs: 90000 });
    expect(r.by_type.map(t => t.kind)).toEqual(['review', 'discharge_summary']);
    expect(r.by_approver).toEqual([{ approver_id: '2', approver_name: 'Dr Test Consultant', n: 5, median_secs: 7200, max_secs: 90000 }]);
    const call = state.calls.find(c => /WITH items AS/.test(c.sql))!;
    expect(call.params).toEqual([90]);
  });

  it('leaves out a source whose columns are missing (older discharge_summaries)', async () => {
    state.columns = allColumns().filter(c => !(c.table_name === 'discharge_summaries' && c.column_name === 'approved_at'));
    const r = await approvalTurnaround(query, 30);
    expect(r.sources).not.toContain('discharge_summary');
    const call = state.calls.find(c => /WITH items AS/.test(c.sql))!;
    expect(call.sql).not.toMatch(/FROM discharge_summaries/);
  });

  it('returns an empty report when no source exists', async () => {
    state.columns = [];
    const r = await approvalTurnaround(query, 30);
    expect(r).toMatchObject({ all: null, by_type: [], by_approver: [], sources: [] });
    expect(state.calls.some(c => /WITH items AS/.test(c.sql))).toBe(false);
  });
});

describe('discharge summary decision → the doctor who prepared it', () => {
  const consultant = { id: 2, role: 'consultant', full_name: 'Dr Test Consultant' };

  it('approved: a push to the preparer with a link to the Discharge section', async () => {
    await notifyDischargeDecision(query, notifyUsers, { summary: summary(), user: consultant, outcome: 'approved' });
    expect(notifyUsers).toHaveBeenCalledTimes(1);
    const [to, n] = notifyUsers.mock.calls[0] as [string[], any];
    expect(to).toEqual(['7']);
    expect(n.title).toBe('Discharge summary approved for Dayo Fictional');
    expect(n.url).toBe('/patients/p-4?section=discharge');
    expect(state.calls.some(c => /consultant_comments/.test(c.sql))).toBe(false);
  });

  it('sent back: the reason goes to their "For your action" inbox, and a push', async () => {
    const r = await notifyDischargeDecision(query, notifyUsers, { summary: summary(), user: consultant, outcome: 'returned', reason: 'Add the follow-up date' });
    const ins = state.calls.find(c => /INSERT INTO consultant_comments/.test(c.sql))!;
    expect(ins.params[1]).toBe('discharge');
    expect(ins.params[2]).toBe('31');
    expect(ins.params[3]).toBe('Discharge summary sent back for changes: Add the follow-up date');
    expect(ins.params[11]).toBe('7'); // submitter = preparer
    expect(ins.params[15]).toEqual(['7']); // recipients
    expect(r.comment_id).toBe(ins.params[0]);
    const [to, n] = notifyUsers.mock.calls[0] as [string[], any];
    expect(to).toEqual(['7']);
    expect(n.body).toBe('Dr Test Consultant: Add the follow-up date');
  });

  it('never throws when the push fails, and tells nobody when approving their own summary', async () => {
    notifyUsers.mockRejectedValue(new Error('push service down'));
    await expect(notifyDischargeDecision(query, notifyUsers, { summary: summary(), user: consultant, outcome: 'approved' })).resolves.toMatchObject({ pushed: false });
    notifyUsers.mockReset();
    await notifyDischargeDecision(query, notifyUsers, { summary: summary({ prepared_by: '2' }), user: consultant, outcome: 'approved' });
    expect(notifyUsers).not.toHaveBeenCalled();
    await expect(notifyDischargeDecision(query, notifyUsers, { summary: null, user: consultant, outcome: 'approved' })).resolves.toMatchObject({ pushed: false });
  });
});

describe('PUT /discharge-summaries approve / reject', () => {
  it('approve pushes the preparer, and still succeeds when the push fails', async () => {
    let res = mockRes();
    await dischargeHandler(put('approve', { summaryId: 31, fromQueue: true }) as any, res);
    expect(res.statusCode).toBe(200);
    expect(notifyUsers).toHaveBeenCalledWith(['7'], expect.objectContaining({ title: 'Discharge summary approved for Dayo Fictional' }));

    notifyUsers.mockRejectedValue(new Error('push service down'));
    res = mockRes();
    await dischargeHandler(put('approve', { summaryId: 31, fromQueue: true }) as any, res);
    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
  });

  it('reject routes the reason to the inbox and returns the comment id', async () => {
    const res = mockRes();
    await dischargeHandler(put('reject', { summaryId: 31, reason: 'Add the follow-up date', fromQueue: true }) as any, res);
    expect(res.statusCode).toBe(200);
    expect(res.body.comment_id).toMatch(/^cc_/);
    expect(notifyUsers).toHaveBeenCalledWith(['7'], expect.objectContaining({ title: 'Discharge summary sent back for Dayo Fictional' }));
  });

  it('refuses non-consultants before anything is sent', async () => {
    const res = mockRes();
    await dischargeHandler(put('approve', { summaryId: 31 }, 'registrar', 9) as any, res);
    expect(res.statusCode).toBe(403);
    expect(notifyUsers).not.toHaveBeenCalled();
  });
});

describe('wiring', () => {
  const read = (p: string) => fs.readFileSync(path.resolve(__dirname, '../..', p), 'utf8');
  it('clinical-encounters serves the counts and the role-gated, read-only turnaround', () => {
    const api = read('api/clinical-encounters.js');
    expect(api).toMatch(/approval_counts/);
    expect(api).toMatch(/approvalCounts\(query, user, \{ canSignReviews: await canSign\(user\) \}\)/);
    expect(api).toMatch(/if \(!TURNAROUND_ROLES\.includes\(user\?\.role\)\) return res\.status\(403\)/);
    expect(api.indexOf("searchParams.get('approval_counts')")).toBeGreaterThan(api.indexOf('authenticateRequest(req)'));
  });
});
