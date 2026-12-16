/**
 * The chase carries the reminder count: how many times the referring team
 * has sent the consult again. In the digest a consult and its reminders are
 * one patient line, with the count.
 */
import { describe, it, expect } from 'vitest';
import fs from 'fs';
// @ts-ignore — plain JS server module
import { chaseRecipients, composeConsultChase, buildChaseDigest, composeChaseDigest, reminderChaseLine } from '../../api/_lib/consultChase.js';

const team = JSON.stringify({ senior_registrar: { id: '11', name: 'Dr Test Senior' }, registrar: { id: '12', name: 'Dr Test Reg' } });
const base = {
  status: 'received', urgency: 'urgent', patient_name: 'Test Patient', hospital_number: 'PT-1', referring_unit: 'Test Unit',
  indication: 'Review please.', oncall_senior_registrar_id: '11', oncall_registrar_id: '12', oncall_team: team,
};
const first = { ...base, id: 1, consult_ref: 'RC-1', created_at: '2026-12-10T08:00:00Z', reminders_total: 3, chain_last_reminder_at: '2026-12-16T10:00:00Z' };
const rem3 = { ...base, id: 4, consult_ref: 'RC-4', created_at: '2026-12-16T10:00:00Z', first_consult_id: 1, reminder_number: 3, first_consult_ref: 'RC-1', reminders_total: 3, chain_last_reminder_at: '2026-12-16T10:00:00Z' };
const now = new Date('2026-12-16T12:00:00Z');
const users = [{ id: 11, full_name: 'Dr Test Senior' }, { id: 12, full_name: 'Dr Test Reg' }];

describe('single-consult chase', () => {
  it('says how many times the consult has been sent again, and when last', () => {
    const msg = composeConsultChase(first, chaseRecipients(first, users)[0], { now });
    expect(msg).toContain('Reminders: the referring team has sent this consult again 3 times, most recently 2 h ago.');
  });

  it('chasing a reminder names its number and the first consult', () => {
    const msg = composeConsultChase(rem3, chaseRecipients(rem3, users)[0], { now });
    expect(msg).toMatch(/again 3 times, most recently 2 h ago\. This is reminder 3 of RC-1\./);
  });

  it('one reminder reads "1 time"; none, no line', () => {
    expect(reminderChaseLine({ reminders_total: 1 }, now)).toBe('Reminders: the referring team has sent this consult again 1 time.');
    expect(reminderChaseLine({ reminders_total: 0 }, now)).toBeNull();
    const msg = composeConsultChase({ ...first, reminders_total: 0 }, chaseRecipients(first, users)[0], { now });
    expect(msg).not.toMatch(/Reminders:/);
  });
});

describe('digest', () => {
  it('a consult and its reminders are one line carrying the count', () => {
    const rem1 = { ...rem3, id: 2, consult_ref: 'RC-2', reminder_number: 1 };
    const [p] = buildChaseDigest([first, rem1, rem3], users);
    expect(p.consults.map((c: any) => c.consult_ref)).toEqual(['RC-1']);
    expect(p.counts.urgent).toBe(1);
    const msg = composeChaseDigest(p, { now });
    expect(msg).toMatch(/1 consult on which you were on call is still awaiting attention/);
    expect(msg).toMatch(/RC-1 · .* · 3 reminders — not yet acknowledged/);
  });

  it('a reminder whose first consult is no longer open still shows, with the count', () => {
    const [p] = buildChaseDigest([rem3], users);
    expect(composeChaseDigest(p, { now })).toMatch(/RC-4 · .* · 3 reminders/);
  });
});

describe('the chase loads the chain count', () => {
  const src = fs.readFileSync('api/consults-module.js', 'utf8');
  it('both the single chase and the digest join the first consult', () => {
    expect(src).toMatch(/COALESCE\(f\.reminder_count, r\.reminder_count, 0\) AS reminders_total/);
    expect(src.match(/LEFT JOIN received_consults f ON f\.id = r\.first_consult_id/g)).toHaveLength(2);
  });
});
