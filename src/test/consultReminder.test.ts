/**
 * Reminder consults (owner's spec, 16 Dec): the same patient sent again while
 * the first consult is open goes to the unit and consultant on call the day
 * the FIRST consult was sent, recorded as a numbered reminder, and the first
 * consult counts them. (The SQL itself was run against Postgres in PGlite.)
 */
import { describe, it, expect } from 'vitest';
import fs from 'fs';
// @ts-ignore — plain JS server module
import { findFirstOpenConsult, linkReminder, reminderWording, textKey, REMINDER_ALTERS } from '../../api/_lib/consultReminder.js';
import { reminderBadge } from '../services/consultsModuleService';

type Call = { sql: string; params: any[] };
const fakeQuery = (answers: any[][]) => {
  const calls: Call[] = [];
  const q = async (sql: string, params: any[] = []) => { calls.push({ sql, params }); return { rows: answers.shift() || [] }; };
  return { q, calls };
};

describe('finding the first consult', () => {
  it('by hospital number key, open first consults only, oldest first', async () => {
    const { q, calls } = fakeQuery([[{ id: 1 }]]);
    const f = await findFirstOpenConsult(q, { id: 9, hospital_number: 'pt 12345', patient_name: 'A B', referring_unit: 'X' });
    expect(f.id).toBe(1);
    expect(calls).toHaveLength(1);
    expect(calls[0].params[2]).toBe('PT12345');
    expect(calls[0].params[0]).not.toContain('closed');
    expect(calls[0].sql).toMatch(/first_consult_id IS NULL/);
    expect(calls[0].sql).toMatch(/ORDER BY created_at ASC/);
  });

  it('falls back to name alone from any referring unit, never across two different numbers', async () => {
    const { q, calls } = fakeQuery([[], [{ id: 2 }]]);
    const f = await findFirstOpenConsult(q, { id: 9, hospital_number: 'PT-1', patient_name: 'Test  Patient-Two', referring_unit: 'General surgery' });
    expect(f.id).toBe(2);
    expect(calls[1].params.slice(2)).toEqual(['test patient two', 'PT1']);
    expect(calls[1].sql).not.toMatch(/referring_unit/);
    expect(calls[1].sql).toMatch(/\$4::text = '' OR .* = '' OR .* = \$4/);
  });

  it('no name, or a one-word name: no match by name', async () => {
    const { q, calls } = fakeQuery([]);
    expect(await findFirstOpenConsult(q, { id: 9, patient_name: '', referring_unit: 'X' })).toBeNull();
    expect(await findFirstOpenConsult(q, { id: 9, patient_name: 'Baby', referring_unit: 'X' })).toBeNull();
    expect(calls).toHaveLength(0);
  });

  it('textKey ignores case, punctuation and spacing', () => {
    expect(textKey('  Test-Patient   ONE ')).toBe('test patient one');
  });
});

describe('linking', () => {
  it('copies the first consult\'s on-call team when it has one', async () => {
    const { q, calls } = fakeQuery([[{ id: 5, first_consult_id: 1, reminder_number: 2 }]]);
    await linkReminder(q, 5, { id: 1, oncall_assigned_at: '2026-12-01' }, 2);
    expect(calls[0].sql).toMatch(/oncall_consultant_id = f\.oncall_consultant_id/);
    expect(calls[0].sql).toMatch(/oncall_team = f\.oncall_team/);
  });

  it('links only when the first consult has no team recorded', async () => {
    const { q, calls } = fakeQuery([[{ id: 5 }]]);
    await linkReminder(q, 5, { id: 1, oncall_assigned_at: null }, 1);
    expect(calls[0].sql).not.toMatch(/oncall_/);
  });

  it('the new columns are additive only', () => {
    for (const s of REMINDER_ALTERS) expect(s).toMatch(/ADD COLUMN IF NOT EXISTS|CREATE INDEX IF NOT EXISTS/);
  });
});

describe('wording and badges', () => {
  it('tells the referrer it is a reminder to the first consultant', () => {
    const w = reminderWording({ consult_ref: 'RC-1', created_at: '2026-12-01T10:00:00Z' }, 3, { consultant_name: 'Dr Test', unit_name: 'Unit A' });
    expect(w.submitter).toMatch(/already referred on 1 Dec 2026 \(ref RC-1\)/);
    expect(w.submitter).toMatch(/reminder 3, sent to Dr Test \(Unit A\), who received the consult the first time/);
    expect(w.pushTitle('URGENT')).toBe('REMINDER 3 — URGENT consult first sent 1 Dec 2026');
  });

  it('badge: "Reminder n" on a reminder, the count on the first', () => {
    expect(reminderBadge({ reminder_number: 2 })).toBe('Reminder 2');
    expect(reminderBadge({ reminder_count: 1 })).toBe('1 reminder');
    expect(reminderBadge({ reminder_count: 3 })).toBe('3 reminders');
    expect(reminderBadge({})).toBeNull();
  });
});

describe('both ways a consult arrives are routed', () => {
  const src = fs.readFileSync('api/consults-module.js', 'utf8');
  it('public link and in-app entry both use routeConsult, never today\'s team directly', () => {
    expect(src.match(/await routeConsult\(r\.rows\[0\]\)/g)).toHaveLength(2);
    expect(src).not.toMatch(/const consult = await assignOnCallTeam\(r\.rows\[0\]\)/);
    expect(src.match(/autoAdmitFromConsult\(admitAs\(consult, first\)/g)).toHaveLength(2);
    expect(src.match(/notifyOnCallTeam\(consult, reminder\)/g)).toHaveLength(2);
  });
  it('the reminder columns are created with the module\'s other columns', () => {
    expect(src).toMatch(/\.\.\.REMINDER_ALTERS/);
  });
});
