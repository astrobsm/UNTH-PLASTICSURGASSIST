/**
 * Plastic Surgery Academic Meeting — every Thursday, 20:00–21:00 WAT, on
 * Google Meet. The rota pairs each Thursday's main topic (senior registrar or
 * registrar, alternating) with a house officer presentation. Topics come from
 * the WACS Part II Fellowship (Plastic & Reconstructive Surgery) and Part I /
 * Membership in Surgery curricula, adapted to the West African sub-region.
 *
 * Everyone reads the schedule; consultants, senior registrars and
 * administrators plan it and change presenters, topics and status.
 */
import { useCallback, useEffect, useMemo, useState } from 'react';
import { GraduationCap, Video, MessageCircle, CalendarPlus, RefreshCw, BookOpen, Settings, Mic, Search, ArrowLeftRight } from 'lucide-react';
import toast from 'react-hot-toast';
import { academicMeetingService, type AcademicTopic, type StaffMember } from '../services/academicMeetingService';
import {
  DEFAULT_ACADEMIC_CONFIG, GRADE_LABEL, type AcademicConfig, type AcademicSession,
  todayWAT, longDate, clock, whatsAppMessage, whatsAppShareUrl, downloadICS, moderatorOf,
} from '../utils/academicMeeting';

type Staff = Record<'senior_registrar' | 'registrar' | 'house_officer', StaffMember[]> & { consultant?: StaffMember[] };
const STATUS_LABEL: Record<AcademicSession['status'], string> = {
  scheduled: 'Scheduled', presented: 'Presented', postponed: 'Postponed', cancelled: 'Cancelled',
};
const STATUS_TONE: Record<AcademicSession['status'], string> = {
  scheduled: 'bg-blue-100 text-blue-800', presented: 'bg-green-100 text-green-800',
  postponed: 'bg-amber-100 text-amber-800', cancelled: 'bg-gray-200 text-gray-600',
};

export default function AcademicMeetingsPage() {
  const [tab, setTab] = useState<'schedule' | 'past' | 'topics'>('schedule');
  const [past, setPast] = useState<AcademicSession[]>([]);
  const [pastMore, setPastMore] = useState(false);
  const [pastState, setPastState] = useState<'idle' | 'loading' | 'loaded' | 'error'>('idle');
  const [pastSearch, setPastSearch] = useState('');
  const [config, setConfig] = useState<AcademicConfig>(DEFAULT_ACADEMIC_CONFIG);
  const [sessions, setSessions] = useState<AcademicSession[]>([]);
  const [staff, setStaff] = useState<Staff | null>(null);
  const [canEdit, setCanEdit] = useState(false);
  const [topics, setTopics] = useState<AcademicTopic[]>([]);
  const [used, setUsed] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [weeks, setWeeks] = useState(12);
  const [busy, setBusy] = useState(false);
  const [editing, setEditing] = useState<number | null>(null);
  const [showSettings, setShowSettings] = useState(false);
  const [linkDraft, setLinkDraft] = useState('');
  const [swapWith, setSwapWith] = useState<Record<number, string>>({});
  const [swapPresenters, setSwapPresenters] = useState(true);
  const [preloadPast, setPreloadPast] = useState(false);

  const load = useCallback(async () => {
    setLoading(true); setError('');
    try {
      const [s, t] = await Promise.all([academicMeetingService.schedule(todayWAT(), 26), academicMeetingService.topics()]);
      const cfg = { ...DEFAULT_ACADEMIC_CONFIG, ...(s?.config || {}) };
      setConfig(cfg); setLinkDraft(cfg.meet_link);
      setSessions(s?.sessions || []); setStaff(s?.staff || null); setCanEdit(!!s?.canEdit);
      setTopics(t?.topics || []);
      setUsed(Object.fromEntries((t?.used || []).map((u) => [u.topic_id, String(u.last).slice(0, 10)])));
      // Planners get the recent past straight away, so a presentation given
      // early or late can be swapped with last week's.
      if (s?.canEdit) setPreloadPast(true);
    } catch (e: any) {
      setError(e?.message || 'Could not load the academic meeting schedule.');
    } finally { setLoading(false); }
  }, []);
  useEffect(() => { load(); }, [load]);

  const byDate = useMemo(() => {
    const m = new Map<string, AcademicSession[]>();
    for (const s of sessions) { const d = s.meeting_date.slice(0, 10); m.set(d, [...(m.get(d) || []), s]); }
    for (const list of m.values()) list.sort((a, b) => (a.slot === 'main' ? 0 : 1) - (b.slot === 'main' ? 0 : 1));
    return [...m.entries()].sort(([a], [b]) => a.localeCompare(b));
  }, [sessions]);

  // Previous presentations: loaded when the tab is first opened, a page of
  // Thursdays at a time, newest first.
  const loadPast = useCallback(async (before?: string) => {
    setPastState('loading');
    try {
      const r = await academicMeetingService.past(before);
      setPast((xs) => {
        const seen = new Set(xs.map((x) => x.id));
        return [...(before ? xs : []), ...(r?.sessions || []).filter((x) => !before || !seen.has(x.id))];
      });
      setPastMore(!!r?.more);
      if (r?.canEdit) setCanEdit(true);
      setPastState('loaded');
    } catch (e: any) {
      toast.error(e?.message || 'Could not load the previous presentations');
      setPastState('error');
    }
  }, []);
  useEffect(() => {
    if ((tab === 'past' || preloadPast) && pastState === 'idle') loadPast();
  }, [tab, preloadPast, pastState, loadPast]);

  const pastByDate = useMemo(() => {
    const q = pastSearch.trim().toLowerCase();
    const hit = (s: AcademicSession) => !q || [s.topic_title, s.presenter_name, s.moderator_name, s.topic_section, s.notes]
      .some((v) => String(v || '').toLowerCase().includes(q));
    const m = new Map<string, AcademicSession[]>();
    for (const s of past) { const d = s.meeting_date.slice(0, 10); m.set(d, [...(m.get(d) || []), s]); }
    for (const list of m.values()) list.sort((a, b) => (a.slot === 'main' ? 0 : 1) - (b.slot === 'main' ? 0 : 1));
    return [...m.entries()].filter(([, list]) => list.some(hit)).sort(([a], [b]) => b.localeCompare(a));
  }, [past, pastSearch]);
  const oldestPast = past.reduce<string | undefined>((o, s) => (!o || s.meeting_date.slice(0, 10) < o ? s.meeting_date.slice(0, 10) : o), undefined);
  const presentedCount = past.filter((s) => s.status === 'presented').length;
  const pastDates = new Set(past.map((s) => s.meeting_date.slice(0, 10))).size;

  const allStaff = useMemo(() => (staff ? [...staff.senior_registrar, ...staff.registrar, ...staff.house_officer] : []), [staff]);

  const generate = async () => {
    setBusy(true);
    try {
      const r = await academicMeetingService.generate(weeks);
      toast.success(r.created ? `Planned ${r.created / 2} Thursday${r.created === 2 ? '' : 's'}` : (r.message || 'Nothing to plan'));
      if (staff && !(staff.consultant || []).length) toast.error('No active consultant accounts — moderators could not be assigned.');
      await load();
    } catch (e: any) { toast.error(e?.message || 'Could not plan the schedule'); } finally { setBusy(false); }
  };

  const patch = async (id: number, p: Partial<AcademicSession>) => {
    try {
      const { session } = await academicMeetingService.update({ id, ...p });
      setSessions((xs) => xs.map((x) => (x.id === id ? session : x)));
      setPast((xs) => xs.map((x) => (x.id === id ? session : x)));
      toast.success('Saved');
    } catch (e: any) { toast.error(e?.message || 'Could not save'); }
  };

  const swap = async (s: AcademicSession) => {
    const other = Number(swapWith[s.id]);
    if (!other) return;
    try {
      const { sessions: updated } = await academicMeetingService.swap(s.id, other, swapPresenters);
      const byId = new Map(updated.map((u) => [u.id, u]));
      setSessions((xs) => xs.map((x) => byId.get(x.id) || x));
      setPast((xs) => xs.map((x) => byId.get(x.id) || x));
      setSwapWith((m) => ({ ...m, [s.id]: '' }));
      setEditing(null);
      toast.success('Swapped. Swap the same two again to undo.');
    } catch (e: any) { toast.error(e?.message || 'Could not swap'); }
  };

  // Every session a planner can swap with: same slot, any other Thursday
  // loaded (upcoming or previous), nearest first.
  const swapCandidates = (s: AcademicSession) => {
    const seen = new Set<number>();
    return [...sessions, ...past]
      .filter((x) => x.slot === s.slot && x.id !== s.id && !seen.has(x.id) && seen.add(x.id))
      .sort((x, y) => Math.abs(Date.parse(x.meeting_date) - Date.parse(s.meeting_date)) - Math.abs(Date.parse(y.meeting_date) - Date.parse(s.meeting_date)));
  };

  const setModerator = async (date: string, moderatorId: string) => {
    try {
      const { sessions: updated } = await academicMeetingService.setModerator(date, moderatorId || null);
      const byId = new Map(updated.map((u) => [u.id, u]));
      setSessions((xs) => xs.map((x) => byId.get(x.id) || x));
      toast.success('Moderator saved');
    } catch (e: any) { toast.error(e?.message || 'Could not save the moderator'); }
  };

  const saveLink = async () => {
    try {
      const { config: c } = await academicMeetingService.saveConfig({ meet_link: linkDraft.trim() });
      setConfig({ ...DEFAULT_ACADEMIC_CONFIG, ...c }); toast.success('Meeting link saved'); setShowSettings(false);
    } catch (e: any) { toast.error(e?.message || 'Could not save the link'); }
  };

  // One Thursday. `isPast`: a record of a meeting already held, so no
  // reminder or calendar buttons and the moderator is shown, not chosen.
  const meetingCard = (date: string, list: AcademicSession[], isPast: boolean) => (
    <article key={date} className="rounded-xl border bg-white p-4" data-testid={`meeting-${date}`}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="font-semibold text-gray-900">{longDate(date)}</h2>
        {!isPast && <div className="flex flex-wrap gap-2">
          <a href={whatsAppShareUrl(whatsAppMessage(config, date, list))} target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded-lg bg-green-600 px-2.5 py-1.5 text-xs font-medium text-white hover:bg-green-700">
            <MessageCircle className="h-3.5 w-3.5" aria-hidden /> WhatsApp reminder
          </a>
          <button type="button" onClick={() => downloadICS(config, date, list)}
            className="inline-flex items-center gap-1 rounded-lg border border-gray-300 px-2.5 py-1.5 text-xs text-gray-700">
            <CalendarPlus className="h-3.5 w-3.5" aria-hidden /> Calendar
          </button>
        </div>}
      </div>
      <div className="mt-2 flex flex-wrap items-center gap-2 rounded-lg bg-amber-50 px-3 py-2 text-sm" data-testid={`moderator-${date}`}>
        <Mic className="h-4 w-4 shrink-0 text-amber-700" aria-hidden />
        <span className="font-medium text-gray-800">Moderator:{' '}</span>
        {canEdit && !isPast ? (
          <select className="input w-auto py-1 text-sm" aria-label={`Moderator for ${longDate(date)}`}
            value={list.find((s) => s.moderator_id)?.moderator_id || ''} onChange={(e) => setModerator(date, e.target.value)}>
            <option value="">— to be confirmed —</option>
            {(staff?.consultant || []).map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
            {(() => { const cur = list.find((s) => s.moderator_id); return cur && !(staff?.consultant || []).some((c) => c.id === cur.moderator_id)
              ? <option value={cur.moderator_id!}>{cur.moderator_name}</option> : null; })()}
          </select>
        ) : (
          <span className="text-gray-800">{moderatorOf(list) ? `${moderatorOf(list)} (Consultant)` : <em className="text-gray-500">to be confirmed</em>}</span>
        )}
        {!isPast && <span className="text-xs text-gray-600">Presenters prepare their presentations with the moderator.</span>}
      </div>
      <ul className="mt-3 divide-y">
        {list.map((s) => (
          <li key={s.id} className="py-2">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div className="min-w-0 flex-1">
                <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                  {s.slot === 'main' ? 'Main presentation' : 'House officer presentation'} · {GRADE_LABEL[s.grade || ''] || ''}
                </p>
                <p className={`font-medium ${s.status === 'cancelled' ? 'text-gray-400 line-through' : 'text-gray-900'}`}>{s.topic_title || 'Topic to be confirmed'}</p>
                <p className="text-sm text-gray-700">Presenter: {s.presenter_name || <em className="text-gray-500">to be confirmed</em>}</p>
                {s.topic_focus && <p className="mt-1 text-xs text-gray-600">Focus: {s.topic_focus}</p>}
                {s.topic_source && <p className="text-xs text-gray-500">Curriculum: {s.topic_source}{s.topic_section ? ` — ${s.topic_section}` : ''}</p>}
                {s.notes && <p className="mt-1 text-xs text-gray-700">Note: {s.notes}</p>}
              </div>
              <div className="flex items-center gap-2">
                {isPast && s.status === 'scheduled' ? (
                  <span className="rounded-full bg-gray-100 px-2 py-0.5 text-xs font-medium text-gray-600">Not marked</span>
                ) : (
                  <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${STATUS_TONE[s.status]}`}>{STATUS_LABEL[s.status]}</span>
                )}
                {canEdit && isPast && s.status === 'scheduled' && (
                  <button type="button" onClick={() => patch(s.id, { status: 'presented' })} className="text-xs font-medium text-green-700 hover:underline">
                    Mark presented
                  </button>
                )}
                {canEdit && (
                  <button type="button" onClick={() => setEditing(editing === s.id ? null : s.id)} className="text-xs font-medium text-indigo-700 hover:underline">
                    {editing === s.id ? 'Close' : 'Edit'}
                  </button>
                )}
              </div>
            </div>
            {canEdit && editing === s.id && (
              <div className="mt-2 grid gap-2 rounded-lg bg-gray-50 p-3 sm:grid-cols-2">
                <label className="text-xs">
                  <span className="mb-1 block font-medium text-gray-700">Presenter</span>
                  <select className="input w-full" value={s.presenter_id || ''} onChange={(e) => patch(s.id, { presenter_id: e.target.value || null })}>
                    <option value="">— to be confirmed —</option>
                    {(s.grade && staff ? staff[s.grade] : []).map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
                    {s.presenter_id && !allStaff.some((p) => String(p.id) === String(s.presenter_id)) && (
                      <option value={s.presenter_id}>{s.presenter_name} (no longer in the unit)</option>
                    )}
                    <optgroup label="Anyone else">
                      {allStaff.filter((p) => !(s.grade && staff?.[s.grade]?.some((q) => q.id === p.id))).map((p) => (
                        <option key={p.id} value={p.id}>{p.name} ({GRADE_LABEL[p.role] || p.role})</option>
                      ))}
                    </optgroup>
                  </select>
                </label>
                <label className="text-xs">
                  <span className="mb-1 block font-medium text-gray-700">Topic</span>
                  <select className="input w-full" value={s.topic_id || ''} onChange={(e) => patch(s.id, { topic_id: e.target.value || null })}>
                    <option value="">— none —</option>
                    {grades.map((g) => (
                      <optgroup key={g} label={GRADE_LABEL[g]}>
                        {topics.filter((t) => t.grade === g).map((t) => (
                          <option key={t.id} value={t.id}>{used[t.id] && t.id !== s.topic_id ? '✓ ' : ''}{t.title}</option>
                        ))}
                      </optgroup>
                    ))}
                  </select>
                </label>
                <label className="text-xs">
                  <span className="mb-1 block font-medium text-gray-700">Status</span>
                  <select className="input w-full" value={s.status} onChange={(e) => patch(s.id, { status: e.target.value as AcademicSession['status'] })}>
                    {Object.entries(STATUS_LABEL).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
                  </select>
                </label>
                <label className="text-xs">
                  <span className="mb-1 block font-medium text-gray-700">Note</span>
                  <input className="input w-full" defaultValue={s.notes || ''} onBlur={(e) => { if (e.target.value !== (s.notes || '')) patch(s.id, { notes: e.target.value }); }} />
                </label>
                <div className="rounded-lg border border-indigo-100 bg-white p-2 text-xs sm:col-span-2" data-testid={`swap-${s.id}`}>
                  <span className="mb-1 flex items-center gap-1 font-medium text-gray-700"><ArrowLeftRight className="h-3.5 w-3.5" aria-hidden /> Swap with another Thursday</span>
                  <p className="mb-2 text-gray-500">For a presentation given early or late. The topics change places; the date, status, note and moderator stay with each Thursday.</p>
                  <div className="flex flex-wrap items-center gap-2">
                    <select className="input min-w-0 flex-1" aria-label="Swap with" value={swapWith[s.id] || ''} onChange={(e) => setSwapWith((m) => ({ ...m, [s.id]: e.target.value }))}>
                      <option value="">— choose a Thursday —</option>
                      {swapCandidates(s).map((x) => (
                        <option key={x.id} value={x.id}>{longDate(x.meeting_date.slice(0, 10))} — {x.topic_title || 'topic to be confirmed'}{x.presenter_name ? ` (${x.presenter_name})` : ''}</option>
                      ))}
                    </select>
                    <label className="inline-flex items-center gap-1.5 text-gray-700">
                      <input type="checkbox" checked={swapPresenters} onChange={(e) => setSwapPresenters(e.target.checked)} />
                      Each topic keeps who presents it
                    </label>
                    <button type="button" disabled={!swapWith[s.id]} onClick={() => swap(s)} className="btn btn-primary py-1 text-xs disabled:opacity-50">Swap</button>
                  </div>
                </div>
              </div>
            )}
          </li>
        ))}
      </ul>
    </article>
  );

  const grades: Array<AcademicTopic['grade']> = ['senior_registrar', 'registrar', 'house_officer'];

  return (
    <div className="mx-auto max-w-5xl space-y-4 p-4 sm:p-6">
      <header className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <GraduationCap className="mt-1 h-7 w-7 text-indigo-700" aria-hidden />
          <div>
            <h1 className="page-title">Plastic Surgery Academic Meeting</h1>
            <p className="text-sm text-gray-600">
              Every Thursday · {clock(config.start_time)} – {clock(config.end_time)} West Africa Time · Google Meet
            </p>
            <a href={config.meet_link} target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-indigo-700 hover:underline">
              {config.meet_link}
            </a>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <a href={config.meet_link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3 py-2 text-sm font-medium text-white hover:bg-indigo-700">
            <Video className="h-4 w-4" aria-hidden /> Join Google Meet
          </a>
          {canEdit && (
            <button type="button" onClick={() => setShowSettings((v) => !v)} className="inline-flex items-center gap-1.5 rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-700">
              <Settings className="h-4 w-4" aria-hidden /> Meeting link
            </button>
          )}
        </div>
      </header>

      {showSettings && canEdit && (
        <div className="flex flex-wrap items-end gap-2 rounded-lg border bg-white p-3">
          <label className="flex-1 text-sm">
            <span className="mb-1 block font-medium text-gray-700">Google Meet link</span>
            <input value={linkDraft} onChange={(e) => setLinkDraft(e.target.value)} className="input w-full" placeholder="https://meet.google.com/…" />
          </label>
          <button type="button" onClick={saveLink} className="btn btn-primary">Save</button>
        </div>
      )}

      <div className="flex gap-2 overflow-x-auto border-b">
        {(['schedule', 'past', 'topics'] as const).map((t) => (
          <button key={t} type="button" onClick={() => setTab(t)}
            className={`-mb-px shrink-0 whitespace-nowrap border-b-2 px-3 py-2 text-sm font-medium ${tab === t ? 'border-indigo-600 text-indigo-700' : 'border-transparent text-gray-600'}`}>
            {t === 'schedule' ? 'Schedule' : t === 'past' ? 'Previous presentations' : `Topic bank (${topics.length})`}
          </button>
        ))}
      </div>

      {error && <p className="rounded bg-red-50 p-3 text-sm text-red-700">{error}</p>}
      {loading && <p className="text-sm text-gray-500">Loading…</p>}

      {!loading && tab === 'schedule' && (
        <>
          {canEdit && (
            <div className="flex flex-wrap items-center gap-2 rounded-lg border border-indigo-100 bg-indigo-50 p-3 text-sm">
              <span className="text-gray-700">Plan the next</span>
              <select value={weeks} onChange={(e) => setWeeks(Number(e.target.value))} className="input w-auto py-1" aria-label="Weeks to plan">
                {[4, 8, 12, 16, 26].map((w) => <option key={w} value={w}>{w} Thursdays</option>)}
              </select>
              <button type="button" disabled={busy} onClick={generate} className="btn btn-primary inline-flex items-center gap-1.5">
                <RefreshCw className={`h-4 w-4 ${busy ? 'animate-spin' : ''}`} aria-hidden /> Plan schedule
              </button>
              <span className="text-xs text-gray-600">
                Only unplanned Thursdays are filled. Topics not yet presented come first; presenters rotate fairly within each grade; a consultant moderator is given to each Thursday in turn.
              </span>
            </div>
          )}

          {byDate.length === 0 && (
            <p className="rounded-lg border bg-white p-4 text-sm text-gray-600">
              No meetings planned yet.{canEdit ? ' Use “Plan schedule” to draw up the rota.' : ' A consultant or senior registrar will publish the rota.'}
            </p>
          )}

          <div className="space-y-3">
            {byDate.map(([date, list]) => meetingCard(date, list, false))}
          </div>
        </>
      )}

      {tab === 'past' && (
        <div className="space-y-3" data-testid="academic-past">
          <div className="flex flex-wrap items-center gap-2">
            <label className="relative min-w-[14rem] flex-1">
              <Search className="pointer-events-none absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" aria-hidden />
              <input value={pastSearch} onChange={(e) => setPastSearch(e.target.value)} className="input w-full pl-8"
                placeholder="Search topic, presenter or moderator" aria-label="Search previous presentations" />
            </label>
            <button type="button" onClick={() => loadPast()} disabled={pastState === 'loading'}
              className="inline-flex items-center gap-1.5 rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-700">
              <RefreshCw className={`h-4 w-4 ${pastState === 'loading' ? 'animate-spin' : ''}`} aria-hidden /> Refresh
            </button>
          </div>
          {pastState === 'loaded' && past.length > 0 && (
            <p className="text-xs text-gray-600" data-testid="academic-past-summary">
              {pastDates} Thursday{pastDates === 1 ? '' : 's'} shown · {presentedCount} presentation{presentedCount === 1 ? '' : 's'} marked presented{pastMore ? ' · more earlier' : ''}
            </p>
          )}
          {pastState === 'loading' && past.length === 0 && <p className="text-sm text-gray-500">Loading…</p>}
          {pastState === 'error' && past.length === 0 && (
            <p className="rounded bg-red-50 p-3 text-sm text-red-700">Could not load the previous presentations. Check the connection and tap Refresh.</p>
          )}
          {pastState === 'loaded' && past.length === 0 && (
            <p className="rounded-lg border bg-white p-4 text-sm text-gray-600">No meetings have been held yet. Each Thursday moves here once it has passed.</p>
          )}
          {past.length > 0 && pastByDate.length === 0 && (
            <p className="rounded-lg border bg-white p-4 text-sm text-gray-600">Nothing shown matches “{pastSearch}”.{pastMore ? ' Load earlier meetings to search further back.' : ''}</p>
          )}
          {pastByDate.map(([date, list]) => meetingCard(date, list, true))}
          {pastMore && (
            <button type="button" onClick={() => loadPast(oldestPast)} disabled={pastState === 'loading'}
              className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50">
              {pastState === 'loading' ? 'Loading…' : 'Show earlier meetings'}
            </button>
          )}
        </div>
      )}

      {!loading && tab === 'topics' && (
        <div className="space-y-4">
          <p className="flex items-start gap-2 text-sm text-gray-600">
            <BookOpen className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
            From the West African College of Surgeons curricula — Part II Fellowship in Plastic &amp; Reconstructive Surgery, and Part I / Membership in Surgery — with each topic set in the West African context.
          </p>
          {grades.map((g) => (
            <section key={g}>
              <h2 className="mb-2 font-semibold text-gray-900">{GRADE_LABEL[g]} ({topics.filter((t) => t.grade === g).length})</h2>
              <ul className="space-y-2">
                {topics.filter((t) => t.grade === g).map((t) => (
                  <li key={t.id} className="rounded-lg border bg-white p-3">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <p className="font-medium text-gray-900">{t.title}</p>
                      {used[t.id] && <span className="rounded-full bg-green-100 px-2 py-0.5 text-xs text-green-800">Scheduled {longDate(used[t.id])}</span>}
                    </div>
                    <p className="mt-1 text-xs text-gray-600">Focus: {t.focus}</p>
                    <p className="text-xs text-gray-500">{t.source} — {t.section}: “{t.item}”</p>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
