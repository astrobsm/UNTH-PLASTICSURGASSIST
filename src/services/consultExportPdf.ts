/**
 * Consult list export: choose consults by the unit and consultant responsible
 * (the team on call when each consult arrived), then a PDF of the patients'
 * details for the doctors who will go and review them. jsPDF loads only when
 * a PDF is made, never on first load.
 */
import type { ReceivedConsult, Urgency } from './consultsModuleService';
import { CONSULT_OPEN_STATUSES, STATUS_META, URGENCY_META, reminderBadge } from './consultsModuleService';
import { sanitizePdfDocument } from '../utils/pdfSafeText';

export const NO_TEAM = '__none__';
const str = (v: unknown) => (v == null ? '' : String(v)).trim();

/** The unit responsible for a consult, or '' when no team was recorded. */
export const unitOf = (c: ReceivedConsult) => str(c.oncall_team?.unit_name);
/** The consultant responsible: a stable key and a name. */
export function consultantOf(c: ReceivedConsult): { key: string; name: string } {
  const t = c.oncall_team?.consultant;
  const name = str(t?.name);
  if (!name && !str(t?.id)) return { key: NO_TEAM, name: 'No consultant recorded' };
  return { key: str(t?.id) || `name:${name.toLowerCase()}`, name: name || 'Consultant' };
}

export interface ExportFilter {
  /** '' = every unit; NO_TEAM = consults with no team recorded. */
  unit: string;
  /** '' = every consultant; a key from consultantOf. */
  consultant: string;
  urgencies: Urgency[];
  openOnly: boolean;
  /** Received on or after this day (YYYY-MM-DD, Lagos time); '' = no limit. */
  from?: string;
  /** Received on or before this day (YYYY-MM-DD, Lagos time); '' = no limit. */
  to?: string;
}

/** The day (YYYY-MM-DD) a moment falls on in Lagos — the wards' calendar, whatever the device clock. */
export function lagosDay(d: string | Date): string {
  const t = d instanceof Date ? d : new Date(d);
  return Number.isNaN(t.getTime()) ? '' : t.toLocaleDateString('en-CA', { timeZone: 'Africa/Lagos' });
}

/** Was the consult received within the chosen days (both ends included)? */
export function inDateRange(c: Pick<ReceivedConsult, 'created_at'>, from?: string, to?: string): boolean {
  if (!from && !to) return true;
  const day = lagosDay(c.created_at);
  if (!day) return false;
  return (!from || day >= from) && (!to || day <= to);
}

export type RangePreset = 'today' | 'week' | 'month';
/** Quick ranges ending today: today, the last 7 days, the last 30 days. */
export function presetRange(p: RangePreset, now = new Date()): { from: string; to: string } {
  const to = lagosDay(now);
  const back = p === 'today' ? 0 : p === 'week' ? 6 : 29;
  return { from: lagosDay(new Date(now.getTime() - back * 86400000)), to };
}

const dayLabel = (d: string) => new Date(`${d}T12:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
/** "received 1 Dec 2026 to 18 Dec 2026", or '' when there is no range. */
export function dateRangeLabel(from?: string, to?: string): string {
  if (from && to) return from === to ? `received ${dayLabel(from)}` : `received ${dayLabel(from)} to ${dayLabel(to)}`;
  if (from) return `received from ${dayLabel(from)}`;
  if (to) return `received up to ${dayLabel(to)}`;
  return '';
}

export function unitOptions(list: ReceivedConsult[]): { value: string; label: string; count: number }[] {
  const m = new Map<string, number>();
  for (const c of list) { const u = unitOf(c) || NO_TEAM; m.set(u, (m.get(u) || 0) + 1); }
  return [...m.entries()]
    .map(([value, count]) => ({ value, count, label: value === NO_TEAM ? 'No unit recorded' : value }))
    .sort((a, b) => (a.value === NO_TEAM ? 1 : b.value === NO_TEAM ? -1 : a.label.localeCompare(b.label, undefined, { numeric: true })));
}

/** Consultants with consults in the chosen unit (all units when unit is ''). */
export function consultantOptions(list: ReceivedConsult[], unit: string): { value: string; label: string; count: number }[] {
  const m = new Map<string, { label: string; count: number }>();
  for (const c of list) {
    if (unit && (unitOf(c) || NO_TEAM) !== unit) continue;
    const { key, name } = consultantOf(c);
    const e = m.get(key) || { label: name, count: 0 }; e.count++; m.set(key, e);
  }
  return [...m.entries()].map(([value, e]) => ({ value, ...e }))
    .sort((a, b) => (a.value === NO_TEAM ? 1 : b.value === NO_TEAM ? -1 : a.label.localeCompare(b.label)));
}

const URGENCY_ORDER: Urgency[] = ['emergency', 'urgent', 'routine'];

export function filterConsults(list: ReceivedConsult[], f: ExportFilter): ReceivedConsult[] {
  return list.filter(c =>
    (!f.unit || (unitOf(c) || NO_TEAM) === f.unit)
    && (!f.consultant || consultantOf(c).key === f.consultant)
    && f.urgencies.includes(c.urgency)
    && inDateRange(c, f.from, f.to)
    && (!f.openOnly || (CONSULT_OPEN_STATUSES as readonly string[]).includes(c.status)))
    .sort((a, b) => URGENCY_ORDER.indexOf(a.urgency) - URGENCY_ORDER.indexOf(b.urgency)
      || new Date(a.created_at).getTime() - new Date(b.created_at).getTime());
}

/** Consults grouped by responsible consultant (and unit), in the order given. */
export function groupForExport(list: ReceivedConsult[]): { title: string; consults: ReceivedConsult[] }[] {
  const groups = new Map<string, { title: string; consults: ReceivedConsult[] }>();
  for (const c of list) {
    const { key, name } = consultantOf(c);
    const unit = unitOf(c);
    const g = groups.get(key) || { title: unit && key !== NO_TEAM ? `${name} (${unit})` : name, consults: [] };
    g.consults.push(c); groups.set(key, g);
  }
  return [...groups.entries()].sort(([a], [b]) => (a === NO_TEAM ? 1 : b === NO_TEAM ? -1 : 0)).map(([, g]) => g);
}

const fmt = (d?: string | null) => {
  const t = d ? new Date(d) : null;
  return t && !Number.isNaN(t.getTime())
    ? t.toLocaleString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit', timeZone: 'Africa/Lagos' })
    : '';
};
const daysAgo = (d?: string | null) => {
  const t = d ? new Date(d).getTime() : NaN;
  if (Number.isNaN(t)) return '';
  const n = Math.floor((Date.now() - t) / 86400000);
  return n <= 0 ? 'today' : n === 1 ? '1 day ago' : `${n} days ago`;
};

/** jsPDF's built-in fonts are Latin-1: replace what they cannot draw. */
export function pdfSafe(s: unknown): string {
  return str(s)
    .replace(/[‘’‛]/g, "'").replace(/[“”‟]/g, '"')
    .replace(/[–—−]/g, '-').replace(/…/g, '...').replace(/•/g, '-')
    .replace(/ /g, ' ').replace(/≥/g, '>=').replace(/≤/g, '<=')
    .replace(/[^\n\x20-\x7E¡-ÿ]/g, '?');
}

/** The lines printed for one consult: [label, value] pairs, empty ones left out. */
export function consultLines(c: ReceivedConsult): [string, string][] {
  const t = c.oncall_team;
  const team = [
    t?.senior_registrar?.name && `SR: ${t.senior_registrar.name}`,
    t?.registrar?.name && `Reg: ${t.registrar.name}`,
    t?.house_officer?.name && `HO: ${t.house_officer.name}`,
  ].filter(Boolean).join(' | ');
  const referrer = [c.referring_doctor_name, c.referring_doctor_role && `(${c.referring_doctor_role})`, c.referring_phone].map(str).filter(Boolean).join(' ');
  const rows: [string, unknown][] = [
    ['Hospital no.', c.hospital_number],
    ['Age / sex', [c.age != null && c.age !== ('' as any) ? `${c.age} y` : '', str(c.sex)].filter(Boolean).join(' / ')],
    ['Ward / bed', [c.ward, c.bed_number && `bed ${c.bed_number}`].map(str).filter(Boolean).join(', ')],
    ['Referred from', [c.referring_unit, c.referring_department, c.referring_hospital].map(str).filter(Boolean).join(' - ')],
    ['Referring consultant', c.referring_consultant],
    ['Referring doctor', referrer],
    ['Received', [fmt(c.created_at), daysAgo(c.created_at) && `(${daysAgo(c.created_at)})`].filter(Boolean).join(' ')],
    ['Status', STATUS_META[c.status]?.label || c.status],
    ['Reminders', reminderBadge(c)],
    ['Diagnosis', c.primary_diagnosis],
    ['Indication', c.indication],
    ['Reason for referral', c.reason_for_referral !== c.indication ? c.reason_for_referral : ''],
    ['Presenting complaint', c.presenting_complaint],
    ['History', c.history_summary],
    ['Examination', c.examination_summary],
    ['Investigations', c.investigations_summary],
    ['Requested', c.requested_input],
    ['Our team', team],
    ['Review notes', c.review_notes],
    ['Proposed plan', c.proposed_plan],
    ['Consultant comments', c.plan_approval_notes],
  ];
  return rows.map(([k, v]) => [k, str(v)] as [string, string]).filter(([, v]) => v);
}

export interface ExportMeta { filterLabel: string; preparedBy?: string | null }

export async function buildConsultListPdf(consults: ReceivedConsult[], meta: ExportMeta): Promise<Blob> {
  const { jsPDF } = await import('jspdf');
  const doc = sanitizePdfDocument(new jsPDF({ unit: 'mm', format: 'a4' }));
  const W = doc.internal.pageSize.getWidth(); const H = doc.internal.pageSize.getHeight();
  const M = 14; const bottom = H - 14;
  let y = M;
  const ensure = (h: number) => { if (y + h > bottom) { doc.addPage(); y = M; } };
  const text = (s: string, x: number, size: number, style: 'normal' | 'bold' = 'normal', width = W - x - M) => {
    doc.setFont('helvetica', style); doc.setFontSize(size);
    const lines = doc.splitTextToSize(pdfSafe(s), width) as string[];
    const lh = size * 0.42;
    for (const line of lines) { ensure(lh); doc.text(line, x, y + lh * 0.8); y += lh; }
  };

  // Heading
  text('PLASTIC AND RECONSTRUCTIVE SURGERY UNIT - UNTH', M, 13, 'bold');
  text(`Consults for review (${consults.length})`, M, 12, 'bold');
  text(meta.filterLabel, M, 9);
  text(`Prepared ${fmt(new Date().toISOString())}${meta.preparedBy ? ` by ${meta.preparedBy}` : ''}. Confidential patient information.`, M, 8);
  y += 2;

  // Summary list
  const groups = groupForExport(consults);
  let n = 0;
  for (const g of groups) {
    ensure(10); y += 1;
    text(g.title, M, 10, 'bold');
    for (const c of g.consults) {
      n++;
      const where = [c.ward, c.bed_number && `bed ${c.bed_number}`].map(str).filter(Boolean).join(', ');
      text(`${n}. ${c.patient_name}${c.hospital_number ? ` (${c.hospital_number})` : ''} - ${URGENCY_META[c.urgency]?.label || c.urgency}`
        + `${where ? ` - ${where}` : ''} - ${c.referring_unit || ''} - ${daysAgo(c.created_at)}`, M + 3, 8.5);
    }
  }

  // One block per consult
  n = 0;
  doc.addPage(); y = M;
  groups.forEach((g, gi) => {
    // A consultant's heading never sits alone at the foot of a page.
    if (gi > 0) { y += 4; ensure(40); }
    text(g.title, M, 12, 'bold');
    doc.setDrawColor(150); doc.line(M, y + 1, W - M, y + 1); y += 4;
    for (const c of g.consults) {
      n++;
      ensure(24);
      text(`${n}. ${c.patient_name}   [${(URGENCY_META[c.urgency]?.label || c.urgency).toUpperCase()}]   ${c.consult_ref}`, M, 10.5, 'bold');
      for (const [k, v] of consultLines(c)) {
        doc.setFont('helvetica', 'bold'); doc.setFontSize(8.5);
        const labelW = 36;
        const lines = doc.splitTextToSize(pdfSafe(v), W - M - (M + labelW)) as string[];
        const lh = 8.5 * 0.42;
        ensure(lh);
        doc.text(pdfSafe(k), M + 2, y + lh * 0.8);
        doc.setFont('helvetica', 'normal');
        for (const line of lines) { ensure(lh); doc.text(line, M + labelW, y + lh * 0.8); y += lh; }
        y += 0.6;
      }
      ensure(14);
      doc.setFont('helvetica', 'normal'); doc.setFontSize(8.5); doc.setDrawColor(190);
      doc.text('Seen by: ____________________   Date/time: ______________   Plan: ______________________________', M + 2, y + 4);
      y += 7; doc.line(M, y, W - M, y); y += 4;
    }
  });

  // Page numbers
  const pages = doc.getNumberOfPages();
  for (let i = 1; i <= pages; i++) {
    doc.setPage(i); doc.setFont('helvetica', 'normal'); doc.setFontSize(7.5); doc.setTextColor(120);
    doc.text(`Consults for review - page ${i} of ${pages} - confidential`, W / 2, H - 7, { align: 'center' });
    doc.setTextColor(0);
  }
  return doc.output('blob');
}

export function exportFileName(filterLabel: string): string {
  const day = new Date().toISOString().slice(0, 10);
  const tag = filterLabel.replace(/[^A-Za-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60);
  return `consults-for-review-${day}${tag ? `-${tag}` : ''}.pdf`;
}
