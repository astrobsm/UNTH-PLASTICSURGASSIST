/**
 * The briefing as a PowerPoint file: the same slides as the slideshow, on a
 * 16:9 page (13.333 × 7.5 in), in the same section colours. Bullets and steps
 * become text, label/value lists and tables become native tables, charts
 * become native (editable) line charts, and photographs are embedded.
 * Presenter notes go into each slide's speaker notes; draft slides carry a
 * DRAFT marker.
 *
 * Text heights are estimated and the font steps down until a slide fits; a
 * slide that still would not fit continues on another page ("cont."), so
 * nothing runs off a slide.
 *
 * pptxgenjs is loaded with a dynamic import only when someone downloads, so
 * it never weighs on normal page loads. The file name carries the hospital
 * number, never the patient's name.
 */
import type PptxGenJS from 'pptxgenjs';
import type { Briefing, Slide, SlideBlock } from './types';
import { SECTION_LABEL, briefingKind } from './types';
import { SECTION_COLOUR, SERIES_COLOURS, TONE } from './theme';

export const PAGE_W = 13.333;
export const PAGE_H = 7.5;
const M = 0.6;
const HEAD_H = 1.35;
const BODY_TOP = 1.6;
const BODY_BOTTOM = 6.85;
const BODY_W = PAGE_W - 2 * M;
const GAP = 0.18;
const FONT = 'Calibri';
/** Largest first; the first size at which the slide fits is used. */
export const FONT_STEPS = [20, 18, 16, 14, 12];
const MIN_PT = FONT_STEPS[FONT_STEPS.length - 1];
const CHART_MIN_H = 2.2;

const hex = (c: string) => c.replace('#', '').toUpperCase();
const lh = (pt: number) => (pt * 1.22) / 72;

/** Estimated wrapped line count of a text at a font size in a box width (inches). */
export function lineCount(text: string, widthIn: number, pt: number): number {
  const perLine = Math.max(8, Math.floor((widthIn * 72) / (pt * 0.5)));
  return String(text ?? '').split('\n').reduce((n, para) => n + Math.max(1, Math.ceil(para.length / perLine)), 0);
}

type TextBlock = Exclude<SlideBlock, { kind: 'chart' } | { kind: 'photos' }>;
/** A text block, plus where a numbered list resumes on a continuation page. */
type Piece = { b: TextBlock; startAt?: number };

const headingH = (b: SlideBlock, pt: number) => ('heading' in b && b.heading ? lh(pt * 0.8) + 0.08 : 0);

/** Estimated height (inches) of a text block. */
export function blockHeight(b: TextBlock, pt: number, w = BODY_W): number {
  switch (b.kind) {
    case 'bullets':
    case 'steps':
      return headingH(b, pt) + b.items.reduce((h, it) => h + lineCount(it, w - 0.45, pt) * lh(pt) + 0.06, 0);
    case 'kv':
      return headingH(b, pt) + b.rows.reduce((h, [k, v]) => h + Math.max(lineCount(k, w * 0.3 - 0.2, pt), lineCount(v, w * 0.7 - 0.2, pt)) * lh(pt) + 0.14, 0);
    case 'table': {
      const tp = pt - 2; const cw = w / Math.max(1, b.head.length) - 0.15;
      const row = (cells: string[]) => Math.max(1, ...cells.map((c) => lineCount(c, cw, tp))) * lh(tp) + 0.14;
      return headingH(b, pt) + row(b.head) + b.rows.reduce((h, r) => h + row(r), 0);
    }
    case 'callout':
      return lineCount(b.text, w - 0.6, pt) * lh(pt) + 0.3;
  }
}

/** Split a text block so its first part fits in `room` inches (at least one item/row moves). */
function splitPiece(p: Piece, pt: number, room: number): [Piece, Piece | null] {
  const { b } = p;
  if (b.kind === 'callout') return [p, null];
  if (b.kind === 'bullets' || b.kind === 'steps') {
    let n = 1;
    while (n < b.items.length && blockHeight({ ...b, items: b.items.slice(0, n + 1) }, pt) <= room) n++;
    if (n >= b.items.length) return [p, null];
    const start = p.startAt ?? 1;
    return [{ b: { ...b, items: b.items.slice(0, n) }, startAt: start }, { b: { ...b, heading: b.heading && `${b.heading} (cont.)`, items: b.items.slice(n) }, startAt: start + n }];
  }
  const rows = b.rows as unknown[];
  let n = 1;
  while (n < rows.length && blockHeight({ ...b, rows: rows.slice(0, n + 1) } as TextBlock, pt) <= room) n++;
  if (n >= rows.length) return [p, null];
  return [{ b: { ...b, rows: rows.slice(0, n) } as TextBlock }, { b: { ...b, heading: b.heading && `${b.heading} (cont.)`, rows: rows.slice(n) } as TextBlock }];
}

const piecesHeight = (ps: Piece[], pt: number) => ps.reduce((h, p, i) => h + blockHeight(p.b, pt) + (i ? GAP : 0), 0);

/** One PowerPoint page of a deck slide. */
export interface Page {
  slide: Slide;
  /** 0 for the slide itself, 1.. for continuation pages. */
  part: number;
  pt: number;
  text: Piece[];
  charts: Extract<SlideBlock, { kind: 'chart' }>[];
  photos: Extract<SlideBlock, { kind: 'photos' }>[];
}

/**
 * Lay a slide out on one page if it fits at any font size; otherwise
 * continue its text on further pages, with its charts/photos after.
 */
export function paginate(slide: Slide): Page[] {
  const text: Piece[] = slide.blocks.filter((b): b is TextBlock => b.kind !== 'chart' && b.kind !== 'photos').map((b) => ({ b }));
  const charts = slide.blocks.filter((b): b is Extract<SlideBlock, { kind: 'chart' }> => b.kind === 'chart');
  const photos = slide.blocks.filter((b): b is Extract<SlideBlock, { kind: 'photos' }> => b.kind === 'photos');
  const bodyH = BODY_BOTTOM - BODY_TOP;
  const visualRows = charts.length ? Math.ceil(charts.length / 2) : 0;
  const reserved = (visualRows ? visualRows * CHART_MIN_H + GAP : 0) + (photos.length ? 2.4 * photos.length + GAP : 0);

  for (const pt of FONT_STEPS) {
    if (piecesHeight(text, pt) <= bodyH - reserved) return [{ slide, part: 0, pt, text, charts, photos }];
  }
  // Too much for one page: continue the text at the smallest size.
  const pages: Page[] = [];
  let queue = [...text];
  let current: Piece[] = [];
  let used = 0;
  const flush = () => { pages.push({ slide, part: pages.length, pt: MIN_PT, text: current, charts: [], photos: [] }); current = []; used = 0; };
  while (queue.length) {
    const p = queue.shift()!;
    const h = blockHeight(p.b, MIN_PT) + (current.length ? GAP : 0);
    if (used + h <= bodyH) { current.push(p); used += h; continue; }
    const room = bodyH - used - (current.length ? GAP : 0);
    const [head, rest] = splitPiece(p, MIN_PT, room);
    if (rest && blockHeight(head.b, MIN_PT) <= room) { current.push(head); queue = [rest, ...queue]; flush(); continue; }
    if (current.length) { flush(); queue = [p, ...queue]; continue; }
    // A single item taller than a page: it gets the page to itself.
    current.push(head); if (rest) queue = [rest, ...queue]; flush();
  }
  if (current.length) flush();
  if (charts.length || photos.length) pages.push({ slide, part: pages.length, pt: MIN_PT, text: [], charts, photos });
  return pages;
}

/** An embeddable picture: data URL plus its pixel size (for fitting without distortion). */
export interface EmbeddedImage { data: string; w: number; h: number }
export type ImageLoader = (src: string) => Promise<EmbeddedImage | null>;

/** Browser image loader: fetch (blob:/data:/same-origin) → data URL, and read its size. */
export const loadImage: ImageLoader = async (src) => {
  try {
    const data = src.startsWith('data:') ? src : await fetch(src).then(async (r) => {
      if (!r.ok) throw new Error(String(r.status));
      const blob = await r.blob();
      return new Promise<string>((res, rej) => { const fr = new FileReader(); fr.onload = () => res(String(fr.result)); fr.onerror = rej; fr.readAsDataURL(blob); });
    });
    const size = await new Promise<{ w: number; h: number }>((res) => {
      const img = new Image();
      const done = (w: number, h: number) => res({ w: w || 4, h: h || 3 });
      img.onload = () => done(img.naturalWidth, img.naturalHeight);
      img.onerror = () => done(4, 3);
      setTimeout(() => done(4, 3), 5000);
      img.src = data;
    });
    return { data, ...size };
  } catch {
    return null;
  }
};

const shortDay = (t: number) => new Date(t).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });

function addChart(pptx: PptxGenJS, s: PptxGenJS.Slide, b: Extract<SlideBlock, { kind: 'chart' }>, x: number, y: number, w: number, h: number, colour: string) {
  // One shared time axis; a series with no reading at a time leaves a gap.
  const times = [...new Set(b.series.flatMap((sr) => sr.points.map((p) => p.t)))].sort((a, c) => a - c);
  const labels = times.map(shortDay);
  const data = b.series.map((sr) => {
    const at = new Map(sr.points.map((p) => [p.t, p.v]));
    return { name: sr.name, labels, values: times.map((t) => (at.has(t) ? (at.get(t) as number) : null)) as number[] };
  });
  const band = b.band && (b.band.low != null || b.band.high != null) ? ` · normal ${b.band.low ?? ''}–${b.band.high ?? ''}` : '';
  s.addText(`${(b.heading ?? '').toUpperCase()}${b.unit ? ` (${b.unit})` : ''}${band}`, { x, y, w, h: 0.3, fontFace: FONT, fontSize: 11, bold: true, color: hex(colour), margin: 0 });
  s.addChart(pptx.ChartType.line, data, {
    x, y: y + 0.32, w, h: Math.max(0.8, h - 0.32),
    chartColors: SERIES_COLOURS.slice(0, data.length).map(hex), lineSize: 2, lineDataSymbolSize: 5,
    showLegend: data.length > 1, legendPos: 't', legendFontSize: 9,
    catAxisLabelFontSize: 8, valAxisLabelFontSize: 8, catAxisLabelFrequency: String(Math.max(1, Math.ceil(labels.length / 6))),
    valGridLine: { color: 'EAECF0', size: 0.5 }, displayBlanksAs: 'gap',
  });
}

function addTextBlock(s: PptxGenJS.Slide, { b, startAt }: Piece, y: number, pt: number, colour: string): number {
  const h = blockHeight(b, pt);
  let top = y;
  if ('heading' in b && b.heading) {
    s.addText(b.heading.toUpperCase(), { x: M, y: top, w: BODY_W, h: lh(pt * 0.8), fontFace: FONT, fontSize: Math.round(pt * 0.8), bold: true, color: hex(colour), margin: 0, valign: 'top' });
    top += lh(pt * 0.8) + 0.08;
  }
  const rest = h - (top - y);
  const base = { fontFace: FONT, fontSize: pt, color: '101828', valign: 'top' as const, margin: 0 };
  switch (b.kind) {
    case 'bullets':
      s.addText(b.items.map((t) => ({ text: t, options: { bullet: { indent: 18 }, paraSpaceAfter: 4, breakLine: true } })), { ...base, x: M, y: top, w: BODY_W, h: rest, fit: 'shrink' });
      break;
    case 'steps':
      s.addText(b.items.map((t) => ({ text: t, options: { bullet: { type: 'number' as const, numberStartAt: startAt ?? 1, indent: 22 }, paraSpaceAfter: 4, breakLine: true } })), { ...base, x: M, y: top, w: BODY_W, h: rest, fit: 'shrink' });
      break;
    case 'kv':
      s.addTable(b.rows.map(([k, v]) => [
        { text: k, options: { bold: true, color: '475467' } },
        { text: v },
      ]), { x: M, y: top, w: BODY_W, colW: [BODY_W * 0.3, BODY_W * 0.7], fontFace: FONT, fontSize: pt, color: '101828', valign: 'top', margin: [3, 6, 3, 0], border: { type: 'solid', pt: 0.5, color: 'EAECF0' }, autoPage: false });
      break;
    case 'table': {
      const cw = BODY_W / Math.max(1, b.head.length);
      s.addTable([
        b.head.map((t) => ({ text: t, options: { bold: true, color: 'FFFFFF', fill: { color: hex(colour) } } })),
        ...b.rows.map((r, i) => r.map((t) => ({ text: t, options: i % 2 ? { fill: { color: 'F9FAFB' } } : {} }))),
      ], { x: M, y: top, w: BODY_W, colW: b.head.map(() => cw), fontFace: FONT, fontSize: pt - 2, color: '101828', valign: 'top', margin: 4, border: { type: 'solid', pt: 0.5, color: 'EAECF0' }, autoPage: false });
      break;
    }
    case 'callout': {
      const t = TONE[b.tone];
      s.addShape('rect', { x: M, y: top, w: 0.12, h: rest, fill: { color: hex(t.border) }, line: { color: hex(t.border) } });
      s.addText(b.text, { ...base, x: M + 0.12, y: top, w: BODY_W - 0.12, h: rest, bold: true, color: hex(t.text), fill: { color: hex(t.bg) }, margin: [6, 10, 6, 14], valign: 'middle', fit: 'shrink' });
      break;
    }
  }
  return y + h;
}

async function addPhotos(s: PptxGenJS.Slide, b: Extract<SlideBlock, { kind: 'photos' }>, y: number, h: number, colour: string, images: Map<string, EmbeddedImage | null>): Promise<number> {
  let top = y;
  if (b.heading) {
    s.addText(b.heading.toUpperCase(), { x: M, y: top, w: BODY_W, h: 0.3, fontFace: FONT, fontSize: 13, bold: true, color: hex(colour), margin: 0 });
    top += 0.38;
  }
  const n = b.photos.length;
  const cols = Math.min(3, Math.max(1, n));
  const rows = Math.ceil(n / cols);
  const cellW = (BODY_W - (cols - 1) * 0.25) / cols;
  const cellH = (y + h - top) / rows;
  const imgH = Math.max(0.6, cellH - 0.4);
  let omitted = 0;
  b.photos.forEach((p, i) => {
    const cx = M + (i % cols) * (cellW + 0.25);
    const cy = top + Math.floor(i / cols) * cellH;
    const img = images.get(p.src);
    if (img) {
      const k = Math.min(cellW / img.w, imgH / img.h);
      const w = img.w * k; const ih = img.h * k;
      s.addImage({ data: img.data, x: cx + (cellW - w) / 2, y: cy + (imgH - ih) / 2, w, h: ih, altText: p.caption || 'Clinical photograph' });
    } else {
      omitted++;
      s.addText('Photograph could not be added', { x: cx, y: cy, w: cellW, h: imgH, fontFace: FONT, fontSize: 12, color: '667085', align: 'center', valign: 'middle', fill: { color: 'F2F4F7' } });
    }
    s.addText(p.caption || '', { x: cx, y: cy + imgH + 0.04, w: cellW, h: 0.3, fontFace: FONT, fontSize: 11, color: '475467', margin: 0, fit: 'shrink' });
  });
  return omitted;
}

export interface PptxResult {
  blob: Blob;
  fileName: string;
  /** Pages in the file (continuations included). */
  pageCount: number;
  /** Photographs that could not be embedded (the caller says so). */
  omittedPhotos: number;
}

export function briefingFileName(b: Pick<Briefing, 'ref' | 'builtAt'>): string {
  const ref = String(b.ref || 'patient').replace(/[^A-Za-z0-9-]+/g, '-').replace(/^-+|-+$/g, '') || 'patient';
  const d = b.builtAt;
  const date = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  return `briefing-${ref}-${date}.pptx`;
}

/** Build the .pptx. Returns the file; the caller saves it. */
export async function briefingToPptx(briefing: Briefing, opts: { images?: ImageLoader } = {}): Promise<PptxResult> {
  const PptxGenJSCtor = (await import('pptxgenjs')).default;
  const pptx = new PptxGenJSCtor();
  pptx.layout = 'LAYOUT_WIDE'; // 13.333 × 7.5 in
  pptx.title = briefingKind(briefing);
  pptx.company = 'University of Nigeria Teaching Hospital';
  pptx.author = 'UNTH Plastic Surgery Assistant';

  const pages = briefing.slides.flatMap(paginate);

  // Embed each photograph once.
  const load = opts.images ?? loadImage;
  const srcs = [...new Set(pages.flatMap((p) => p.photos.flatMap((b) => b.photos.map((ph) => ph.src))))];
  const images = new Map<string, EmbeddedImage | null>(await Promise.all(srcs.map(async (src) => [src, await load(src)] as const)));

  let omittedPhotos = 0;
  for (let i = 0; i < pages.length; i++) {
    const pg = pages[i];
    const { slide } = pg;
    const colour = SECTION_COLOUR[slide.section] ?? '#0f3d5e';
    const s = pptx.addSlide();
    s.background = { color: 'FFFFFF' };
    s.addShape('rect', { x: 0, y: 0, w: PAGE_W, h: HEAD_H, fill: { color: hex(colour) }, line: { color: hex(colour) } });
    const isTitle = slide.section === 'title';
    const label = isTitle ? (slide.subtitle ? '' : briefingKind(briefing)) : SECTION_LABEL[slide.section];
    if (label) s.addText(label.toUpperCase(), { x: M, y: 0.18, w: 9, h: 0.28, fontFace: FONT, fontSize: 11, bold: true, color: 'FFFFFF', charSpacing: 1, margin: 0 });
    s.addText(`${slide.title}${pg.part ? ' (cont.)' : ''}`, { x: M, y: 0.46, w: PAGE_W - 2 * M - (slide.draft ? 2.6 : 0), h: 0.55, fontFace: FONT, fontSize: isTitle ? 30 : 26, bold: true, color: 'FFFFFF', margin: 0, fit: 'shrink' });
    if (slide.subtitle) s.addText(slide.subtitle, { x: M, y: 0.98, w: PAGE_W - 2 * M, h: 0.3, fontFace: FONT, fontSize: 13, color: 'FFFFFF', margin: 0 });
    if (slide.draft) {
      s.addText('DRAFT: awaiting sign-off', { x: PAGE_W - M - 2.5, y: 0.2, w: 2.5, h: 0.36, fontFace: FONT, fontSize: 11, bold: true, color: '93370D', fill: { color: 'FEF0C7' }, align: 'center', valign: 'middle' });
    }

    let y = BODY_TOP;
    for (const p of pg.text) y = addTextBlock(s, p, y, pg.pt, colour) + GAP;
    if (pg.charts.length) {
      const rows = Math.ceil(pg.charts.length / 2);
      const area = (pg.photos.length ? (BODY_BOTTOM - y) / 2 : BODY_BOTTOM - y);
      const ch = Math.max(1.4, area / rows - (rows > 1 ? GAP : 0));
      const cw = pg.charts.length > 1 ? (BODY_W - 0.4) / 2 : BODY_W;
      pg.charts.forEach((c, k) => addChart(pptx, s, c, M + (k % 2) * (cw + 0.4), y + Math.floor(k / 2) * (ch + GAP), cw, ch, colour));
      y += rows * (ch + GAP);
    }
    if (pg.photos.length) {
      const each = (BODY_BOTTOM - y) / pg.photos.length;
      for (const ph of pg.photos) { omittedPhotos += await addPhotos(s, ph, y, each - GAP, colour, images); y += each; }
    }

    // Footer: patient, where, page number.
    s.addShape('line', { x: 0, y: 7.0, w: PAGE_W, h: 0, line: { color: hex(colour), width: 2 } });
    s.addText(`${briefing.patientName} · ${briefing.where}`, { x: M, y: 7.06, w: 9, h: 0.32, fontFace: FONT, fontSize: 10, color: '475467', margin: 0 });
    s.addText(`${i + 1} / ${pages.length}`, { x: PAGE_W - M - 2, y: 7.06, w: 2, h: 0.32, fontFace: FONT, fontSize: 10, color: '475467', align: 'right', margin: 0 });

    if (slide.notes.length) s.addNotes(slide.notes.map((n) => `• ${n}`).join('\n'));
  }

  const bytes = (await pptx.write({ outputType: 'arraybuffer' })) as ArrayBuffer;
  const blob = new Blob([bytes], { type: 'application/vnd.openxmlformats-officedocument.presentationml.presentation' });
  return { blob, fileName: briefingFileName(briefing), pageCount: pages.length, omittedPhotos };
}

/** Build and save the file on this device. */
export async function downloadBriefingPptx(briefing: Briefing): Promise<PptxResult> {
  const res = await briefingToPptx(briefing);
  const url = URL.createObjectURL(res.blob);
  const a = document.createElement('a');
  a.href = url; a.download = res.fileName;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 10_000);
  return res;
}
