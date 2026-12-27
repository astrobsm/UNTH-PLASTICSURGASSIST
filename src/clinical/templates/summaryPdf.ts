/**
 * The review's main PDF: the structured care-plan summary (careSummary.ts),
 * with the 7-day meal plan and the dressing materials. No references — the
 * "Full record" PDF (pdf.ts) keeps every answer, score and guideline basis.
 *
 * Also the wound dressing protocol PDF, exported once the reviewer approves it.
 */
import type jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { sanitizePdfDocument } from '../../utils/pdfSafeText';
import { PDF_INSTITUTION, newJsPDF } from '../../utils/pdfUtils';
import type { MealPlan } from '../nutrition/planner';
import { mealDayRows } from '../nutrition/pdf';
import { INDOLENT_DRAFT, PHASES, type DressingPlan } from '../wound/phaseProtocol';
import { careSummary } from './careSummary';
import type { PdfMeta } from './pdf';
import type { ClinicalTemplate, TemplateData } from './types';

const GREEN: [number, number, number] = [14, 120, 90];
const AMBER: [number, number, number] = [146, 64, 14];

interface Writer { doc: jsPDF; W: number; H: number; M: number; y: number }

function start(title: string, subtitle: string, meta: PdfMeta): Writer {
  const doc = sanitizePdfDocument(newJsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' }));
  const w: Writer = { doc, W: doc.internal.pageSize.getWidth(), H: doc.internal.pageSize.getHeight(), M: 14, y: 14 };
  doc.setFont('helvetica', 'bold'); doc.setFontSize(12);
  doc.text(PDF_INSTITUTION.name, w.W / 2, w.y, { align: 'center' }); w.y += 5;
  doc.setFont('helvetica', 'normal'); doc.setFontSize(9.5);
  doc.text(`${PDF_INSTITUTION.department} · ${PDF_INSTITUTION.location}`, w.W / 2, w.y, { align: 'center' }); w.y += 3;
  doc.setDrawColor(...GREEN); doc.setLineWidth(0.6); doc.line(w.M, w.y, w.W - w.M, w.y); w.y += 6;
  doc.setFont('helvetica', 'bold'); doc.setFontSize(13);
  const tl = doc.splitTextToSize(title, w.W - 2 * w.M);
  doc.text(tl, w.M, w.y); w.y += tl.length * 5.5;
  doc.setFont('helvetica', 'normal'); doc.setFontSize(8.5); doc.setTextColor(90, 90, 90);
  doc.text(subtitle, w.M, w.y); w.y += 5; doc.setTextColor(0, 0, 0);
  const when = (meta.when || new Date()).toLocaleString(undefined, { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
  table(w, [
    ['Patient', `${meta.patientName}${meta.ageSex ? ` · ${meta.ageSex}` : ''}`],
    ['Hospital number', meta.hospitalNumber || '—'],
    ['Date / time', when],
    ['Reviewed by', meta.author],
    ['Status', `${(meta.status || 'draft').replace(/_/g, ' ')}${meta.signedBy ? ` · signed by ${meta.signedBy}${meta.signedAt ? ` (${new Date(meta.signedAt).toLocaleString()})` : ''}` : ''}`],
  ], { columnStyles: { 0: { cellWidth: 40, fontStyle: 'bold' } } });
  return w;
}

function ensure(w: Writer, need: number) { if (w.y + need > w.H - 18) { w.doc.addPage(); w.y = 16; } }

function heading(w: Writer, s: string, color: [number, number, number] = GREEN) {
  ensure(w, 14);
  w.doc.setFillColor(...color); w.doc.rect(w.M, w.y, w.W - 2 * w.M, 6.5, 'F');
  w.doc.setTextColor(255, 255, 255); w.doc.setFont('helvetica', 'bold'); w.doc.setFontSize(10);
  w.doc.text(s, w.M + 2, w.y + 4.6);
  w.doc.setTextColor(0, 0, 0); w.doc.setFont('helvetica', 'normal');
  w.y += 8;
}

function table(w: Writer, body: any[][], opts: any = {}) {
  autoTable(w.doc, {
    startY: w.y, margin: { left: w.M, right: w.M }, theme: 'grid', body,
    styles: { fontSize: 8.8, cellPadding: 1.6, valign: 'top', lineColor: [210, 210, 210] },
    ...opts,
  });
  w.y = ((w.doc as any).lastAutoTable?.finalY ?? w.y) + 4;
}

function note(w: Writer, text: string, color: [number, number, number] = [110, 110, 110]) {
  w.doc.setFontSize(7.8); w.doc.setTextColor(...color);
  const t = w.doc.splitTextToSize(text, w.W - 2 * w.M);
  ensure(w, t.length * 3.4 + 3);
  w.doc.text(t, w.M, w.y); w.y += t.length * 3.4 + 3;
  w.doc.setTextColor(0, 0, 0);
}

function signatures(w: Writer, labels: string[]) {
  ensure(w, 22); w.y += 8;
  w.doc.setDrawColor(0, 0, 0); w.doc.setLineWidth(0.2);
  const step = (w.W - 2 * w.M) / labels.length;
  labels.forEach((l, i) => {
    const x = w.M + i * step;
    w.doc.line(x, w.y, x + step - 8, w.y);
    w.doc.setFontSize(7.5); w.doc.text(l, x, w.y + 4); w.doc.text('Name / date / time', x, w.y + 8);
  });
  w.y += 14;
}

function footer(w: Writer, meta: PdfMeta, title: string) {
  const pages = w.doc.getNumberOfPages();
  for (let i = 1; i <= pages; i++) {
    w.doc.setPage(i);
    w.doc.setFontSize(7); w.doc.setTextColor(120, 120, 120);
    w.doc.text(`${meta.patientName}${meta.hospitalNumber ? ` · ${meta.hospitalNumber}` : ''} · ${title}`, w.M, w.H - 8, { maxWidth: w.W - 2 * w.M - 25 });
    w.doc.text(`Page ${i} of ${pages}`, w.W - w.M, w.H - 8, { align: 'right' });
    w.doc.setTextColor(0, 0, 0);
  }
}

const rows = (lines: string[]) => lines.map(l => [l]);

function dressingBody(w: Writer, plan: DressingPlan) {
  table(w, [
    ['Phase', `${PHASES[plan.phase].name} — ${PHASES[plan.phase].description}`],
    ['Dressing change', plan.frequency],
  ], { columnStyles: { 0: { cellWidth: 40, fontStyle: 'bold' } } });
  table(w, plan.steps.map((s, i) => [`${i + 1}`, s]), { columnStyles: { 0: { cellWidth: 8, halign: 'right', fontStyle: 'bold' } } });
  const mats = plan.materials.filter(m => m.include);
  if (mats.length) {
    heading(w, `DRESSING MATERIALS TO BE PROVIDED (${plan.days} DAYS)`);
    table(w, mats.map(m => [m.name, `${m.qty} ${m.unit}`, m.note || '']), {
      head: [['Item', 'Quantity', 'Note']], headStyles: { fillColor: [232, 245, 239], textColor: [20, 80, 60] },
      columnStyles: { 0: { cellWidth: 82 }, 1: { cellWidth: 30 } },
    });
  }
  if (plan.phase === 'indolent' && INDOLENT_DRAFT) note(w, 'Indolent-phase protocol: drafted from the unit CME (clinical phases of an ulcer) and awaiting consultant sign-off.', AMBER);
}

export interface SummaryPdfExtra { mealPlan?: MealPlan | null }

export function buildSummaryPdf(t: ClinicalTemplate, data: TemplateData, meta: PdfMeta, extra: SummaryPdfExtra = {}): jsPDF {
  const s = careSummary(t, data);
  const w = start(t.title, 'Care plan summary', meta);
  for (const sec of s.sections) {
    if (sec.id === 'dressing') continue;     // printed in full below, with its materials
    if (!sec.lines.length && !sec.empty) continue;
    heading(w, sec.title.toUpperCase());
    if (sec.groups?.length) {
      const body: any[] = [];
      for (const g of sec.groups) {
        body.push([{ content: g.title, styles: { fillColor: [232, 245, 239], fontStyle: 'bold', textColor: [20, 80, 60] } }]);
        g.lines.forEach(l => body.push([l]));
      }
      table(w, body);
    } else {
      table(w, sec.lines.length ? rows(sec.lines) : [[sec.empty!]], sec.lines.length ? {} : { styles: { fontSize: 8.8, textColor: [110, 110, 110] } });
    }
    if (sec.id === 'nutrition' && extra.mealPlan) {
      const p = extra.mealPlan;
      note(w, `7-day meal plan: about ${p.weekly.avgKcal} kcal and ${p.weekly.avgProteinG} g protein a day; ${p.weekly.daysWithinTolerance}/${p.days.length} days within targets. A draft for discussion with the patient and dietitian.`);
      table(w, p.days.map(d => [`Day ${d.day}`, mealDayRows(d).map(([slot, foods]) => `${slot}: ${foods.replace(/\n/g, '; ')}`).join('\n')]), {
        styles: { fontSize: 7.6, cellPadding: 1.3, valign: 'top', lineColor: [210, 210, 210] }, columnStyles: { 0: { cellWidth: 14, fontStyle: 'bold' } },
      });
    }
  }
  if (s.dressing) {
    heading(w, s.dressingApproved ? 'DRESSING PROTOCOL' : 'DRESSING PROTOCOL — SUGGESTED, NOT YET APPROVED', s.dressingApproved ? GREEN : AMBER);
    dressingBody(w, s.dressing);
    if (s.dressingApproved && data.dressing?.approvedBy) note(w, `Approved by ${data.dressing.approvedBy}${data.dressing.approvedAt ? ` on ${new Date(data.dressing.approvedAt).toLocaleString()}` : ''}.`);
  }
  note(w, 'Decision support: built from the review by the unit\'s rules. The reviewing clinician confirms every item.');
  signatures(w, ['Reviewing clinician', 'Consultant']);
  footer(w, meta, `${t.title} — summary`);
  return w.doc;
}

export function buildDressingPdf(plan: DressingPlan, meta: PdfMeta, reviewTitle: string): jsPDF {
  const w = start('Wound dressing protocol', reviewTitle, meta);
  heading(w, 'DRESSING PROTOCOL');
  dressingBody(w, plan);
  if (plan.approvedBy) note(w, `Approved by ${plan.approvedBy}${plan.approvedAt ? ` on ${new Date(plan.approvedAt).toLocaleString()}` : ''}.`);
  note(w, 'Bring the materials listed for every dressing. Report increasing pain, spreading redness, a bad smell, fever or bleeding to the ward or clinic the same day.');
  signatures(w, ['Reviewing clinician', 'Nurse / dresser']);
  footer(w, meta, 'Wound dressing protocol');
  return w.doc;
}

const safe = (s: string) => s.replace(/[^\w-]+/g, '_').replace(/_+/g, '_').slice(0, 60);
export const pdfFileName = (meta: PdfMeta, what: string) => `${safe(meta.hospitalNumber || meta.patientName)}_${safe(what)}_${new Date().toISOString().slice(0, 10)}.pdf`;
