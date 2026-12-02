/**
 * "I am unable to scroll this page to view all the fields" — the clinical
 * review dialog. A <fieldset> does not scroll as a flex item in Chrome, and a
 * flex-1 scroller without min-height 0 grows instead of scrolling.
 */
import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(__dirname, '../..');
function walk(dir: string, out: string[] = []): string[] {
  for (const e of fs.readdirSync(path.join(ROOT, dir), { withFileTypes: true })) {
    const rel = `${dir}/${e.name}`;
    if (e.isDirectory()) walk(rel, out); else if (rel.endsWith('.tsx')) out.push(rel);
  }
  return out;
}

describe('dialogs scroll', () => {
  it('no <fieldset> is used as a scroll container', () => {
    const offenders = walk('src').filter((f) => /<fieldset[^>]*overflow-y-(auto|scroll)/.test(fs.readFileSync(path.join(ROOT, f), 'utf8')));
    expect(offenders).toEqual([]);
  });

  it('every flex-1 scroller may shrink below its content, and dialogs use the visible phone height', () => {
    const css = fs.readFileSync(path.join(ROOT, 'src/index.css'), 'utf8');
    expect(css).toMatch(/\.flex-1\.overflow-y-auto,[\s\S]*?min-height: 0;/);
    expect(css).toMatch(/@supports \(height: 100dvh\)[\s\S]*?\.max-h-screen \{ max-height: 100dvh; \}/);
  });

  it.each([
    'src/components/clinical/templates/TemplatedReviewForm.tsx',
    'src/components/clinical/clerking/FollowUpEncounterForm.tsx',
    'src/components/clinical/clerking/InitialEncounterForm.tsx',
  ])('%s scrolls in a div with min-h-0', (f) => {
    const s = fs.readFileSync(path.join(ROOT, f), 'utf8');
    expect(s).toMatch(/<div className="flex-1 min-h-0 overflow-y-auto/);
    expect(s).toContain('h-[100dvh] max-h-[100dvh]');
  });
});
