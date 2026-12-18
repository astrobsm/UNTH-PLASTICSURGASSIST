/**
 * Consult list export: choose by the unit and consultant responsible, then a
 * PDF of the consult details for the doctors who will review the patients.
 */
import { describe, it, expect } from 'vitest';
import {
  filterConsults, groupForExport, unitOptions, consultantOptions, consultLines, pdfSafe, buildConsultListPdf, exportFileName, NO_TEAM,
  lagosDay, inDateRange, presetRange, dateRangeLabel,
} from '../services/consultExportPdf';

const team = (id: string, name: string, unit: string) => ({
  unit_name: unit, consultant: { id, name }, senior_registrar: { id: 's', name: 'Dr Test SR' },
  registrar: { id: 'r', name: 'Dr Test Reg' }, house_officer: { id: 'h', name: null },
});
let n = 0;
const c = (o: any): any => ({
  id: ++n, consult_ref: `RC-${n}`, patient_name: `Test Patient ${n}`, referring_unit: 'Test Unit', referring_doctor_name: 'Dr Ref',
  referring_phone: '080', indication: 'Please review', urgency: 'urgent', status: 'received', created_at: `2026-12-${String(10 + n).padStart(2, '0')}T09:00:00Z`, ...o,
});

const A = c({ oncall_team: team('10', 'Dr Cons A', 'PS-UNIT 1'), urgency: 'routine' });
const B = c({ oncall_team: team('10', 'Dr Cons A', 'PS-UNIT 1'), urgency: 'emergency', hospital_number: 'PT-1', ward: 'Ward 4', bed_number: '7', age: 45, sex: 'F' });
const Cc = c({ oncall_team: team('20', 'Dr Cons B', 'PS-UNIT 2') });
const D = c({ oncall_team: null });
const E = c({ oncall_team: team('20', 'Dr Cons B', 'PS-UNIT 2'), status: 'closed' });
const ALL = [A, B, Cc, D, E];
const every = { unit: '', consultant: '', urgencies: ['emergency', 'urgent', 'routine'] as any, openOnly: false };

describe('choosing consults to export', () => {
  it('offers the units and, within a unit, its consultants with counts', () => {
    expect(unitOptions(ALL)).toEqual([
      { value: 'PS-UNIT 1', label: 'PS-UNIT 1', count: 2 }, { value: 'PS-UNIT 2', label: 'PS-UNIT 2', count: 2 },
      { value: NO_TEAM, label: 'No unit recorded', count: 1 },
    ]);
    expect(consultantOptions(ALL, 'PS-UNIT 2')).toEqual([{ value: '20', label: 'Dr Cons B', count: 2 }]);
    expect(consultantOptions(ALL, '').map(o => o.label)).toEqual(['Dr Cons A', 'Dr Cons B', 'No consultant recorded']);
  });

  it('filters by unit, consultant, urgency and open status; emergencies first, then oldest first', () => {
    expect(filterConsults(ALL, { ...every, unit: 'PS-UNIT 1' }).map(x => x.id)).toEqual([B.id, A.id]);
    expect(filterConsults(ALL, { ...every, consultant: '20', openOnly: true }).map(x => x.id)).toEqual([Cc.id]);
    expect(filterConsults(ALL, { ...every, unit: NO_TEAM }).map(x => x.id)).toEqual([D.id]);
    expect(filterConsults(ALL, { ...every, urgencies: ['emergency'] }).map(x => x.id)).toEqual([B.id]);
  });

  it('groups by consultant and unit, with no-team consults last', () => {
    expect(groupForExport(filterConsults(ALL, every)).map(g => [g.title, g.consults.length]))
      .toEqual([['Dr Cons A (PS-UNIT 1)', 2], ['Dr Cons B (PS-UNIT 2)', 2], ['No consultant recorded', 1]]);
  });
});

describe('date range', () => {
  it('days are Lagos days: 23:30 UTC is already the next day on the ward', () => {
    expect(lagosDay('2026-12-17T23:30:00Z')).toBe('2026-12-18');
    expect(lagosDay('2026-12-18T22:59:00Z')).toBe('2026-12-18');
  });

  it('both ends are included; either end may be open', () => {
    const at = (iso: string) => ({ created_at: iso });
    expect(inDateRange(at('2026-12-01T08:00:00Z'), '2026-12-01', '2026-12-18')).toBe(true);
    expect(inDateRange(at('2026-12-18T20:00:00Z'), '2026-12-01', '2026-12-18')).toBe(true);
    expect(inDateRange(at('2026-12-18T23:30:00Z'), '2026-12-01', '2026-12-18')).toBe(false);
    expect(inDateRange(at('2026-11-30T12:00:00Z'), '2026-12-01', '')).toBe(false);
    expect(inDateRange(at('2026-11-30T12:00:00Z'), '', '2026-12-01')).toBe(true);
    expect(inDateRange(at('2026-11-30T12:00:00Z'), '', '')).toBe(true);
  });

  it('filters the export by the days received', () => {
    // A received 11 Dec, B 12 Dec, Cc 13 Dec, D 14 Dec, E 15 Dec (09:00 UTC)
    expect(filterConsults(ALL, { ...every, from: '2026-12-12', to: '2026-12-13' }).map(x => x.id).sort()).toEqual([B.id, Cc.id].sort());
  });

  it('quick ranges end today', () => {
    const now = new Date('2026-12-18T10:00:00Z');
    expect(presetRange('today', now)).toEqual({ from: '2026-12-18', to: '2026-12-18' });
    expect(presetRange('week', now)).toEqual({ from: '2026-12-12', to: '2026-12-18' });
    expect(presetRange('month', now)).toEqual({ from: '2026-11-19', to: '2026-12-18' });
  });

  it('the range is written on the PDF heading', () => {
    expect(dateRangeLabel('2026-12-01', '2026-12-18')).toBe('received 1 Dec 2026 to 18 Dec 2026');
    expect(dateRangeLabel('2026-12-18', '2026-12-18')).toBe('received 18 Dec 2026');
    expect(dateRangeLabel('2026-12-01', '')).toBe('received from 1 Dec 2026');
    expect(dateRangeLabel('', '')).toBe('');
  });
});

describe('the PDF', () => {
  it('prints the patient and consult details, leaving blanks out', () => {
    const lines = Object.fromEntries(consultLines(B));
    expect(lines['Hospital no.']).toBe('PT-1');
    expect(lines['Age / sex']).toBe('45 y / F');
    expect(lines['Ward / bed']).toBe('Ward 4, bed 7');
    expect(lines['Our team']).toBe('SR: Dr Test SR | Reg: Dr Test Reg');
    expect(lines['Indication']).toBe('Please review');
    expect(lines).not.toHaveProperty('History');
  });

  it('replaces characters the PDF font cannot draw', () => {
    expect(pdfSafe('“Graft” — 90% take… ≥2 days · ✓')).toBe('"Graft" - 90% take... >=2 days · ?');
  });

  it('makes a PDF with every chosen patient', async () => {
    const blob = await buildConsultListPdf(filterConsults(ALL, every), { filterLabel: 'All units', preparedBy: 'Dr Test Consultant' });
    const raw = await blob.text();
    expect(raw.startsWith('%PDF')).toBe(true);
    for (const p of [A, B, Cc, D, E]) expect(raw).toContain(p.patient_name);
    expect(raw).toContain('Consults for review \\(5\\)');
  });

  it('names the file by day and choice', () => {
    expect(exportFileName('PS-UNIT 2 Dr Cons B')).toMatch(/^consults-for-review-\d{4}-\d{2}-\d{2}-PS-UNIT-2-Dr-Cons-B\.pdf$/);
  });
});
