import { writeSpringVariables } from './springs';
import { installOriginTracker } from './morph';

export interface DeviceHints {
  saveData?: boolean;
  deviceMemory?: number;
  hardwareConcurrency?: number;
}

/** Data Saver, ≤ 3 GB of memory, or ≤ 4 cores. Unknown values do not count. */
export function isLowEndDevice(h: DeviceHints): boolean {
  if (h.saveData) return true;
  if (typeof h.deviceMemory === 'number' && h.deviceMemory <= 3) return true;
  if (typeof h.hardwareConcurrency === 'number' && h.hardwareConcurrency <= 4) return true;
  return false;
}

export function readDeviceHints(nav: Navigator = navigator): DeviceHints {
  const n = nav as Navigator & { connection?: { saveData?: boolean }; deviceMemory?: number };
  return {
    saveData: !!n.connection?.saveData,
    deviceMemory: typeof n.deviceMemory === 'number' ? n.deviceMemory : undefined,
    hardwareConcurrency: typeof nav.hardwareConcurrency === 'number' ? nav.hardwareConcurrency : undefined,
  };
}

export function prefersReducedMotion(): boolean {
  try {
    return typeof window !== 'undefined' && !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  } catch {
    return false;
  }
}

export function isFxLow(): boolean {
  return typeof document !== 'undefined' && document.documentElement.classList.contains('fx-low');
}

let installed = false;

/** Once, at boot: fx-low flag, spring CSS variables, the morph-origin listener. */
export function installMotionEnvironment() {
  if (installed || typeof document === 'undefined') return;
  installed = true;
  const root = document.documentElement;
  try {
    if (isLowEndDevice(readDeviceHints())) root.classList.add('fx-low');
  } catch { /* hints are best-effort */ }
  writeSpringVariables(root);
  installOriginTracker(document);
}
