/**
 * The Plastic Surgery Academic Meeting — every Thursday, 20:00–21:00 West
 * Africa Time, on Google Meet. Pure helpers, so they are tested: when the
 * dashboard reminder shows, the WhatsApp message, and the calendar file.
 *
 * West Africa Time is UTC+1 all year (no daylight saving), so every time here
 * is worked out in WAT whatever the device's own time zone is.
 */

export interface AcademicConfig {
  title: string;
  meet_link: string;
  start_time: string; // HH:MM, WAT
  end_time: string;   // HH:MM, WAT
  timezone: string;
  first_date: string; // yyyy-mm-dd
}

export interface AcademicSession {
  id: number;
  meeting_date: string; // yyyy-mm-dd
  slot: 'main' | 'ho';
  grade: 'senior_registrar' | 'registrar' | 'house_officer' | null;
  topic_id: string | null;
  topic_title: string | null;
  topic_source: string | null;
  topic_section: string | null;
  topic_focus: string | null;
  presenter_id: string | null;
  presenter_name: string | null;
  presenter_role: string | null;
  status: 'scheduled' | 'presented' | 'postponed' | 'cancelled';
  notes: string | null;
  /** The consultant moderating the Thursday; the presenters prepare with them. */
  moderator_id?: string | null;
  moderator_name?: string | null;
}

export const DEFAULT_ACADEMIC_CONFIG: AcademicConfig = {
  title: 'Plastic Surgery Academic Meeting',
  meet_link: 'https://meet.google.com/emk-veyg-jbx',
  start_time: '20:00',
  end_time: '21:00',
  timezone: 'Africa/Lagos',
  first_date: '2026-12-10',
};

export const GRADE_LABEL: Record<string, string> = {
  senior_registrar: 'Senior Registrar',
  registrar: 'Registrar',
  house_officer: 'House Officer',
};

const WAT_OFFSET_MS = 60 * 60 * 1000;
const DAY_MS = 24 * 60 * 60 * 1000;

/** The moment `hh:mm` WAT on `date` (yyyy-mm-dd) happens, as a real Date. */
export function watInstant(date: string, hhmm: string): Date {
  return new Date(Date.parse(`${date}T${hhmm}:00Z`) - WAT_OFFSET_MS);
}

/** Today's date in WAT (yyyy-mm-dd). */
export function todayWAT(now: Date = new Date()): string {
  return new Date(now.getTime() + WAT_OFFSET_MS).toISOString().slice(0, 10);
}

/** The first Thursday on or after `from` (yyyy-mm-dd). */
export function firstThursdayOnOrAfter(from: string): string {
  const d = new Date(`${from}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + ((4 - d.getUTCDay() + 7) % 7));
  return d.toISOString().slice(0, 10);
}

/**
 * The meeting the dashboard should be talking about: this week's Thursday
 * until the meeting has ended (21:00 WAT), then next week's. Never earlier
 * than the first meeting.
 */
export function upcomingMeetingDate(now: Date = new Date(), cfg: AcademicConfig = DEFAULT_ACADEMIC_CONFIG): string {
  let d = firstThursdayOnOrAfter(todayWAT(now));
  if (now.getTime() >= watInstant(d, cfg.end_time).getTime()) {
    d = firstThursdayOnOrAfter(new Date(Date.parse(`${d}T12:00:00Z`) + DAY_MS).toISOString().slice(0, 10));
  }
  return d < cfg.first_date ? firstThursdayOnOrAfter(cfg.first_date) : d;
}

/**
 * The reminder shows from Monday morning (06:00 WAT) of the meeting's week
 * until the meeting ends on Thursday at 21:00 WAT.
 */
export function reminderOpensAt(meetingDate: string): Date {
  const monday = new Date(Date.parse(`${meetingDate}T12:00:00Z`) - 3 * DAY_MS).toISOString().slice(0, 10);
  return watInstant(monday, '06:00');
}

export function isReminderWindow(meetingDate: string, now: Date = new Date(), cfg: AcademicConfig = DEFAULT_ACADEMIC_CONFIG): boolean {
  const t = now.getTime();
  return t >= reminderOpensAt(meetingDate).getTime() && t < watInstant(meetingDate, cfg.end_time).getTime();
}

/** 'live' during the hour, 'today' earlier on Thursday, else 'week'. */
export function meetingPhase(meetingDate: string, now: Date = new Date(), cfg: AcademicConfig = DEFAULT_ACADEMIC_CONFIG): 'live' | 'today' | 'week' {
  const t = now.getTime();
  if (t >= watInstant(meetingDate, cfg.start_time).getTime() && t < watInstant(meetingDate, cfg.end_time).getTime()) return 'live';
  return todayWAT(now) === meetingDate ? 'today' : 'week';
}

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

/** "Thursday, 10 December 2026" */
export function longDate(date: string): string {
  const d = new Date(`${date}T12:00:00Z`);
  return `${DAYS[d.getUTCDay()]}, ${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
}

/** "20:00" → "8:00pm" */
export function clock(hhmm: string): string {
  const [h, m] = hhmm.split(':').map(Number);
  const ap = h >= 12 ? 'pm' : 'am';
  return `${((h + 11) % 12) + 1}:${String(m).padStart(2, '0')}${ap}`;
}

const presenterLine = (s: AcademicSession) =>
  `${s.presenter_name || 'Presenter to be confirmed'} (${GRADE_LABEL[s.grade || ''] || 'Presenter'})`;

/** The consultant moderating that Thursday (stored on each of its sessions). */
export function moderatorOf(sessions: AcademicSession[]): string | null {
  return sessions.find((s) => s.moderator_name)?.moderator_name || null;
}

/** The reminder text for the team's WhatsApp. */
export function whatsAppMessage(cfg: AcademicConfig, date: string, sessions: AcademicSession[]): string {
  const live = sessions.filter((s) => s.status !== 'cancelled').sort((a, b) => (a.slot === 'main' ? 0 : 1) - (b.slot === 'main' ? 0 : 1));
  const lines = [
    `*${cfg.title.toUpperCase()}*`,
    `📅 ${longDate(date)}`,
    `🕗 ${clock(cfg.start_time)} – ${clock(cfg.end_time)} (West Africa Time)`,
  ];
  const moderator = moderatorOf(sessions);
  lines.push(`🎙️ Moderator: ${moderator ? `${moderator} (Consultant)` : 'to be confirmed'}`, '');
  if (live.length) {
    live.forEach((s, i) => {
      lines.push(`*${i + 1}. ${s.topic_title || 'Topic to be confirmed'}*`);
      lines.push(`   Presenter: ${presenterLine(s)}`);
    });
    lines.push('');
  }
  lines.push('Join on Google Meet:', cfg.meet_link, '', 'All members of the Plastic Surgery team are expected to attend. Presenters, please prepare your presentation with the moderator and share your slides with them before the meeting.');
  return lines.join('\n');
}

/** Opens WhatsApp with the message ready; the user picks the team group and sends it. */
export function whatsAppShareUrl(text: string): string {
  return `https://wa.me/?text=${encodeURIComponent(text)}`;
}

const icsStamp = (d: Date) => d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
const icsEscape = (s: string) => s.replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\r?\n/g, '\\n');

/** A calendar file for one meeting, with a 30-minute alarm. */
export function meetingICS(cfg: AcademicConfig, date: string, sessions: AcademicSession[], now: Date = new Date()): string {
  const desc = [
    ...sessions.filter((s) => s.status !== 'cancelled').map((s) => `${s.topic_title || 'Topic to be confirmed'} — ${presenterLine(s)}`),
    `Moderator: ${moderatorOf(sessions) || 'to be confirmed'}`,
    '',
    `Google Meet: ${cfg.meet_link}`,
  ].join('\n');
  return [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//UNTH Plastic Surgery//Academic Meeting//EN', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:academic-meeting-${date}@unth-plastic-surgery`,
    `DTSTAMP:${icsStamp(now)}`,
    `DTSTART:${icsStamp(watInstant(date, cfg.start_time))}`,
    `DTEND:${icsStamp(watInstant(date, cfg.end_time))}`,
    `SUMMARY:${icsEscape(cfg.title)}`,
    `DESCRIPTION:${icsEscape(desc)}`,
    `LOCATION:${icsEscape(cfg.meet_link)}`,
    `URL:${cfg.meet_link}`,
    'BEGIN:VALARM', 'TRIGGER:-PT30M', 'ACTION:DISPLAY', `DESCRIPTION:${icsEscape(cfg.title)}`, 'END:VALARM',
    'END:VEVENT', 'END:VCALENDAR',
  ].join('\r\n');
}

export function downloadICS(cfg: AcademicConfig, date: string, sessions: AcademicSession[]): void {
  const blob = new Blob([meetingICS(cfg, date, sessions)], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `academic-meeting-${date}.ics`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
