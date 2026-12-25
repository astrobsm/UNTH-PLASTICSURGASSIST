// @vitest-environment node
/**
 * Every student route, and every student-management route, against a real
 * Postgres whose patients table has the columns production has (gender,
 * date_of_birth, ward; no sex, dob, ward_id or deleted).
 *
 * On 24 Dec 2026 the student dashboard asked for p.ward_id and failed with a
 * 500 for every student, so the dashboard was empty while Training Admin said
 * the student had 5 patients. Nothing caught it because no test ran these
 * queries against a database. This does, and fails on any 500 or any query a
 * route swallows and logs.
 *
 *   WOUND_PG_URL=postgres://postgres:test@localhost:55632/postgres npx vitest run src/test/studentRoutesDb.test.ts
 */
import { describe, it, expect, beforeAll, afterAll, vi } from 'vitest';
import pg from 'pg';
import { readFileSync } from 'fs';

const URL = process.env.WOUND_PG_URL;
const SCHEMA = 'student_routes_test';

const db = vi.hoisted(() => ({ client: null as null | { query: (...a: unknown[]) => Promise<unknown> } }));
vi.mock('../../api/_lib/db.js', () => ({
  query: (...a: unknown[]) => db.client!.query(...a),
  getPool: () => ({ end: async () => {} }),
}));
vi.mock('../../api/_lib/presence.js', () => ({ touchLastSeen: () => {} }));

import handler from '../../api/students.js';
import learningContent from '../../api/learning-content.js';
import { signToken } from '../../api/_lib/auth.js';

type Res = { statusCode: number; body: any };

function call(method: string, path: string, who: { id: number; role: string } | null, body?: unknown): Promise<Res> {
  const headers: Record<string, string> = { host: 'localhost' };
  if (who) {
    const claims = who.role === 'student'
      ? { id: who.id, role: 'student', sub_type: 'student', email: 'student@example.test' }
      : { id: who.id, role: who.role, email: 'staff@example.test' };
    headers.authorization = `Bearer ${signToken(claims)}`;
  }
  const req: any = { method, url: `/api/students${path}`, headers, body, query: {} };
  const res: any = {
    statusCode: 200, body: undefined,
    status(c: number) { this.statusCode = c; return this; },
    json(b: unknown) { this.body = b; return this; },
    send(b: unknown) { this.body = b; return this; },
    setHeader() {}, end() { return this; },
  };
  return Promise.resolve(handler(req, res)).then(() => res);
}

describe.skipIf(!URL)('student routes against the production patients schema (real Postgres)', () => {
  let client: pg.Client;
  let studentId: number;
  const problems: string[] = [];
  let warn: ReturnType<typeof vi.spyOn>;
  let err: ReturnType<typeof vi.spyOn>;

  beforeAll(async () => {
    client = new pg.Client({ connectionString: URL });
    await client.connect();
    await client.query(`DROP SCHEMA IF EXISTS ${SCHEMA} CASCADE; CREATE SCHEMA ${SCHEMA}`);
    await client.query(`SET search_path TO ${SCHEMA}`);
    await client.query(`CREATE TABLE users (id SERIAL PRIMARY KEY, full_name TEXT, role TEXT)`);
    await client.query(`INSERT INTO users (full_name, role) VALUES ('Dr Test Admin', 'admin')`);
    // The learning-content tables production has (rotation categories etc.).
    await client.query(`CREATE EXTENSION IF NOT EXISTS "uuid-ossp" SCHEMA public`);
    await client.query(`SET search_path TO ${SCHEMA}, public`);
    await client.query(readFileSync('database/migrations/010_chamber_content.sql', 'utf8'));
    await client.query(readFileSync('database/migrations/015_learner_test_attempts.sql', 'utf8'));
    await client.query(`INSERT INTO rotation_categories (name, code, level) VALUES
      ('Surgery 1', 'SURG1', 'surgery_1'), ('Surgery 2', 'SURG2', 'surgery_2')`);
    // The production shape (api/init-db.js), not the names the bug assumed.
    await client.query(`CREATE TABLE patients (
      id SERIAL PRIMARY KEY, hospital_number VARCHAR(100) UNIQUE,
      first_name VARCHAR(100) NOT NULL, last_name VARCHAR(100) NOT NULL,
      full_name VARCHAR(255) GENERATED ALWAYS AS (first_name || ' ' || last_name) STORED,
      date_of_birth DATE, gender VARCHAR(20), ward VARCHAR(100), bed_number VARCHAR(50),
      patient_type VARCHAR(50) DEFAULT 'primary', consulting_unit VARCHAR(255),
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP, updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP)`);
    await client.query(`CREATE TABLE admissions (
      id SERIAL PRIMARY KEY, patient_id INTEGER REFERENCES patients(id), admission_date TIMESTAMP DEFAULT now(),
      ward VARCHAR(100), bed_number VARCHAR(50), status VARCHAR(50) DEFAULT 'admitted')`);
    // Odd patients look like production: ward/bed blank on the patient row and
    // held on the admission (students saw "Ward: N/A  Bed: N/A", 25 Dec 2026).
    // A newer discharged admission must not win over the current one.
    for (let i = 1; i <= 7; i++) {
      const onRow = i % 2 === 0;
      await client.query(
        `INSERT INTO patients (hospital_number, first_name, last_name, date_of_birth, gender, ward, bed_number)
         VALUES ($1, $2, 'Testpatient', '1980-01-01', 'Female', $3, $4)`,
        [`TEST-${i}`, `Fictional${i}`, onRow ? `Ward ${i}` : null, onRow ? `${i}` : null]);
      if (!onRow) {
        await client.query(`INSERT INTO admissions (patient_id, admission_date, ward, bed_number, status)
          VALUES ($1, now() - interval '3 days', $2, $3, 'admitted'),
                 ($1, now() - interval '1 day', 'Old Ward', '99', 'discharged')`, [i, `Ward ${i}`, `${i}`]);
      }
    }
    db.client = client as unknown as typeof db.client;
    warn = vi.spyOn(console, 'warn').mockImplementation((...a: unknown[]) => { problems.push(`warn: ${a.join(' ')}`); });
    err = vi.spyOn(console, 'error').mockImplementation((...a: unknown[]) => { problems.push(`error: ${a.join(' ')}`); });

    // A student registers, is approved, and is given patients.
    const reg = await call('POST', '/register', null, {
      full_name: 'Test Student', email: 'test.student@example.test', password: 'Passw0rd!123',
      university: 'Test University', matric_number: 'T/001',
      posting_start: '2026-12-01', posting_end: '2027-02-01',
    });
    expect(reg.statusCode, JSON.stringify(reg.body)).toBeLessThan(300);
    studentId = (await client.query(`SELECT id FROM students WHERE email = 'test.student@example.test'`)).rows[0].id;
    const ap = await call('PUT', '/approve', { id: 1, role: 'admin' }, { studentId, student_id: studentId, id: studentId });
    expect(ap.statusCode, JSON.stringify(ap.body)).toBeLessThan(300);
  }, 60_000);

  afterAll(async () => {
    warn?.mockRestore(); err?.mockRestore();
    if (client) {
      await client.query(`DROP SCHEMA IF EXISTS ${SCHEMA} CASCADE`);
      await client.end();
    }
  });

  const student = () => ({ id: studentId, role: 'student' });

  it('the student sees their assigned patients on the dashboard and the patients tab', async () => {
    const assigned = Number((await client.query(
      `SELECT COUNT(*) FROM student_patient_assignments WHERE student_id = $1 AND is_active`, [studentId])).rows[0].count);
    if (assigned === 0) {
      const r = await call('POST', '/assign-patients', { id: 1, role: 'admin' }, { studentId, student_id: studentId });
      expect(r.statusCode, JSON.stringify(r.body)).toBeLessThan(300);
    }
    const n = Number((await client.query(
      `SELECT COUNT(*) FROM student_patient_assignments WHERE student_id = $1 AND is_active`, [studentId])).rows[0].count);
    expect(n).toBeGreaterThan(0);

    const dash = await call('GET', '/dashboard', student());
    expect(dash.statusCode, JSON.stringify(dash.body)).toBe(200);
    expect(dash.body.patients).toHaveLength(n);
    expect(dash.body.stats.assignedPatients).toBe(n);
    expect(dash.body.patients[0]).toMatchObject({ sex: 'Female', last_name: 'Testpatient' });
    expect(dash.body.patients[0].ward_id).toMatch(/^Ward \d$/);

    const mine = await call('GET', '/my-patients', student());
    expect(mine.statusCode, JSON.stringify(mine.body)).toBe(200);
    expect(mine.body).toHaveLength(n);
    for (const p of mine.body) {
      expect(p.ward_id, JSON.stringify(p)).toMatch(/^Ward \d$/);
      expect(p.bed_number, JSON.stringify(p)).toMatch(/^\d$/);
    }
    expect(mine.body.some((p: { ward_id: string; patient_id: string }) => Number(p.patient_id) % 2 === 1)).toBe(true);
  });

  it('every other student route answers without a server error', async () => {
    for (const [m, p, body] of [
      ['GET', '/clerkings'], ['GET', '/treatment-plans'], ['GET', '/training'],
      ['GET', '/training-summary'], ['GET', '/my-group'],
      ['PUT', '/surgery-level', { surgeryLevel: 'surgery_1' }],
    ] as [string, string, unknown?][]) {
      const r = await call(m, p, student(), body);
      expect(r.statusCode, `${m} ${p}: ${JSON.stringify(r.body)}`).toBeLessThan(500);
    }
  });

  it('a student can clerk an assigned patient and write a treatment plan', async () => {
    const pid = (await client.query(
      `SELECT patient_id FROM student_patient_assignments WHERE student_id = $1 AND is_active LIMIT 1`, [studentId])).rows[0].patient_id;
    const c = await call('POST', '/clerkings', student(), { patient_id: pid, presenting_complaint: 'Test complaint', history: 'Test history' });
    expect(c.statusCode, JSON.stringify(c.body)).toBeLessThan(300);
    const t = await call('POST', '/treatment-plans', student(), { patient_id: pid, diagnosis: 'Test diagnosis' });
    expect(t.statusCode, JSON.stringify(t.body)).toBeLessThan(300);
  });

  it('every student-management route answers, for admin and super_admin alike', async () => {
    for (const role of ['admin', 'super_admin', 'consultant', 'senior_registrar']) {
      for (const p of ['', '/overview', `/${studentId}`, `/available-patients?studentId=${studentId}`, '/groups']) {
        const r = await call('GET', p, { id: 1, role });
        expect(r.statusCode, `${role} GET ${p || '/'}: ${JSON.stringify(r.body)}`).toBe(200);
      }
    }
    const detail = await call('GET', `/${studentId}`, { id: 1, role: 'admin' });
    expect(detail.body.patients.length).toBeGreaterThan(0);
    expect(detail.body.patients[0].ward_id).toMatch(/^Ward \d$/);
    const avail = await call('GET', `/available-patients?studentId=${studentId}`, { id: 1, role: 'admin' });
    expect(avail.body.length ?? avail.body.patients?.length).toBeGreaterThan(0);
  });

  it("the student's Learning tab loads their posting's library and a test", async () => {
    const token = signToken({ id: studentId, role: 'student', sub_type: 'student', email: 'student@example.test' });
    const get = async (query: Record<string, string>) => {
      const res: any = { statusCode: 200, body: undefined,
        status(c: number) { this.statusCode = c; return this; }, json(b: unknown) { this.body = b; return this; },
        setHeader() {}, end() { return this; } };
      await learningContent({ method: 'GET', query, headers: { authorization: `Bearer ${token}` } } as any, res);
      return res;
    };
    const cat = await get({});
    expect(cat.statusCode, JSON.stringify(cat.body)).toBe(200);
    expect(cat.body.levelKnown).toBe(true);   // set to surgery_1 above
    expect(cat.body.browseAll).toBe(false);   // students read their own posting only
    const q = await get({ action: 'questions', limit: '5' });
    expect(q.statusCode, JSON.stringify(q.body)).toBe(200);
  });

  it('no student query failed quietly along the way', () => {
    const queryProblems = problems.filter(p => /does not exist|syntax error|query failed|Students API error|Database query error/i.test(p));
    expect(queryProblems, queryProblems.join('\n')).toEqual([]);
  });
});
