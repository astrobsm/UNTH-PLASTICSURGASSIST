/**
 * Wiring guards for the motion system (source scans): the app boots inside
 * the motion provider with one toaster, pages animate without double-mounting,
 * and dialogs that have moved onto the Sheet do not drift back to hand-written
 * overlays.
 */
import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(__dirname, '../..');
const read = (p: string) => fs.readFileSync(path.join(ROOT, p), 'utf8');

function walk(dir: string, out: string[] = []): string[] {
  for (const e of fs.readdirSync(path.join(ROOT, dir), { withFileTypes: true })) {
    const rel = `${dir}/${e.name}`;
    if (e.isDirectory()) walk(rel, out);
    else if (/\.(tsx?|jsx?)$/.test(e.name)) out.push(rel);
  }
  return out;
}

/** Files whose dialogs render through <Sheet>. Add to this list as overlays move. */
export const MIGRATED_TO_SHEET = [
  'src/components/ConsultChaseModal.tsx',
  'src/components/DocumentScannerModal.tsx',
  'src/components/InvestigationOrderingModal.tsx',
  'src/components/MedicationOrderingModal.tsx',
  'src/components/OfflineSearchModal.tsx',
  'src/components/PrescriptionModal.tsx',
  'src/components/PrescriptionRecommendationModal.tsx',
  'src/components/ProgressNoteModal.tsx',
];

describe('motion wiring', () => {
  const main = read('src/main.tsx');
  const app = read('src/App.tsx');

  it('boots the app inside the motion provider', () => {
    expect(main).toMatch(/<MotionProvider>\s*<App \/>\s*<\/MotionProvider>/);
    expect(main).toContain("import './components/motion/motion.css';");
    expect(read('src/components/motion/MotionProvider.tsx')).toContain('<MotionConfig reducedMotion="user">');
  });

  it('has exactly one toaster: the shared one', () => {
    const offenders = walk('src').filter(
      (f) => !f.startsWith('src/test/') && /<Toaster\b/.test(read(f)),
    );
    expect(offenders).toEqual([]);
    expect(read('src/components/motion/MotionProvider.tsx')).toContain('<MotionToaster />');
  });

  it('animates only the entering page — the routes are never wrapped in AnimatePresence', () => {
    expect(app).toContain('<PageTransition>');
    for (const f of [...walk('src/components'), ...walk('src/pages'), 'src/App.tsx']) {
      const s = read(f);
      if (!s.includes('AnimatePresence')) continue;
      expect(s, f).not.toMatch(/<AnimatePresence[^>]*>\s*(<Outlet|<Routes|<PageTransition)/);
    }
    const hook = read('src/components/motion/usePageTransition.ts');
    expect(hook).toContain('React.useLayoutEffect');
    expect(hook).toContain('[location.key]');
  });

  it('drag-to-dismiss is off unless a sheet opts in', () => {
    const sheet = read('src/components/motion/Sheet.tsx');
    expect(sheet).toContain('const drag = !!sheet.dragToDismiss');
    for (const f of MIGRATED_TO_SHEET) expect(read(f), f).not.toContain('dragToDismiss');
  });

  it('the CSS has a reduced-motion branch and a low-end branch', () => {
    const css = read('src/components/motion/motion.css');
    expect(css).toContain('@media (prefers-reduced-motion: reduce)');
    expect(css).toContain('@media (prefers-reduced-motion: no-preference)');
    expect(css).toContain('.fx-low');
  });

  it.each(MIGRATED_TO_SHEET)('%s has no hand-written fixed inset-0 overlay', (f) => {
    const s = read(f);
    expect(s).not.toContain('fixed inset-0');
    expect(s).toContain('<Sheet');
  });
});
