/**
 * Export the scribe's documents: PDF (jsPDF, the app's institutional header),
 * Word (an HTML document Word opens natively as .doc) and plain text.
 */
import autoTable from 'jspdf-autotable';
import { createPDF, PDF_INSTITUTION } from '../../utils/pdfUtils';
import { letterText } from './documents';
import type { MedicalReport, ScribeDocument } from './types';

const M = 18;          // margin, mm
const NAVY: [number, number, number] = [0, 31, 63];

function download(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}

export const safeFilename = (s: string) => s.replace(/[^\w\- ]+/g, '').trim().replace(/\s+/g, '_').slice(0, 60) || 'document';

// ── PDF ────────────────────────────────────────────────────────────────────

function letterhead(pdf: ReturnType<typeof createPDF>, unit?: string): number {
  const w = pdf.internal.pageSize.getWidth();
  pdf.setFillColor(...NAVY);
  pdf.rect(0, 0, w, 3, 'F');
  pdf.setFont('times', 'bold');
  pdf.setFontSize(13);
  pdf.setTextColor(...NAVY);
  pdf.text(PDF_INSTITUTION.name, w / 2, 13, { align: 'center' });
  pdf.setFont('times', 'normal');
  pdf.setFontSize(10);
  pdf.setTextColor(60, 60, 60);
  pdf.text(unit || PDF_INSTITUTION.department, w / 2, 18.5, { align: 'center' });
  pdf.text(PDF_INSTITUTION.location, w / 2, 23, { align: 'center' });
  pdf.setDrawColor(...NAVY);
  pdf.setLineWidth(0.4);
  pdf.line(M, 26.5, w - M, 26.5);
  pdf.setTextColor(20, 20, 20);
  return 33;
}

function footer(pdf: ReturnType<typeof createPDF>, text: string) {
  const n = pdf.getNumberOfPages();
  const w = pdf.internal.pageSize.getWidth();
  const h = pdf.internal.pageSize.getHeight();
  for (let i = 1; i <= n; i++) {
    pdf.setPage(i);
    pdf.setFont('times', 'italic');
    pdf.setFontSize(8);
    pdf.setTextColor(110, 110, 110);
    const lines = pdf.splitTextToSize(text, w - 2 * M - 20);
    pdf.text(lines, M, h - 10);
    pdf.text(`Page ${i} of ${n}`, w - M, h - 10, { align: 'right' });
  }
}

class Flow {
  y: number;
  constructor(public pdf: ReturnType<typeof createPDF>, y: number, private unit?: string) { this.y = y; }
  get w() { return this.pdf.internal.pageSize.getWidth() - 2 * M; }
  ensure(h: number) {
    if (this.y + h > this.pdf.internal.pageSize.getHeight() - 18) {
      this.pdf.addPage();
      this.y = letterhead(this.pdf, this.unit);
    }
  }
  text(s: string, opts: { size?: number; bold?: boolean; italic?: boolean; indent?: number; gap?: number; color?: [number, number, number] } = {}) {
    const size = opts.size ?? 10.5;
    this.pdf.setFont('times', opts.bold ? 'bold' : opts.italic ? 'italic' : 'normal');
    this.pdf.setFontSize(size);
    this.pdf.setTextColor(...(opts.color || [20, 20, 20]));
    const lines: string[] = this.pdf.splitTextToSize(s, this.w - (opts.indent || 0));
    const lh = size * 0.42;
    for (const line of lines) {
      this.ensure(lh);
      this.pdf.text(line, M + (opts.indent || 0), this.y);
      this.y += lh;
    }
    this.y += opts.gap ?? 1.5;
  }
  bullet(s: string) {
    this.pdf.setFont('times', 'normal');
    this.pdf.setFontSize(10.5);
    const lines: string[] = this.pdf.splitTextToSize(s, this.w - 5);
    const lh = 4.4;
    lines.forEach((line, i) => {
      this.ensure(lh);
      if (i === 0) this.pdf.text('•', M + 1, this.y);
      this.pdf.text(line, M + 5, this.y);
      this.y += lh;
    });
    this.y += 0.8;
  }
  heading(s: string) {
    this.ensure(12);
    this.y += 2;
    this.pdf.setFont('times', 'bold');
    this.pdf.setFontSize(12);
    this.pdf.setTextColor(...NAVY);
    this.pdf.text(s, M, this.y);
    this.y += 1.5;
    this.pdf.setDrawColor(200, 210, 225);
    this.pdf.setLineWidth(0.2);
    this.pdf.line(M, this.y, M + this.w, this.y);
    this.y += 4.5;
  }
  table(columns: string[], rows: string[][]) {
    autoTable(this.pdf as any, {
      startY: this.y,
      head: [columns],
      body: rows,
      margin: { left: M, right: M, top: 33 },
      styles: { font: 'times', fontSize: 9, cellPadding: 1.6, overflow: 'linebreak', valign: 'top' },
      headStyles: { fillColor: NAVY, textColor: 255, fontStyle: 'bold' },
      alternateRowStyles: { fillColor: [245, 247, 250] },
      // Redraw the letterhead on every page the table touches (identical on the first).
      didDrawPage: () => { letterhead(this.pdf, this.unit); },
    });
    this.y = ((this.pdf as any).lastAutoTable?.finalY ?? this.y) + 4;
  }
}

export function summaryPdf(doc: ScribeDocument, unit?: string) {
  const pdf = createPDF();
  const f = new Flow(pdf, letterhead(pdf, unit), unit);
  f.text(doc.title.toUpperCase(), { size: 16, bold: true, color: NAVY, gap: 1 });
  f.text(doc.subtitle, { size: 11, gap: 4 });
  f.table(['', ''], doc.meta.map((m) => [m.label, m.value]));
  for (const s of doc.sections) {
    f.heading(s.heading);
    for (const p of s.paragraphs || []) f.text(p, { gap: 2.5 });
    if (s.table && s.table.rows.length) f.table(s.table.columns, s.table.rows);
    for (const b of s.bullets || []) f.bullet(b);
  }
  footer(pdf, doc.footer);
  return pdf;
}

export function letterPdf(r: MedicalReport) {
  const pdf = createPDF();
  const f = new Flow(pdf, letterhead(pdf, r.author.unit), r.author.unit);
  const dateStr = new Date(r.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
  pdf.setFont('times', 'normal');
  pdf.setFontSize(10.5);
  pdf.text(dateStr, M + f.w, f.y, { align: 'right' });
  f.y += 6;
  const to = [[r.recipient.title, r.recipient.name].filter(Boolean).join(' '), r.recipient.institution, ...r.recipient.address.split('\n')]
    .map((x) => x.trim()).filter(Boolean);
  for (const line of to) f.text(line, { gap: 0 });
  f.y += 6;
  f.text(r.salutation, { gap: 3 });
  f.text(r.subject, { bold: true, gap: 4 });
  for (const p of r.paragraphs) f.text(p, { gap: 3.5 });
  for (const l of r.lists) {
    f.text(l.heading, { bold: true, gap: 1 });
    for (const i of l.items) f.bullet(i);
    f.y += 2;
  }
  f.y += 2;
  f.text(r.closing, { gap: 16 });
  f.text(r.author.name, { bold: true, gap: 0 });
  f.text([r.author.role, r.author.unit].filter(Boolean).join(', '), { gap: 0 });
  if (r.author.hospital) f.text(r.author.hospital, { gap: 0 });
  footer(pdf, 'Confidential medical information. Intended only for the named recipient.');
  return pdf;
}

export function downloadSummaryPdf(doc: ScribeDocument, unit?: string) {
  summaryPdf(doc, unit).save(`Clinical_Summary_${safeFilename(doc.subtitle)}.pdf`);
}
export function downloadLetterPdf(r: MedicalReport, patientName: string) {
  letterPdf(r).save(`Medical_Report_${safeFilename(patientName)}.pdf`);
}

// ── Word ───────────────────────────────────────────────────────────────────

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const WORD_STYLE = `body{font-family:Georgia,'Times New Roman',serif;font-size:11pt;color:#111}
h1{font-size:16pt;color:#001f3f;margin:0 0 2pt}h2{font-size:12pt;color:#001f3f;border-bottom:1px solid #c8d2e1;margin:14pt 0 4pt}
table{border-collapse:collapse;width:100%;margin:4pt 0}td,th{border:1px solid #c8d2e1;padding:3pt 5pt;vertical-align:top;font-size:9.5pt}
th{background:#001f3f;color:#fff;text-align:left}.head{text-align:center;color:#001f3f}.muted{color:#555;font-size:9pt}`;

function wordShell(title: string, body: string) {
  return `<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" xmlns="http://www.w3.org/TR/REC-html40"><head><meta charset="utf-8"><title>${esc(title)}</title><style>${WORD_STYLE}</style></head><body>${body}</body></html>`;
}

const head = (unit?: string) =>
  `<p class="head"><b>${esc(PDF_INSTITUTION.name)}</b><br>${esc(unit || PDF_INSTITUTION.department)}<br>${esc(PDF_INSTITUTION.location)}</p><hr>`;

export function summaryWordHtml(doc: ScribeDocument, unit?: string): string {
  let b = head(unit) + `<h1>${esc(doc.title)}</h1><p>${esc(doc.subtitle)}</p><table>${doc.meta.map((m) => `<tr><td><b>${esc(m.label)}</b></td><td>${esc(m.value)}</td></tr>`).join('')}</table>`;
  for (const s of doc.sections) {
    b += `<h2>${esc(s.heading)}</h2>`;
    for (const p of s.paragraphs || []) b += `<p>${esc(p)}</p>`;
    if (s.table && s.table.rows.length) {
      b += `<table><tr>${s.table.columns.map((c) => `<th>${esc(c)}</th>`).join('')}</tr>${s.table.rows.map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</table>`;
    }
    if (s.bullets?.length) b += `<ul>${s.bullets.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>`;
  }
  b += `<p class="muted"><i>${esc(doc.footer)}</i></p>`;
  return wordShell(doc.title, b);
}

export function letterWordHtml(r: MedicalReport): string {
  const date = new Date(r.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
  const to = [[r.recipient.title, r.recipient.name].filter(Boolean).join(' '), r.recipient.institution, ...r.recipient.address.split('\n')].map((x) => x.trim()).filter(Boolean);
  let b = head(r.author.unit) + `<p style="text-align:right">${esc(date)}</p><p>${to.map(esc).join('<br>')}</p><p>${esc(r.salutation)}</p><p><b>${esc(r.subject)}</b></p>`;
  for (const p of r.paragraphs) b += `<p>${esc(p)}</p>`;
  for (const l of r.lists) b += `<p><b>${esc(l.heading)}</b></p><ul>${l.items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>`;
  b += `<p>${esc(r.closing)}</p><br><br><p><b>${esc(r.author.name)}</b><br>${esc([r.author.role, r.author.unit].filter(Boolean).join(', '))}${r.author.hospital ? `<br>${esc(r.author.hospital)}` : ''}</p>`;
  b += `<p class="muted"><i>Confidential medical information. Intended only for the named recipient.</i></p>`;
  return wordShell(r.subject, b);
}

export function downloadSummaryWord(doc: ScribeDocument, unit?: string) {
  download(new Blob(['﻿', summaryWordHtml(doc, unit)], { type: 'application/msword' }), `Clinical_Summary_${safeFilename(doc.subtitle)}.doc`);
}
export function downloadLetterWord(r: MedicalReport, patientName: string) {
  download(new Blob(['﻿', letterWordHtml(r)], { type: 'application/msword' }), `Medical_Report_${safeFilename(patientName)}.doc`);
}

// ── Sending: by hand, as everywhere in this app ────────────────────────────

/**
 * A mailto: link with the letter as the body. The app never sends on its own;
 * this opens the user's email with the letter ready, and the PDF can be
 * attached from the download.
 */
export function mailtoLink(r: MedicalReport): string | null {
  if (!r.recipient.email?.trim()) return null;
  const body = letterText(r);
  // Mail clients cut very long mailto bodies; keep it well under 2,000 characters.
  const trimmed = body.length > 1800 ? `${body.slice(0, 1700)}\n\n[Full report attached as PDF.]` : body;
  return `mailto:${encodeURIComponent(r.recipient.email.trim())}?subject=${encodeURIComponent(r.subject)}&body=${encodeURIComponent(trimmed)}`;
}
