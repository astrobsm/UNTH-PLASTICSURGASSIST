/**
 * "undefined is not valid JSON" on the Claude wound review (16 Dec): the
 * service worker cut every run-now call off at 10 s, a Claude review takes
 * 20-55 s, and the app read the cut-off as "saved on this device" — a reply
 * with no review in it, which the review screen then tried to copy.
 */
import 'fake-indexeddb/auto';
import fs from 'fs';
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { apiClient } from '../services/apiClient';

const cutOff = () => Promise.resolve(new Response(JSON.stringify({ error: 'Network unavailable', _offline: true }), {
  status: 503, headers: { 'Content-Type': 'application/json', 'X-Offline': 'true' },
}));

beforeEach(() => {
  apiClient.setToken('test-token');
  vi.stubGlobal('fetch', vi.fn(cutOff));
  Object.defineProperty(navigator, 'onLine', { value: true, configurable: true });
});
afterEach(() => { vi.unstubAllGlobals(); });

describe('a run-now call cut off by the service worker', () => {
  it('is an error, not a "saved on this device" placeholder', async () => {
    await expect(apiClient.request('/clinical-encounters?action=wound_ai_review', { method: 'POST', body: '{}' } as any))
      .rejects.toThrow(/connection to the server dropped before it answered\. Nothing was saved/);
  });

  it('a cut-off scan is still "wait for the network", not a failure (status 503 is transient)', async () => {
    const { isTransientError } = await import('../services/ocrService');
    const err: any = await apiClient.request('/ocr/scan', { method: 'POST', body: '{}' } as any).catch(e => e);
    expect(err.status).toBe(503);
    expect(isTransientError(err)).toBe(true);
  });

  it('an ordinary write the service worker queued still reports queued', async () => {
    const r: any = await apiClient.request('/treatment-plans', { method: 'POST', body: '{}' } as any);
    expect(r._queued).toBe(true);
  });
});

describe('service worker time limit', () => {
  const sw = fs.readFileSync('src/sw.ts', 'utf8');

  it('keeps 10 s for sign-in only; everything else outlasts the app\'s own longest timeout', () => {
    const m = sw.match(/REALTIME_TIMEOUT_MS = isAuthRealtime\(args\.url\.pathname\) \? 10000 : (\d+);/);
    expect(m).toBeTruthy();
    const longest = Math.max(...fs.readdirSync('src/services').filter(f => f.endsWith('.ts'))
      .flatMap(f => [...fs.readFileSync(`src/services/${f}`, 'utf8').matchAll(/\btimeout: (\d{4,6})\b/g)].map(x => Number(x[1]))));
    expect(Number(m![1])).toBeGreaterThan(longest);
  });
});

describe('the review screen', () => {
  it('refuses a reply with no review instead of copying undefined', () => {
    const src = fs.readFileSync('src/components/wound/ClaudeWoundReview.tsx', 'utf8');
    expect(src).toMatch(/if \(!result \|\| typeof result !== 'object' \|\| !result\.review\) throw new Error\('No review came back/);
    expect(src).toMatch(/x === undefined \? x : JSON\.parse/);
  });
});
