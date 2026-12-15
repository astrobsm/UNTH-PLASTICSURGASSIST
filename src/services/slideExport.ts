/**
 * Export a meeting deck (PresentationSlide) as PowerPoint or PDF.
 *
 * Both are built from the slides' text — not screenshots — so the PowerPoint
 * stays editable and the PDF stays sharp. Images travel embedded; speaker
 * notes go into PowerPoint's presenter notes, and into the PDF only when asked
 * (a notes page after each slide). pptxgenjs and jsPDF load on demand.
 */
import type { ReactNode } from 'react';
import { toPdfSafeText, sanitizePdfDocument } from '../utils/pdfSafeText';

export interface ExportSlide {
  id: string;
  title: string;
  subtitle?: string;
  type?: 'title' | 'content' | 'summary' | 'divider';
  content?: ReactNode;
  editableContent?: string;
  plainText?: string;
  image?: string;
  imageCaption?: string;
  imageLayout?: 'side' | 'full';
  notes?: string;
}

export interface ExportDeck {
  title: string;
  slides: ExportSlide[];
  institutionName?: string;
  presenterName?: string;
  presentationDate?: string;
  logoUrl?: string;
}

export type Line = { text: string; kind: 'bullet' | 'number' | 'para' };

/** "- point", "• point", "1. point" and paragraphs, from the editor's text format. */
export function linesFromText(text: string): Line[] {
  return String(text || '').split(/\r?\n/).map((l) => l.trim()).filter(Boolean).map((l) => {
    const b = /^[-•*]\s+(.*)$/.exec(l);
    if (b) return { text: b[1], kind: 'bullet' as const };
    const n = /^\d+[.)]\s+(.*)$/.exec(l);
    if (n) return { text: n[1], kind: 'number' as const };
    return { text: l, kind: 'para' as const };
  });
}

/** Text of rendered slide markup: every leaf block (li, p, heading, row) is a line. */
export function linesFromMarkup(html: string): Line[] {
  if (!html || typeof DOMParser === 'undefined') return [];
  const doc = new DOMParser().parseFromString(`<div id="r">${html}</div>`, 'text/html');
  const BLOCK = 'li, p, h1, h2, h3, h4, h5, tr, dt, dd';
  const out: Line[] = [];
  doc.querySelectorAll(BLOCK).forEach((el) => {
    if (el.querySelector(BLOCK)) return; // only the innermost blocks
    const text = (el.textContent || '').replace(/\s+/g, ' ').trim();
    if (!text) return;
    out.push({ text, kind: el.tagName === 'LI' ? (el.parentElement?.tagName === 'OL' ? 'number' : 'bullet') : 'para' });
  });
  if (!out.length) {
    const t = (doc.getElementById('r')?.textContent || '').replace(/\s+/g, ' ').trim();
    if (t) out.push({ text: t, kind: 'para' });
  }
  return out;
}

/** The lines a slide shows: the edited text, else its plain text, else its rendered content. */
export async function slideLines(s: ExportSlide): Promise<Line[]> {
  if (s.editableContent) return linesFromText(s.editableContent);
  if (s.plainText) return linesFromText(s.plainText);
  if (!s.content) return [];
  try {
    const { renderToStaticMarkup } = await import('react-dom/server');
    return linesFromMarkup(renderToStaticMarkup(s.content as any));
  } catch { return []; }
}

/** Natural size of an image, or null if it cannot be read (gives up after 5 s). */
const imageSize = (src: string) => new Promise<{ w: number; h: number } | null>((resolve) => {
  const img = new Image();
  const t = setTimeout(() => resolve(null), 5000);
  img.onload = () => { clearTimeout(t); resolve({ w: img.naturalWidth || 1, h: img.naturalHeight || 1 }); };
  img.onerror = () => { clearTimeout(t); resolve(null); };
  img.src = src;
});

/** Fit w×h inside a box, centred. */
export function contain(w: number, h: number, box: { x: number; y: number; w: number; h: number }) {
  const k = Math.min(box.w / w, box.h / h);
  const cw = w * k; const ch = h * k;
  return { x: box.x + (box.w - cw) / 2, y: box.y + (box.h - ch) / 2, w: cw, h: ch };
}

/** Body font size that keeps a slide's text on the slide. */
export function bodySize(lines: Line[], narrow: boolean): number {
  const chars = lines.reduce((n, l) => n + l.text.length, 0) * (narrow ? 1.8 : 1);
  if (chars > 1400) return 11;
  if (chars > 1000) return 13;
  if (chars > 700) return 15;
  if (chars > 450) return 17;
  return 20;
}

const fileBase = (t: string) => (t || 'presentation').replace(/[^a-z0-9]+/gi, '-').replace(/^-|-$/g, '').slice(0, 60) || 'presentation';

function save(blob: Blob, name: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = name;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
}

const GREEN = '15803D'; const DARK = '14532D'; const PALE = 'F0FDF4'; const GREY = '4B5563';

/** PowerPoint (.pptx), 16:9, with presenter notes. */
export async function exportPptx(deck: ExportDeck): Promise<string> {
  const PptxGenJS = (await import('pptxgenjs')).default;
  const pptx = new PptxGenJS();
  pptx.layout = 'LAYOUT_16x9'; // 10 × 5.625 in
  pptx.title = deck.title;
  pptx.company = 'University of Nigeria Teaching Hospital';
  const W = 10; const H = 5.625;
  const logo = deck.logoUrl ? await imageSize(deck.logoUrl) : null;

  for (let i = 0; i < deck.slides.length; i++) {
    const s = deck.slides[i];
    const sl = pptx.addSlide();
    const lines = await slideLines(s);
    if (s.type === 'title') {
      sl.background = { color: 'FFFFFF' };
      if (deck.institutionName) sl.addText(deck.institutionName.toUpperCase(), { x: 0.5, y: 0.9, w: W - 1, h: 0.4, fontSize: 12, color: GREEN, align: 'center', charSpacing: 2 });
      sl.addText(s.title, { x: 0.5, y: 1.4, w: W - 1, h: 1.4, fontSize: 34, bold: true, color: DARK, align: 'center', fontFace: 'Georgia', fit: 'shrink' });
      if (s.subtitle) sl.addText(s.subtitle, { x: 0.5, y: 2.85, w: W - 1, h: 0.5, fontSize: 18, color: GREY, align: 'center' });
      const who = [deck.presenterName, deck.presentationDate, ...lines.map((l) => l.text)].filter(Boolean).join('\n');
      if (who) sl.addText(who, { x: 0.5, y: 3.45, w: W - 1, h: 1.6, fontSize: 13, color: GREY, align: 'center', valign: 'top' });
    } else if (s.type === 'divider') {
      sl.background = { color: DARK };
      sl.addText(s.title, { x: 0.5, y: 1.8, w: W - 1, h: 1.1, fontSize: 36, bold: true, color: 'FFFFFF', align: 'center', fontFace: 'Georgia', fit: 'shrink' });
      if (s.subtitle) sl.addText(s.subtitle, { x: 0.5, y: 2.95, w: W - 1, h: 0.6, fontSize: 18, color: 'BBF7D0', align: 'center' });
    } else {
      sl.background = { color: 'FFFFFF' };
      sl.addShape(pptx.ShapeType.rect, { x: 0, y: 0, w: W, h: 0.95, fill: { color: GREEN } });
      const tx = logo ? 1.35 : 0.4;
      sl.addText(s.title, { x: tx, y: 0.05, w: W - tx - 0.3, h: s.subtitle ? 0.6 : 0.85, fontSize: 22, bold: true, color: 'FFFFFF', fontFace: 'Georgia', valign: 'middle', fit: 'shrink' });
      if (s.subtitle) sl.addText(s.subtitle, { x: tx, y: 0.6, w: W - tx - 0.3, h: 0.3, fontSize: 12, color: 'DCFCE7' });
      const full = !!s.image && s.imageLayout === 'full';
      const side = !!s.image && !full;
      const body = { x: 0.45, y: 1.15, w: side ? 4.6 : W - 0.9, h: H - 1.75 };
      if (lines.length && !full) {
        const size = bodySize(lines, side);
        sl.addText(lines.map((l) => ({
          text: l.text,
          options: {
            bullet: l.kind === 'bullet' ? { code: '25CF' } : l.kind === 'number' ? { type: 'number' as const } : false,
            breakLine: true, paraSpaceAfter: 6,
          },
        })) as any, { ...body, fontSize: size, color: '1F2937', valign: 'top', fit: 'shrink' });
      }
      if (s.image) {
        const dim = await imageSize(s.image);
        const box = full ? { x: 0.45, y: 1.1, w: W - 0.9, h: H - 1.9 } : { x: 5.25, y: 1.15, w: 4.3, h: H - 2.05 };
        if (dim) {
          const f = contain(dim.w, dim.h, box);
          sl.addImage({ data: s.image, x: f.x, y: f.y, w: f.w, h: f.h });
        }
        if (s.imageCaption) sl.addText(s.imageCaption, { x: box.x, y: box.y + box.h + 0.02, w: box.w, h: 0.3, fontSize: 10, italic: true, color: GREY, align: 'center' });
      }
      sl.addShape(pptx.ShapeType.rect, { x: 0, y: H - 0.32, w: W, h: 0.32, fill: { color: PALE } });
      if (deck.institutionName) sl.addText(deck.institutionName, { x: 0.4, y: H - 0.32, w: 7.5, h: 0.32, fontSize: 9, color: GREEN });
      sl.addText(`${i + 1} / ${deck.slides.length}`, { x: W - 1.4, y: H - 0.32, w: 1, h: 0.32, fontSize: 9, color: GREEN, align: 'right' });
    }
    if (logo && deck.logoUrl && s.type !== 'divider') {
      const f = contain(logo.w, logo.h, { x: 0.2, y: 0.12, w: 0.95, h: 0.7 });
      sl.addImage({ data: deck.logoUrl, ...f });
    }
    if (s.notes) sl.addNotes(s.notes);
  }
  const blob = (await pptx.write({ outputType: 'blob' })) as Blob;
  const name = `${fileBase(deck.title)}.pptx`;
  save(blob, name);
  return name;
}

const hex = (h: string): [number, number, number] => [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
const imgFormat = (src: string) => (/^data:image\/png/i.test(src) ? 'PNG' : /^data:image\/webp/i.test(src) ? 'WEBP' : 'JPEG');

/** PDF, one 16:9 page per slide; `withNotes` adds a notes page after each slide that has notes. */
export async function exportPdf(deck: ExportDeck, { withNotes = false } = {}): Promise<string> {
  const { jsPDF } = await import('jspdf');
  const W = 960; const H = 540;
  const doc = sanitizePdfDocument(new jsPDF({ orientation: 'landscape', unit: 'pt', format: [W, H] }));
  const logo = deck.logoUrl ? await imageSize(deck.logoUrl) : null;
  const wrap = (t: string, w: number) => doc.splitTextToSize(toPdfSafeText(t), w) as string[];
  const fill = (c: string) => doc.setFillColor(...hex(c));
  const color = (c: string) => doc.setTextColor(...hex(c));
  const footer = (n: number) => {
    fill(PALE); doc.rect(0, H - 26, W, 26, 'F');
    doc.setFont('helvetica', 'normal'); doc.setFontSize(9); color(GREEN);
    if (deck.institutionName) doc.text(toPdfSafeText(deck.institutionName), 30, H - 9);
    doc.text(`${n} / ${deck.slides.length}`, W - 30, H - 9, { align: 'right' });
  };
  const drawLogo = () => {
    if (!logo || !deck.logoUrl) return;
    const f = contain(logo.w, logo.h, { x: 16, y: 10, w: 80, h: 56 });
    try { doc.addImage(deck.logoUrl, imgFormat(deck.logoUrl), f.x, f.y, f.w, f.h); } catch { /* unreadable logo */ }
  };

  for (let i = 0; i < deck.slides.length; i++) {
    const s = deck.slides[i];
    if (i > 0) doc.addPage([W, H], 'landscape');
    const lines = await slideLines(s);
    if (s.type === 'title') {
      doc.setFont('helvetica', 'normal'); doc.setFontSize(12); color(GREEN);
      if (deck.institutionName) doc.text(wrap(deck.institutionName.toUpperCase(), W - 120), W / 2, 110, { align: 'center' });
      doc.setFont('times', 'bold'); doc.setFontSize(36); color(DARK);
      const t = wrap(s.title, W - 140); doc.text(t, W / 2, 180, { align: 'center' });
      let y = 180 + t.length * 40;
      doc.setFont('helvetica', 'normal');
      if (s.subtitle) { doc.setFontSize(18); color(GREY); doc.text(wrap(s.subtitle, W - 160), W / 2, y + 10, { align: 'center' }); y += 40; }
      doc.setFontSize(13);
      for (const l of [deck.presenterName, deck.presentationDate, ...lines.map((x) => x.text)].filter(Boolean) as string[]) {
        doc.text(wrap(l, W - 200), W / 2, y + 20, { align: 'center' }); y += 20;
      }
      drawLogo();
    } else if (s.type === 'divider') {
      fill(DARK); doc.rect(0, 0, W, H, 'F');
      doc.setFont('times', 'bold'); doc.setFontSize(38); color('FFFFFF');
      const t = wrap(s.title, W - 140); doc.text(t, W / 2, H / 2 - 10 - (t.length - 1) * 20, { align: 'center' });
      if (s.subtitle) { doc.setFont('helvetica', 'normal'); doc.setFontSize(18); color('BBF7D0'); doc.text(wrap(s.subtitle, W - 160), W / 2, H / 2 + 40, { align: 'center' }); }
    } else {
      fill(GREEN); doc.rect(0, 0, W, 78, 'F');
      const tx = logo ? 110 : 32;
      doc.setFont('times', 'bold'); doc.setFontSize(24); color('FFFFFF');
      const t = wrap(s.title, W - tx - 30).slice(0, 2);
      doc.text(t, tx, s.subtitle ? 34 : 44 - (t.length - 1) * 12);
      if (s.subtitle) { doc.setFont('helvetica', 'normal'); doc.setFontSize(12); color('DCFCE7'); doc.text(wrap(s.subtitle, W - tx - 30)[0] || '', tx, 66); }
      drawLogo();
      const full = !!s.image && s.imageLayout === 'full';
      const side = !!s.image && !full;
      if (lines.length && !full) {
        const bw = side ? 440 : W - 70;
        let size = bodySize(lines, side) * 1.25;
        let y = 0; let laid: Array<{ l: Line; w: string[]; n: number }> = [];
        // Shrink until the text fits above the footer.
        for (; size >= 10; size -= 1) {
          doc.setFontSize(size);
          laid = []; let n = 0; y = 112;
          for (const l of lines) { if (l.kind === 'number') n += 1; const w = wrap(l.text, bw - 24); laid.push({ l, w, n }); y += w.length * size * 1.3 + size * 0.5; }
          if (y < H - 40) break;
        }
        doc.setFont('helvetica', 'normal'); color('1F2937');
        y = 112;
        for (const { l, w, n } of laid) {
          if (l.kind === 'bullet') { fill(GREEN); doc.circle(40, y - size * 0.33, 3.2, 'F'); }
          if (l.kind === 'number') { doc.setFont('helvetica', 'bold'); color(GREEN); doc.text(`${n}.`, 34, y); doc.setFont('helvetica', 'normal'); color('1F2937'); }
          doc.text(w, l.kind === 'para' ? 34 : 56, y, { lineHeightFactor: 1.3 });
          y += w.length * size * 1.3 + size * 0.5;
        }
      }
      if (s.image) {
        const dim = await imageSize(s.image);
        const box = full ? { x: 34, y: 96, w: W - 68, h: H - 160 } : { x: 500, y: 100, w: 430, h: H - 170 };
        if (dim) {
          const f = contain(dim.w, dim.h, box);
          try { doc.addImage(s.image, imgFormat(s.image), f.x, f.y, f.w, f.h); } catch { /* unreadable image */ }
        }
        if (s.imageCaption) { doc.setFont('helvetica', 'italic'); doc.setFontSize(10); color(GREY); doc.text(wrap(s.imageCaption, box.w)[0] || '', box.x + box.w / 2, box.y + box.h + 14, { align: 'center' }); }
      }
      footer(i + 1);
    }
    if (withNotes && s.notes) {
      doc.addPage([W, H], 'landscape');
      doc.setFont('helvetica', 'bold'); doc.setFontSize(13); color('92400E');
      doc.text(wrap(`Speaker notes — slide ${i + 1}: ${s.title}`, W - 60).slice(0, 2), 30, 40);
      doc.setFont('helvetica', 'normal'); color('1F2937');
      let size = 13; let w: string[] = [];
      for (; size >= 8; size -= 1) { doc.setFontSize(size); w = wrap(s.notes, W - 60); if (80 + w.length * size * 1.35 < H - 20) break; }
      doc.text(w, 30, 80, { lineHeightFactor: 1.35 });
    }
  }
  const name = `${fileBase(deck.title)}${withNotes ? '-with-notes' : ''}.pdf`;
  save(doc.output('blob'), name);
  return name;
}
