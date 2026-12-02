import React from 'react';
import { MotionConfig } from 'framer-motion';
import { installMotionEnvironment } from './environment';
import { MotionToaster } from './MotionToaster';

// Before the first render: fx-low flag, spring variables, morph-origin listener.
installMotionEnvironment();

/**
 * Wraps the whole app. framer-motion honours the OS reduced-motion setting,
 * and the one toaster lives here.
 */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      {children}
      <MotionToaster />
    </MotionConfig>
  );
}

export default MotionProvider;
