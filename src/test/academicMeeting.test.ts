/**
 * Plastic Surgery Academic Meeting — the rota planner, the WACS topic bank,
 * when the dashboard reminder shows (Monday 06:00 to Thursday 21:00 WAT), the
 * WhatsApp message and the calendar file.
 */
import { describe, it, expect } from 'vitest';
// @ts-ignore plain JS server modules
import { planSchedule, thursdays, firstThursdayOnOrAfter, gradeOfRole, assignModerators } from '../../api/_lib/academicSchedule.js';
// @ts-ignore
import { ACADEMIC_TOPICS } from '../../api/_lib/academicTopics.js';
import {
  upcomingMeetingDate, isReminderWindow, meetingPhase, longDate, clock, whatsAppMessage, whatsAppShareUrl,
  meetingICS, watInstant, DEFAULT_ACADEMIC_CONFIG as CFG, type AcademicSession,
} from '../utils/academicMeeting';

const at = (iso: string) => new Date(iso); // UTC; WAT = UTC+1

describe('topic bank', () => {
  it('covers all three grades from both WACS curricula, with unique ids', () => {
    const ids = ACADEMIC_TOPICS.map((t: any) => t.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const g of ['senior_registrar', 'registrar', 'house_officer']) {
      expect(ACADEMIC_TOPICS.filter((t: any) => t.grade === g).length, g).toBeGreaterThanOrEqual(15);
    }
    const sources = new Set(ACADEMIC_TOPICS.map((t: any) => t.source));
    expect([...sources].some((s) => /Part II Fellowship/.test(String(s)))).toBe(true);
    expect([...sources].some((s) => /Membership/.test(String(s)))).toBe(true);
    for (const t of ACADEMIC_TOPICS) expect(t.title && t.item && t.section && t.focus, t.id).toBeTruthy();
  });
});

describe('Thursdays', () => {
  it('10 December 2026 is the first meeting', () => {
    expect(firstThursdayOnOrAfter('2026-12-07')).toBe('2026-12-10');
    expect(firstThursdayOnOrAfter('2026-12-10')).toBe('2026-12-10');
    expect(thursdays('2026-12-10', 3)).toEqual(['2026-12-10', '2026-12-17', '2026-12-24']);
    expect(thursdays('2026-12-28', 2)).toEqual(['2026-12-31', '2027-01-07']);
  });
  it('registrars stored under either role name present as registrars', () => {
    expect(gradeOfRole('junior_registrar')).toBe('registrar');
    expect(gradeOfRole('registrar')).toBe('registrar');
    expect(gradeOfRole('consultant')).toBeNull();
  });
});

describe('planning the rota', () => {
  const staff = {
    senior_registrar: [{ id: 's1', name: 'SR One' }, { id: 's2', name: 'SR Two' }],
    registrar: [{ id: 'r1', name: 'Reg One' }],
    house_officer: [{ id: 'h1', name: 'HO One' }, { id: 'h2', name: 'HO Two' }, { id: 'h3', name: 'HO Three' }],
  };
  const dates = thursdays('2026-12-10', 6);
  const plan = planSchedule({ dates, staff, topics: ACADEMIC_TOPICS });

  it('two slots every Thursday: main alternates SR / registrar, plus a house officer', () => {
    expect(plan).toHaveLength(12);
    expect(plan.filter((s: any) => s.slot === 'main').map((s: any) => s.grade))
      .toEqual(['senior_registrar', 'registrar', 'senior_registrar', 'registrar', 'senior_registrar', 'registrar']);
    expect(plan.filter((s: any) => s.slot === 'ho').every((s: any) => s.grade === 'house_officer')).toBe(true);
  });

  it('each topic matches its presenter grade and none repeats', () => {
    for (const s of plan) expect(s.topic.grade).toBe(s.grade);
    const ids = plan.map((s: any) => s.topic.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('presenters take turns fairly', () => {
    const hos = plan.filter((s: any) => s.slot === 'ho').map((s: any) => s.presenter.id);
    expect(hos).toEqual(['h1', 'h3', 'h2', 'h1', 'h3', 'h2']); // alphabetical among the least-presented
    const srs = plan.filter((s: any) => s.grade === 'senior_registrar').map((s: any) => s.presenter.id);
    expect(srs).toEqual(['s1', 's2', 's1']);
  });

  it('skips topics already presented and continues the alternation', () => {
    const first = ACADEMIC_TOPICS.find((t: any) => t.grade === 'registrar');
    const p = planSchedule({ dates: dates.slice(0, 1), staff, topics: ACADEMIC_TOPICS, history: { usedTopicIds: [first.id], firstMainGrade: 'registrar' } });
    expect(p[0].grade).toBe('registrar');
    expect(p[0].topic.id).not.toBe(first.id);
  });

  it('a grade with nobody in it gives the slot to the other', () => {
    const p = planSchedule({ dates: dates.slice(0, 2), staff: { ...staff, registrar: [] }, topics: ACADEMIC_TOPICS });
    expect(p.filter((s: any) => s.slot === 'main').map((s: any) => s.grade)).toEqual(['senior_registrar', 'senior_registrar']);
  });
});

describe('moderators', () => {
  const consultants = [{ id: 'c3', name: 'Prof Chi' }, { id: 'c1', name: 'Dr Ada' }, { id: 'c2', name: 'Dr Bayo' }];
  const ds = thursdays('2026-12-10', 5);
  const ids = (xs: any[]) => xs.map((x) => x.moderator?.id);
  it('consultants take turns in name order', () => {
    expect(ids(assignModerators({ dates: ds, consultants }))).toEqual(['c1', 'c2', 'c3', 'c1', 'c2']);
  });
  it('carry on after whoever moderated last', () => {
    expect(ids(assignModerators({ dates: ds.slice(0, 2), consultants, lastModeratorId: 'c2' }))).toEqual(['c3', 'c1']);
    expect(ids(assignModerators({ dates: ds.slice(0, 1), consultants, lastModeratorId: 'gone' }))).toEqual(['c1']);
  });
  it('none when there are no consultants', () => {
    expect(ids(assignModerators({ dates: ds.slice(0, 2), consultants: [] }))).toEqual([undefined, undefined]);
  });
});

describe('the dashboard reminder', () => {
  it('opens Monday 06:00 WAT and closes Thursday 21:00 WAT', () => {
    const d = '2026-12-10';
    expect(isReminderWindow(d, at('2026-12-07T04:59:00Z'))).toBe(false); // Mon 05:59 WAT
    expect(isReminderWindow(d, at('2026-12-07T05:00:00Z'))).toBe(true);  // Mon 06:00 WAT
    expect(isReminderWindow(d, at('2026-12-10T19:59:00Z'))).toBe(true);  // Thu 20:59 WAT
    expect(isReminderWindow(d, at('2026-12-10T20:00:00Z'))).toBe(false); // Thu 21:00 WAT
    expect(isReminderWindow(d, at('2026-12-05T10:00:00Z'))).toBe(false); // Saturday before
  });

  it('talks about this Thursday until it ends, then next week', () => {
    expect(upcomingMeetingDate(at('2026-12-07T08:00:00Z'))).toBe('2026-12-10');
    expect(upcomingMeetingDate(at('2026-12-10T19:30:00Z'))).toBe('2026-12-10');
    expect(upcomingMeetingDate(at('2026-12-10T20:00:00Z'))).toBe('2026-12-17');
    expect(upcomingMeetingDate(at('2026-12-11T10:00:00Z'))).toBe('2026-12-17');
    // Never before the first meeting.
    expect(upcomingMeetingDate(at('2026-11-30T10:00:00Z'))).toBe('2026-12-10');
  });

  it('says tonight on Thursday and live during the hour', () => {
    expect(meetingPhase('2026-12-10', at('2026-12-08T10:00:00Z'))).toBe('week');
    expect(meetingPhase('2026-12-10', at('2026-12-10T10:00:00Z'))).toBe('today');
    expect(meetingPhase('2026-12-10', at('2026-12-10T19:10:00Z'))).toBe('live');
  });

  it('8pm WAT is 19:00 UTC', () => {
    expect(watInstant('2026-12-10', '20:00').toISOString()).toBe('2026-12-10T19:00:00.000Z');
    expect(longDate('2026-12-10')).toBe('Thursday, 10 December 2026');
    expect(clock('20:00')).toBe('8:00pm');
    expect(clock('09:30')).toBe('9:30am');
  });
});

const sessions: AcademicSession[] = [
  { id: 2, meeting_date: '2026-12-10', slot: 'ho', grade: 'house_officer', topic_id: 'x', topic_title: 'Burns resuscitation', topic_source: null, topic_section: null, topic_focus: null, presenter_id: 'h1', presenter_name: 'Dr HO One', presenter_role: 'house_officer', status: 'scheduled', notes: null },
  { id: 1, meeting_date: '2026-12-10', slot: 'main', grade: 'senior_registrar', topic_id: 'y', topic_title: 'Cleft lip repair', topic_source: null, topic_section: null, topic_focus: null, presenter_id: 's1', presenter_name: 'Dr SR One', presenter_role: 'senior_registrar', status: 'scheduled', notes: null },
  { id: 3, meeting_date: '2026-12-10', slot: 'ho', grade: 'house_officer', topic_id: null, topic_title: 'Dropped item', topic_source: null, topic_section: null, topic_focus: null, presenter_id: null, presenter_name: null, presenter_role: null, status: 'cancelled', notes: null },
];

describe('the WhatsApp reminder', () => {
  const msg = whatsAppMessage(CFG, '2026-12-10', sessions);
  it('gives the day, time, topics with presenters, and the Meet link', () => {
    expect(msg).toContain('PLASTIC SURGERY ACADEMIC MEETING');
    expect(msg).toContain('Thursday, 10 December 2026');
    expect(msg).toContain('8:00pm – 9:00pm (West Africa Time)');
    expect(msg).toContain('https://meet.google.com/emk-veyg-jbx');
    expect(msg.indexOf('Cleft lip repair')).toBeLessThan(msg.indexOf('Burns resuscitation')); // main first
    expect(msg).toContain('Dr SR One (Senior Registrar)');
    expect(msg).not.toContain('Dropped item');
  });
  it('names the moderator and asks presenters to prepare with them', () => {
    expect(msg).toContain('Moderator: to be confirmed');
    const m = whatsAppMessage(CFG, '2026-12-10', sessions.map((s) => ({ ...s, moderator_id: 'c1', moderator_name: 'Prof Ada Consultant' })));
    expect(m).toContain('Moderator: Prof Ada Consultant (Consultant)');
    expect(m).toContain('prepare your presentation with the moderator');
    expect(meetingICS(CFG, '2026-12-10', [{ ...sessions[1], moderator_name: 'Prof Ada Consultant' }])).toContain('Moderator: Prof Ada Consultant');
  });
  it('opens WhatsApp with the message ready to send', () => {
    const url = whatsAppShareUrl(msg);
    expect(url.startsWith('https://wa.me/?text=')).toBe(true);
    expect(decodeURIComponent(url.slice('https://wa.me/?text='.length))).toBe(msg);
  });
  it('still works before the rota is planned', () => {
    expect(whatsAppMessage(CFG, '2026-12-10', [])).toContain('https://meet.google.com/emk-veyg-jbx');
  });
});

describe('the calendar file', () => {
  it('is 19:00–20:00 UTC with the Meet link and a reminder alarm', () => {
    const ics = meetingICS(CFG, '2026-12-10', sessions, at('2026-12-07T00:00:00Z'));
    expect(ics).toContain('DTSTART:20261210T190000Z');
    expect(ics).toContain('DTEND:20261210T200000Z');
    expect(ics).toContain('LOCATION:https://meet.google.com/emk-veyg-jbx');
    expect(ics).toContain('TRIGGER:-PT30M');
    expect(ics.split('\r\n')[0]).toBe('BEGIN:VCALENDAR');
  });
});
