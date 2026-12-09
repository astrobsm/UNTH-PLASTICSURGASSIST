/**
 * Wound, graft and scar captures: kept on the device until every server step
 * has run.
 *
 * The photographs are already stored locally first (woundImageStore) and the
 * measurements are made on the device, so a capture never needs the network
 * to be taken. What does need it is a chain of server steps, each needing the
 * id the step before returned:
 *
 *   wound   save the assessment → link its photographs
 *   graft   save the assessment → link photographs → take / trend / alerts
 *   scar    save the assessment → link photographs → scar assessment
 *           → side view (height and volume)
 *
 * The API client's own offline queue cannot carry such a chain: a queued save
 * returns a placeholder with no id, so the steps after it were skipped (graft
 * analysis, photo links) or failed outright (scar: "Could not save" although
 * the assessment had been queued). Here each capture is a job in IndexedDB;
 * the steps run in order, each one's result is kept as soon as it arrives (a
 * retry never repeats a step that succeeded), and the chain resumes when the
 * network returns — at app start, on 'online', and every two minutes. The
 * clinician is told when a capture saved offline has reached the server.
 */
import { db } from '../db/database';
import { apiClient } from './apiClient';
import { attachToAssessment } from './woundImageStore';
import { syncPendingWoundImages } from './woundImageSync';

export type CaptureKind = 'wound' | 'graft' | 'scar';
export type CaptureStatus = 'pending' | 'sending' | 'done' | 'failed';

export interface CaptureJob {
  id: string;
  kind: CaptureKind;
  status: CaptureStatus;
  created_at: string;
  updated_at: string;
  label: string;
  /** String form of the patient id, for "waiting for this patient" lists. */
  patient_id: string;
  return_path: string;
  /** The wound assessment exactly as the capture built it. */
  assessment: Record<string, any>;
  /** Stored photographs (woundImageStore refs) to link to the saved assessment. */
  image_refs: string[];
  wound_id?: number | null;
  graft?: {
    siteId: number;
    pixelsPerCm?: number;
    tracedTotalAreaCm2?: number; tracedRawAreaCm2?: number; tracedHealedPct?: number;
  };
  scar?: {
    scarId: number;
    measurementMethod?: string;
    qualityFlag?: string;
    elevation?: {
      profilePx: { x: number; y: number }[];
      baselinePx: { x: number; y: number }[];
      pixelsPerCm: number;
      areaCm2?: number;
    } | null;
  };
  /** What has reached the server so far. */
  progress: {
    assessmentId?: number;
    photosLinked?: boolean;
    graftAnalysed?: boolean;
    scarAssessmentId?: number;
    elevationStored?: boolean;
  };
  attempts: number;
  last_error?: string | null;
  /** True once the user has been told a capture saved offline has gone through. */
  sent_offline?: boolean;
}

/**
 * Clinical data is never given up on for network trouble: no reply, a server
 * error, a timeout or rate limit, or an expired sign-in (fixed by signing in
 * again) all wait. Any other refusal will not change by waiting, so the
 * capture is marked failed and offered for Retry.
 */
export function worthWaiting(err: any): boolean {
  const status = Number(err?.status) || 0;
  return !status || status >= 500 || [401, 403, 408, 429].includes(status);
}

const table = () => db.table<CaptureJob, string>('capture_jobs');

type Listener = () => void;
const listeners = new Set<Listener>();
export function onCaptureJobsChanged(l: Listener): () => void { listeners.add(l); return () => listeners.delete(l); }
const changed = () => listeners.forEach((l) => { try { l(); } catch { /* listener */ } });

type DoneListener = (job: CaptureJob) => void;
const doneListeners = new Set<DoneListener>();
/** Told when a capture that had to wait for the network has reached the server. */
export function onCaptureSent(l: DoneListener): () => void { doneListeners.add(l); return () => doneListeners.delete(l); }

const mintId = () => (typeof crypto !== 'undefined' && 'randomUUID' in crypto
  ? crypto.randomUUID()
  : `cap_${Date.now().toString(36)}_${Math.floor(Math.random() * 1e9).toString(36)}`);

async function save(job: CaptureJob): Promise<CaptureJob> {
  job.updated_at = new Date().toISOString();
  await table().put(job);
  changed();
  return job;
}

export async function getCaptureJob(id: string): Promise<CaptureJob | undefined> { return table().get(id); }

export async function listCaptureJobs(filter: { statuses?: CaptureStatus[]; patientId?: string; kind?: CaptureKind } = {}): Promise<CaptureJob[]> {
  const all = await table().toArray().catch(() => [] as CaptureJob[]);
  return all
    .filter((j) => !filter.statuses || filter.statuses.includes(j.status))
    .filter((j) => !filter.patientId || j.patient_id === filter.patientId)
    .filter((j) => !filter.kind || j.kind === filter.kind)
    .sort((a, b) => b.created_at.localeCompare(a.created_at));
}

const post = <T,>(endpoint: string, body: unknown, method: 'POST' | 'PUT' = 'POST') =>
  apiClient.request<T>(endpoint, { method, body: JSON.stringify(body), noQueue: true } as any);

/** Run the steps not yet done, keeping each result as it arrives. Throws on the first failure. */
async function runSteps(job: CaptureJob): Promise<void> {
  const keep = async () => { await table().put({ ...job, updated_at: new Date().toISOString() }); };

  if (job.progress.assessmentId == null) {
    // The capture id makes the save idempotent: a retry after a lost reply
    // gets the row already saved, not a second one.
    const res = await post<any>('/wounds?action=assess', { ...job.assessment, client_ref: job.id });
    const id = Number(res?.assessment?.id ?? res?.id);
    if (!Number.isFinite(id)) throw Object.assign(new Error('The server did not return the saved assessment'), { status: 502 });
    job.progress.assessmentId = id;
    await keep();
  }
  const assessmentId = job.progress.assessmentId!;

  if (!job.progress.photosLinked) {
    if (job.image_refs.length) await attachToAssessment(job.image_refs, assessmentId, job.wound_id ?? undefined);
    job.progress.photosLinked = true;
    await keep();
    void syncPendingWoundImages().catch(() => {});
  }

  if (job.kind === 'graft' && job.graft && !job.progress.graftAnalysed) {
    await post('/skin-grafts/analyse', { ...job.graft, assessmentId });
    job.progress.graftAnalysed = true;
    await keep();
  }

  if (job.kind === 'scar' && job.scar) {
    if (job.progress.scarAssessmentId == null) {
      const res = await post<any>('/scars/assessment', {
        scarId: job.scar.scarId, woundAssessmentId: assessmentId,
        measurementMethod: job.scar.measurementMethod, qualityFlag: job.scar.qualityFlag,
        assessedAt: job.assessment.assessed_at, clientRef: job.id,
      });
      const id = Number(res?.assessment?.id);
      if (!Number.isFinite(id)) throw Object.assign(new Error('The server did not return the scar assessment'), { status: 502 });
      job.progress.scarAssessmentId = id;
      await keep();
    }
    if (job.scar.elevation && !job.progress.elevationStored) {
      await post('/scars/elevation', { ...job.scar.elevation, assessmentId: job.progress.scarAssessmentId }, 'PUT');
      job.progress.elevationStored = true;
      await keep();
    }
  }
}

const inFlight = new Map<string, Promise<CaptureJob>>();

/** Send a capture now if the network allows. Resolves with the job: 'done', still 'pending', or 'failed'. */
export function sendCapture(id: string, opts: { background?: boolean } = {}): Promise<CaptureJob> {
  const running = inFlight.get(id);
  if (running) return running;
  const p = (async () => {
    let job = await getCaptureJob(id);
    if (!job) throw new Error('Capture not found');
    if (job.status === 'done' || job.status === 'failed') return job;
    if (typeof navigator !== 'undefined' && navigator.onLine === false) return job;
    job.status = 'sending';
    job = await save(job);
    try {
      await runSteps(job);
      job.status = 'done';
      job.last_error = null;
    } catch (err: any) {
      job.attempts += 1;
      job.last_error = String(err?.message || err).slice(0, 300);
      job.status = worthWaiting(err) ? 'pending' : 'failed';
    }
    job = await save(job);
    if (job.status === 'done' && opts.background) doneListeners.forEach((l) => { try { l(job!); } catch { /* listener */ } });
    return job;
  })().finally(() => inFlight.delete(id));
  inFlight.set(id, p);
  return p;
}

export interface CaptureInput {
  kind: CaptureKind;
  label: string;
  patientId: number | string;
  assessment: Record<string, any>;
  imageRefs: (string | null | undefined)[];
  woundId?: number | null;
  graft?: CaptureJob['graft'];
  scar?: CaptureJob['scar'];
  returnPath?: string;
}

/**
 * Keep the capture on the device, then try to send it. `sent` is true when
 * every step reached the server now; otherwise it waits for the network.
 */
export async function submitCapture(input: CaptureInput): Promise<{ job: CaptureJob; sent: boolean }> {
  const now = new Date().toISOString();
  const job: CaptureJob = {
    id: mintId(), kind: input.kind, status: 'pending', created_at: now, updated_at: now,
    label: input.label, patient_id: String(input.patientId),
    return_path: input.returnPath ?? (typeof location !== 'undefined' ? location.pathname + location.search : '/'),
    assessment: input.assessment,
    image_refs: input.imageRefs.filter((r): r is string => !!r),
    wound_id: input.woundId ?? null, graft: input.graft, scar: input.scar,
    progress: {}, attempts: 0, last_error: null,
  };
  await save(job);
  const out = await sendCapture(job.id);
  if (out.status !== 'done') { out.sent_offline = true; await save(out); }
  return { job: out, sent: out.status === 'done' };
}

/** Send every waiting capture (oldest first). Safe to call often. */
export async function processPendingCaptures(): Promise<number> {
  if (typeof navigator !== 'undefined' && navigator.onLine === false) return 0;
  const waiting = (await listCaptureJobs({ statuses: ['pending', 'sending'] })).reverse();
  let sent = 0;
  for (const j of waiting) {
    // 'sending' untouched for 5 minutes was interrupted (tab closed mid-send).
    if (j.status === 'sending' && Date.now() - Date.parse(j.updated_at) < 5 * 60_000) continue;
    if (j.status === 'sending') await save({ ...j, status: 'pending' });
    const out = await sendCapture(j.id, { background: true }).catch(() => null);
    if (out?.status === 'done') sent += 1;
    if (out?.status === 'pending' && typeof navigator !== 'undefined' && navigator.onLine === false) break;
  }
  return sent;
}

export function startCaptureQueue(): () => void {
  if (typeof window === 'undefined') return () => {};
  const run = () => { void processPendingCaptures(); };
  run();
  window.addEventListener('online', run);
  const timer = window.setInterval(() => { if (document.visibilityState === 'visible') run(); }, 120_000);
  return () => { window.removeEventListener('online', run); window.clearInterval(timer); };
}

/** A refused capture back into the queue (after the cause is fixed). */
export async function retryCapture(id: string): Promise<void> {
  const job = await getCaptureJob(id);
  if (!job) return;
  job.status = 'pending';
  job.attempts = 0;
  job.last_error = null;
  await save(job);
  void processPendingCaptures();
}

/** Give up on a capture. Steps already on the server stay there. */
export async function discardCapture(id: string): Promise<void> {
  await table().delete(id);
  changed();
}

/** Plain words for what a capture still needs. */
export function captureWaitingFor(job: CaptureJob): string {
  if (job.progress.assessmentId == null) return 'the assessment';
  if (!job.progress.photosLinked) return 'the photographs';
  if (job.kind === 'graft' && !job.progress.graftAnalysed) return 'the graft take analysis';
  if (job.kind === 'scar' && job.progress.scarAssessmentId == null) return 'the scar assessment';
  if (job.kind === 'scar' && job.scar?.elevation && !job.progress.elevationStored) return 'the side view (height and volume)';
  return 'nothing';
}
