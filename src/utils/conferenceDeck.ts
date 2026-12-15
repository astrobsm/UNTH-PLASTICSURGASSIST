/**
 * Clinical Conference deck written by Claude (api/clinical-conference.js):
 * one request per section, a few at a time, then the references of every
 * section merged into one numbered list.
 */

export interface AiSlide {
  title: string;
  points: string[];
  pearl: string | null;
  evidence: string | null;
  question: string | null;
  notes: string;
  /** Reference numbers — into the section's list as returned, into the deck's list after merging. */
  refs: number[];
}
export interface AiSection { slides: AiSlide[]; references: string[] }

/** Must match CONFERENCE_SECTIONS in api/_lib/conferenceDeck.js (a test checks). */
export const CONFERENCE_SECTIONS: Array<{ id: string; label: string; needsCase?: boolean }> = [
  { id: 'intro', label: 'Introduction' },
  { id: 'case', label: 'The index case', needsCase: true },
  { id: 'anatomy', label: 'Relevant surgical anatomy' },
  { id: 'pathology', label: 'Pathology and classification' },
  { id: 'pathophysiology', label: 'Pathophysiology' },
  { id: 'evaluation', label: 'Clinical evaluation' },
  { id: 'investigations', label: 'Investigations' },
  { id: 'management', label: 'Principles of management' },
  { id: 'surgery', label: 'Operative management' },
  { id: 'complications', label: 'Complications and outcomes' },
  { id: 'evidence', label: 'Evidence, controversies and advances' },
  { id: 'setting', label: 'Practice in our setting' },
  { id: 'summary', label: 'Take-home messages' },
];

export const sectionsFor = (withCase: boolean) => CONFERENCE_SECTIONS.filter((s) => !s.needsCase || withCase);

export type DeckId = 'conference' | 'mortality' | 'vte';

/** Must match MORTALITY_SECTIONS in api/_lib/conferenceDeck.js (a test checks). */
export const MORTALITY_SECTIONS: Array<{ id: string; label: string }> = [
  { id: 'mr-summary', label: 'The case' },
  { id: 'mr-course', label: 'The clinical course' },
  { id: 'mr-death', label: 'Cause of death' },
  { id: 'mr-analysis', label: 'Analysis of care' },
  { id: 'mr-factors', label: 'Contributory factors' },
  { id: 'mr-condition', label: 'The condition: what every candidate must know' },
  { id: 'mr-preventability', label: 'Preventability and lessons' },
  { id: 'mr-actions', label: 'Recommendations and action plan' },
  { id: 'mr-close', label: 'Take-home messages' },
];

/** Must match VTE_SECTIONS in api/_lib/conferenceDeck.js (a test checks). */
export const VTE_SECTIONS: Array<{ id: string; label: string }> = [
  { id: 'vte-why', label: 'Why VTE matters in plastic surgery' },
  { id: 'vte-standard', label: 'The audit standard' },
  { id: 'vte-results', label: 'Audit results' },
  { id: 'vte-gaps', label: 'Gaps and their causes' },
  { id: 'vte-science', label: 'The science: Caprini, prophylaxis and bleeding' },
  { id: 'vte-setting', label: 'VTE prophylaxis in our setting' },
  { id: 'vte-actions', label: 'Recommendations and re-audit' },
  { id: 'vte-close', label: 'Take-home messages' },
];

const refKey = (r: string) => r.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim().slice(0, 120);

/**
 * One reference list for the whole deck, in order of first citation, with
 * duplicates (the same work cited by two sections) merged; every slide's
 * reference numbers are rewritten to the deck's list.
 */
export function mergeReferences(sections: Array<{ id: string; section: AiSection }>): {
  sections: Array<{ id: string; section: AiSection }>; references: string[];
} {
  const references: string[] = [];
  const index = new Map<string, number>();
  const out = sections.map(({ id, section }) => {
    const map = section.references.map((r) => {
      const k = refKey(r);
      if (!index.has(k)) { references.push(r); index.set(k, references.length); }
      return index.get(k)!;
    });
    return {
      id,
      section: {
        references: section.references,
        slides: section.slides.map((s) => ({
          ...s, refs: [...new Set(s.refs.map((n) => map[n - 1]).filter((n): n is number => !!n))].sort((a, b) => a - b),
        })),
      },
    };
  });
  return { sections: out, references };
}

/** The slide as plain text, for the slide editor. */
export function slideText(s: AiSlide): string {
  return [
    ...s.points.map((p) => `- ${p}`),
    s.pearl ? `\nPearl: ${s.pearl}` : '',
    s.evidence || s.refs.length ? `\n${[s.evidence, s.refs.length ? `[${s.refs.join(', ')}]` : ''].filter(Boolean).join('  ')}` : '',
  ].filter(Boolean).join('\n');
}

/** Speaker notes, with the question for the room at the end. */
export function slideNotes(s: AiSlide): string {
  return [s.notes, s.question ? `Ask the room: ${s.question}` : ''].filter(Boolean).join('\n\n');
}

const ageOf = (dob?: string | null): number | null => {
  if (!dob) return null;
  const t = Date.parse(dob);
  if (Number.isNaN(t)) return null;
  const y = Math.floor((Date.now() - t) / (365.25 * 24 * 3600 * 1000));
  return y >= 0 && y < 130 ? y : null;
};

/**
 * The index case for Claude: age, sex and clinical facts only — no name,
 * hospital number, phone or address (the server strips identifiers again).
 */
export function caseTextFor(patient: any, rounds: any[] = [], labs: any[] = []): string {
  if (!patient) return '';
  const age = ageOf(patient.date_of_birth);
  const list = (v: any) => (Array.isArray(v) ? v.filter(Boolean).join(', ') : String(v || '').trim());
  const r = rounds[0] || {};
  const lines = [
    `Age: ${age != null ? `${age} years` : 'not recorded'}; sex: ${patient.gender || 'not recorded'}`,
    list(patient.comorbidities) && `Comorbidities: ${list(patient.comorbidities)}`,
    list(patient.allergies) && `Allergies: ${list(patient.allergies)}`,
    r.chief_complaint && `Presenting complaint: ${r.chief_complaint}`,
    r.examination_findings && `Examination: ${r.examination_findings}`,
    r.assessment && `Assessment: ${r.assessment}`,
    r.clinical_notes && `Clinical notes: ${r.clinical_notes}`,
    r.plan && `Plan: ${r.plan}`,
    labs.length ? `Investigations requested: ${labs.slice(0, 8).map((l: any) => `${l.clinical_indication || l.tests?.[0]?.test_name || 'test'} (${l.status || 'pending'})`).join('; ')}` : '',
  ];
  return lines.filter(Boolean).join('\n').slice(0, 6000);
}

/**
 * Run `task` for every id, `concurrency` at a time; a failed section is tried
 * once more after the others. Resolves with what succeeded and what did not.
 */
export async function runSections<T>(
  ids: string[], task: (id: string) => Promise<T>,
  { concurrency = 4, onDone }: { concurrency?: number; onDone?: (id: string, ok: boolean) => void } = {},
): Promise<{ done: Record<string, T>; failed: Record<string, string> }> {
  const done: Record<string, T> = {};
  const failed: Record<string, string> = {};
  const pass = async (list: string[], last: boolean) => {
    let next = 0;
    const worker = async () => {
      while (next < list.length) {
        const id = list[next++];
        try { done[id] = await task(id); delete failed[id]; onDone?.(id, true); }
        catch (e: any) { failed[id] = e?.message || 'failed'; if (last) onDone?.(id, false); }
      }
    };
    await Promise.all(Array.from({ length: Math.min(concurrency, list.length) }, worker));
  };
  await pass(ids, false);
  const retry = ids.filter((id) => failed[id]);
  if (retry.length) await pass(retry, true);
  return { done, failed };
}

const dayMs = 864e5;
const when = (r: any) => new Date(r?.created_at || r?.round_date || r?.date || r?.admission_date || 0).getTime();
const clean = (v: any) => String(v ?? '').replace(/\s+/g, ' ').trim();
const vitalsText = (v: any) => {
  if (!v || typeof v !== 'object') return '';
  const parts = [
    v.temperature && `T ${v.temperature}°C`, v.blood_pressure && `BP ${v.blood_pressure}`, v.pulse && `PR ${v.pulse}`,
    v.respiratory_rate && `RR ${v.respiratory_rate}`, v.oxygen_saturation && `SpO2 ${v.oxygen_saturation}%`,
  ].filter(Boolean);
  return parts.length ? `Vitals: ${parts.join(', ')}` : '';
};

/**
 * A ward round as the ward-round service returns it (round_date, vitals as
 * separate fields, assessment_notes …) in the shape the mortality review reads
 * (created_at, vital_signs, management_plan, clinical_notes).
 */
export function roundVitals(w: any): Record<string, any> | undefined {
  const bp = w?.blood_pressure || (w?.bp_systolic ? `${w.bp_systolic}${w.bp_diastolic ? `/${w.bp_diastolic}` : ''}` : '');
  const v = { temperature: w?.temperature, blood_pressure: bp || undefined, pulse: w?.pulse, respiratory_rate: w?.respiratory_rate, oxygen_saturation: w?.oxygen_saturation ?? w?.spo2 };
  return Object.values(v).some((x) => x !== undefined && x !== null && x !== '') ? v : undefined;
}
export function normaliseRound(w: any): any {
  return {
    ...w,
    created_at: w?.created_at || w?.round_date || w?.date,
    vital_signs: w?.vital_signs || roundVitals(w),
    clinical_notes: w?.clinical_notes || w?.assessment_notes || '',
    management_plan: w?.management_plan || [w?.medication_changes, w?.new_orders].filter(Boolean).join('; ') || undefined,
  };
}

/**
 * The record of a death for Claude: age, sex and the clinical facts by
 * hospital day — no name, hospital number, phone or calendar date (the server
 * strips identifiers again). A long admission keeps its first and last days.
 */
export function mortalityRecordText(patient: any, admissions: any[] = [], rounds: any[] = [], labs: any[] = [], max = 20000): string {
  if (!patient) return '';
  const adm = admissions[0] || {};
  const age = ageOf(patient.date_of_birth);
  const list = (v: any) => (Array.isArray(v) ? v.filter(Boolean).join(', ') : clean(v));
  const sorted = [...rounds].sort((a, b) => when(a) - when(b));
  const start = adm.admission_date ? new Date(adm.admission_date).getTime() : sorted.length ? when(sorted[0]) : Date.now();
  const day = (t: number) => Math.max(0, Math.floor((t - start) / dayMs));
  const head = [
    `Age: ${age != null ? `${age} years` : 'not recorded'}; sex: ${patient.gender || 'not recorded'}`,
    adm.provisional_diagnosis && `Diagnosis on admission: ${clean(adm.provisional_diagnosis)}`,
    adm.route_of_admission && `Route of admission: ${clean(adm.route_of_admission)}`,
    adm.presenting_complaint && `Presenting complaint: ${clean(adm.presenting_complaint)}`,
    list(patient.comorbidities) && `Comorbidities: ${list(patient.comorbidities)}`,
    list(patient.allergies) && `Allergies: ${list(patient.allergies)}`,
    sorted.length ? `Documented encounters: ${sorted.length}, from day ${day(when(sorted[0]))} to day ${day(when(sorted[sorted.length - 1]))} of admission` : 'No ward round encounters documented',
    'The patient died during this admission.',
  ].filter(Boolean).join('\n');
  const entries = sorted.map((r) => [
    `Day ${day(when(r))}:`,
    r.chief_complaint && `complaint: ${clean(r.chief_complaint)}`,
    r.examination_findings && `examination: ${clean(r.examination_findings)}`,
    r.assessment && `assessment: ${clean(r.assessment)}`,
    r.clinical_notes && `notes: ${clean(r.clinical_notes)}`,
    r.progress_status && `status: ${clean(r.progress_status)}`,
    r.complications && `complications: ${clean(r.complications)}`,
    r.lab_notes && `labs reviewed: ${clean(r.lab_notes)}`,
    (r.management_plan || r.plan) && `plan: ${clean(r.management_plan || r.plan)}`,
    vitalsText(r.vital_signs || roundVitals(r)),
  ].filter(Boolean).join(' '));
  const labLines = [...labs].sort((a, b) => when(a) - when(b)).slice(0, 40).map((l) =>
    `Day ${day(when(l))}: ${clean(l.clinical_indication || l.tests?.map((t: any) => t.test_name).join(', ') || 'investigation')} — ${clean(l.status || 'pending')}${l.result ? `; result: ${clean(l.result)}` : ''}`);
  const tail = labLines.length ? `\n\nINVESTIGATIONS\n${labLines.join('\n')}` : '\n\nINVESTIGATIONS\nNone documented';
  let body = entries.join('\n');
  const room = max - head.length - tail.length - 60;
  if (body.length > room) {
    // Keep the first days and, above all, the last days before death.
    const firstPart = entries.slice(0, 3).join('\n');
    const last: string[] = [];
    let used = firstPart.length;
    for (let i = entries.length - 1; i >= 3 && used + entries[i].length + 1 < room; i--) { last.unshift(entries[i]); used += entries[i].length + 1; }
    body = `${firstPart}\n[… ${entries.length - 3 - last.length} middle encounters omitted for length …]\n${last.join('\n')}`;
  }
  return `${head}\n\nCLINICAL COURSE\n${body || 'None documented'}${tail}`.slice(0, max);
}

export interface VteAuditRow {
  diagnosis?: string | null; daysAdmitted: number; capriniScore: number; riskLevel: string;
  assessed: boolean; prophylaxis: string[]; ageYears?: number | null; sex?: string | null;
}

/** The audit for Claude: totals and one anonymous line per patient — no names or numbers. */
export function vteAuditText(rows: VteAuditRow[], auditDate: string): string {
  const n = rows.length;
  const pct = (k: number) => (n ? `${Math.round((k / n) * 100)}%` : '0%');
  const assessed = rows.filter((r) => r.assessed);
  const band = (re: RegExp) => assessed.filter((r) => re.test(r.riskLevel.toLowerCase()));
  const high = band(/high/); const moderate = band(/moderate/); const veryLow = band(/very/);
  const low = assessed.filter((r) => /low/.test(r.riskLevel.toLowerCase()) && !/very/.test(r.riskLevel.toLowerCase()));
  const withProph = (xs: VteAuditRow[]) => xs.filter((r) => r.prophylaxis.length).length;
  const lines = [
    `Audit date: ${auditDate}. Population: all patients currently admitted under the unit (${n}).`,
    `Risk-assessed with the Caprini score: ${assessed.length} of ${n} (${pct(assessed.length)}). Not assessed: ${n - assessed.length}.`,
    `Of those assessed — high risk: ${high.length}; moderate: ${moderate.length}; low: ${low.length}; very low: ${veryLow.length}.`,
    `Any prophylaxis documented — high risk: ${withProph(high)} of ${high.length}; moderate: ${withProph(moderate)} of ${moderate.length}; low: ${withProph(low)} of ${low.length}; very low: ${withProph(veryLow)} of ${veryLow.length}.`,
    `Median days admitted: ${n ? [...rows].map((r) => r.daysAdmitted).sort((a, b) => a - b)[Math.floor(n / 2)] : 0}.`,
    '',
    'PATIENTS (anonymous; one line each)',
    ...rows.map((r, i) => `P${i + 1}: ${[r.ageYears != null ? `${r.ageYears} y` : '', r.sex || ''].filter(Boolean).join(' ') || 'age/sex not recorded'}; day ${r.daysAdmitted}; ${clean(r.diagnosis) || 'diagnosis not recorded'}; ${r.assessed ? `Caprini ${r.capriniScore} (${r.riskLevel})` : 'not assessed'}; prophylaxis: ${r.prophylaxis.length ? r.prophylaxis.join(', ') : 'none documented'}`),
  ];
  return lines.join('\n').slice(0, 20000);
}
