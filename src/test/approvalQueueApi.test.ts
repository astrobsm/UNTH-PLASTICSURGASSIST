// @vitest-environment node
/**
 * Approval queue (owner, 30 Dec 2026): push to signers when a review is
 * submitted for approval, the daily reminder cron, and returning a review to
 * its author. Synthetic data only.
 */
import { describe, it, expect, vi, beforeEach } from 'vitest';
import fs from 'fs';
import path from 'path';

const state: { enc: any; users: any[]; overdue: number; updates: any[] } = { enc: null, users: [], overdue: 0, updates: [] };

vi.mock('../../api/_lib/db.js', () => {
  const query = vi.fn(async (sql: string, params: any[] = []) => {
    const s = String(sql);
    if (/FROM clinical_governance_settings/.test(s)) return { rows: [] };
    if (/SELECT id FROM users/.test(s)) return { rows: state.users };
    if (/FROM patients/.test(s)) return { rows: [{ first_name: 'Ada', last_name: 'Testpatient', hospital_number: 'TST-001' }] };
    if (/SELECT \* FROM clinical_encounters WHERE id/.test(s)) return { rows: state.enc ? [state.enc] : [] };
    if (/COUNT\(\*\)::int AS n FROM clinical_encounters/.test(s)) return { rows: [{ n: state.overdue }] };
    if (/UPDATE clinical_encounters SET status = 'draft'/.test(s)) {
      state.updates.push(params);
      return { rows: [{ ...state.enc, status: 'draft', submitted_at: null, version: state.enc.version + 1 }] };
    }
    return { rows: [] };
  });
  return { query, getPool: () => ({}) };
});

import {
  notifyReviewSubmitted, sendApprovalReminder, cronAuthorised, returnEncounter, reviewDeepLink, encounterTitle, signerUserIds,
} from '../../api/_lib/clinicalEncounters.js';

const pendingEnc = (x: any = {}) => ({
  id: 41, patient_id: 'p-9', encounter_type: 'condition_review', status: 'pending_review', version: 3,
  data: { procedureId: 'leg_ulcer' }, summary: { title: 'Chronic leg ulcer review' },
  created_by: 5, created_by_name: 'Dr Test House', created_by_role: 'house_officer', ...x,
});

beforeEach(() => {
  state.enc = null; state.users = []; state.overdue = 0; state.updates = [];
});

describe('push when a review is submitted for approval', () => {
  it('tells every signer except the submitter, with a deep link to the review', async () => {
    state.users = [{ id: 1 }, { id: 5 }, { id: 8 }];
    const notify = vi.fn(async () => ({ sent: 2, failed: 0 }));
    await notifyReviewSubmitted(pendingEnc(), { id: 5, full_name: 'Dr Test House', role: 'house_officer' }, notify);
    expect(notify).toHaveBeenCalledTimes(1);
    const [to, n] = (notify.mock.calls[0] as unknown) as [string[], any];
    expect(to).toEqual(['1', '8']);
    expect(n.title).toBe('Review awaiting approval');
    expect(n.body).toBe('Chronic leg ulcer review for Ada Testpatient by Dr Test House');
    expect(n.url).toBe('/patients/p-9?section=condition%3Aleg_ulcer&review=41');
  });

  it('says nothing for a signed review, and never throws', async () => {
    state.users = [{ id: 1 }];
    const notify = vi.fn(async () => { throw new Error('push service down'); });
    await expect(notifyReviewSubmitted(pendingEnc({ status: 'signed' }), { id: 5 }, notify)).resolves.toEqual({ sent: 0, failed: 0 });
    expect(notify).not.toHaveBeenCalled();
    await expect(notifyReviewSubmitted(pendingEnc(), { id: 5 }, notify)).resolves.toEqual({ sent: 0, failed: 0 });
  });

  it('finds signers among active, approved accounts of this app with a sign role or admin', async () => {
    const { query } = await import('../../api/_lib/db.js') as any;
    state.users = [{ id: 3 }];
    expect(await signerUserIds()).toEqual(['3']);
    const call = query.mock.calls.find((c: any[]) => /SELECT id FROM users/.test(c[0]));
    expect(call[0]).toMatch(/COALESCE\(is_active, TRUE\)/);
    expect(call[0]).toMatch(/app_id = 'psa' OR app_id IS NULL/);
    expect(call[1][0]).toEqual(expect.arrayContaining(['consultant', 'registrar', 'admin', 'super_admin']));
    expect(call[1][0]).not.toContain('house_officer');
  });
});

describe('daily reminder', () => {
  it('sends nothing when no review has waited a day', async () => {
    const notify = vi.fn();
    expect(await sendApprovalReminder(notify)).toMatchObject({ overdue: 0, sent: 0 });
    expect(notify).not.toHaveBeenCalled();
  });

  it('counts the reviews waiting more than 24 h for every signer', async () => {
    state.overdue = 3; state.users = [{ id: 1 }, { id: 2 }];
    const notify = vi.fn(async () => ({ sent: 2, failed: 0 }));
    expect(await sendApprovalReminder(notify)).toMatchObject({ overdue: 3, recipients: 2, sent: 2 });
    const [to, n] = (notify.mock.calls[0] as unknown) as [string[], any];
    expect(to).toEqual(['1', '2']);
    expect(n.body).toBe('3 reviews have waited more than 24 hours for approval.');
    expect(n.url).toBe('/approvals');
  });

  it('accepts only the exact CRON_SECRET bearer, and nothing when it is unset', () => {
    const req = (h?: string) => ({ headers: h ? { authorization: h } : {} });
    expect(cronAuthorised(req('Bearer s3cret-test'), 's3cret-test')).toBe(true);
    expect(cronAuthorised(req('Bearer wrong-value'), 's3cret-test')).toBe(false);
    expect(cronAuthorised(req(), 's3cret-test')).toBe(false);
    expect(cronAuthorised(req('Bearer '), '')).toBe(false);
    expect(cronAuthorised(req('Bearer undefined'), undefined as any)).toBe(false);
  });
});

describe('return a review to its author', () => {
  const consultant = { id: 2, role: 'consultant', full_name: 'Dr Test Consultant' };

  it('puts a pending review back to draft, version-checked', async () => {
    state.enc = pendingEnc();
    const r: any = await returnEncounter(41, 3, consultant, 'Add the ABPI result');
    expect(r.status).toBe(200);
    expect(r.encounter.status).toBe('draft');
    expect(r.comment).toBe('Add the ABPI result');
    expect(state.updates[0]).toEqual([41, 3]);
  });

  it('refuses non-signers, other statuses, stale versions and an empty comment', async () => {
    state.enc = pendingEnc();
    expect((await returnEncounter(41, 3, { id: 5, role: 'house_officer' }, 'Please fix')).status).toBe(403);
    expect((await returnEncounter(41, 2, consultant, 'Please fix')).status).toBe(409);
    expect((await returnEncounter(41, undefined, consultant, 'Please fix')).status).toBe(409);
    expect((await returnEncounter(41, 3, consultant, '  ')).status).toBe(400);
    state.enc = pendingEnc({ status: 'signed' });
    expect((await returnEncounter(41, 3, consultant, 'Please fix')).status).toBe(409);
    state.enc = null;
    expect((await returnEncounter(41, 3, consultant, 'Please fix')).status).toBe(404);
    expect(state.updates).toHaveLength(0);
  });

  it('names and links reviews the way the dashboard does', () => {
    expect(encounterTitle({ encounter_type: 'initial', data: {}, summary: {} })).toBe('Initial clerking');
    expect(encounterTitle({ encounter_type: 'wound_review', data: {}, summary: {} })).toBe('wound review');
    expect(reviewDeepLink({ id: 7, patient_id: 'p-1', encounter_type: 'wound_review', data: {} })).toBe('/patients/p-1?review=7');
  });
});

describe('wiring', () => {
  const read = (p: string) => fs.readFileSync(path.resolve(__dirname, '../..', p), 'utf8');
  const api = read('api/clinical-encounters.js');

  it('handles the cron before user auth, guarded by CRON_SECRET', () => {
    const cron = api.indexOf("action === 'approval_reminder'");
    expect(cron).toBeGreaterThan(0);
    expect(cron).toBeLessThan(api.indexOf('authenticateRequest(req)'));
    expect(api).toMatch(/if \(!cronAuthorised\(req\)\) return res\.status\(401\)/);
  });

  it('pushes signers on submit, and returns through the consultant-comment system', () => {
    expect(api).toMatch(/if \(r\.encounter\.status === 'pending_review'\) await notifyReviewSubmitted\(r\.encounter, user, notifyUsers\)/);
    expect(api).toMatch(/action === 'return'/);
    expect(api).toMatch(/insertRoutedComment\(query, \{\s*entity_type: 'encounter'/);
    expect(api).toMatch(/auditClinical\(user, \{ action: 'return'/);
    expect(read('api/consultant-comments.js')).toMatch(/insertRoutedComment\(query,/);
  });

  it('schedules the reminder daily at 06:00 UTC (07:00 WAT) with no unknown keys', () => {
    const v = JSON.parse(read('vercel.json'));
    expect(v.crons).toContainEqual({ path: '/api/cron/approval-reminder', schedule: '0 6 * * *' });
    for (const c of v.crons) expect(Object.keys(c).sort()).toEqual(['path', 'schedule']);
    expect(v.rewrites[0]).toEqual({ source: '/api/cron/approval-reminder', destination: '/api/clinical-encounters?action=approval_reminder' });
    expect(JSON.stringify(v)).not.toMatch(/"comment"/);
  });

  it('nutrition has an approver-only cross-patient pending list', () => {
    const n = read('api/nutrition.js');
    expect(n).toMatch(/resource === 'pending'/);
    expect(n).toMatch(/if \(!canApprove\(user\) && !\['admin', 'super_admin'\]\.includes\(user\?\.role\)\) return res\.status\(200\)\.json\(\{ assessments: \[\], plans: \[\]/);
    expect(read('api/_lib/nutrition.js')).toMatch(/WHERE x\.status = 'pending_review'/);
  });
});
