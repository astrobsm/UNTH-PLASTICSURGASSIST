// @vitest-environment node
/**
 * The family page (/family-briefing/<token>) is a separate, lightweight entry
 * point: it must never pull in the EMR. Walks every import reachable from
 * src/family/main.tsx (static and dynamic) and fails on anything of the app's.
 */
import { describe, it, expect } from 'vitest';
import { readFileSync, existsSync } from 'fs';
import { dirname, join, resolve } from 'path';

const ROOT = resolve(__dirname, '../..');
const ENTRY = join(ROOT, 'src/family/main.tsx');
const FORBIDDEN = [/services[\\/]apiClient/, /[\\/]App\.tsx$/, /[\\/]db[\\/]/, /[\\/]database\.ts$/, /offlineManager/, /[\\/]sw\.ts$/, /services[\\/]briefing[\\/]share\.ts$/, /buildBriefing/, /[\\/]load\.ts$/];
const FORBIDDEN_PACKAGES = ['dexie', 'pptxgenjs', 'jspdf', '@tanstack/react-query', 'react-router-dom', 'react-hot-toast'];

function resolveImport(from: string, spec: string): string | null {
  const base = resolve(dirname(from), spec);
  for (const c of [base, `${base}.ts`, `${base}.tsx`, `${base}.js`, join(base, 'index.ts'), join(base, 'index.tsx')]) {
    if (existsSync(c) && !c.endsWith('.css') && /\.(t|j)sx?$/.test(c)) return c;
  }
  return null;
}

function walk() {
  const seen = new Set<string>(); const packages = new Set<string>();
  const stack = [ENTRY];
  while (stack.length) {
    const file = stack.pop()!;
    if (seen.has(file)) continue;
    seen.add(file);
    const src = readFileSync(file, 'utf8');
    const specs = [...src.matchAll(/(?:import|export)\s[^'"]*?from\s*['"]([^'"]+)['"]|import\s*\(\s*['"]([^'"]+)['"]\s*\)|import\s+['"]([^'"]+)['"]/g)]
      .map((m) => m[1] ?? m[2] ?? m[3]);
    for (const spec of specs) {
      if (spec.startsWith('.')) { const r = resolveImport(file, spec); if (r) stack.push(r); }
      else packages.add(spec.startsWith('@') ? spec.split('/').slice(0, 2).join('/') : spec.split('/')[0]);
    }
  }
  return { files: [...seen].map((f) => f.slice(ROOT.length + 1).replace(/\\/g, '/')), packages: [...packages] };
}

describe('the family page entry point', () => {
  const { files, packages } = walk();

  it('reaches the slideshow and the public link calls', () => {
    expect(files).toContain('src/components/briefing/BriefingDeck.tsx');
    expect(files).toContain('src/services/briefing/publicLinks.ts');
  });

  it('never reaches the EMR: no app, API client, local database, service worker or builder', () => {
    const bad = files.filter((f) => FORBIDDEN.some((r) => r.test(f)));
    expect(bad).toEqual([]);
    expect(packages.filter((p) => FORBIDDEN_PACKAGES.includes(p))).toEqual([]);
    expect(files.length).toBeLessThan(15);
  });

  it('is built as its own page, served for /family-briefing/<token>, and the app shell never answers for it', () => {
    expect(readFileSync(join(ROOT, 'vite.config.ts'), 'utf8')).toMatch(/family:.*'family-briefing\.html'/);
    const vercel = JSON.parse(readFileSync(join(ROOT, 'vercel.json'), 'utf8'));
    const rw = vercel.rewrites as { source: string; destination: string }[];
    const fam = rw.findIndex((r) => r.source === '/family-briefing/:token' && r.destination === '/family-briefing.html');
    const shell = rw.findIndex((r) => r.destination === '/index.html');
    expect(fam).toBeGreaterThanOrEqual(0);
    expect(fam).toBeLessThan(shell);
    expect(new RegExp(`^${rw[shell].source.replace('/(', '(')}$`).test('family-briefing/abc')).toBe(false);
    expect(readFileSync(join(ROOT, 'src/sw.ts'), 'utf8')).toMatch(/\/\^\\\/family-briefing\\\/\//);
    // .vercelignore skips *.html; the build input must be un-ignored or the deploy fails.
    const ignore = readFileSync(join(ROOT, '.vercelignore'), 'utf8').split(/\r?\n/);
    expect(ignore).toContain('!family-briefing.html');
    expect(ignore.indexOf('!family-briefing.html')).toBeGreaterThan(ignore.indexOf('*.html'));
  });
});
