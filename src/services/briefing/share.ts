/**
 * Team and family links, staff side: the copies that leave the device and the
 * calls that make, list, publish and withdraw links. The rules (PIN lockout,
 * discharge, expiry, two openings, which copy may be stored) are enforced on
 * the server: api/_lib/briefingLinks.js and api/_lib/familyLinks.js.
 */
import { apiClient } from '../apiClient';
import { withoutPhotos, withoutSensitive } from './filters';
import type { Briefing, Slide } from './types';
import type { SharedCopy, TeamCopy } from './publicLinks';

export { briefingFromCopy, openTeamLink, refusalText } from './publicLinks';
export type { SharedCopy, TeamCopy, OpenResult } from './publicLinks';

/** What a device sends: photographs and sensitive conditions removed HERE, before it leaves. */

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

/**
 * The frozen family copy: photographs and sensitive conditions removed, and no
 * presenter notes (they are for the team). Made once, when the link is made.
 */
export function familyCopy(b: Briefing): SharedCopy {
  const safe = withoutSensitive(withoutPhotos(b));
  return {
    v: 1, setting: 'ward', outpatient: !!b.outpatient, audience: 'family',
    patientName: safe.patientName, where: safe.where,
    builtAt: (b.builtAt instanceof Date ? b.builtAt : new Date(b.builtAt)).toISOString(),
    slides: safe.slides.map((s) => ({ ...s, notes: [] })),
  };
}

export type FamilyLinkStatus = 'active' | 'locked' | 'expired' | 'used_up' | 'withdrawn';
export interface FamilyLink {
  id: number;
  label: string;
  created_by_name: string | null;
  created_at: string;
  expires_at: string;
  max_views: number;
  views_used: number;
  failed_total: number;
  locked_until: string | null;
  revoked_at: string | null;
  revoked_by_name: string | null;
  revoke_reason: string | null;
  last_opened_at: string | null;
  status: FamilyLinkStatus;
}

export async function listFamilyLinks(patientId: string): Promise<{ links: FamilyLink[] }> {
  try { return await apiClient.get(`${BASE}?patientId=${encodeURIComponent(patientId)}&kind=family`, { freshRead: true }); }
  catch (e) { return rethrow(e); }
}

export async function createFamilyLink(patientId: string, input: { label: string; pin: string; days: number; consent: boolean }, b: Briefing) {
  try {
    return await apiClient.post<{ ok: boolean; id?: number; token?: string; expires_at?: string; max_views?: number; error?: string }>(
      `${BASE}?action=family-create`, { patientId, ...input, copy: familyCopy(b) });
  } catch (e) { return rethrow(e); }
}

export async function revokeFamilyLink(id: number) {
  try { return await apiClient.post<{ ok: boolean }>(`${BASE}?action=family-revoke`, { id }); }
  catch (e) { return rethrow(e); }
}

export const familyLinkUrl = (token: string, origin = window.location.origin) => `${origin}/family-briefing/${token}`;
