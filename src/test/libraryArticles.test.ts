/**
 * Lecture-depth rewrites of the CME library (src/data/cme/library): each one
 * meets the standard in src/data/cme/deep/validate.ts and belongs to a library
 * article, and the owner-run batch scripts in database/content/library are
 * current.
 */
import { describe, it, expect } from 'vitest';
import { existsSync, readdirSync, readFileSync } from 'fs';
import { articleProblems, DEEP_STANDARD } from '../data/cme/deep/validate';
import { buildSlides } from '../components/training/slides/buildSlides';
import {
  LIBRARY, LAST_BATCH, batchFileName, batchReady, contentHash, libraryBatchSql, libraryRewrite, libraryRewriteIds,
} from '../data/cme/library/librarySql';

const IDS = libraryRewriteIds();
const BY_ID = new Map(LIBRARY.map(m => [m.id, m]));
const DIR = 'database/content/library';

describe('library manifest', () => {
  it('lists the 257 imported articles once each, in batches of at most 8', () => {
    expect(LIBRARY).toHaveLength(257);
    expect(new Set(LIBRARY.map(m => m.id)).size).toBe(257);
    for (let b = 1; b <= LAST_BATCH; b++) {
      const n = LIBRARY.filter(m => m.batch === b).length;
      expect(n).toBeGreaterThan(0);
      expect(n).toBeLessThanOrEqual(8);
    }
  });
});

describe('shared lectures for duplicate articles', () => {
  const shared = LIBRARY.filter(m => m.sharesWith);
  it('each duplicate points at an article in its own category, in the same or an earlier batch, that is not itself shared', () => {
    for (const m of shared) {
      const primary = BY_ID.get(m.sharesWith!);
      expect(primary, m.id).toBeDefined();
      expect(primary!.category).toBe(m.category);
      expect(primary!.batch).toBeLessThanOrEqual(m.batch);
      expect(primary!.sharesWith).toBeUndefined();
    }
  });
  it('a duplicate has no lecture of its own, and gets its primary\'s once written', () => {
    for (const m of shared) {
      expect(IDS).not.toContain(m.id);
      if (IDS.includes(m.sharesWith!)) expect(libraryRewrite(m.id)).toBe(libraryRewrite(m.sharesWith!));
    }
  });
});

describe('library rewrites', () => {
  if (!IDS.length) it.skip('no rewritten library articles yet', () => {});

  describe.each(IDS.map(id => [`${id} ${BY_ID.get(id)?.title ?? '(unknown)'}`, id]))('%s', (_label, id) => {
    const article = libraryRewrite(id)!;
    it('belongs to a library article', () => {
      expect(BY_ID.has(id)).toBe(true);
    });
    it('meets the standard', () => {
      expect(articleProblems(article)).toEqual([]);
    });
    it('builds slides with a self-test slide per question, before the references', () => {
      const slides = buildSlides(article);
      expect(slides.filter(s => s.kind === 'mcq')).toHaveLength(DEEP_STANDARD.mcqs);
      expect(slides[slides.length - 1].kind).toBe('references');
    });
  });
});

describe('library batch scripts', () => {
  const batches = Array.from({ length: LAST_BATCH + 1 }, (_, b) => b);

  it.each(batches.filter(batchReady))('batch %i is current (run: npx vite-node scripts/library-cme-sql.ts)', (b) => {
    const file = `${DIR}/${batchFileName(b)}`;
    expect(existsSync(file)).toBe(true);
    expect(readFileSync(file, 'utf8').replace(/\r\n/g, '\n')).toBe(libraryBatchSql(b));
  });

  it('there is no script for a batch that is not fully rewritten', () => {
    const files = existsSync(DIR) ? readdirSync(DIR).filter(f => f.endsWith('.sql')) : [];
    const expected = batches.filter(batchReady).map(batchFileName);
    expect(files.sort()).toEqual(expected.sort());
  });

  it('the content hash changes with the text and only with the text', () => {
    const a = { ...libraryRewrite(IDS[0]) ?? { title: 'x' } } as Parameters<typeof contentHash>[0];
    expect(contentHash(a)).toBe(contentHash(JSON.parse(JSON.stringify(a))));
    expect(contentHash({ ...a, title: `${a.title}!` })).not.toBe(contentHash(a));
  });
});
