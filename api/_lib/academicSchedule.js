// Planning the Plastic Surgery Academic Meeting rota — pure, so it is tested.
//
// Every Thursday, 20:00–21:00 West Africa Time, two slots:
//   main  a topic for a senior registrar or a registrar, alternating weekly
//   ho    a house officer presentation
// Topics are taken in bank order within each grade, skipping ones already
// presented, so the bank is covered before anything repeats. Presenters are
// rotated fairly: whoever in the grade has presented least goes next.

/** yyyy-mm-dd of the first Thursday on or after `from` (yyyy-mm-dd). */
export function firstThursdayOnOrAfter(from) {
  const d = new Date(`${from}T12:00:00Z`);
  const add = (4 - d.getUTCDay() + 7) % 7;
  d.setUTCDate(d.getUTCDate() + add);
  return d.toISOString().slice(0, 10);
}

/** `count` Thursdays from `from` (yyyy-mm-dd). */
export function thursdays(from, count) {
  const out = [];
  const d = new Date(`${firstThursdayOnOrAfter(from)}T12:00:00Z`);
  for (let i = 0; i < count; i++) {
    out.push(d.toISOString().slice(0, 10));
    d.setUTCDate(d.getUTCDate() + 7);
  }
  return out;
}

/**
 * @param dates        meeting dates to plan (yyyy-mm-dd), in order
 * @param staff        { senior_registrar: [{id,name}], registrar: [...], house_officer: [...] }
 * @param topics       the topic bank
 * @param history      { usedTopicIds: string[], presentCounts: Record<presenterId, number>, firstMainGrade?: 'senior_registrar'|'registrar' }
 * @returns sessions   [{ meeting_date, slot, grade, topic, presenter }]
 */
export function planSchedule({ dates, staff, topics, history = {} }) {
  const used = new Set(history.usedTopicIds || []);
  const counts = new Map(Object.entries(history.presentCounts || {}).map(([k, v]) => [String(k), v]));
  const cursor = {};
  const nextTopic = (grade) => {
    const pool = topics.filter((t) => t.grade === grade);
    if (!pool.length) return null;
    // Unused first, in bank order; when all are used, start the bank again.
    let fresh = pool.filter((t) => !used.has(t.id));
    if (!fresh.length) { for (const t of pool) used.delete(t.id); fresh = pool; }
    const t = fresh[0];
    used.add(t.id);
    cursor[grade] = (cursor[grade] || 0) + 1;
    return t;
  };
  const nextPresenter = (grade) => {
    const people = (staff[grade] || []).slice().sort((a, b) =>
      (counts.get(String(a.id)) || 0) - (counts.get(String(b.id)) || 0) || String(a.name).localeCompare(String(b.name)));
    const p = people[0] || null;
    if (p) counts.set(String(p.id), (counts.get(String(p.id)) || 0) + 1);
    return p;
  };

  const sessions = [];
  let mainGrade = history.firstMainGrade || 'senior_registrar';
  for (const date of dates) {
    // The main slot alternates; a grade with nobody in it passes to the other.
    let g = mainGrade;
    if (!(staff[g] || []).length) g = g === 'senior_registrar' ? 'registrar' : 'senior_registrar';
    const mainTopic = nextTopic(g);
    sessions.push({ meeting_date: date, slot: 'main', grade: g, topic: mainTopic, presenter: nextPresenter(g) });
    const hoTopic = nextTopic('house_officer');
    sessions.push({ meeting_date: date, slot: 'ho', grade: 'house_officer', topic: hoTopic, presenter: nextPresenter('house_officer') });
    mainGrade = mainGrade === 'senior_registrar' ? 'registrar' : 'senior_registrar';
  }
  return sessions;
}

/**
 * One consultant moderates each Thursday; the presenters prepare with them.
 * Consultants take turns in name order, carrying on after whoever moderated
 * last, so the rota stays orderly across planning runs.
 *
 * @param dates            meeting dates without a moderator (yyyy-mm-dd), in order
 * @param consultants      [{id, name}]
 * @param lastModeratorId  who moderated the most recent earlier meeting, if anyone
 * @returns                [{ meeting_date, moderator }]
 */
export function assignModerators({ dates, consultants, lastModeratorId = null }) {
  const order = (consultants || []).slice().sort((a, b) => String(a.name).localeCompare(String(b.name)) || String(a.id).localeCompare(String(b.id)));
  if (!order.length) return dates.map((d) => ({ meeting_date: d, moderator: null }));
  let i = lastModeratorId == null ? 0 : order.findIndex((c) => String(c.id) === String(lastModeratorId)) + 1;
  return dates.map((d) => ({ meeting_date: d, moderator: order[i++ % order.length] }));
}

/** Staff role → presenting grade (registrars are stored under two role names). */
export function gradeOfRole(role) {
  if (role === 'senior_registrar') return 'senior_registrar';
  if (role === 'registrar' || role === 'junior_registrar') return 'registrar';
  // Interns are house officers (the training module maps them the same way).
  if (role === 'house_officer' || role === 'intern') return 'house_officer';
  return null;
}

/** Sorted ids of a grade's active presenters — a change means someone joined or left. */
export function rosterSignature(people) {
  return (people || []).map((p) => String(p.id)).sort().join(',');
}

/**
 * Keep planned sessions in step with who is actually in the unit.
 *
 * A presenter who has been deactivated, signed out or removed (no longer in
 * `staff`) is always replaced. When a grade's roster has changed since the
 * last sync (someone joined or left), that grade's future sessions are
 * re-shared so everyone presents about equally — keeping the presenter a
 * session already has wherever that is still fair, so little moves. Sessions
 * before `protectUntil` keep a presenter who is still active: they may
 * already be preparing. Otherwise manual choices are left alone.
 *
 * @param sessions       future scheduled sessions [{ id, meeting_date, grade, presenter_id }]
 * @param staff          { senior_registrar: [...], registrar: [...], house_officer: [...] } — active people
 * @param pastCounts     { presenterId: number } presentations before these sessions
 * @param changedGrades  grades whose roster changed since the last sync
 * @param protectUntil   yyyy-mm-dd; sessions before it keep an active presenter
 * @returns              [{ id, presenter }] only the sessions that change (presenter null = nobody of that grade)
 */
export function syncPresenters({ sessions, staff, pastCounts = {}, changedGrades = [], protectUntil = '' }) {
  const changes = [];
  const byGrade = new Map();
  for (const s of sessions || []) {
    if (!s.grade) continue;
    if (!byGrade.has(s.grade)) byGrade.set(s.grade, []);
    byGrade.get(s.grade).push(s);
  }
  for (const [grade, list] of byGrade) {
    const people = (staff[grade] || []).slice().sort((a, b) => String(a.name).localeCompare(String(b.name)) || String(a.id).localeCompare(String(b.id)));
    const active = new Map(people.map((p) => [String(p.id), p]));
    const counts = new Map(people.map((p) => [String(p.id), Number(pastCounts[String(p.id)] || 0)]));
    const rebalance = changedGrades.includes(grade);
    const least = () => people.reduce((best, p) => (best === null || counts.get(String(p.id)) < counts.get(String(best.id)) ? p : best), null);
    list.sort((a, b) => String(a.meeting_date).localeCompare(String(b.meeting_date)));
    for (const s of list) {
      const cur = s.presenter_id != null ? String(s.presenter_id) : null;
      const valid = cur !== null && active.has(cur);
      let keep = valid;
      if (valid && rebalance && String(s.meeting_date).slice(0, 10) >= protectUntil) {
        const min = Math.min(...people.map((p) => counts.get(String(p.id))));
        keep = counts.get(cur) <= min;
      }
      const next = keep ? active.get(cur) : least();
      if (next) counts.set(String(next.id), counts.get(String(next.id)) + 1);
      if ((next ? String(next.id) : null) !== cur) changes.push({ id: s.id, presenter: next || null });
    }
  }
  return changes;
}
