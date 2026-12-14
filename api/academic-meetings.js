// Plastic Surgery Academic Meeting — every Thursday 20:00–21:00 WAT on Google Meet.
//
//   GET  ?action=schedule&from=yyyy-mm-dd&weeks=n   -> { config, sessions }
//   GET  ?action=week[&date=yyyy-mm-dd]              -> { config, date, sessions } the next (or that) meeting
//   GET  ?action=topics                              -> { topics, used }
//   GET  ?action=past[&before=yyyy-mm-dd&limit=n]    -> { sessions, more } previous Thursdays, newest first
//   POST ?action=generate {from?, weeks?}            plan the Thursdays that have no sessions yet
//   POST ?action=update   {id, presenter_id?, topic_id?, topic_title?, status?, notes?}
//   POST ?action=swap     {a, b, presenters?}       exchange two sessions' topics (and presenters unless false)
//   POST ?action=moderator {date, moderator_id}      the consultant moderating that Thursday
//   POST ?action=config   {meet_link?, first_date?}
//
// Each Thursday has one consultant moderator, in turn; the presenters prepare
// with them. "Plan schedule" also gives a moderator to planned Thursdays
// that have none.
//
// Topics come from the WACS curricula (api/_lib/academicTopics.js). Anyone
// signed in reads; consultants, administrators and senior registrars plan and
// edit.
import { cors, authenticateRequest } from './_lib/auth.js';
import { query } from './_lib/db.js';
import { ACADEMIC_TOPICS } from './_lib/academicTopics.js';
import { planSchedule, thursdays, firstThursdayOnOrAfter, assignModerators } from './_lib/academicSchedule.js';
import { staffByGrade, syncAcademicPresenters } from './_lib/academicPresenters.js';

const EDITORS = ['admin', 'super_admin', 'consultant', 'senior_registrar'];
export const DEFAULT_CONFIG = {
  title: 'Plastic Surgery Academic Meeting',
  meet_link: 'https://meet.google.com/emk-veyg-jbx',
  start_time: '20:00',
  end_time: '21:00',
  timezone: 'Africa/Lagos',
  first_date: '2026-12-10',
};

let ready = false;
async function ensureTables() {
  if (ready) return;
  await query(`CREATE TABLE IF NOT EXISTS academic_meetings (
    id SERIAL PRIMARY KEY,
    meeting_date DATE NOT NULL,
    slot VARCHAR(10) NOT NULL,
    grade VARCHAR(30),
    topic_id VARCHAR(60),
    topic_title TEXT,
    topic_source TEXT,
    topic_section TEXT,
    topic_focus TEXT,
    presenter_id TEXT,
    presenter_name VARCHAR(160),
    presenter_role VARCHAR(40),
    status VARCHAR(20) DEFAULT 'scheduled',
    notes TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE (meeting_date, slot)
  )`);
  // Added Dec 2026: the consultant moderating the Thursday (same on both slots).
  await query(`ALTER TABLE academic_meetings ADD COLUMN IF NOT EXISTS moderator_id TEXT`);
  await query(`ALTER TABLE academic_meetings ADD COLUMN IF NOT EXISTS moderator_name VARCHAR(160)`);
  await query(`CREATE TABLE IF NOT EXISTS academic_meeting_config (
    id INTEGER PRIMARY KEY, config JSONB NOT NULL, updated_at TIMESTAMPTZ DEFAULT NOW()
  )`);
  ready = true;
}

async function getConfig() {
  const r = await query(`SELECT config FROM academic_meeting_config WHERE id = 1`);
  return { ...DEFAULT_CONFIG, ...(r.rows[0]?.config || {}) };
}


async function consultants() {
  const r = await query(
    `SELECT u.id, u.role, COALESCE(NULLIF(to_jsonb(u)->>'full_name', ''), NULLIF(to_jsonb(u)->>'name', ''), u.email) AS name,
            to_jsonb(u)->>'phone' AS phone
       FROM users u
      WHERE u.role = 'consultant' AND u.is_active = TRUE AND u.is_approved = TRUE`,
  );
  return r.rows.map((u) => ({ id: String(u.id), name: u.name, role: u.role, phone: u.phone }));
}

/**
 * Give a moderator to every planned Thursday in `dates` that has none, in
 * turn after whoever moderated the meeting before the first of them.
 */
async function fillModerators(dates) {
  if (!dates.length) return [];
  const need = (await query(
    `SELECT DISTINCT meeting_date::text AS d FROM academic_meetings
      WHERE meeting_date = ANY($1::date[]) AND moderator_id IS NULL ORDER BY 1`,
    [dates],
  )).rows.map((r) => String(r.d).slice(0, 10));
  if (!need.length) return [];
  const last = (await query(
    `SELECT moderator_id FROM academic_meetings WHERE moderator_id IS NOT NULL AND meeting_date < $1::date
      ORDER BY meeting_date DESC LIMIT 1`,
    [need[0]],
  )).rows[0];
  const plan = assignModerators({ dates: need, consultants: await consultants(), lastModeratorId: last?.moderator_id ?? null });
  const done = [];
  for (const m of plan) {
    if (!m.moderator) continue;
    await query(
      `UPDATE academic_meetings SET moderator_id = $1, moderator_name = $2, updated_at = NOW() WHERE meeting_date = $3::date AND moderator_id IS NULL`,
      [m.moderator.id, m.moderator.name, m.meeting_date],
    );
    done.push(m.meeting_date);
  }
  return done;
}

/** Today in West Africa Time (UTC+1, no daylight saving). */
export function todayWAT(now = new Date()) {
  return new Date(now.getTime() + 60 * 60 * 1000).toISOString().slice(0, 10);
}

const topicById = new Map(ACADEMIC_TOPICS.map((t) => [t.id, t]));

// meeting_date as text: the driver turns a DATE into a JavaScript Date, which
// can shift a day once it meets a time zone.
const COLS = `id, meeting_date::text AS meeting_date, slot, grade, topic_id, topic_title, topic_source, topic_section,
  topic_focus, presenter_id, presenter_name, presenter_role, status, notes, moderator_id, moderator_name`;

export default async function handler(req, res) {
  if (cors(req, res)) return;
  const auth = authenticateRequest(req);
  if (!auth.authenticated) return res.status(401).json({ error: auth.error });
  const user = auth.user;
  const url = new URL(req.url, `http://${req.headers.host}`);
  const action = url.searchParams.get('action') || 'schedule';
  let body = req.body;
  if (typeof body === 'string') { try { body = JSON.parse(body); } catch { body = {}; } }
  body = body || {};

  try {
    await ensureTables();
    if (req.method === 'GET') {
      const config = await getConfig();
      if (action === 'topics') {
        const used = (await query(`SELECT topic_id, MAX(meeting_date)::text AS last FROM academic_meetings WHERE topic_id IS NOT NULL GROUP BY topic_id`)).rows;
        return res.status(200).json({ topics: ACADEMIC_TOPICS, used });
      }
      if (action === 'past') {
        // Previous presentations, newest Thursday first, a page of Thursdays at
        // a time; ?before= is the oldest date already shown. Past sessions are
        // a record, so the presenter sync below never touches them.
        const b = url.searchParams.get('before');
        const before = /^\d{4}-\d{2}-\d{2}$/.test(b || '') ? b : todayWAT();
        const limit = Math.min(52, Math.max(1, Number(url.searchParams.get('limit')) || 12));
        const dates = (await query(
          `SELECT DISTINCT meeting_date::text AS d FROM academic_meetings WHERE meeting_date < $1::date ORDER BY d DESC LIMIT $2`,
          [before, limit + 1],
        )).rows.map((x) => x.d);
        const keep = dates.slice(0, limit);
        const r = keep.length
          ? await query(`SELECT ${COLS} FROM academic_meetings WHERE meeting_date = ANY($1::date[]) ORDER BY meeting_date DESC, slot`, [keep])
          : { rows: [] };
        return res.status(200).json({ config, sessions: r.rows, more: dates.length > limit, canEdit: EDITORS.includes(user?.role) });
      }
      // Planned presenters follow who is in the unit now: a house officer who
      // joined is given slots, one who left is replaced (best-effort; never fails the read).
      await syncAcademicPresenters();
      if (action === 'week') {
        // ?date= asks for one Thursday (the dashboard works out which one,
        // since after 21:00 on Thursday it has moved on to next week).
        const want = url.searchParams.get('date');
        const r = /^\d{4}-\d{2}-\d{2}$/.test(want || '')
          ? await query(`SELECT ${COLS} FROM academic_meetings WHERE meeting_date = $1::date ORDER BY slot`, [want])
          : await query(
            `SELECT ${COLS} FROM academic_meetings WHERE meeting_date = (SELECT MIN(meeting_date) FROM academic_meetings WHERE meeting_date >= $1::date) ORDER BY slot`,
            [todayWAT()],
          );
        const today = want || todayWAT();
        const date = r.rows[0]?.meeting_date || firstThursdayOnOrAfter(today < config.first_date ? config.first_date : today);
        return res.status(200).json({ config, date: String(date).slice(0, 10), sessions: r.rows });
      }
      const from = url.searchParams.get('from') || todayWAT();
      const weeks = Math.min(52, Math.max(1, Number(url.searchParams.get('weeks')) || 12));
      const r = await query(
        `SELECT ${COLS} FROM academic_meetings WHERE meeting_date >= $1::date AND meeting_date < ($1::date + ($2 || ' weeks')::interval) ORDER BY meeting_date, slot`,
        [from, String(weeks)],
      );
      const canEdit = EDITORS.includes(user?.role);
      const staff = canEdit ? { ...(await staffByGrade()), consultant: await consultants() } : null;
      return res.status(200).json({ config, sessions: r.rows, staff, canEdit });
    }

    if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
    if (!EDITORS.includes(user?.role)) return res.status(403).json({ error: 'Only consultants, senior registrars and administrators can plan the academic meeting' });

    if (action === 'generate') {
      const config = await getConfig();
      const today = todayWAT();
      const from = body.from || (today < config.first_date ? config.first_date : today);
      const weeks = Math.min(52, Math.max(1, Number(body.weeks) || 12));
      const dates = thursdays(from, weeks);
      const taken = new Set((await query(`SELECT DISTINCT meeting_date::text AS d FROM academic_meetings WHERE meeting_date = ANY($1::date[])`, [dates])).rows.map((r) => r.d.slice(0, 10)));
      const open = dates.filter((d) => !taken.has(d));
      if (!open.length) {
        const moderated = await fillModerators(dates);
        return res.status(200).json({
          created: 0, moderated: moderated.length, dates: [],
          message: moderated.length ? `Moderators given to ${moderated.length} Thursday${moderated.length === 1 ? '' : 's'}.` : 'Every Thursday in that period is already planned.',
        });
      }
      const hist = (await query(`SELECT topic_id, presenter_id, slot, grade, meeting_date FROM academic_meetings ORDER BY meeting_date`)).rows;
      const presentCounts = {};
      for (const h of hist) if (h.presenter_id) presentCounts[h.presenter_id] = (presentCounts[h.presenter_id] || 0) + 1;
      const lastMain = [...hist].reverse().find((h) => h.slot === 'main');
      const plan = planSchedule({
        dates: open,
        staff: await staffByGrade(),
        topics: ACADEMIC_TOPICS,
        history: {
          usedTopicIds: hist.map((h) => h.topic_id).filter(Boolean),
          presentCounts,
          firstMainGrade: lastMain?.grade === 'senior_registrar' ? 'registrar' : 'senior_registrar',
        },
      });
      for (const s of plan) {
        await query(
          `INSERT INTO academic_meetings (meeting_date, slot, grade, topic_id, topic_title, topic_source, topic_section, topic_focus, presenter_id, presenter_name, presenter_role)
           VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11) ON CONFLICT (meeting_date, slot) DO NOTHING`,
          [s.meeting_date, s.slot, s.grade, s.topic?.id || null, s.topic?.title || null, s.topic?.source || null,
            s.topic ? `${s.topic.section} — ${s.topic.item}` : null, s.topic?.focus || null,
            s.presenter?.id || null, s.presenter?.name || null, s.presenter?.role || null],
        );
      }
      const moderated = await fillModerators(dates);
      await syncAcademicPresenters();
      return res.status(200).json({ created: plan.length, dates: open, moderated: moderated.length });
    }

    if (action === 'update') {
      const id = Number(body.id);
      if (!Number.isFinite(id)) return res.status(400).json({ error: 'id is required' });
      const sets = []; const vals = [];
      const add = (col, v) => { vals.push(v); sets.push(`${col} = $${vals.length}`); };
      if (body.presenter_id !== undefined) {
        if (body.presenter_id) {
          const u = (await query(`SELECT id, role, COALESCE(NULLIF(to_jsonb(u)->>'full_name', ''), NULLIF(to_jsonb(u)->>'name', ''), u.email) AS name FROM users u WHERE u.id::text = $1`, [String(body.presenter_id)])).rows[0];
          if (!u) return res.status(400).json({ error: 'No such staff member' });
          add('presenter_id', String(u.id)); add('presenter_name', u.name); add('presenter_role', u.role);
        } else { add('presenter_id', null); add('presenter_name', null); add('presenter_role', null); }
      }
      if (body.topic_id !== undefined) {
        const t = topicById.get(body.topic_id);
        if (body.topic_id && !t) return res.status(400).json({ error: 'No such topic' });
        add('topic_id', t?.id || null); add('topic_title', t?.title || null); add('topic_source', t?.source || null);
        add('topic_section', t ? `${t.section} — ${t.item}` : null); add('topic_focus', t?.focus || null);
      }
      if (body.topic_title !== undefined && body.topic_id === undefined) { add('topic_id', null); add('topic_title', String(body.topic_title).slice(0, 300)); }
      if (body.status !== undefined) {
        if (!['scheduled', 'presented', 'postponed', 'cancelled'].includes(body.status)) return res.status(400).json({ error: 'Unknown status' });
        add('status', body.status);
      }
      if (body.notes !== undefined) add('notes', String(body.notes).slice(0, 2000));
      if (!sets.length) return res.status(400).json({ error: 'Nothing to change' });
      vals.push(id);
      const r = await query(`UPDATE academic_meetings SET ${sets.join(', ')}, updated_at = NOW() WHERE id = $${vals.length} RETURNING ${COLS}`, vals);
      if (!r.rows[0]) return res.status(404).json({ error: 'No such session' });
      return res.status(200).json({ session: r.rows[0] });
    }

    if (action === 'swap') {
      // Exchange two sessions' topics (and, by default, their presenters) —
      // for a presentation given early or late. Date, status, notes and
      // moderator stay with the Thursday. One UPDATE ... FROM reads both old
      // rows from the same snapshot, so the exchange is atomic.
      const a = Number(body.a); const b = Number(body.b);
      if (!Number.isFinite(a) || !Number.isFinite(b) || a === b) return res.status(400).json({ error: 'Choose two different sessions' });
      const pair = (await query(`SELECT id, slot FROM academic_meetings WHERE id = ANY($1::int[])`, [[a, b]])).rows;
      if (pair.length !== 2) return res.status(404).json({ error: 'No such session' });
      if (pair[0].slot !== pair[1].slot) return res.status(400).json({ error: 'Swap a main presentation with a main presentation, and a house officer presentation with a house officer presentation' });
      const cols = ['topic_id', 'topic_title', 'topic_source', 'topic_section', 'topic_focus'];
      if (body.presenters !== false) cols.push('presenter_id', 'presenter_name', 'presenter_role');
      const r = await query(
        `UPDATE academic_meetings m SET ${cols.map((c) => `${c} = o.${c}`).join(', ')}, updated_at = NOW()
           FROM academic_meetings o
          WHERE (m.id = $1 AND o.id = $2) OR (m.id = $2 AND o.id = $1)
          RETURNING ${COLS.split(',').map((c) => `m.${c.trim()}`).join(', ')}`,
        [a, b],
      );
      return res.status(200).json({ sessions: r.rows });
    }

    if (action === 'moderator') {
      const date = String(body.date || '');
      if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return res.status(400).json({ error: 'date is required' });
      let id = null; let name = null;
      if (body.moderator_id) {
        const c = (await consultants()).find((x) => x.id === String(body.moderator_id));
        if (!c) return res.status(400).json({ error: 'The moderator must be a consultant' });
        id = c.id; name = c.name;
      }
      const r = await query(
        `UPDATE academic_meetings SET moderator_id = $1, moderator_name = $2, updated_at = NOW() WHERE meeting_date = $3::date RETURNING ${COLS}`,
        [id, name, date],
      );
      if (!r.rows.length) return res.status(404).json({ error: 'That Thursday is not planned yet' });
      return res.status(200).json({ sessions: r.rows });
    }

    if (action === 'config') {
      const cur = await getConfig();
      const next = { ...cur };
      if (body.meet_link !== undefined) {
        if (!/^https:\/\/meet\.google\.com\/[a-z0-9-]+$/i.test(String(body.meet_link).trim())) return res.status(400).json({ error: 'Give a Google Meet link (https://meet.google.com/…)' });
        next.meet_link = String(body.meet_link).trim();
      }
      if (body.first_date !== undefined && /^\d{4}-\d{2}-\d{2}$/.test(body.first_date)) next.first_date = body.first_date;
      await query(
        `INSERT INTO academic_meeting_config (id, config, updated_at) VALUES (1, $1, NOW())
         ON CONFLICT (id) DO UPDATE SET config = EXCLUDED.config, updated_at = NOW()`,
        [JSON.stringify(next)],
      );
      return res.status(200).json({ config: next });
    }

    return res.status(400).json({ error: 'Unknown action' });
  } catch (e) {
    console.error('academic-meetings:', e);
    return res.status(500).json({ error: e.message || 'Academic meeting error' });
  }
}
