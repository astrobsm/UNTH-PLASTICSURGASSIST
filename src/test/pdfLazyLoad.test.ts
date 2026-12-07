// The PDF library is not part of any screen's first load: it downloads in
// the background once the app is up (main.tsx), and on demand otherwise.
import { describe, it, expect, vi, beforeEach } from 'vitest';
import fs from 'fs';
import path from 'path';

const toast = vi.hoisted(() => Object.assign(vi.fn(), { loading: vi.fn(), success: vi.fn(), error: vi.fn() }));
vi.mock('react-hot-toast', () => ({ default: toast }));

describe('the PDF library loads on demand', () => {
  beforeEach(() => { vi.resetModules(); toast.loading.mockReset(); toast.success.mockReset(); });

  it('a document built before the library arrives asks the user to tap again, and starts the download', async () => {
    const pdf = await import('../utils/pdfUtils');
    expect(pdf.pdfLibraryReady()).toBe(false);
    expect(() => pdf.createPDF()).toThrow(/still downloading/);
    expect(toast.loading).toHaveBeenCalledWith(expect.stringMatching(/tap again/), { id: 'pdf-library' });
    await vi.waitFor(() => expect(pdf.pdfLibraryReady()).toBe(true));
    expect(toast.success).toHaveBeenCalledWith(expect.stringMatching(/ready/), { id: 'pdf-library' });
  });

  it('builds documents once loaded, in both constructor forms', async () => {
    const pdf = await import('../utils/pdfUtils');
    await pdf.loadPdfLibrary();
    expect(pdf.createPDF().internal.pageSize.getWidth()).toBeCloseTo(210, 0);
    expect(pdf.createThermalPDF().internal.pageSize.getWidth()).toBeCloseTo(80, 0);
    expect(pdf.newJsPDF('l', 'mm', 'a4').internal.pageSize.getWidth()).toBeCloseTo(297, 0);
    expect(pdf.newJsPDF({ unit: 'mm', format: [80, 200] }).internal.pageSize.getHeight()).toBeCloseTo(200, 0);
  });

  it('loads only once however often it is asked', async () => {
    const pdf = await import('../utils/pdfUtils');
    const [a, b] = await Promise.all([pdf.loadPdfLibrary(), pdf.loadPdfLibrary()]);
    expect(a).toBe(b);
  });

  it('no app source imports jsPDF statically (it would put it back on first load)', () => {
    const root = path.resolve(__dirname, '..');
    const offenders: string[] = [];
    const walk = (dir: string) => {
      for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
        const p = path.join(dir, e.name);
        if (e.isDirectory()) { if (e.name !== 'test') walk(p); continue; }
        if (!/\.(ts|tsx)$/.test(e.name)) continue;
        const src = fs.readFileSync(p, 'utf8');
        if (/^\s*import\s+(?!type\b)[^;]*from\s+['"]jspdf['"]/m.test(src)) offenders.push(path.relative(root, p));
      }
    };
    walk(root);
    expect(offenders).toEqual([]);
  });
});
