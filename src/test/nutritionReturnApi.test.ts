// @vitest-environment node
/**
 * Nutrition records sent back from the approval queue (31 Dec 2026): pending →
 * draft with the reason kept in the record's JSON, the author told; a save drops
 * the note but keeps a review-sent plan's link; and the meal plan a signed
 * condition review sent is read back with the dietitian's response.
 * Synthetic data only.
 */
import { describe, it, expect, vi, beforeEach } from 'vitest';

const calls: Array<{ sql: string; params: any[] }> = [];
let next: any[] = [];
const notifyUsers = vi.fn();
vi.mock('../../api/_lib/db.js', () => ({
  query: vi.fn(async (sql: string, params: any[] = []) => { calls.push({ sql, params }); return { rows: next.shift() ?? [], rowCount: 0 }; }),
}));
vi.mock('../../api/_lib/auth.js', () => ({
  cors: () => false,
  authenticateRequest: (req: any) => (req.headers.role ? { authenticated: true, user: { id: 1, full_name: 'Dt Test Approver', role: req.headers.role } } : { authenticated: false, error: 'no' }),
}));
vi.mock('../../api/_lib/notify.js', () => ({ notifyUsers: (...a: any[]) => notifyUsers(...a) }));

import { returnForChanges, mergeOnSave, reviewMealPlan, transition, RETURN_KEY } from '../../api/_lib/nutrition.js';
import { notifyNutritionReturn } from '../../api/_lib/approvalQueue.js';
import handler from '../../api/nutrition.js';

const res = () => ({ statusCode: 200, body: null as any, status(c: number) { this.statusCode = c; return this; }, json(b: any) { this.body = b; return this; } }) as any;
const req = (role: string, url: string, body: any = {}, method = 'POST') => ({ method, url, headers: { host: 'x', role }, body });
const dietitian = { id: 1, role: 'dietitian', full_name: 'Dt Test Approver' };

beforeEach(() => { calls.length = 0; next = []; notifyUsers.mockReset(); notifyUsers.mockResolvedValue({ sent: 1, failed: 0 }); });

describe('returnForChanges', () => {
  it('needs a reason of 3+ characters and an approver', async () => {
    expect((await returnForChanges('plan', 9, 1, dietitian, 'ab')).status).toBe(400);
    expect((await returnForChanges('plan', 9, 1, { id: 2, role: 'registrar' }, 'Fix the protein')).status).toBe(403);
    expect((await returnForChanges('nope' as any, 9, 1, dietitian, 'Fix the protein')).status).toBe(400);
  });

  it('refuses a stale version or a record that is not pending', async () => {
    next = [[{ id: 9, status: 'pending_review', version: 3, patient_id: '1' }]];
    expect((await returnForChanges('plan', 9, 1, dietitian, 'Fix the protein')).status).toBe(409);
    next = [[{ id: 9, status: 'approved', version: 1, patient_id: '1' }]];
    expect((await returnForChanges('plan', 9, 1, dietitian, 'Fix the protein')).status).toBe(409);
  });

  it('puts a pending plan back to draft with the note in solver, version-checked', async () => {
    next = [[{ id: 9, status: 'pending_review', version: 2, patient_id: '1' }], [{ id: 9, status: 'draft', version: 3, patient_id: '1' }]];
    const r = await returnForChanges('plan', 9, 2, dietitian, '  Too much salt for CKD  ');
    expect(r.status).toBe(200);
    const upd = calls.find(c => /UPDATE nutrition_meal_plans SET status = 'draft'/.test(c.sql))!;
    expect(upd.sql).toMatch(/solver = COALESCE\(solver, '\{\}'::jsonb\) \|\| jsonb_build_object\('review_return'/);
    expect(upd.sql).toMatch(/AND status = 'pending_review'/);
    const note = JSON.parse(upd.params[2]);
    expect(note).toMatchObject({ reason: 'Too much salt for CKD', by_name: 'Dt Test Approver', by_role: 'dietitian' });
  });

  it('an assessment keeps the note in summary', async () => {
    next = [[{ id: 4, status: 'pending_review', version: 1, patient_id: '1' }], [{ id: 4, status: 'draft', version: 2 }]];
    await returnForChanges('assessment', 4, 1, dietitian, 'Recheck the weight');
    expect(calls.some(c => /UPDATE nutrition_assessments SET status = 'draft', summary = COALESCE\(summary/.test(c.sql))).toBe(true);
  });

  it('submitting again drops the note', async () => {
    next = [[{ id: 9, status: 'draft', version: 3, patient_id: '1' }], [{ id: 9, status: 'pending_review', version: 4 }]];
    await transition('plan', 9, 3, dietitian, 'pending_review');
    expect(calls.some(c => /SET status = 'pending_review', solver = COALESCE\(solver, '\{\}'::jsonb\) - 'review_return'/.test(c.sql))).toBe(true);
  });
});

describe('mergeOnSave', () => {
  it('drops a stale return note', () => {
    expect(mergeOnSave('assessment', 'summary', { level: 'high', [RETURN_KEY]: { reason: 'x' } }, {}, dietitian)).toEqual({ level: 'high' });
  });
  it("keeps a review-sent plan's link and records who amended it", () => {
    const cur = { encounter_id: '77', source: 'condition_review', created_by_id: 5, review_return: { reason: 'old' } };
    const out = mergeOnSave('plan', 'solver', { options: {} }, cur, dietitian);
    expect(out).toMatchObject({ options: {}, encounter_id: '77', source: 'condition_review', amended_by_name: 'Dt Test Approver', amended_by_role: 'dietitian' });
    expect(out.review_return).toBeUndefined();
  });
  it('the author revising their own plan is not an amendment', () => {
    const out = mergeOnSave('plan', 'solver', {}, { encounter_id: '77', source: 'condition_review', created_by_id: 1 }, dietitian);
    expect(out.amended_by_name).toBeUndefined();
    expect(out.encounter_id).toBe('77');
  });
});

describe('POST ?action=return', () => {
  it('a dietitian sends it back; the author gets a routed comment and a push', async () => {
    // the tables were ensured by the tests above (once per module instance)
    next = [
      [{ id: 9, status: 'pending_review', version: 2, patient_id: '42', created_by: 5, created_by_name: 'Dr Test Author' }],
      [{ id: 9, status: 'draft', version: 3, patient_id: '42', created_by: 5, created_by_name: 'Dr Test Author', config_version: '1' }],
    ];
    const r = res();
    await handler(req('dietitian', '/api/nutrition?action=return&kind=plan&id=9', { version: 2, reason: 'Add a snack at night' }), r);
    expect(r.statusCode).toBe(200);
    expect(r.body.record.status).toBe('draft');
    expect(calls.some(c => /INSERT INTO consultant_comments/.test(c.sql))).toBe(true);
    expect(notifyUsers).toHaveBeenCalled();
    expect(notifyUsers.mock.calls[0][1].title).toMatch(/^Meal plan sent back/);
    expect(notifyUsers.mock.calls[0][1].body).toMatch(/Add a snack at night/);
  });
  it('a registrar may not send it back', async () => {
    next = [[{ id: 9, status: 'pending_review', version: 2, patient_id: '42' }]];
    const r = res();
    await handler(req('registrar', '/api/nutrition?action=return&kind=plan&id=9', { version: 2, reason: 'Add a snack' }), r);
    expect(r.statusCode).toBe(403);
    expect(notifyUsers).not.toHaveBeenCalled();
  });
});

describe('notifyNutritionReturn', () => {
  it('tells nobody when approvers send back their own record, and never throws', async () => {
    const q = vi.fn(async () => ({ rows: [] }));
    const notify = vi.fn();
    expect(await notifyNutritionReturn(q, notify, { kind: 'plan', record: { id: 1, patient_id: '1', created_by: 1 }, user: dietitian, reason: 'x y z' }))
      .toEqual({ pushed: false, comment_id: null });
    expect(notify).not.toHaveBeenCalled();
    const bad = vi.fn(async () => { throw new Error('db down'); });
    const errSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    const out = await notifyNutritionReturn(bad, vi.fn(async () => ({ sent: 1 })), { kind: 'assessment', record: { id: 2, patient_id: '1', created_by: 5 }, user: dietitian, reason: 'Recheck' });
    expect(out.pushed).toBe(true); // the comment failed, the push to the author still went
    errSpy.mockRestore();
  });
});

describe('reviewMealPlan', () => {
  it('finds the plan by the review id, and the plan that replaced it', async () => {
    next = [[{ id: 9, status: 'superseded', superseded_by: 12, plan: { days: [] } }], [{ id: 12, status: 'approved', approved_by_name: 'Dt X' }]];
    const r = await reviewMealPlan(77);
    expect(calls.find(c => /solver->>'encounter_id' = \$1/.test(c.sql))!.params).toEqual(['77']);
    expect(r.replaced_by.id).toBe(12);
  });
  it('none yet', async () => {
    expect(await reviewMealPlan(78)).toEqual({ plan: null, replaced_by: null });
  });
});
