// @vitest-environment node
/**
 * Burn charts that may hold the old photo step's RANDOM regions: which charts
 * are listed, the decimal-% fingerprint, the same chart key on device and
 * server, and the review API (consultant/admin only; marks in the audit trail).
 */
import { describe, it, expect, vi, beforeEach } from 'vitest';

const audits: any[] = [];
let auditRows: any[] = [];
let burnRows: any[] = [];
let burnCols: string[] = [];
const sqlSeen: string[] = [];

vi.mock('../../api/_lib/auth.js', () => ({
  cors: () => false,
  authenticateRequest: (req: any) => (req.headers.role
    ? { authenticated: true, user: { id: 7, role: req.headers.role, full_name: 'Dr Test Consultant' } }
    : { authenticated: false, error: 'no' }),
}));
vi.mock('../../api/_lib/clinicalRecords.js', () => ({
  auditClinical: vi.fn(async (u: any, e: any) => {
    audits.push(e);
    auditRows.push({ entity_id: e.entityId, actor_name: u.full_name, actor_role: u.role, occurred_at: new Date().toISOString(), detail: e.detail });
  }),
}));
vi.mock('../../api/_lib/db.js', () => ({
  query: vi.fn(async (sql: string, params: any[]) => {
    sqlSeen.push(sql);
    if (sql.includes('information_schema')) return { rows: burnCols.map((c) => ({ column_name: c })) };
    if (sql.includes('clinical_audit_events')) {
      const keys: string[] | undefined = params[2];
      return { rows: auditRows.filter((r) => !keys || keys.includes(r.entity_id)) };
    }
    if (sql.includes('FROM burn_patients')) return { rows: burnRows };
    return { rows: [] };
  }),
}));

import handler from '../../api/burn-chart-review.js';
import * as server from '../../api/_lib/burnChartReview.js';
import * as client from '../utils/burnChartReview';

const res = () => ({ statusCode: 200, body: null as any, status(c: number) { this.statusCode = c; return this; }, json(b: any) { this.body = b; return this; } }) as any;
const req = (method: string, url: string, role: string | null, body?: any) => ({ method, url, headers: { host: 'x', ...(role ? { role } : {}) }, body });

beforeEach(() => {
  audits.length = 0; auditRows = []; burnRows = []; sqlSeen.length = 0;
  burnCols = ['id', 'patient_id', 'hospital_number', 'admission_date', 'tbsa_percentage', 'baux_score', 'mechanism', 'status', 'created_at'];
});

describe('window, key and fingerprint', () => {
  it('app and API agree on the window and marks', () => {
    expect(client.RANDOM_WINDOW_START).toBe(server.RANDOM_WINDOW_START);
    expect(client.RANDOM_WINDOW_END).toBe(server.RANDOM_WINDOW_END);
    expect(client.REVIEW_MARKS).toEqual(server.REVIEW_MARKS);
    expect(client.REVIEW_ROLES).toEqual(server.REVIEW_ROLES);
    for (const d of ['2026-03-04T10:00:00Z', new Date('2025-12-28T00:00:00Z'), null]) {
      expect(client.chartKey('UNTH123', d)).toBe(server.chartKey('UNTH123', d));
    }
  });

  it('lists charts saved from 28 Dec 2025 up to (not including) 31 Dec 2026', () => {
    expect(client.savedInRandomWindow('2025-12-27T23:00:00Z')).toBe(false);
    expect(client.savedInRandomWindow('2025-12-28T08:00:00Z')).toBe(true);
    expect(client.savedInRandomWindow('2026-12-30T22:00:00Z')).toBe(true);
    expect(client.savedInRandomWindow('2026-12-31T00:00:00Z')).toBe(false);
    expect(client.savedInRandomWindow(undefined)).toBe(false);
  });

  it('decimal region % is the photo step fingerprint; slider whole numbers are not', () => {
    const photo = [{ percentBurned: 3.4 }, { percentBurned: 50 }, { percentBurned: 0 }];
    expect(client.decimalRegions(photo)).toHaveLength(1);
    expect(server.decimalRegions(photo)).toHaveLength(1);
    expect(client.decimalRegions([{ percentBurned: 100 }, { percentBurned: 25 }])).toHaveLength(0);
  });

  it('chartRisk reads a device record as the burn page saves it', () => {
    const r = client.chartRisk({
      patient_id: 'PT-0001', admission_date: new Date('2026-06-01T00:00:00Z'), created_at: new Date('2026-06-01T09:00:00Z'),
      tbsaAssessment: { totalTBSA: 12.3, regions: [{ percentBurned: 4.2 }, { percentBurned: 1.9 }], assessedBy: 'Dr Test' },
    });
    expect(r).toEqual({ key: 'bp:PT-0001:2026-06-01', atRisk: true, likely: true, decimalRegionCount: 2 });
    const after = client.chartRisk({ patient_id: 'PT-0001', created_at: '2027-01-02T09:00:00Z', tbsaAssessment: { regions: [] } });
    expect(after.atRisk).toBe(false);
  });

  it('latest mark wins', () => {
    const marks = server.latestMarks([
      { entity_id: 'bp:1:2026-01-01', occurred_at: '2026-12-31T08:00:00Z', actor_name: 'A', detail: { mark: 'needs_recharting' } },
      { entity_id: 'bp:1:2026-01-01', occurred_at: '2026-12-31T09:00:00Z', actor_name: 'B', detail: JSON.stringify({ mark: 'checked_correct', note: 'ok' }) },
      { entity_id: 'bp:2:2026-01-01', occurred_at: '2026-12-31T09:00:00Z', detail: { mark: 'bogus' } },
    ]);
    expect(marks['bp:1:2026-01-01']).toMatchObject({ mark: 'checked_correct', by: 'B', note: 'ok' });
    expect(marks['bp:2:2026-01-01']).toBeUndefined();
  });
});

describe('/api/burn-chart-review', () => {
  it('needs sign-in, and the list is consultant/admin only', async () => {
    let r = res(); await handler(req('GET', '/api/burn-chart-review?action=list', null) as any, r); expect(r.statusCode).toBe(401);
    r = res(); await handler(req('GET', '/api/burn-chart-review?action=list', 'house_officer') as any, r); expect(r.statusCode).toBe(403);
    r = res(); await handler(req('POST', '/api/burn-chart-review?action=mark', 'registrar', { key: 'bp:1:2026-01-01', mark: 'checked_correct' }) as any, r); expect(r.statusCode).toBe(403);
    expect(audits).toHaveLength(0);
  });

  it('lists server charts in the window, matched by hospital number, with their marks', async () => {
    burnRows = [{
      id: 5, patient_id: 4412, saved_hospital_number: null, admission_date: new Date('2026-05-02T00:00:00Z'), created_at: new Date('2026-05-02T10:00:00Z'),
      saved_at: new Date('2026-05-02T10:00:00Z'), tbsa_percentage: '18.40', hn_match_hospital_number: '4412', hn_match_name: 'Test Patient',
      id_match_hospital_number: 'OTHER-1', id_match_name: 'Someone Else', created_by: null, tbsa_assessment: null,
    }];
    auditRows = [{ entity_id: 'bp:4412:2026-05-02', occurred_at: '2026-12-31T10:00:00Z', actor_name: 'Dr C', detail: { mark: 'needs_recharting' } }];
    const r = res();
    await handler(req('GET', '/api/burn-chart-review?action=list', 'consultant') as any, r);
    expect(r.statusCode).toBe(200);
    expect(r.body.window).toEqual({ from: '2025-12-28', before: '2026-12-31' });
    expect(r.body.regions_on_server).toBe(false);
    expect(r.body.charts[0]).toMatchObject({ key: 'bp:4412:2026-05-02', hospital_number: '4412', tbsa: 18.4, id_only_match: null, review: { mark: 'needs_recharting' } });
    const listSql = sqlSeen.find((s) => s.includes('FROM burn_patients'))!;
    expect(listSql).toMatch(/ph\.hospital_number = b\.patient_id::text/);
    expect(listSql).not.toMatch(/\b(UPDATE|INSERT|DELETE|ALTER|CREATE)\b/);
  });

  it('flags a server row whose patient_id only matches another patient by id', async () => {
    burnRows = [{ id: 6, patient_id: 12, saved_hospital_number: null, admission_date: '2026-02-01', saved_at: '2026-02-01', tbsa_percentage: 9,
      hn_match_hospital_number: null, id_match_hospital_number: 'HN-99', id_match_name: 'Other Patient' }];
    const r = res();
    await handler(req('GET', '/api/burn-chart-review?action=list', 'admin') as any, r);
    expect(r.body.charts[0].id_only_match).toEqual({ hospital_number: 'HN-99', name: 'Other Patient' });
  });

  it('records a mark in the audit trail and refuses bad input', async () => {
    let r = res();
    await handler(req('POST', '/api/burn-chart-review?action=mark', 'consultant', { key: 'nope', mark: 'checked_correct' }) as any, r);
    expect(r.statusCode).toBe(400);
    r = res();
    await handler(req('POST', '/api/burn-chart-review?action=mark', 'consultant', { key: 'bp:4412:2026-05-02', mark: 'fine' }) as any, r);
    expect(r.statusCode).toBe(400);
    r = res();
    await handler(req('POST', '/api/burn-chart-review?action=mark', 'consultant', { key: 'bp:4412:2026-05-02', patient_id: '4412', mark: 'checked_correct', note: 'Re-examined', tbsa: 18.4 }) as any, r);
    expect(r.statusCode).toBe(201);
    expect(audits[0]).toMatchObject({ action: 'burn_chart_review', entity: 'burn_patients', entityId: 'bp:4412:2026-05-02', detail: { mark: 'checked_correct', note: 'Re-examined', tbsa: 18.4 } });
    expect(r.body.review).toMatchObject({ mark: 'checked_correct', by: 'Dr Test Consultant' });
  });

  it('any staff can read the status of a chart (the banner)', async () => {
    auditRows = [{ entity_id: 'bp:4412:2026-05-02', occurred_at: '2026-12-31T10:00:00Z', detail: { mark: 'checked_correct' } }];
    const r = res();
    await handler(req('GET', '/api/burn-chart-review?action=status&key=bp:4412:2026-05-02', 'house_officer') as any, r);
    expect(r.statusCode).toBe(200);
    expect(r.body.marks['bp:4412:2026-05-02'].mark).toBe('checked_correct');
  });
});
