/**
 * The scribe's two documents:
 *   composeSummary   a full clinical summary of the condition — the record and
 *                    the analysis, set out the way a consultant would want to
 *                    read it on a handover or a referral
 *   composeLetter    a medical report addressed to a named person and address,
 *                    for a stated purpose (the app's own wording; Claude's
 *                    wording arrives through the same MedicalReport shape)
 *
 * Neither uses a pronoun for the patient: the record's sex field is not a
 * reliable guide to how a person is referred to, and the name reads better.
 */
import { lcFirst, listText } from './analyse';
import {
  REPORT_PURPOSE_LABEL, SCRIBE_DISCLAIMER, URGENCY_LABEL,
  type MedicalReport, type Recipient, type ReportAuthor, type ReportPurpose, type ScribeDocument,
  type ScribeRecord, type ScribeReport,
} from './types';

const d = (iso: string) => {
  const t = new Date(iso);
  return Number.isNaN(t.getTime()) ? iso : t.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
};

function ageSex(record: ScribeRecord): string {
  const p = record.patient;
  return [p.ageYears != null ? `${p.ageYears} years` : '', p.sex].filter(Boolean).join(', ');
}

/** "aged 33, male" — for running prose. */
function agedSex(record: ScribeRecord): string {
  const p = record.patient;
  return [p.ageYears != null ? `aged ${p.ageYears}` : '', p.sex.toLowerCase()].filter(Boolean).join(', ');
}

/** The first clause of a plan line, for a letter: "Senior surgical review now; measure…" → "Senior surgical review now". */
const firstClause = (s: string) => s.split(/;| — /)[0].replace(/\.$/, '').trim();

function stayDays(admission: string): number | null {
  const t = new Date(admission).getTime();
  if (!Number.isFinite(t)) return null;
  return Math.max(0, Math.floor((Date.now() - t) / 86400000));
}

const medLine = (m: { name: string; dose?: number | string | null; unit?: string; route?: string; frequency?: string }) =>
  [m.name, m.dose != null && m.dose !== '' ? `${m.dose}${m.unit ? ` ${m.unit}` : ''}` : '', m.route, m.frequency].filter(Boolean).join(' ');

// ── Clinical summary ───────────────────────────────────────────────────────

export function composeSummary(record: ScribeRecord, report: ScribeReport, author: ReportAuthor): ScribeDocument {
  const p = record.patient;
  const days = stayDays(p.admissionDate);
  const sections: ScribeDocument['sections'] = [];

  sections.push({
    heading: 'Clinical status',
    paragraphs: [`${URGENCY_LABEL[report.urgency]}. ${report.headline.replace(/^[^:]+:\s*/, '')}`],
    bullets: [report.vitals.summary, ...(report.vitals.news2.risk ? [`Response: ${report.vitals.news2.response}`] : [])],
  });

  const present = report.symptoms.filter((s) => s.present).map((s) => s.label);
  const denied = report.symptoms.filter((s) => !s.present).map((s) => s.label);
  sections.push({
    heading: 'Presenting problem and history',
    bullets: [
      `Working diagnosis: ${p.diagnosis || 'not recorded'}`,
      ...(p.admissionDate ? [`Admitted ${d(p.admissionDate)}${days != null ? ` (day ${days})` : ''}${p.ward ? `, ${p.ward}` : ''}`] : []),
      ...(present.length ? [`Reported: ${present.join('; ')}`] : []),
      ...(denied.length ? [`Pertinent negatives: no ${denied.map((x) => x.toLowerCase()).join(', no ')}`] : []),
      `Comorbidities: ${p.comorbidities.length ? p.comorbidities.join(', ') : 'none recorded'}`,
      `Allergies: ${p.allergies.length ? p.allergies.join(', ') : 'none recorded'}`,
    ],
  });

  if (report.signs.length) {
    sections.push({
      heading: 'Bedside signs and their meaning',
      table: { columns: ['Sign', 'Interpretation', 'Action'], rows: report.signs.map((s) => [s.sign, s.interpretation, s.action]) },
    });
  }

  const rows = record.vitals.slice(-8).map((v) => [
    `${v.date}${v.time ? ` ${v.time}` : ''}`, fmt(v.temperature), fmt(v.pulse),
    v.bp_systolic != null ? `${v.bp_systolic}/${v.bp_diastolic ?? '—'}` : '—', fmt(v.respiratory_rate), fmt(v.spo2),
  ]);
  sections.push({
    heading: 'Vital signs and trends',
    ...(rows.length ? { table: { columns: ['When', 'T °C', 'Pulse', 'BP', 'RR', 'SpO₂ %'], rows } } : {}),
    paragraphs: report.vitals.patterns,
    bullets: report.vitals.trends.length ? report.vitals.trends.map((t) => t.text) : ['Not enough readings to judge a trend.'],
  });

  sections.push({
    heading: 'Investigations',
    paragraphs: report.labs.headline.length ? report.labs.headline : ['No interpretable investigation results on the record.'],
    bullets: [...report.labs.findings.map((f) => f.text), ...report.labs.derived],
  });

  const meds = record.ccInput.medications || [];
  sections.push({ heading: 'Current medication', bullets: meds.length ? meds.map(medLine) : ['No active prescriptions on the record.'] });

  sections.push({ heading: 'Critical analysis', paragraphs: report.analysis.split(/\n{2,}/) });
  if (report.problems.length) sections.push({ heading: 'Problem list', bullets: report.problems });

  if (report.criticalFindings.length) {
    sections.push({
      heading: 'Findings needing action',
      table: {
        columns: ['Finding', 'Urgency', 'Action', 'Source'],
        rows: report.criticalFindings.map((f) => [f.text, URGENCY_LABEL[f.urgency], [f.action, f.timeframe].filter(Boolean).join(' — '), f.source]),
      },
    });
  }

  if (report.differentials.length) {
    sections.push({
      heading: 'Differential diagnosis',
      table: {
        columns: ['Diagnosis', 'Likelihood', 'For', 'Against', 'Next step'],
        rows: report.differentials.map((x) => [
          `${x.diagnosis}${x.cantMiss ? ' (must not miss)' : ''}`, x.likelihood, x.supporting.slice(0, 3).join('; '), x.against.slice(0, 2).join('; '), x.nextStep || '',
        ]),
      },
    });
  }

  const r = report.recommendations;
  const plan: Array<[string, string[]]> = [
    ['Immediate', r.immediate], ['Investigations', r.investigations], ['Treatment', r.treatment],
    ['Monitoring', r.monitoring], ['Escalation', r.escalation], ['To document', r.toDocument],
  ];
  for (const [h, items] of plan) if (items.length) sections.push({ heading: `Plan — ${h.toLowerCase()}`, bullets: items });
  for (const pr of report.protocols || []) sections.push({ heading: `Correction protocol — ${lcFirst(pr.title)}`, bullets: pr.steps });

  if (report.discrepancies?.length) sections.push({ heading: 'Where the AI and the app disagreed', bullets: report.discrepancies });
  if (report.dataGaps.length) sections.push({ heading: 'Limitations of this summary', bullets: report.dataGaps });

  if (record.recentNotes.length) {
    sections.push({ heading: 'Recent notes (latest first)', bullets: record.recentNotes.slice(0, 3).map((n) => `${d(n.date)}${n.author ? ` — ${n.author}` : ''}: ${n.text}`) });
  }

  return {
    title: 'Clinical Summary',
    subtitle: `${p.name}${p.hospitalNumber ? ` · ${p.hospitalNumber}` : ''}`,
    meta: [
      { label: 'Patient', value: p.name },
      { label: 'Hospital no.', value: p.hospitalNumber || '—' },
      { label: 'Age / sex', value: ageSex(record) || '—' },
      { label: 'Ward', value: p.ward || '—' },
      { label: 'Prepared by', value: [author.name, author.role].filter(Boolean).join(', ') },
      { label: 'Date', value: d(report.generatedAt) },
      { label: 'Analysis', value: report.engine === 'claude' ? `Claude (${report.provenance?.model || 'AI'}), reconciled with the app` : 'App (rule-based)' },
    ],
    sections,
    footer: report.disclaimer || SCRIBE_DISCLAIMER,
  };
}

const fmt = (x: number | undefined) => (x != null && Number.isFinite(x) ? String(x) : '—');

// ── Medical report (letter) ────────────────────────────────────────────────

const INTRO: Record<ReportPurpose, (who: string, desc: string, unit: string) => string> = {
  referral: (who, desc, unit) => `I would be grateful for your opinion on ${who}, ${desc}, who is under the care of the ${unit}.`,
  update: (who, desc, unit) => `Thank you for referring ${who}, ${desc}. I write to update you on progress under the ${unit}.`,
  transfer: (who, desc, unit) => `I am writing to hand over the care of ${who}, ${desc}, from the ${unit}.`,
  fitness: (who, desc) => `I write to report on the medical condition of ${who}, ${desc}, as it bears on fitness for the activity in question.`,
  medico_legal: (who, desc) => `This report concerns ${who}, ${desc}. It is based on the hospital record and on my own clinical assessment, and is given to the best of my knowledge and belief.`,
  insurance: (who, desc) => `I write in support of the report requested for ${who}, ${desc}, setting out the diagnosis, the treatment given and the treatment still needed.`,
  general: (who, desc, unit) => `This is a medical report on ${who}, ${desc}, under the care of the ${unit}.`,
};

export function salutationFor(r: Recipient): string {
  const name = r.name.trim();
  if (!name) return 'Dear Sir/Madam,';
  const hasHonorific = /^(dr|prof|professor|mr|mrs|ms|miss|chief|hon|rev|sir|dame)\b/i.test(name);
  return `Dear ${hasHonorific ? name : `${r.title ? `${r.title} ` : ''}${name}`},`;
}

export function composeLetter(
  record: ScribeRecord,
  report: ScribeReport,
  recipient: Recipient,
  purpose: ReportPurpose,
  author: ReportAuthor,
  request = '',
): MedicalReport {
  const p = record.patient;
  const days = stayDays(p.admissionDate);
  const desc = [agedSex(record), p.hospitalNumber ? `hospital number ${p.hospitalNumber}` : ''].filter(Boolean).join(', ');
  const paragraphs: string[] = [INTRO[purpose](p.name, desc || 'a patient of this unit', author.unit || 'Plastic and Reconstructive Surgery Unit')];

  const course: string[] = [];
  if (p.diagnosis) course.push(`The working diagnosis is ${lcFirst(p.diagnosis)}.`);
  if (p.admissionDate) course.push(`${p.name} was admitted on ${d(p.admissionDate)}${days != null ? `, ${days} day${days === 1 ? '' : 's'} ago` : ''}${p.ward ? `, to ${p.ward}` : ''}.`);
  const present = report.symptoms.filter((s) => s.present).map((s) => lcFirst(s.label));
  if (present.length) course.push(`The presenting ${present.length > 1 ? 'complaints are' : 'complaint is'} ${listText(present)}.`);
  if (p.comorbidities.length) course.push(`Relevant comorbidities: ${p.comorbidities.join(', ')}.`);
  if (course.length) paragraphs.push(course.join(' '));

  const status: string[] = [report.vitals.summary];
  if (report.signs.length) status.push(`Clinically: ${listText(report.signs.map((s) => lcFirst(s.sign)))}.`);
  const worsening = report.vitals.trends.filter((t) => t.direction === 'worsening');
  if (worsening.length) status.push(`The ${listText(worsening.map((t) => lcFirst(t.parameter)))} ${worsening.length > 1 ? 'have' : 'has'} worsened over the charted readings.`);
  if (report.vitals.patterns.length) status.push(report.vitals.patterns[0]);
  paragraphs.push(status.join(' '));

  if (report.labs.findings.length || report.labs.headline.length) {
    paragraphs.push(report.labs.findings.length
      ? `Investigations show ${listText(report.labs.findings.slice(0, 6).map((f) => lcFirst(f.short || f.text.split(' — ')[0])))}.`
      : report.labs.headline.slice(0, 2).join(' '));
  }

  const assess: string[] = [];
  if (report.differentials.length) {
    assess.push(`My assessment is of ${lcFirst(report.differentials[0].diagnosis)}${report.differentials.length > 1 ? `, with ${listText(report.differentials.slice(1, 3).map((x) => lcFirst(x.diagnosis)))} to be considered` : ''}.`);
  }
  if (report.criticalFindings.length && (purpose === 'referral' || purpose === 'transfer' || purpose === 'update')) {
    assess.push(`The most pressing issue is ${lcFirst(report.criticalFindings[0].text.split(':')[0])}.`);
  }
  if (assess.length) paragraphs.push(assess.join(' '));

  // A letter carries the plan in a sentence, not the protocols: first clauses only.
  const plan = [...new Set([
    ...report.recommendations.immediate.slice(0, 2),
    ...report.recommendations.treatment.filter((t) => !/correction protocol|^Fluids:/.test(t)).slice(0, 3),
    ...report.recommendations.investigations.slice(0, 2),
  ].map(firstClause).filter((x) => x && x.length <= 160))];
  if (plan.length && purpose !== 'fitness') paragraphs.push(`The current plan is: ${plan.map(lcFirst).join('; ')}.`);

  if (request.trim()) paragraphs.push(purpose === 'referral' ? `Specifically, I would value your advice on the following: ${request.trim()}` : request.trim());
  else if (purpose === 'referral') paragraphs.push('I would be grateful for your assessment and advice on further management.');
  else if (purpose === 'transfer') paragraphs.push('I would be grateful if you would accept the continuing care of this patient.');
  else if (purpose === 'fitness') paragraphs.push('A judgement on fitness should take account of the condition described above and of its expected course.');

  paragraphs.push('Please do not hesitate to contact me if you need any further information.');

  const lists: MedicalReport['lists'] = [];
  const meds = record.ccInput.medications || [];
  if (meds.length && purpose !== 'fitness') lists.push({ heading: 'Current medication', items: meds.map(medLine) });
  lists.push({ heading: 'Allergies', items: p.allergies.length ? p.allergies : ['None recorded'] });

  return {
    purpose,
    recipient,
    author,
    date: new Date().toISOString(),
    subject: `Re: ${p.name}${p.hospitalNumber ? ` (${p.hospitalNumber})` : ''} — ${REPORT_PURPOSE_LABEL[purpose]}`,
    salutation: salutationFor(recipient),
    paragraphs,
    lists,
    closing: 'Yours sincerely,',
    engine: 'app',
  };
}

/** Plain text of a letter, e.g. for an email body. */
export function letterText(r: MedicalReport): string {
  const to = [r.recipient.name && [r.recipient.title, r.recipient.name].filter(Boolean).join(' '), r.recipient.institution, r.recipient.address].filter(Boolean).join('\n');
  const lists = r.lists.map((l) => `${l.heading}:\n${l.items.map((i) => `  • ${i}`).join('\n')}`).join('\n\n');
  return [
    [r.author.hospital, r.author.unit].filter(Boolean).join('\n'),
    d(r.date),
    to,
    r.subject,
    r.salutation,
    r.paragraphs.join('\n\n'),
    lists,
    r.closing,
    `\n\n${r.author.name}\n${r.author.role}${r.author.unit ? `\n${r.author.unit}` : ''}`,
  ].filter(Boolean).join('\n\n');
}

/** Plain text of a summary. */
export function summaryText(doc: ScribeDocument): string {
  const out: string[] = [`${doc.title.toUpperCase()} — ${doc.subtitle}`, doc.meta.map((m) => `${m.label}: ${m.value}`).join('\n')];
  for (const s of doc.sections) {
    out.push(`\n${s.heading.toUpperCase()}`);
    for (const p of s.paragraphs || []) out.push(p);
    if (s.table) {
      out.push(s.table.columns.join(' | '));
      for (const r of s.table.rows) out.push(r.join(' | '));
    }
    for (const b of s.bullets || []) out.push(`• ${b}`);
  }
  out.push(`\n${doc.footer}`);
  return out.join('\n');
}
