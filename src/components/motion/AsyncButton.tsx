/**
 * A button that shows its own progress:
 *   label → spinner "Saving…" → drawn tick "Saved" → label   (a short shake on error)
 *
 * All faces share one grid cell, so the button never changes width. It does
 * not run the action: the page keeps its own `busy` flag, which always wins,
 * and reports the outcome through useActionStatus().
 */
import React from 'react';
import { prefersReducedMotion } from './environment';

export type ActionStatus = 'idle' | 'working' | 'done' | 'error';
export type ButtonFace = 'idle' | 'working' | 'done' | 'error';

export const DONE_HOLD_MS = 1600;
export const ERROR_HOLD_MS = 650;

/**
 * What the button shows. The page's busy flag wins over any remembered
 * outcome: busy → working, whatever the status says.
 */
export function resolveButtonFace(busy: boolean | undefined, status: ActionStatus): ButtonFace {
  if (busy === true) return 'working';
  if (status === 'done' || status === 'error') return status;
  if (busy === false) return 'idle';
  return status === 'working' ? 'working' : 'idle';
}

function buzz(pattern: number | number[]) {
  try {
    if (prefersReducedMotion()) return;
    if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') navigator.vibrate(pattern);
  } catch { /* never throw for a buzz */ }
}

export interface ActionStatusControls {
  status: ActionStatus;
  start(): void;
  done(): void;
  error(): void;
  reset(): void;
}

export function useActionStatus(): ActionStatusControls {
  const [status, setStatus] = React.useState<ActionStatus>('idle');
  const timer = React.useRef<ReturnType<typeof setTimeout> | null>(null);
  const clear = () => { if (timer.current) { clearTimeout(timer.current); timer.current = null; } };
  React.useEffect(() => clear, []);
  const start = React.useCallback(() => { clear(); setStatus('working'); }, []);
  const done = React.useCallback(() => {
    clear();
    setStatus('done');
    buzz(10);
    timer.current = setTimeout(() => setStatus('idle'), DONE_HOLD_MS);
  }, []);
  const error = React.useCallback(() => {
    clear();
    setStatus('error');
    buzz([8, 40, 8]);
    timer.current = setTimeout(() => setStatus('idle'), ERROR_HOLD_MS);
  }, []);
  const reset = React.useCallback(() => { clear(); setStatus('idle'); }, []);
  return React.useMemo(() => ({ status, start, done, error, reset }), [status, start, done, error, reset]);
}

export interface AsyncButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** The page's own busy flag. Always wins. */
  busy?: boolean;
  status?: ActionStatus;
  workingLabel?: React.ReactNode;
  doneLabel?: React.ReactNode;
}

export const AsyncButton = React.forwardRef<HTMLButtonElement, AsyncButtonProps>(function AsyncButton(
  { busy, status = 'idle', workingLabel = 'Saving…', doneLabel = 'Saved', children, className = '', disabled, ...rest },
  ref,
) {
  const face = resolveButtonFace(busy, status);
  const working = face === 'working';
  return (
    <button
      ref={ref}
      {...rest}
      disabled={disabled || working}
      aria-busy={working || undefined}
      data-face={face}
      className={`fx-async ${working ? 'fx-async-working' : ''} ${face === 'error' ? 'fx-shake' : ''} ${className}`}
    >
      <span className="fx-async-faces">
        <span className="fx-async-face" data-on={face === 'idle' || face === 'error' ? '' : undefined}>{children}</span>
        <span className="fx-async-face" data-on={working ? '' : undefined} aria-hidden={!working}>
          <span className="fx-spinner" aria-hidden="true" />
          <span>{workingLabel}</span>
        </span>
        <span className="fx-async-face" data-on={face === 'done' ? '' : undefined} aria-hidden={face !== 'done'}>
          <svg className="fx-tick" viewBox="0 0 16 16" width="1em" height="1em" aria-hidden="true">
            {face === 'done' && <path className="fx-draw" d="M3.5 8.5l3 3 6-7" />}
          </svg>
          <span>{doneLabel}</span>
        </span>
      </span>
      <span className="sr-only" aria-live="polite">
        {face === 'done' ? 'Saved' : face === 'error' ? 'Not saved' : ''}
      </span>
    </button>
  );
});

export default AsyncButton;
