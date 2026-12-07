/**
 * The research paper: its parts, what the writer is given, and export to Word
 * (.docx) and PDF. Tables come straight from the computed analyses — never
 * from the writer — so every figure in a table is the app's own.
 */
import type { AnalysisResult, ResultTable } from './analysis';

export interface Reference {
  pmid?: string; title: string; authors: string[]; journal: string; year: string;
  volume?: string; issue?: string; pages?: string; doi?: string; abstract?: string;
}

export type SectionKey = 'abstract' | 'introduction' | 'methods' | 'results' | 'discussion' | 'conclusion';
export const SECTION_ORDER: SectionKey[] = ['introduction', 'methods', 'results', 'discussion', 'conclusion', 'abstract'];
export const SECTION_LABEL: Record<SectionKey, string> = {
  abstract: 'Abstract', introduction: 'Introduction', methods: 'Patients and methods', results: 'Results', discussion: 'Discussion', conclusion: 'Conclusion',
};

export interface Paper {
  title: string;
  runningTitle: string;
  keywords: string[];
  authors: string;
  affiliation: string;
  correspondence: string;
  aim: string;
  design: string;
  period: string;
  ethics: string;
  sections: Partial<Record<SectionKey, string>>;
  references: Reference[];
  analyses: AnalysisResult[];
  acknowledgements: string;
  conflicts: string;
  funding: string;
}

export const emptyPaper = (): Paper => ({
  title: '', runningTitle: '', keywords: [], authors: '', affiliation: 'Plastic Surgery Unit, Department of Surgery, University of Nigeria Teaching Hospital, Ituku-Ozalla, Enugu, Nigeria',
  correspondence: '', aim: '', design: '', period: '', ethics: '', sections: {}, references: [], analyses: [],
  acknowledgements: '', conflicts: 'The authors declare no conflicts of interest.', funding: 'This study received no specific funding.',
});

/** Vancouver style. */
export function vancouver(r: Reference): string {
  const au = r.authors || [];
  const names = au.length > 6 ? `${au.slice(0, 6).join(', ')}, et al` : au.join(', ');
  const vol = r.volume ? `;${r.volume}${r.issue ? `(${r.issue})` : ''}` : '';
  const pages = r.pages ? `:${r.pages}` : '';
  const doi = r.doi ? ` doi:${r.doi}` : '';
  return `${names ? `${names}. ` : ''}${r.title}. ${r.journal}. ${r.year}${vol}${pages}.${doi}`.replace(/\.\./g, '.');
}

function tableText(t: ResultTable): string {
  return [t.columns.join(' | '), ...t.rows.map((r) => r.map((c) => (c == null ? '' : String(c))).join(' | ')), t.note ? `Note: ${t.note}` : ''].filter(Boolean).join('\n');
}

/** The results the writer may use — every number in the paper must come from here. */
export function resultsDigest(analyses: AnalysisResult[], meta?: { n?: number; from?: string | null; to?: string | null }): string {
  const head = meta?.n != null ? `Study population: ${meta.n} consults${meta.from ? `, ${meta.from} to ${meta.to}` : ''}.\n\n` : '';
  return head + analyses.map((a, i) => [
    `Table ${i + 1}. ${a.title} (${a.testLabel}; n = ${a.n})`,
    `Finding: ${a.text}`,
    ...a.tables.map(tableText),
    ...(a.warnings.length ? [`Caveats: ${a.warnings.join(' ')}`] : []),
  ].join('\n')).join('\n\n');
}

export function statisticalMethods(analyses: AnalysisResult[]): string {
  const tests = [...new Set(analyses.map((a) => a.testLabel))];
  return `${tests.join('; ')}. Normality was assessed with the Shapiro–Wilk test; continuous data are reported as mean (SD) or median (IQR) as appropriate. Statistical significance was set at p < 0.05 (two-sided). Analyses were performed with the unit's research module (statistics verified against SciPy/statsmodels).`;
}

const paras = (t?: string) => String(t || '').split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);

// ── Word ────────────────────────────────────────────────────────────────────
export async function paperToDocx(p: Paper): Promise<Blob> {
  const d = await import('docx');
  const { Document, Packer, Paragraph, TextRun, HeadingLevel, AlignmentType, Table, TableRow, TableCell, WidthType, BorderStyle } = d;
  const body: any[] = [];
  const P = (text: string, opts: any = {}) => new Paragraph({ children: [new TextRun({ text, ...opts.run })], spacing: { after: 160, line: 360 }, ...opts.para });
  const H = (text: string, level: (typeof HeadingLevel)[keyof typeof HeadingLevel] = HeadingLevel.HEADING_1) => new Paragraph({ text, heading: level, spacing: { before: 240, after: 120 } });

  body.push(new Paragraph({ children: [new TextRun({ text: p.title || 'Untitled', bold: true, size: 32 })], alignment: AlignmentType.CENTER, spacing: { after: 200 } }));
  if (p.runningTitle) body.push(P(`Running title: ${p.runningTitle}`, { para: { alignment: AlignmentType.CENTER }, run: { italics: true } }));
  if (p.authors) body.push(P(p.authors, { para: { alignment: AlignmentType.CENTER } }));
  if (p.affiliation) body.push(P(p.affiliation, { para: { alignment: AlignmentType.CENTER }, run: { size: 20 } }));
  if (p.correspondence) body.push(P(`Correspondence: ${p.correspondence}`, { para: { alignment: AlignmentType.CENTER }, run: { size: 20 } }));

  if (p.sections.abstract) {
    body.push(H('Abstract'));
    for (const para of paras(p.sections.abstract)) {
      const m = /^(Background|Methods|Results|Conclusions?|Aim|Objective)s?:\s*/i.exec(para);
      body.push(new Paragraph({ children: m ? [new TextRun({ text: m[0], bold: true }), new TextRun(para.slice(m[0].length))] : [new TextRun(para)], spacing: { after: 120, line: 320 } }));
    }
    if (p.keywords.length) body.push(new Paragraph({ children: [new TextRun({ text: 'Keywords: ', bold: true }), new TextRun(p.keywords.join('; '))] }));
  }

  const cell = (text: string, bold = false) => new TableCell({ children: [new Paragraph({ children: [new TextRun({ text, bold, size: 18 })] })] });
  const tableOf = (t: ResultTable) => new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    borders: { top: { style: BorderStyle.SINGLE, size: 6 }, bottom: { style: BorderStyle.SINGLE, size: 6 }, left: { style: BorderStyle.NONE, size: 0 }, right: { style: BorderStyle.NONE, size: 0 }, insideHorizontal: { style: BorderStyle.NONE, size: 0 }, insideVertical: { style: BorderStyle.NONE, size: 0 } },
    rows: [new TableRow({ tableHeader: true, children: t.columns.map((c) => cell(c, true)) }), ...t.rows.map((r) => new TableRow({ children: r.map((c) => cell(c == null ? '' : String(c))) }))],
  });

  for (const key of ['introduction', 'methods', 'results', 'discussion', 'conclusion'] as SectionKey[]) {
    const text = p.sections[key];
    if (!text) continue;
    body.push(H(SECTION_LABEL[key]));
    for (const para of paras(text)) body.push(P(para));
    if (key === 'results') {
      p.analyses.forEach((a, i) => a.tables.forEach((t, j) => {
        body.push(new Paragraph({ children: [new TextRun({ text: `Table ${i + 1}${a.tables.length > 1 ? String.fromCharCode(97 + j) : ''}. `, bold: true }), new TextRun(t.title)], spacing: { before: 200, after: 80 } }));
        body.push(tableOf(t));
        if (t.note) body.push(P(t.note, { run: { italics: true, size: 18 } }));
      }));
    }
  }
  const back: [string, string][] = [['Ethical approval', p.ethics], ['Acknowledgements', p.acknowledgements], ['Conflicts of interest', p.conflicts], ['Funding', p.funding]];
  for (const [h, t] of back) if (t) { body.push(H(h, HeadingLevel.HEADING_2)); body.push(P(t)); }
  if (p.references.length) {
    body.push(H('References'));
    p.references.forEach((r, i) => body.push(P(`${i + 1}. ${vancouver(r)}`, { run: { size: 20 } })));
  }
  const doc = new Document({
    creator: p.authors || 'UNTH Plastic Surgery', title: p.title,
    styles: { default: { document: { run: { font: 'Times New Roman', size: 24 } } } },
    sections: [{ children: body }],
  });
  return Packer.toBlob(doc);
}

// ── PDF ─────────────────────────────────────────────────────────────────────
/** PDF standard fonts have no Greek: spell the statistics symbols out (Word keeps them). */
export function pdfStatText(s: string): string {
  return String(s)
    .replace(/χ²/g, 'chi-square').replace(/χ/g, 'chi')
    .replace(/η²/g, 'eta-squared').replace(/ω²/g, 'omega-squared').replace(/ε²/g, 'epsilon-squared')
    .replace(/ρ/g, 'rho').replace(/β/g, 'beta').replace(/α/g, 'alpha').replace(/μ/g, 'mu');
}
export async function paperToPdf(p: Paper): Promise<Blob> {
  const { jsPDF } = await import('jspdf');
  const autoTable = (await import('jspdf-autotable')).default;
  const { sanitizePdfDocument } = await import('../utils/pdfSafeText');
  // Standard PDF fonts cannot draw χ², η², ρ, ≤ …: the sanitiser spells them out.
  const doc = sanitizePdfDocument(new jsPDF({ unit: 'mm', format: 'a4' }));
  const W = 210, M = 20, width = W - 2 * M;
  let y = 22;
  const page = () => { doc.addPage(); y = 20; };
  const write = (text: string, { size = 11, style = 'normal', align = 'left' as 'left' | 'center' | 'justify', gap = 4 } = {}) => {
    doc.setFont('times', style); doc.setFontSize(size);
    const lines = doc.splitTextToSize(pdfStatText(text), width);
    for (const line of lines) {
      if (y > 280) page();
      doc.text(line, align === 'center' ? W / 2 : M, y, { align: align === 'center' ? 'center' : 'left' });
      y += size * 0.45;
    }
    y += gap;
  };
  write(p.title || 'Untitled', { size: 15, style: 'bold', align: 'center', gap: 3 });
  if (p.runningTitle) write(`Running title: ${p.runningTitle}`, { size: 10, style: 'italic', align: 'center', gap: 2 });
  if (p.authors) write(p.authors, { size: 11, align: 'center', gap: 1 });
  if (p.affiliation) write(p.affiliation, { size: 9, align: 'center', gap: 1 });
  if (p.correspondence) write(`Correspondence: ${p.correspondence}`, { size: 9, align: 'center', gap: 5 });
  const heading = (h: string) => { if (y > 265) page(); write(h, { size: 12.5, style: 'bold', gap: 2 }); };
  if (p.sections.abstract) {
    heading('Abstract');
    for (const para of paras(p.sections.abstract)) write(para, { size: 10.5, gap: 2.5 });
    if (p.keywords.length) write(`Keywords: ${p.keywords.join('; ')}`, { size: 10, style: 'italic', gap: 5 });
  }
  for (const key of ['introduction', 'methods', 'results', 'discussion', 'conclusion'] as SectionKey[]) {
    const text = p.sections[key];
    if (!text) continue;
    heading(SECTION_LABEL[key]);
    for (const para of paras(text)) write(para);
    if (key === 'results') {
      p.analyses.forEach((a, i) => a.tables.forEach((t, j) => {
        if (y > 250) page();
        write(`Table ${i + 1}${a.tables.length > 1 ? String.fromCharCode(97 + j) : ''}. ${t.title}`, { size: 10, style: 'bold', gap: 1 });
        autoTable(doc, {
          startY: y, head: [t.columns.map(pdfStatText)], body: t.rows.map((r) => r.map((c) => (c == null ? '' : pdfStatText(String(c))))),
          margin: { left: M, right: M }, styles: { font: 'times', fontSize: 8.5, cellPadding: 1.2 }, headStyles: { fillColor: [235, 235, 235], textColor: 20, fontStyle: 'bold' },
          theme: 'plain',
        });
        y = (doc as any).lastAutoTable.finalY + 3;
        if (t.note) write(t.note, { size: 8.5, style: 'italic', gap: 3 });
      }));
    }
  }
  for (const [h, t] of [['Ethical approval', p.ethics], ['Acknowledgements', p.acknowledgements], ['Conflicts of interest', p.conflicts], ['Funding', p.funding]] as [string, string][]) {
    if (t) { heading(h); write(t); }
  }
  if (p.references.length) {
    heading('References');
    p.references.forEach((r, i) => write(`${i + 1}. ${vancouver(r)}`, { size: 9.5, gap: 1.5 }));
  }
  const pages = doc.getNumberOfPages();
  for (let i = 1; i <= pages; i++) {
    doc.setPage(i); doc.setFont('times', 'normal'); doc.setFontSize(8);
    doc.text(`${p.runningTitle || p.title || ''}`.slice(0, 90), M, 290);
    doc.text(`${i} / ${pages}`, W - M, 290, { align: 'right' });
  }
  return doc.output('blob');
}

// ── Output (the analyses alone, like an SPSS output file) ───────────────────
export async function outputToDocx(analyses: AnalysisResult[], heading: string): Promise<Blob> {
  return paperToDocx({ ...emptyPaper(), title: heading, affiliation: '', conflicts: '', funding: '', analyses, sections: { results: analyses.map((a, i) => `Table ${i + 1}. ${a.title} — ${a.testLabel}${a.why ? ` (${a.why})` : ''}\n\n${a.text}${a.warnings.length ? `\n\nNote: ${a.warnings.join(' ')}` : ''}`).join('\n\n') } });
}
export async function outputToPdf(analyses: AnalysisResult[], heading: string): Promise<Blob> {
  return paperToPdf({ ...emptyPaper(), title: heading, affiliation: '', conflicts: '', funding: '', analyses, sections: { results: analyses.map((a, i) => `Table ${i + 1}. ${a.title} — ${a.testLabel}. ${a.text}${a.warnings.length ? ` Note: ${a.warnings.join(' ')}` : ''}`).join('\n\n') } });
}

export function download(blob: Blob, name: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = name;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}

export function toCsv(rows: Record<string, any>[], keys: string[]): string {
  const esc = (v: any) => { const s = v == null ? '' : typeof v === 'boolean' ? (v ? 'Yes' : 'No') : String(v); return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s; };
  return [keys.join(','), ...rows.map((r) => keys.map((k) => esc(r[k])).join(','))].join('\r\n');
}
