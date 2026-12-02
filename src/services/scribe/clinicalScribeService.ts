/**
 * Clinical scribe client: gather the record, run the app analysis or ask
 * Claude, write the letter, and save the result to the record as a note.
 *
 * Gathering reuses what the app already reads elsewhere:
 *   prefillFromRecord      (critical care)  labs, recent vitals, active medicines
 *   runForPatient          (lab interpreter) interpreted investigations
 *   buildClinicalFacts     (summary scribe)  comorbidities, allergies, problems
 *   clinicalEncounterService                 the structured initial clerking
 */
import { apiClient } from '../apiClient';
import { prefillFromRecord } from '../criticalCareService';
import { runForPatient } from '../clinicianAssistant/clinicianAssistantService';
import { clinicalEncounterService } from '../clinicalEncounterService';
import { buildClinicalFacts, ageOf } from './clinicalFacts';
import type { VitalTrendPoint } from '../trendAnalytics';
import type { ClerkingData } from '../../clinical/clerking/types';
import { analyseScribe } from '../../clinical/scribe/analyse';
import { letterText, summaryText } from '../../clinical/scribe/documents';
import {
  SCRIBE_DISCLAIMER,
  type MedicalReport, type Recipient, type ReportAuthor, type ReportPurpose, type ScribeDocument,
  type ScribeNarrative, type ScribeRecord, type ScribeReport, type Urgency,
} from '../../clinical/scribe/types';

const num = (x: unknown): number | undefined => {
  const n = typeof x === 'number' ? x : parseFloat(String(x ?? ''));
  return Number.isFinite(n) ? n : undefined;
};
const parse = (x: unknown) => { if (typeof x !== 'string') return x; try { return JSON.parse(x); } catch { return null; } };
const rows = (r: any, ...keys: string[]): any[] => {
  if (Array.isArray(r)) return r;
  for (const k of keys) if (Array.isArray(r?.[k])) return r[k];
  return [];
};

export function toVitalPoints(raw: any[]): VitalTrendPoint[] {
  return raw
    .map((r) => {
      const when = String(r.date || r.recorded_at || r.created_at || '');
      const d = new Date(when);
      return {
        date: Number.isNaN(d.getTime()) ? when : d.toISOString().slice(0, 10),
        time: Number.isNaN(d.getTime()) ? r.time : (r.time || d.toISOString().slice(11, 16)),
        _t: Number.isNaN(d.getTime()) ? 0 : d.getTime(),
        temperature: num(r.temperature), pulse: num(r.pulse ?? r.heart_rate), bp_systolic: num(r.bp_systolic ?? r.systolic),
        bp_diastolic: num(r.bp_diastolic ?? r.diastolic), respiratory_rate: num(r.respiratory_rate), spo2: num(r.spo2 ?? r.oxygen_saturation),
        weight: num(r.weight), pain_score: num(r.pain_score), urine_output: num(r.urine_output), blood_sugar: num(r.blood_sugar ?? r.glucose),
      };
    })
    .sort((a, b) => a._t - b._t)
    .map(({ _t, ...v }) => v as VitalTrendPoint);
}

function noteText(n: any): string {
  const soap = parse(n.soap) || {};
  const t = soap.note || [soap.subjective, soap.objective, soap.assessment, soap.plan].filter(Boolean).join(' ') || n.content || n.notes || '';
  return String(t).replace(/\s+/g, ' ').trim().slice(0, 400);
}

/** Everything the scribe needs from the record, from the sources the app already uses. */
export async function gatherRecord(patient: any): Promise<ScribeRecord> {
  const id = String(patient.id);
  const [cc, lab, enc, vit, adm, notes] = await Promise.all([
    prefillFromRecord(id).catch(() => null),
    runForPatient(id).catch(() => null),
    clinicalEncounterService.list(id).catch(() => null),
    apiClient.get<any>(`/vital-signs?patientId=${encodeURIComponent(id)}`).catch(() => null),
    apiClient.getAdmissions(undefined, id).catch(() => []),
    apiClient.getProgressNotes(id).catch(() => []),
  ]);

  const admissions = rows(adm, 'admissions').sort((a, b) => String(b.admission_date || b.created_at).localeCompare(String(a.admission_date || a.created_at)));
  const latest = admissions[0] || {};
  const facts = buildClinicalFacts({ patient, admissions, progressNotes: rows(notes, 'notes'), clinical: enc });

  const initial = (enc?.encounters || [])
    .filter((e) => e.encounter_type === 'initial' && e.status !== 'entered_in_error')
    .sort((a, b) => String(b.updated_at || b.created_at).localeCompare(String(a.updated_at || a.created_at)))[0];
  const clerkingRaw = parse(initial?.data);
  const clerking: ClerkingData | null = clerkingRaw && Array.isArray(clerkingRaw.complaints) ? clerkingRaw as ClerkingData : null;

  const vitals = toVitalPoints(rows(vit, 'vitals', 'vitalSigns', 'vital_signs'));
  const name = patient.full_name || `${patient.first_name || ''} ${patient.last_name || ''}`.trim() || 'Patient';
  const diagnosis = facts.problems[0]?.label || latest.admitting_diagnosis || patient.primary_diagnosis || patient.diagnosis || facts.complaints[0]?.label || '';
  const comorbidities = [...facts.conditions.values()].filter((f) => f.presence === 'present').map((f) => f.label);

  const recentNotes = rows(notes, 'notes')
    .sort((a, b) => String(b.date || b.created_at).localeCompare(String(a.date || a.created_at)))
    .slice(0, 4)
    .map((n) => ({ date: String(n.date || n.created_at || ''), author: String(n.author || ''), text: noteText(n) }))
    .filter((n) => n.text);

  const sources = [
    ...(cc?.sources || []),
    ...(lab ? [`${lab.sources.investigations} interpreted investigation results`] : []),
    ...(vitals.length ? [`${vitals.length} vital-sign sets for trends`] : []),
    ...(clerking ? ['structured initial clerking'] : []),
    ...(recentNotes.length ? [`${recentNotes.length} recent notes`] : []),
  ];

  return {
    patient: {
      name, hospitalNumber: String(patient.hospital_number || ''),
      ageYears: facts.age ?? ageOf(patient.date_of_birth || patient.dob),
      sex: String(patient.sex || patient.gender || ''),
      ward: String(latest.ward_location || latest.ward || patient.ward || ''),
      admissionDate: String(latest.admission_date || latest.created_at || ''),
      diagnosis, allergies: facts.allergies.items, comorbidities,
    },
    vitals,
    ccInput: cc?.input || { patient: {}, vitals: [], labs: [], medications: [] },
    labAnalysis: lab?.analysis || null,
    unmappedLabs: (lab?.unmapped || []).map((u: any) => `${u.name ?? u.test ?? ''}${u.value != null ? ` ${u.value}` : ''}`.trim()).filter(Boolean),
    clerking,
    recentNotes,
    sources,
  };
}

/** The record without names, in the compact form sent to Claude (the server also de-identifies). */
export function recordForAi(record: ScribeRecord) {
  const { name: _n, hospitalNumber: _h, ...patient } = record.patient;
  return {
    patient,
    vitals: record.vitals.slice(-24),
    labs: record.ccInput.labs || [],
    medications: record.ccInput.medications || [],
    clerking: record.clerking ? { complaints: record.clerking.complaints, history: record.clerking.history, exam: record.clerking.exam, vitals: record.clerking.vitals, impression: record.clerking.impression } : null,
    recent_notes: record.recentNotes.map((n) => ({ date: n.date, text: n.text })),
    lab_interpretation: record.labAnalysis ? { impression: record.labAnalysis.impression, next_steps: record.labAnalysis.nextSteps } : null,
    unmapped_labs: record.unmappedLabs,
  };
}

/** The app's report, trimmed to what Claude needs to reconcile with. */
function appReportForAi(r: ScribeReport) {
  return {
    urgency: r.urgency, headline: r.headline, criticalFindings: r.criticalFindings, signs: r.signs,
    news2: r.vitals.news2, trends: r.vitals.trends.map((t) => t.text), lab_findings: r.labs.findings.map((f) => f.text),
    derived: r.labs.derived, differentials: r.differentials.map((d) => ({ diagnosis: d.diagnosis, likelihood: d.likelihood, cant_miss: d.cantMiss })),
    recommendations: r.recommendations, data_gaps: r.dataGaps,
  };
}

export const runAppAnalysis = (record: ScribeRecord, narrative: ScribeNarrative): ScribeReport => analyseScribe(record, narrative);

/**
 * Claude's analysis, in the same shape as the app's. The app's report is sent
 * with it so Claude reconciles; the urgency is never below the app's.
 */
export async function runClaudeAnalysis(patientId: string, record: ScribeRecord, narrative: ScribeNarrative, app: ScribeReport): Promise<ScribeReport> {
  const res = await apiClient.request<any>('/ai/clinical-scribe?action=analyse', {
    method: 'POST',
    body: JSON.stringify({ patient_id: patientId, record: recordForAi(record), narrative, app_report: appReportForAi(app) }),
    timeout: 40000,
  } as any);
  const r = res.review;
  const urgency: Urgency = res.urgency;
  return {
    engine: 'claude',
    generatedAt: new Date().toISOString(),
    urgency,
    headline: r.headline || app.headline,
    analysis: r.analysis || app.analysis,
    // Claude's findings, plus any of the app's it did not address: a finding
    // is never lost because the second reader overlooked it.
    criticalFindings: [
      ...r.critical_findings.map((f: any) => ({ text: f.text, source: 'Claude', urgency: f.urgency, action: f.action, timeframe: f.timeframe })),
      ...app.criticalFindings
        .filter((f) => (res.unaddressed || []).includes(f.text))
        .map((f) => ({ ...f, source: `${f.source} (app — not addressed by Claude)` })),
    ],
    symptoms: app.symptoms,
    signs: r.signs.length ? r.signs : app.signs,
    vitals: { ...app.vitals, summary: r.vitals_summary || app.vitals.summary },
    labs: { headline: r.lab_headline.length ? r.lab_headline : app.labs.headline, findings: r.lab_findings.map((f: any) => ({ ...f, source: 'Claude' })), derived: app.labs.derived },
    problems: r.problems.length ? r.problems : app.problems,
    differentials: r.differentials.map((d: any) => ({ diagnosis: d.diagnosis, likelihood: d.likelihood, cantMiss: d.cant_miss, supporting: d.supporting, against: d.against, nextStep: d.next_step })),
    recommendations: {
      immediate: r.recommendations.immediate, investigations: r.recommendations.investigations, treatment: r.recommendations.treatment,
      monitoring: r.recommendations.monitoring, escalation: r.recommendations.escalation, toDocument: r.recommendations.to_document,
    },
    dataGaps: r.data_gaps,
    // Correction protocols are calculated, not written: the app's stand.
    protocols: app.protocols,
    discrepancies: res.discrepancies,
    provenance: { model: res.model, promptVersion: res.prompt_version, deidentified: !!res.deidentified },
    disclaimer: SCRIBE_DISCLAIMER,
  };
}

/** Claude's wording of the letter; the patient's name goes back in on the device. */
export async function claudeLetter(
  patientId: string, record: ScribeRecord, summary: ScribeDocument, recipient: Recipient, purpose: ReportPurpose, author: ReportAuthor, request: string,
): Promise<MedicalReport> {
  const res = await apiClient.request<any>('/ai/clinical-scribe?action=letter', {
    method: 'POST',
    body: JSON.stringify({
      patient_id: patientId, purpose, request,
      recipient: { title: recipient.title, institution: recipient.institution },
      author: { role: author.role, unit: author.unit },
      summary_text: summaryText(summary),
    }),
    timeout: 40000,
  } as any);
  const fill = (s: string) => restoreIdentifiers(s, record);
  const l = res.letter;
  return {
    purpose, recipient, author, date: new Date().toISOString(),
    subject: fill(l.subject || `Re: ${record.patient.name}`),
    salutation: l.salutation,
    paragraphs: l.paragraphs.map(fill),
    lists: l.lists.map((x: any) => ({ heading: x.heading, items: x.items.map(fill) })),
    closing: l.closing,
    engine: 'claude',
  };
}

/** Put the patient's identifiers back where the de-identified text has placeholders. */
export function restoreIdentifiers(s: string, record: ScribeRecord): string {
  return s
    .replace(/\[PATIENT\]/g, record.patient.name)
    .replace(/\[HOSPITAL-NO\]/g, record.patient.hospitalNumber || 'hospital number not recorded');
}

/** Save the analysis to the record as a note, so it appears in the timeline and the summary. */
export async function saveToRecord(patientId: string, record: ScribeRecord, report: ScribeReport, summary: ScribeDocument, author: ReportAuthor) {
  const r = report.recommendations;
  const soap = {
    type: 'clinical_scribe',
    subjective: report.symptoms.filter((s) => s.present).map((s) => s.label).join('; '),
    objective: [report.vitals.summary, ...report.signs.map((s) => s.sign), ...report.labs.findings.slice(0, 6).map((f) => f.text)].join('\n'),
    assessment: report.analysis,
    plan: [...r.immediate, ...r.investigations, ...r.treatment, ...r.monitoring, ...r.escalation].map((x) => `• ${x}`).join('\n'),
    note: `**MEDICAL SCRIBE ANALYSIS** (${report.engine === 'claude' ? 'Claude' : 'app'}) — ${report.headline}\n\n${summaryText(summary)}`,
    urgency: report.urgency,
    engine: report.engine,
  };
  return apiClient.createProgressNote({
    patient_id: patientId,
    patient_name: record.patient.name,
    author: author.name,
    author_role: author.role,
    date: new Date().toISOString(),
    type: 'clinical_scribe',
    soap,
  });
}

export { letterText, summaryText };

// ── Saved recipients (this device) ─────────────────────────────────────────

const RECIPIENTS_KEY = 'clinicalScribe.recipients';

export function savedRecipients(): Recipient[] {
  try {
    const v = JSON.parse(localStorage.getItem(RECIPIENTS_KEY) || '[]');
    return Array.isArray(v) ? v.filter((r) => r && typeof r.name === 'string') : [];
  } catch {
    return [];
  }
}

/** Remember a recipient (most recent first, at most 20). */
export function rememberRecipient(r: Recipient) {
  if (!r.name.trim() && !r.institution.trim()) return;
  const key = (x: Recipient) => `${x.name}|${x.institution}`.toLowerCase();
  const list = [r, ...savedRecipients().filter((x) => key(x) !== key(r))].slice(0, 20);
  try { localStorage.setItem(RECIPIENTS_KEY, JSON.stringify(list)); } catch { /* storage full */ }
}

export function forgetRecipient(r: Recipient) {
  const key = (x: Recipient) => `${x.name}|${x.institution}`.toLowerCase();
  try { localStorage.setItem(RECIPIENTS_KEY, JSON.stringify(savedRecipients().filter((x) => key(x) !== key(r)))); } catch { /* ignore */ }
}
