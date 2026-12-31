/**
 * Repeat tests from the results review (ported from CAREBRIDGE #297; wording
 * as confirmed for CAREBRIDGE 30 Dec 2026): a review line that says to repeat
 * a test ("Repeat electrolytes, urea and creatinine after 6–12 hours…",
 * "repeat within 24 hours") gets a "Request repeat" button. It pre-fills a
 * request (tests, due time from the line, reason = the line), staff confirm,
 * and it becomes real lab orders through the EXISTING request path
 * (reviewRequestService.createReviewRequests + the printed request form).
 *
 * No new column: the due time travels in the order's clinical notes, as
 * "REPEAT due <ISO time>: …". A repeat is pending while its order is open and
 * no result of that test has been saved since it was requested; it clears by
 * itself when a newer result arrives. Pure: no database here.
 */
import type { ReviewRequest } from '../../services/reviewRequestService';
import { buildSeries, type ResultRecord, type Series } from './resultSeries';

export const REPEAT_RULES = {
  /** A line that names no time: due this many hours after the request. */
  defaultHours: 24,
  /** Due within this many hours = urgent request. */
  urgentWithinHours: 24,
  /** Rechecks sooner than this are bedside (capillary glucose, a repeat gas): no lab request offered. */
  minHours: 1,
} as const;

/** The clinical-notes marker of a repeat order. */
export const REPEAT_MARK = 'REPEAT due';

const H = 3_600_000;
const D = 24 * H;

/** A test the lab can be asked for (as the review request forms name it). */
export interface RepeatTest { code: string; test: string; category: string; resultKeys: string[] }

const EUCR: RepeatTest = { code: 'eucr', test: 'Urea, electrolytes and creatinine', category: 'kidney_function', resultKeys: ['na', 'k', 'urea', 'creatinine'] };
export const REPEAT_TESTS: Record<string, RepeatTest> = {
  eucr: EUCR,
  fbc: { code: 'fbc', test: 'Full blood count (FBC)', category: 'hematology', resultKeys: ['hb', 'plt', 'wbc'] },
  pbf: { code: 'pbf', test: 'Blood film', category: 'hematology', resultKeys: [] },
  inr: { code: 'inr', test: 'Prothrombin time / INR', category: 'hematology', resultKeys: ['inr'] },
  aptt: { code: 'aptt', test: 'APTT', category: 'hematology', resultKeys: ['aptt'] },
  fibrinogen: { code: 'fibrinogen', test: 'Fibrinogen', category: 'hematology', resultKeys: ['fibrinogen'] },
  lft: { code: 'lft', test: 'Liver function tests (LFT)', category: 'liver_function', resultKeys: ['alt', 'ast', 'alp', 'ggt', 'bilirubinTotal'] },
  albumin: { code: 'albumin', test: 'Serum albumin', category: 'liver_function', resultKeys: ['albumin'] },
  glucose: { code: 'glucose', test: 'Random blood glucose', category: 'biochemistry', resultKeys: ['glucose'] },
  fbg: { code: 'fbg', test: 'Fasting blood glucose', category: 'biochemistry', resultKeys: ['glucose'] },
  hba1c: { code: 'hba1c', test: 'HbA1c', category: 'endocrinology', resultKeys: ['hba1c'] },
  lactate: { code: 'lactate', test: 'Serum lactate', category: 'biochemistry', resultKeys: ['lactate'] },
  bone: { code: 'bone', test: 'Calcium, magnesium and phosphate', category: 'biochemistry', resultKeys: ['calcium', 'magnesium', 'phosphate'] },
  crp: { code: 'crp', test: 'C-reactive protein (CRP)', category: 'biochemistry', resultKeys: ['crp'] },
};

/** Words naming a test → test codes. Longest first. */
const TEST_WORDS: Array<[RegExp, string[]]> = [
  [/\bliver (function )?tests?\b|\bLFTs?\b/i, ['lft']],
  [/\bblood film\b|\bfilm\b/i, ['pbf']],
  [/\bfasting (glucose|test|sample)\b/i, ['fbg']],
  [/\bHbA1c\b/i, ['hba1c']],
  [/\bfull blood count\b|\bFBC\b|\bHb\b|\bhaemoglobin\b|\bplatelets?\b/i, ['fbc']],
  [/\bsodium\b|\bNa\b|\bpotassium\b|\bK\b|\belectrolytes?\b|\bU&E\b|\burea\b|\bcreatinine\b|\bE\/U\/Cr\b/i, ['eucr']],
  [/\bINR\b|\bprothrombin\b/i, ['inr']],
  [/\bAPTT\b/i, ['aptt']],
  [/\bfibrinogen\b/i, ['fibrinogen']],
  [/\bclotting\b/i, ['inr', 'aptt']],
  [/\blactate\b/i, ['lactate']],
  [/\bglucose\b/i, ['glucose']],
  [/\bcalcium\b|\bmagnesium\b|\bphosphate\b/i, ['bone']],
  [/\balbumin\b/i, ['albumin']],
  [/\bCRP\b/i, ['crp']],
];

/** A line about a test with no lab request (a blood gas, ketones, an ECG): no button. */
const NOT_REQUESTABLE = /\b(gas|ketones?|ECG)\b/i;

export interface RepeatContext {
  /** The review panel / alert the line belongs to (becomes the reason). */
  title: string;
  /** Tests meant when the line says "repeat" without naming one. */
  contextCodes?: string[];
  now?: Date;
}

export interface RepeatSuggestion {
  tests: Array<RepeatTest & { ticked: boolean }>;
  dueAt: Date;
  /** "within 6–12 hours", or the default used. */
  dueText: string;
  dueDefaulted: boolean;
  priority: 'urgent' | 'routine';
  reason: string;
  line: string;
}

/** The first time phrase in a line, in hours from now (null = none found). Ranges take the far end. */
export function dueHoursFromLine(line: string): { hours: number; text: string } | null {
  const range = '(\\d+(?:\\.\\d+)?)(?:\\s*[–-]\\s*(\\d+(?:\\.\\d+)?))?';
  const m = new RegExp(`\\b(?:within|in|after)\\s+${range}\\s*(minutes?|mins?|hours?|h|days?|weeks?)\\b`, 'i').exec(line);
  if (m) {
    const n = Number(m[2] ?? m[1]);
    const u = m[3].toLowerCase();
    const per = u.startsWith('min') ? 1 / 60 : u.startsWith('h') ? 1 : u.startsWith('d') ? 24 : 24 * 7;
    return { hours: n * per, text: `within ${m[2] ? `${m[1]}–${m[2]}` : m[1]} ${u}` };
  }
  if (/\bdaily\b|\bevery day\b|\btomorrow\b/i.test(line)) return { hours: 24, text: 'within 24 hours (daily)' };
  if (/\bweekly\b/i.test(line)) return { hours: 7 * 24, text: 'within a week' };
  return null;
}

/** Does this line ask for a repeat test? */
export const isRepeatLine = (line: string) => /\b(repeat|recheck)\b/i.test(line);

function named(text: string): string[] {
  const hits: Array<{ at: number; codes: string[] }> = [];
  let rest = text;
  for (const [re, codes] of TEST_WORDS) {
    const g = new RegExp(re.source, 'gi');
    let mm: RegExpExecArray | null;
    while ((mm = g.exec(rest))) {
      hits.push({ at: mm.index, codes });
      // Blank the match so a shorter word is not counted twice.
      rest = rest.slice(0, mm.index) + ' '.repeat(mm[0].length) + rest.slice(mm.index + mm[0].length);
      g.lastIndex = mm.index + mm[0].length;
    }
  }
  hits.sort((a, b) => a.at - b.at);
  const out: string[] = [];
  for (const h of hits) for (const c of h.codes) if (!out.includes(c)) out.push(c);
  return out;
}

/**
 * The request a line suggests, or null when it asks for no repeat, names a
 * test there is no lab request for, or is a bedside recheck (under an hour).
 */
export function repeatFromLine(line: string, ctx: RepeatContext): RepeatSuggestion | null {
  if (!isRepeatLine(line)) return null;
  const now = ctx.now ?? new Date();
  const from = line.search(/\b(repeat|recheck)\b/i);
  const tail = line.slice(from);
  let codes = named(tail);
  if (!codes.length && NOT_REQUESTABLE.test(tail)) return null;
  if (!codes.length) codes = [...(ctx.contextCodes ?? [])];
  if (!codes.length) return null;
  if (codes.includes('pbf') && !codes.includes('fbc')) codes = ['fbc', ...codes];
  const due = dueHoursFromLine(tail) ?? dueHoursFromLine(line);
  if (due && due.hours < REPEAT_RULES.minHours) return null;
  const hours = due ? due.hours : REPEAT_RULES.defaultHours;
  const orIdx = / or (an? )?(repeat )?/i.exec(tail)?.index ?? -1;
  const firstAfterOr = orIdx >= 0 ? named(tail.slice(orIdx))[0] : undefined;
  const tests = codes.filter(c => REPEAT_TESTS[c]).map(c => ({ ...REPEAT_TESTS[c], ticked: !(firstAfterOr && c === firstAfterOr && codes.length > 1) }));
  if (!tests.length) return null;
  return {
    tests, dueAt: new Date(now.getTime() + hours * H),
    dueText: due ? due.text : `no time in the line: ${REPEAT_RULES.defaultHours} hours (change it if needed)`,
    dueDefaulted: !due, priority: hours <= REPEAT_RULES.urgentWithinHours ? 'urgent' : 'routine', reason: ctx.title, line,
  };
}

/** The tests a results-review panel is about (used when its line names none). */
export const PANEL_CONTEXT_CODES: Record<string, string[]> = {
  fbc: ['fbc'], eucr: ['eucr'], liver: ['lft'], proteins: ['albumin'], clotting: ['inr'], glucose: ['glucose'],
  minerals: ['bone'], gas: [], inflammation: ['crp'], other: [],
};

/** The tests a correction (by its analyte key) is about. */
export const ANALYTE_CONTEXT_CODES: Record<string, string[]> = {
  na: ['eucr'], k: ['eucr'], urea: ['eucr'], creatinine: ['eucr'], hco3: ['eucr'], cl: ['eucr'],
  hb: ['fbc'], plt: ['fbc'], wbc: ['fbc'], neut: ['fbc'],
  calcium: ['bone'], magnesium: ['bone'], phosphate: ['bone'], albumin: ['albumin'],
  glucose: ['glucose'], inr: ['inr'], aptt: ['aptt'], fibrinogen: ['fibrinogen'], crp: ['crp'],
};

/** "by 1 Jan, 08:00" — the due wording printed on the request form. */
export const dueLabel = (d: Date) => `by ${d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}, ${d.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}`;

/** The requests to send for the ticked tests (the existing review-request shape). */
export function repeatRequests(tests: RepeatTest[], dueAt: Date, reason: string): { requests: ReviewRequest[]; source: string } {
  return {
    source: `${REPEAT_MARK} ${dueAt.toISOString()}`,
    requests: tests.map(t => ({
      test: t.test, category: t.category, type: 'lab' as const,
      priority: dueAt.getTime() - Date.now() <= REPEAT_RULES.urgentWithinHours * H ? 'urgent' as const : 'routine' as const,
      fields: [`repeat due ${dueLabel(dueAt)}`, reason].filter(Boolean),
    })),
  };
}

/** The due time in a repeat order's clinical notes, or null for any other order. */
export function repeatDueOf(clinicalNotes: unknown): Date | null {
  const m = /REPEAT due (\d{4}-\d{2}-\d{2}T[\d:.]+Z)/.exec(String(clinicalNotes ?? ''));
  if (!m) return null;
  const d = new Date(m[1]);
  return Number.isFinite(d.getTime()) ? d : null;
}

export interface PendingRepeat {
  patientId: string;
  orderId: string;
  test: string;
  requestedAt: number;
  dueAt: number;
  overdue: boolean;
  reason?: string;
}

const OPEN = (status: unknown) => !['completed', 'cancelled', 'resulted'].includes(String(status ?? 'pending').toLowerCase());
const ms = (d: unknown) => (d instanceof Date ? d.getTime() : new Date(String(d)).getTime());
const keysForTest = (test: string) => Object.values(REPEAT_TESTS).find(t => t.test === test)?.resultKeys ?? [];

/**
 * Repeats still waiting: the order is open and no result of that test has
 * been saved since it was requested. Soonest due first.
 * `orders` are lab orders (any patients); `recordsByPatient` their results.
 */
export function pendingRepeats(orders: any[], recordsByPatient: Map<string, ResultRecord[]> | Record<string, ResultRecord[]>, now: Date = new Date()): PendingRepeat[] {
  const get = (pid: string) => (recordsByPatient instanceof Map ? recordsByPatient.get(pid) : recordsByPatient[pid]) ?? [];
  const cache = new Map<string, Series[]>();
  const seriesOf = (pid: string) => { if (!cache.has(pid)) cache.set(pid, buildSeries(get(pid))); return cache.get(pid)!; };
  const out: PendingRepeat[] = [];
  for (const o of orders || []) {
    const due = repeatDueOf(o?.clinical_notes ?? o?.clinicalNotes);
    if (!due || !OPEN(o?.status)) continue;
    const pid = String(o.patient_id ?? o.patientId ?? '');
    const requestedAt = ms(o.ordered_at ?? o.created_at ?? o.createdAt);
    const keys = keysForTest(String(o.test_name ?? ''));
    const answered = Number.isFinite(requestedAt) && keys.some(k => seriesOf(pid).find(s => s.key === k)?.points.some(p => p.t > requestedAt));
    if (answered) continue;
    const reason = String(o.clinical_notes ?? '').replace(/^REPEAT due \S+:\s*/, '').replace(/^repeat due [^,]+,\s*[\d:]+,?\s*/i, '');
    out.push({ patientId: pid, orderId: String(o.id), test: String(o.test_name ?? 'Test'), requestedAt, dueAt: due.getTime(), overdue: now.getTime() > due.getTime(), reason: reason || undefined });
  }
  return out.sort((a, b) => a.dueAt - b.dueAt);
}

/** "Full blood count (FBC) due in 3 h" / "INR overdue by 5 h". */
export function pendingText(p: PendingRepeat, now: Date = new Date()): string {
  const diff = p.dueAt - now.getTime();
  const span = (x: number) => { const h = Math.round(Math.abs(x) / H); return h < 48 ? `${h} h` : `${Math.round(Math.abs(x) / D)} days`; };
  return diff < 0 ? `${p.test} overdue by ${span(diff)}` : `${p.test} due in ${span(diff)}`;
}
