// @vitest-environment node
/**
 * Academic meeting presenters follow the unit's active staff: a house officer
 * who joins after the schedule was planned is given slots, one who is
 * deactivated / signed out is replaced, and the coming Thursday is not
 * disturbed while its presenter is still here.
 */
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { gradeOfRole, rosterSignature, syncPresenters } from '../../api/_lib/academicSchedule.js';

const HO_A = { id: '11', name: 'Dr Test Alpha', role: 'house_officer' };
const HO_B = { id: '12', name: 'Dr Test Beta', role: 'intern' };
const HO_C = { id: '13', name: 'Dr Test Gamma', role: 'house_officer' };
const thursdays = ['2026-12-17', '2026-12-24', '2026-12-31', '2027-01-07', '2027-01-14', '2027-01-21', '2027-01-28', '2027-02-04'];
const hoSessions = (presenter: string | null) => thursdays.map((d, i) => ({ id: 100 + i, meeting_date: d, grade: 'house_officer', presenter_id: presenter }));
const apply = (sessions: any[], changes: any[]) => sessions.map(s => { const c = changes.find(x => x.id === s.id); return c ? { ...s, presenter_id: c.presenter?.id ?? null } : s; });

describe('syncPresenters', () => {
  it('interns count as house officers', () => {
    expect(gradeOfRole('intern')).toBe('house_officer');
    expect(gradeOfRole('house_officer')).toBe('house_officer');
  });

  it('the reported case: every slot was given to one house officer; the second is brought in, alternating, without moving the coming Thursday', () => {
    const sessions = hoSessions(HO_A.id);
    const changes = syncPresenters({ sessions, staff: { house_officer: [HO_A, HO_B] }, changedGrades: ['house_officer'], protectUntil: '2026-12-21' });
    const after = apply(sessions, changes).map(s => s.presenter_id);
    expect(after[0]).toBe(HO_A.id); // 17 Dec: already preparing
    const counts = { [HO_A.id]: after.filter(x => x === HO_A.id).length, [HO_B.id]: after.filter(x => x === HO_B.id).length };
    expect(counts[HO_A.id]).toBe(4);
    expect(counts[HO_B.id]).toBe(4);
    expect(after).toEqual([HO_A.id, HO_B.id, HO_A.id, HO_B.id, HO_A.id, HO_B.id, HO_A.id, HO_B.id]);
    expect(changes.every(c => c.presenter?.id === HO_B.id)).toBe(true); // only the new house officer's slots change
  });

  it('a house officer who leaves is replaced everywhere, even on the coming Thursday', () => {
    const sessions = apply(hoSessions(HO_A.id), syncPresenters({ sessions: hoSessions(HO_A.id), staff: { house_officer: [HO_A, HO_B] }, changedGrades: ['house_officer'], protectUntil: '2026-12-21' }));
    const changes = syncPresenters({ sessions, staff: { house_officer: [HO_B] }, changedGrades: ['house_officer'], protectUntil: '2026-12-21' });
    expect(apply(sessions, changes).every(s => s.presenter_id === HO_B.id)).toBe(true);
    expect(changes).toHaveLength(4);
  });

  it('a newly added house officer takes over a departed one’s slots and shares fairly', () => {
    const sessions = hoSessions(HO_A.id);
    const changes = syncPresenters({ sessions, staff: { house_officer: [HO_B, HO_C] }, changedGrades: ['house_officer'], protectUntil: '2026-12-21' });
    const after = apply(sessions, changes).map(s => s.presenter_id);
    expect(after).not.toContain(HO_A.id);
    expect(after.filter(x => x === HO_B.id)).toHaveLength(4);
    expect(after.filter(x => x === HO_C.id)).toHaveLength(4);
  });

  it('earlier presentations count: whoever has presented less goes first', () => {
    const changes = syncPresenters({ sessions: hoSessions(null).slice(0, 2), staff: { house_officer: [HO_A, HO_B] }, pastCounts: { [HO_A.id]: 3, [HO_B.id]: 0 }, changedGrades: ['house_officer'] });
    expect(changes.map(c => c.presenter.id)).toEqual([HO_B.id, HO_B.id]);
  });

  it('with no roster change, manual choices stand and only departed presenters are replaced', () => {
    const sessions = [...hoSessions(HO_A.id).slice(0, 3), { id: 200, meeting_date: '2027-03-04', grade: 'house_officer', presenter_id: '99' }];
    const changes = syncPresenters({ sessions, staff: { house_officer: [HO_A, HO_B] }, changedGrades: [] });
    expect(changes).toEqual([{ id: 200, presenter: HO_B }]);
  });

  it('nobody left in the grade: the slot is emptied, not given to someone of another grade', () => {
    const changes = syncPresenters({ sessions: hoSessions(HO_A.id).slice(0, 2), staff: { house_officer: [], registrar: [{ id: '5', name: 'Reg' }] }, changedGrades: ['house_officer'] });
    expect(changes).toEqual([{ id: 100, presenter: null }, { id: 101, presenter: null }]);
  });

  it('roster signature ignores order', () => {
    expect(rosterSignature([HO_B, HO_A])).toBe(rosterSignature([HO_A, HO_B]));
    expect(rosterSignature([HO_A])).not.toBe(rosterSignature([HO_A, HO_B]));
  });
});

// ── the database layer ─────────────────────────────────────────────────────
const sql: Array<{ q: string; args: any[] }> = [];
let db: { users: any[]; sessions: any[]; past: any[]; stored: any };
vi.mock('../../api/_lib/db.js', () => ({
  query: vi.fn(async (q: string, args: any[] = []) => {
    sql.push({ q, args });
    if (/to_regclass/.test(q)) return { rows: [{ t: 'academic_meetings' }] };
    if (/FROM users u/.test(q)) return { rows: db.users.filter(u => args[0].includes(u.role)) };
    if (/FROM academic_meetings\s+WHERE meeting_date >= \$1/.test(q)) return { rows: db.sessions };
    if (/COUNT\(\*\)/.test(q)) return { rows: db.past };
    if (/SELECT config FROM academic_meeting_config/.test(q)) return { rows: db.stored ? [{ config: db.stored }] : [] };
    if (/^\s*UPDATE academic_meetings/.test(q)) { const s = db.sessions.find(x => x.id === args[3]); if (s) s.presenter_id = args[0]; return { rows: [], rowCount: s ? 1 : 0 }; }
    if (/INSERT INTO academic_meeting_config/.test(q)) { db.stored = JSON.parse(args[1]); return { rows: [] }; }
    return { rows: [] };
  }),
}));
import { syncAcademicPresenters } from '../../api/_lib/academicPresenters.js';

beforeEach(() => {
  sql.length = 0;
  db = { users: [HO_A, HO_B], sessions: hoSessions(HO_A.id).map(s => ({ ...s })), past: [], stored: { signatures: { house_officer: rosterSignature([HO_A]), senior_registrar: '', registrar: '' } } };
});

describe('syncAcademicPresenters', () => {
  const NOW = new Date('2026-12-14T10:00:00Z');
  it('picks up the house officer missing from the schedule, then leaves the schedule alone', async () => {
    const r = await syncAcademicPresenters({ now: NOW });
    expect(r).toMatchObject({ changed: 4, grades: ['house_officer'] });
    expect(db.sessions.map(s => s.presenter_id)).toEqual([HO_A.id, HO_B.id, HO_A.id, HO_B.id, HO_A.id, HO_B.id, HO_A.id, HO_B.id]);
    const roles = sql.find(s => /FROM users u/.test(s.q))!.args[0];
    expect(roles).toContain('intern');
    // A consultant now edits a slot by hand: the next read does not undo it.
    db.sessions[3].presenter_id = HO_A.id;
    const again = await syncAcademicPresenters({ now: NOW });
    expect(again).toMatchObject({ changed: 0, grades: [] });
    expect(db.sessions[3].presenter_id).toBe(HO_A.id);
  });

  it('a deactivated house officer disappears from every future session', async () => {
    await syncAcademicPresenters({ now: NOW });
    db.users = [HO_B];
    const r = await syncAcademicPresenters({ now: NOW });
    expect(r.grades).toEqual(['house_officer']);
    expect(db.sessions.every(s => s.presenter_id === HO_B.id)).toBe(true);
  });

  it('never throws: a database error is reported, not raised', async () => {
    const { query } = await import('../../api/_lib/db.js');
    (query as any).mockImplementationOnce(async () => { throw new Error('connection reset'); });
    await expect(syncAcademicPresenters({ now: NOW })).resolves.toMatchObject({ changed: 0, error: 'connection reset' });
  });
});
