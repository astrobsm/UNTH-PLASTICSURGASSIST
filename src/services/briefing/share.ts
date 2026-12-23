/**
 * Read-only team links: the copy a link holder sees, and the calls that make,
 * list, publish and open links. The rules (PIN lockout, discharge, expiry,
 * which copy may be stored) are enforced on the server: api/_lib/briefingLinks.js.
 */
import { apiClient } from '../apiClient';
import { withoutPhotos, withoutSensitive } from './filters';
import type { Briefing, Slide } from './types';

/** What a device sends: photographs and sensitive conditions removed HERE, before it leaves. */
export interface TeamCopy {
  v: 1;
  setting: 'ward';
  outpatient: boolean;
  patientName: string;
  where: string;
  builtAt: string;
  slides: Slide[];
}

export function teamCopy(b: Briefing): TeamCopy {
  const safe = withoutSensitive(withoutPhotos(b));
  return {
    v: 1, setting: 'ward', outpatient: !!b.outpatient,
    patientName: safe.patientName, where: safe.where,
    builtAt: (b.builtAt instanceof Date ? b.builtAt : new Date(b.builtAt)).toISOString(),
    slides: safe.slides.map(withoutBuiltRow),
  };
}

/**
 * The title slide's "Built hh:mm" row changes every minute, which would make
 * every rebuild look like news. The link page shows "Published hh:mm" instead.
 */
function withoutBuiltRow(s: Slide): Slide {
  if (s.section !== 'title') return s;
  return { ...s, blocks: s.blocks.map((x) => (x.kind === 'kv' ? { ...x, rows: x.rows.filter(([k]) => k !== 'Built') } : x)) };
}

/** Changes only when what a link holder would see changes (not when builtAt ticks). */
export const copyKey = (c: TeamCopy) => JSON.stringify([c.patientName, c.where, c.slides]);

/** A stored copy back into a deck the slideshow can show. */
export function briefingFromCopy(c: TeamCopy): Briefing {
  return { setting: 'ward', outpatient: !!c.outpatient, patientName: c.patientName, where: c.where, builtAt: new Date(c.builtAt), slides: c.slides };
}

export type LinkStatus = 'active' | 'locked' | 'expired' | 'ended' | 'withdrawn';
export interface TeamLink {
  id: number;
  label: string;
  created_by_name: string | null;
  created_at: string;
  expires_at: string;
  failed_total: number;
  locked_until: string | null;
  revoked_at: string | null;
  revoked_by_name: string | null;
  revoke_reason: string | null;
  open_count: number;
  last_opened_at: string | null;
  status: LinkStatus;
}

const BASE = '/briefing-links';

/** The tables come from migration 025, run by the owner; until then the server answers not_set_up. */
export class NotSetUpError extends Error { constructor() { super('not_set_up'); } }
const rethrow = (e: any): never => {
  if (e?.status === 503 || /not_set_up/.test(String(e?.message ?? ''))) throw new NotSetUpError();
  throw e;
};

export async function listTeamLinks(patientId: string): Promise<{ links: TeamLink[]; published_at: string | null }> {
  try { return await apiClient.get(`${BASE}?patientId=${encodeURIComponent(patientId)}`, { freshRead: true }); }
  catch (e) { return rethrow(e); }
}

export async function createTeamLink(patientId: string, input: { label: string; pin: string; days: number }, b: Briefing) {
  try {
    return await apiClient.post<{ ok: boolean; id?: number; token?: string; expires_at?: string; ends_at_discharge?: boolean; error?: string }>(
      `${BASE}?action=create`, { patientId, ...input, copy: teamCopy(b) });
  } catch (e) { return rethrow(e); }
}

export async function publishTeamCopy(patientId: string, copy: TeamCopy) {
  try { return await apiClient.post<{ ok: boolean; stored?: boolean; error?: string }>(`${BASE}?action=publish`, { patientId, copy }); }
  catch (e) { return rethrow(e); }
}

export async function revokeTeamLink(id: number) {
  try { return await apiClient.post<{ ok: boolean }>(`${BASE}?action=revoke`, { id }); }
  catch (e) { return rethrow(e); }
}

export const teamLinkUrl = (token: string, origin = window.location.origin) => `${origin}/team-briefing/${token}`;

export type OpenResult =
  | { ok: true; briefing: TeamCopy; published_at: string; label?: string; expires_at?: string }
  | { ok: true; unchanged: true; published_at: string }
  | { ok: false; error: string; tries_left?: number; locked_until?: string };

/** No account: the token and PIN are the only credentials. */
export async function openTeamLink(token: string, pin: string, since?: string): Promise<OpenResult> {
  const base = (import.meta.env.VITE_API_BASE_URL as string | undefined) || '/api';
  const r = await fetch(`${base}${BASE}?action=open`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, cache: 'no-store',
    body: JSON.stringify({ token, pin, since }),
  });
  const body = await r.json().catch(() => null);
  if (body && typeof body.ok === 'boolean') return body;
  throw new Error(`The server answered ${r.status}`);
}

const hhmm = (iso: string) => new Date(iso).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

/** Plain words for every refusal the server can give. */
export function refusalText(r: { error: string; tries_left?: number; locked_until?: string }): string {
  switch (r.error) {
    case 'wrong_pin': return `Wrong PIN. ${r.tries_left} more ${r.tries_left === 1 ? 'try' : 'tries'} before the link locks for 15 minutes.`;
    case 'locked': return `Too many wrong PINs. The link is locked until ${r.locked_until ? hhmm(r.locked_until) : 'later'}.`;
    case 'withdrawn': return 'This link has been withdrawn. Ask the team for a new one.';
    case 'expired': return 'This link has expired. Ask the team for a new one.';
    case 'ended': return 'The patient has been discharged, so this link no longer works.';
    case 'not_published': return 'The briefing has not been shared yet. Try again later.';
    case 'not_set_up': return 'Team links are not switched on yet.';
    default: return 'This link is not valid. Check that you copied all of it.';
  }
}
