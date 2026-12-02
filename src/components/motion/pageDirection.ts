export type NavigationKind = 'PUSH' | 'POP' | 'REPLACE';
export type PageDirection = 'forward' | 'back' | 'fade';

/**
 * Which way a navigation goes, from React Router's history index
 * (`history.state.idx`). A pop to a higher index is a browser "forward";
 * anything else that pops — including an unknown index — is back.
 */
export function directionFor(
  navigationType: NavigationKind,
  prevIdx: number | null | undefined,
  idx: number | null | undefined,
): PageDirection {
  if (navigationType === 'PUSH') return 'forward';
  if (navigationType === 'REPLACE') return 'fade';
  if (typeof prevIdx === 'number' && typeof idx === 'number' && idx > prevIdx) return 'forward';
  return 'back';
}

/** Slide distance for an un-tapped forward push: clamp(24px, 8 % of width, 48px). */
export function slideDistance(width: number): number {
  return Math.round(Math.min(48, Math.max(24, width * 0.08)));
}
