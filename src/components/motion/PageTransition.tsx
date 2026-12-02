import React from 'react';
import { usePageTransition } from './usePageTransition';

/**
 * Wraps the routed page — only the page, so fixed app chrome (banners, the
 * offline indicator) is never inside the element that moves.
 */
export function PageTransition({ children }: { children: React.ReactNode }) {
  const ref = React.useRef<HTMLDivElement>(null);
  usePageTransition(ref);
  return (
    <div ref={ref} data-page-transition="">
      {children}
    </div>
  );
}
