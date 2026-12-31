// @vitest-environment node
/**
 * Signing a condition review (owner, 30 Dec 2026): consult letters as
 * delivered consults, the units in the MDT, their weekly review, and the meal
 * plan for dietitian approval — once, however often the step runs.
 */
import { describe, it, expect } from 'vitest';
import fs from 'fs';
import path from 'path';
import {
  onReviewSigned, mergeSpecialties, weeklySlots, tickedConsults, REVIEW_REFERRALS_SQL, markUnitReviewWeek,
} from '../../api/_lib/reviewReferrals.js';

/** A tiny in-memory stand-in for the tables the sign step touches, keyed on the SQL it sends. */
function fakeDb(seed: { mdt?: any[]; dietitians?: string[] } = {}) {
  const t = {
    delivered: [] as any[], history: [] as any[], mdt: [...(seed.mdt || [])] as any[], unitReviews: [] as any[], plans: [] as any[],
    patientsUpdated: 0, sql: [] as string[],
  };
  let id = 100;
  const query = async (sql: string, p: any[] = []) => {
    const s = sql.replace(/\s+/g, ' ').trim();
    t.sql.push(s);
    if (/^(ALTER|CREATE)/.test(s)) return { rows: [] };
    if (/UPDATE patients/i.test(s)) { t.patientsUpdated++; return { rows: [] }; }
    if (s.startsWith('SELECT first_name, last_name, hospital_number FROM patients')) return { rows: [{ first_name: 'Test', last_name: 'Patient', hospital_number: 'UNTH/T/9' }] };
    if (s.startsWith("SELECT id FROM users WHERE role = 'dietitian'")) return { rows: (seed.dietitians || []).map(i => ({ id: i })) };
    if (s.startsWith('SELECT id FROM delivered_consults WHERE encounter_id')) return { rows: t.delivered.filter(d => d.encounter_id === p[0] && d.specialty === p[1]).map(d => ({ id: d.id })) };
    if (s.startsWith('UPDATE delivered_consults SET letter_text')) { const d = t.delivered.find(x => x.id === p[3]); Object.assign(d, { letter_text: p[0], urgency: p[1] }); return { rows: [] }; }
    if (s.startsWith('INSERT INTO delivered_consults')) {
      const row = { id: ++id, consult_ref: p[0], patient_name: p[1], receiving_unit: p[3], receiver_name: p[4], receiver_phone: p[5], patient_id: p[9], encounter_id: p[10], specialty: p[11], urgency: p[12], letter_text: p[13], source: p[14], status: 'delivered' };
      t.delivered.push(row); return { rows: [{ id: row.id }] };
    }
    if (s.startsWith('INSERT INTO consult_status_history')) { t.history.push(p); return { rows: [] }; }
    if (s.startsWith('SELECT id, specialties FROM mdt_patient_teams')) return { rows: t.mdt.filter(m => m.patient_id === p[0]) };
    if (s.startsWith('INSERT INTO mdt_patient_teams')) {
      if (t.mdt.some(m => m.patient_id === p[0])) return { rows: [] };
      const row = { id: ++id, patient_id: p[0], primary_specialty: 'Plastic Surgery', specialties: JSON.parse(p[3]) };
      t.mdt.push(row); return { rows: [{ id: row.id }] };
    }
    if (s.startsWith('UPDATE mdt_patient_teams SET specialties')) { t.mdt.find(m => m.patient_id === p[1]).specialties = JSON.parse(p[0]); return { rows: [] }; }
    if (s.startsWith('INSERT INTO mdt_unit_reviews')) {
      if (!t.unitReviews.some(r => r.patient_id === p[0] && r.unit === p[1] && r.status === 'active')) {
        t.unitReviews.push({ id: ++id, patient_id: p[0], unit: p[1], delivered_consult_id: p[2], encounter_id: p[3], start_date: p[4], status: 'active', weeks: [] });
      }
      return { rows: [] };
    }
    if (/^SELECT id, status(, solver)? FROM nutrition_meal_plans/.test(s)) return { rows: t.plans.filter(x => x.patient_id === p[0] && x.solver.encounter_id === p[1]) };
    if (s.startsWith('INSERT INTO nutrition_meal_plans')) {
      const row = { id: ++id, patient_id: p[0], status: 'pending_review', plan: JSON.parse(p[2]), solver: JSON.parse(p[3]) };
      t.plans.push(row); return { rows: [{ id: row.id }] };
    }
    if (s.startsWith('UPDATE nutrition_meal_plans')) { const x = t.plans.find(y => y.id === p[3]); if (x) Object.assign(x, { plan: JSON.parse(p[1]), solver: JSON.parse(p[2]) }); return { rows: [] }; }
    if (s.startsWith('SELECT * FROM mdt_unit_reviews WHERE id')) return { rows: t.unitReviews.filter(r => r.id === p[0]) };
    if (s.startsWith('UPDATE mdt_unit_reviews SET weeks')) { const r = t.unitReviews.find(x => x.id === p[1]); r.weeks = JSON.parse(p[0]); return { rows: [r] }; }
    throw new Error(`unexpected SQL: ${s.slice(0, 80)}`);
  };
  return { t, query };
}

const encounter = (over: any = {}) => ({
  id: 77, patient_id: '42', encounter_type: 'condition_review', status: 'signed', signed_by_name: 'Dr Test Signer',
  summary: { title: 'Diabetic foot ulcer' },
  data: {
    procedureId: 'dfu',
    referrals: [
      { unit: 'Dietetics and Nutrition', urgency: 'routine', reason: 'Nutritional assessment', letter: 'REFERRAL TO DIETETICS AND NUTRITION\n...', dietitian: true },
      { unit: 'Vascular Surgery', urgency: 'urgent', reason: 'Urgent vascular referral', letter: 'REFERRAL TO VASCULAR SURGERY — URGENT\n...' },
      { unit: 'Physiotherapy', urgency: 'routine', reason: 'Safe transfers', letter: 'x', include: false },
    ],
    mealPlanDraft: { seed: 's', config_version: 'v1', targets: { kcal: 2000, proteinG: 90 }, plan: { days: [{ day: 1 }], weekly: {} }, solver: { options: {} } },
  },
  ...over,
});
const user = { id: 5, full_name: 'Dr Test Signer', role: 'consultant' };

describe('onReviewSigned', () => {
  it('creates each ticked consult once, however often signing runs, and pushes the dietitians once', async () => {
    const { t, query } = fakeDb({ dietitians: ['31', '32'] });
    const pushes: any[] = [];
    const notify = async (to: string[], n: any) => { pushes.push({ to, n }); return { sent: to.length, failed: 0 }; };
    const first = await onReviewSigned(encounter(), user, { query, notify, now: new Date('2026-12-30T10:00:00Z') });
    expect(first.errors).toEqual([]);
    expect(t.delivered.map(d => d.specialty)).toEqual(['Dietetics and Nutrition', 'Vascular Surgery']); // Physiotherapy was unticked
    expect(t.delivered[0]).toMatchObject({ source: 'condition_review', patient_id: '42', encounter_id: 77, status: 'delivered', receiving_unit: 'Dietetics and Nutrition', receiver_name: 'To be confirmed' });
    expect(t.delivered[1].letter_text).toMatch(/Signed: Dr Test Signer, 2026-12-30$/);
    expect(pushes).toHaveLength(1);
    expect(pushes[0].to).toEqual(['31', '32']);
    expect(pushes[0].n.title).toBe('New dietitian referral');
    expect(pushes[0].n.body).toBe('Test Patient — Diabetic foot ulcer');

    const again = await onReviewSigned(encounter(), user, { query, notify });
    expect(again.consults.every((c: any) => !c.created)).toBe(true);
    expect(t.delivered).toHaveLength(2);
    expect(t.unitReviews).toHaveLength(2);
    expect(t.plans).toHaveLength(1);
    expect(pushes).toHaveLength(1);
    expect(t.delivered[1].letter_text.match(/Signed:/g)).toHaveLength(1);
  });

  it('appends the units to an existing MDT without removing a unit or touching the patient type', async () => {
    const { t, query } = fakeDb({ mdt: [{ id: 1, patient_id: 42, specialties: [{ id: 's1', specialty_name: 'Haematology', unit_name: 'Haematology' }, { id: 's2', specialty_name: 'Vascular Surgery' }] }] });
    await onReviewSigned(encounter(), user, { query });
    const names = t.mdt[0].specialties.map((s: any) => s.specialty_name);
    expect(names).toEqual(['Haematology', 'Vascular Surgery', 'Dietetics and Nutrition']);
    expect(t.mdt[0].specialties[2]).toMatchObject({ added_from: 'condition_review', encounter_id: 77 });
    expect(t.patientsUpdated).toBe(0);
    expect(t.sql.some(s => /patient_type/.test(s))).toBe(false);
  });

  it('creates the MDT row when the patient has none (primary Plastic Surgery)', async () => {
    const { t, query } = fakeDb();
    await onReviewSigned(encounter(), user, { query });
    expect(t.mdt).toHaveLength(1);
    expect(t.mdt[0].primary_specialty).toBe('Plastic Surgery');
    expect(t.mdt[0].specialties.map((s: any) => s.specialty_name)).toEqual(['Dietetics and Nutrition', 'Vascular Surgery']);
  });

  it('saves the meal plan once, as pending_review, linked to the review', async () => {
    const { t, query } = fakeDb();
    const r = await onReviewSigned(encounter(), user, { query });
    expect(r.meal_plan).toMatchObject({ created: true });
    expect(t.plans[0]).toMatchObject({ patient_id: '42', status: 'pending_review' });
    expect(t.plans[0].solver).toMatchObject({ encounter_id: '77', source: 'condition_review' });
  });

  it('a re-run never resets a plan the dietitian amended or sent back', async () => {
    const { t, query } = fakeDb();
    await onReviewSigned(encounter(), user, { query });
    t.plans[0].solver = { ...t.plans[0].solver, amended_by_name: 'Test Dietitian' };
    t.plans[0].plan = { days: [{ day: 1, amended: true }] };
    await onReviewSigned(encounter(), user, { query });
    expect(t.plans).toHaveLength(1);
    expect(t.plans[0].plan).toEqual({ days: [{ day: 1, amended: true }] });
    t.plans[0].solver = { encounter_id: '77', source: 'condition_review' };
    await onReviewSigned(encounter(), user, { query });
    expect(t.plans[0].plan.days[0].amended).toBeUndefined(); // untouched plans still follow the review
  });

  it('does nothing for an unsigned or non-condition review', async () => {
    const { t, query } = fakeDb();
    await onReviewSigned(encounter({ status: 'pending_review' }), user, { query });
    await onReviewSigned(encounter({ encounter_type: 'wound_review' }), user, { query });
    expect(t.sql).toEqual([]);
  });

  it('tickedConsults drops unticked and duplicate units and cleans the urgency', () => {
    expect(tickedConsults({ referrals: [{ unit: 'Urology', urgency: 'whenever' }, { unit: 'urology' }, { unit: 'ENT (Ear, Nose and Throat)', include: false }] }))
      .toEqual([{ unit: 'Urology', urgency: 'routine', reason: '', letter: '', dietitian: false }]);
  });
});

describe('MDT merge on client pushes', () => {
  it('keeps a unit the server added from a signed review that the device does not have', () => {
    const server = [{ id: 'a', specialty_name: 'Haematology' }, { id: 'r', specialty_name: 'Vascular Surgery', added_from: 'condition_review' }];
    expect(mergeSpecialties(server, [{ id: 'a', specialty_name: 'Haematology' }]).map((s: any) => s.specialty_name)).toEqual(['Haematology', 'Vascular Surgery']);
    // the device's own list wins otherwise (a hand-added unit it removed stays removed)
    expect(mergeSpecialties(server, []).map((s: any) => s.specialty_name)).toEqual(['Vascular Surgery']);
    // no duplicates by name
    expect(mergeSpecialties(server, [{ id: 'x', specialty_name: 'vascular surgery' }])).toHaveLength(1);
  });

  it('every MDT write path merges instead of replacing', () => {
    const read = (f: string) => fs.readFileSync(path.resolve(__dirname, '../../api', f), 'utf8');
    expect(read('sync/index.js')).toMatch(/mergeSpecialties\(existing\.rows\[0\]\.specialties, specialties \|\| \[\]\)/);
    expect(read('mdt-patient-teams.js')).toMatch(/mergeSpecialties\(existing\.rows\[0\]\.specialties/);
    expect(read('mdt.js')).toMatch(/mergeSpecialties\(cur\.rows\[0\]\.specialties, body\.specialties\)/);
    expect(read('mdt.js')).toMatch(/mergeSpecialties\(existing\.rows\[0\]\.specialties, specialties \|\| \[consulting_unit\]/);
  });

  it('the sign step runs from the encounters endpoint on sign and on submit-by-a-signer', () => {
    const src = fs.readFileSync(path.resolve(__dirname, '../../api/clinical-encounters.js'), 'utf8');
    expect(src).toMatch(/const referrals = await signedReviewReferrals\(r\.encounter, user\)/);
    expect(src).toMatch(/action === 'referrals'/);
  });
});

describe('weekly unit review slots', () => {
  const review = { start_date: '2026-12-01', status: 'active', weeks: [{ due_date: '2026-12-08', status: 'done', note: 'Seen', by_user: 'Dr A' }] };
  it('one slot every 7 days from the start, overdue when past and unrecorded, up to the next one ahead', () => {
    const s = weeklySlots(review, { today: '2026-12-30' });
    expect(s.map(x => [x.due_date, x.status])).toEqual([
      ['2026-12-08', 'done'], ['2026-12-15', 'overdue'], ['2026-12-22', 'overdue'], ['2026-12-29', 'overdue'], ['2027-01-05', 'upcoming'],
    ]);
    expect(weeklySlots(review, { today: '2026-12-29' }).at(-1)).toMatchObject({ due_date: '2026-12-29', status: 'due' });
    expect(weeklySlots(review, { today: '2026-12-03' }).map(x => x.status)).toEqual(['done']);
  });
  it('stops at the close date or at discharge', () => {
    expect(weeklySlots({ ...review, status: 'closed', closed_at: '2026-12-20T09:00:00Z' }, { today: '2026-12-30' }).map(x => x.due_date)).toEqual(['2026-12-08', '2026-12-15']);
    expect(weeklySlots(review, { today: '2026-12-30', endDate: '2026-12-16' }).map(x => x.due_date)).toEqual(['2026-12-08', '2026-12-15']);
  });
  it('marks a week done with a note, only on a real slot', async () => {
    const { t, query } = fakeDb();
    t.unitReviews.push({ id: 9, patient_id: '42', unit: 'Vascular Surgery', start_date: '2026-12-01', status: 'active', weeks: [] });
    const ok = await markUnitReviewWeek(9, { due_date: '2026-12-15', status: 'done', note: 'Duplex booked' }, user, { query });
    expect(ok.status).toBe(200);
    expect(t.unitReviews[0].weeks[0]).toMatchObject({ due_date: '2026-12-15', status: 'done', note: 'Duplex booked', by_user: 'Dr Test Signer' });
    expect((await markUnitReviewWeek(9, { due_date: '2026-12-16', status: 'done' }, user, { query })).status).toBe(400);
    expect((await markUnitReviewWeek(9, { due_date: '2026-12-15', status: 'seen' }, user, { query })).status).toBe(400);
  });
});

describe('SQL', () => {
  it('the migration file holds the same additive statements the API runs, and nothing destructive', () => {
    const file = fs.readFileSync(path.resolve(__dirname, '../../scripts/sql/2026-12-30_review_consults_mdt.sql'), 'utf8');
    const flat = (x: string) => x.replace(/\s+/g, ' ').trim();
    for (const s of REVIEW_REFERRALS_SQL) expect(flat(file)).toContain(flat(s));
    expect(file).not.toMatch(/\b(DROP|DELETE|TRUNCATE|RENAME|ALTER COLUMN|SET NOT NULL)\b/i);
  });
});
