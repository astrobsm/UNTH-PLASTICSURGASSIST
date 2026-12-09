// @vitest-environment node
/**
 * A wound assessment sent again after a lost reply returns the row already
 * saved. (Run against a real Postgres engine before release; these pin the
 * contract in the suite.)
 */
import { describe, it, expect, vi, beforeEach } from 'vitest';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Json = any;
const query = vi.fn();
const clientQuery = vi.fn();
vi.mock('../../api/_lib/db.js', () => ({
  query: (...a: Json[]) => query(...a),
  getPool: () => ({ connect: async () => ({ query: (...a: Json[]) => clientQuery(...a), release() {} }) }),
}));
vi.mock('../../api/_lib/auth.js', () => ({
  cors: () => false,
  authenticateRequest: () => ({ authenticated: true, user: { id: 1, role: 'consultant' } }),
}));

import handler, { captureRef } from '../../api/wounds.js';

const call = (body: Json) => new Promise<{ status: number; body: Json }>((resolve, reject) => {
  const res: Json = { statusCode: 200, setHeader() {}, status(c: number) { this.statusCode = c; return this; }, json(b: Json) { resolve({ status: this.statusCode, body: b }); return this; } };
  Promise.resolve(handler({ method: 'POST', url: '/api/wounds?action=assess', headers: { host: 'x' }, body } as Json, res)).catch(reject);
});
const SAVED = { id: 41, wound_id: 3, source_record_id: 'capture:cap-0001-test' };

beforeEach(() => {
  query.mockReset(); clientQuery.mockReset();
  query.mockImplementation(async (sql: string) => {
    if (/FROM wounds WHERE id/.test(sql)) return { rows: [{ id: 3, patient_id: 7 }] };
    return { rows: [] };
  });
});

describe('captureRef', () => {
  it('accepts a device capture id and prefixes it; refuses anything else', () => {
    expect(captureRef('cap-0001-test')).toBe('capture:cap-0001-test');
    expect(captureRef('3f2b8c1e-8d1a-4c55-9a51-2b2f3c4d5e6f')).toMatch(/^capture:/);
    for (const v of ['short', "x'; DROP", 42, null, undefined, 'a'.repeat(101)]) expect(captureRef(v)).toBeNull();
  });
});

describe('replay', () => {
  it('a key already saved returns that row, without inserting', async () => {
    query.mockImplementation(async (sql: string) => {
      if (/FROM wounds WHERE id/.test(sql)) return { rows: [{ id: 3, patient_id: 7 }] };
      if (/source_record_id = \$1/.test(sql)) return { rows: [SAVED] };
      return { rows: [] };
    });
    const r = await call({ wound_id: 3, client_ref: 'cap-0001-test' });
    expect(r).toMatchObject({ status: 200, body: { replayed: true, assessment: { id: 41 } } });
    expect(clientQuery).not.toHaveBeenCalled();
  });

  it('two sends at once: the loser of the unique index gets the winner\'s row', async () => {
    let looked = 0;
    query.mockImplementation(async (sql: string) => {
      if (/FROM wounds WHERE id/.test(sql)) return { rows: [{ id: 3, patient_id: 7 }] };
      if (/source_record_id = \$1/.test(sql)) return { rows: looked++ === 0 ? [] : [SAVED] };
      return { rows: [] };
    });
    clientQuery.mockImplementation(async (sql: string) => {
      if (/INSERT INTO wound_assessments/.test(sql)) return { rows: [{ id: 42, wound_id: 3 }] };
      if (/SET source_record_id/.test(sql)) throw Object.assign(new Error('duplicate key'), { code: '23505' });
      return { rows: [] };
    });
    const r = await call({ wound_id: 3, client_ref: 'cap-0001-test' });
    expect(r).toMatchObject({ status: 200, body: { replayed: true, assessment: { id: 41 } } });
    expect(clientQuery.mock.calls.map((c) => c[0])).toContain('ROLLBACK');
  });
});
