/**
 * Antibiotic stewardship, four checks on each running antibiotic. Ported from
 * CAREBRIDGE #305 (medications/safety/antibioticRules.ts). Pure.
 *
 *   1. Culture against the drug: the newest culture report of the last 30
 *      days, read from the stored results (rows such as "Organism",
 *      "Sensitive to", "Resistant to", or report text) with the clinician
 *      assistant's microbiology parser (organisms, sensitivities, MRSA / ESBL
 *      markers). A drug the organism is resistant to is red; intermediate is
 *      amber; a drug the lab did not test is a note. Each names the sensitive
 *      options in the formulary.
 *   2. IV to oral: on IV for 48 hours or more, with a temperature below 37.8
 *      in every reading of the last 24 hours (at least two readings) and the
 *      WBC or CRP falling (none rising), and no deep infection that needs IV
 *      (bone, endocarditis, necrotising infection, meningitis, septic
 *      arthritis): amber, "consider switching to oral". At 72 hours with the
 *      criteria not known (no temperatures, no repeat WBC/CRP) a note says what
 *      is missing; with a deep infection a note says IV continues.
 *   3. Stop or review date: every antibiotic has one. A readable course
 *      (duration) is its stop date; otherwise the doctor records the
 *      indication and a review date (default by indication, editable). A
 *      review date that has passed is overdue (the ward round shows it).
 *   4. Surgical prophylaxis still running after 24 hours: amber unless a
 *      reason is given.
 *
 * Where it is kept: the prescriptions table has no column for a review date,
 * so the review date, indication and reason are a short tag at the end of the
 * prescription's instructions ("[Abx review 2027-01-05 · cellulitis]",
 * "[Abx reason: …]"), readable on a printout and read back here. No schema
 * change. Never a refusal: every finding is shown, nothing stops a save.
 * No doses are suggested (children: BNF for Children wording).
 *
 * Rules as confirmed for CAREBRIDGE on 30 Dec 2026, awaiting UNTH consultant
 * confirmation (ABX_STEWARDSHIP_UNTH_CONFIRMED).
 */
import { lookupAntibiotic as engineLookup, type AntibioticDef } from '../../services/clinicianAssistant/engine/modules/microbiologyData';
import { parseMicrobiology } from '../../services/clinicianAssistant/parse/microParser';
import type { Organism, SusceptibilityResult } from '../../services/clinicianAssistant/engine/types';
import { BNF_DRUG_DATABASE } from '../../data/bnfDrugDatabase';
import { labPoints, pointsOf, recordTime, rowsOf, type LabRecord } from '../preop/labPoints';

export { CAREBRIDGE_RULES_LABEL } from '../preop/preopChecks';

/** False until a UNTH consultant confirms the CAREBRIDGE rules for use here. */
export const ABX_STEWARDSHIP_UNTH_CONFIRMED = false;

/** CAREBRIDGE labReview BNFC line, verbatim. */
export const BNFC = 'Dose with the BNF for Children (weight-based); no adult dose is given for a child.';

export const ABX_RULES = {
  /** A culture report counts for this many days. */
  cultureDays: 30,
  /** IV to oral: prompt from this many hours on IV… */
  ivSwitchFromHours: 48,
  /** …and a note on missing criteria from this many hours. */
  ivReviewHours: 72,
  /** Afebrile: every temperature below this (°C) in the last N hours, at least two readings. */
  afebrileBelow: 37.8,
  afebrileHours: 24,
  afebrileMinReadings: 2,
  /** WBC / CRP compared with a result up to this many days earlier. */
  markerDays: 7,
  /** Surgical prophylaxis: no longer than this many hours. */
  prophylaxisHours: 24,
} as const;

const H = 3_600_000;
const D = 24 * H;
const dateText = (t: number) => new Date(t).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
const ms = (v: unknown) => { if (v == null || v === '') return NaN; const t = v instanceof Date ? v.getTime() : new Date(String(v)).getTime(); return Number.isFinite(t) ? t : NaN; };

// ── Indications and their default review ────────────────────────────────────

export interface AbxIndication { key: string; label: string; /** Default review / stop, in days from the start. */ days: number; note: string }

/** Default course by indication (CAREBRIDGE, from NICE / BSAC / IDSA / BOAST guidance). The doctor can change the date. */
export const ABX_INDICATIONS: AbxIndication[] = [
  { key: 'surgical_prophylaxis', label: 'Surgical prophylaxis', days: 1, note: 'A single dose, or no longer than 24 hours.' },
  { key: 'cellulitis', label: 'Cellulitis', days: 5, note: '5–7 days; review at 5 days.' },
  { key: 'abscess', label: 'Abscess (drained)', days: 5, note: '5 days after drainage if antibiotics are needed at all.' },
  { key: 'wound_infection', label: 'Wound / surgical site infection', days: 7, note: '5–7 days; review with the culture.' },
  { key: 'dfu_soft_tissue', label: 'Diabetic foot infection (soft tissue)', days: 14, note: '1–2 weeks; review weekly.' },
  { key: 'osteomyelitis', label: 'Osteomyelitis', days: 42, note: '6 weeks (shorter after the infected bone is removed).' },
  { key: 'septic_arthritis', label: 'Septic arthritis', days: 28, note: '4–6 weeks.' },
  { key: 'open_fracture', label: 'Open fracture', days: 3, note: 'Until 72 hours after the injury or 24 hours after the wound is closed, whichever is sooner.' },
  { key: 'necrotising', label: 'Necrotising soft tissue infection', days: 7, note: 'Review daily; stop about 48 hours after the last debridement once improving.' },
  { key: 'burn_infection', label: 'Burn wound infection', days: 7, note: '5–7 days; review with the culture.' },
  { key: 'pneumonia', label: 'Pneumonia', days: 5, note: '5 days, then review.' },
  { key: 'uti_lower', label: 'Urinary infection (lower)', days: 3, note: '3 days in women, 7 days in men.' },
  { key: 'pyelonephritis', label: 'Kidney infection', days: 7, note: '7 days (14 for some agents).' },
  { key: 'sepsis_unknown', label: 'Sepsis, source not yet known', days: 2, note: 'Review at 48 hours with the cultures.' },
  { key: 'other', label: 'Other (set the date)', days: 7, note: 'Set the review date yourself.' },
];
export const ABX_INDICATION_BY_KEY: Record<string, AbxIndication> = Object.fromEntries(ABX_INDICATIONS.map(i => [i.key, i]));

/** The default review date for an indication, from the start of the course. */
export function defaultReviewAt(indication: string, startedAt: Date): Date {
  const days = ABX_INDICATION_BY_KEY[indication]?.days ?? 7;
  return new Date(startedAt.getTime() + days * D);
}

// ── Which medicines are antibiotics ────────────────────────────────────────

/** Brand names in local use that the engine's synonyms do not hold. */
const LOCAL_BRANDS: Array<[RegExp, string]> = [
  // Ampiclox (ampicillin + cloxacillin): read as its anti-staphylococcal part.
  [/\bampiclox\b/i, 'flucloxacillin'],
  [/\brocephin\b|\bepicephin\b/i, 'ceftriaxone'],
  [/\bflagyl\b/i, 'metronidazole'],
  [/\bzinnat\b/i, 'cefuroxime'],
  [/\btarivid\b/i, 'ofloxacin'],
  [/\bciprotab\b|\bciprobay\b/i, 'ciprofloxacin'],
  [/\bdalacin\b/i, 'clindamycin'],
  [/\bzithromax\b/i, 'azithromycin'],
  [/\bvibramycin\b/i, 'doxycycline'],
  [/\bmeronem\b/i, 'meropenem'],
  [/\bfortum\b/i, 'ceftazidime'],
  [/\bclaforan\b/i, 'cefotaxime'],
  [/\bgenticin\b/i, 'gentamicin'],
];

function lookupAntibiotic(name: string): AntibioticDef | undefined {
  const direct = engineLookup(name);
  if (direct) return direct;
  const brand = LOCAL_BRANDS.find(([re]) => re.test(name));
  return brand ? engineLookup(brand[1]) : undefined;
}

const ANTIFUNGAL = /antifungal/;
const NON_SYSTEMIC = /topical|cream|ointment|gel\b|lotion|eye|ophthal|ear\b|otic|nasal|intranasal|vaginal|pv\b|inhal|nebul|skin|wound|dressing|irrigation|mouthwash/i;

/** Systemic routes: oral, IV, IM, SC, rectal… (an empty route is read as systemic). */
export const isSystemicRoute = (route?: string) => !NON_SYSTEMIC.test(route || '');

/** The antibiotic a medicine name is (antibacterial, systemic), or undefined. */
export function antibioticOf(name?: string, route?: string): AntibioticDef | undefined {
  if (!(name || '').trim() || !isSystemicRoute(route)) return undefined;
  const def = lookupAntibiotic(name!);
  return def && !ANTIFUNGAL.test(def.className) ? def : undefined;
}

const IV_ROUTE = /intravenous|^iv\b|\biv\b/i;
export const isIvRoute = (route?: string) => IV_ROUTE.test(route || '');

const PROPHYLAXIS_TEXT = /prophyla|at induction|on induction|pre-?op(?:erative)?\s+(?:dose|antibiotic)/i;

// ── Culture reports ────────────────────────────────────────────────────────

const CULTURE_NAME = /\bmcs\b|m\/c\/s|culture|swab|sensitivit/i;
const ORGANISM_ROW = /organism|isolate|growth|culture/i;
const SENSITIVE_ROW = /sensitive|susceptib/i;
const RESISTANT_ROW = /resistant/i;
const INTERMEDIATE_ROW = /intermediate/i;
const MICRO_ROW = /gram|microscopy/i;

export interface CultureFact {
  recordId: string;
  at: number;
  specimen: string;
  organisms: Organism[];
  noGrowth: boolean;
}

/** One stored result as report text the parser reads ("Organism: …", "Sensitive to: …"). */
function cultureText(rec: LabRecord): { text: string; at: number } | null {
  const recName = `${rec.test_name ?? ''} ${rec.test_type ?? ''}`;
  const isCulture = CULTURE_NAME.test(recName) || /microbiolog/i.test(String(rec.test_type ?? ''));
  const lines: string[] = [];
  let at = -Infinity;
  for (const r of rowsOf(rec.results)) {
    const label = String(r.test_name ?? r.name ?? r.parameter ?? '');
    const value = String(r.result_value ?? r.value ?? r.result ?? '').trim();
    const comment = String(r.comments ?? r.comment ?? '').trim();
    if (!value && !comment) continue;
    const t = ms(r.result_date ?? r.resultDate);
    let line: string | null = null;
    if (!value) line = null;
    else if (SENSITIVE_ROW.test(label)) line = `Sensitive to: ${value}`;
    else if (RESISTANT_ROW.test(label)) line = `Resistant to: ${value}`;
    else if (INTERMEDIATE_ROW.test(label)) line = `Intermediate: ${value}`;
    else if (MICRO_ROW.test(label)) line = `Gram stain: ${value}`;
    else if (ORGANISM_ROW.test(label) || (isCulture && CULTURE_NAME.test(label))) line = `Culture: ${value}`;
    else if (isCulture) line = `${label}: ${value}`;
    if (line) lines.push(line);
    if (comment && (isCulture || CULTURE_NAME.test(label))) lines.push(comment);
    if ((line || comment) && Number.isFinite(t)) at = Math.max(at, t);
  }
  const reportText = String(rec.ocr_text ?? '').trim();
  if (isCulture && reportText) lines.push(reportText);
  if (!lines.length) return null;
  if (!Number.isFinite(at)) {
    const fallback = recordTime(rec);
    if (!Number.isFinite(fallback)) return null;
    at = fallback;
  }
  const head = isCulture ? `${rec.test_name || rec.test_type || 'Culture'}` : '';
  // A report typed on one line ("… Sensitive to: x, y. Resistant to: z.") is split so each list is read.
  const text = [head, ...lines, rec.interpretation ?? ''].filter(Boolean).join('\n')
    .replace(/[.;,]?\s+(?=(?:sensitive to|susceptible to|resistant to|intermediate)\s*:)/gi, '\n');
  return { text, at };
}

/** The newest culture report (with an organism or no growth) of the window. */
export function latestCulture(records: LabRecord[], now: Date, days: number = ABX_RULES.cultureDays): CultureFact | undefined {
  const since = now.getTime() - days * D;
  let best: CultureFact | undefined;
  for (const rec of records ?? []) {
    const c = cultureText(rec);
    if (!c || c.at < since || c.at > now.getTime() + H) continue;
    const report = parseMicrobiology(c.text);
    if (!report || (!report.organisms.length && !report.noGrowth)) continue;
    if (!best || c.at > best.at) best = { recordId: String(rec.id ?? ''), at: c.at, specimen: report.specimen, organisms: report.organisms, noGrowth: report.noGrowth };
  }
  return best;
}

// ── Facts about the patient ────────────────────────────────────────────────

export interface MarkerTrend { key: 'crp' | 'wbc'; from: number; to: number; at: number; recordId: string; falling: boolean; rising: boolean }

export interface AbxFacts {
  now: number;
  child: boolean;
  culture?: CultureFact;
  /** Temperatures of the last 24 hours: null when fewer than two readings. */
  afebrile: { ok: boolean; readings: number; max: number } | null;
  markers: MarkerTrend[];
  /** A deep infection named in the record (IV continues): the term found. */
  deepInfection?: string;
}

export interface AbxFactsInput {
  labRecords: LabRecord[];
  temperatures: Array<{ at: number; value: number }>;
  /** Conditions, admission diagnosis, problems: free text searched for a deep infection. */
  recordText?: string;
  ageYears?: number | null;
  sex?: 'male' | 'female' | null;
}

const DEEP_INFECTION: Array<[RegExp, string]> = [
  [/osteomyel|bone infection|infected (?:bone|metalwork|implant|prosthes)/i, 'bone infection'],
  [/endocardit/i, 'endocarditis'],
  [/necroti[sz]ing|fournier|gas gangrene/i, 'necrotising infection'],
  [/meningit|brain abscess/i, 'meningitis'],
  [/septic arthritis/i, 'septic arthritis'],
];

export function abxFacts(input: AbxFactsInput, now: Date = new Date()): AbxFacts {
  const t0 = now.getTime();
  const child = input.ageYears == null || input.ageYears < 18;
  const out: AbxFacts = { now: t0, child, afebrile: null, markers: [] };
  out.culture = latestCulture(input.labRecords, now);

  const temps = (input.temperatures ?? []).filter(x => Number.isFinite(x.value) && x.value > 30 && x.value < 45 && x.at <= t0 + H && x.at >= t0 - ABX_RULES.afebrileHours * H);
  if (temps.length >= ABX_RULES.afebrileMinReadings) {
    const max = Math.max(...temps.map(x => x.value));
    out.afebrile = { ok: max < ABX_RULES.afebrileBelow, readings: temps.length, max };
  }

  if (input.labRecords?.length) {
    const points = labPoints(input.labRecords, { age: input.ageYears == null ? null : Math.floor(input.ageYears), sex: input.sex ?? null });
    for (const key of ['crp', 'wbc'] as const) {
      const pts = pointsOf(points, key).filter(p => p.t <= t0 + H);
      const last = pts[pts.length - 1];
      if (!last || last.t < t0 - ABX_RULES.markerDays * D) continue;
      const prev = [...pts].reverse().find(p => p.t < last.t && last.t - p.t <= ABX_RULES.markerDays * D && p.recordId !== last.recordId);
      if (!prev) continue;
      out.markers.push({ key, from: prev.value, to: last.value, at: last.t, recordId: last.recordId, falling: last.value < prev.value, rising: last.value > prev.value });
    }
  }

  const text = input.recordText ?? '';
  out.deepInfection = DEEP_INFECTION.find(([re]) => re.test(text))?.[1];
  return out;
}

// ── Sensitive options in the formulary ─────────────────────────────────────

const FORMULARY = BNF_DRUG_DATABASE.filter(d => String(d.category).startsWith('Antibiotics'));

/** Formulary antibiotics the organism is sensitive to (by the lab's result), optionally only those with an oral form. */
export function sensitiveOptions(org: Organism, opts: { oralOnly?: boolean } = {}): string[] {
  const sensitiveKeys = new Set(org.susceptibilities.filter(s => s.result === 'S').map(s => s.key));
  if (!sensitiveKeys.size) return [];
  const names: string[] = [];
  for (const d of FORMULARY) {
    const def = lookupAntibiotic(d.genericName) ?? d.brandNames.map(b => lookupAntibiotic(b)).find(Boolean);
    if (!def || !sensitiveKeys.has(def.key)) continue;
    if (opts.oralOnly && !d.formulations.some(f => f.route === 'oral')) continue;
    if (!names.some(n => n.toLowerCase() === d.genericName.toLowerCase())) names.push(d.genericName);
  }
  // Nothing in the formulary: the lab's own sensitive list.
  if (!names.length && !opts.oralOnly) return org.susceptibilities.filter(s => s.result === 'S').map(s => s.antibiotic);
  return names;
}

const BETA_LACTAM = new Set(['penicillin', 'beta-lactam/beta-lactamase inhibitor', 'cephalosporin', 'carbapenem', 'monobactam']);

/** How the organism reads against the drug: the lab's result, else an intrinsic rule (MRSA, ESBL), else not tested. */
function organismVsDrug(org: Organism, def: AntibioticDef): { result: SusceptibilityResult | 'untested'; why: string } {
  const tested = org.susceptibilities.find(s => s.key === def.key);
  if (tested && tested.result !== 'unknown') return { result: tested.result, why: tested.result === 'R' ? 'resistant' : tested.result === 'I' ? 'intermediate' : 'sensitive' };
  const markers = org.resistanceMarkers.map(m => m.toUpperCase());
  if ((org.key === 'mrsa' || markers.includes('MRSA')) && BETA_LACTAM.has(def.className)) return { result: 'R', why: 'resistant (MRSA: resistant to beta-lactams)' };
  if (markers.includes('ESBL') && (def.className === 'penicillin' || def.className === 'cephalosporin' || (def.className === 'beta-lactam/beta-lactamase inhibitor' && def.key !== 'piperacillin-tazobactam'))) {
    return { result: 'R', why: 'resistant (ESBL)' };
  }
  return { result: 'untested', why: 'not tested' };
}

// ── The rules ───────────────────────────────────────────────────────────────

export type AbxSeverity = 'major' | 'caution' | 'info';

export interface AbxFlag {
  /** Stable per rule, result and line: `abx-<rule>:<ref>|<lineId>`. */
  id: string;
  rule: 'culture' | 'iv' | 'prophylaxis';
  severity: AbxSeverity;
  message: string;
  action?: string;
  lineId: string;
}

export interface AbxLine {
  /** The prescription id the flag points at. */
  lineId: string;
  name: string;
  route?: string;
  frequency?: string;
  instructions?: string;
  duration?: string;
  /** When the course started. */
  startedAt: Date;
  /** The indication recorded with the review date. */
  indication?: string;
  /** The prescriber's recorded reason to continue (e.g. prophylaxis beyond 24 h). */
  reason?: string;
}

const flagId = (rule: string, ref: string, lineId: string) => `abx-${rule}:${ref}|${lineId}`;
const ORDER: Record<AbxSeverity, number> = { major: 0, caution: 1, info: 2 };

export const isProphylaxis = (l: Pick<AbxLine, 'indication' | 'instructions' | 'duration'>) =>
  l.indication === 'surgical_prophylaxis' || PROPHYLAXIS_TEXT.test(`${stripAbxTags(l.instructions ?? '')} ${l.duration ?? ''}`);

const isStatFreq = (f?: string) => /\bstat\b|once only|single dose/i.test(f || '');

/** The stewardship warnings for these medicines, red first. */
export function abxFlags(lines: AbxLine[], f: AbxFacts): AbxFlag[] {
  const out: AbxFlag[] = [];
  const push = (l: AbxLine, rule: AbxFlag['rule'], sub: string, ref: string, severity: AbxSeverity, message: string, action?: string) =>
    out.push({ id: flagId(sub, ref, l.lineId), rule, severity, message, ...(action ? { action } : {}), lineId: l.lineId });

  for (const l of lines) {
    const def = antibioticOf(l.name, l.route);
    if (!def) continue;
    const name = l.name.trim();
    const hours = (f.now - l.startedAt.getTime()) / H;

    // 1. Culture against the drug.
    const c = f.culture;
    if (c && c.organisms.length) {
      const when = `${c.specimen} ${dateText(c.at)}`;
      for (const org of c.organisms) {
        const v = organismVsDrug(org, def);
        const options = sensitiveOptions(org);
        const optText = options.length ? ` Sensitive options in the formulary: ${options.slice(0, 6).join(', ')}.` : ' No sensitive option was reported: discuss with the laboratory.';
        if (v.result === 'R') {
          push(l, 'culture', `r-${org.key}`, c.recordId, 'major', `${name}: ${when} grew ${org.name}, ${v.why} to ${def.name}. Change to an antibiotic it is sensitive to.${optText}`,
            f.child ? `Choose and dose the new antibiotic for the child's weight. ${BNFC}` : undefined);
        } else if (v.result === 'I') {
          push(l, 'culture', `i-${org.key}`, c.recordId, 'caution', `${name}: ${when} grew ${org.name}, intermediate to ${def.name} (works only at high exposure).${optText}`);
        } else if (v.result === 'untested' && org.susceptibilities.length) {
          push(l, 'culture', `u-${org.key}`, c.recordId, 'info', `${name}: ${when} grew ${org.name}; ${def.name} was not tested. Check it covers the organism.${optText}`);
        }
      }
    }

    // 4. Surgical prophylaxis beyond 24 hours (amber unless a reason is given).
    if (isProphylaxis(l) && !isStatFreq(l.frequency) && hours > ABX_RULES.prophylaxisHours) {
      if (l.reason) {
        push(l, 'prophylaxis', 'prophylaxis', 'h24', 'info',
          `${name}: surgical prophylaxis running for ${Math.floor(hours)} hours, continued with a reason: ${l.reason}.`);
      } else {
        push(l, 'prophylaxis', 'prophylaxis', 'h24', 'caution',
          `${name}: surgical prophylaxis running for ${Math.floor(hours)} hours (more than ${ABX_RULES.prophylaxisHours}). Stop it unless there is an infection to treat.`,
          'Stop it, or continue with the reason (the infection being treated).');
      }
    }

    // 2. IV to oral.
    if (isIvRoute(l.route) && !isProphylaxis(l) && hours >= ABX_RULES.ivSwitchFromHours) {
      const days = Math.floor(hours / 24);
      const onIv = `${name}: on IV for ${days} day${days === 1 ? '' : 's'}`;
      if (f.deepInfection) {
        if (hours >= ABX_RULES.ivReviewHours) push(l, 'iv', 'iv-deep', 'iv', 'info', `${onIv}. IV continues for ${f.deepInfection}; switch to oral only on specialist advice.`);
        continue;
      }
      const rising = f.markers.some(m => m.rising);
      const falling = f.markers.some(m => m.falling) && !rising;
      const missing: string[] = [];
      if (!f.afebrile) missing.push(`temperatures of the last ${ABX_RULES.afebrileHours} hours (at least two)`);
      if (!f.markers.length) missing.push('a repeat WBC or CRP');
      if (f.afebrile?.ok && falling) {
        const markers = f.markers.map(m => `${m.key.toUpperCase()} ${m.from} → ${m.to}`).join(', ');
        const oral = c?.organisms.length ? c.organisms.flatMap(o => sensitiveOptions(o, { oralOnly: true })) : [];
        const oralText = oral.length ? ` Oral options the culture is sensitive to: ${[...new Set(oral)].slice(0, 5).join(', ')}.` : ' Use the usual oral step-down for this infection.';
        push(l, 'iv', 'iv-switch', f.markers[0]?.recordId ?? 'iv', 'caution',
          `${onIv}. Criteria met: no fever for ${ABX_RULES.afebrileHours} hours (highest ${f.afebrile.max} °C) and ${markers}. Consider switching to oral.${oralText}`,
          `Before switching, check the patient is improving and can eat and absorb (not vomiting, gut working).${f.child ? ` ${BNFC}` : ''}`);
      } else if (hours >= ABX_RULES.ivReviewHours && missing.length) {
        push(l, 'iv', 'iv-review', 'iv', 'info', `${onIv}: review the switch to oral. Not yet known: ${missing.join(' and ')}.`);
      }
    }
  }
  return out.sort((a, b) => ORDER[a.severity] - ORDER[b.severity]);
}

// ── Where the review date and reason are kept: a tag in the instructions ────

export interface AbxTags { reviewAt?: string; indication?: string; reason?: string }

const REVIEW_TAG = /\s*\[Abx review (\d{4}-\d{2}-\d{2})(?:\s*·\s*([a-z_]+))?\]/i;
const REASON_TAG = /\s*\[Abx reason:\s*([^\]]*)\]/i;

/** The review date (YYYY-MM-DD, due at the end of that day), indication and reason kept on a prescription. */
export function readAbxTags(instructions?: string | null): AbxTags {
  const s = String(instructions ?? '');
  const r = REVIEW_TAG.exec(s);
  const why = REASON_TAG.exec(s);
  return {
    ...(r ? { reviewAt: r[1] } : {}),
    ...(r?.[2] ? { indication: r[2].toLowerCase() } : {}),
    ...(why && why[1].trim() ? { reason: why[1].trim() } : {}),
  };
}

/** The instructions without the stewardship tags (for display). */
export const stripAbxTags = (instructions?: string | null) =>
  String(instructions ?? '').replace(new RegExp(REVIEW_TAG.source, 'gi'), '').replace(new RegExp(REASON_TAG.source, 'gi'), '').trim();

/** The instructions with these tags set (others kept); an empty value removes its tag. */
export function writeAbxTags(instructions: string | null | undefined, next: AbxTags): string {
  const cur = readAbxTags(instructions);
  const merged: AbxTags = { ...cur, ...next };
  const base = stripAbxTags(instructions);
  const parts = [base];
  if (merged.reviewAt && /^\d{4}-\d{2}-\d{2}$/.test(merged.reviewAt)) parts.push(`[Abx review ${merged.reviewAt}${merged.indication ? ` · ${merged.indication}` : ''}]`);
  // Square brackets would end the tag early.
  const reason = (merged.reason ?? '').replace(/[[\]]/g, '').trim();
  if (reason) parts.push(`[Abx reason: ${reason}]`);
  return parts.filter(Boolean).join(' ');
}

// ── Stop / review date ─────────────────────────────────────────────────────

/** The course length a duration names ("5 days", "7/7", "2 weeks", "1/52", "stat"), in days; null when unreadable. */
export function courseDays(duration?: string | null, frequency?: string | null): number | null {
  const s = String(duration ?? '').toLowerCase();
  if (isStatFreq(s) || isStatFreq(frequency ?? '')) return 0;
  let m = /(\d+(?:\.\d+)?)\s*\/\s*7\b/.exec(s) ?? /(\d+(?:\.\d+)?)\s*(?:d|day|days)\b/.exec(s);
  if (m) return Number(m[1]);
  m = /(\d+(?:\.\d+)?)\s*\/\s*52\b/.exec(s) ?? /(\d+(?:\.\d+)?)\s*(?:w|wk|wks|week|weeks)\b/.exec(s);
  if (m) return Number(m[1]) * 7;
  m = /(\d+(?:\.\d+)?)\s*\/\s*12\b/.exec(s) ?? /(\d+(?:\.\d+)?)\s*(?:month|months)\b/.exec(s);
  if (m) return Number(m[1]) * 30;
  m = /(\d+(?:\.\d+)?)\s*(?:h|hr|hrs|hour|hours)\b/.exec(s);
  if (m) return Number(m[1]) / 24;
  return null;
}

export type AbxReviewState =
  | { state: 'course'; at: Date }
  | { state: 'set'; at: Date; indication?: string }
  | { state: 'overdue'; at: Date; indication?: string }
  | { state: 'missing' };

/** End of the given day (local), when a review date is due. */
const endOfDay = (ymd: string) => new Date(`${ymd}T23:59:00`);

/**
 * A running antibiotic's stop or review date: the recorded review date
 * (overdue once passed); else the course end when its duration is readable;
 * else missing.
 */
export function abxReviewState(l: { courseAssumed: boolean; courseEndsAt: Date; reviewAt?: string; indication?: string }, now: Date): AbxReviewState {
  if (l.reviewAt) {
    const at = /^\d{4}-\d{2}-\d{2}$/.test(l.reviewAt) ? endOfDay(l.reviewAt) : new Date(l.reviewAt);
    if (!Number.isNaN(at.getTime())) return at.getTime() < now.getTime() ? { state: 'overdue', at, indication: l.indication } : { state: 'set', at, indication: l.indication };
  }
  if (!l.courseAssumed) return { state: 'course', at: l.courseEndsAt };
  return { state: 'missing' };
}

export const reviewStateText = (s: AbxReviewState, fmt: (d: Date) => string) =>
  s.state === 'course' ? `Course ends ${fmt(s.at)}`
    : s.state === 'set' ? `Review by ${fmt(s.at)}${s.indication ? ` (${ABX_INDICATION_BY_KEY[s.indication]?.label ?? s.indication})` : ''}`
      : s.state === 'overdue' ? `Antibiotic review overdue (was due ${fmt(s.at)})`
        : 'No stop or review date';

// ── Prescriptions as antibiotic lines ──────────────────────────────────────

/** A prescriptions row as the API returns it. */
export interface RxRow {
  id?: string | number;
  patient_id?: string | number;
  medication_name?: string;
  dosage?: string;
  frequency?: string;
  duration?: string;
  route?: string;
  instructions?: string;
  status?: string;
  prescribed_at?: string | Date | null;
  created_at?: string | Date | null;
}

export interface AbxRxLine extends AbxLine {
  patientId: string;
  row: RxRow;
  held: boolean;
  stat: boolean;
  courseAssumed: boolean;
  courseEndsAt: Date;
  reviewAt?: string;
}

const RUNNING = (s?: string) => !s || /^(active|ongoing|current|running|held|on[_ ]hold)$/i.test(s.trim());

/** The patient's running systemic antibiotics, as stewardship lines. */
export function abxLinesOf(rows: RxRow[], now: Date = new Date()): AbxRxLine[] {
  const out: AbxRxLine[] = [];
  for (const r of rows ?? []) {
    const name = String(r.medication_name ?? '').trim();
    if (!name || !RUNNING(r.status) || !antibioticOf(name, r.route)) continue;
    const t = ms(r.prescribed_at ?? r.created_at);
    const startedAt = new Date(Number.isFinite(t) ? t : now.getTime());
    const tags = readAbxTags(r.instructions);
    const days = courseDays(r.duration, r.frequency);
    const stat = isStatFreq(r.frequency) || isStatFreq(r.duration);
    out.push({
      lineId: String(r.id ?? name), patientId: String(r.patient_id ?? ''), row: r,
      name, route: r.route, frequency: r.frequency, instructions: r.instructions, duration: r.duration,
      startedAt, indication: tags.indication, reason: tags.reason, reviewAt: tags.reviewAt,
      held: /^(held|on[_ ]hold)$/i.test(String(r.status ?? '')) || /\b(withheld|on hold)\b/i.test(stripAbxTags(r.instructions)),
      stat,
      courseAssumed: days == null,
      courseEndsAt: new Date(startedAt.getTime() + (days ?? 0) * D),
    });
  }
  return out;
}

/** A course that has run out (and has no later review date) is finished, not running. */
export const isCourseOver = (l: AbxRxLine, now: Date) =>
  !l.courseAssumed && !l.reviewAt && l.courseEndsAt.getTime() < now.getTime();

// ── The ward round ─────────────────────────────────────────────────────────

export interface AbxWardItem { patientId: string; name: string; kind: 'overdue' | 'prophylaxis'; text: string }

/** Pure: the ward round's antibiotic items for these lines (overdue reviews, prophylaxis beyond 24 hours). */
export function abxWardItems(lines: AbxRxLine[], now: Date): AbxWardItem[] {
  const out: AbxWardItem[] = [];
  for (const l of lines) {
    if (l.held || isCourseOver(l, now)) continue;
    const s = abxReviewState(l, now);
    if (s.state === 'overdue') out.push({ patientId: l.patientId, name: l.name, kind: 'overdue', text: `${l.name}: review overdue` });
    const hours = (now.getTime() - l.startedAt.getTime()) / H;
    if (!l.stat && !l.reason && isProphylaxis(l) && hours > ABX_RULES.prophylaxisHours) {
      out.push({ patientId: l.patientId, name: l.name, kind: 'prophylaxis', text: `${l.name}: prophylaxis > ${ABX_RULES.prophylaxisHours} h` });
    }
  }
  return out;
}
