/**
 * Clinician assistant reports: PDFs with a text layer are read on the device;
 * photographs and scanned PDF pages go through the device scan queue, and a
 * page the network could not read waits instead of being guessed at.
 */
import { describe, it, expect, vi, beforeEach } from 'vitest';
import type { ScanJob } from '../services/scanQueue';

const pdfPages: { current: Array<{ pageNumber: number; text: string; canvas?: any }> } = { current: [] };
vi.mock('../services/clinicianAssistant/pdfReader', () => ({
  readPdf: async () => ({ pages: pdfPages.current, hasTextLayer: pdfPages.current.some((p) => p.text) }),
}));

import { scanReports, readFromJob, REPORT_SCAN_TARGET, type QueueScan } from '../services/clinicianAssistant/scanPipeline';

const patient: any = { name: 'Test Patient', hospitalNumber: 'TST/0001', age: 40, sex: 'male', weightKg: null, heightCm: null, ward: '', consultant: '', diagnosis: '', clinicalDetails: '' };
const FBC = 'FULL BLOOD COUNT\nHaemoglobin 9.8 g/dL\nWBC 14.2 x10^9/L\nPlatelets 320 x10^9/L';
const UE = 'ELECTROLYTES UREA CREATININE\nSodium 131 mmol/L\nPotassium 5.9 mmol/L\nCreatinine 210 umol/L';

const job = (over: Partial<ScanJob> = {}): ScanJob => ({
  id: 'job1', status: 'ready', created_at: '', updated_at: '', target: REPORT_SCAN_TARGET, label: 'Diagnostic report',
  document_type: 'lab_report', handwriting: false, patient_key: 'tst/0001', patient_name: 'Test Patient', hospital_number: 'TST/0001',
  return_path: '/', page_refs: ['r1'], mime: 'image/jpeg', mode: 'text', page_texts: [FBC], attempts: 0, last_error: null,
  result: { text: FBC, structuredData: null, confidence: 0.9, aiProcessed: false, documentType: 'lab_report' } as any,
  meta: { fileName: 'fbc.jpg', mime: 'image/jpeg', layerTexts: [null] },
  ...over,
} as ScanJob);

let calls: any[];
const queueReady: QueueScan = async (input) => { calls.push(input); return { job: job({ page_texts: [FBC] }), ready: true }; };
const queueWaiting: QueueScan = async (input) => { calls.push(input); return { job: job({ id: 'jobW', status: 'queued', result: null, page_texts: [null] }), ready: false }; };

beforeEach(() => { calls = []; pdfPages.current = []; });

describe('photographs', () => {
  it('go through the scan queue as text, for this patient, and are parsed when read', async () => {
    const img = new File([new Uint8Array(8)], 'fbc.jpg', { type: 'image/jpeg' });
    const r = await scanReports([img], patient, queueReady);
    expect(calls).toHaveLength(1);
    expect(calls[0]).toMatchObject({ mode: 'text', target: REPORT_SCAN_TARGET, documentType: 'lab_report', patientContext: { hospitalNumber: 'TST/0001' } });
    expect(r.files[0]).toMatchObject({ status: 'done', scanJobId: 'job1', readMethod: 'ocr' });
    expect(r.extraction.analytes.length).toBeGreaterThan(0);
  });

  it('with no network: saved and waiting, no values invented', async () => {
    const img = new File([new Uint8Array(8)], 'fbc.jpg', { type: 'image/jpeg' });
    const r = await scanReports([img], patient, queueWaiting);
    expect(r.files[0]).toMatchObject({ status: 'waiting', scanJobId: 'jobW' });
    expect(r.extraction.analytes).toHaveLength(0);
  });
});

describe('PDFs', () => {
  it('a full text layer is read on the device; nothing is queued', async () => {
    pdfPages.current = [{ pageNumber: 1, text: UE }];
    const pdf = new File([new Uint8Array(8)], 'ue.pdf', { type: 'application/pdf' });
    const r = await scanReports([pdf], patient, queueReady);
    expect(calls).toHaveLength(0);
    expect(r.files[0]).toMatchObject({ status: 'done', readMethod: 'text-layer', confidence: 1 });
  });

  it('only the pages with no text layer are queued, and the text is put back in page order', () => {
    const r = readFromJob(job({ page_texts: [FBC], meta: { fileName: 'mixed.pdf', mime: 'application/pdf', layerTexts: [UE, null] } }), patient);
    expect(r.file).toMatchObject({ status: 'done', readMethod: 'mixed', pageCount: 2, scanJobId: 'job1' });
    expect(r.file.text!.indexOf('Sodium')).toBeLessThan(r.file.text!.indexOf('Haemoglobin'));
  });
});
