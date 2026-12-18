/**
 * Files attached to a lab result are stored on the server (not a blob: link
 * that dies on reload); offline they wait on the device and go up later.
 */
import 'fake-indexeddb/auto';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { db } from '../db/database';
import { apiClient } from '../services/apiClient';
import { labService, mergeAttachments } from '../services/labService';
import { attachmentRefs, prepareLabAttachment, AttachmentTooLargeError, MAX_ATTACHMENT_BYTES } from '../services/labAttachments';

const pdf = (name = 'fbc.pdf', size = 64) => new File([new Uint8Array(size)], name, { type: 'application/pdf' });
const setOnline = (v: boolean) => Object.defineProperty(navigator, 'onLine', { value: v, configurable: true });

let request: ReturnType<typeof vi.spyOn>;
let uploads: any[];
let puts: any[];
let serverUp: boolean;

beforeEach(async () => {
  await db.lab_results.clear();
  setOnline(true);
  uploads = []; puts = []; serverUp = true;
  request = vi.spyOn(apiClient, 'request').mockImplementation(async (url: string, opts: any = {}) => {
    if (url === '/investigation-uploads' && opts.method === 'POST') {
      if (!serverUp) throw new Error('Network error');
      uploads.push(JSON.parse(opts.body));
      return { upload: { id: 500 + uploads.length } };
    }
    if (url.startsWith('/lab-orders/') && opts.method === 'PUT') { puts.push({ url, body: JSON.parse(opts.body) }); return {}; }
    return {};
  });
  vi.spyOn(labService as any, 'generateAIInterpretation').mockResolvedValue(undefined);
});
afterEach(() => { vi.restoreAllMocks(); });

describe('attaching a file to a result', () => {
  it('online: the file is uploaded and the result carries only a reference', async () => {
    const { attachments, waiting } = await labService.prepareAttachments([pdf()], 'Dr Test', { patient_id: '12', test_name: 'FBC' });
    expect(waiting).toBe(0);
    expect(uploads[0]).toMatchObject({ patient_id: 12, upload_type: 'result', file_name: 'fbc.pdf', test_name: 'Lab report — FBC' });
    expect(uploads[0].file_data).toMatch(/^data:application\/pdf;base64,/);
    expect(attachments[0]).toMatchObject({ upload_id: 501, data_url: null, file_name: 'fbc.pdf' });

    await labService.addLabResult({
      investigation_id: '7', patient_id: '12', test_id: 'FBC', result_value: '10', unit: '', reference_range: '',
      abnormal_flag: 'normal', lab_technician: 'Dr Test', result_date: new Date(), file_attachments: attachments,
    } as any);
    const sent = puts.find(p => p.url === '/lab-orders/7')!.body.results;
    expect(sent.file_attachments).toEqual([expect.objectContaining({ upload_id: 501, file_name: 'fbc.pdf' })]);
    expect(JSON.stringify(sent)).not.toContain('base64');
  });

  it('offline: the file stays on the device, then uploads and its reference is re-sent', async () => {
    serverUp = false;
    const { attachments, waiting } = await labService.prepareAttachments([pdf()], 'Dr Test', { patient_id: '12' });
    expect(waiting).toBe(1);
    expect(attachments[0].upload_id).toBeNull();
    expect(attachments[0].data_url).toMatch(/^data:/);
    await db.lab_results.put({ id: 'lab_result_1', investigation_id: '7', patient_id: '12', test_id: 'FBC', file_attachments: attachments } as any);

    serverUp = true;
    expect(await labService.uploadPendingAttachments()).toBe(1);
    const row: any = await db.lab_results.get('lab_result_1');
    expect(row.file_attachments[0]).toMatchObject({ upload_id: 501, data_url: null });
    const put = puts.find(p => p.url === '/lab-orders/7')!;
    expect(put.body.results[0]).toMatchObject({ id: 'lab_result_1', file_attachments: [expect.objectContaining({ upload_id: 501 })] });
    expect(JSON.stringify(put.body)).not.toContain('base64');
  });

  it('nothing pending: no requests at all', async () => {
    await db.lab_results.put({ id: 'x', investigation_id: '7', file_attachments: [{ id: 'a', upload_id: 9 }] } as any);
    expect(await labService.uploadPendingAttachments()).toBe(0);
    expect(request).not.toHaveBeenCalled();
  });

  it('a file over the limit is refused before anything is saved', async () => {
    await expect(prepareLabAttachment(pdf('big.pdf', MAX_ATTACHMENT_BYTES + 1), 'Dr Test')).rejects.toBeInstanceOf(AttachmentTooLargeError);
  });
});

describe('references and refreshing from the server', () => {
  it('only uploaded files leave the device, without the file itself', () => {
    expect(attachmentRefs([
      { id: 'a', upload_id: 3, data_url: null, file_name: 'a' } as any,
      { id: 'b', upload_id: null, data_url: 'data:x', file_name: 'b' } as any,
      { id: 'c', file_url: 'blob:dead', file_name: 'c' } as any,
    ])).toEqual([{ id: 'a', upload_id: 3, file_name: 'a' }]);
  });

  it('a refresh keeps files still waiting on this device', () => {
    const pending = { id: 'p', upload_id: null, data_url: 'data:x' } as any;
    const merged = mergeAttachments([pending, { id: 'a', upload_id: 3 } as any], [{ id: 'a', upload_id: 3 } as any]);
    expect(merged).toEqual([{ id: 'a', upload_id: 3 }, pending]);
    expect(mergeAttachments(undefined, undefined)).toBeUndefined();
  });
});
