/**
 * What a link holder's page needs, and nothing more: no API client, no local
 * database, no sign-in. The family page (a separate, lightweight entry point)
 * imports only this and the slideshow, so it never loads the EMR itself.
 */
import type { Briefing, Slide } from './types';

/** A copy as stored on the server (team: kept current; family: frozen). */
export interface SharedCopy {
  v: 1;
  setting: 'ward';
  outpatient: boolean;
  audience?: 'family';
  patientName: string;
  where: string;
  builtAt: string;
  slides: Slide[];
}
/** The team copy (kept for the names used in phase 4). */
export type TeamCopy = SharedCopy;

/** A stored copy back into a deck the slideshow can show. */
export function briefingFromCopy(c: SharedCopy): Briefing {
  return {
    setting: 'ward', outpatient: !!c.outpatient, ...(c.audience === 'family' ? { audience: 'family' as const } : {}),
    patientName: c.patientName, where: c.where, builtAt: new Date(c.builtAt), slides: c.slides,
  };
}

const apiBase = () => (import.meta.env.VITE_API_BASE_URL as string | undefined) || '/api';
async function post<T>(action: string, body: unknown): Promise<T> {
  const r = await fetch(`${apiBase()}/briefing-links?action=${action}`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, cache: 'no-store', body: JSON.stringify(body),
  });
  const data = await r.json().catch(() => null);
  if (data && typeof data.ok === 'boolean') return data;
  throw new Error(`The server answered ${r.status}`);
}

export interface Refusal { ok: false; error: string; tries_left?: number; locked_until?: string }

export type OpenResult =
  | { ok: true; briefing: SharedCopy; published_at: string; label?: string; expires_at?: string }
  | { ok: true; unchanged: true; published_at: string }
  | Refusal;

/** Team link: the token and PIN are the only credentials. */
export const openTeamLink = (token: string, pin: string, since?: string) => post<OpenResult>('open', { token, pin, since });

export type FamilyStatus = { ok: true; needs_pin: true; views_left: number; expires_at: string } | Refusal;
export type FamilyOpen = { ok: true; briefing: SharedCopy; views_left: number; shared_at: string } | Refusal;

/** Family link, before the PIN: uses nothing. */
export const familyLinkStatus = (token: string) => post<FamilyStatus>('family-status', { token });
/** Family link with the PIN: a correct PIN uses one of the two openings. */
export const openFamilyLink = (token: string, pin: string) => post<FamilyOpen>('family-open', { token, pin });

const hhmm = (iso: string) => new Date(iso).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

/** Plain words for every refusal the server can give. */
export function refusalText(r: { error: string; tries_left?: number; locked_until?: string }): string {
  switch (r.error) {
    case 'wrong_pin': return `Wrong PIN. ${r.tries_left} more ${r.tries_left === 1 ? 'try' : 'tries'} before the link locks for 15 minutes.`;
    case 'locked': return `Too many wrong PINs. The link is locked until ${r.locked_until ? hhmm(r.locked_until) : 'later'}.`;
    case 'withdrawn': return 'This link has been withdrawn. Ask the team for a new one.';
    case 'expired': return 'This link has expired. Ask the team for a new one.';
    case 'ended': return 'The patient has been discharged, so this link no longer works.';
    case 'used_up': return 'This link has already been opened twice, so it no longer works. Ask the team for a new one.';
    case 'not_published': return 'The briefing has not been shared yet. Try again later.';
    case 'not_set_up': return 'These links are not switched on yet.';
    default: return 'This link is not valid. Check that you copied all of it.';
  }
}
