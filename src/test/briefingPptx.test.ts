/**
 * Briefing phase 3: the PowerPoint file. One page per slide (plus "cont."
 * pages only when a slide cannot fit), notes in the speaker notes, native
 * charts and tables, embedded photographs, a DRAFT marker, a file name with
 * no patient name, and the library never imported statically. Fictional
 * patient only.
 */
import 'fake-indexeddb/auto';
import { describe, it, expect } from 'vitest';
import fs from 'fs';
import path from 'path';
import JSZip from 'jszip';
import { buildBriefing } from '../services/briefing/buildBriefing';
import { drugFacts, woundHealing } from '../services/briefing/sources';
import { briefingToPptx, briefingFileName, paginate, blockHeight, PAGE_H, type ImageLoader } from '../services/briefing/pptx';
import type { BriefingData } from '../services/briefing/data';
import type { Briefing, Slide } from '../services/briefing/types';

const NOW = new Date('2026-12-20T09:00:00');
const PNG = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAAAoCAIAAADBrGu+AAAA0UlEQVR4nOWYsRUCMQxDhV7Gck3NJNSMRU2dCZiIHrgC20ks8tu7KNKz7zmX0/N2hTKEOIQ4hDiEOIQ4hDiEOG2EaL8/jh7Z5Vw3QD/2/flOVpI2zfrXJRaO0eZbz43B+PZxekCHy90H1VjBfUSTRdy7leUHGbFbgD6sf3z6+1WgGoQ4xG4BLPs8HNTfrwL/EMCGdZH9ruyswIgM5tL0t1BuBvOqhb6BrAwW0Gkpe7sPSLb8n9gdo9atxJsn1XuhadMauw+yUhDiEOIQ4nC1gSgvcrQ+6nHyy10AAAAASUVORK5CYII=';
const images: ImageLoader = async (src) => (src.startsWith('data:') ? { data: src, w: 64, h: 40 } : null);

const record: BriefingData = {
  patient: { id: 7, hospital_number: 'TST/0007', first_name: 'Ada', last_name: 'Testcase', dob: '1990-03-15', gender: 'Female', allergies: ['Penicillin'], primary_diagnosis: 'Burn wound, left thigh' },
  admission: { id: 31, admission_date: '2026-12-10', ward_location: 'Ward 2', bed_number: 'W2-4', status: 'active', reasons_for_admission: 'Deep burn' },
  problems: [{ id: 1, label: 'Left thigh burn', status: 'active', created_at: '2026-12-10' }],
  prescriptions: [{ id: 1, medication_name: 'Ceftriaxone 1g', dosage: '1 g', route: 'IV', frequency: 'daily', status: 'active', prescribed_by: 'Dr Test House', prescribed_at: '2026-12-10T15:00:00' }],
  drugFacts,
  vitals: Array.from({ length: 12 }, (_, i) => ({ date: new Date(Date.parse('2026-12-10T16:00:00') + i * 6 * 3600_000).toISOString(), temperature: 36.6 + (i % 3) * 0.3, pulse: 84 + i, bp_systolic: 120, bp_diastolic: 76 })),
  wounds: [{ id: 'w1', label: 'Left thigh burn', status: 'active', date_first_seen: '2026-12-10' }],
  woundAssessments: [
    { id: 'a1', wound_id: 'w1', assessed_at: '2026-12-10T17:00:00', area_cm2: 120, assessed_by: 'Dr Test House', photoSrc: PNG },
    { id: 'a2', wound_id: 'w1', assessed_at: '2026-12-18T10:00:00', area_cm2: 80, assessed_by: 'Dr Test Registrar', photoSrc: 'blob:gone' },
  ],
  woundHealing,
  wardRounds: [{ id: 9, round_date: '2026-12-19', reviewing_doctor: 'Dr Test Consultant', clinical_notes: 'Wound edges pink, no pus.' }],
};

async function unzip(blob: Blob) {
  const zip = await JSZip.loadAsync(await blob.arrayBuffer());
  const files = Object.keys(zip.files);
  const read = (f: string) => zip.file(f)!.async('string');
  return { zip, files, read };
}
const slideFiles = (files: string[]) => files.filter((f) => /^ppt\/slides\/slide\d+\.xml$/.test(f));

describe('briefing PowerPoint', () => {
  it('one page per slide, notes, charts, photos, and a file that parses', async () => {
    const b = buildBriefing(record, NOW);
    const res = await briefingToPptx(b, { images });
    expect(res.pageCount).toBe(b.slides.length);
    expect(res.fileName).toBe('briefing-TST-0007-2026-12-20.pptx');
    expect(res.fileName).not.toMatch(/Ada|Testcase/);

    const { files, read } = await unzip(res.blob);
    expect(slideFiles(files)).toHaveLength(b.slides.length);

    // Every XML part is well-formed (PowerPoint refuses a file that is not).
    for (const f of files.filter((x) => x.endsWith('.xml') || x.endsWith('.rels'))) {
      const doc = new DOMParser().parseFromString(await read(f), 'application/xml');
      expect(doc.getElementsByTagName('parsererror'), f).toHaveLength(0);
    }

    // Speaker notes carry the presenter notes.
    const notes = await Promise.all(files.filter((f) => /^ppt\/notesSlides\/notesSlide\d+\.xml$/.test(f)).map(read));
    const withNotes = b.slides.filter((s) => s.notes.length);
    expect(withNotes.length).toBeGreaterThan(0);
    for (const s of withNotes) expect(notes.some((n) => n.includes(s.notes[0].replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;'))), s.id).toBe(true);

    // Charts are native charts, one per chart block.
    const chartBlocks = b.slides.flatMap((s) => s.blocks).filter((x) => x.kind === 'chart').length;
    expect(chartBlocks).toBeGreaterThan(0);
    expect(files.filter((f) => /^ppt\/charts\/chart\d+\.xml$/.test(f))).toHaveLength(chartBlocks);

    // The photograph that could be fetched is embedded; the other is reported.
    expect(files.filter((f) => f.startsWith('ppt/media/')).length).toBeGreaterThanOrEqual(1);
    expect(res.omittedPhotos).toBe(1);

    // Every slide's text is in the file, in order.
    const xml = await Promise.all(slideFiles(files).sort((x, y) => Number(x.match(/\d+/)![0]) - Number(y.match(/\d+/)![0])).map(read));
    b.slides.forEach((s, i) => expect(xml[i], s.id).toContain(s.title.replace(/&/g, '&amp;').replace(/'/g, '&apos;')));
    expect(xml.join('')).toContain('Wound edges pink, no pus.');
  });

  it('marks draft slides', async () => {
    const b = buildBriefing(record, NOW);
    const drafted: Briefing = { ...b, slides: b.slides.map((s, i) => (i === 1 ? { ...s, draft: true } : s)) };
    const { files, read } = await unzip((await briefingToPptx(drafted, { images })).blob);
    expect(await read('ppt/slides/slide2.xml')).toContain('DRAFT: awaiting sign-off');
    expect(await read('ppt/slides/slide3.xml')).not.toContain('DRAFT');
    expect(slideFiles(files).length).toBe(b.slides.length);
  });

  it('a slide too long for one page continues on more pages, numbering carried on', () => {
    const long = 'The patient was reviewed with the family and the plan was discussed in full detail at the bedside. '.repeat(3).trim();
    const slide: Slide = { id: 'x', section: 'reviews', title: 'Long', notes: [], blocks: [{ kind: 'steps', items: Array.from({ length: 30 }, (_, i) => `${i + 1}. ${long}`) }] };
    const pages = paginate(slide);
    expect(pages.length).toBeGreaterThan(1);
    const items = pages.flatMap((p) => p.text.flatMap((t) => (t.b.kind === 'steps' ? t.b.items : [])));
    expect(items).toEqual((slide.blocks[0] as { items: string[] }).items);
    let expected = 1;
    for (const p of pages) {
      const piece = p.text[0];
      expect(piece.startAt ?? 1).toBe(expected);
      expected += (piece.b as { items: string[] }).items.length;
      // Each page's estimated text fits its body.
      expect(p.text.reduce((h, t) => h + blockHeight(t.b, p.pt), 0)).toBeLessThanOrEqual(PAGE_H - 1.6 - 0.65 + 0.01);
    }
  });

  it('a slide that fits stays on one page at the largest size that fits', () => {
    const pages = paginate({ id: 'y', section: 'problems', title: 'Short', notes: [], blocks: [{ kind: 'bullets', items: ['One', 'Two'] }] });
    expect(pages).toHaveLength(1);
    expect(pages[0].pt).toBe(20);
  });

  it('file name: hospital number made safe, else the record id', () => {
    expect(briefingFileName({ ref: 'UNTH/2026/0012', builtAt: new Date('2026-01-05T10:00:00') })).toBe('briefing-UNTH-2026-0012-2026-01-05.pptx');
    expect(briefingFileName({ ref: undefined, builtAt: new Date('2026-01-05T10:00:00') })).toBe('briefing-patient-2026-01-05.pptx');
  });

  it('no app source imports pptxgenjs statically (it would join the first load)', () => {
    const root = path.resolve(__dirname, '..');
    const offenders: string[] = [];
    const walk = (dir: string) => {
      for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
        const p = path.join(dir, e.name);
        if (e.isDirectory()) { if (e.name !== 'test') walk(p); continue; }
        if (!/\.(ts|tsx)$/.test(e.name)) continue;
        const src = fs.readFileSync(p, 'utf8');
        if (/^\s*import\s+(?!type\b)[^;]*from\s+['"]pptxgenjs['"]/m.test(src)) offenders.push(path.relative(root, p));
      }
    };
    walk(root);
    expect(offenders).toEqual([]);
  });
});
