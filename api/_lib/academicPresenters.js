// Academic meeting presenters follow the unit's active staff.
//
// Planned sessions store a presenter's id and name, so a house officer who
// joined after "Plan schedule" was pressed was never given a slot, and one
// who left kept theirs. syncAcademicPresenters() fixes both, and runs:
//   - whenever the schedule or the week is read (so a newly approved house
//     officer is picked up without anyone pressing anything),
//   - when a doctor is deactivated / reactivated (users/update-status) or
//     signed out of the unit (unitDeparture.releaseFromUnit).
// The rules are in academicSchedule.syncPresenters (pure, tested).
import { query } from './db.js';
import { gradeOfRole, rosterSignature, syncPresenters } from './academicSchedule.js';

export const PRESENTER_ROLES = ['senior_registrar', 'registrar', 'junior_registrar', 'house_officer', 'intern'];
const GRADES = ['senior_registrar', 'registrar', 'house_officer'];
const ROSTER_ROW = 2; // academic_meeting_config row holding the last-synced roster signatures (row 1 is the meeting config)

/** Active, approved presenters by grade. */
export async function staffByGrade() {
  const r = await query(
    `SELECT u.id, u.role, COALESCE(NULLIF(to_jsonb(u)->>'full_name', ''), NULLIF(to_jsonb(u)->>'name', ''), u.email) AS name,
            to_jsonb(u)->>'phone' AS phone
       FROM users u
      WHERE u.role = ANY($1::text[]) AND u.is_active = TRUE AND u.is_approved = TRUE`,
    [PRESENTER_ROLES],
  );
  const out = { senior_registrar: [], registrar: [], house_officer: [] };
  for (const u of r.rows) { const g = gradeOfRole(u.role); if (g) out[g].push({ id: String(u.id), name: u.name, role: u.role, phone: u.phone }); }
  return out;
}

const watDate = (offsetDays = 0, now = new Date()) => new Date(now.getTime() + 3600000 + offsetDays * 86400000).toISOString().slice(0, 10);

/**
 * Bring planned (future, scheduled) sessions in line with the active staff.
 * Best-effort: returns { changed, grades } and never throws.
 */
export async function syncAcademicPresenters({ now = new Date() } = {}) {
  try {
    const exists = (await query(`SELECT to_regclass('academic_meetings') AS t`)).rows[0]?.t;
    if (!exists) return { changed: 0, grades: [] };
    await query(`CREATE TABLE IF NOT EXISTS academic_meeting_config (
      id INTEGER PRIMARY KEY, config JSONB NOT NULL, updated_at TIMESTAMPTZ DEFAULT NOW()
    )`);
    const today = watDate(0, now);
    const staff = await staffByGrade();
    const sessions = (await query(
      `SELECT id, meeting_date::text AS meeting_date, grade, presenter_id FROM academic_meetings
        WHERE meeting_date >= $1::date AND COALESCE(status, 'scheduled') = 'scheduled' ORDER BY meeting_date, slot`,
      [today],
    )).rows;
    const pastCounts = {};
    for (const r of (await query(
      `SELECT presenter_id, COUNT(*)::int AS n FROM academic_meetings
        WHERE meeting_date < $1::date AND presenter_id IS NOT NULL AND COALESCE(status, 'scheduled') <> 'cancelled' GROUP BY presenter_id`,
      [today],
    )).rows) pastCounts[String(r.presenter_id)] = r.n;

    const stored = (await query(`SELECT config FROM academic_meeting_config WHERE id = $1`, [ROSTER_ROW])).rows[0]?.config?.signatures || {};
    const signatures = Object.fromEntries(GRADES.map((g) => [g, rosterSignature(staff[g])]));
    const changedGrades = GRADES.filter((g) => stored[g] !== signatures[g]);

    // The coming Thursday keeps a presenter who is still here: they may already be preparing.
    const changes = syncPresenters({ sessions, staff, pastCounts, changedGrades, protectUntil: watDate(7, now) });
    for (const c of changes) {
      await query(
        `UPDATE academic_meetings SET presenter_id = $1, presenter_name = $2, presenter_role = $3, updated_at = NOW()
          WHERE id = $4 AND COALESCE(status, 'scheduled') = 'scheduled'`,
        [c.presenter?.id ?? null, c.presenter?.name ?? null, c.presenter?.role ?? null, c.id],
      );
    }
    if (changedGrades.length) {
      await query(
        `INSERT INTO academic_meeting_config (id, config, updated_at) VALUES ($1, $2, NOW())
         ON CONFLICT (id) DO UPDATE SET config = EXCLUDED.config, updated_at = NOW()`,
        [ROSTER_ROW, JSON.stringify({ signatures })],
      );
    }
    return { changed: changes.length, grades: changedGrades };
  } catch (e) {
    console.warn('syncAcademicPresenters:', e.message);
    return { changed: 0, grades: [], error: e.message };
  }
}
