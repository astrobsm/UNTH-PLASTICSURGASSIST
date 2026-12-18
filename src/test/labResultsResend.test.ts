/**
 * "Re-send this device's results": every result on the device goes back to
 * its order, grouped one request per order, never queued for later.
 */
import { describe, it, expect, vi, beforeEach } from 'vitest';

const { stored, request, orders } = vi.hoisted(() => ({
  stored: [] as any[],
  request: vi.fn(),
  orders: new Map<any, any>(),
}));
vi.mock('../db/database', () => ({
  db: {
    lab_results: { toArray: async () => stored },
    lab_investigations: { update: async (k: any, p: any) => { if (!orders.has(k)) return 0; orders.set(k, { ...orders.get(k), ...p }); return 1; } },
  },
}));
vi.mock('../services/apiClient', () => ({ apiClient: { request } }));
vi.mock('../db/syncService', () => ({ syncService: { queueAction: vi.fn() } }));

import { labService } from '../services/labService';

const res = (id: string, inv: string, extra: any = {}) => ({
  id, investigation_id: inv, test_id: 'Hb', result_value: '10', result_date: new Date('2026-12-10T08:00:00Z'), ...extra,
});

describe('re-send this device\'s results', () => {
  beforeEach(() => { stored.length = 0; request.mockReset(); orders.clear(); });

  it('one request per order with all its results, completed at the first result', async () => {
    stored.push(
      res('lab_result_1', '7'),
      res('lab_result_2', '7', { test_id: 'WBC', result_date: new Date('2026-12-09T08:00:00Z'), synced: true, file_attachments: [{ file_url: 'data:...' }] }),
      res('lab_result_3', '9'),
    );
    orders.set(7, { status: 'pending' });
    request.mockResolvedValue({ labOrder: {} });
    const r = await labService.resendDeviceResults();
    expect(r).toEqual({ sent: 3, orders: 2, skipped: 0, failed: 0, filesUploaded: 0, filesWaiting: 0 });
    const [url, opts] = request.mock.calls[0];
    expect(url).toBe('/lab-orders/7');
    expect(opts).toMatchObject({ method: 'PUT', noQueue: true });
    const body = JSON.parse(opts.body);
    expect(body.results.map((x: any) => x.id)).toEqual(['lab_result_1', 'lab_result_2']);
    expect(body.results[1].synced).toBeUndefined();
    expect(body.results[1].file_attachments).toBeUndefined();
    expect(body.status).toBe('completed');
    expect(body.completedAt).toBe('2026-12-09T08:00:00.000Z');
    expect(orders.get(7).status).toBe('completed');
  });

  it('skips server copies without an id of their own, and orders that never reached the server', async () => {
    stored.push(res('order_7_0', '7'), res('lab_result_9', 'lab_inv_123_abc'), res('lab_result_10', ''));
    const r = await labService.resendDeviceResults();
    expect(r).toMatchObject({ sent: 0, orders: 0, skipped: 3, failed: 0 });
    expect(request).not.toHaveBeenCalled();
  });

  it('a failed order is counted and the others still go', async () => {
    stored.push(res('a', '7'), res('b', '8'), res('c', '8'));
    request.mockImplementation(async (url: string) => { if (url.endsWith('/7')) throw new Error('404'); return {}; });
    expect(await labService.resendDeviceResults()).toMatchObject({ sent: 2, orders: 1, skipped: 0, failed: 1 });
  });
});
