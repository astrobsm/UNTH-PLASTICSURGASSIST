/**
 * The clinical scribe: one patient's record plus the clinician's own words in,
 * a critical analysis, a clinical summary and a medical report out.
 *
 * Two engines produce the same ScribeReport shape:
 *   app     rule-based, on the device, works offline — built on the engines the
 *           app already has (clerking differentials, NEWS2, vital-sign trends,
 *           the critical-care analyser and the laboratory interpreter)
 *   claude  the de-identified record and the app's own analysis sent to
 *           Claude, which must reconcile with the app's findings
 */
import type { CcInput, CcReport } from '../critical/types';
import type { AnalysisResult } from '../../services/clinicianAssistant/engine/types';
import type { VitalTrendPoint } from '../../services/trendAnalytics';

export type ScribeEngine = 'app' | 'claude';
export type Urgency = 'routine' | 'soon' | 'urgent' | 'emergency';

export const URGENCY_ORDER: Urgency[] = ['routine', 'soon', 'urgent', 'emergency'];
export const URGENCY_LABEL: Record<Urgency, string> = {
  routine: 'Routine',
  soon: 'Review soon',
  urgent: 'Urgent',
  emergency: 'Emergency',
};
export const maxUrgency = (...u: Urgency[]): Urgency =>
  u.reduce((a, b) => (URGENCY_ORDER.indexOf(b) > URGENCY_ORDER.indexOf(a) ? b : a), 'routine' as Urgency);

export interface ScribePatient {
  name: string;
  hospitalNumber: string;
  ageYears: number | null;
  sex: string;
  ward: string;
  admissionDate: string;
  diagnosis: string;
  allergies: string[];
  comorbidities: string[];
}

export interface ScribeNoteExcerpt { date: string; author: string; text: string }

/** Everything gathered from the record, before analysis. */
export interface ScribeRecord {
  patient: ScribePatient;
  /** Oldest first. */
  vitals: VitalTrendPoint[];
  /** The critical-care input built from the record (labs, recent vitals, active medicines). */
  ccInput: CcInput;
  /** The laboratory interpreter's analysis of the record's investigations. */
  labAnalysis: AnalysisResult | null;
  unmappedLabs: string[];
  /** The latest structured clerking, if one exists. */
  clerking: import('../clerking/types').ClerkingData | null;
  recentNotes: ScribeNoteExcerpt[];
  sources: string[];
}

/** What the clinician adds: their own account of signs, symptoms and the question. */
export interface ScribeNarrative {
  text: string;
  question?: string;
  onOxygen?: boolean | null;
  alteredConsciousness?: boolean | null;
}

export interface ScribeFinding {
  text: string;
  /** A short form for prose: the title and its value. */
  short?: string;
  /** Where it came from: "Vital signs", "Laboratory", "Signs & symptoms", … */
  source: string;
  urgency: Urgency;
  action?: string;
  timeframe?: string;
}

export interface ScribeSymptom {
  label: string;
  present: boolean;
  /** The words in the narrative that matched. */
  matched: string;
}

export interface ScribeSign {
  sign: string;
  interpretation: string;
  urgency: Urgency;
  action: string;
}

export interface ScribeVitalTrend {
  parameter: string;
  direction: 'improving' | 'worsening' | 'stable' | 'fluctuating' | 'insufficient_data';
  latest: number | null;
  text: string;
}

export interface ScribeDifferential {
  diagnosis: string;
  likelihood: 'high' | 'moderate' | 'low';
  cantMiss: boolean;
  supporting: string[];
  against: string[];
  nextStep?: string;
}

export interface ScribeRecommendations {
  immediate: string[];
  investigations: string[];
  treatment: string[];
  monitoring: string[];
  escalation: string[];
  /** Missing documentation that would change the analysis. */
  toDocument: string[];
}

export interface ScribeReport {
  engine: ScribeEngine;
  generatedAt: string;
  urgency: Urgency;
  /** One line: the single most important thing. */
  headline: string;
  /** The critical analysis, in prose. */
  analysis: string;
  criticalFindings: ScribeFinding[];
  symptoms: ScribeSymptom[];
  signs: ScribeSign[];
  vitals: {
    latest: VitalTrendPoint | null;
    news2: { total: number | null; risk: string | null; response: string; missing: string[] };
    trends: ScribeVitalTrend[];
    /** What the trends mean together (e.g. rising pulse with falling pressure). */
    patterns: string[];
    summary: string;
  };
  labs: { headline: string[]; findings: ScribeFinding[]; derived: string[] };
  problems: string[];
  differentials: ScribeDifferential[];
  recommendations: ScribeRecommendations;
  dataGaps: string[];
  /** Full correction protocols (electrolytes), kept out of the short plan lines. */
  protocols: { title: string; steps: string[] }[];
  /** Claude only: where it disagreed with the app's analysis. */
  discrepancies?: string[];
  /** Claude only: model and prompt version, for the audit trail. */
  provenance?: { model: string; promptVersion: string; deidentified: boolean };
  disclaimer: string;
  /** The rule-based critical-care report this analysis drew on. */
  cc?: CcReport;
}

export const SCRIBE_DISCLAIMER =
  'Decision support only. Every finding, dose and recommendation must be verified by the responsible clinician before it is acted on.';

// ── Medical report (letter) ────────────────────────────────────────────────

export type ReportPurpose = 'referral' | 'update' | 'transfer' | 'fitness' | 'medico_legal' | 'insurance' | 'general';

export const REPORT_PURPOSE_LABEL: Record<ReportPurpose, string> = {
  referral: 'Referral for specialist opinion',
  update: 'Clinical update to the referring doctor',
  transfer: 'Transfer of care',
  fitness: 'Fitness for work / travel / activity',
  medico_legal: 'Medico-legal report',
  insurance: 'Insurance / HMO report',
  general: 'General medical report',
};

export interface Recipient {
  name: string;
  title: string;
  institution: string;
  /** One line per line of the address. */
  address: string;
  email?: string;
  phone?: string;
}

export interface ReportAuthor {
  name: string;
  role: string;
  unit: string;
  hospital: string;
}

export interface MedicalReport {
  purpose: ReportPurpose;
  recipient: Recipient;
  author: ReportAuthor;
  date: string;
  subject: string;
  salutation: string;
  /** Paragraphs of the body, in order. */
  paragraphs: string[];
  /** Optional headed lists (e.g. "Current medication"). */
  lists: { heading: string; items: string[] }[];
  closing: string;
  engine: ScribeEngine;
}

// ── A document, for display and export ─────────────────────────────────────

export interface DocSection {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  table?: { columns: string[]; rows: string[][] };
}

export interface ScribeDocument {
  title: string;
  subtitle: string;
  meta: { label: string; value: string }[];
  sections: DocSection[];
  footer: string;
}
