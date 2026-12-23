/**
 * The "Family" side of the Share dialog (signed-in staff). After a consent
 * tick, makes a link + 4-digit PIN that shows the family a FROZEN copy of the
 * briefing as it is now: no photographs, no sensitive conditions, no presenter
 * notes. It opens twice. Nothing is sent automatically: staff pass on the link
 * and PIN themselves ("you send it").
 */
import { useCallback, useEffect, useState } from 'react';
import { Copy, Loader2, MessageCircle, MessageSquare, Users } from 'lucide-react';
import toast from 'react-hot-toast';
import type { Briefing } from '../../services/briefing/types';
import { NotSetUpError, createFamilyLink, familyLinkUrl, listFamilyLinks, revokeFamilyLink, type FamilyLink } from '../../services/briefing/share';

const BTN = 'inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg px-4 font-medium disabled:opacity-50';
const STATUS_TEXT: Record<FamilyLink['status'], string> = {
  active: 'Live', locked: 'Locked (wrong PINs)', expired: 'Expired', used_up: 'Opened twice (finished)', withdrawn: 'Withdrawn',
};
const CREATE_ERRORS: Record<string, string> = {
  no_consent: 'Tick the consent box first.',
  bad_label: 'Say who the link is for (up to 120 letters).',
  bad_pin: 'The PIN must be exactly 4 digits.',
  bad_days: 'Choose between 1 and 30 days.',
  sensitive: 'The family copy still mentions a sensitive condition, so it was refused. Tell the administrator.',
  has_photos: 'The family copy still had photographs, so it was refused. Tell the administrator.',
  has_notes: 'The family copy still had presenter notes, so it was refused. Tell the administrator.',
  too_large: 'This briefing is too long to share as a link.',
};
const when = (iso: string | null) => (iso ? new Date(iso).toLocaleString([], { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }) : '');
const randomPin = () => String(crypto.getRandomValues(new Uint32Array(1))[0] % 10000).padStart(4, '0');
const MESSAGE = (url: string) => `Patient briefing from the ward team (read-only, opens twice): ${url}\nWe will give you the PIN separately.`;

export function FamilyLinkPanel({ patientId, briefing }: { patientId: string; briefing: Briefing }) {
  const [links, setLinks] = useState<FamilyLink[]>([]);
  const [setUp, setSetUp] = useState<boolean | null>(null);
  const [loadError, setLoadError] = useState('');
  const [label, setLabel] = useState('');
  const [pin, setPin] = useState(randomPin);
  const [days, setDays] = useState(7);
  const [consent, setConsent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [formError, setFormError] = useState('');
  const [made, setMade] = useState<{ url: string; pin: string; label: string; expires: string } | null>(null);

  const reload = useCallback(async () => {
    try {
      const r = await listFamilyLinks(patientId);
      setLinks(Array.isArray(r?.links) ? r.links : []); setSetUp(true); setLoadError('');
    } catch (e) {
      if (e instanceof NotSetUpError) setSetUp(false); else setLoadError('The list of family links could not be loaded.');
    }
  }, [patientId]);
  useEffect(() => { reload(); }, [reload]);

  const create = async () => {
    setBusy(true); setFormError('');
    try {
      const r = await createFamilyLink(patientId, { label: label.trim(), pin, days, consent }, briefing);
      if (!r?.ok || !r.token) { setFormError(CREATE_ERRORS[r?.error ?? ''] ?? 'The link could not be made.'); return; }
      setMade({ url: familyLinkUrl(r.token), pin, label: label.trim(), expires: when(r.expires_at ?? null) });
      setLabel(''); setPin(randomPin()); setConsent(false);
      reload();
    } catch (e: any) {
      setFormError(e instanceof NotSetUpError ? 'Family links are not switched on yet (database update 026 has not been run).' : (e?.message || 'The link could not be made.'));
    } finally { setBusy(false); }
  };

  const withdraw = async (l: FamilyLink) => {
    if (!window.confirm(`Withdraw the family link for "${l.label}"? It stops working at once.`)) return;
    try { await revokeFamilyLink(l.id); toast.success('Family link withdrawn'); }
    catch { toast.error('The link could not be withdrawn. Try again.'); }
    reload();
  };
  const copyText = async (text: string, what: string) => {
    try { await navigator.clipboard.writeText(text); toast.success(`${what} copied`); }
    catch { toast.error(`Could not copy the ${what.toLowerCase()}. Select it and copy by hand.`); }
  };

  return (
    <div className="space-y-4" data-testid="family-link-panel">
      <p className="text-slate-600">
        For the patient&apos;s family. They see <strong>a copy of the briefing as it is now</strong> (it does not update),
        without photographs, sensitive conditions or presenter notes. The link opens <strong>twice</strong>, then stops.
      </p>

      {setUp === false && (
        <p className="rounded-lg bg-amber-50 p-3 text-amber-900" data-testid="family-link-not-set-up">
          Family links are not switched on yet: the one-time database update (migration 026) has not been run. Ask the administrator.
        </p>
      )}
      {loadError && <p className="rounded-lg bg-red-50 p-3 text-red-800">{loadError}</p>}

      {made ? (
        <div className="space-y-3 rounded-xl border border-emerald-300 bg-emerald-50 p-3" data-testid="family-link-made">
          <p className="font-semibold text-emerald-900">Family link made for {made.label}</p>
          <p className="text-emerald-900">
            It opens twice and works until {made.expires}. This is the only time the link and PIN are shown.
            If they are lost, withdraw this link and make a new one.
          </p>
          <div>
            <div className="text-xs font-medium text-slate-600">Link</div>
            <div className="break-all rounded bg-white p-2 font-mono text-xs" data-testid="family-link-url">{made.url}</div>
          </div>
          <div>
            <div className="text-xs font-medium text-slate-600">PIN</div>
            <div className="rounded bg-white p-2 font-mono text-2xl tracking-[0.4em]" data-testid="family-link-pin">{made.pin}</div>
          </div>
          <div className="flex flex-wrap gap-2">
            <button type="button" className={`${BTN} bg-slate-800 text-white`} onClick={() => copyText(made.url, 'Link')}><Copy className="h-4 w-4" />Copy link</button>
            <button type="button" className={`${BTN} border border-slate-300 bg-white`} onClick={() => copyText(made.pin, 'PIN')}><Copy className="h-4 w-4" />Copy PIN</button>
            <a className={`${BTN} bg-emerald-600 text-white`} target="_blank" rel="noopener noreferrer" data-testid="family-link-whatsapp"
              href={`https://wa.me/?text=${encodeURIComponent(MESSAGE(made.url))}`}>
              <MessageCircle className="h-4 w-4" />WhatsApp (you send it)
            </a>
            <a className={`${BTN} border border-slate-300 bg-white`} data-testid="family-link-sms" href={`sms:?&body=${encodeURIComponent(MESSAGE(made.url))}`}>
              <MessageSquare className="h-4 w-4" />Text message (you send it)
            </a>
          </div>
          <p className="text-xs text-slate-600">Give the PIN separately, for example by a phone call, not in the same message as the link.</p>
          <button type="button" className={`${BTN} border border-slate-300 bg-white`} onClick={() => setMade(null)}>Make another family link</button>
        </div>
      ) : setUp !== false && (
        <div className="space-y-3 rounded-xl border p-3" data-testid="family-link-form">
          <label className="flex items-start gap-3 rounded-lg bg-slate-50 p-2">
            <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-1 h-5 w-5 shrink-0" data-testid="family-link-consent" />
            <span>The patient (or, for a child or a patient who cannot decide, their guardian) agrees to share this briefing with this family member.</span>
          </label>
          <label className="block">
            <span className="font-medium">Who is it for?</span>
            <input value={label} onChange={(e) => setLabel(e.target.value)} maxLength={120} placeholder="e.g. Patient's sister"
              className="mt-1 block min-h-[44px] w-full rounded-lg border px-3" data-testid="family-link-label" />
          </label>
          <div className="flex flex-wrap items-end gap-3">
            <label className="block">
              <span className="font-medium">PIN (4 digits)</span>
              <input value={pin} onChange={(e) => setPin(e.target.value.replace(/\D/g, '').slice(0, 4))} inputMode="numeric" autoComplete="off"
                className="mt-1 block min-h-[44px] w-28 rounded-lg border px-3 font-mono text-lg tracking-widest" data-testid="family-link-pin-input" />
            </label>
            <button type="button" className={`${BTN} border border-slate-300`} onClick={() => setPin(randomPin())}>New PIN</button>
            <label className="block">
              <span className="font-medium">Works for</span>
              <select value={days} onChange={(e) => setDays(Number(e.target.value))} className="mt-1 block min-h-[44px] rounded-lg border px-2" data-testid="family-link-days">
                {[1, 3, 7, 14, 30].map((d) => <option key={d} value={d}>{d} day{d === 1 ? '' : 's'}</option>)}
              </select>
            </label>
          </div>
          {formError && <p className="rounded-lg bg-red-50 p-2 text-red-800" data-testid="family-link-error">{formError}</p>}
          <button type="button" className={`${BTN} w-full bg-slate-800 text-white`} disabled={busy || !consent || !label.trim() || pin.length !== 4} onClick={create} data-testid="family-link-create">
            {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Users className="h-4 w-4" />}Make family link
          </button>
        </div>
      )}

      {links.length > 0 && (
        <div>
          <h3 className="mb-2 font-semibold">Family links for this patient</h3>
          <ul className="divide-y rounded-xl border" data-testid="family-link-list">
            {links.map((l) => (
              <li key={l.id} className="flex items-center gap-3 p-3" data-testid="family-link-row">
                <div className="min-w-0 flex-1">
                  <div className="truncate font-medium">{l.label}</div>
                  <div className="text-xs text-slate-600">
                    {STATUS_TEXT[l.status]} · opened {l.views_used} of {l.max_views} · made {when(l.created_at)}{l.created_by_name ? ` by ${l.created_by_name}` : ''}
                    {l.status === 'active' || l.status === 'locked' ? ` · until ${when(l.expires_at)}` : ''}
                  </div>
                </div>
                {(l.status === 'active' || l.status === 'locked') && (
                  <button type="button" className={`${BTN} border border-red-300 text-red-700`} onClick={() => withdraw(l)} data-testid="family-link-withdraw">Withdraw</button>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
