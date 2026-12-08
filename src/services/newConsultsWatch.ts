/**
 * New consults — what the amber Consults button on the dashboards shows.
 *
 * "Waiting" is every received consult nobody has acknowledged yet. "New" is
 * the part of that the signed-in user has not seen: consults that arrived
 * after they last opened the Consults page. The button blinks only for new
 * ones, so it stops once the clinician has looked, and stays amber (without
 * blinking) while consults are still waiting to be acknowledged.
 *
 * One poll serves every subscriber, so two buttons on a page cost one request.
 */
import { useEffect, useState } from 'react';
import { listReceived } from './consultsModuleService';

export interface ConsultsWatchState {
  /** Received consults not yet acknowledged. */
  waiting: number;
  /** Of those, how many arrived since this user last opened the Consults page. */
  unseen: number;
  /** False until the first answer from the server. */
  loaded: boolean;
}

const SEEN_KEY = 'consults_seen_max_id';
const POLL_MS = 60_000;

let state: ConsultsWatchState = { waiting: 0, unseen: 0, loaded: false };
let ids: number[] = [];
let timer: ReturnType<typeof setInterval> | null = null;
let inFlight: Promise<void> | null = null;
const listeners = new Set<(s: ConsultsWatchState) => void>();

export function readSeenMaxId(): number {
  try { return Number(localStorage.getItem(SEEN_KEY)) || 0; } catch { return 0; }
}

/** Pure: how many of these consult ids are newer than the last one seen. */
export function countUnseen(consultIds: number[], seenMaxId: number): number {
  return consultIds.filter(id => id > seenMaxId).length;
}

function publish(next: ConsultsWatchState) {
  state = next;
  listeners.forEach(l => l(state));
}

export function refreshNewConsults(): Promise<void> {
  if (inFlight) return inFlight;
  inFlight = (async () => {
    try {
      // Fresh, not the cached copy: a cached answer would make the blink one poll late.
      const r = await listReceived({ status: 'received', per_page: 100 }, { freshRead: true });
      ids = (r?.consults || []).map(c => Number(c.id)).filter(n => Number.isFinite(n));
      publish({ waiting: r?.total ?? ids.length, unseen: countUnseen(ids, readSeenMaxId()), loaded: true });
    } catch {
      // Offline, signed out or not permitted: keep what was last shown.
    } finally {
      inFlight = null;
    }
  })();
  return inFlight;
}

/** Called when the Consults page opens: everything waiting now has been seen. */
export async function markConsultsSeen(): Promise<void> {
  await refreshNewConsults();
  const max = Math.max(readSeenMaxId(), ...ids, 0);
  try { localStorage.setItem(SEEN_KEY, String(max)); } catch { /* private mode */ }
  publish({ ...state, unseen: 0 });
}

function onVisible() {
  if (document.visibilityState === 'visible') refreshNewConsults();
}

export function useNewConsults(): ConsultsWatchState {
  const [s, setS] = useState(state);
  useEffect(() => {
    listeners.add(setS);
    if (listeners.size === 1) {
      refreshNewConsults();
      timer = setInterval(refreshNewConsults, POLL_MS);
      document.addEventListener('visibilitychange', onVisible);
      window.addEventListener('online', refreshNewConsults as () => void);
    }
    setS(state);
    return () => {
      listeners.delete(setS);
      if (listeners.size === 0) {
        if (timer) clearInterval(timer);
        timer = null;
        document.removeEventListener('visibilitychange', onVisible);
        window.removeEventListener('online', refreshNewConsults as () => void);
      }
    };
  }, []);
  return s;
}
