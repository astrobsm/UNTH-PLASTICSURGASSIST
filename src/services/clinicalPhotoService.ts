/**
 * Clinical photographs of a patient, visible on every device.
 *
 * They used to live in localStorage under `clinical_photos_<patientId>` — on
 * the phone that took them and nowhere else, so a photograph taken on the ward
 * could not be seen from the clinic, and the ~5 MB localStorage limit stopped
 * new photographs after a handful.
 *
 * They now use the wound-photograph pipeline (kind 'clinical'): saved to this
 * device's IndexedDB at once (capture never waits on the network), uploaded by
 * the same queue that uploads wound photographs, and pulled down — then kept —
 * by any other device that opens the patient.
 */
import { db } from '../db/database';
import { apiClient } from './apiClient';
import { putLocalImage, type WoundImageRecord } from './woundImageStore';
import { listRemoteImages, resolveWoundImageUrl, syncPendingWoundImages, type WoundImageMeta } from './woundImageSync';

export interface ClinicalPhoto {
  ref: string;
  caption: string;
  takenBy: string;
  capturedAt: string;
  /** On the server (so every device can see it). False = this device only, for now. */
  shared: boolean;
  /** The bytes are on this device. */
  local: boolean;
  /** Where it was taken (null when not recorded). */
  bodySite: string | null;
  place: string | null;
  latitude: number | null;
  longitude: number | null;
  accuracyM: number | null;
}

const LEGACY_KEY = (patientId: string) => `clinical_photos_${patientId}`;
const table = () => db.table('wound_images');
const pidOf = (patientId: string) => {
  const n = Number(patientId);
  return Number.isFinite(n) ? n : null;
};

function dataUrlToBlob(dataUrl: string): Blob {
  const [head, b64] = dataUrl.split(',');
  const mime = /data:([^;]+)/.exec(head)?.[1] || 'image/jpeg';
  const bin = atob(b64 || '');
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return new Blob([bytes], { type: mime });
}

/**
 * Move photographs saved the old way (localStorage) into the upload queue, so
 * the device that holds them shares them. Keeps each photograph's old id as its
 * ref, so consultant comments already left on it stay attached. The old copy is
 * removed only once every photograph is safely in IndexedDB.
 */
export async function migrateLegacyPhotos(patientId: string): Promise<number> {
  const raw = localStorage.getItem(LEGACY_KEY(patientId));
  if (!raw) return 0;
  let legacy: Array<{ id: string; dataUrl: string; caption?: string; date?: string; taken_by?: string }> = [];
  try { legacy = JSON.parse(raw); } catch { return 0; }
  const pid = pidOf(patientId);
  let moved = 0;
  for (const p of legacy) {
    if (!p?.dataUrl) continue;
    const exists = await table().where('ref').equals(p.id).first();
    if (!exists) {
      await putLocalImage({
        ref: p.id, blob: dataUrlToBlob(p.dataUrl), kind: 'clinical', width: 0, height: 0,
        patientId: pid, caption: p.caption || '', takenBy: p.taken_by || '', capturedAt: p.date || null,
      });
    }
    moved++;
  }
  localStorage.removeItem(LEGACY_KEY(patientId));
  void syncPendingWoundImages();
  return moved;
}

/** This device's photographs and the server's, merged; newest first. */
export async function listClinicalPhotos(patientId: string): Promise<ClinicalPhoto[]> {
  const pid = pidOf(patientId);
  if (pid == null) return [];
  const local: WoundImageRecord[] = (await table().where('patient_id').equals(pid).toArray())
    .filter((r: WoundImageRecord) => r.kind === 'clinical');

  let remote: WoundImageMeta[] | null = null;
  try {
    remote = await listRemoteImages({ patientId: pid, kind: 'clinical', fresh: true });
  } catch {
    remote = null; // offline: show what this device has
  }

  const byRef = new Map<string, ClinicalPhoto>();
  const remoteRefs = new Set((remote || []).map((r) => r.ref));
  for (const r of local) {
    // Uploaded once, now gone from the server: removed on another device.
    if (remote && r.remote_path && !remoteRefs.has(r.ref)) {
      await table().delete(r.id!);
      continue;
    }
    byRef.set(r.ref, {
      ref: r.ref, caption: r.caption || '', takenBy: r.taken_by || '', capturedAt: r.captured_at,
      shared: !!r.remote_path, local: !!r.blob,
      bodySite: r.body_site ?? null, place: r.place ?? null, latitude: r.latitude ?? null, longitude: r.longitude ?? null, accuracyM: r.location_accuracy_m ?? null,
    });
  }
  for (const r of remote || []) {
    const have = byRef.get(r.ref);
    if (have) {
      have.shared = true;
      if (r.caption != null && r.caption !== have.caption) have.caption = r.caption;
      if (r.body_site) have.bodySite = r.body_site;
      if (r.place) have.place = r.place;
      have.latitude ??= r.latitude ?? null; have.longitude ??= r.longitude ?? null; have.accuracyM ??= r.location_accuracy_m ?? null;
      continue;
    }
    byRef.set(r.ref, {
      ref: r.ref, caption: r.caption || '', takenBy: r.taken_by_name || '', capturedAt: r.captured_at || '',
      shared: true, local: false,
      bodySite: r.body_site ?? null, place: r.place ?? null, latitude: r.latitude ?? null, longitude: r.longitude ?? null, accuracyM: r.location_accuracy_m ?? null,
    });
  }
  return [...byRef.values()].sort((a, b) => String(b.capturedAt).localeCompare(String(a.capturedAt)));
}

/** A displayable URL: this device's copy, or the server's (then kept for offline). */
export function photoUrl(ref: string, hint?: Partial<WoundImageMeta>): Promise<string | null> {
  return resolveWoundImageUrl(ref, { kind: 'clinical', ...hint });
}

/** Save a photograph on this device now, and start uploading it. */
export async function addClinicalPhoto(patientId: string, p: {
  blob: Blob; width: number; height: number; caption: string; takenBy: string;
  /** When it was taken (a gallery photo's own time); now if not given. */
  capturedAt?: string | null; bodySite?: string | null; place?: string | null;
}): Promise<string> {
  const ref = await putLocalImage({
    blob: p.blob, kind: 'clinical', width: p.width, height: p.height,
    patientId: pidOf(patientId), caption: p.caption, takenBy: p.takenBy,
    capturedAt: p.capturedAt ?? null, bodySite: p.bodySite ?? null, place: p.place,
  });
  void syncPendingWoundImages();
  return ref;
}

export async function setCaption(ref: string, caption: string): Promise<void> {
  const row = await table().where('ref').equals(ref).first();
  if (row) await table().update(row.id, { caption });
  // Not yet uploaded: the caption travels with the upload.
  if (!row || row.remote_path) await apiClient.saveOrQueue(`/wound-images?ref=${encodeURIComponent(ref)}`, { caption }, 'PATCH');
}

export async function deleteClinicalPhoto(ref: string): Promise<void> {
  const row = await table().where('ref').equals(ref).first();
  // On the server (or possibly): remove it there too — queued if offline.
  if (!row || row.remote_path) await apiClient.delete(`/wound-images?ref=${encodeURIComponent(ref)}`);
  if (row) await table().delete(row.id);
}

/** Upload what is waiting, now (e.g. when the section opens). */
export const uploadPending = () => syncPendingWoundImages();
