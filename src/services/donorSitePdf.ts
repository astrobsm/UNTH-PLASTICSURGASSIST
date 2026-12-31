/**
 * Donor site Phase 5 PDFs: the one-page case note and the dermatology letter
 * with the chosen photographs. The words come from src/clinical/donorSite/outputs.ts;
 * this file only lays them out. jsPDF is loaded on demand by the caller.
 */
import {
  addBodyText, addBulletList, addFooter, addPDFHeader, addSectionHeader, createPDF, PDF_MARGINS,
} from '../utils/pdfUtils';
import { photoDataUrl } from './woundMonitorPdfService';
import type { GraftSite, SeriesPoint } from './skinGraftService';
import type { DonorPatient } from '../clinical/donorSite/outputs';

const PAGE_LIMIT = 268; // mm: below this the one page is full
const file = (s: string) => s.replace(/[^\w]+/g, '_').replace(/^_|_$/g, '');

/** Closure against day, closed spells shaded, breakdowns lettered — drawn in the PDF. */
function miniCurve(pdf: ReturnType<typeof createPDF>, site: GraftSite, y: number): number {
  const pts = site.series.filter((p) => p.day != null && p.closurePct != null).map((p) => ({ d: p.day as number, v: p.closurePct as number }));
  if (pts.length < 2) return y;
  const marks = site.donorMarkers || [];
  const x0 = PDF_MARGINS.left + 10, w = 175, h = 32, top = y + 2;
  const dMax = Math.max(...pts.map((p) => p.d), ...marks.map((m) => m.day), 1);
  const X = (d: number) => x0 + (d / dMax) * w;
  const Y = (v: number) => top + h - (v / 100) * h;
  for (const c of site.donorCycles?.closedPeriods || []) {
    pdf.setFillColor(220, 252, 231);
    pdf.rect(X(c.fromDay), top, Math.max(0.5, X(c.toDay ?? pts[pts.length - 1].d) - X(c.fromDay)), h, 'F');
  }
  pdf.setDrawColor(150, 150, 150); pdf.setLineWidth(0.2);
  pdf.line(x0, top, x0, top + h); pdf.line(x0, top + h, x0 + w, top + h);
  pdf.setFontSize(7); pdf.setTextColor(90, 90, 90);
  pdf.text('100%', x0 - 9, Y(100) + 1); pdf.text('0', x0 - 4, Y(0) + 1);
  pdf.setDrawColor(22, 163, 74); pdf.setLineWidth(0.5);
  for (let i = 1; i < pts.length; i++) pdf.line(X(pts[i - 1].d), Y(pts[i - 1].v), X(pts[i].d), Y(pts[i].v));
  pdf.setTextColor(185, 28, 28);
  // Letters closer than ~5 mm go on the next row, so none overlap.
  const rows: number[] = [];
  for (const m of [...marks].sort((p, q) => p.day - q.day)) {
    const x = X(m.day);
    let row = rows.findIndex((lx) => x - lx >= 5);
    if (row === -1) { row = rows.length; rows.push(x); } else rows[row] = x;
    pdf.setDrawColor(185, 28, 28); pdf.setLineWidth(0.2);
    pdf.line(x, top, x, top + h);
    pdf.text(m.code, x + 0.5, top + 3 + row * 3);
  }
  pdf.setTextColor(90, 90, 90);
  pdf.text(`day 0 to ${dMax} · shaded = closed · B = breakdown, T = treatment, S = swab, Bx = biopsy, R = result`, x0, top + h + 4);
  pdf.setTextColor(0, 0, 0);
  return top + h + 7;
}

export async function downloadDonorCaseNotePdf(note: { title: string; sections: { heading: string; lines: string[] }[] }, patient: DonorPatient, site: GraftSite) {
  const pdf = createPDF();
  let y = addPDFHeader(pdf, note.title, `${patient.name}${patient.hospitalNumber ? ` · ${patient.hospitalNumber}` : ''}`);
  let cut = false;
  for (const s of note.sections) {
    if (y > PAGE_LIMIT - 12) { cut = true; break; }
    y = addSectionHeader(pdf, s.heading, y + 1);
    const room = Math.max(1, Math.floor((PAGE_LIMIT - y) / 4.4));
    const lines = s.lines.length > room ? [...s.lines.slice(0, room - 1), `… ${s.lines.length - room + 1} more in the app`] : s.lines;
    if (lines.length < s.lines.length) cut = true;
    y = addBulletList(pdf, lines, y, { fontSize: 9, lineHeight: 4.2 });
    if (s.heading === 'Cycles' && y < PAGE_LIMIT - 45) y = miniCurve(pdf, site, y);
  }
  if (y < PAGE_LIMIT) addBodyText(pdf, `Draft thresholds: awaiting consultant approval.${cut ? ' Shortened to one page; the full record is in the app.' : ''}`, Math.min(y + 2, PAGE_LIMIT + 4), { fontSize: 8 });
  addFooter(pdf);
  pdf.save(`Donor_site_case_note_${file(patient.hospitalNumber || patient.name)}_${new Date().toISOString().slice(0, 10)}.pdf`);
}

export async function downloadDonorLetterPdf(letter: string, patient: DonorPatient, photos: SeriesPoint[], urgent: boolean) {
  const pdf = createPDF();
  let y = addPDFHeader(pdf, `Referral to Dermatology${urgent ? ' (URGENT)' : ''}`, `${patient.name}${patient.hospitalNumber ? ` · ${patient.hospitalNumber}` : ''}`);
  for (const para of letter.split('\n')) {
    if (y > 275) { pdf.addPage(); y = PDF_MARGINS.top; }
    y = para.trim() ? addBodyText(pdf, para, y, { fontSize: 10, lineHeight: 4.6 }) : y + 2.5;
  }
  if (photos.length) {
    pdf.addPage();
    y = addSectionHeader(pdf, 'Photographs', PDF_MARGINS.top);
    const cellW = 92, cellH = 110;
    for (let i = 0; i < photos.length; i++) {
      const p = photos[i];
      const img = await photoDataUrl(p.imageUrl);
      const col = i % 2, row = Math.floor(i / 2);
      const x = PDF_MARGINS.left + col * (cellW + 6), top = y + 2 + row * (cellH + 6);
      let capY = top + 12;
      if (img) {
        const k = Math.min(cellW / img.w, (cellH - 10) / img.h);
        pdf.addImage(img.data, 'JPEG', x, top, img.w * k, img.h * k);
        capY = top + img.h * k + 4;
      } else {
        pdf.setFontSize(9); pdf.text('Photograph not available on this device.', x, top + 8);
      }
      pdf.setFontSize(9);
      pdf.text(`${String(p.capturedAt).slice(0, 10)}${p.day != null ? ` · day ${p.day}` : ''}${p.closurePct != null ? ` · ${p.closurePct.toFixed(0)}% closed` : ''}${p.scaleReliable ? '' : ' · no scale'}`, x, capY);
    }
  }
  addFooter(pdf);
  pdf.save(`Referral_Dermatology_${file(patient.hospitalNumber || patient.name)}_${new Date().toISOString().slice(0, 10)}.pdf`);
}
