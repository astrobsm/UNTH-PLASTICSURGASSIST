/**
 * What the family sees. First: can the link still be opened, and how many
 * openings are left (asking uses nothing). Then the PIN; a correct PIN uses one
 * of the two openings and shows a frozen copy of the briefing, read-only, with
 * no presenter notes and no download.
 */
import { useEffect, useState, type FormEvent } from 'react';
import { Loader2, Lock } from 'lucide-react';
import { BriefingDeck } from '../components/briefing/BriefingDeck';
import { briefingFromCopy, familyLinkStatus, openFamilyLink, refusalText } from '../services/briefing/publicLinks';
import type { Briefing } from '../services/briefing/types';

/** /family-briefing/<token>, or ?t=<token> (the test page). */
export function tokenFromLocation(loc: Pick<Location, 'pathname' | 'search'>): string {
  const m = loc.pathname.match(/\/family-briefing\/([^/?#]+)/);
  return m ? decodeURIComponent(m[1]) : new URLSearchParams(loc.search).get('t') ?? '';
}

const day = (d: Date) => d.toLocaleDateString([], { day: 'numeric', month: 'short', year: 'numeric' });
const openings = (n: number) => `${n} more time${n === 1 ? '' : 's'}`;

type State =
  | { at: 'checking' }
  | { at: 'refused'; message: string }
  | { at: 'pin'; viewsLeft: number }
  | { at: 'deck'; briefing: Briefing; viewsLeft: number; closed: boolean };

export function FamilyBriefingApp({ token }: { token: string }) {
  const [state, setState] = useState<State>({ at: 'checking' });
  const [pin, setPin] = useState('');
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    let live = true;
    familyLinkStatus(token)
      .then((r) => { if (!live) return; setState('error' in r ? { at: 'refused', message: refusalText(r) } : { at: 'pin', viewsLeft: r.views_left }); })
      .catch(() => { if (live) setState({ at: 'refused', message: 'Could not reach the hospital server. Check the connection and reload the page.' }); });
    return () => { live = false; };
  }, [token]);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setBusy(true); setMessage('');
    try {
      const r = await openFamilyLink(token, pin);
      if ('error' in r) {
        if (r.error === 'wrong_pin') { setMessage(refusalText(r)); setPin(''); }
        else setState({ at: 'refused', message: refusalText(r) });
        return;
      }
      setState({ at: 'deck', briefing: briefingFromCopy(r.briefing), viewsLeft: r.views_left, closed: false });
    } catch {
      setMessage('Could not reach the hospital server. Check the connection and try again. This did not use an opening.');
    } finally { setBusy(false); }
  };

  if (state.at === 'deck' && !state.closed) {
    return <BriefingDeck briefing={state.briefing} hideNotes note={`Shared ${day(state.briefing.builtAt)} · read-only`}
      onClose={() => setState({ ...state, closed: true })} />;
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-900 p-4 text-white" data-testid="family-gate">
      <div className="w-full max-w-sm space-y-4 rounded-2xl bg-white p-6 text-slate-900">
        <div className="flex items-center gap-2">
          <Lock className="h-5 w-5 text-slate-600" />
          <h1 className="text-lg font-semibold">Patient briefing</h1>
        </div>
        {state.at === 'checking' && <p className="flex items-center gap-2 text-sm text-slate-600"><Loader2 className="h-4 w-4 animate-spin" />Checking the link…</p>}
        {state.at === 'refused' && <p className="rounded-lg bg-red-50 p-3 text-sm text-red-800" role="alert" data-testid="family-refused">{state.message}</p>}
        {state.at === 'deck' && state.closed && (
          <>
            <p className="text-sm text-slate-600" data-testid="family-closed">
              You closed the briefing. {state.viewsLeft ? `The link can be opened ${openings(state.viewsLeft)}.` : 'The link has now been used up.'}
            </p>
            <button type="button" onClick={() => setState({ ...state, closed: false })} className="min-h-[44px] w-full rounded-lg bg-slate-800 font-medium text-white" data-testid="family-reopen">
              Back to the briefing
            </button>
          </>
        )}
        {state.at === 'pin' && (
          <form onSubmit={submit} className="space-y-3">
            <p className="text-sm text-slate-600" data-testid="family-views-left">
              Shared with you by the ward team, read-only. This link can be opened {openings(state.viewsLeft)}; opening it now uses one.
            </p>
            <input value={pin} onChange={(e) => setPin(e.target.value.replace(/\D/g, '').slice(0, 4))} inputMode="numeric" autoComplete="one-time-code"
              aria-label="PIN" autoFocus className="block min-h-[52px] w-full rounded-lg border px-3 text-center font-mono text-2xl tracking-[0.5em]" data-testid="family-pin" />
            {message && <p className="rounded-lg bg-red-50 p-2 text-sm text-red-800" role="alert" data-testid="family-message">{message}</p>}
            <p className="text-xs text-slate-500">On a phone, turn it sideways for bigger slides. Pinch or use + to zoom.</p>
            <button type="submit" disabled={busy || pin.length !== 4} className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-slate-800 font-medium text-white disabled:opacity-50" data-testid="family-open">
              {busy && <Loader2 className="h-4 w-4 animate-spin" />}Open
            </button>
          </form>
        )}
        <p className="text-xs text-slate-500">Private patient information. Please do not pass this link or PIN on.</p>
      </div>
    </div>
  );
}
