// @vitest-environment node
/**
 * The outcome audit: what it counts, and that it carries hospital numbers only —
 * names, phones and addresses on the source rows never reach the report, the
 * spreadsheet tables or the CSV. Synthetic records only.
 */
import { describe, it, expect } from 'vitest';
import { auditTables, buildOutcomeAudit, monthKey, monthsBetween, toCsv } from '../../api/_lib/outcomeAudit.js';

const NAMES = ['Testfirst', 'Testlast', 'Testfirst Testlast', '08031234567', '12 Synthetic Close'];
const who = (hn: string, pid: number) => ({ patient_id: pid, hospital_number: hn, first_name: 'Testfirst', last_name: 'Testlast', patient_name: 'Testfirst Testlast', full_name: 'Testfirst Testlast', phone: '08031234567', address: '12 Synthetic Close' });

const input = () => ({
  from: '2026-11', to: '2026-12', now: new Date('2026-12-31T12:00:00Z'),
  admissions: [
    { id: 1, ...who('HN-001', 1), admission_date: '2026-11-02T10:00:00Z', discharge_date: '2026-11-10T10:00:00Z', status: 'discharged' },
    { id: 2, ...who('HN-001', 1), admission_date: '2026-11-25T10:00:00Z', discharge_date: '2026-12-01T10:00:00Z', status: 'discharged' }, // readmitted 15 days later
    { id: 3, ...who('HN-002', 2), admission_date: '2026-12-03T10:00:00Z', discharge_date: '2026-12-09T10:00:00Z', status: 'deceased' },
    { id: 4, ...who('HN-003', 3), admission_date: '2026-10-01T10:00:00Z', discharge_date: '2026-10-05T10:00:00Z', status: 'discharged' },
    { id: 5, ...who('HN-003', 3), admission_date: '2026-12-20T10:00:00Z', discharge_date: null, status: 'active' }, // 76 days: not a readmission
  ],
  operations: [
    { id: 's1', ...who('HN-001', 1), date: '2026-11-03', procedure_name: 'Debridement and STSG', is_emergency: 'false', counted: true },
    { id: 's2', ...who('HN-004', 4), date: '2026-12-05', procedure_name: 'Below-knee amputation', is_emergency: 'true', counted: true },
    { id: 'p1', ...who('HN-001', 1), date: '2026-11-03', procedure_name: 'Debridement and STSG', complications: 'Wound infection on day 5', counted: false },
    { id: 'p2', ...who('HN-005', 5), date: '2026-12-10', procedure_name: 'Flap', complications: 'Nil', counted: true },
  ],
  reviews: [
    { id: 10, ...who('HN-001', 1), kind: 'postop_review', at: '2026-11-08T09:00:00Z', ssi: 'Superficial incisional', disposition: 'Return to theatre', complications: null },
    { id: 11, ...who('HN-005', 5), kind: 'procedure_follow_up', at: '2026-12-20T09:00:00Z', ssi: null, disposition: null, complications: ['Partial flap / graft loss'] },
    { id: 12, ...who('HN-006', 6), kind: 'postop_review', at: '2026-12-21T09:00:00Z', ssi: 'No', disposition: 'Discharge today', complications: null },
  ],
  discharges: [
    { id: 20, ...who('HN-007', 7), discharge_date: '2026-12-15T09:00:00Z', discharge_type: 'deceased' },
  ],
  wounds: [
    { id: 30, ...who('HN-001', 1), status: 'active', created_at: '2026-11-04T09:00:00Z', first_assessed_at: '2026-09-01T09:00:00Z', healed_at: null },
    { id: 31, ...who('HN-008', 8), status: 'healed', created_at: '2026-10-04T09:00:00Z', healed_at: '2026-12-12T09:00:00Z' },
  ],
  grafts: [
    { site_id: 40, ...who('HN-009', 9), assessed_at: '2026-12-07T09:00:00Z', take_pct: '80' },
    { site_id: 40, ...who('HN-009', 9), assessed_at: '2026-12-14T09:00:00Z', take_pct: '35' },
  ],
});

describe('outcome audit counts', () => {
  const r = buildOutcomeAudit(input());
  const nov = r.months.find((m: any) => m.month === '2026-11');
  const dec = r.months.find((m: any) => m.month === '2026-12');

  it('monthly activity', () => {
    expect(r.months.map((m: any) => m.month)).toEqual(['2026-11', '2026-12']);
    expect([nov.admissions, dec.admissions]).toEqual([2, 2]);
    expect([nov.operations, dec.operations]).toEqual([1, 2]);   // the linked op note is not counted twice
    expect(dec.emergencyOperations).toBe(1);
    expect([nov.reviews, dec.reviews]).toEqual([1, 2]);
  });

  it('complications', () => {
    expect(r.totals.ssi).toBe(2);                   // op-note infection 3 Nov + post-op review 8 Nov
    expect(r.totals.returnToTheatre).toBe(1);
    expect(r.totals.graftLoss).toBe(2);             // follow-up review + latest take 35%
    expect(r.totals.amputation).toBe(1);
    expect(r.totals.readmission30d).toBe(1);
    expect(r.totals.deaths).toBe(2);
    expect(r.events.readmission30d[0].hospitalNumber).toBe('HN-001');
  });

  it('wound outcomes', () => {
    expect(r.woundOutcomes).toEqual({ newWounds: 1, healedWounds: 1, openNow: 1, openOver12Weeks: 1 });
  });

  it('months and month keys in Nigerian time', () => {
    expect(monthsBetween('2026-11', '2027-02')).toEqual(['2026-11', '2026-12', '2027-01', '2027-02']);
    expect(monthKey('2026-11-30T23:30:00Z')).toBe('2026-12'); // 00:30 WAT on 1 Dec
    expect(monthKey('2026-11-30')).toBe('2026-11');
  });
});

describe('outcome audit carries hospital numbers only', () => {
  it('no name, phone or address in the report, its tables or the CSV', () => {
    const r = buildOutcomeAudit(input());
    const t = auditTables(r);
    const blobs = [JSON.stringify(r), JSON.stringify(t), toCsv(t.activity), toCsv(t.events)];
    for (const b of blobs) for (const n of NAMES) expect(b).not.toContain(n);
    expect(JSON.stringify(r)).toContain('HN-001');
    expect(toCsv(t.events)).toContain('HN-009');
  });

  it('event rows hold only month, date, hospital number and source', () => {
    const r = buildOutcomeAudit(input());
    for (const list of Object.values(r.events) as any[]) for (const e of list) expect(Object.keys(e).sort()).toEqual(['date', 'hospitalNumber', 'month', 'source']);
  });

  it('CSV neutralises formula-looking cells', () => {
    expect(toCsv([['=HYPERLINK("x")', '-5', 'a,b']])).toBe(`"'=HYPERLINK(""x"")",-5,"a,b"`);
  });
});
