/**
 * Files attached to a lab result (the printed report, a photo of it, a PDF).
 *
 * They used to be kept as a browser "blob:" link, which dies with the page:
 * gone on reload and never seen by another device. Now:
 *
 * 1. The file is uploaded to the server (investigation_uploads, the same
 *    store as the patient profile's investigation uploads; no new table).
 *    The result keeps only a reference: { upload_id, file_name, … }.
 * 2. With no connection the file is kept on this device inside the result
 *    (data_url, pending) and uploaded later: on the 'online' event, when the
 *    Labs page opens, and from "Re-send this device's results".
 * 3. Once uploaded, the result is re-sent so other devices see the reference.
 *
 * The file itself never travels inside the result (it would bloat every
 * results list); only the reference does.
 */
import { db } from '../db/database';
import { apiClient } from './apiClient';
import { downscaleForUpload } from './woundImageSync';

export interface StoredLabAttachment {
  id: string;
  file_name: string;
  file_type: string;
  file_size: number;
  uploaded_by: string;
  uploaded_at: Date | string;
  /** Server copy (investigation_uploads.id) once uploaded. */
  upload_id?: number | string | null;
  /** The file itself, on this device only, until it is uploaded. */
  data_url?: string | null;
  /** Old attachments: a blob: link that no longer opens. */
  file_url?: string;
}

/** Bigger than this (after shrinking photos) cannot pass the server's request limit. */
export const MAX_ATTACHMENT_BYTES = 3 * 1024 * 1024;

export class AttachmentTooLargeError extends Error {
  constructor(public fileName: string) {
    super(`${fileName} is too large to attach (limit 3 MB). Take a photo of the report instead, or attach fewer pages.`);
  }
}

function toDataUrl(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(String(r.result));
    r.onerror = () => reject(r.error);
    r.readAsDataURL(blob);
  });
}

/** Read (and for photos, shrink) a picked file into an attachment kept on this device. */
export async function prepareLabAttachment(file: File, uploadedBy: string): Promise<StoredLabAttachment> {
  const isImage = (file.type || '').startsWith('image/');
  const blob = isImage ? await downscaleForUpload(file) : file;
  if (blob.size > MAX_ATTACHMENT_BYTES) throw new AttachmentTooLargeError(file.name);
  return {
    id: `lab_file_${Date.now()}_${Math.random().toString(36).slice(2, 11)}`,
    file_name: file.name || 'attachment',
    file_type: blob.type || file.type || 'application/octet-stream',
    file_size: blob.size,
    uploaded_by: uploadedBy,
    uploaded_at: new Date(),
    upload_id: null,
    data_url: await toDataUrl(blob),
  };
}

/** What may leave the device inside a result: the reference, never the file. */
export function attachmentRefs(list: StoredLabAttachment[] | undefined | null): StoredLabAttachment[] {
  return (list || [])
    .filter((a) => a && a.upload_id != null)
    .map(({ data_url: _d, file_url: _u, ...ref }) => ref);
}

export const isPendingAttachment = (a: StoredLabAttachment) => a.upload_id == null && !!a.data_url;

/** Upload one attachment. Throws when offline or refused; the caller keeps it pending. */
export async function uploadLabAttachment(
  a: StoredLabAttachment,
  ctx: { patient_id?: string | number | null; hospital_number?: string | null; test_name?: string | null },
): Promise<number | string> {
  const pid = Number(ctx.patient_id);
  const data: any = await apiClient.request('/investigation-uploads', {
    method: 'POST',
    noQueue: true,
    body: JSON.stringify({
      patient_id: Number.isFinite(pid) && pid > 0 ? pid : null,
      hospital_number: ctx.hospital_number || null,
      upload_type: 'result',
      file_name: a.file_name,
      file_data: a.data_url,
      test_name: ctx.test_name ? `Lab report — ${ctx.test_name}` : 'Lab report',
      status: 'completed',
    }),
  } as any);
  const id = data?.upload?.id;
  if (id == null) throw new Error('The server did not return the upload');
  return id;
}

/**
 * Upload every attachment on the given results that is still only on this
 * device. Returns how many were uploaded and which results changed (the
 * caller re-sends those so the references reach other devices).
 */
export async function uploadPendingForResults(results: any[]): Promise<{ uploaded: number; failed: number; changed: any[] }> {
  let uploaded = 0, failed = 0;
  const changed: any[] = [];
  for (const r of results) {
    const list: StoredLabAttachment[] = Array.isArray(r.file_attachments) ? r.file_attachments : [];
    if (!list.some(isPendingAttachment)) continue;
    let touched = false;
    const next: StoredLabAttachment[] = [];
    for (const a of list) {
      if (!isPendingAttachment(a)) { next.push(a); continue; }
      try {
        const upload_id = await uploadLabAttachment(a, { patient_id: r.patient_id, hospital_number: r.hospital_number, test_name: r.test_name || r.test_id });
        next.push({ ...a, upload_id, data_url: null });
        uploaded++; touched = true;
      } catch {
        next.push(a); failed++;
      }
    }
    if (touched) {
      await db.lab_results.update(r.id, { file_attachments: next, updated_at: new Date() } as any);
      changed.push({ ...r, file_attachments: next });
    }
  }
  return { uploaded, failed, changed };
}

/** Open an attachment in a new tab: from this device, or fetched from the server. */
export async function openLabAttachment(a: StoredLabAttachment): Promise<void> {
  // Open the tab now, while the tap still counts as a user action (pop-up blockers).
  const win = typeof window !== 'undefined' ? window.open('', '_blank') : null;
  try {
    let dataUrl = a.data_url || null;
    if (!dataUrl && a.upload_id != null) {
      const data: any = await apiClient.request(`/investigation-uploads/${a.upload_id}`, { noQueue: true } as any);
      dataUrl = data?.upload?.file_data || null;
    }
    if (!dataUrl) throw new Error(a.file_url?.startsWith('blob:')
      ? 'This file was attached before attachments were saved properly and is no longer available.'
      : 'The file could not be found.');
    const blob = await (await fetch(dataUrl)).blob();
    const url = URL.createObjectURL(blob);
    if (win) win.location.href = url; else window.open(url, '_blank');
    setTimeout(() => URL.revokeObjectURL(url), 60_000);
  } catch (e) {
    win?.close();
    throw e;
  }
}
