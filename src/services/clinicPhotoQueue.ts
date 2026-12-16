/**
 * Clinic photos: wound photographs taken quickly during a busy clinic, before
 * anyone has time to identify the patient or measure the wound. They are
 * grouped as they are taken — patient 1, 2, 3…; wound 1, 2… within a
 * patient — with an optional photo of the patient's folder or card and an
 * optional note, and stay ON THIS DEVICE until they are processed: the
 * patient picked, the wound chosen or registered, and the wound measured.
 * Only then does the photograph become an assessment and leave the device
 * (through the normal assessment save), so an unidentified photo is never
 * sent anywhere.
 */
import { db } from '../db/database';

export interface ClinicPhoto {
  id: string;
  /** One clinic sitting: groups restart at patient 1. */
  session_id: string;
  /** Patient number within the session (1, 2, 3…). */
  group_no: number;
  /** Wound number within that patient (0 for the ID photo). */
  wound_no: number;
  /** A photo of the patient's folder, card or name band, to identify them later. */
  is_id_photo: boolean;
  blob: Blob;
  width: number;
  height: number;
  captured_at: string;
  /** Optional, typed at the time: name, bed, anything that identifies them. */
  note: string | null;
  /** Filled in when processed. */
  patient_id: number | string | null;
  patient_label: string | null;
  patient_hospital_number?: string | null;
  wound_id: number | string | null;
  status: 'waiting' | 'done';
  created_at: string;
  done_at?: string | null;
}

const table = () => db.table('clinic_photos');
const mint = () => `cp_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;

export function newSessionId(): string { return `cs_${Date.now().toString(36)}`; }

export async function addClinicPhoto(p: {
  session_id: string; group_no: number; wound_no: number; is_id_photo?: boolean;
  blob: Blob; width: number; height: number; note?: string | null;
  patient_id?: number | string | null; patient_label?: string | null; captured_at?: string;
}): Promise<ClinicPhoto> {
  const now = new Date().toISOString();
  const row: ClinicPhoto = {
    id: mint(), session_id: p.session_id, group_no: p.group_no, wound_no: p.is_id_photo ? 0 : p.wound_no,
    is_id_photo: !!p.is_id_photo, blob: p.blob, width: p.width, height: p.height,
    captured_at: p.captured_at || now, note: p.note?.trim() || null,
    patient_id: p.patient_id ?? null, patient_label: p.patient_label ?? null, wound_id: null,
    status: 'waiting', created_at: now,
  };
  await table().put(row);
  return row;
}

export async function listWaitingPhotos(): Promise<ClinicPhoto[]> {
  const rows: ClinicPhoto[] = await table().where('status').equals('waiting').toArray().catch(() => []);
  return rows.sort((a, b) => a.captured_at.localeCompare(b.captured_at));
}

export async function countWaitingPhotos(): Promise<number> {
  return table().where('status').equals('waiting').count().catch(() => 0);
}

export interface ClinicGroup {
  key: string;
  session_id: string;
  group_no: number;
  /** When the first photo of this patient was taken. */
  started_at: string;
  note: string | null;
  patient_id: number | string | null;
  patient_label: string | null;
  patient_hospital_number: string | null;
  idPhotos: ClinicPhoto[];
  /** Wound photos, by wound number then time. */
  woundPhotos: ClinicPhoto[];
}

/** Waiting photos as one group per patient, oldest clinic first. Pure. */
export function groupClinicPhotos(photos: ClinicPhoto[]): ClinicGroup[] {
  const groups = new Map<string, ClinicGroup>();
  for (const p of [...photos].sort((a, b) => a.captured_at.localeCompare(b.captured_at))) {
    const key = `${p.session_id}#${p.group_no}`;
    let g = groups.get(key);
    if (!g) {
      g = { key, session_id: p.session_id, group_no: p.group_no, started_at: p.captured_at, note: null,
        patient_id: null, patient_label: null, patient_hospital_number: null, idPhotos: [], woundPhotos: [] };
      groups.set(key, g);
    }
    if (p.note && !g.note) g.note = p.note;
    if (p.patient_id != null && g.patient_id == null) {
      g.patient_id = p.patient_id; g.patient_label = p.patient_label; g.patient_hospital_number = p.patient_hospital_number ?? null;
    }
    (p.is_id_photo ? g.idPhotos : g.woundPhotos).push(p);
  }
  for (const g of groups.values()) g.woundPhotos.sort((a, b) => a.wound_no - b.wound_no || a.captured_at.localeCompare(b.captured_at));
  return [...groups.values()].sort((a, b) => a.started_at.localeCompare(b.started_at));
}

/** Who this patient is, for every photo of the group. */
export async function assignGroupPatient(group: ClinicGroup, patientId: number | string, label: string, hospitalNumber: string | null = null): Promise<void> {
  const ids = [...group.idPhotos, ...group.woundPhotos].map(p => p.id);
  // A different patient: the wounds chosen for the last one no longer apply.
  const changed = group.patient_id != null && String(group.patient_id) !== String(patientId);
  await table().where('id').anyOf(ids).modify({ patient_id: patientId, patient_label: label, patient_hospital_number: hospitalNumber,
    ...(changed ? { wound_id: null } : {}) });
}

/** The note typed at the time, for every photo of the group. */
export async function setGroupNote(group: ClinicGroup, note: string): Promise<void> {
  const ids = [...group.idPhotos, ...group.woundPhotos].map(p => p.id);
  await table().where('id').anyOf(ids).modify({ note: note.trim() || null });
}

export async function setPhotoWound(photoId: string, woundId: number | string | null): Promise<void> {
  await table().update(photoId, { wound_id: woundId });
}

/**
 * Measured and saved as an assessment. The assessment keeps its own copy of
 * a traced or auto-measured photo, but not of a manual entry, so the clinic
 * copy is kept (out of the list) for KEEP_DONE_DAYS before it is removed.
 */
export const KEEP_DONE_DAYS = 14;
export async function finishPhoto(photoId: string): Promise<void> {
  await table().update(photoId, { status: 'done', done_at: new Date().toISOString() });
}

/** Remove measured photos older than KEEP_DONE_DAYS. */
export async function purgeDonePhotos(now = Date.now()): Promise<number> {
  const cutoff = now - KEEP_DONE_DAYS * 86400_000;
  const old = (await table().where('status').equals('done').toArray().catch(() => []))
    .filter((p: any) => Date.parse(p.done_at || p.created_at) < cutoff);
  if (old.length) await table().bulkDelete(old.map((p: any) => p.id));
  return old.length;
}

/** Thrown away by the clinician (a blurred or duplicate shot). */
export async function discardPhoto(photoId: string): Promise<void> {
  await table().delete(photoId);
}

/** A group whose wound photos are all processed: its ID photos go too. */
export async function clearFinishedGroups(): Promise<void> {
  await purgeDonePhotos().catch(() => 0);
  const groups = groupClinicPhotos(await listWaitingPhotos());
  for (const g of groups) {
    if (!g.woundPhotos.length && g.idPhotos.length && g.patient_id != null) {
      await table().where('id').anyOf(g.idPhotos.map(p => p.id)).delete();
    }
  }
}

/** The photo as a File, for the measuring screens; its time is when it was taken. */
export function photoFile(p: ClinicPhoto): File {
  return new File([p.blob], `clinic-${p.id}.jpg`, { type: p.blob.type || 'image/jpeg', lastModified: Date.parse(p.captured_at) || Date.now() });
}
