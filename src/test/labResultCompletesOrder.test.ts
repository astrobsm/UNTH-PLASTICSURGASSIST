/**
 * Entering a result completes its lab order: on the device at once, and on
 * the server with the result (status 'completed'), so it leaves the pending
 * results list without anyone pressing "Result in".
 */
import { describe, it, expect, vi, beforeEach } from 'vitest';

const { orders, results, createLabResult } = vi.hoisted(() => ({
  orders: new Map<any, any>(),
  results: [] as any[],
  createLabResult: vi.fn(async (r: any) => r),
}));

vi.mock('../db/database', () => ({
  db: {
    lab_results: { add: async (r: any) => { results.push(r); return r.id; } },
    lab_investigations: {
      // Dexie keys are typed: 7 and '7' are different keys.
      update: async (key: any, patch: any) => { if (!orders.has(key)) return 0; orders.set(key, { ...orders.get(key), ...patch }); return 1; },
    },
  },
}));
vi.mock('../services/apiClient', () => ({ apiClient: { createLabResult } }));
vi.mock('../db/syncService', () => ({ syncService: { queueAction: vi.fn() } }));

import { labService } from '../services/labService';

const result = (investigation_id: string) => ({
  investigation_id, test_id: 'FBC', patient_id: '5', result_value: '11.2', unit: 'g/dL', reference_range: '12-16',
  abnormal_flag: 'low' as const, result_date: new Date(), lab_technician: 'Lab Test',
  ai_interpretation: { summary: 'x' } as any, // skip the AI call
});

describe('a result completes its order', () => {
  beforeEach(() => { orders.clear(); results.length = 0; createLabResult.mockClear(); });

  it('an order from the server (numeric key) is completed on the device', async () => {
    orders.set(7, { id: 7, status: 'pending' });
    await labService.addLabResult(result('7'));
    expect(orders.get(7).status).toBe('completed');
    expect(results).toHaveLength(1);
  });

  it('an order made offline (string key) is completed too', async () => {
    orders.set('lab_inv_1_abc', { id: 'lab_inv_1_abc', status: 'collected' });
    await labService.addLabResult(result('lab_inv_1_abc'));
    expect(orders.get('lab_inv_1_abc').status).toBe('completed');
  });

  it('and the server is sent the result for that order', async () => {
    orders.set(9, { id: 9, status: 'pending' });
    await labService.addLabResult(result('9'));
    expect(createLabResult).toHaveBeenCalledWith(expect.objectContaining({ investigation_id: '9', result_value: '11.2' }));
  });
});

describe('the server side of it', () => {
  it('pushing a result marks the order completed (apiClient and the offline sync queue)', async () => {
    const fs = await import('fs');
    const api = fs.readFileSync('src/services/apiClient.ts', 'utf8');
    const push = api.slice(api.indexOf('async createLabResult('), api.indexOf('async createLabResult(') + 800);
    expect(push).toMatch(/status: 'completed'/);
    const sync = fs.readFileSync('src/db/syncService.ts', 'utf8');
    const replay = sync.slice(sync.indexOf('private async syncLabResult('), sync.indexOf('private async syncLabResult(') + 800);
    expect(replay).toMatch(/status: 'completed'/);
  });
});
