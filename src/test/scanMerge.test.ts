/**
 * Several documents scanned for one encounter are each read into fields,
 * then aligned into one set for a single review.
 */
import 'fake-indexeddb/auto';
import { describe, it, expect, beforeEach, vi, afterEach } from 'vitest';
import { db } from '../db/database';
import { ocrService, ScanDeferredError } from '../services/ocrService';
import { apiClient } from '../services/apiClient';
import { enqueueScan, readScan, scanSources } from '../services/scanQueue';
import { mergeScannedFields } from '../services/scanMerge';

vi.mock('../services/woundImageSync', () => ({ syncPendingWoundImages: async () => ({ uploaded: 0, failed: 0 }) }));

describe('mergeScannedFields', () => {
  it('returns a single document unchanged and nothing for none', () => {
    expect(mergeScannedFields([])).toBeNull();
    expect(mergeScannedFields([null, undefined])).toBeNull();
    const one = { subjective: 'pain' };
    expect(mergeScannedFields([one])).toBe(one);
  });

  it('keeps every distinct text entry in document order, repeats once', () => {
    const out = mergeScannedFields([
      { subjective: 'Pain at graft site', plan: 'Dressing change day 5' },
      { subjective: 'pain at  graft site', plan: 'Review culture result' },
    ])!;
    expect(out.subjective).toBe('Pain at graft site');
    expect(out.plan).toBe('Dressing change day 5\nReview culture result');
  });

  it('joins lists and drops exact repeats', () => {
    const out = mergeScannedFields([
      { medications: [{ name: 'Ceftriaxone', dose: '1 g' }], diagnoses: ['Burn 20% TBSA'] },
      { medications: [{ name: 'Ceftriaxone', dose: '1 g' }, { name: 'Paracetamol', dose: '1 g' }], diagnoses: ['Burn 20% TBSA', 'Anaemia'] },
    ])!;
    expect(out.medications).toEqual([{ name: 'Ceftriaxone', dose: '1 g' }, { name: 'Paracetamol', dose: '1 g' }]);
    expect(out.diagnoses).toEqual(['Burn 20% TBSA', 'Anaemia']);
  });

  it('vitals: first value wins, and a document that disagrees is kept as its own reading', () => {
    const out = mergeScannedFields([
      { vitals: { pulse: 88, temperature: 37.2 } },
      { vitals: { pulse: 110, spo2: 97 } },
      { vitals: { pulse: 88 } },
    ])!;
    expect(out.vitals).toEqual({ pulse: 88, temperature: 37.2, spo2: 97 });
    expect(out.vital_signs_series).toEqual([{ pulse: 110, spo2: 97, notes: 'Document 2' }]);
  });
});

const page = () => new Blob([new Uint8Array(64)], { type: 'image/jpeg' });
const read = (structuredData: any, text = 'x') =>
  ({ text, confidence: 0.8, words: [], processingTime: 1, documentType: 'clinical_note', structuredData, aiConfidence: 0.9, aiProcessed: true }) as any;
const setOnline = (v: boolean) => Object.defineProperty(navigator, 'onLine', { value: v, configurable: true });
const input = () => ({
  sources: [page(), page()], mode: 'merge' as const, target: 'progress_note', label: '2 documents',
  documentType: 'clinical_note' as const, patientContext: { name: 'Test Patient', hospitalNumber: 'TST/0001' }, returnPath: '/patients/7',
});

describe("scan queue 'merge' mode", () => {
  beforeEach(async () => {
    await db.table('scan_jobs').clear();
    await db.table('wound_images').clear();
    setOnline(true);
    vi.spyOn(apiClient, 'saveOrQueue').mockResolvedValue({} as any);
  });
  afterEach(() => { vi.restoreAllMocks(); });

  it('reads every document into fields and aligns them into one result', async () => {
    const ai = vi.spyOn(ocrService, 'processDocumentWithAI')
      .mockResolvedValueOnce(read({ subjective: 'Itching' }, 'page one'))
      .mockResolvedValueOnce(read({ plan: 'Pressure garment' }, 'page two'));
    const job = await enqueueScan(input());
    expect(job.mode).toBe('merge');
    expect(job.page_results).toEqual([null, null]);
    const out = await readScan(job.id);
    expect(ai).toHaveBeenCalledTimes(2);
    expect(out.status).toBe('ready');
    expect(out.result?.structuredData).toEqual({ subjective: 'Itching', plan: 'Pressure garment' });
    expect(out.result?.text).toBe('--- Document 1 ---\npage one\n\n--- Document 2 ---\npage two');
    expect(out.result?.aiProcessed).toBe(true);
  });

  it('a network drop part-way keeps the documents already read', async () => {
    const ai = vi.spyOn(ocrService, 'processDocumentWithAI')
      .mockResolvedValueOnce(read({ subjective: 'Itching' }))
      .mockRejectedValueOnce(new ScanDeferredError('timeout'));
    const job = await enqueueScan(input());
    const first = await readScan(job.id);
    expect(first.status).toBe('queued');
    expect(first.page_results?.[0]?.structuredData).toEqual({ subjective: 'Itching' });
    expect(first.page_results?.[1]).toBeNull();

    ai.mockResolvedValueOnce(read({ plan: 'Pressure garment' }));
    const second = await readScan(job.id);
    expect(ai).toHaveBeenCalledTimes(3); // the first document was not read again
    expect(second.status).toBe('ready');
    expect(second.result?.structuredData).toEqual({ subjective: 'Itching', plan: 'Pressure garment' });
  });
});

describe('scanSources (what each scan button passes on)', () => {
  const f = (n: string) => new File([new Uint8Array(4)], n, { type: 'image/jpeg' });
  it('nothing picked: nothing to scan', () => {
    expect(scanSources(null)).toBeNull();
    expect(scanSources([])).toBeNull();
  });
  it('one file is read the ordinary way', () => {
    const a = f('a.jpg');
    expect(scanSources([a])).toEqual({ source: a });
  });
  it('several files: aligned form fields by default, or one text', () => {
    const a = f('a.jpg'); const b = f('b.jpg');
    expect(scanSources([a, b])).toEqual({ sources: [a, b], mode: 'merge' });
    expect(scanSources([a, b], 'text')).toEqual({ sources: [a, b], mode: 'text' });
  });
});
