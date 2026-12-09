/**
 * Wound, graft and scar assessments are kept on the device and sent step by
 * step. A step that reached the server is never sent again; a network failure
 * waits; a refusal is offered for Retry.
 */
import 'fake-indexeddb/auto';
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { db } from '../db/database';
import { apiClient } from '../services/apiClient';
import {
  submitCapture, processPendingCaptures, retryCapture, discardCapture, getCaptureJob,
  listCaptureJobs, onCaptureSent, worthWaiting, captureWaitingFor,
} from '../services/captureQueue';

const attached: Array<{ refs: string[]; id: number }> = [];
vi.mock('../services/woundImageStore', () => ({
  attachToAssessment: async (refs: string[], id: number) => { attached.push({ refs, id }); },
}));
vi.mock('../services/woundImageSync', () => ({ syncPendingWoundImages: async () => ({ uploaded: 0, failed: 0 }) }));

const setOnline = (v: boolean) => Object.defineProperty(navigator, 'onLine', { value: v, configurable: true });
const netErr = () => Object.assign(new Error('Failed to fetch'), { status: 0 });

type Call = { endpoint: string; method: string; body: any; noQueue: boolean };
let calls: Call[];
/** Scripted server: each endpoint answers in turn; an Error is thrown. */
let script: Record<string, Array<any>>;

beforeEach(async () => {
  await db.table('capture_jobs').clear();
  attached.length = 0;
  calls = [];
  script = {};
  setOnline(true);
  vi.spyOn(apiClient, 'request').mockImplementation((async (endpoint: string, opts: any) => {
    calls.push({ endpoint, method: opts?.method, body: opts?.body ? JSON.parse(opts.body) : null, noQueue: opts?.noQueue === true });
    const q = script[endpoint];
    const next = q && q.length ? q.shift() : {};
    if (next instanceof Error) throw next;
    return next;
  }) as any);
});
afterEach(() => { vi.restoreAllMocks(); });

const scarInput = (over = {}) => ({
  kind: 'scar' as const, label: 'Scar assessment — Test forearm', patientId: 7,
  assessment: { wound_id: 3, patient_id: 7, assessed_at: '2026-12-09T10:00:00.000Z', area_cm2: 4 },
  imageRefs: ['top', 'side', null], woundId: 3,
  scar: { scarId: 11, measurementMethod: 'clinician_traced', qualityFlag: 'ok', elevation: { profilePx: [[0, 0]], baselinePx: [[0, 0]], pixelsPerCm: 40, areaCm2: 4 } },
  returnPath: '/scars/11',
  ...over,
});

describe('submitCapture', () => {
  it('online: runs every step in order, never queued by apiClient', async () => {
    script['/wounds?action=assess'] = [{ assessment: { id: 501 } }];
    script['/scars/assessment'] = [{ assessment: { id: 77 } }];
    const { job, sent } = await submitCapture(scarInput() as any);
    expect(sent).toBe(true);
    expect(job.status).toBe('done');
    expect(calls.map((c) => `${c.method} ${c.endpoint}`)).toEqual([
      'POST /wounds?action=assess', 'POST /scars/assessment', 'PUT /scars/elevation',
    ]);
    expect(calls.every((c) => c.noQueue)).toBe(true);
    expect(attached).toEqual([{ refs: ['top', 'side'], id: 501 }]);
    expect(calls[1].body).toMatchObject({ scarId: 11, woundAssessmentId: 501, assessedAt: '2026-12-09T10:00:00.000Z' });
    expect(calls[2].body).toMatchObject({ assessmentId: 77, areaCm2: 4 });
  });

  it('offline: kept on the device, nothing sent, waits', async () => {
    setOnline(false);
    const { job, sent } = await submitCapture(scarInput() as any);
    expect(sent).toBe(false);
    expect(calls).toHaveLength(0);
    const stored = await getCaptureJob(job.id);
    expect(stored).toMatchObject({ status: 'pending', sent_offline: true, image_refs: ['top', 'side'] });
    expect(captureWaitingFor(stored!)).toBe('the assessment');
  });

  it('graft: the take analysis carries the saved assessment id', async () => {
    script['/wounds?action=assess'] = [{ id: 900 }];
    await submitCapture({
      kind: 'graft', label: 'Graft assessment', patientId: 7, assessment: { wound_id: 3 }, imageRefs: ['g'], woundId: 3,
      graft: { siteId: 4, pixelsPerCm: 40, tracedTotalAreaCm2: 10, tracedRawAreaCm2: 1, tracedHealedPct: 90 },
    } as any);
    expect(calls.map((c) => c.endpoint)).toEqual(['/wounds?action=assess', '/skin-grafts/analyse']);
    expect(calls[1].body).toMatchObject({ siteId: 4, assessmentId: 900 });
  });
});

describe('resuming', () => {
  it('a failure mid-way keeps what reached the server and never repeats it', async () => {
    script['/wounds?action=assess'] = [{ assessment: { id: 501 } }];
    script['/scars/assessment'] = [netErr()];
    const first = await submitCapture(scarInput() as any);
    expect(first.sent).toBe(false);
    expect(first.job.status).toBe('pending');
    expect(first.job.progress).toMatchObject({ assessmentId: 501, photosLinked: true });
    expect(captureWaitingFor(first.job)).toBe('the scar assessment');

    calls = [];
    script['/scars/assessment'] = [{ assessment: { id: 78 } }];
    const told: string[] = [];
    const off = onCaptureSent((j) => told.push(j.id));
    expect(await processPendingCaptures()).toBe(1);
    off();
    expect(calls.map((c) => c.endpoint)).toEqual(['/scars/assessment', '/scars/elevation']);
    expect(attached).toHaveLength(1);
    expect(told).toEqual([first.job.id]);
    expect((await getCaptureJob(first.job.id))!.status).toBe('done');
  });

  it('a refusal is failed (not retried on its own) until Retry', async () => {
    script['/wounds?action=assess'] = [Object.assign(new Error('wound_id is required'), { status: 400 })];
    const { job } = await submitCapture(scarInput() as any);
    expect(job.status).toBe('failed');
    expect(job.last_error).toContain('wound_id');
    calls = [];
    await processPendingCaptures();
    expect(calls).toHaveLength(0);

    script['/wounds?action=assess'] = [{ assessment: { id: 600 } }];
    script['/scars/assessment'] = [{ assessment: { id: 79 } }];
    await retryCapture(job.id);
    await vi.waitFor(async () => expect((await getCaptureJob(job.id))!.status).toBe('done'));
  });

  it('a reply with no id is not taken as saved', async () => {
    script['/wounds?action=assess'] = [{ _offline: true, _queued: true }];
    const { job } = await submitCapture(scarInput() as any);
    expect(job.status).toBe('pending');
    expect(job.progress.assessmentId).toBeUndefined();
  });

  it('discard removes it from the device', async () => {
    setOnline(false);
    const { job } = await submitCapture(scarInput() as any);
    await discardCapture(job.id);
    expect(await listCaptureJobs()).toHaveLength(0);
  });
});

describe('idempotency', () => {
  it('every send of a capture carries the same key, so a lost reply cannot duplicate it', async () => {
    // The server saved the assessment but the reply never arrived.
    script['/wounds?action=assess'] = [netErr(), { assessment: { id: 501 }, replayed: true }];
    script['/scars/assessment'] = [{ assessment: { id: 77 } }];
    const { job } = await submitCapture(scarInput() as any);
    expect(job.status).toBe('pending');
    await processPendingCaptures();
    const assess = calls.filter((c) => c.endpoint === '/wounds?action=assess');
    expect(assess).toHaveLength(2);
    expect(assess[0].body.client_ref).toBe(job.id);
    expect(assess[1].body.client_ref).toBe(job.id);
    expect(calls.find((c) => c.endpoint === '/scars/assessment')!.body.clientRef).toBe(job.id);
    expect((await getCaptureJob(job.id))!.status).toBe('done');
  });
});

describe('worthWaiting', () => {
  it('waits for network trouble, server errors and sign-in; not for refusals', () => {
    for (const s of [undefined, 0, 500, 503, 401, 403, 408, 429]) expect(worthWaiting({ status: s })).toBe(true);
    for (const s of [400, 404, 409, 422]) expect(worthWaiting({ status: s })).toBe(false);
  });
});
