/**
 * The Sheet's rules for closing, kept pure so they can be tested.
 */

export type DismissReason = 'button' | 'escape' | 'backdrop' | 'swipe';
export type DismissResult = 'close' | 'confirm' | 'ignore';

export const DISCARD_PROMPT = 'Discard what you have typed in this form?';

/**
 * Never lose typed data.
 *
 *   own Cancel / Close button          always close
 *   dismissible = false                 ignore (only the dialog's own buttons close it)
 *   backdrop, closeOnBackdrop = false   ignore
 *   nothing typed                       close
 *   Escape while dirty                  ignore
 *   backdrop or swipe while dirty       confirm
 */
export function dismissDecision(input: {
  reason: DismissReason;
  dismissible?: boolean;
  closeOnBackdrop?: boolean;
  dirty: boolean;
}): DismissResult {
  const { reason, dismissible = true, closeOnBackdrop = true, dirty } = input;
  if (reason === 'button') return 'close';
  if (!dismissible) return 'ignore';
  if (reason === 'backdrop' && !closeOnBackdrop) return 'ignore';
  if (!dirty) return 'close';
  if (reason === 'escape') return 'ignore';
  return 'confirm';
}

export const DRAG_CLOSE_DISTANCE = 110;
export const FLICK_MIN_DISTANCE = 24;
export const FLICK_VELOCITY = 600;

/** A pull of more than 110 px, or more than 24 px at a flick above 600 px/s. */
export function dragShouldClose(offsetY: number, velocityY: number): boolean {
  if (offsetY > DRAG_CLOSE_DISTANCE) return true;
  return offsetY > FLICK_MIN_DISTANCE && velocityY > FLICK_VELOCITY;
}

export const CLOSE_FALLBACK_MS = 700;

export interface CloseSequence {
  /** Ask to close. Returns true if an exit animation should now play. */
  request(): boolean;
  /** The exit animation finished (or was skipped). Calls onClose once. */
  finish(): void;
  /** Abandon a close in progress without calling onClose (e.g. reopened). */
  reset(): void;
  readonly closing: boolean;
}

/**
 * Exit first, then onClose. Reduced motion closes at once. A fallback timer
 * calls onClose anyway, because a hidden tab pauses animations. Repeated
 * requests while closing are ignored, so onClose runs once.
 */
export function createCloseSequence(opts: {
  onClose: () => void;
  reducedMotion: () => boolean;
  fallbackMs?: number;
  setTimer?: (fn: () => void, ms: number) => unknown;
  clearTimer?: (id: unknown) => void;
}): CloseSequence {
  const setTimer = opts.setTimer ?? ((fn, ms) => setTimeout(fn, ms));
  const clearTimer = opts.clearTimer ?? ((id) => clearTimeout(id as ReturnType<typeof setTimeout>));
  let closing = false;
  let timer: unknown = null;

  const finish = () => {
    if (!closing) return;
    closing = false;
    if (timer !== null) { clearTimer(timer); timer = null; }
    opts.onClose();
  };

  return {
    request() {
      if (closing) return false;
      closing = true;
      if (opts.reducedMotion()) {
        finish();
        return false;
      }
      timer = setTimer(finish, opts.fallbackMs ?? CLOSE_FALLBACK_MS);
      return true;
    },
    finish,
    reset() {
      closing = false;
      if (timer !== null) { clearTimer(timer); timer = null; }
    },
    get closing() { return closing; },
  };
}
