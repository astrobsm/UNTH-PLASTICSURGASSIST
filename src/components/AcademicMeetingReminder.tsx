/**
 * The Plastic Surgery Academic Meeting reminder, on every user's dashboard
 * from Monday 06:00 WAT until the meeting ends on Thursday at 21:00 WAT.
 *
 * "Share on WhatsApp" opens WhatsApp with the reminder written out; the user
 * picks the team group (or members) and sends it. Nothing is sent by the app.
 */
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { GraduationCap, Video, MessageCircle, Copy, CalendarPlus } from 'lucide-react';
import toast from 'react-hot-toast';
import { academicMeetingService } from '../services/academicMeetingService';
import {
  DEFAULT_ACADEMIC_CONFIG, GRADE_LABEL, type AcademicConfig, type AcademicSession,
  upcomingMeetingDate, isReminderWindow, meetingPhase, longDate, clock,
  whatsAppMessage, whatsAppShareUrl, downloadICS, moderatorOf,
} from '../utils/academicMeeting';

export default function AcademicMeetingReminder({ now: nowProp }: { now?: Date } = {}) {
  const [config, setConfig] = useState<AcademicConfig>(DEFAULT_ACADEMIC_CONFIG);
  const [date, setDate] = useState<string>(() => upcomingMeetingDate(nowProp || new Date()));
  const [sessions, setSessions] = useState<AcademicSession[]>([]);
  const [now, setNow] = useState<Date>(nowProp || new Date());

  useEffect(() => {
    let alive = true;
    const wanted = upcomingMeetingDate(nowProp || new Date());
    academicMeetingService.week(wanted)
      .then((r: any) => {
        if (!alive || !r || Array.isArray(r)) return;
        const cfg = { ...DEFAULT_ACADEMIC_CONFIG, ...(r.config || {}) };
        setConfig(cfg);
        // A changed first meeting date (in settings) can move the meeting.
        const mine = upcomingMeetingDate(nowProp || new Date(), cfg);
        setDate(mine);
        setSessions(mine === wanted ? (r.sessions || []) : []);
      })
      .catch(() => { /* the reminder still shows the time and link */ });
    return () => { alive = false; };
  }, [nowProp]);

  // Keep the "live now" state honest on a dashboard left open.
  useEffect(() => {
    if (nowProp) return;
    const t = setInterval(() => setNow(new Date()), 60_000);
    return () => clearInterval(t);
  }, [nowProp]);

  if (!isReminderWindow(date, now, config)) return null;
  const phase = meetingPhase(date, now, config);
  const live = sessions.filter((s) => s.status !== 'cancelled').sort((a, b) => (a.slot === 'main' ? 0 : 1) - (b.slot === 'main' ? 0 : 1));
  const message = whatsAppMessage(config, date, sessions);

  const copy = async () => {
    try { await navigator.clipboard.writeText(message); toast.success('Reminder copied'); }
    catch { toast.error('Could not copy — use Share on WhatsApp instead'); }
  };

  return (
    <section
      data-testid="academic-meeting-reminder"
      className={`mb-4 rounded-xl border p-4 sm:p-5 ${phase === 'live' ? 'border-green-400 bg-green-50' : 'border-indigo-200 bg-indigo-50'}`}
    >
      <div className="flex items-start gap-3">
        <GraduationCap className="h-6 w-6 shrink-0 text-indigo-700" aria-hidden />
        <div className="min-w-0 flex-1">
          <p className="text-xs font-semibold uppercase tracking-wide text-indigo-700">
            {phase === 'live' ? 'Happening now' : phase === 'today' ? 'Tonight' : 'This Thursday'}
          </p>
          <h2 className="text-base font-bold text-gray-900 sm:text-lg">{config.title}</h2>
          <p className="text-sm text-gray-700">
            {longDate(date)} · {clock(config.start_time)} – {clock(config.end_time)} (WAT) · Google Meet
          </p>

          <p className="mt-1 text-sm text-gray-800" data-testid="academic-moderator">
            <span className="font-medium">Moderator:</span> {moderatorOf(sessions) ? `${moderatorOf(sessions)} (Consultant)` : <em className="text-gray-500">to be confirmed</em>}
            <span className="text-gray-600"> — presenters prepare with the moderator</span>
          </p>

          {live.length > 0 && (
            <ul className="mt-2 space-y-1 text-sm">
              {live.map((s) => (
                <li key={s.id} className="text-gray-800">
                  <span className="font-medium">{s.topic_title || 'Topic to be confirmed'}</span>
                  <span className="text-gray-600"> — {s.presenter_name || 'presenter to be confirmed'} ({GRADE_LABEL[s.grade || ''] || 'Presenter'})</span>
                </li>
              ))}
            </ul>
          )}

          <div className="mt-3 flex flex-wrap gap-2">
            <a
              href={config.meet_link} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3 py-2 text-sm font-medium text-white hover:bg-indigo-700"
            >
              <Video className="h-4 w-4" aria-hidden /> Join Google Meet
            </a>
            <a
              href={whatsAppShareUrl(message)} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-green-600 px-3 py-2 text-sm font-medium text-white hover:bg-green-700"
            >
              <MessageCircle className="h-4 w-4" aria-hidden /> Share reminder on WhatsApp
            </a>
            <button type="button" onClick={copy} className="inline-flex items-center gap-1.5 rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-700 hover:bg-gray-50">
              <Copy className="h-4 w-4" aria-hidden /> Copy
            </button>
            <button type="button" onClick={() => downloadICS(config, date, sessions)} className="inline-flex items-center gap-1.5 rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-700 hover:bg-gray-50">
              <CalendarPlus className="h-4 w-4" aria-hidden /> Add to calendar
            </button>
            <Link to="/academic-meetings" className="inline-flex items-center px-2 py-2 text-sm font-medium text-indigo-700 hover:underline">
              Full schedule →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
