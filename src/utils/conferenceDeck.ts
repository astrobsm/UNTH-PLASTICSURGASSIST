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
