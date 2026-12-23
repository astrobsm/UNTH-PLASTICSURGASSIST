/**
 * "Share" in the briefing toolbar (signed-in staff). Team tab: a read-only
 * link + 4-digit PIN for someone without an account (a ward nurse, a doctor
 * from another unit). Family tab: FamilyLinkPanel (frozen copy, opens twice).
 * Both list the patient's links and can withdraw them.
 *
 * While any link is live, this device keeps the shared copy current: whenever
 * the deck changes, it sends a copy with photographs and sensitive conditions
 * removed. Nothing is ever sent to the link holder automatically; staff pass
 * the link and PIN on themselves.
 */
import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { Share2, X, Copy, Loader2, MessageCircle } from 'lucide-react';
import toast from 'react-hot-toast';
import type { Briefing } from '../../services/briefing/types';
import { FamilyLinkPanel } from './FamilyLinkPanel';
import {
  NotSetUpError, copyKey, createTeamLink, listTeamLinks, publishTeamCopy, revokeTeamLink, teamCopy, teamLinkUrl,
  type TeamLink,
} from '../../services/briefing/share';

const STATUS_TEXT: Record<TeamLink['status'], string> = {
  active: 'Live', locked: 'Locked (wrong PINs)', expired: 'Expired', ended: 'Ended at discharge', withdrawn: 'Withdrawn',
};
const CREATE_ERRORS: Record<string, string> = {
  bad_label: 'Say who the link is for (up to 120 letters).',
  bad_pin: 'The PIN must be exactly 4 digits.',
  bad_days: 'Choose between 1 and 30 days.',
  sensitive: 'The shared copy still mentions a sensitive condition, so it was refused. Tell the administrator.',
  has_photos: 'The shared copy still had photographs, so it was refused. Tell the administrator.',
  too_large: 'This briefing is too long to share as a link.',
};
const when = (iso: string | null) => (iso ? new Date(iso).toLocaleString([], { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }) : '');
const randomPin = () => String(crypto.getRandomValues(new Uint32Array(1))[0] % 10000).padStart(4, '0');
const BTN = 'inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg px-4 font-medium disabled:opacity-50';

/** Loads the patient's links and keeps the shared copy current while one is live. */
export function useTeamLinks(patientId: string, briefing: Briefing) {
  const [links, setLinks] = useState<TeamLink[]>([]);
  const [setUp, setSetUp] = useState<boolean | null>(null);
  const [loadError, setLoadError] = useState('');
  const sent = useRef<string>();

  const reload = useCallback(async () => {
    try {
      const r = await listTeamLinks(patientId);
      setLinks(Array.isArray(r?.links) ? r.links : []);
      setSetUp(true); setLoadError('');
    } catch (e) {
      if (e instanceof NotSetUpError) setSetUp(false);
      else setLoadError('The list of links could not be loaded.');
    }
  }, [patientId]);
  useEffect(() => { reload(); }, [reload]);

  const live = links.some((l) => l.status === 'active' || l.status === 'locked');
  useEffect(() => {
    if (!live) return;
    const copy = teamCopy(briefing);
    const key = copyKey(copy);
    if (key === sent.current) return;
    // Marked before sending, so a rebuild while this is in flight doesn't send it twice.
    // A network failure unmarks it so the next rebuild tries again; a refusal (the
    // same copy would be refused again) waits for the content to change.
    sent.current = key;
    publishTeamCopy(patientId, copy)
      .then((r) => { if (!r?.ok) console.warn('Team copy refused:', r?.error); })
      .catch((e) => { if (sent.current === key) sent.current = undefined; console.warn('Team copy not sent:', e); });
  }, [briefing, live, patientId]);

  return { links, setUp, loadError, reload, markSent: (b: Briefing) => { sent.current = copyKey(teamCopy(b)); } };
}

export function TeamLinkButton({ patientId, briefing, className }: { patientId: string; briefing: Briefing; className: string }) {
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState<'team' | 'family'>('team');
  const { links, setUp, loadError, reload, markSent } = useTeamLinks(patientId, briefing);
  const [label, setLabel] = useState('');
  const [pin, setPin] = useState(randomPin);
  const [days, setDays] = useState(7);
  const [busy, setBusy] = useState(false);
  const [formError, setFormError] = useState('');
  const [made, setMade] = useState<{ url: string; pin: string; label: string; expires: string; endsAtDischarge: boolean } | null>(null);

  const close = () => { setOpen(false); setMade(null); setFormError(''); };
  // Keys typed in the dialog must not drive the slideshow behind it.
  const onKeyDown = (e: KeyboardEvent) => { e.stopPropagation(); if (e.key === 'Escape') close(); };

  const create = async () => {
    setBusy(true); setFormError('');
    try {
      const r = await createTeamLink(patientId, { label: label.trim(), pin, days }, briefing);
      if (!r?.ok || !r.token) { setFormError(CREATE_ERRORS[r?.error ?? ''] ?? 'The link could not be made.'); return; }
      markSent(briefing);
      setMade({ url: teamLinkUrl(r.token), pin, label: label.trim(), expires: when(r.expires_at ?? null), endsAtDischarge: !!r.ends_at_discharge });
      setLabel(''); setPin(randomPin());
      reload();
    } catch (e: any) {
      setFormError(e instanceof NotSetUpError ? 'Team links are not switched on yet (database update 025 has not been run).' : (e?.message || 'The link could not be made.'));
    } finally { setBusy(false); }
  };

  const withdraw = async (l: TeamLink) => {
    if (!window.confirm(`Withdraw the link for "${l.label}"? It stops working at once.`)) return;
    try { await revokeTeamLink(l.id); toast.success('Link withdrawn'); }
    catch { toast.error('The link could not be withdrawn. Try again.'); }
    reload();
  };

  const copyText = async (text: string, what: string) => {
    try { await navigator.clipboard.writeText(text); toast.success(`${what} copied`); }
    catch { toast.error(`Could not copy the ${what.toLowerCase()}. Select it and copy by hand.`); }
  };

  const liveCount = links.filter((l) => l.status === 'active' || l.status === 'locked').length;

  return (
    <>
      <button type="button" className={className} onClick={() => setOpen(true)} aria-label="Share this briefing" data-testid="team-link-open">
        <Share2 className="h-5 w-5" /><span className="hidden sm:inline">Share{liveCount ? ` (${liveCount})` : ''}</span>
      </button>
      {open && (
        <div className="fixed inset-0 z-[80] flex items-end justify-center bg-black/60 sm:items-center" onKeyDown={onKeyDown} data-testid="team-link-dialog">
          <div role="dialog" aria-modal="true" aria-labelledby="team-link-title"
            className="flex max-h-[92vh] w-full max-w-lg flex-col overflow-hidden rounded-t-2xl bg-white text-slate-900 sm:rounded-2xl">
            <div className="flex items-center justify-between border-b px-4 py-3">
              <h2 id="team-link-title" className="text-lg font-semibold">Share this briefing</h2>
              <button type="button" onClick={close} className={`${BTN} px-2 text-slate-600`} aria-label="Close" data-testid="team-link-close"><X className="h-5 w-5" /></button>
            </div>
            <div className="flex gap-1 border-b px-4 pt-2" role="tablist">
              {(['team', 'family'] as const).map((t) => (
                <button key={t} type="button" role="tab" aria-selected={tab === t} onClick={() => setTab(t)} data-testid={`share-tab-${t}`}
                  className={`min-h-[44px] rounded-t-lg px-4 font-medium ${tab === t ? 'border-b-2 border-slate-800 text-slate-900' : 'text-slate-500'}`}>
                  {t === 'team' ? 'Team' : 'Family'}
                </button>
              ))}
            </div>
            <div className="space-y-4 overflow-y-auto p-4 text-sm">
              {tab === 'family' ? <FamilyLinkPanel patientId={patientId} briefing={briefing} /> : (<>
              <p className="text-slate-600">
                For someone without an account, such as a ward nurse or a doctor from another unit. They see this briefing
                read-only, <strong>without photographs or sensitive conditions</strong>, and cannot download it. It updates
                whenever a doctor has the briefing open, and stops at discharge, at expiry, or when withdrawn.
              </p>

              {setUp === false && (
                <p className="rounded-lg bg-amber-50 p-3 text-amber-900" data-testid="team-link-not-set-up">
                  Team links are not switched on yet: the one-time database update (migration 025) has not been run.
                  Ask the administrator.
                </p>
              )}
              {loadError && <p className="rounded-lg bg-red-50 p-3 text-red-800">{loadError}</p>}

              {made ? (
                <div className="space-y-3 rounded-xl border border-emerald-300 bg-emerald-50 p-3" data-testid="team-link-made">
                  <p className="font-semibold text-emerald-900">Link made for {made.label}</p>
                  <p className="text-emerald-900">
                    It works until {made.expires}{made.endsAtDischarge ? ', or until the patient is discharged if sooner' : ''}.
                    This is the only time the link and PIN are shown. If they are lost, withdraw this link and make a new one.
                  </p>
                  <div>
                    <div className="text-xs font-medium text-slate-600">Link</div>
                    <div className="break-all rounded bg-white p-2 font-mono text-xs" data-testid="team-link-url">{made.url}</div>
                  </div>
                  <div>
                    <div className="text-xs font-medium text-slate-600">PIN</div>
                    <div className="rounded bg-white p-2 font-mono text-2xl tracking-[0.4em]" data-testid="team-link-pin">{made.pin}</div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <button type="button" className={`${BTN} bg-slate-800 text-white`} onClick={() => copyText(made.url, 'Link')}><Copy className="h-4 w-4" />Copy link</button>
                    <button type="button" className={`${BTN} border border-slate-300 bg-white`} onClick={() => copyText(made.pin, 'PIN')}><Copy className="h-4 w-4" />Copy PIN</button>
                    <a className={`${BTN} bg-emerald-600 text-white`} target="_blank" rel="noopener noreferrer" data-testid="team-link-whatsapp"
                      href={`https://wa.me/?text=${encodeURIComponent(`Patient briefing (read-only): ${made.url}\nI will give you the PIN separately.`)}`}>
                      <MessageCircle className="h-4 w-4" />WhatsApp (you send it)
                    </a>
                  </div>
                  <p className="text-xs text-slate-600">Give the PIN separately, for example by a phone call, not in the same message as the link.</p>
                  <button type="button" className={`${BTN} border border-slate-300 bg-white`} onClick={() => setMade(null)}>Make another link</button>
                </div>
              ) : setUp !== false && (
                <div className="space-y-3 rounded-xl border p-3" data-testid="team-link-form">
                  <label className="block">
                    <span className="font-medium">Who is it for?</span>
                    <input value={label} onChange={(e) => setLabel(e.target.value)} maxLength={120} placeholder="e.g. Ward 5 nurses, Haematology team"
                      className="mt-1 block min-h-[44px] w-full rounded-lg border px-3" data-testid="team-link-label" />
                  </label>
                  <div className="flex flex-wrap items-end gap-3">
                    <label className="block">
                      <span className="font-medium">PIN (4 digits)</span>
                      <input value={pin} onChange={(e) => setPin(e.target.value.replace(/\D/g, '').slice(0, 4))} inputMode="numeric" autoComplete="off"
                        className="mt-1 block min-h-[44px] w-28 rounded-lg border px-3 font-mono text-lg tracking-widest" data-testid="team-link-pin-input" />
                    </label>
                    <button type="button" className={`${BTN} border border-slate-300`} onClick={() => setPin(randomPin())}>New PIN</button>
                    <label className="block">
                      <span className="font-medium">Works for</span>
                      <select value={days} onChange={(e) => setDays(Number(e.target.value))} className="mt-1 block min-h-[44px] rounded-lg border px-2" data-testid="team-link-days">
                        {[1, 3, 7, 14, 30].map((d) => <option key={d} value={d}>{d} day{d === 1 ? '' : 's'}</option>)}
                      </select>
                    </label>
                  </div>
                  {formError && <p className="rounded-lg bg-red-50 p-2 text-red-800" data-testid="team-link-error">{formError}</p>}
                  <button type="button" className={`${BTN} w-full bg-slate-800 text-white`} disabled={busy || !label.trim() || pin.length !== 4} onClick={create} data-testid="team-link-create">
                    {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Share2 className="h-4 w-4" />}Make link
                  </button>
                </div>
              )}

              {links.length > 0 && (
                <div>
                  <h3 className="mb-2 font-semibold">Links for this patient</h3>
                  <ul className="divide-y rounded-xl border" data-testid="team-link-list">
                    {links.map((l) => (
                      <li key={l.id} className="flex items-center gap-3 p-3" data-testid="team-link-row">
                        <div className="min-w-0 flex-1">
                          <div className="truncate font-medium">{l.label}</div>
                          <div className="text-xs text-slate-600">
                            {STATUS_TEXT[l.status]} · made {when(l.created_at)}{l.created_by_name ? ` by ${l.created_by_name}` : ''}
                            {l.status === 'active' || l.status === 'locked' ? ` · until ${when(l.expires_at)}` : ''}
                            {` · opened ${l.open_count} time${l.open_count === 1 ? '' : 's'}`}
                          </div>
                        </div>
                        {(l.status === 'active' || l.status === 'locked') && (
                          <button type="button" className={`${BTN} border border-red-300 text-red-700`} onClick={() => withdraw(l)} data-testid="team-link-withdraw">Withdraw</button>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              </>)}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
