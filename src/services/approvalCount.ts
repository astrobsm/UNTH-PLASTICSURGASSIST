/**
 * The count badge on the "Approvals" menu item (owner, 30 Dec 2026). Kept apart
 * from approvalsService so the Layout loads only this (and apiClient), not the
 * queue loaders.
 *
 *   GET /clinical-encounters?approval_counts=1 -> { counts, total }   (counts only, no lists)
 *
 * Polls every 3 minutes, refreshes when the window regains focus and when an
 * approval action announces a change; never runs for users who cannot open
 * /approvals; hidden when 0 or when the count cannot be read.
 */
import { useEffect, useState } from 'react';
import { apiClient } from './apiClient';

/** Fired after anything on the queue is approved or sent back, so the menu badge refreshes at once. */
export const APPROVALS_CHANGED_EVENT = 'approvals:changed';
export const announceApprovalsChanged = () => {
  try { window.dispatchEvent(new Event(APPROVALS_CHANGED_EVENT)); } catch { /* not in a browser */ }
};

export interface ApprovalCounts {
  counts: { review: number | null; nutrition: number | null; scribe_plan: number | null; discharge_summary: number | null };
  total: number;
}

/** How many items wait for this user (the menu badge). Counts only — never loads the lists. */
export async function fetchApprovalCount(): Promise<number> {
  const r = await apiClient.get<ApprovalCounts>('/clinical-encounters?approval_counts=1', { freshRead: true } as any);
  const n = Number((r as any)?.total);
  return Number.isFinite(n) && n > 0 ? n : 0;
}

export const APPROVAL_COUNT_POLL_MS = 3 * 60 * 1000;
/** Focus events closer together than this reuse the last count. */
const FOCUS_MIN_GAP_MS = 20 * 1000;

/** The number waiting for this user; 0 when `enabled` is false (user cannot approve) or on any error. */
export function useApprovalCount(enabled: boolean): number {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!enabled) { setCount(0); return; }
    let live = true;
    let last = 0;
    let inFlight = false;
    const refresh = async (force = true) => {
      if (inFlight || (!force && Date.now() - last < FOCUS_MIN_GAP_MS)) return;
      if (typeof document !== 'undefined' && document.visibilityState === 'hidden') return;
      inFlight = true; last = Date.now();
      try {
        const n = await fetchApprovalCount();
        if (live) setCount(n);
      } catch {
        /* offline or an older server: keep the last count */
      } finally {
        inFlight = false;
      }
    };
    void refresh();
    const timer = setInterval(() => void refresh(), APPROVAL_COUNT_POLL_MS);
    const onFocus = () => void refresh(false);
    const onChange = () => void refresh();
    window.addEventListener('focus', onFocus);
    window.addEventListener(APPROVALS_CHANGED_EVENT, onChange);
    return () => {
      live = false;
      clearInterval(timer);
      window.removeEventListener('focus', onFocus);
      window.removeEventListener(APPROVALS_CHANGED_EVENT, onChange);
    };
  }, [enabled]);
  return enabled ? count : 0;
}

/** Badge text: "1".."99", "99+". */
export const badgeText = (n: number) => (n > 99 ? '99+' : String(n));
