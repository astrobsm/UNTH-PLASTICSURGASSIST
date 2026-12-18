/**
 * Lab results are kept per result (not one per order) and reach every device.
 * The SQL itself is exercised against Postgres in the PGlite harness; these
 * guard the shapes and the client's request.
 */
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { readFileSync } from 'fs';
import { toResultList, flattenOrderResults } from '../../api/_lib/labResults.js';

describe('stored results, any shape', () => {
  it('reads old single results, lists, text and nothing', () => {
    expect(toResultList(null)).toEqual([]);
    expect(toResultList({})).toEqual([]);
    expect(toResultList({ id: 'a', result_value: '1' })).toEqual([{ id: 'a', result_value: '1' }]);
    expect(toResultList([{ id: 'a' }, null, { id: 'b' }])).toEqual([{ id: 'a' }, { id: 'b' }]);
    expect(toResultList('[{"id":"a"}]')).toEqual([{ id: 'a' }]);
    expect(toResultList('Staph aureus')).toEqual([{ result_value: 'Staph aureus' }]);
  });
  it('each result carries its order, patient and test', () => {
    const out = flattenOrderResults({ id: 7, patient_id: 5, test_name: 'FBC', completed_at: '2026-12-18', hospital_number: 'T-5',
      results: [{ id: 'r1', test_id: 'Hb', result_value: '11' }, { result_value: 'see film' }] });
    expect(out).toEqual([
      expect.objectContaining({ id: 'r1', investigation_id: '7', patient_id: '5', test_name: 'Hb', status: 'completed', hospital_number: 'T-5' }),
      expect.objectContaining({ id: 'order_7_1', test_name: 'FBC', result_value: 'see film', result_date: '2026-12-18' }),
    ]);
  });
});

describe('the server keeps every result', () => {
  it('results are appended in SQL, not written over', () => {
    const src = readFileSync('api/lab-orders.js', 'utf8');
    expect(src).toContain('appendResultsSql(');
    expect(src).not.toMatch(/results: 'results'/);
  });
});

const { request } = vi.hoisted(() => ({ request: vi.fn() }));
describe('the client asks for results it can get', () => {
  beforeEach(() => request.mockReset());
  it('one patient, or every recent patient — never the refused /lab-orders call', async () => {
    const { apiClient } = await import('../services/apiClient');
    (apiClient as any).request = request;
    request.mockResolvedValue({ labResults: [{ id: 'r1' }], results: [{ id: 7 }] });
    expect(await apiClient.getLabResults('5')).toEqual([{ id: 'r1' }]);
    expect(request).toHaveBeenLastCalledWith('/lab-results?patientId=5');
    await apiClient.getLabResults();
    expect(request).toHaveBeenLastCalledWith('/lab-results?recent=1');
    request.mockImplementationOnce(async () => { throw new Error('offline'); });
    expect(await apiClient.getLabResults('5')).toEqual([]);
  });
});
