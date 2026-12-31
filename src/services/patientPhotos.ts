/**
 * Every photograph already on a patient's record, for the Wound Monitor to
 * measure instead of taking a new one.
 *
 * They all live in the one photograph store (wound_images): clinical photos
 * (kind 'clinical') and the originals taken by the Wound Monitor, Wound Care,
 * skin-graft and scar screens (kind 'original'). Annotated overlays and
 * scanned documents are left out: an overlay has lines drawn on it, and a scan
 * is a page, not a wound.
 *
 * This device's copies and the server's are merged, so a photograph taken on
 * another device is offered too (its bytes come down when it is picked).
 */
import { db } from '../db/database';
import { apiClient } from './apiClient';
import type { WoundImageRecord } from './woundImageStore';
import { listRemoteImages, resolveWoundImageUrl, type WoundImageMeta } from './woundImageSync';

export interface PatientPhoto {
  ref: string;
  kind: 'original' | 'clinical';
  /** When the photograph was taken; null when the record does not say. */
  capturedAt: string | null;
  caption: string;
  takenBy: string;
  woundId: number | null;
  assessmentId: number | null;
  /** The bytes are on this device (usable with no signal). */
  local: boolean;
  /** Where it was taken (null when not recorded). */
  bodySite: string | null;
  place: string | null;
  latitude: number | null;
  longitude: number | null;
  accuracyM: number | null;
}

const KINDS = new Set(['original', 'clinical']);

/** Newest first; photographs with no date last. `remoteOk` false = offline, only this device's. */
export async function listPatientPhotos(patientId: number | string): Promise<{ photos: PatientPhoto[]; remoteOk: boolean }> {
  const pid = Number(patientId);
  if (!Number.isFinite(pid)) return { photos: [], remoteOk: true };
  const local: WoundImageRecord[] = (await db.table('wound_images').where('patient_id').equals(pid).toArray())
    .filter((r: WoundImageRecord) => KINDS.has(r.kind));
  let remote: WoundImageMeta[] = [];
  let remoteOk = true;
  try { remote = (await listRemoteImages({ patientId: pid, fresh: true })).filter((r) => KINDS.has(r.kind)); }
  catch { remoteOk = false; }

  const byRef = new Map<string, PatientPhoto>();
  for (const r of local) {
    byRef.set(r.ref, {
      ref: r.ref, kind: r.kind as PatientPhoto['kind'], capturedAt: r.captured_at || null,
      caption: r.caption || '', takenBy: r.taken_by || '',
      woundId: r.wound_id ?? null, assessmentId: r.assessment_id ?? null, local: !!r.blob,
      bodySite: r.body_site ?? null, place: r.place ?? null, latitude: r.latitude ?? null, longitude: r.longitude ?? null, accuracyM: r.location_accuracy_m ?? null,
    });
  }
  for (const r of remote) {
    const have = byRef.get(r.ref);
    if (have) {
      have.assessmentId ??= r.assessment_id; have.woundId ??= r.wound_id;
      have.capturedAt ??= r.captured_at; if (!have.caption && r.caption) have.caption = r.caption;
      // An edit made on another device wins over this device's older copy.
      if (r.body_site) have.bodySite = r.body_site;
      if (r.place) have.place = r.place;
      have.latitude ??= r.latitude ?? null; have.longitude ??= r.longitude ?? null; have.accuracyM ??= r.location_accuracy_m ?? null;
      continue;
    }
    byRef.set(r.ref, {
      ref: r.ref, kind: r.kind as PatientPhoto['kind'], capturedAt: r.captured_at || null,
      caption: r.caption || '', takenBy: r.taken_by_name || '',
      woundId: r.wound_id ?? null, assessmentId: r.assessment_id ?? null, local: false,
      bodySite: r.body_site ?? null, place: r.place ?? null, latitude: r.latitude ?? null, longitude: r.longitude ?? null, accuracyM: r.location_accuracy_m ?? null,
    });
  }
  const t = (p: PatientPhoto) => (p.capturedAt ? new Date(p.capturedAt).getTime() : -Infinity);
  return { photos: [...byRef.values()].sort((a, b) => t(b) - t(a)), remoteOk };
}

// Words in a site label that say nothing about the body part.
const SITE_STOP = new Set(['left', 'right', 'both', 'midline', 'donor', 'site', 'recipient', 'wound', 'graft', 'anterior', 'posterior',
  'lateral', 'medial', 'upper', 'lower', 'proximal', 'distal', 'the', 'and', 'with', 'area', 'region', 'aspect', 'side']);

/** The body-part words of a site label: "Left thigh donor site" -> ["thigh"]. */
export function bodySiteWords(label: string | null | undefined): string[] {
  return String(label || '').toLowerCase().split(/[^a-z]+/).filter((w) => w.length >= 3 && !SITE_STOP.has(w));
}

/** The photograph is labelled with the same body part (its body site, else its caption). */
export function sameBodySite(p: Pick<PatientPhoto, 'bodySite' | 'caption'>, label: string | null | undefined): boolean {
  const want = bodySiteWords(label);
  if (!want.length) return false;
  const have = new Set(bodySiteWords(`${p.bodySite || ''} ${p.caption || ''}`));
  return want.some((w) => have.has(w) || have.has(w.replace(/s$/, '')) || have.has(`${w}s`));
}

/**
 * Photographs of the same body part first (owner's brief, section 8); the rest
 * stay, in their own order (newest first) after them.
 */
export function orderForBodySite<T extends Pick<PatientPhoto, 'bodySite' | 'caption'>>(photos: T[], label: string | null | undefined): T[] {
  if (!bodySiteWords(label).length) return photos;
  return [...photos.filter((p) => sameBodySite(p, label)), ...photos.filter((p) => !sameBodySite(p, label))];
}

/** Oldest first, undated last: the order "Build the history" measures them in. */
export function oldestFirst<T extends { capturedAt: string | null; dateKnown?: boolean }>(photos: T[]): T[] {
  const t = (p: T) => (p.capturedAt && p.dateKnown !== false ? new Date(p.capturedAt).getTime() : Infinity);
  return [...photos].sort((a, b) => t(a) - t(b));
}

/** Already measured for this wound: picking it again would add the same visit twice. */
export const measuredForWound = (p: PatientPhoto, woundId: number | null | undefined) =>
  woundId != null && p.woundId === Number(woundId) && p.assessmentId != null;

/** Where the photograph came from, in plain words. */
export function photoSource(p: PatientPhoto, woundId: number | null | undefined): string {
  if (p.kind === 'clinical') return 'Clinical photo';
  if (woundId != null && p.woundId === Number(woundId)) return p.assessmentId != null ? 'Already measured for this wound' : 'This wound';
  if (p.woundId != null) return 'Another wound';
  return 'Wound photo';
}

/**
 * Correct a photograph's body site or place, on this device and (once it is
 * uploaded, or if it only exists there) on the server — queued when offline.
 */
export async function setPhotoLocation(ref: string, loc: { bodySite?: string | null; place?: string | null }): Promise<void> {
  const table = db.table('wound_images');
  const row = await table.where('ref').equals(ref).first();
  const patch: Record<string, string | null> = {};
  if (loc.bodySite !== undefined) patch.body_site = loc.bodySite?.trim() || null;
  if (loc.place !== undefined) patch.place = loc.place?.trim() || null;
  if (!Object.keys(patch).length) return;
  if (row) await table.update(row.id, patch);
  // Not yet uploaded: the corrected location travels with the upload.
  if (!row || row.remote_path) await apiClient.saveOrQueue(`/wound-images?ref=${encodeURIComponent(ref)}`, patch, 'PATCH');
}

/** The photograph as a file, ready to measure. Fetched (and then kept) if only the server has it. */
export async function patientPhotoFile(p: PatientPhoto): Promise<File> {
  const url = await resolveWoundImageUrl(p.ref, { kind: p.kind });
  if (!url) throw new Error('This photograph could not be loaded. It may need a connection.');
  const blob = await (await fetch(url)).blob();
  const ext = (blob.type.split('/')[1] || 'jpg').replace('jpeg', 'jpg');
  return new File([blob], `patient-photo-${p.ref}.${ext}`, { type: blob.type || 'image/jpeg', lastModified: p.capturedAt ? new Date(p.capturedAt).getTime() : Date.now() });
}
