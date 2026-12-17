/**
 * Catch-up of consults received before reminders existed: every earlier
 * repeat becomes a reminder of the first consult for that patient that was
 * still open when it arrived, and goes to the team that received the first.
 */
import { describe, it, expect } from 'vitest';
import fs from 'fs';
// @ts-ignore — plain JS server module
import { planReminderChains, samePatient, openAt } from '../../api/_lib/consultReminder.js';

let n = 0;
const c = (o: any) => ({ id: ++n, consult_ref: `RC-${n}`, status: 'received', referring_unit: 'Unit 3', hospital_number: null, ...o });

describe('planning chains from the consults on record', () => {
  it('three sends of the same patient on one day: a first and reminders 1 and 2', () => {
    const a = c({ patient_name: 'Test Nwa', created_at: '2026-07-30T09:52:25Z' });
    const b = c({ patient_name: 'Test Nwa', created_at: '2026-07-30T09:52:46Z' });
    const d = c({ patient_name: 'TEST  NWA', created_at: '2026-07-30T20:11:25Z' });
    const [ch] = planReminderChains([d, b, a]); // any order in
    expect(ch.first.id).toBe(a.id);
    expect(ch.reminders.map((r: any) => [r.consult.id, r.number])).toEqual([[b.id, 1], [d.id, 2]]);
  });

  it('by hospital number across referring units', () => {
    const a = c({ patient_name: 'Test One', hospital_number: 'PT-500', referring_unit: 'CTU 3', created_at: '2026-08-28T10:00:00Z' });
    const b = c({ patient_name: 'Test One', hospital_number: 'pt 500', referring_unit: 'Cardiothoracic', created_at: '2026-09-03T15:00:00Z' });
    expect(planReminderChains([a, b])[0].reminders[0].consult.id).toBe(b.id);
  });

  it('same name from a different referring unit and no numbers: linked (owner\'s change, 17 Dec)', () => {
    const a = c({ patient_name: 'Test Two', referring_unit: 'CTU 3', created_at: '2026-08-28T10:00:00Z' });
    const b = c({ patient_name: 'test  two', referring_unit: 'Cardiothoracic', created_at: '2026-09-03T15:00:00Z' });
    const plan = planReminderChains([a, b]);
    expect(plan[0].first.id).toBe(a.id);
    expect(plan[0].reminders[0].consult.id).toBe(b.id);
  });

  it('a one-word name is never matched on its own', () => {
    const a = c({ patient_name: 'Baby', created_at: '2026-08-28T10:00:00Z' });
    const b = c({ patient_name: 'Baby', created_at: '2026-09-03T15:00:00Z' });
    expect(planReminderChains([a, b])).toEqual([]);
  });

  it('a consult that arrived after the first was closed starts a fresh episode', () => {
    const a = c({ patient_name: 'Test Three', status: 'closed', closed_at: '2026-08-01T00:00:00Z', created_at: '2026-07-01T00:00:00Z' });
    const b = c({ patient_name: 'Test Three', created_at: '2026-09-01T00:00:00Z' });
    const d = c({ patient_name: 'Test Three', created_at: '2026-09-02T00:00:00Z' });
    const plan = planReminderChains([a, b, d]);
    expect(plan).toHaveLength(1);
    expect(plan[0].first.id).toBe(b.id);
    expect(plan[0].reminders[0].consult.id).toBe(d.id);
  });

  it('a repeat that arrived while the first was open is a reminder even though the first closed later', () => {
    const a = c({ patient_name: 'Test Four', status: 'closed', closed_at: '2026-08-10T00:00:00Z', created_at: '2026-08-01T00:00:00Z' });
    const b = c({ patient_name: 'Test Four', created_at: '2026-08-05T00:00:00Z' });
    expect(planReminderChains([a, b])[0].first.id).toBe(a.id);
  });

  it('links made at arrival are kept', () => {
    const a = c({ patient_name: 'Test Five', created_at: '2026-12-01T00:00:00Z' });
    const b = c({ patient_name: 'Someone typed differently', referring_unit: 'Other', first_consult_id: a.id, created_at: '2026-12-02T00:00:00Z' });
    expect(planReminderChains([a, b])[0].reminders[0].consult.id).toBe(b.id);
  });

  it('two different hospital numbers are two patients even with the same name', () => {
    expect(samePatient({ patient_name: 'X Y', referring_unit: 'U', hospital_number: 'PT-1' }, { patient_name: 'X Y', referring_unit: 'U', hospital_number: 'PT-2' })).toBe(false);
    expect(samePatient({ patient_name: 'X Y', referring_unit: 'U', hospital_number: 'PT-1' }, { patient_name: 'x y', referring_unit: 'u' })).toBe(true);
  });

  it('cancelled without a closing time counts as ended at its last update', () => {
    expect(openAt({ status: 'cancelled', updated_at: '2026-01-02T00:00:00Z' }, Date.parse('2026-01-01T00:00:00Z'))).toBe(true);
    expect(openAt({ status: 'cancelled', updated_at: '2026-01-02T00:00:00Z' }, Date.parse('2026-01-03T00:00:00Z'))).toBe(false);
  });
});

describe('the catch-up on the server', () => {
  const src = fs.readFileSync('api/consults-module.js', 'utf8');
  it('runs when the consult list is opened, before anything is listed', () => {
    expect(src).toMatch(/const where = \[\]; const args = \[\];\r?\n\s+await backfillReminderChains\(\)/);
  });
  it('writes the former team into the reminder\'s timeline and moves the patient only while the chain is open', () => {
    expect(src).toMatch(/Moved from \$\{was \|\| 'no recorded on-call team'\} to/);
    expect(src).toMatch(/const open = \[first, \.\.\.ch\.reminders\.map\(x => x\.consult\)\]\.some\(c => OPEN_STATUSES\.includes\(c\.status\)\)/);
  });
  it('leaves a patient whose consultant was changed by hand to someone outside the chain', () => {
    expect(src).toMatch(/const ok = !cur \|\| String\(cur\) === String\(first\.oncall_consultant_id\) \|\| formerConsultants\.has\(String\(cur\)\)/);
  });
  it('the detail returns the patient\'s other consults in the chain', () => {
    expect(src).toMatch(/WHERE \(id = \$1 OR first_consult_id = \$1\) AND id <> \$2/);
  });
});
