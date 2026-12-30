/**
 * Review of a scanned result: full blood count, electrolytes/urea/creatinine,
 * and (labReviewPanels.ts) liver function and serum proteins, clotting,
 * glucose and HbA1c, calcium/magnesium/phosphate, blood gases and the
 * inflammatory markers.
 *
 * The owner's rule: every result is measured against the MIDDLE of its normal
 * range. A value below the range has a deficit to that midpoint, which is
 * calculated and turned into a correction. A value above the range has an
 * excess, which is turned into the measures to bring it down. The full blood
 * count is interpreted as a whole and given planned actions.
 *
 * Built on the existing laboratory engine, not beside it:
 *  - test names and units → canonical analytes: clinicianAssistant/analyteMapping
 *    and engine/units (one synonym dictionary, one unit table);
 *  - per-result findings, grading and the drug preparations, rates and hard
 *    limits for potassium and sodium: engine.analyse() and its correction plans;
 *  - total body water, CKD-EPI 2021, bicarbonate deficit and Adrogué–Madias:
 *    the engine and critical-care calculations.
 * New here: the midpoint targets, the deficit and excess arithmetic against
 * them, and the combined blood count and renal pattern with planned actions.
 *
 * DRAFT clinical content: the wording, thresholds and doses await consultant
 * sign-off. Decision support only; the prescriber decides.
 */
import { matchAnalyte, toAnalyte } from '../../services/clinicianAssistant/analyteMapping';
import { analyse as engineAnalyse } from '../../services/clinicianAssistant/engine/analyse';
import { emptyExtraction } from '../../services/clinicianAssistant/engine/context';
import { totalBodyWater } from '../../services/clinicianAssistant/engine/modules/electrolytes';
import { ckdEpi2021 } from '../../services/clinicianAssistant/engine/modules/renal';
import { ANALYTE_BY_KEY, refForPatient } from '../../services/clinicianAssistant/engine/referenceRanges';
import type { CorrectionPlan } from '../../services/clinicianAssistant/engine/replacement';
import { emptyPatient, severityRank, type Analyte, type Finding, type PatientContext } from '../../services/clinicianAssistant/engine/types';
import { toCanonical, unitRecognised, unitRuleForName } from '../../services/clinicianAssistant/engine/units';
import { adrogueMadias, bicarbonateDeficit } from '../critical/calculations';
import { reviewPanels, type PanelInterpretation } from './labReviewPanels';
import { dp, f, ok, r10, rd } from './labReviewUtil';

export type { PanelInterpretation } from './labReviewPanels';

/** Owner confirmed every panel's targets, thresholds and doses on 30 Dec 2026. */
export const LAB_REVIEW_DRAFT = false;

export interface LabRow {
  test_name?: string; name?: string;
  result_value?: unknown; result?: unknown; value?: unknown;
  unit?: string; reference_range?: string; normal_range?: string;
}

export interface ReviewPatient {
  age: number | null;
  sex: 'male' | 'female' | null;
  weightKg: number | null;
  knownCKD?: boolean;
}

export type Status = 'low' | 'high' | 'normal' | 'unknown';

export interface ReviewedValue {
  /** Engine key, or `<key>%` for a differential percentage; null if not recognised. */
  key: string | null;
  name: string;
  label: string;
  /** As printed on the report. */
  printed: string;
  /** Canonical value (null when unreadable or implausible). */
  value: number | null;
  unit: string;
  low: number | null;
  high: number | null;
  /** Midpoint of the normal range — the target. Null for a one-sided range. */
  target: number | null;
  /** value − target. */
  gap: number | null;
  status: Status;
  rangeSource: 'report' | 'built-in' | 'none';
  /** Which panel the table groups it under. */
  panel: PanelKey;
  note?: string;
}

export type PanelKey = 'fbc' | 'eucr' | 'liver' | 'proteins' | 'clotting' | 'glucose' | 'minerals' | 'gas' | 'inflammation' | 'other';
export const PANEL_TITLE: Record<PanelKey, string> = {
  fbc: 'Full blood count', eucr: 'Electrolytes, urea and creatinine', liver: 'Liver function', proteins: 'Serum proteins',
  clotting: 'Clotting profile', glucose: 'Glucose and HbA1c', minerals: 'Calcium, magnesium and phosphate',
  gas: 'Blood gas', inflammation: 'Inflammatory markers', other: 'Other',
};
const PANEL_KEYS: Record<Exclude<PanelKey, 'other'>, string[]> = {
  fbc: ['hb', 'hct', 'rbc', 'mcv', 'mch', 'mchc', 'rdw', 'rdw_sd', 'wbc', 'plt', 'neut', 'lymph', 'mono', 'eos', 'baso', 'neut%', 'lymph%', 'mono%', 'eos%', 'baso%', 'mpv', 'pdw', 'pct', 'retic'],
  eucr: ['na', 'k', 'cl', 'hco3', 'urea', 'creatinine', 'egfr', 'uricAcid', 'osmolality'],
  liver: ['alt', 'ast', 'alp', 'ggt', 'bilirubinTotal', 'bilirubinDirect', 'bili_indirect'],
  proteins: ['albumin', 'totalProtein', 'globulin', 'ag_ratio'],
  clotting: ['pt', 'inr', 'aptt', 'apttRatio', 'tt', 'fibrinogen', 'ddimer', 'antixa', 'bleedingTime', 'clottingTime'],
  glucose: ['glucose', 'hba1c'],
  minerals: ['calcium', 'calcium_corr', 'ionisedCalcium', 'magnesium', 'phosphate'],
  gas: ['ph', 'paco2', 'pao2', 'baseExcess', 'lactate', 'sao2', 'fio2', 'cohb', 'methb'],
  inflammation: ['crp', 'esr', 'procalcitonin', 'ferritin', 'iron', 'tsat', 'b12', 'folate'],
};
const PANEL_OF: Record<string, PanelKey> = Object.fromEntries(
  (Object.entries(PANEL_KEYS) as [PanelKey, string[]][]).flatMap(([p, keys]) => keys.map(key => [key, p])),
);
const panelOf = (key: string | null): PanelKey => (key && PANEL_OF[key]) || 'other';

export interface Correction {
  key: string;
  kind: 'deficit' | 'excess';
  urgency: 'emergency' | 'urgent' | 'routine';
  title: string;
  measured: string;
  target: string;
  /** The calculation, shown with its numbers. */
  calculation: string[];
  /** What to give or do, in order. */
  plan: string[];
  limits: string[];
  monitoring: string[];
  /** The engine's own preparation-by-preparation plan, where it has one. */
  engine?: CorrectionPlan;
}

export interface Interpretation { pattern: string[]; actions: string[] }

export interface LabReview {
  values: ReviewedValue[];
  corrections: Correction[];
  fbc: Interpretation | null;
  renal: Interpretation | null;
  /** Liver, proteins, clotting, glucose, minerals, gas, inflammation. */
  panels: PanelInterpretation[];
  alerts: string[];
  checks: string[];
  findings: Finding[];
  hasFbc: boolean;
  hasEucr: boolean;
}

// ─────────────────────────────── helpers ───────────────────────────────


/** "4.5 - 17.0", "11—16", "< 40", "> 90" → bounds (exported for tests). */
export function parseRange(text: string | undefined): { low?: number; high?: number } | null {
  const t = String(text || '').replace(/[—–]/g, '-');
  const pair = /(\d+(?:\.\d+)?)\s*(?:-|to)\s*(\d+(?:\.\d+)?)/i.exec(t);
  if (pair) {
    const low = Number(pair[1]), high = Number(pair[2]);
    return high > low ? { low, high } : null;
  }
  const up = /[<≤]\s*(\d+(?:\.\d+)?)/.exec(t);
  if (up) return { high: Number(up[1]) };
  const lo = /[>≥]\s*(\d+(?:\.\d+)?)/.exec(t);
  if (lo) return { low: Number(lo[1]) };
  return null;
}

/** Differential percentages — named here because "NEU%" and "BAS%" are not engine synonyms. */
const DIFF: { key: string; re: RegExp; label: string }[] = [
  { key: 'neut', re: /^(neu|neut|neutro|gra|polys?)/i, label: 'Neutrophils' },
  { key: 'lymph', re: /^lym/i, label: 'Lymphocytes' },
  { key: 'mono', re: /^mon/i, label: 'Monocytes' },
  { key: 'eos', re: /^eo/i, label: 'Eosinophils' },
  { key: 'baso', re: /^bas/i, label: 'Basophils' },
];
const DIFF_RANGE: Record<string, [number, number]> = { neut: [40, 75], lymph: [20, 45], mono: [2, 10], eos: [1, 6], baso: [0, 1] };

function diffKey(name: string, unit: string): { key: string; label: string } | null {
  const bare = name.replace(/\s*(%|pct|percent(age)?)\s*$/i, '').trim();
  const isPct = /%|pct|percent/i.test(name) || unit.trim() === '%';
  if (!isPct) return null;
  const d = DIFF.find(x => x.re.test(bare));
  return d ? { key: d.key, label: `${d.label} %` } : null;
}

const FBC_KEYS = new Set(['hb', 'hct', 'rbc', 'mcv', 'mch', 'mchc', 'rdw', 'wbc', 'plt', 'neut', 'lymph', 'mono', 'eos', 'baso', 'neut%', 'lymph%', 'mono%', 'eos%', 'baso%']);
const EUCR_KEYS = new Set(['na', 'k', 'cl', 'hco3', 'urea', 'creatinine']);

/**
 * Tests the engine has no analyte for. Read here, with their own range and
 * unit conversion, rather than added to the engine's dictionary (which the
 * report parsers share).
 */
interface LocalDef { label: string; unit: string; range: [number, number]; plausible: [number, number]; re: RegExp; convert?: (x: number, unit: string, raw: number) => number }
const LOCAL: Record<string, LocalDef> = {
  // HbA1c: % (NGSP) is canonical; mmol/mol (IFCC) converts as % = 0.0915 × mmol/mol + 2.15.
  hba1c: {
    label: 'HbA1c', unit: '%', range: [4.0, 5.6], plausible: [2.5, 20],
    re: /hba1c|\ba1c\b|glycated|glycosylated|glyco\s*hb|haemoglobin\s*a1c|hemoglobin\s*a1c/i,
    convert: (x, unit, raw) => (/mmol\s*\/\s*mol/i.test(unit) || (!unit && raw > 20) ? rd(0.0915 * x + 2.15, 1) : x),
  },
  ag_ratio: { label: 'Albumin : globulin ratio', unit: '', range: [1.0, 2.2], plausible: [0.1, 6], re: /^a\s*\/\s*g\b|albumin\s*[:/]?\s*globulin|a\s*:\s*g\s*ratio/i },
  globulin: { label: 'Globulin', unit: 'g/L', range: [20, 35], plausible: [5, 120], re: /^glob/i, convert: (x, unit) => (/g\s*\/\s*dl/i.test(unit) ? x * 10 : x) },
  bili_indirect: { label: 'Bilirubin (unconjugated)', unit: 'µmol/L', range: [0, 17], plausible: [0, 1000], re: /indirect|unconj/i, convert: (x, unit) => (/mg\s*\/\s*dl/i.test(unit) ? rd(x * 17.1, 0) : x) },
};

/** Report abbreviations the engine's synonyms miss → engine key. */
const ALIAS: [RegExp, string][] = [
  [/^(t\.?\s*bil|tbil|total\s*bil)/i, 'bilirubinTotal'],
  [/^(d\.?\s*bil|dbil|c\.?\s*bil|conj\w*\s*bil|direct\s*bil)/i, 'bilirubinDirect'],
  [/^(t\.?\s*p(rot(ein)?)?\.?|tp|total\s*prot\w*)$/i, 'totalProtein'],
  [/^alb(\.|umin)?$/i, 'albumin'],
  [/^(mg|mg\+\+|mg2\+|mag\w*)$/i, 'magnesium'],
  [/^(phos\w*|inorg\w*\s*phos\w*|po4|p04)$/i, 'phosphate'],
  [/^(fbs|fbg|fpg|f\.?b\.?s\.?|fasting\b.*(sugar|glucose)|.*sugar.*|rbg|glu|gluc)$/i, 'glucose'],
  [/^(k\.?c\.?c?\.?t\.?|kaolin)/i, 'aptt'],
  [/^(fib|fibrin\b)/i, 'fibrinogen'],
  [/^(p\.?t\.?)$/i, 'pt'],
  [/^(be|b\.e\.?|base\s*exc\w*)$/i, 'baseExcess'],
  [/^(lac|lact\w*)$/i, 'lactate'],
];
const TUMOUR_MARKER = /^ca\s*-?\s*(125|15|19|27|72|242)/i;
const URINALYSIS = /nitrite|leu[ck]ocyte|specific\s*gravity|urobilinogen|ketones?\b|\bs\.?g\.?$/i;

function localKey(name: string): string | null {
  for (const [key, d] of Object.entries(LOCAL)) if (d.re.test(name)) return key;
  return null;
}
function aliasDef(name: string) {
  const n = name.trim().replace(/\s*\(.*\)\s*$/, '');
  const hit = ALIAS.find(([re]) => re.test(n));
  return hit ? ANALYTE_BY_KEY[hit[1]] ?? null : null;
}

// ─────────────────────────── reading the rows ───────────────────────────

function readRows(rows: LabRow[], patient: PatientContext) {
  const values: ReviewedValue[] = [];
  const checks: string[] = [];
  const analytes: Analyte[] = [];

  const urinalysis = (rows || []).some(r => URINALYSIS.test(String(r?.test_name ?? r?.name ?? '')));
  for (const row of rows || []) {
    const name = String(row.test_name ?? row.name ?? '').trim();
    if (!name) continue;
    const printedValue = String(row.result_value ?? row.result ?? row.value ?? '').trim();
    const unit = String(row.unit ?? '').trim();
    const rangeText = String(row.reference_range ?? row.normal_range ?? '');
    const range = parseRange(rangeText);
    const raw = parseFloat(printedValue.replace(/[^0-9.+-]/g, ''));
    const printed = `${printedValue || '—'}${unit ? ` ${unit}` : ''}`;
    const base: ReviewedValue = { key: null, name, label: name, printed, value: null, unit, low: null, high: null, target: null, gap: null, status: 'unknown', rangeSource: 'none', panel: 'other' };

    if (TUMOUR_MARKER.test(name)) { values.push({ ...base, note: 'Tumour marker — not interpreted here.' }); continue; }

    // Tests the engine does not hold.
    const lk = localKey(name);
    if (lk) {
      const d = LOCAL[lk];
      const v: ReviewedValue = { ...base, key: lk, label: d.label, unit: d.unit, panel: panelOf(lk) };
      if (!Number.isFinite(raw)) {
        if (printedValue && !/^[-—–\s]*$/.test(printedValue)) checks.push(`${name} "${printedValue}" is not a number — check the report.`);
        values.push(v);
        continue;
      }
      const conv = (x: number) => (d.convert ? d.convert(x, unit, raw) : x);
      const value = conv(raw);
      if (value < d.plausible[0] || value > d.plausible[1]) {
        checks.push(`${name} ${printed} is outside what is physically possible — almost certainly a misread. Check the report; it is left out of every calculation.`);
        values.push({ ...v, note: 'Implausible — not used.' });
        continue;
      }
      v.value = value;
      if (range && ok(range.low) && ok(range.high)) { v.low = conv(range.low); v.high = conv(range.high); v.rangeSource = 'report'; }
      else { v.low = range?.low !== undefined ? conv(range.low) : d.range[0]; v.high = range?.high !== undefined ? conv(range.high) : d.range[1]; v.rangeSource = range ? 'report' : 'built-in'; }
      values.push(finish(v));
      continue;
    }

    // Differential percentages stay percentages; the absolute count is derived below.
    const d = diffKey(name, unit);
    if (d) {
      const v: ReviewedValue = { ...base, key: `${d.key}%`, label: d.label, unit: '%', panel: 'fbc' };
      const [bl, bh] = DIFF_RANGE[d.key];
      v.low = range?.low ?? bl; v.high = range?.high ?? bh; v.rangeSource = range ? 'report' : 'built-in';
      if (Number.isFinite(raw) && raw >= 0 && raw <= 100) v.value = raw;
      else if (printedValue && !/^[-—–\s]*$/.test(printedValue)) checks.push(`${name} "${printedValue}" could not be read as a percentage — check the report.`);
      values.push(finish(v));
      continue;
    }

    const def = matchAnalyte(name) ?? aliasDef(name);
    if (!def) { values.push({ ...base, note: 'Not a test this review interprets.' }); continue; }
    if (urinalysis && ['glucose', 'bilirubinTotal', 'ph', 'totalProtein'].includes(def.key)) { values.push({ ...base, note: 'Urine test — not interpreted here.' }); continue; }
    // A name only the aliases know is read through the engine under its own synonym.
    const engineName = matchAnalyte(name) ? name : def.synonyms[0];
    const rule = unitRuleForName(def.unitRule, name);
    // RDW-SD is in femtolitres; the engine's RDW is the percentage (RDW-CV).
    const rdwSd = def.key === 'rdw' && (/sd/i.test(name) || /fl/i.test(unit));
    const fasting = def.key === 'glucose' && /fast|fbs|fbg|fpg|f\.b\.s/i.test(name);
    const vkey = rdwSd ? 'rdw_sd' : def.key;
    const v: ReviewedValue = { ...base, key: vkey, label: rdwSd ? 'RDW-SD' : fasting ? 'Glucose (fasting)' : def.label, unit: rdwSd ? 'fL' : def.unit, panel: panelOf(vkey) };

    if (!Number.isFinite(raw)) {
      if (printedValue && !/^[-—–\s]*$/.test(printedValue)) checks.push(`${name} "${printedValue}" is not a number — check the report.`);
      values.push(v);
      continue;
    }
    if (unit && !rdwSd && !unitRecognised(rule, unit)) {
      checks.push(`${name} is in "${unit}", which this review cannot convert — it is shown but not used in the calculations.`);
      values.push({ ...v, unit });
      continue;
    }
    // pH alone is usually a urine pH; it is read as a blood gas only beside gas tensions (checked below).
    if (rdwSd) {
      v.value = raw;
      v.low = range?.low ?? 35; v.high = range?.high ?? 56; v.rangeSource = range ? 'report' : 'built-in';
      values.push(finish(v));
      continue;
    }
    const m = toAnalyte(engineName, raw, unit);
    if (!m.analyte) {
      checks.push(`${name} ${printed} is outside what is physically possible${raw < 0 ? ' (a negative value)' : ''} — almost certainly a misread or a typing slip. Check the report; it is left out of every calculation.`);
      values.push({ ...v, note: 'Implausible — not used.' });
      continue;
    }
    v.value = m.analyte.value;
    const conv = (n: number | undefined) => (ok(n) ? toCanonical(rule, n, unit).value : undefined);
    if (range) {
      v.low = conv(range.low) ?? null; v.high = conv(range.high) ?? null; v.rangeSource = 'report';
    } else if (fasting) {
      v.low = 3.9; v.high = 5.5; v.rangeSource = 'built-in';
    } else {
      const ref = refForPatient(def, patient);
      if (ref) { v.low = ref.low ?? null; v.high = ref.high ?? null; v.rangeSource = 'built-in'; }
    }
    values.push(finish(v));
    analytes.push({
      ...m.analyte,
      ...(ok(v.low) && v.rangeSource === 'report' ? { printedRefLow: v.low, refSource: 'report' as const } : {}),
      ...(ok(v.high) && v.rangeSource === 'report' ? { printedRefHigh: v.high, refSource: 'report' as const } : {}),
    });
  }

  // Absolute differential counts from the white count.
  const wbc = values.find(v => v.key === 'wbc')?.value;
  const pcts = values.filter(v => v.key?.endsWith('%') && ok(v.value));
  if (ok(wbc) && pcts.length) {
    const sum = pcts.reduce((a, v) => a + (v.value as number), 0);
    if (pcts.length >= 4 && Math.abs(sum - 100) > 3) checks.push(`The differential adds up to ${rd(sum, 1)}%, not 100% — at least one percentage was misread or not reported. Check it before relying on the absolute counts.`);
    for (const p of pcts) {
      const key = p.key!.slice(0, -1);
      const def = ANALYTE_BY_KEY[key];
      if (!def || analytes.some(a => a.key === key)) continue;
      analytes.push({ key, label: def.label, value: rd(wbc * (p.value as number) / 100, 2), unit: def.unit, rawText: `${p.name} ${p.value}% of WBC ${wbc}`, confidence: 1, edited: false });
    }
  }
  // pH without any gas tension is not treated as a blood gas (often a urine pH).
  const isGas = values.some(v => ['paco2', 'pao2', 'baseExcess'].includes(v.key ?? '') && ok(v.value));
  if (!isGas) {
    for (const v of values) if (v.key === 'ph' && ok(v.value)) {
      Object.assign(v, { value: null, status: 'unknown', target: null, gap: null, note: 'pH without PaCO₂/PaO₂ — not read as a blood gas (it may be a urine pH).' });
    }
    for (let i = analytes.length - 1; i >= 0; i--) if (analytes[i].key === 'ph') analytes.splice(i, 1);
  }

  // Derived rows: albumin-corrected calcium, globulin and the A/G ratio.
  const has = (key: string) => values.find(v => v.key === key && ok(v.value));
  const ca = has('calcium'), alb = has('albumin'), tp = has('totalProtein');
  if (ca && alb) {
    const corr = rd((ca.value as number) + 0.02 * (40 - (alb.value as number)), 2);
    values.splice(values.indexOf(ca) + 1, 0, finish({
      key: 'calcium_corr', name: 'Corrected calcium', label: 'Calcium (albumin-corrected)', printed: 'calculated', value: corr, unit: 'mmol/L',
      low: ca.low, high: ca.high, target: null, gap: null, status: 'unknown', rangeSource: ca.rangeSource, panel: 'minerals',
    }));
  }
  let glob = has('globulin');
  if (!glob && tp && alb && (tp.value as number) > (alb.value as number)) {
    glob = finish({
      key: 'globulin', name: 'Globulin', label: 'Globulin (total protein − albumin)', printed: 'calculated', value: rd((tp.value as number) - (alb.value as number), 0), unit: 'g/L',
      low: LOCAL.globulin.range[0], high: LOCAL.globulin.range[1], target: null, gap: null, status: 'unknown', rangeSource: 'built-in', panel: 'proteins',
    });
    values.splice(values.indexOf(tp) + 1, 0, glob);
  }
  if (!has('ag_ratio') && alb && glob && (glob.value as number) > 0) {
    values.splice(values.indexOf(glob) + 1, 0, finish({
      key: 'ag_ratio', name: 'A/G ratio', label: 'Albumin : globulin ratio', printed: 'calculated', value: rd((alb.value as number) / (glob.value as number), 2), unit: '',
      low: LOCAL.ag_ratio.range[0], high: LOCAL.ag_ratio.range[1], target: null, gap: null, status: 'unknown', rangeSource: 'built-in', panel: 'proteins',
    }));
  }
  return { values, checks, analytes };
}

function finish(v: ReviewedValue): ReviewedValue {
  if (!ok(v.value)) return v;
  if (ok(v.low) && ok(v.high)) {
    v.target = rd((v.low + v.high) / 2, Math.max(dp(v.key ?? ''), 1));
    v.gap = rd(v.value - v.target, 2);
  } else {
    v.note = v.note || (ok(v.high) ? `Upper limit only (< ${v.high}) — no midpoint; the aim is to stay below it.` : 'Lower limit only — no midpoint.');
  }
  v.status = ok(v.low) && v.value < v.low ? 'low' : ok(v.high) && v.value > v.high ? 'high' : (ok(v.low) || ok(v.high)) ? 'normal' : 'unknown';
  return v;
}

// ─────────────────────────────── review ───────────────────────────────

export function reviewLabRows(rows: LabRow[], who: ReviewPatient): LabReview {
  const patient: PatientContext = {
    ...emptyPatient(),
    age: who.age, sex: who.sex ?? 'unspecified', weightKg: who.weightKg, knownCKD: !!who.knownCKD,
    collectedAt: new Date().toISOString(),
  };
  const { values, checks, analytes } = readRows(rows, patient);
  const extraction = { ...emptyExtraction(), analytes };
  const engine = analytes.length ? engineAnalyse(patient, extraction, []) : null;
  const findings = (engine?.modules || [])
    .filter(m => ['fbc', 'electrolytes', 'renal', 'lft', 'coagulation', 'abg', 'inflammatory'].includes(m.module))
    .flatMap(m => m.findings)
    .sort((a, b) => severityRank(b.severity) - severityRank(a.severity));

  const get = (key: string) => values.find(v => v.key === key && ok(v.value));
  const hasFbc = values.some(v => v.key && FBC_KEYS.has(v.key));
  const hasEucr = values.some(v => v.key && EUCR_KEYS.has(v.key));

  const corrections: Correction[] = [];
  const alerts: string[] = [];
  const W = who.weightKg && who.weightKg > 0 ? who.weightKg : null;
  const tbw = W ? totalBodyWater(W, who.sex ?? 'male', who.age) : null;
  const engineFor = (id: string) => findings.find(x => x.id === id)?.correction;

  const na = get('na'), k = get('k'), cl = get('cl'), hco3 = get('hco3'), urea = get('urea'), cr = get('creatinine');

  // Anion gap — a sum that cannot be right usually means a bad sample.
  let gapSuspect = false;
  if (na && cl && hco3) {
    const ag = (na.value as number) - (cl.value as number) - (hco3.value as number);
    if (ag < 3) {
      gapSuspect = true;
      checks.push(`Anion gap = Na ${f(na.value, 'na')} − (Cl ${f(cl.value, 'cl')} + HCO₃ ${f(hco3.value, 'hco3')}) = ${rd(ag, 0)} mmol/L. A gap this low is very rarely real: suspect a sample taken from the arm with a drip running, a haemodiluted sample or a misread value. Repeat the electrolytes (from the other arm) before giving hypertonic saline — unless the patient has symptoms of severe hyponatraemia.`);
    } else if (ag > 16) {
      checks.push(`Anion gap ${rd(ag, 0)} mmol/L (raised) — look for lactate, ketones, uraemia or a toxin.`);
    }
  }

  // ── Sodium ──
  if (na && ok(na.target) && na.status !== 'normal') {
    const v = na.value as number, t = na.target;
    const highRisk = (k && (k.value as number) < 3.5) || who.knownCKD || v <= 120;
    if (na.status === 'low') {
      const limit = highRisk ? 8 : 10;
      const goal = 6;
      const lines: string[] = [];
      if (tbw) {
        lines.push(`Total body water = ${W} kg × ${rd(tbw / W!, 2)} = ${rd(tbw, 1)} L.`);
        lines.push(`Sodium deficit to the midpoint = TBW × (target − measured) = ${rd(tbw, 1)} × (${t} − ${f(v, 'na')}) = ${Math.round(tbw * (t - v))} mmol.`);
        lines.push(`It must NOT all be given in a day: at the safe rate (${goal} mmol/L a day, never more than ${limit}) the midpoint is reached in about ${Math.ceil((t - v) / goal)} days.`);
        lines.push(`Day 1 sodium need (to raise by ${goal} mmol/L) = ${rd(tbw, 1)} × ${goal} = ${Math.round(tbw * goal)} mmol.`);
        const per3 = adrogueMadias(513, 0, v, tbw);
        const perNs = adrogueMadias(154, 0, v, tbw);
        const perNsK = adrogueMadias(154, 40, v, tbw);
        lines.push(`Adrogué–Madias: 1 L of 3% saline raises Na by ${rd(per3, 1)} mmol/L, so ${goal} mmol/L needs about ${Math.round((goal / per3) * 1000)} mL of 3% saline in 24 h.`);
        lines.push(`1 L of 0.9% saline raises Na by ${rd(perNs, 1)} mmol/L; with 40 mmol KCl in the bag, by ${rd(perNsK, 1)} mmol/L — potassium given raises the sodium too, so count it.`);
      }
      const severe = v < 125;
      if (v <= 120) alerts.push(`Sodium ${f(v, 'na')} mmol/L — severe hyponatraemia. Senior review now; check for confusion, seizures or reduced consciousness.`);
      corrections.push({
        key: 'na', kind: 'deficit', urgency: v <= 120 ? 'emergency' : severe ? 'urgent' : 'routine',
        title: 'Low sodium (hyponatraemia) — correction to the midpoint',
        measured: `${f(v, 'na')} mmol/L (range ${f(na.low, 'na')}–${f(na.high, 'na')})`,
        target: `${t} mmol/L (midpoint); day-1 goal ${rd(v + goal, 0)} mmol/L, never above ${rd(v + limit, 0)} mmol/L in 24 h`,
        calculation: lines.length ? lines : ['Enter the weight to calculate the deficit.'],
        plan: [
          ...(gapSuspect ? ['FIRST repeat the sample (other arm, no drip running) — the anion gap suggests the result may be wrong.'] : []),
          'Severe symptoms (seizure, coma, vomiting with drowsiness): 3% saline 150 mL IV over 20 min, recheck Na, repeat up to twice until Na has risen 5 mmol/L or symptoms stop.',
          'No severe symptoms: assess volume status first. Dry (vomiting, diarrhoea, drains, poor intake) → 0.9% saline to restore volume, 500 mL–1 L then reassess; once volume is restored the sodium can rise quickly, so recheck at 4–6 hours. Euvolaemic → fluid restrict 750–1000 mL/day and look for SIADH (pain, drugs, chest). Overloaded → restrict fluid and salt, treat the cause.',
          'Send serum and urine osmolality and urine sodium BEFORE fluids are started.',
          ...(k && (k.value as number) < 3.5 ? ['Replace potassium at the same time — the sodium will not hold until the potassium is corrected, and KCl itself raises the sodium.'] : []),
          'Stop or review thiazides, SSRIs, carbamazepine and hypotonic fluids (5% dextrose, 4.3%/0.18% saline).',
        ],
        limits: [
          `Rise of no more than ${limit} mmol/L in any 24 h${highRisk ? ' (this patient has a risk factor for osmotic demyelination)' : ''}.`,
          'If the rise overshoots, stop saline, give 5% dextrose and call senior help (desmopressin may be needed).',
        ],
        monitoring: [severe ? 'Sodium every 2–4 hours while correcting, then 6-hourly.' : 'Sodium every 6–12 hours.', 'Strict fluid balance and urine output; daily weight.', 'Neurological observations.'],
        engine: engineFor('lyte.hyponatraemia'),
      });
    } else {
      const lines: string[] = [];
      if (tbw) {
        const fwd = tbw * (v / t - 1);
        lines.push(`Free water deficit = TBW × (Na ÷ target − 1) = ${rd(tbw, 1)} × (${f(v, 'na')} ÷ ${t} − 1) = ${rd(fwd, 1)} L.`);
        lines.push(`Lower by no more than 10 mmol/L a day — the midpoint is reached in about ${Math.ceil((v - t) / 10)} day(s). Day 1 water ≈ ${rd(tbw * (v / (v - 10) - 1), 1)} L plus ongoing losses.`);
        lines.push(`Adrogué–Madias: 1 L of 5% dextrose lowers Na by ${rd(-adrogueMadias(0, 0, v, tbw), 1)} mmol/L.`);
      }
      if (v >= 155) alerts.push(`Sodium ${f(v, 'na')} mmol/L — severe hypernatraemia.`);
      corrections.push({
        key: 'na', kind: 'excess', urgency: v >= 155 ? 'urgent' : 'routine',
        title: 'High sodium (hypernatraemia) — measures',
        measured: `${f(v, 'na')} mmol/L`, target: `${t} mmol/L (midpoint)`,
        calculation: lines.length ? lines : ['Enter the weight to calculate the free water deficit.'],
        plan: ['Give water: oral or NG water if the gut works, otherwise 5% dextrose IV.', 'Replace ongoing losses (fever, drains, diarrhoea, osmotic diuresis from glucose).', 'Stop sodium-containing fluids and check for diabetes insipidus if the urine is dilute and plentiful.'],
        limits: ['Fall of no more than 10 mmol/L in 24 h (0.5 mmol/L per hour) — faster risks cerebral oedema.'],
        monitoring: ['Sodium every 4–6 hours.', 'Fluid balance, urine output, blood glucose.'],
        engine: engineFor('lyte.hypernatraemia'),
      });
    }
  }

  // ── Potassium ──
  if (k && ok(k.target) && k.status !== 'normal') {
    const v = k.value as number, t = k.target;
    if (k.status === 'low') {
      const deficit = r10(((t - v) / 0.3) * 100);
      if (v < 2.5) alerts.push(`Potassium ${f(v, 'k')} mmol/L — dangerously low. ECG and cardiac monitoring.`);
      corrections.push({
        key: 'k', kind: 'deficit', urgency: v < 2.5 ? 'emergency' : v < 3 ? 'urgent' : 'routine',
        title: 'Low potassium (hypokalaemia) — correction to the midpoint',
        measured: `${f(v, 'k')} mmol/L (range ${f(k.low, 'k')}–${f(k.high, 'k')})`,
        target: `${t} mmol/L (midpoint)`,
        calculation: [
          `Body potassium deficit ≈ 100 mmol for every 0.3 mmol/L fall: (${t} − ${f(v, 'k')}) ÷ 0.3 × 100 ≈ ${deficit} mmol.`,
          'This is a rough estimate of the whole-body deficit, given over 2–4 days in steps — not a single dose.',
          `Day 1: about ${Math.min(deficit, v < 3 ? 120 : 80)} mmol (IV ${v < 3 ? 'plus oral if able' : 'or oral'}), then recheck and continue.`,
        ],
        plan: [
          v < 3
            ? 'IV: potassium chloride 40 mmol in 1 L of 0.9% saline over at least 4 hours (10 mmol/h) through a peripheral line. Recheck K after every 40 mmol.'
            : 'Oral if the gut works: potassium chloride 24–48 mmol a day in divided doses (e.g. Slow-K 600 mg = 8 mmol, or KCl solution). IV only if nil by mouth.',
          'Check and replace magnesium — low magnesium keeps the potassium low.',
          'Find the loss: vomiting, NG drainage, diarrhoea, fistula, diuretics, insulin or salbutamol, poor intake.',
          'Encourage potassium-rich food once eating (bananas, oranges, tomatoes, beans, plantain, coconut water).',
        ],
        limits: [
          'Never give potassium as an IV push or bolus. Never more than 10 mmol/h peripherally, or more than 40 mmol in a litre.',
          'Faster rates (up to 20 mmol/h) only through a central line with cardiac monitoring.',
          'Reduce the amount if urine output is poor or creatinine is rising.',
        ],
        monitoring: ['Potassium after every 40 mmol IV, at least 12-hourly until stable.', 'ECG if below 3.0 mmol/L or on digoxin.', 'Urine output.'],
        engine: engineFor('lyte.hypokalaemia'),
      });
    } else {
      if (v >= 6.5) alerts.push(`Potassium ${f(v, 'k')} mmol/L — life-threatening hyperkalaemia. ECG now; treat immediately. First exclude a haemolysed sample.`);
      corrections.push({
        key: 'k', kind: 'excess', urgency: v >= 6.5 ? 'emergency' : v >= 6 ? 'urgent' : 'routine',
        title: 'High potassium (hyperkalaemia) — measures',
        measured: `${f(v, 'k')} mmol/L`, target: `${t} mmol/L (midpoint)`,
        calculation: [`Excess above the midpoint: ${rd(v - t, 2)} mmol/L. There is no deficit formula — the potassium is moved into cells, then removed.`],
        plan: [
          'Repeat if the sample may be haemolysed or delayed — but do not delay treatment if ECG changes are present.',
          ...(v >= 6 ? [
            'ECG changes or K ≥ 6.5: calcium gluconate 10% 30 mL IV over 10 minutes (protects the heart; repeat if ECG changes persist).',
            'Insulin–glucose: 10 units soluble insulin in 50 mL of 50% glucose IV over 15 minutes; check glucose hourly for 6 hours.',
            'Salbutamol 10–20 mg nebulised as an add-on.',
          ] : ['Mild: stop potassium sources and review drugs; repeat within 24 hours.']),
          'Stop potassium supplements and potassium-raising drugs (ACE inhibitors, ARBs, spironolactone, NSAIDs, trimethoprim, heparin).',
          'Remove potassium: treat the kidney injury, give fluids if dry; dialysis if refractory or the patient is anuric.',
        ],
        limits: ['Insulin–glucose lowers the level only for 4–6 hours — the cause must be treated.'],
        monitoring: ['Potassium 1, 2, 4 and 6 hours after treatment.', 'Continuous cardiac monitoring while ≥ 6.0.', 'Glucose hourly after insulin.'],
        engine: engineFor('lyte.hyperkalaemia'),
      });
    }
  }

  // ── Chloride ──
  if (cl && ok(cl.target) && cl.status !== 'normal') {
    const v = cl.value as number, t = cl.target;
    if (cl.status === 'low') {
      const def = W ? Math.round(0.2 * W * (t - v)) : null;
      corrections.push({
        key: 'cl', kind: 'deficit', urgency: 'routine',
        title: 'Low chloride (hypochloraemia) — correction to the midpoint',
        measured: `${f(v, 'cl')} mmol/L`, target: `${t} mmol/L (midpoint)`,
        calculation: def !== null
          ? [`Chloride deficit = 0.2 × weight × (target − measured) = 0.2 × ${W} × (${t} − ${f(v, 'cl')}) = ${def} mmol.`, `Supplied by the sodium and potassium replacement: 1 L of 0.9% saline carries 154 mmol chloride; 40 mmol KCl carries 40 mmol.`]
          : ['Enter the weight to calculate the deficit.'],
        plan: [
          'Give chloride as 0.9% saline and potassium chloride — not as a separate drug. It is usually corrected by the sodium and potassium plan above.',
          (hco3 && (hco3.value as number) > (hco3.high ?? 29)) ? 'With a high bicarbonate this is a chloride-responsive alkalosis: vomiting, NG losses or diuretics — saline and KCl correct it.' : 'Look for losses: vomiting, NG drainage, diuretics, sweating.',
        ],
        limits: ['Follow the sodium rate limit — chloride is given with sodium.'],
        monitoring: ['Electrolytes daily while correcting.'],
      });
    } else {
      corrections.push({
        key: 'cl', kind: 'excess', urgency: 'routine',
        title: 'High chloride (hyperchloraemia) — measures',
        measured: `${f(v, 'cl')} mmol/L`, target: `${t} mmol/L (midpoint)`,
        calculation: [`Excess above the midpoint: ${rd(v - t, 0)} mmol/L.`],
        plan: ['Change 0.9% saline to a balanced fluid (Ringer\'s lactate/Hartmann\'s).', 'Check bicarbonate: high chloride with low bicarbonate is a hyperchloraemic acidosis (saline load, diarrhoea, renal tubular acidosis).', 'Correct dehydration if sodium is also high.'],
        limits: [], monitoring: ['Electrolytes daily.'],
      });
    }
  }

  // ── Bicarbonate ──
  if (hco3 && ok(hco3.target) && hco3.status !== 'normal') {
    const v = hco3.value as number, t = hco3.target;
    if (hco3.status === 'low') {
      const def = bicarbonateDeficit(W, t, v);
      if (v < 12) alerts.push(`Bicarbonate ${f(v, 'hco3')} mmol/L — severe metabolic acidosis. Blood gas now.`);
      corrections.push({
        key: 'hco3', kind: 'deficit', urgency: v < 12 ? 'urgent' : 'routine',
        title: 'Low bicarbonate (metabolic acidosis) — correction to the midpoint',
        measured: `${f(v, 'hco3')} mmol/L`, target: `${t} mmol/L (midpoint)`,
        calculation: def !== null
          ? [`Bicarbonate deficit = 0.5 × weight × (target − measured) = 0.5 × ${W} × (${t} − ${f(v, 'hco3')}) = ${def} mmol.`, `If bicarbonate is given, give half (${Math.round(def / 2)} mmol = ${Math.round(def / 2)} mL of 8.4% sodium bicarbonate) over 3–4 hours, then recheck the gas.`]
          : ['Enter the weight to calculate the deficit.'],
        plan: [
          'Treat the cause first — it is the treatment: restore perfusion in sepsis or shock, fluids and insulin in DKA, treat the kidney injury, replace diarrhoea losses.',
          'Give sodium bicarbonate only if pH < 7.1, bicarbonate < 12, or with dangerous hyperkalaemia — and only after senior review.',
        ],
        limits: ['Bicarbonate carries a large sodium load (1 mmol Na per mL of 8.4%) and lowers ionised calcium and potassium.'],
        monitoring: ['Blood gas and lactate 2–4 hourly while acidotic.', 'Potassium and calcium after any bicarbonate.'],
      });
    } else {
      corrections.push({
        key: 'hco3', kind: 'excess', urgency: 'routine',
        title: 'High bicarbonate (metabolic alkalosis) — measures',
        measured: `${f(v, 'hco3')} mmol/L`, target: `${t} mmol/L (midpoint)`,
        calculation: [`Excess above the midpoint: ${rd(v - t, 0)} mmol/L.`],
        plan: ['Usually chloride-responsive (vomiting, NG drainage, diuretics): 0.9% saline with potassium chloride.', 'Replace potassium — alkalosis persists while potassium is low.', 'Reduce NG losses; consider a proton pump inhibitor with high NG output; review diuretics.'],
        limits: [], monitoring: ['Electrolytes daily; blood gas if bicarbonate > 35.'],
      });
    }
  }

  // ── Urea / creatinine ──
  const renalPattern: string[] = [];
  const renalActions: string[] = [];
  if (urea || cr) {
    const crv = cr?.value as number | undefined, ureav = urea?.value as number | undefined;
    const egfr = ok(crv) && who.age ? ckdEpi2021(crv, who.age, patient.sex) : null;
    if (ok(egfr)) renalPattern.push(`eGFR (CKD-EPI 2021) ≈ ${Math.round(egfr)} mL/min/1.73m²${egfr < 60 ? ' — reduced; dose renally cleared drugs for this.' : '.'}`);
    if (ok(crv) && ok(ureav) && crv > 0) {
      const ratio = (ureav * 2.8) / (crv / 88.4); // BUN mg/dL ÷ creatinine mg/dL
      renalPattern.push(`BUN : creatinine ratio ≈ ${Math.round(ratio)}${ratio > 20 ? ' — above 20: dehydration, upper GI bleeding or high catabolism (sepsis, steroids, tissue breakdown) more likely than intrinsic kidney injury.' : ratio < 10 ? ' — below 10: low protein intake, liver disease or overhydration; or intrinsic kidney disease.' : '.'}`);
    }
    if (cr?.status === 'high' || urea?.status === 'high') {
      renalPattern.push(`${cr?.status === 'high' ? `Creatinine raised (${f(crv, 'creatinine')} µmol/L)` : 'Creatinine within range'}${urea?.status === 'high' ? `; urea raised (${f(ureav, 'urea')} mmol/L)` : ''}.`);
      corrections.push({
        key: cr?.status === 'high' ? 'creatinine' : 'urea', kind: 'excess', urgency: ok(crv) && crv > 350 ? 'urgent' : 'routine',
        title: 'Raised urea / creatinine — measures',
        measured: [cr?.status === 'high' ? `creatinine ${f(crv, 'creatinine')} µmol/L` : '', urea?.status === 'high' ? `urea ${f(ureav, 'urea')} mmol/L` : ''].filter(Boolean).join(', '),
        target: [cr && ok(cr.target) ? `creatinine ${f(cr.target, 'creatinine')}` : cr && ok(cr.high) ? `creatinine below ${f(cr.high, 'creatinine')}` : '', urea && ok(urea.target) ? `urea ${f(urea.target)}` : urea && ok(urea.high) ? `urea below ${f(urea.high)}` : ''].filter(Boolean).join('; '),
        calculation: [ok(egfr) ? `eGFR ≈ ${Math.round(egfr)} mL/min/1.73m².` : 'Compare with a previous creatinine: a rise of 26 µmol/L in 48 h, or 1.5× baseline in 7 days, is acute kidney injury.'],
        plan: [
          'Assess volume: dry → IV fluid challenge (250–500 mL crystalloid) and reassess; overloaded → stop fluids.',
          'Catheter or strict input/output; aim urine output ≥ 0.5 mL/kg/h.',
          'Stop nephrotoxins: NSAIDs, aminoglycosides (gentamicin), contrast, ACE inhibitors/ARBs and metformin while creatinine is rising.',
          'Dose every renally cleared drug for the eGFR (antibiotics, enoxaparin, opioids).',
          'Urine dipstick and renal ultrasound if no obvious cause; look for obstruction.',
          'Refer to the renal team if potassium ≥ 6.5, severe acidosis, fluid overload or no urine despite fluids.',
        ],
        limits: [], monitoring: ['Urea, creatinine and electrolytes daily.', 'Urine output hourly if acute kidney injury.'],
      });
    } else if (urea?.status === 'low') {
      renalPattern.push(`Urea low (${f(ureav, 'urea')} mmol/L) — low protein intake, malnutrition, liver disease or water excess.`);
      renalActions.push('Assess nutrition (protein intake) — see the nutrition module.');
    }
    if (cr?.status === 'low') renalPattern.push('Creatinine below range — low muscle mass (wasting, malnutrition, amputation) or pregnancy; also makes eGFR overestimate kidney function.');
    if (!renalPattern.length && (cr || urea)) renalPattern.push('Urea and creatinine within the reported range.');
  }

  // Electrolyte overall pattern (into the renal block)
  if (na?.status === 'low' && k?.status === 'low') {
    renalPattern.push('Low sodium with low potassium (and low chloride) — the pattern of losses: vomiting, NG drainage, diarrhoea, fistula or diuretics; or a dilute sample from a drip arm.');
    renalActions.push('Ask about vomiting, diarrhoea, drains/NG output and diuretics; check the fluid chart for hypotonic fluids.');
  }
  if (hasEucr) renalActions.push('Repeat electrolytes, urea and creatinine after 6–12 hours of correction, then daily until normal.');

  // ── Full blood count ──
  const fbc = hasFbc ? interpretFbc(values, get, who, W, corrections, alerts) : null;

  // ── Liver, proteins, clotting, glucose, minerals, gas, inflammation ──
  const crv = cr?.value as number | undefined;
  const egfr = ok(crv) && who.age ? ckdEpi2021(crv, who.age, patient.sex) : null;
  const panels = reviewPanels({
    values, get, who, W, egfr: ok(egfr) ? egfr : null, corrections, alerts, checks, engineFor,
    findingIds: new Set(findings.map(x => x.id)),
  });

  if (!W && corrections.some(c => c.calculation.some(l => /Enter the weight/.test(l)))) {
    checks.push('Enter the patient\'s weight: the deficits, doses and volumes are calculated from it.');
  }

  return {
    values, corrections, fbc,
    renal: hasEucr ? { pattern: renalPattern, actions: renalActions } : null,
    panels,
    alerts, checks, findings, hasFbc, hasEucr,
  };
}

function interpretFbc(
  values: ReviewedValue[], get: (k: string) => ReviewedValue | undefined, who: ReviewPatient, W: number | null,
  corrections: Correction[], alerts: string[],
): Interpretation {
  const pattern: string[] = [];
  const actions: string[] = [];
  const hb = get('hb'), mcv = get('mcv'), mch = get('mch'), mchc = get('mchc'), rdw = get('rdw') ?? get('rdw_sd'), rbc = get('rbc');
  const wbc = get('wbc'), plt = get('plt');
  const pct = (k: string) => get(`${k}%`)?.value as number | undefined;
  const abs = (k: string) => (wbc && ok(pct(k)) ? rd((wbc.value as number) * (pct(k) as number) / 100, 2) : undefined);
  const child = who.age !== null && who.age < 12;

  // Red cells
  const micro = mcv?.status === 'low' || (mch?.status === 'low' && !mcv);
  const macro = mcv?.status === 'high';
  const hypo = mch?.status === 'low' || mchc?.status === 'low';
  const wideRdw = rdw?.status === 'high';
  let ironPicture = false;
  if (hb) {
    const v = hb.value as number;
    if (hb.status === 'low') {
      const grade = v < 7 ? 'very severe' : v < 8 ? 'severe' : v < 10 ? 'moderate' : 'mild';
      const morph = micro ? `microcytic${hypo ? ' hypochromic' : ''}` : macro ? 'macrocytic' : 'normocytic';
      pattern.push(`${grade[0].toUpperCase()}${grade.slice(1)} ${morph} anaemia (Hb ${f(v)} g/dL).`);
      if (micro && wideRdw) { pattern.push('Small, pale red cells of varying size (raised RDW) — the picture of iron deficiency.'); ironPicture = true; }
      else if (micro) { pattern.push('Small red cells — iron deficiency, thalassaemia trait or anaemia of chronic disease.'); ironPicture = true; }
      if (micro && rbc && mcv) {
        const mentzer = (mcv.value as number) / (rbc.value as number);
        pattern.push(`Mentzer index (MCV ÷ RBC) = ${f(mcv.value)} ÷ ${f(rbc.value, 'rbc')} = ${rd(mentzer, 1)} — ${mentzer > 13 ? 'above 13: favours iron deficiency over thalassaemia trait' : 'below 13: consider thalassaemia trait — haemoglobin electrophoresis'}.`);
      }
      if (macro) pattern.push('Large red cells — vitamin B12 or folate deficiency, alcohol, liver disease, hydroxyurea, or a brisk reticulocyte response (bleeding, haemolysis).');
      if (!micro && !macro) pattern.push('Normal-sized red cells — acute blood loss, anaemia of inflammation or chronic disease, kidney disease, haemolysis or marrow suppression.');
      if (v < 7) alerts.push(`Haemoglobin ${f(v)} g/dL — transfusion threshold reached; check for bleeding and symptoms.`);

      // Deficit to the midpoint
      if (ok(hb.target)) {
        const dHb = rd(hb.target - v, 1);
        const calc: string[] = [`Haemoglobin deficit to the midpoint: ${f(hb.target)} − ${f(v)} = ${dHb} g/dL.`];
        if (W) {
          if (child || W < 40) calc.push(`Packed cells to reach the midpoint = weight × ΔHb × 4 = ${W} × ${dHb} × 4 ≈ ${Math.round(W * dHb * 4)} mL (give no more than 15–20 mL/kg at a time).`);
          else calc.push(`Blood to reach the midpoint ≈ ${Math.max(1, Math.round(dHb * W / 70))} unit(s) — each unit raises Hb by about 1 g/dL in a 70 kg adult.`);
          const stores = W >= 35 ? 500 : Math.round(15 * W);
          const iron = Math.round(W * dHb * 2.4 + stores);
          calc.push(`Total iron deficit (Ganzoni) = weight × ΔHb × 2.4 + stores = ${W} × ${dHb} × 2.4 + ${stores} ≈ ${iron} mg.`);
          calc.push(`As IV iron sucrose 200 mg per dose: ${Math.ceil(iron / 200)} doses (no more than 3 a week).`);
        } else calc.push('Enter the weight to calculate the blood volume and iron needed.');
        corrections.push({
          key: 'hb', kind: 'deficit', urgency: v < 7 ? 'urgent' : 'routine',
          title: 'Low haemoglobin (anaemia) — correction to the midpoint',
          measured: `${f(v)} g/dL (range ${f(hb.low)}–${f(hb.high)})`, target: `${f(hb.target)} g/dL (midpoint)`,
          calculation: calc,
          plan: [
            `Transfuse only to a safe level, not to the midpoint: transfuse if Hb < 7 g/dL, or < 8 g/dL with heart disease, symptoms (breathlessness, chest pain, fainting), active bleeding${child ? '' : ', or before major surgery or a flap below the unit\'s pre-operative threshold'}. Recheck after each unit.`,
            ironPicture ? 'Replace the rest with iron: oral ferrous sulphate 200 mg (65 mg iron) once daily or on alternate days with vitamin C, away from tea and antacids, for 3 months after Hb is normal — or IV iron (calculation above) if surgery is near, oral iron is not tolerated or absorption is poor.' : 'Give iron only once iron deficiency is shown (ferritin, iron studies); treat the cause found.',
            'Find and stop the loss: wound or drain bleeding, GI bleeding (stool for occult blood), heavy periods, hookworm (stool microscopy; deworm with albendazole 400 mg once).',
            'Before surgery: the wound and flap heal better with Hb ≥ 10 g/dL — plan correction before elective surgery.',
          ],
          limits: ['Transfuse one unit at a time in adults and reassess; give furosemide with blood only if at risk of overload.', 'Do not give IV iron during an active bloodstream infection.'],
          monitoring: ['Hb 24 hours after transfusion.', 'On iron: Hb in 2–4 weeks — expect a rise of about 1–2 g/dL; no rise means poor adherence, ongoing loss or a wrong diagnosis.'],
        });
      }
    } else if (hb.status === 'high') {
      pattern.push(`Haemoglobin raised (${f(v)} g/dL) — dehydration (haemoconcentration), smoking, chronic hypoxia, or polycythaemia.`);
      corrections.push({
        key: 'hb', kind: 'excess', urgency: 'routine', title: 'High haemoglobin — measures',
        measured: `${f(v)} g/dL`, target: ok(hb.target) ? `${f(hb.target)} g/dL (midpoint)` : '',
        calculation: ok(hb.target) ? [`Excess above the midpoint: ${rd(v - hb.target, 1)} g/dL.`] : [],
        plan: ['Rehydrate and repeat — most raised values are haemoconcentration.', 'If it persists: oxygen saturation, smoking history, and haematology referral for polycythaemia.', 'Raised Hb with raised HCT increases clot risk — make sure VTE prophylaxis is prescribed.'],
        limits: [], monitoring: ['Repeat FBC after rehydration.'],
      });
    }
  }
  if (rdw?.status === 'high' && !(hb?.status === 'low' && micro)) pattern.push('Raised RDW — red cells of mixed size: early iron deficiency, mixed deficiency, recent transfusion or haemolysis.');
  if (mchc?.status === 'high') pattern.push('High MCHC — spherocytes (haemolysis), or an artefact from cold agglutinins or a lipaemic sample.');

  // White cells
  const anc = abs('neut') ?? (get('neut')?.value as number | undefined);
  const alc = abs('lymph') ?? (get('lymph')?.value as number | undefined);
  if (wbc) {
    const v = wbc.value as number;
    if (wbc.status === 'high') {
      const neutHigh = ok(anc) && anc > 7.5;
      pattern.push(`Raised white cell count (${f(v)} ×10⁹/L)${neutHigh ? ` with neutrophilia (neutrophils ${rd(anc!, 1)} ×10⁹/L, ${f(pct('neut'))}%)` : ''} — ${neutHigh ? 'suggests bacterial infection or acute inflammation (also after surgery, trauma, burns, steroids or stress)' : 'infection, inflammation or stress'}.`);
      if (ok(anc) && ok(alc) && alc > 0) {
        const nlr = anc / alc;
        pattern.push(`Neutrophil-to-lymphocyte ratio = ${rd(anc, 1)} ÷ ${rd(alc, 1)} = ${rd(nlr, 1)}${nlr > 3 ? ' (raised — supports a bacterial or inflammatory cause)' : ''}.`);
      }
      if (v > 30) alerts.push(`White cell count ${f(v)} ×10⁹/L — very high; a blood film is needed to exclude leukaemia.`);
      actions.push('Look for the source of infection: the wound (swab, signs of spreading infection, collection), chest, urine, IV line, pressure areas; temperature chart.');
      actions.push('CRP (and procalcitonin if available); blood cultures before any new antibiotic if febrile.');
      actions.push('Review the antibiotic — the right drug for the culture, the dose for the kidney function, and a stop date.');
      corrections.push({
        key: 'wbc', kind: 'excess', urgency: 'routine', title: 'High white cell count — measures',
        measured: `${f(v)} ×10⁹/L`, target: ok(wbc.target) ? `${f(wbc.target)} ×10⁹/L (midpoint)` : '',
        calculation: ok(wbc.target) ? [`Excess above the midpoint: ${rd(v - wbc.target, 1)} ×10⁹/L. Brought down by treating the cause, not by a drug.`] : [],
        plan: ['Find and treat the source (see the planned actions).', 'Drain any pus; debride dead tissue — antibiotics alone will not settle a collection.'],
        limits: [], monitoring: ['FBC every 48–72 hours; CRP every 48–72 hours.'],
      });
    } else if (wbc.status === 'low') {
      pattern.push(`Low white cell count (${f(v)} ×10⁹/L)${ok(anc) ? `; neutrophils ${rd(anc, 2)} ×10⁹/L` : ''}.`);
      if (ok(anc) && anc < 0.5) alerts.push(`Neutrophils ${rd(anc, 2)} ×10⁹/L — severe neutropenia. If febrile, this is neutropenic sepsis: antibiotics within 1 hour.`);
      actions.push('Review drugs that suppress the marrow (co-trimoxazole, chemotherapy, carbamazepine); check HIV status, B12/folate; blood film.');
      if (ok(anc) && anc < 1) actions.push('Neutropenic precautions: hand hygiene, no raw food, avoid unnecessary procedures.');
    }
  }
  if (ok(alc) && alc < 1) pattern.push(`Lymphocytes low (${rd(alc, 2)} ×10⁹/L) — acute stress, sepsis, steroids, malnutrition or HIV.`);
  const eosAbs = abs('eos');
  if ((ok(eosAbs) && eosAbs > 0.5) || get('eos%')?.status === 'high') {
    pattern.push('Raised eosinophils — intestinal worms or other parasites (common here), allergy, or a drug reaction.');
    actions.push('Stool microscopy for ova and parasites; review recently started drugs; deworm (albendazole 400 mg once) if no drug cause.');
  }
  if (get('mono%')?.status === 'high') pattern.push('Raised monocytes — chronic infection (including TB), recovery from infection, or inflammation.');
  if (get('baso%')?.status === 'high') pattern.push('Raised basophils — rare; repeat, and blood film if it persists.');
  if (values.some(v => v.key?.endsWith('%')) && !values.some(v => v.key?.endsWith('%') && ok(v.value) && v.key.startsWith('eos'))) {
    // An unreported eosinophil count is common on these analysers.
    const eosRow = values.find(v => v.key === 'eos%');
    if (eosRow && !ok(eosRow.value)) pattern.push('Eosinophils not reported on this result.');
  }

  // Platelets
  if (plt) {
    const v = plt.value as number;
    if (plt.status === 'low') {
      pattern.push(`Low platelets (${f(v, 'plt')} ×10⁹/L).`);
      if (v < 20) alerts.push(`Platelets ${f(v, 'plt')} ×10⁹/L — high bleeding risk.`);
      actions.push('Blood film to exclude clumping (a false low count); look for sepsis, DIC (clotting screen), heparin (HIT), drugs, and a large spleen.');
      if (v < 50) actions.push('Hold enoxaparin/heparin prophylaxis while platelets < 50; no elective surgery below 50 (below 100 for major surgery) without platelets ready.');
      if (v < 10) actions.push('Platelet transfusion: prophylactically below 10, or below 50 with bleeding or before a procedure.');
    } else if (plt.status === 'high') {
      pattern.push(`Raised platelets (${f(v, 'plt')} ×10⁹/L) — usually reactive: iron deficiency, infection, inflammation, bleeding, after splenectomy.`);
      actions.push(v > 1000 ? 'Platelets > 1000: haematology referral; consider aspirin if no bleeding.' : 'Reactive platelets settle as the cause is treated; recheck in 4–6 weeks.');
    } else {
      pattern.push(`Platelets normal (${f(v, 'plt')} ×10⁹/L).`);
    }
  }

  // Planned actions for the red cells
  if (hb?.status === 'low') {
    actions.unshift(...[
      'Check for symptoms of anaemia and signs of bleeding; group and cross-match if Hb < 8 g/dL or surgery is planned.',
      ironPicture ? 'Iron studies (ferritin, serum iron, transferrin saturation) before starting iron if possible; blood film; reticulocyte count.' : 'Blood film, reticulocyte count; B12 and folate if macrocytic; renal function; haemolysis screen if reticulocytes are high.',
      ironPicture ? 'Stool for occult blood and ova/parasites; ask about periods and NSAID use.' : '',
      'Sickle cell status (genotype) if not known.',
    ].filter(Boolean));
  }
  actions.push('Repeat the full blood count in 24–72 hours (sooner if bleeding or after transfusion) and compare.');
  if (!pattern.length) pattern.push('Full blood count within the reported ranges.');
  return { pattern, actions: [...new Set(actions)] };
}

/** Results that open the review on their own (pH and saturation only beside other gas values). */
const TRIGGER_EXCLUDE = new Set(['ph', 'sao2', 'fio2', 'egfr', 'osmolality']);

/** Cheap check (no engine run): does a result hold any panel this review interprets? */
export function hasReviewableTests(rows: unknown): rows is LabRow[] {
  if (!Array.isArray(rows)) return false;
  if (rows.some((r: any) => URINALYSIS.test(String(r?.test_name ?? r?.name ?? '')))) return false;
  return rows.some((r: any) => {
    const name = String(r?.test_name ?? r?.name ?? '').trim();
    if (!name || TUMOUR_MARKER.test(name)) return false;
    if (diffKey(name, String(r?.unit ?? ''))) return true;
    if (localKey(name)) return true;
    const key = (matchAnalyte(name) ?? aliasDef(name))?.key;
    return !!key && panelOf(key) !== 'other' && !TRIGGER_EXCLUDE.has(key);
  });
}

/** Plain text of the review, for copying into notes. */
export function labReviewText(rv: LabReview): string {
  const out: string[] = ['LAB REVIEW (targets = midpoint of the normal range) — DRAFT, check before acting'];
  if (rv.alerts.length) out.push('', 'ALERTS:', ...rv.alerts.map(a => `! ${a}`));
  if (rv.checks.length) out.push('', 'CHECK FIRST:', ...rv.checks.map(a => `- ${a}`));
  const abn = rv.values.filter(v => v.status === 'low' || v.status === 'high');
  if (abn.length) out.push('', 'ABNORMAL:', ...abn.map(v => `- ${v.label}: ${v.printed} (${v.status}; target ${v.target ?? '—'})`));
  for (const c of rv.corrections) {
    out.push('', `${c.title.toUpperCase()}`, `Measured ${c.measured}. Target ${c.target}.`, ...c.calculation.map(x => `  ${x}`), 'Plan:', ...c.plan.map(x => `  - ${x}`));
    if (c.limits.length) out.push('Limits:', ...c.limits.map(x => `  - ${x}`));
    if (c.monitoring.length) out.push('Monitor:', ...c.monitoring.map(x => `  - ${x}`));
  }
  if (rv.fbc) out.push('', 'FULL BLOOD COUNT — INTERPRETATION:', ...rv.fbc.pattern.map(x => `- ${x}`), 'Planned actions:', ...rv.fbc.actions.map(x => `- ${x}`));
  if (rv.renal) out.push('', 'ELECTROLYTES, UREA, CREATININE:', ...rv.renal.pattern.map(x => `- ${x}`), ...rv.renal.actions.map(x => `- ${x}`));
  for (const p of rv.panels) out.push('', `${p.title.toUpperCase()}:`, ...p.pattern.map(x => `- ${x}`), ...p.actions.map(x => `- ${x}`));
  return out.join('\n');
}
