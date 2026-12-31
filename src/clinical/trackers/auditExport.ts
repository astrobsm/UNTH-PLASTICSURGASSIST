/**
 * Outcome audit exports: PDF, Excel and CSV. Loaded only when the user taps an
 * export button (OutcomeAuditPage imports this module dynamically), so jsPDF
 * and SheetJS never weigh on the first page load.
 *
 * The report carries hospital numbers only (api/_lib/outcomeAudit.js); these
 * exports print what is in it and add nothing.
 */
import autoTable from 'jspdf-autotable';
import { createPDF, loadPdfLibrary } from '../../utils/pdfUtils';
import { auditTables, toCsv } from '../../../api/_lib/outcomeAudit.js';

const fileBase = (r: any) => `outcome-audit_${r.period.from}_to_${r.period.to}`;

function download(blob: Blob, name: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = name;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 5000);
}

export function exportAuditCsv(report: any) {
  const { activity, events } = auditTables(report);
  const csv = [toCsv(activity), '', toCsv(events)].join('\r\n');
  download(new Blob(['﻿' + csv], { type: 'text/csv;charset=utf-8' }), `${fileBase(report)}.csv`);
}

export async function exportAuditExcel(report: any) {
  const XLSX = await import('xlsx');
  const { activity, events } = auditTables(report);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet(activity), 'Monthly activity');
  XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet(events), 'Complications');
  XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet([['Measure', 'Definition'], ...Object.entries(report.definitions || {})]), 'Definitions');
  XLSX.writeFile(wb, `${fileBase(report)}.xlsx`);
}

export async function exportAuditPdf(report: any) {
  await loadPdfLibrary();
  const doc = createPDF('landscape');
  const { activity, events } = auditTables(report);
  let y = 14;
  doc.setFontSize(14); doc.setFont('times', 'bold');
  doc.text('Plastic Surgery Unit, UNTH — Outcome audit', 14, y); y += 6;
  doc.setFontSize(10); doc.setFont('times', 'normal');
  doc.text(`Period ${report.period.from} to ${report.period.to}. Generated ${new Date(report.generatedAt).toLocaleString()}. Hospital numbers only; no names.`, 14, y); y += 5;
  doc.setTextColor(150, 90, 0);
  doc.text(String(report.draft || ''), 14, y); y += 4;
  doc.setTextColor(0, 0, 0);

  autoTable(doc, { startY: y, head: [activity[0].map(String)], body: activity.slice(1).map(r => r.map(String)), theme: 'grid', styles: { fontSize: 8.5, cellPadding: 1.2 }, headStyles: { fillColor: [37, 99, 235] }, margin: { left: 14, right: 14 } });
  y = (doc as any).lastAutoTable.finalY + 6;

  const w = report.woundOutcomes || {};
  const rates = report.rates || {};
  const fmt = (v: number | null) => (v == null ? '—' : `${v}`);
  autoTable(doc, {
    startY: y, theme: 'plain', styles: { fontSize: 9, cellPadding: 0.8 }, margin: { left: 14, right: 14 },
    body: [
      ['Wounds opened', String(w.newWounds ?? 0), 'Wounds healed', String(w.healedWounds ?? 0), 'Open now', String(w.openNow ?? 0), 'Open > 12 weeks', String(w.openOver12Weeks ?? 0)],
      ['SSI per 100 operations', fmt(rates.ssiPer100Operations), 'Return to theatre per 100 operations', fmt(rates.returnToTheatrePer100Operations), '30-day readmission per 100 admissions', fmt(rates.readmissionPer100Admissions), 'Deaths per 100 admissions', fmt(rates.deathsPer100Admissions)],
    ],
  });
  y = (doc as any).lastAutoTable.finalY + 6;

  if (events.length > 1) {
    autoTable(doc, { startY: y, head: [events[0].map(String)], body: events.slice(1).map(r => r.map(String)), theme: 'grid', styles: { fontSize: 8.5, cellPadding: 1.2 }, headStyles: { fillColor: [185, 28, 28] }, margin: { left: 14, right: 14 } });
    y = (doc as any).lastAutoTable.finalY + 6;
  }
  autoTable(doc, {
    startY: y, head: [['Measure', 'Definition (draft, awaiting UNTH confirmation)']],
    body: Object.entries(report.definitions || {}).map(([k, v]) => [k, String(v)]),
    theme: 'grid', styles: { fontSize: 8, cellPadding: 1 }, columnStyles: { 0: { cellWidth: 40 } }, margin: { left: 14, right: 14 },
  });
  if (report.unavailable?.length) {
    y = (doc as any).lastAutoTable.finalY + 5;
    doc.setFontSize(9);
    doc.text(`Sources that could not be read: ${report.unavailable.join(', ')}`, 14, y);
  }
  doc.save(`${fileBase(report)}.pdf`);
}
