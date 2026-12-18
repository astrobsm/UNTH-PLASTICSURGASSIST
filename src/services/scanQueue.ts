/**
 * Scanned documents: saved on the device first, read when the network allows,
 * confirmed by the clinician before anything is stored in the record.
 *
 * 1. The page is written to IndexedDB (a wound_images row of kind 'scan') and a
 *    scan job is created — before any network call, so a scan taken on a ward
 *    with no signal is never lost.
 * 2. The page is read by the cloud reader. If the network is down or too slow
 *    the job waits ('queued') and is read automatically when the network
 *    returns (app start, the 'online' event, every two minutes).
 * 3. A read job is 'ready'. The clinician is told, reviews the extracted
 *    fields in the form it came from, and applies them ('applied'). Nothing
 *    reaches the record until then.
 *
 * Every job is mirrored to the server (/api/scan-documents) and its pages are
 * uploaded with the wound images, so another device can open the scan and
 * check what was read against the page.
 */
import { db } from '../db/database';
import { apiClient } from './apiClient';
import { ocrService, ScanDeferredError, type AIEnhancedOCRResult, type DocumentType, type OCRProgress } from './ocrService';
import { putLocalImage } from './woundImageStore';
import { syncPendingWoundImages } from './woundImageSync';
import { mergeScannedFields } from './scanMerge';

export type ScanStatus = 'queued' | 'reading' | 'ready' | 'applied' | 'discarded' | 'failed';

export interface ScanResult {
  text: string;
  structuredData: any;
  confidence: number;
  aiConfidence?: number;
  aiProcessed?: boolean;
  documentType: DocumentType;
}

export interface ScanJob {
  id: string;
  status: ScanStatus;
  created_at: string;
  updated_at: string;
  /** Which form the scan fills: the modal's targetForm, or e.g. 'vitals_chart'. */
  target: string;
  /** Plain-language name of what was scanned, for lists and notices. */
  label: string;
  document_type: DocumentType;
  handwriting: boolean;
  /** Hospital number, else name — lower-cased; matches a scan to the patient on screen. */
  patient_key: string;
  patient_name?: string | null;
  hospital_number?: string | null;
  patient_context?: { name?: string; hospitalNumber?: string; ward?: string; diagnosis?: string };
  /** Where the scan was taken, so "open" can go back to the form. */
  return_path: string;
  page_refs: string[];
  mime: string;
  /**
   * 'structured' (default): the AI reads the first page into form fields.
   * 'text': every page is read as plain text, page by page; pages already
   * read are kept when the network drops part-way.
   * 'merge': every page is a separate document read into form fields; the
   * fields are then aligned into one set for a single review. Pages already
   * read are kept when the network drops part-way.
   */
  mode?: 'structured' | 'text' | 'merge';
  /** Text read so far, one entry per page ('text' mode). */
  page_texts?: (string | null)[];
  /** Each page's own reading so far ('merge' mode). */
  page_results?: (ScanResult | null)[];
  /** What the form that took the scan needs to apply it later (e.g. which field). */
  meta?: Record<string, any>;
  created_by?: string | null;
  attempts: number;
  last_error?: string | null;
  result?: ScanResult | null;
  applied_by?: string | null;
  applied_at?: string | null;
}

const MAX_ATTEMPTS = 6;
const table = () => db.table<ScanJob, string>('scan_jobs');

// ── Change notification (lists re-read on any change) ───────────────────────
type Listener = () => void;
const listeners = new Set<Listener>();
export function onScanJobsChanged(l: Listener): () => void { listeners.add(l); return () => listeners.delete(l); }
const changed = () => listeners.forEach((l) => { try { l(); } catch { /* listener */ } });

type ReadyListener = (job: ScanJob) => void;
const readyListeners = new Set<ReadyListener>();
/** Told when a job finishes reading in the background (not when the clinician is watching it). */
export function onScanReady(l: ReadyListener): () => void { readyListeners.add(l); return () => readyListeners.delete(l); }

/** Tell the app a scan is ready to confirm (e.g. it finished after its dialog was closed). */
export function announceScanReady(job: ScanJob): void {
  readyListeners.forEach((l) => { try { l(job); } catch { /* listener */ } });
}

export function patientKeyOf(ctx?: { hospitalNumber?: string | null; name?: string | null } | null): string {
  return String(ctx?.hospitalNumber || ctx?.name || '').trim().toLowerCase();
}

function mintId(): string {
  return typeof crypto !== 'undefined' && 'randomUUID' in crypto
    ? crypto.randomUUID()
    : `scan_${Date.now().toString(36)}_${Math.floor(Math.random() * 1e9).toString(36)}`;
}

async function toBlob(source: Blob | string): Promise<Blob> {
  if (typeof source !== 'string') return source;
  const res = await fetch(source); // data: URL
  return res.blob();
}

async function sizeOf(blob: Blob): Promise<{ width: number; height: number }> {
  if (typeof createImageBitmap !== 'function' || !blob.type.startsWith('image/')) return { width: 0, height: 0 };
  try {
    const b = await createImageBitmap(blob);
    const out = { width: b.width, height: b.height };
    b.close?.();
    return out;
  } catch {
    return { width: 0, height: 0 };
  }
}

async function save(job: ScanJob): Promise<ScanJob> {
  job.updated_at = new Date().toISOString();
  await table().put(job);
  changed();
  return job;
}

export async function getScanJob(id: string): Promise<ScanJob | undefined> {
  return table().get(id);
}

export async function listScanJobs(filter: { statuses?: ScanStatus[]; target?: string; patientKey?: string; returnPath?: string } = {}): Promise<ScanJob[]> {
  const all = await table().toArray().catch(() => [] as ScanJob[]);
  return all
    .filter((j) => !filter.statuses || filter.statuses.includes(j.status))
    .filter((j) => !filter.target || j.target === filter.target)
    .filter((j) => !filter.patientKey || j.patient_key === filter.patientKey)
    .filter((j) => !filter.returnPath || j.return_path === filter.returnPath)
    .sort((a, b) => b.created_at.localeCompare(a.created_at));
}

/** The page images of a job, from this device. */
export async function scanPageBlob(ref: string): Promise<Blob | null> {
  const row: any = await db.table('wound_images').where('ref').equals(ref).first().catch(() => null);
  return row?.blob ?? null;
}

// ── Server mirror ──────────────────────────────────────────────────────────
function serverRecord(job: ScanJob) {
  return {
    id: job.id,
    status: job.status,
    target: job.target,
    label: job.label,
    document_type: job.document_type,
    patient_name: job.patient_name ?? null,
    hospital_number: job.hospital_number ?? null,
    page_refs: job.page_refs,
    fields: job.result?.structuredData ?? null,
    raw_text: job.result?.text ? job.result.text.slice(0, 20000) : null,
    confidence: job.result?.confidence ?? null,
    last_error: job.last_error ?? null,
    applied_by: job.applied_by ?? null,
    applied_at: job.applied_at ?? null,
    created_at: job.created_at,
  };
}

/** Mirror the job to the server; queued by the API client when offline. Never throws. */
async function mirror(job: ScanJob): Promise<void> {
  try { await apiClient.saveOrQueue('/scan-documents', serverRecord(job)); } catch { /* refused: kept locally */ }
}

// ── Capture ────────────────────────────────────────────────────────────────
export interface EnqueueInput {
  /** One page… */
  source?: Blob | string;
  /** …or several, in order. */
  sources?: (Blob | string)[];
  mode?: 'structured' | 'text' | 'merge';
  meta?: Record<string, any>;
  target: string;
  label: string;
  documentType: DocumentType;
  handwriting?: boolean;
  patientContext?: ScanJob['patient_context'];
  returnPath?: string;
  createdBy?: string | null;
}

/**
 * The files a user picked, as enqueue input: one file is read the ordinary
 * way; several become one job read page by page — 'merge' (each read into
 * fields, then aligned) for form fills, or 'text' for plain text.
 */
export function scanSources(
  files: FileList | (Blob | string)[] | null | undefined,
  several: 'merge' | 'text' = 'merge',
): Pick<EnqueueInput, 'source' | 'sources' | 'mode'> | null {
  const list = Array.from((files || []) as ArrayLike<Blob | string>).filter(Boolean);
  if (list.length === 0) return null;
  if (list.length === 1) return { source: list[0] };
  return { sources: list, mode: several };
}

/** Save the page on this device and create its job. No network is used. */
export async function enqueueScan(input: EnqueueInput): Promise<ScanJob> {
  const sources = input.sources?.length ? input.sources : input.source != null ? [input.source] : [];
  if (sources.length === 0) throw new Error('Nothing to scan');
  const refs: string[] = [];
  let mime = 'image/jpeg';
  for (let i = 0; i < sources.length; i++) {
    const blob = await toBlob(sources[i]);
    if (i === 0) mime = blob.type || mime;
    const { width, height } = await sizeOf(blob);
    const caption = sources.length > 1 ? `${input.label} — page ${i + 1} of ${sources.length}` : input.label;
    refs.push(await putLocalImage({ blob, kind: 'scan', width, height, caption, takenBy: input.createdBy ?? undefined } as any));
  }
  const now = new Date().toISOString();
  const mode = input.mode ?? (refs.length > 1 ? 'text' : 'structured');
  const job: ScanJob = {
    id: mintId(),
    status: 'queued',
    created_at: now,
    updated_at: now,
    target: input.target,
    label: input.label,
    document_type: input.documentType,
    handwriting: input.handwriting ?? true,
    patient_key: patientKeyOf(input.patientContext),
    patient_name: input.patientContext?.name ?? null,
    hospital_number: input.patientContext?.hospitalNumber ?? null,
    patient_context: input.patientContext,
    return_path: input.returnPath ?? (typeof location !== 'undefined' ? location.pathname + location.search : '/'),
    page_refs: refs,
    mime,
    mode,
    page_texts: mode === 'text' ? refs.map(() => null) : undefined,
    page_results: mode === 'merge' ? refs.map(() => null) : undefined,
    meta: input.meta,
    created_by: input.createdBy ?? null,
    attempts: 0,
    last_error: null,
    result: null,
  };
  await save(job);
  void mirror(job);
  if (typeof navigator === 'undefined' || navigator.onLine !== false) void syncPendingWoundImages().catch(() => {});
  return job;
}

// ── Reading ────────────────────────────────────────────────────────────────
/** Pages read as text, joined with a header per page when there is more than one. */
export function combinePages(texts: string[]): string {
  if (texts.length <= 1) return (texts[0] || '').trim();
  return texts.map((t, i) => `--- Page ${i + 1} ---\n${(t || '').trim()}`).join('\n\n');
}

const inFlight = new Map<string, Promise<ScanJob>>();

/**
 * Read a job's page with the cloud reader. Resolves with the job: 'ready' when
 * read, still 'queued' when the network did not allow it, 'failed' after
 * repeated non-network failures.
 */
export function readScan(id: string, onProgress?: (p: OCRProgress) => void, opts: { background?: boolean } = {}): Promise<ScanJob> {
  const running = inFlight.get(id);
  if (running) return running;
  const p = (async () => {
    let job = await getScanJob(id);
    if (!job) throw new Error('Scan not found');
    if (job.status !== 'queued' && job.status !== 'reading') return job;
    if (typeof navigator !== 'undefined' && navigator.onLine === false) return job;

    const blobs: Blob[] = [];
    for (const ref of (job.mode === 'text' || job.mode === 'merge' ? job.page_refs : job.page_refs.slice(0, 1))) {
      const b = await scanPageBlob(ref);
      if (!b) {
        job.status = 'failed';
        job.last_error = 'The scanned page is no longer on this device';
        return save(job);
      }
      blobs.push(b);
    }

    job.status = 'reading';
    job = await save(job);
    try {
      if (job.mode === 'text') {
        const texts = job.page_texts?.length === blobs.length ? [...job.page_texts] : blobs.map(() => null);
        let confidence = 0;
        for (let i = 0; i < blobs.length; i++) {
          if (texts[i] != null) continue; // read on an earlier attempt
          const n = i;
          const r = await ocrService.extractText(blobs[i], job.document_type, onProgress && ((p) => onProgress({
            ...p, status: blobs.length > 1 ? `Page ${n + 1} of ${blobs.length}: ${p.status}` : p.status,
            progress: (n + p.progress) / blobs.length,
          })), { requireCloud: true });
          texts[i] = (r.text || '').trim();
          confidence += r.confidence || 0;
          // Keep each page as it is read: a dropped network costs only the page in hand.
          job.page_texts = [...texts];
          await table().put({ ...job, updated_at: new Date().toISOString() });
        }
        job.status = 'ready';
        job.last_error = null;
        job.result = {
          text: combinePages(texts as string[]),
          structuredData: null,
          confidence: confidence / Math.max(1, blobs.length),
          aiProcessed: false,
          documentType: job.document_type,
        };
      } else if (job.mode === 'merge') {
        const results = job.page_results?.length === blobs.length ? [...job.page_results] : blobs.map(() => null);
        for (let i = 0; i < blobs.length; i++) {
          if (results[i] != null) continue; // read on an earlier attempt
          const n = i;
          const r: AIEnhancedOCRResult = await ocrService.processDocumentWithAI(
            blobs[i], job.document_type, job.patient_context, onProgress && ((p) => onProgress({
              ...p, status: `Document ${n + 1} of ${blobs.length}: ${p.status}`,
              progress: (n + p.progress) / blobs.length,
            })),
            { handwritingMode: job.handwriting, requireCloud: true },
          );
          results[i] = {
            text: r.text, structuredData: r.structuredData ?? null, confidence: r.confidence,
            aiConfidence: r.aiConfidence, aiProcessed: r.aiProcessed, documentType: r.documentType,
          };
          // Keep each document as it is read: a dropped network costs only the one in hand.
          job.page_results = [...results];
          await table().put({ ...job, updated_at: new Date().toISOString() });
        }
        const done = results as ScanResult[];
        const avg = (f: (x: ScanResult) => number) => done.reduce((a, x) => a + f(x), 0) / Math.max(1, done.length);
        job.status = 'ready';
        job.last_error = null;
        job.result = {
          text: combinePages(done.map((x) => x.text || '')).replace(/--- Page (\d+) ---/g, '--- Document $1 ---'),
          structuredData: mergeScannedFields(done.map((x) => x.structuredData)),
          confidence: avg((x) => x.confidence || 0),
          aiConfidence: avg((x) => x.aiConfidence || 0),
          aiProcessed: done.every((x) => x.aiProcessed),
          documentType: job.document_type,
        };
      } else {
        const r: AIEnhancedOCRResult = await ocrService.processDocumentWithAI(
          blobs[0], job.document_type, job.patient_context, onProgress,
          { handwritingMode: job.handwriting, requireCloud: true },
        );
        job.status = 'ready';
        job.last_error = null;
        job.result = {
          text: r.text, structuredData: r.structuredData ?? null, confidence: r.confidence,
          aiConfidence: r.aiConfidence, aiProcessed: r.aiProcessed, documentType: r.documentType,
        };
      }
    } catch (err: any) {
      // The text mode saved pages as it went; keep them.
      if (job.mode === 'text') job.page_texts = (await getScanJob(job.id))?.page_texts ?? job.page_texts;
      if (job.mode === 'merge') job.page_results = (await getScanJob(job.id))?.page_results ?? job.page_results;
      job.attempts += 1;
      job.last_error = String(err?.message || err).slice(0, 300);
      job.status = err instanceof ScanDeferredError || job.attempts < MAX_ATTEMPTS ? 'queued' : 'failed';
    }
    job = await save(job);
    void mirror(job);
    if (job.status === 'ready' && opts.background) announceScanReady(job);
    return job;
  })().finally(() => inFlight.delete(id));
  inFlight.set(id, p);
  return p;
}

/** Read every waiting job (oldest first). Safe to call often. */
export async function processPendingScans(): Promise<number> {
  if (typeof navigator !== 'undefined' && navigator.onLine === false) return 0;
  const waiting = (await listScanJobs({ statuses: ['queued', 'reading'] })).reverse();
  let read = 0;
  for (const j of waiting) {
    // A 'reading' job not touched for 5 minutes was interrupted (tab closed).
    if (j.status === 'reading' && Date.now() - Date.parse(j.updated_at) < 5 * 60_000) continue;
    if (j.status === 'reading') await save({ ...j, status: 'queued' });
    const out = await readScan(j.id, undefined, { background: true }).catch(() => null);
    if (out?.status === 'ready') read += 1;
    if (out?.status === 'queued' && typeof navigator !== 'undefined' && navigator.onLine === false) break;
  }
  return read;
}

/** Registered once from App: reads waiting scans now, when the network returns, and every two minutes. */
export function startScanQueue(): () => void {
  if (typeof window === 'undefined') return () => {};
  const run = () => { void processPendingScans(); };
  run();
  window.addEventListener('online', run);
  const timer = window.setInterval(() => { if (document.visibilityState === 'visible') run(); }, 120_000);
  return () => { window.removeEventListener('online', run); window.clearInterval(timer); };
}

// ── Clinician decisions ────────────────────────────────────────────────────
export async function markScanApplied(id: string, by?: string | null): Promise<void> {
  const job = await getScanJob(id);
  if (!job) return;
  job.status = 'applied';
  job.applied_by = by ?? null;
  job.applied_at = new Date().toISOString();
  await save(job);
  void mirror(job);
}

export async function discardScan(id: string): Promise<void> {
  const job = await getScanJob(id);
  if (!job) return;
  job.status = 'discarded';
  await save(job);
  void mirror(job);
}

/** Add to what the form that took the scan recorded (e.g. the attachment its page went into). */
export async function updateScanMeta(id: string, patch: Record<string, any>): Promise<void> {
  const job = await getScanJob(id);
  if (!job) return;
  job.meta = { ...(job.meta || {}), ...patch };
  await save(job);
}

/** A failed job back into the queue. */
export async function retryScan(id: string): Promise<void> {
  const job = await getScanJob(id);
  if (!job) return;
  job.status = 'queued';
  job.attempts = 0;
  job.last_error = null;
  await save(job);
  void processPendingScans();
}
