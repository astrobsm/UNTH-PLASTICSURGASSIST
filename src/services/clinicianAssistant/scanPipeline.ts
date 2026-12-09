/**
 * Scan several diagnostic reports and merge them into one analysable dataset.
 *
 * This is the path PocketClinician was built around: photograph or upload the
 * paper reports, read the values off them, and interpret everything together
 * rather than one report at a time. Cross-modality correlation is the point —
 * a raised white count means something different alongside a raised creatinine
 * than it does alone.
 *
 * PDFs ARE READ, NOT PHOTOGRAPHED. An electronically issued report carries a
 * real text layer, and reading it is exact where OCR of the same page is a
 * best guess. Only pages with no usable text layer are rasterised and passed
 * through OCR — which is what a scanned-to-PDF report is.
 *
 * PHOTOGRAPHS GO THROUGH THE APP'S SCAN QUEUE. Each photograph (and each PDF
 * page with no text layer) is saved on the device first, then read in the
 * cloud. When the network cannot read it now it waits, is read when the
 * connection returns, and is offered back (target REPORT_SCAN_TARGET) to add
 * to the analysis — never guessed at by a weaker on-device reader.
 * PocketClinician's own OCR layer was deliberately not ported; only the
 * PARSERS came across, and they take text, so they attach to whatever read it.
 */

import type { EnqueueInput, ScanJob } from '../scanQueue';
import type { QueuedScanOutcome } from '../../hooks/useQueuedScan';
import { readPdf } from './pdfReader';
import { classifyReport } from './parse/classify';
import { parseLabValues, resolvePercentages, parseDemographics } from './parse/labParser';
import { parseMicrobiology } from './parse/microParser';
import { parseEcg } from './parse/ecgParser';
import { emptyExtraction, type Extraction } from './engine/context';
import type { PatientContext, ScannedDocument } from './engine/types';

export type ScanStatus = 'queued' | 'reading' | 'parsing' | 'done' | 'failed' | 'waiting';

/** Scan-queue target for diagnostic reports read for the clinician assistant. */
export const REPORT_SCAN_TARGET = 'clinician_assistant_reports';

/** useQueuedScan().scan — saves on the device, then reads when the network allows. */
export type QueueScan = (input: EnqueueInput, opts?: { quiet?: boolean }) => Promise<QueuedScanOutcome | null>;

export interface ScannedFile {
  id: string;
  name: string;
  status: ScanStatus;
  /** 0-1 while OCR runs. */
  progress: number;
  /** What the classifier decided this page is. */
  kind?: string;
  /** How many values were read off it. */
  valueCount: number;
  confidence: number;
  error?: string;
  text?: string;
  /** Pages in the source document; 1 for a photograph. */
  pageCount?: number;
  /**
   * How the text was obtained. 'text-layer' means it was read exactly from the
   * PDF and carries no recognition error — worth showing, because it changes
   * how much the values need checking.
   */
  readMethod?: 'ocr' | 'text-layer' | 'mixed';
  /** The device scan job holding the photograph(s), when one was needed. */
  scanJobId?: string;
}

export interface ScanResult {
  extraction: Extraction;
  documents: ScannedDocument[];
  files: ScannedFile[];
  /** Demographics read off the reports, for confirming against the record. */
  demographics: ReturnType<typeof parseDemographics> | null;
}

const newId = () => `scan-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

/** Parse text read off a report, whatever modality the classifier says it is. */
function parseRead(
  entry: ScannedFile,
  text: string,
  mime: string,
  patient: PatientContext,
): { file: ScannedFile; extraction: Extraction; document: ScannedDocument | null } {
  const extraction = emptyExtraction();
  entry.text = text;
  entry.status = 'parsing';

  if (!text.trim()) {
    entry.status = 'failed';
    entry.error = 'No text could be read from this page';
    return { file: entry, extraction, document: null };
  }

  const classification = classifyReport(text);
  entry.kind = classification.primary;

  // Laboratory values. Percentages are held back and converted once the white
  // cell count is known — the engine's own routine does that, including
  // correcting a decimal point lost in recognition.
  const lab = parseLabValues(text, patient, entry.id, entry.confidence);
  extraction.analytes.push(...lab.analytes);
  extraction.observations.push(...lab.observations);
  const derived = resolvePercentages(lab, patient, entry.id, entry.confidence);
  extraction.analytes.push(...derived);

  // Microbiology and ECG report text are separate structures, not analytes.
  const micro = parseMicrobiology(text);
  if (micro) extraction.micro.push(micro);

  const ecg = parseEcg(text);
  if (ecg) extraction.ecg.push(ecg);

  entry.valueCount =
    extraction.analytes.length + extraction.micro.length + extraction.ecg.length;
  entry.status = 'done';

  const document: ScannedDocument = {
    id: entry.id,
    fileName: entry.name,
    mime,
    pageCount: entry.pageCount ?? 1,
    rawText: text,
    meanConfidence: entry.confidence,
    detectedModules: classification.modules,
    addedAt: new Date().toISOString(),
    status: 'done',
  };

  return { file: entry, extraction, document };
}

const canvasBlob = (c: HTMLCanvasElement) =>
  new Promise<Blob>((resolve, reject) => c.toBlob((b) => (b ? resolve(b) : reject(new Error('Could not capture the PDF page'))), 'image/jpeg', 0.9));

/**
 * A report read by the scan queue, parsed. Used both when it was read at once
 * and when it was read later and offered back for review.
 *
 * `meta.layerTexts` holds, per page of the source, the PDF text-layer text or
 * null for a page that had to be read from its image; the job's page_texts
 * fill the nulls in order.
 */
export function readFromJob(job: ScanJob, patient: PatientContext): { file: ScannedFile; extraction: Extraction; document: ScannedDocument | null } {
  const layer: (string | null)[] = Array.isArray(job.meta?.layerTexts) ? job.meta!.layerTexts : [null];
  const read = job.page_texts?.length ? job.page_texts : [job.result?.text ?? ''];
  let k = 0;
  const parts = layer.map((t) => (t != null ? t : (read[k++] ?? '')));
  const ocrPages = layer.filter((t) => t == null).length;
  const entry: ScannedFile = {
    id: `scan-${job.id}`,
    name: job.meta?.fileName || job.label,
    status: 'reading',
    progress: 1,
    valueCount: 0,
    confidence: job.result?.confidence ?? 0,
    pageCount: layer.length,
    readMethod: ocrPages === layer.length ? 'ocr' : 'mixed',
    scanJobId: job.id,
  };
  return parseRead(entry, parts.join('\n\n'), job.meta?.mime || job.mime || 'image/*', patient);
}

/**
 * Read one file and parse whatever modality it turns out to be.
 *
 * The classifier decides; the caller does not have to tell us what a page is.
 * A clinician handed a stack of reports should not have to sort them first.
 */
async function readOne(
  file: File,
  patient: PatientContext,
  queueScan: QueueScan,
  onProgress: (p: number) => void
): Promise<{ file: ScannedFile; extraction: Extraction; document: ScannedDocument | null }> {
  const entry: ScannedFile = {
    id: newId(),
    name: file.name,
    status: 'reading',
    progress: 0,
    valueCount: 0,
    confidence: 0,
  };
  const mime = file.type || 'image/*';

  try {
    const isPdf = file.type === 'application/pdf' || /\.pdf$/i.test(file.name);
    let layerTexts: (string | null)[] = [null];
    let sources: Blob[] = [file];

    if (isPdf) {
      // Text layer first, on this device. Pages that have one need no
      // recognition and no network, and their values are exact.
      const { pages } = await readPdf(file, (done, total) => {
        entry.progress = total ? done / total : 0;
        onProgress(entry.progress);
      });
      entry.pageCount = pages.length;
      layerTexts = pages.map((pg) => (pg.text ? pg.text : pg.canvas ? null : ''));
      const scanned = pages.filter((pg) => !pg.text && pg.canvas);
      if (scanned.length === 0) {
        entry.readMethod = 'text-layer';
        entry.confidence = 1;
        return parseRead(entry, layerTexts.join('\n\n'), mime, patient);
      }
      // No text layer: these pages are scans inside a PDF wrapper.
      sources = await Promise.all(scanned.map((pg) => canvasBlob(pg.canvas!)));
    }

    const out = await queueScan({
      sources, mode: 'text', target: REPORT_SCAN_TARGET,
      label: `Diagnostic report — ${file.name}`, documentType: 'lab_report', handwriting: false,
      patientContext: { name: patient.name, hospitalNumber: patient.hospitalNumber },
      meta: { fileName: file.name, mime, layerTexts },
    }, { quiet: true });

    if (!out) {
      entry.status = 'failed';
      entry.error = 'Could not be saved on this device';
      return { file: entry, extraction: emptyExtraction(), document: null };
    }
    entry.scanJobId = out.job.id;
    if (out.ready) {
      const r = readFromJob(out.job, patient);
      r.file.id = entry.id;
      if (r.document) r.document.id = entry.id;
      return r;
    }
    if (out.job.status === 'failed') {
      entry.status = 'failed';
      entry.error = out.job.last_error || 'Could not read this page';
    } else {
      entry.status = 'waiting';
    }
    return { file: entry, extraction: emptyExtraction(), document: null };
  } catch (err: any) {
    entry.status = 'failed';
    entry.error = err?.message || 'Could not read this page';
    return { file: entry, extraction: emptyExtraction(), document: null };
  }
}

/**
 * Read a batch of reports and merge them.
 *
 * Sequential, not parallel: each page is saved on the device and read in
 * turn, so a dropped network costs only the page in hand, and a ward tablet
 * stays responsive.
 *
 * A page that fails is reported and skipped — one unreadable photograph must
 * not discard the four that read cleanly.
 */
export async function scanReports(
  files: File[],
  patient: PatientContext,
  queueScan: QueueScan,
  onUpdate?: (files: ScannedFile[]) => void
): Promise<ScanResult> {
  const merged = emptyExtraction();
  const documents: ScannedDocument[] = [];
  const entries: ScannedFile[] = files.map(f => ({
    id: newId(),
    name: f.name,
    status: 'queued' as ScanStatus,
    progress: 0,
    valueCount: 0,
    confidence: 0,
  }));
  onUpdate?.([...entries]);

  let demographics: ScanResult['demographics'] = null;

  for (let i = 0; i < files.length; i++) {
    const { file, extraction, document } = await readOne(files[i], patient, queueScan, () => {
      entries[i] = { ...entries[i], status: 'reading' };
      onUpdate?.([...entries]);
    });

    entries[i] = file;
    onUpdate?.([...entries]);

    merged.analytes.push(...extraction.analytes);
    merged.observations.push(...extraction.observations);
    merged.micro.push(...extraction.micro);
    merged.ecg.push(...extraction.ecg);
    if (document) documents.push(document);

    // Demographics from the first page that carries them, for the clinician to
    // check against the selected patient — a report belonging to someone else
    // is the failure that matters most here.
    if (!demographics && file.text) {
      const d = parseDemographics(file.text);
      if (d && (d.name || d.hospitalNumber)) demographics = d;
    }
  }

  return { extraction: merged, documents, files: entries, demographics };
}

/**
 * Does the scanned paperwork appear to belong to the selected patient?
 *
 * Returns null when there is nothing to compare. A mismatch is surfaced, never
 * acted on automatically: names are transcribed inconsistently and OCR misreads,
 * so this prompts a human check rather than blocking the analysis.
 */
export function identityWarning(
  scanned: ScanResult['demographics'],
  patient: PatientContext
): string | null {
  if (!scanned) return null;

  const norm = (s: unknown) => String(s || '').toLowerCase().replace(/[^a-z0-9]/g, '');

  const scannedNo = norm(scanned.hospitalNumber);
  const patientNo = norm(patient.hospitalNumber);
  if (scannedNo && patientNo && scannedNo !== patientNo) {
    return `The report carries hospital number "${scanned.hospitalNumber}" but the selected patient is "${patient.hospitalNumber}". Confirm these are the same person before using this analysis.`;
  }

  const scannedName = norm(scanned.name);
  const patientName = norm(patient.name);
  if (scannedName && patientName) {
    // Surnames survive transcription better than full names, so compare tokens
    // rather than the whole string.
    const tokens = String(scanned.name || '').toLowerCase().split(/\s+/).filter(t => t.length > 2);
    const anyMatch = tokens.some(t => patientName.includes(t.replace(/[^a-z0-9]/g, '')));
    if (!anyMatch) {
      return `The report is in the name "${scanned.name}" but the selected patient is "${patient.name}". Confirm these are the same person.`;
    }
  }

  return null;
}
