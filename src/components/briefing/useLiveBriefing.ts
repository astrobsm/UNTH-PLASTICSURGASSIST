/**
 * Keeps a patient's briefing up to date while it is open. The app has no live
 * queries, so the record is fetched again every REFRESH_MS while the page is
 * visible, when the window regains focus, when the device comes back online,
 * and on demand. A failed refresh keeps the last good deck on screen.
 */
import { useCallback, useEffect, useRef, useState } from 'react';
import { buildBriefing } from '../../services/briefing/buildBriefing';
import type { Briefing } from '../../services/briefing/types';
import type { LoadedBriefing } from '../../services/briefing/load';

export const REFRESH_MS = 30_000;

export interface LiveBriefing {
  briefing: Briefing | null;
  error: string | null;
  /** Records that could not be loaded on the last refresh. */
  missing: string[];
  refreshing: boolean;
  refresh: () => void;
}

export function useLiveBriefing(patientId: string | undefined, load: (id: string) => Promise<LoadedBriefing>, intervalMs = REFRESH_MS): LiveBriefing {
  const [briefing, setBriefing] = useState<Briefing | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [missing, setMissing] = useState<string[]>([]);
  const [refreshing, setRefreshing] = useState(false);
  const busy = useRef(false);
  const alive = useRef(true);
  const loadRef = useRef(load);
  loadRef.current = load;

  const refresh = useCallback(() => {
    if (!patientId || busy.current) return;
    busy.current = true;
    setRefreshing(true);
    loadRef.current(patientId)
      .then(({ data, missing: m }) => {
        if (!alive.current) return;
        setBriefing(buildBriefing(data, new Date()));
        setMissing(m);
        setError(null);
      })
      .catch((e) => { if (alive.current) setError(e instanceof Error ? e.message : 'The record could not be loaded.'); })
      .finally(() => { busy.current = false; if (alive.current) setRefreshing(false); });
  }, [patientId]);

  useEffect(() => {
    alive.current = true;
    setBriefing(null);
    refresh();
    const tick = window.setInterval(() => { if (document.visibilityState === 'visible') refresh(); }, intervalMs);
    const onShow = () => { if (document.visibilityState === 'visible') refresh(); };
    window.addEventListener('focus', refresh);
    window.addEventListener('online', refresh);
    document.addEventListener('visibilitychange', onShow);
    return () => {
      alive.current = false;
      window.clearInterval(tick);
      window.removeEventListener('focus', refresh);
      window.removeEventListener('online', refresh);
      document.removeEventListener('visibilitychange', onShow);
    };
  }, [refresh, intervalMs]);

  return { briefing, error, missing, refreshing, refresh };
}
