/**
 * /team-briefing/:token: a read-only team link, for someone without an
 * account. PIN first; then the same slideshow staff see, with no photographs,
 * no sensitive conditions and no download. It checks for a newer copy every
 * minute while the page is open; the server decides what may be shown.
 */
import { useCallback, useEffect, useRef, useState, type FormEvent } from 'react';
import { useParams } from 'react-router-dom';
import { Loader2, Lock } from 'lucide-react';
import { BriefingDeck } from '../components/briefing/BriefingDeck';
import { briefingFromCopy, openTeamLink, refusalText } from '../services/briefing/publicLinks';
import type { Briefing } from '../services/briefing/types';

export const TEAM_REFRESH_MS = 60_000;
const hhmm = (iso: string) => new Date(iso).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

export default function TeamBriefingPage({ refreshMs = TEAM_REFRESH_MS }: { refreshMs?: number }) {
  const { token = '' } = useParams<{ token: string }>();
  const [pin, setPin] = useState('');
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  const [briefing, setBriefing] = useState<Briefing | null>(null);
  const [publishedAt, setPublishedAt] = useState('');
  const [closed, setClosed] = useState(false);
  const goodPin = useRef('');

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setBusy(true); setMessage('');
    try {
      const r = await openTeamLink(token, pin);
      if ('error' in r) { setMessage(refusalText(r)); setPin(''); return; }
      if ('briefing' in r) {
        goodPin.current = pin;
        setBriefing(briefingFromCopy(r.briefing)); setPublishedAt(r.published_at); setClosed(false);
      }
    } catch {
      setMessage('Could not reach the server. Check the connection and try again.');
    } finally { setBusy(false); }
  };

  // Newer copy? Asks with the PIN already accepted; an unchanged copy is not re-sent.
  const check = useCallback(async () => {
    if (!goodPin.current || document.visibilityState !== 'visible') return;
    try {
      const r = await openTeamLink(token, goodPin.current, publishedAt);
      if ('error' in r) { goodPin.current = ''; setBriefing(null); setMessage(refusalText(r)); return; }
      if ('briefing' in r) { setBriefing(briefingFromCopy(r.briefing)); setPublishedAt(r.published_at); }
    } catch { /* offline: keep showing the last copy */ }
  }, [token, publishedAt]);
  useEffect(() => {
    if (!briefing) return undefined;
    const t = window.setInterval(check, refreshMs);
    window.addEventListener('focus', check);
    return () => { window.clearInterval(t); window.removeEventListener('focus', check); };
  }, [briefing, check, refreshMs]);

  if (briefing && !closed) {
    return <BriefingDeck briefing={briefing} onClose={() => setClosed(true)} note={`Published ${hhmm(publishedAt)} · read-only`} />;
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-900 p-4 text-white" data-testid="team-briefing-gate">
      <div className="w-full max-w-sm space-y-4 rounded-2xl bg-white p-6 text-slate-900">
        <div className="flex items-center gap-2">
          <Lock className="h-5 w-5 text-slate-600" />
          <h1 className="text-lg font-semibold">Patient briefing</h1>
        </div>
        {closed && briefing ? (
          <>
            <p className="text-sm text-slate-600">You closed the briefing.</p>
            <button type="button" onClick={() => setClosed(false)} className="min-h-[44px] w-full rounded-lg bg-slate-800 font-medium text-white" data-testid="team-briefing-reopen">Open it again</button>
          </>
        ) : (
          <form onSubmit={submit} className="space-y-3">
            <p className="text-sm text-slate-600">Read-only, for the care team. Enter the 4-digit PIN you were given.</p>
            <input value={pin} onChange={(e) => setPin(e.target.value.replace(/\D/g, '').slice(0, 4))} inputMode="numeric" autoComplete="one-time-code"
              aria-label="PIN" autoFocus className="block min-h-[52px] w-full rounded-lg border px-3 text-center font-mono text-2xl tracking-[0.5em]" data-testid="team-briefing-pin" />
            {message && <p className="rounded-lg bg-red-50 p-2 text-sm text-red-800" role="alert" data-testid="team-briefing-message">{message}</p>}
            <button type="submit" disabled={busy || pin.length !== 4} className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-slate-800 font-medium text-white disabled:opacity-50" data-testid="team-briefing-open">
              {busy && <Loader2 className="h-4 w-4 animate-spin" />}Open
            </button>
          </form>
        )}
        <p className="text-xs text-slate-500">Patient information: do not share this link or PIN.</p>
      </div>
    </div>
  );
}
