/**
 * Scanned documents are saved on the device first, read when the network
 * allows, and confirmed before anything reaches the record.
 */
import 'fake-indexeddb/auto';
import { describe, it, expect, beforeEach, vi, afterEach } from 'vitest';
import { db } from '../db/database';
import { ocrService, ScanDeferredError, isTransientError } from '../services/ocrService';
import { apiClient } from '../services/apiClient';
import {
  enqueueScan, readScan, processPendingScans, markScanApplied, discardScan, retryScan,
  getScanJob, listScanJobs, onScanReady, patientKeyOf, combinePages, updateScanMeta,
} from '../services/scanQueue';
import { nextStatus } from '../../api/scan-documents.js';

vi.mock('../services/woundImageSync', () => ({ syncPendingWoundImages: async () => ({ uploaded: 0, failed: 0 }) }));

const page = () => new Blob([new Uint8Array(64)], { type: 'image/jpeg' });
const input = (over = {}) => ({
  source: page(), target: 'vitals_chart', label: 'Vital signs chart', documentType: 'vital_signs_chart' as const,
  patientContext: { name: 'Test Patient', hospitalNumber: 'TST/0001' }, returnPath: '/patients/7', ...over,
});
const READ = { text: 'T 37.2 P 88', confidence: 0.9, words: [], processingTime: 10, documentType: 'vital_signs_chart', structuredData: { vital_signs_series: [{ pulse: 88 }] }, aiConfidence: 0.85, aiProcessed: true };
const setOnline = (v: boolean) => Object.defineProperty(navigator, 'onLine', { value: v, configurable: true });

let mirror: ReturnType<typeof vi.spyOn>;
beforeEach(async () => {
  await db.table('scan_jobs').clear();
  await db.table('wound_images').clear();
  setOnline(true);
  mirror = vi.spyOn(apiClient, 'saveOrQueue').mockResolvedValue({} as any);
});
afterEach(() => { vi.restoreAllMocks(); });

describe('capture', () => {
  it('saves the page and the job on the device before any reading', async () => {
    const read = vi.spyOn(ocrService, 'processDocumentWithAI');
    const job = await enqueueScan(input());
    expect(job.status).toBe('queued');
    expect(job.patient_key).toBe('tst/0001');
    const pages = await db.table('wound_images').toArray();
    expect(pages).toHaveLength(1);
    expect(pages[0]).toMatchObject({ ref: job.page_refs[0], kind: 'scan' });
    expect(read).not.toHaveBeenCalled();
    expect(mirror).toHaveBeenCalledWith('/scan-documents', expect.objectContaining({ id: job.id, status: 'queued', hospital_number: 'TST/0001' }));
  });

  it('patient key prefers the hospital number', () => {
    expect(patientKeyOf({ hospitalNumber: ' UN/1 ', name: 'A' })).toBe('un/1');
    expect(patientKeyOf({ name: 'Ada Obi' })).toBe('ada obi');
  });
});

describe('reading', () => {
  it('offline: not attempted, stays queued', async () => {
    const read = vi.spyOn(ocrService, 'processDocumentWithAI');
    const job = await enqueueScan(input());
    setOnline(false);
    expect((await readScan(job.id)).status).toBe('queued');
    expect(read).not.toHaveBeenCalled();
  });

  it('asks the reader to wait for the network rather than read on the device', async () => {
    const read = vi.spyOn(ocrService, 'processDocumentWithAI').mockResolvedValue(READ as any);
    const job = await enqueueScan(input());
    await readScan(job.id);
    expect(read.mock.calls[0][4]).toMatchObject({ requireCloud: true });
  });

  it('network failure: stays queued with the reason; read later when the network returns, and announced', async () => {
    const read = vi.spyOn(ocrService, 'processDocumentWithAI').mockRejectedValueOnce(new ScanDeferredError('timeout'));
    const job = await enqueueScan(input());
    const first = await readScan(job.id);
    expect(first.status).toBe('queued');
    expect(first.last_error).toBe('timeout');

    read.mockResolvedValue(READ as any);
    const announced = vi.fn();
    const off = onScanReady(announced);
    expect(await processPendingScans()).toBe(1);
    off();
    const done = (await getScanJob(job.id))!;
    expect(done.status).toBe('ready');
    expect(done.result?.structuredData).toEqual(READ.structuredData);
    expect(announced).toHaveBeenCalledWith(expect.objectContaining({ id: job.id }));
    expect(mirror).toHaveBeenLastCalledWith('/scan-documents', expect.objectContaining({ status: 'ready', fields: READ.structuredData }));
  });

  it('repeated non-network failures end as failed; retry puts it back', async () => {
    vi.spyOn(ocrService, 'processDocumentWithAI').mockRejectedValue(new Error('unreadable'));
    const job = await enqueueScan(input());
    for (let i = 0; i < 6; i++) await readScan(job.id);
    expect((await getScanJob(job.id))!.status).toBe('failed');
    setOnline(false); // keep retry's background read from running into the next test
    await retryScan(job.id);
    expect((await getScanJob(job.id))!).toMatchObject({ status: 'queued', attempts: 0, last_error: null });
  });

  it('the same job is not read twice at once', async () => {
    let release!: (v: any) => void;
    const read = vi.spyOn(ocrService, 'processDocumentWithAI').mockReturnValue(new Promise((r) => { release = r; }) as any);
    const job = await enqueueScan(input());
    const a = readScan(job.id);
    const b = readScan(job.id);
    await new Promise((r) => setTimeout(r, 0));
    release(READ);
    await Promise.all([a, b]);
    expect(read).toHaveBeenCalledTimes(1);
  });
});

describe('several pages, read as text', () => {
  const ocr = (text: string) => ({ text, confidence: 0.9, words: [], processingTime: 1 });

  it('keeps every page, reads them in order, and joins the text', async () => {
    const read = vi.spyOn(ocrService, 'extractText')
      .mockResolvedValueOnce(ocr('first page') as any)
      .mockResolvedValueOnce(ocr('second page') as any);
    const job = await enqueueScan({ ...input(), source: undefined, sources: [page(), page()], meta: { pageIds: ['a', 'b'] } });
    expect(job.mode).toBe('text');
    expect(job.page_refs).toHaveLength(2);
    expect(await db.table('wound_images').count()).toBe(2);
    const out = await readScan(job.id);
    expect(out.status).toBe('ready');
    expect(out.page_texts).toEqual(['first page', 'second page']);
    expect(out.result?.text).toBe('--- Page 1 ---\nfirst page\n\n--- Page 2 ---\nsecond page');
    expect(out.meta).toEqual({ pageIds: ['a', 'b'] });
    expect(read.mock.calls[0][3]).toEqual({ requireCloud: true });
  });

  it('a network drop part-way keeps the pages already read; only the rest are read later', async () => {
    const read = vi.spyOn(ocrService, 'extractText')
      .mockResolvedValueOnce(ocr('first page') as any)
      .mockRejectedValueOnce(new ScanDeferredError('timeout'));
    const job = await enqueueScan({ ...input(), source: undefined, sources: [page(), page()] });
    const first = await readScan(job.id);
    expect(first.status).toBe('queued');
    expect(first.page_texts).toEqual(['first page', null]);

    read.mockResolvedValueOnce(ocr('second page') as any);
    const second = await readScan(job.id);
    expect(second.status).toBe('ready');
    expect(read).toHaveBeenCalledTimes(3); // page 1 once, page 2 twice
    expect(second.result?.text).toContain('second page');
  });

  it('one page in text mode has no page header', () => {
    expect(combinePages(['  only  '])).toBe('only');
  });

  it('a form can note where the page went (e.g. its attachment)', async () => {
    const job = await enqueueScan({ ...input(), meta: { consultId: 4 } });
    await updateScanMeta(job.id, { attachmentId: 9 });
    expect((await getScanJob(job.id))!.meta).toEqual({ consultId: 4, attachmentId: 9 });
  });
});

describe('extractText for the queue (requireCloud)', () => {
  it('offline: deferred, no local OCR', async () => {
    setOnline(false);
    await expect(ocrService.extractText(page(), 'general', undefined, { requireCloud: true })).rejects.toBeInstanceOf(ScanDeferredError);
  });
  it('network failure: deferred', async () => {
    vi.spyOn(apiClient, 'request').mockRejectedValue(new TypeError('Failed to fetch'));
    await expect(ocrService.extractText('data:image/png;base64,AAAA', 'general', undefined, { requireCloud: true })).rejects.toBeInstanceOf(ScanDeferredError);
  });
  it('read but empty: a real answer, not a reason to wait', async () => {
    vi.spyOn(apiClient, 'request').mockResolvedValue({ success: true, raw_text: '' } as any);
    const err: any = await ocrService.extractText('data:image/png;base64,AAAA', 'general', undefined, { requireCloud: true }).catch((e) => e);
    expect(err).not.toBeInstanceOf(ScanDeferredError);
    expect(err.status).toBe(422);
  });
});

describe('confirmation', () => {
  it('applied and discarded jobs leave the waiting lists', async () => {
    vi.spyOn(ocrService, 'processDocumentWithAI').mockResolvedValue(READ as any);
    const a = await enqueueScan(input());
    const b = await enqueueScan(input());
    await readScan(a.id);
    await markScanApplied(a.id, 'Dr Test');
    await discardScan(b.id);
    expect(await listScanJobs({ statuses: ['queued', 'reading', 'ready', 'failed'] })).toHaveLength(0);
    expect((await getScanJob(a.id))!).toMatchObject({ status: 'applied', applied_by: 'Dr Test' });
  });
});

describe('server status order (api/scan-documents)', () => {
  it('never moves backwards; confirmed and discarded are final; failed may be retried', () => {
    expect(nextStatus(undefined, 'queued')).toBe('queued');
    expect(nextStatus('ready', 'queued')).toBe('ready');
    expect(nextStatus('applied', 'ready')).toBe('applied');
    expect(nextStatus('discarded', 'ready')).toBe('discarded');
    expect(nextStatus('queued', 'ready')).toBe('ready');
    expect(nextStatus('failed', 'queued')).toBe('queued');
  });
});

describe('isTransientError', () => {
  it('network errors and server errors wait; client errors do not', () => {
    expect(isTransientError(new TypeError('Failed to fetch'))).toBe(true);
    expect(isTransientError({ status: 503 })).toBe(true);
    expect(isTransientError({ status: 429 })).toBe(true);
    expect(isTransientError({ status: 400 })).toBe(false);
    expect(isTransientError({ status: 413 })).toBe(false);
  });
});
