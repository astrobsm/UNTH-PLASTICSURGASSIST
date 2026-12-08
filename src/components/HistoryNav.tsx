/**
 * Back and Forward buttons for every page (in the header, components/Layout).
 *
 * React Router keeps the position in the tab's history in history.state.idx.
 * Browsers do not say whether there is anything to go forward to, so the
 * furthest position reached is tracked here (and kept for the tab's session,
 * so a reload does not forget it): a new page cuts off what was ahead, like
 * the browser does.
 */
import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate, useNavigationType } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';

const KEY = 'nav_max_idx';

/** The furthest history position after a navigation of this type to `idx`. */
export function nextMaxIdx(prevMax: number, idx: number, type: 'PUSH' | 'REPLACE' | 'POP'): number {
  if (type === 'PUSH') return idx;              // a new page: nothing ahead any more
  return Math.max(prevMax, idx);                 // back/forward/replace keep what is ahead
}

const currentIdx = () => {
  const i = (window.history.state as { idx?: number } | null)?.idx;
  return typeof i === 'number' ? i : 0;
};

export const HistoryNav: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const type = useNavigationType();
  const [idx, setIdx] = useState(currentIdx);
  const [maxIdx, setMaxIdx] = useState(() => {
    const saved = Number(sessionStorage.getItem(KEY));
    return Math.max(Number.isFinite(saved) ? saved : 0, currentIdx());
  });

  useEffect(() => {
    const i = currentIdx();
    setIdx(i);
    setMaxIdx((m) => {
      const next = nextMaxIdx(m, i, type);
      try { sessionStorage.setItem(KEY, String(next)); } catch { /* private mode */ }
      return next;
    });
    // location.key changes on every navigation, including to the same path.
  }, [location.key, type]);

  const isHome = location.pathname === '/';
  const canBack = idx > 0;
  // Opened straight onto a page (a link from WhatsApp, a bookmark): Back goes
  // to the Dashboard rather than out of the app.
  const backToHome = !canBack && !isHome;
  const canForward = idx < maxIdx;

  const base = 'inline-flex items-center gap-1 rounded-md px-2 py-1.5 sm:px-2.5 text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-sky-400';
  const on = 'text-white bg-navy-700/70 hover:bg-navy-700 border border-navy-600';
  const off = 'text-sky-200/40 border border-transparent cursor-not-allowed';

  return (
    <div className="flex items-center gap-1 mr-1 sm:mr-3" role="group" aria-label="Page navigation" data-testid="history-nav">
      <button
        type="button"
        onClick={() => (canBack ? navigate(-1) : navigate('/'))}
        disabled={!canBack && !backToHome}
        className={`${base} ${canBack || backToHome ? on : off}`}
        aria-label={backToHome ? 'Back to Dashboard' : 'Back'}
        title={backToHome ? 'Back to Dashboard' : 'Back to the previous page'}
        data-testid="nav-back"
      >
        <ArrowLeft className="h-5 w-5" />
        <span className="hidden md:inline">Back</span>
      </button>
      <button
        type="button"
        onClick={() => navigate(1)}
        disabled={!canForward}
        className={`${base} ${canForward ? on : off}`}
        aria-label="Forward"
        title={canForward ? 'Forward to the next page' : 'Nothing to go forward to'}
        data-testid="nav-forward"
      >
        <span className="hidden md:inline">Forward</span>
        <ArrowRight className="h-5 w-5" />
      </button>
    </div>
  );
};

export default HistoryNav;
