/**
 * Units for the laboratory values typed into the templated reviews.
 *
 * Laboratories report the same test in different units — creatinine in µmol/L
 * or mg/dL, glucose in mmol/L or mg/dL, HbA1c in % or mmol/mol. Every review
 * field has ONE unit its scores and plan rules are written in (the field unit).
 * The clinician picks the unit the report used; the value is converted to the
 * field unit before it is stored in the answers, so every calculation keeps
 * working on the unit it was written for. What was typed, and in which unit,
 * is kept beside the answers so the record shows the original.
 *
 * Nothing here converts a value whose unit it does not recognise: a wrong
 * guess at a unit is a tenfold (or 88-fold) error in a creatinine. A value
 * with no unit at all gets a magnitude guess only when exactly one unit gives
 * a plausible result, and the guess is always shown as a guess.
 */
import { normaliseUnitToken } from '../services/clinicianAssistant/engine/units';
import { matchAnalyte } from '../services/clinicianAssistant/analyteMapping';

export interface UnitOption {
  /** As shown in the dropdown. */
  unit: string;
  /** Normalised spellings (see unitKey) that mean this unit. */
  tokens: string[];
  toField: (v: number) => number;
  fromField: (v: number) => number;
  /** Rarely printed: selectable, but never the magnitude guess for a unitless value. */
  noGuess?: boolean;
  /** Decimals kept when this unit is the field unit (else the spec's). */
  decimals?: number;
}

export interface LabFieldSpec {
  /** Display name of the test. */
  label: string;
  /** First option is always the field unit. */
  options: UnitOption[];
  /** Plausible range in the field unit — a converted value outside it is not offered as a guess. */
  plausible: [number, number];
  /** Decimals kept after conversion. */
  decimals: number;
  /** Engine analyte key, matched through the shared synonym list. */
  analyteKey?: string;
  /** Test-name pattern, for tests the engine has no analyte for. */
  namePattern?: RegExp;
  /**
   * The unit, by label, when the printed unit alone is ambiguous and the test
   * name settles it ("Urea 40 mg/dL" vs "BUN 19 mg/dL"). Null to fall through.
   */
  pickUnit?: (testName: string, unitKey: string) => string | null;
}

const SUP: Record<string, string> = { '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9' };

/** Collapse the spellings of a unit: "× 10⁹/L", "x10^9/l" and "10*9/L" all become "10^9/l". */
export function unitKey(raw: string | null | undefined): string {
  const s = String(raw ?? '').replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]/g, c => SUP[c]).trim();
  if (!s) return '';
  return normaliseUnitToken(s);
}

const linear = (unit: string, factor: number, tokens: string[], decimals?: number): UnitOption => ({
  unit, tokens, toField: v => v * factor, fromField: v => v / factor, ...(decimals != null ? { decimals } : {}),
});

// HbA1c: IFCC mmol/mol ↔ NGSP % is affine, not a multiple (NGSP = 0.0915 × IFCC + 2.15).
const HBA1C_MMOL: UnitOption = {
  unit: 'mmol/mol', tokens: ['mmol/mol'],
  toField: v => 0.0915 * v + 2.15, fromField: v => (v - 2.15) / 0.0915,
};

const UMOL = ['umol/l', 'mcmol/l'];
const MGDL = ['mg/dl', 'mg%'];
const MMOLL = ['mmol/l'];
const COUNT = ['10^9/l', '10^3/ul', 'k/ul', 'th/ul', '10^3/mm3'];

export const LAB_FIELDS: Record<string, LabFieldSpec> = {
  creat: {
    label: 'Creatinine', analyteKey: 'creatinine', decimals: 0, plausible: [10, 2500],
    options: [linear('µmol/L', 1, UMOL), linear('mg/dL', 88.4, MGDL, 2), { ...linear('mmol/L', 1000, MMOLL, 3), noGuess: true }],
  },
  glucose: {
    label: 'Glucose', analyteKey: 'glucose', decimals: 1, plausible: [0.5, 60],
    options: [linear('mmol/L', 1, MMOLL), linear('mg/dL', 1 / 18.016, MGDL, 0)],
  },
  hb: {
    label: 'Haemoglobin', analyteKey: 'hb', decimals: 1, plausible: [1.5, 25],
    options: [linear('g/dL', 1, ['g/dl', 'gm/dl', 'g%', 'gm%']), linear('g/L', 0.1, ['g/l', 'gm/l'], 0), { ...linear('mmol/L', 1.611, MMOLL), noGuess: true }],
  },
  albumin: {
    label: 'Albumin', analyteKey: 'albumin', decimals: 0, plausible: [5, 65],
    options: [linear('g/L', 1, ['g/l', 'gm/l']), linear('g/dL', 10, ['g/dl', 'gm/dl', 'g%', 'gm%'], 1)],
  },
  crp: {
    label: 'CRP', analyteKey: 'crp', decimals: 1, plausible: [0, 700],
    options: [linear('mg/L', 1, ['mg/l', 'ug/ml']), linear('mg/dL', 10, MGDL, 2)],
  },
  wbc: {
    label: 'White cell count', analyteKey: 'wbc', decimals: 1, plausible: [0.1, 300],
    options: [linear('×10⁹/L', 1, COUNT), linear('cells/mm³', 0.001, ['/mm3', '/ul', '/cumm'])],
  },
  lymph: {
    label: 'Lymphocytes (absolute)', analyteKey: 'lymph', decimals: 2, plausible: [0.02, 150],
    options: [linear('×10⁹/L', 1, COUNT), linear('cells/mm³', 0.001, ['/mm3', '/ul', '/cumm'])],
  },
  lactate: {
    label: 'Lactate', analyteKey: 'lactate', decimals: 1, plausible: [0.2, 30],
    options: [linear('mmol/L', 1, MMOLL), linear('mg/dL', 0.111, MGDL, 0)],
  },
  // Sodium is univalent: 1 mEq/L is 1 mmol/L.
  na: {
    label: 'Sodium', analyteKey: 'na', decimals: 0, plausible: [95, 190],
    options: [linear('mmol/L', 1, MMOLL), linear('mEq/L', 1, ['meq/l'])],
  },
  bili: {
    label: 'Bilirubin', analyteKey: 'bilirubinTotal', decimals: 0, plausible: [1, 1000],
    options: [linear('µmol/L', 1, UMOL), linear('mg/dL', 17.1, MGDL, 1)],
  },
  ferritin: {
    label: 'Ferritin', analyteKey: 'ferritin', decimals: 0, plausible: [1, 100000],
    options: [linear('µg/L', 1, ['ug/l']), linear('ng/mL', 1, ['ng/ml'])],
  },
  // Blood urea nitrogen in mg/dL (the Limb Salvage form). Urea in mmol/L is
  // the same number of moles: 1 mmol/L = 2.801 mg/dL of urea nitrogen; urea
  // in mg/dL carries 28/60 of its weight as nitrogen.
  bun: {
    label: 'BUN / urea', analyteKey: 'urea', decimals: 0, plausible: [1, 300],
    options: [linear('mg/dL (BUN)', 1, MGDL), linear('mmol/L (urea)', 2.801, MMOLL, 1), linear('mg/dL (urea)', 28 / 60, [], 0)],
    pickUnit: (name, k) => (k === 'mg/dl' || k === 'mg%') && /urea/i.test(name) && !/nitrogen|\bbun\b/i.test(name) ? 'mg/dL (urea)' : null,
  },
  procalcitonin: {
    label: 'Procalcitonin', analyteKey: 'procalcitonin', decimals: 2, plausible: [0, 1000],
    options: [linear('ng/mL', 1, ['ng/ml']), linear('µg/L', 1, ['ug/l'])],
  },
  hba1c: {
    label: 'HbA1c', namePattern: /\bhb\s*a1c\b|\ba1c\b|glycated|glycosylated/i, decimals: 1, plausible: [3, 20],
    options: [linear('%', 1, ['%', 'ngsp%', '%ngsp', 'dcct%']), { ...HBA1C_MMOL, decimals: 0 }],
  },
  hct: {
    label: 'Haematocrit', analyteKey: 'hct', decimals: 0, plausible: [8, 75],
    options: [linear('%', 1, ['%']), linear('L/L', 100, ['l/l'], 2)],
  },
  vitd: {
    label: 'Vitamin D', namePattern: /vitamin\s*d|25\s*-?\s*(oh|hydroxy)|calcidiol/i, decimals: 0, plausible: [3, 500],
    options: [linear('nmol/L', 1, ['nmol/l']), linear('ng/mL', 2.496, ['ng/ml', 'ug/l'], 0)],
  },
  zinc: {
    label: 'Zinc', namePattern: /\bzinc\b|\bzn\b/i, decimals: 1, plausible: [2, 50],
    options: [linear('µmol/L', 1, UMOL), linear('µg/dL', 0.153, ['ug/dl', 'mcg/dl'], 0)],
  },
  // Single-unit tests: no dropdown, but "Fill from lab results" still offers them.
  cd4: {
    label: 'CD4 count', namePattern: /\bcd\s*4\b(?!\s*(%|percent|ratio|\/))/i, decimals: 0, plausible: [0, 3000],
    options: [linear('cells/µL', 1, ['/ul', '/mm3', '/cumm'])],
  },
  egfr: {
    label: 'eGFR', analyteKey: 'egfr', decimals: 0, plausible: [1, 200],
    options: [linear('mL/min/1.73 m²', 1, ['ml/min/1.73m2', 'ml/min', 'ml/min/1.73m^2'])],
  },
  esr: {
    label: 'ESR', analyteKey: 'esr', decimals: 0, plausible: [0, 200],
    options: [linear('mm/h', 1, ['mm/h', 'mm/hr', 'mm/1sthr', 'mm/1sthour', 'mm/hour'])],
  },
  ldh: {
    label: 'LDH', namePattern: /\bldh\b|lactate\s*dehydrogenase|lactic\s*dehydrogenase/i, decimals: 0, plausible: [20, 20000],
    options: [linear('U/L', 1, ['u/l', 'iu/l'])],
  },
  retic: {
    label: 'Reticulocytes', namePattern: /retic/i, decimals: 1, plausible: [0, 60],
    options: [linear('%', 1, ['%'])],
  },
  hbf: {
    label: 'HbF', namePattern: /\bhb\s*f\b|fetal\s*h(a)?emoglobin|foetal\s*h(a)?emoglobin/i, decimals: 1, plausible: [0, 100],
    options: [linear('%', 1, ['%'])],
  },
  // Univalent ions: 1 mEq/L is 1 mmol/L.
  k: {
    label: 'Potassium', analyteKey: 'k', decimals: 1, plausible: [1, 10],
    options: [linear('mmol/L', 1, MMOLL), linear('mEq/L', 1, ['meq/l'])],
  },
  cl: {
    label: 'Chloride', analyteKey: 'cl', decimals: 0, plausible: [60, 150],
    options: [linear('mmol/L', 1, MMOLL), linear('mEq/L', 1, ['meq/l'])],
  },
  hco3: {
    label: 'Bicarbonate', analyteKey: 'hco3', decimals: 0, plausible: [2, 60],
    options: [linear('mmol/L', 1, MMOLL), linear('mEq/L', 1, ['meq/l'])],
  },
  po4: {
    label: 'Phosphate', analyteKey: 'phosphate', decimals: 2, plausible: [0.05, 6],
    options: [linear('mmol/L', 1, MMOLL), linear('mg/dL', 0.3229, MGDL, 1)],
  },
  // Magnesium is divalent: 1 mEq/L is 0.5 mmol/L.
  mg: {
    label: 'Magnesium', analyteKey: 'magnesium', decimals: 2, plausible: [0.1, 5],
    options: [linear('mmol/L', 1, MMOLL), linear('mg/dL', 0.4114, MGDL, 1), linear('mEq/L', 0.5, ['meq/l'], 1)],
  },
  prealbumin: {
    label: 'Prealbumin', namePattern: /pre-?\s*albumin|transthyretin/i, decimals: 2, plausible: [0.01, 1],
    options: [linear('g/L', 1, ['g/l']), linear('mg/dL', 0.01, MGDL, 0), linear('mg/L', 0.001, ['mg/l'], 0)],
  },
};

/** Review question ids that are the same test under another name. */
const ALIASES: Record<string, string> = {
  rbs: 'glucose', hb_burn: 'hb', hb_post: 'hb', creatinine: 'creat',
  // Urea held in mmol/L (nutrition, critical care): the BUN spec rebased onto its urea option.
  urea: 'bun', lymphocytes: 'lymph', phosphate: 'po4', magnesium: 'mg', potassium: 'k', sodium: 'na', chloride: 'cl', bicarbonate: 'hco3',
};

/**
 * The same test with another of its units as the field unit: creatinine held
 * in mg/dL (Limb Salvage) offers µmol/L as the alternative, and so on.
 */
export function rebase(spec: LabFieldSpec, field: UnitOption): LabFieldSpec {
  if (field === spec.options[0]) return spec;
  const options = [field, ...spec.options.filter(o => o !== field)].map(o => ({
    ...o,
    toField: (v: number) => field.fromField(o.toField(v)),
    fromField: (v: number) => o.fromField(field.toField(v)),
  }));
  return {
    ...spec, options, decimals: field.decimals ?? spec.decimals,
    plausible: [field.fromField(spec.plausible[0]), field.fromField(spec.plausible[1])],
  };
}

/**
 * The lab spec for a field, or null. The field's own unit must be one of the
 * test's units (the spec is rebased onto it) — a field that happens to share
 * an id but is written in some other unit is left alone, not converted wrongly.
 */
export function labSpecFor(q: { id: string; type?: string; unit?: string }): LabFieldSpec | null {
  if (q.type && q.type !== 'number') return null;
  const spec = LAB_FIELDS[ALIASES[q.id] || q.id];
  if (!spec) return null;
  const k = unitKey(q.unit);
  if (!k) return null;
  const field = spec.options.find(o => unitKey(o.unit) === k) || spec.options.find(o => o.tokens.includes(k));
  return field ? rebase(spec, field) : null;
}

/** Does this spec show a unit dropdown? Single-unit tests do not. */
export const hasUnitChoice = (spec: LabFieldSpec | null): boolean => !!spec && spec.options.length > 1;

export const fieldUnit = (spec: LabFieldSpec): string => spec.options[0].unit;

export function optionFor(spec: LabFieldSpec, unit: string | null | undefined): UnitOption | null {
  if (!unit) return null;
  return spec.options.find(o => o.unit === unit) || null;
}

/** Recognise the unit printed on a report. Null when it is not one of this test's units. */
export function recogniseUnit(spec: LabFieldSpec, raw: string | null | undefined): UnitOption | null {
  const k = unitKey(raw);
  if (!k) return null;
  for (const o of spec.options) if (o.tokens.includes(k) || unitKey(o.unit) === k) return o;
  // A trailing qualifier such as "mg/dL (calc)" — longest spelling first, so
  // "mmol/l…" is not read as "mmol/l" when "mmol/mol" was meant.
  const all = spec.options.flatMap(o => o.tokens.map(t => ({ t, o }))).sort((a, b) => b.t.length - a.t.length);
  const hit = all.find(({ t }) => t.length >= 3 && k.startsWith(t));
  return hit ? hit.o : null;
}

const roundTo = (n: number, dp: number) => {
  const f = 10 ** dp;
  return Math.round(n * f) / f;
};

/** Convert a value in `option` to the field unit, rounded for the field. */
export function toFieldValue(spec: LabFieldSpec, value: number, option: UnitOption): number {
  return roundTo(option.toField(value), spec.decimals);
}

export const isPlausible = (spec: LabFieldSpec, fieldValue: number): boolean =>
  fieldValue >= spec.plausible[0] && fieldValue <= spec.plausible[1];

/**
 * A value with no printed unit: the unit whose conversion is plausible, when
 * exactly one result is plausible. Null when none or several are.
 */
export function guessUnit(spec: LabFieldSpec, value: number): UnitOption | null {
  const fits = spec.options.filter(o => !o.noGuess && isPlausible(spec, o.toField(value)));
  if (!fits.length) return null;
  const distinct = new Set(fits.map(o => roundTo(o.toField(value), spec.decimals)));
  return distinct.size === 1 ? fits[0] : null;
}

/** A report's percentage for a test this field holds as a count — never the same quantity. */
const isPercentFor = (spec: LabFieldSpec, rawUnit: string) =>
  unitKey(rawUnit) === '%' && !spec.options.some(o => o.tokens.includes('%'));

/** Does a test name on a report belong to this field? */
export function nameMatches(spec: LabFieldSpec, testName: string): boolean {
  const name = String(testName || '').trim();
  if (!name) return false;
  if (spec.namePattern) return spec.namePattern.test(name);
  // Lactate dehydrogenase is not lactate; percentages of the differential are not counts.
  if (spec.analyteKey === 'lactate' && /dehydrogenase/i.test(name)) return false;
  if (/%\s*$|\bpercent/i.test(name) && !spec.options.some(o => o.tokens.includes('%'))) return false;
  return matchAnalyte(name)?.key === spec.analyteKey;
}

// ── Saved alongside the answers ───────────────────────────────────────────

/** What was typed (or filled) into a lab field, in the unit the report used. */
export interface LabEntry {
  unit: string;
  entered: number;
  /** Where a filled value came from, e.g. "Lab result 12 Dec 2026" or "Scanned report". */
  source?: string;
}

// ── Candidates for "Fill from lab results" / "Scan a lab report" ──────────

export interface LabResultRow {
  testName: string;
  value: string | number;
  unit?: string | null;
  date?: string | null;
  /** "Lab result" / "Uploaded result" / "Scanned report". */
  origin: string;
  /** Set when the scan reader already resolved the test to an engine analyte. */
  analyteKey?: string;
  /** The line as the report printed it, when testName is the engine's label (scans): "BUN 20 mg/dL". */
  printed?: string;
}

export interface FillCandidate {
  /** `section.question` in the review. */
  key: string;
  section: string;
  questionId: string;
  questionLabel: string;
  spec: LabFieldSpec;
  row: LabResultRow;
  rawValue: number;
  /** The unit recognised (or guessed) — null when the clinician must choose. */
  option: UnitOption | null;
  unitStatus: 'recognised' | 'guessed' | 'unknown';
  /** In the field unit; null when the unit is unknown. */
  fieldValue: number | null;
  /** Out of the plausible range after conversion — offered unticked. */
  implausible: boolean;
}

const numberOf = (v: string | number): number | null => {
  if (typeof v === 'number') return Number.isFinite(v) ? v : null;
  const m = String(v ?? '').replace(/,/g, '').match(/-?\d+(\.\d+)?/);
  // "< 5" or "> 200" is a bound, not a value.
  if (!m || /[<>≤≥]/.test(String(v))) return null;
  const n = Number(m[0]);
  return Number.isFinite(n) ? n : null;
};

const time = (d?: string | null) => {
  const t = d ? new Date(d).getTime() : NaN;
  return Number.isFinite(t) ? t : 0;
};

/**
 * Match result rows to the review's lab fields: the latest result per field,
 * its unit recognised (or guessed, or left for the clinician), converted to
 * the field unit. Rows that match nothing are ignored here.
 */
export function buildFillCandidates(
  fields: Array<{ section: string; question: { id: string; label: string; type?: string; unit?: string } }>,
  rows: LabResultRow[],
): FillCandidate[] {
  const out: FillCandidate[] = [];
  const sorted = rows.slice().sort((a, b) => time(b.date) - time(a.date));
  for (const f of fields) {
    const spec = labSpecFor(f.question);
    if (!spec) continue;
    for (const row of sorted) {
      const named = row.analyteKey ? !!spec.analyteKey && row.analyteKey === spec.analyteKey : nameMatches(spec, row.testName);
      if (!named) continue;
      if (isPercentFor(spec, row.unit || '')) continue;
      const rawValue = numberOf(row.value);
      if (rawValue == null) continue;
      const picked = spec.pickUnit?.(row.printed || row.testName, unitKey(row.unit));
      let option = (picked && optionFor(spec, picked)) || recogniseUnit(spec, row.unit);
      let unitStatus: FillCandidate['unitStatus'] = 'recognised';
      if (!option && !unitKey(row.unit)) {
        option = guessUnit(spec, rawValue);
        unitStatus = option ? 'guessed' : 'unknown';
      } else if (!option) {
        unitStatus = 'unknown';
      }
      const fieldValue = option ? toFieldValue(spec, rawValue, option) : null;
      out.push({
        key: `${f.section}.${f.question.id}`, section: f.section, questionId: f.question.id, questionLabel: f.question.label,
        spec, row, rawValue, option, unitStatus, fieldValue,
        implausible: fieldValue != null && !isPlausible(spec, fieldValue),
      });
      break; // latest only
    }
  }
  return out;
}

/** Ticked by default: a recognised unit and a plausible value. Everything else waits for the clinician. */
export const preTicked = (c: FillCandidate): boolean => c.unitStatus === 'recognised' && !c.implausible;

/** Rows from the results API (flattened lab orders). */
export function rowsFromLabResults(list: any[]): LabResultRow[] {
  return (Array.isArray(list) ? list : []).map(r => ({
    testName: String(r?.test_name || r?.test_id || ''),
    value: r?.result_value ?? r?.value ?? '',
    unit: r?.unit ?? '',
    date: r?.result_date ? String(r.result_date instanceof Date ? r.result_date.toISOString() : r.result_date) : null,
    origin: 'Lab result',
  })).filter(r => r.testName);
}

/** Rows from /investigation-uploads (results JSON may be a string or nested). */
export function rowsFromUploads(uploads: any[]): LabResultRow[] {
  const out: LabResultRow[] = [];
  for (const u of Array.isArray(uploads) ? uploads : []) {
    let res: any = u?.results;
    if (typeof res === 'string') { try { res = JSON.parse(res); } catch { res = null; } }
    const inner: any[] = Array.isArray(res?.results) ? res.results : Array.isArray(res) ? res : [];
    for (const r of inner) {
      const testName = String(r?.test_name ?? r?.testName ?? '');
      if (!testName) continue;
      out.push({ testName, value: r?.result_value ?? r?.value ?? '', unit: r?.unit ?? '', date: u?.created_at ? String(u.created_at) : null, origin: 'Uploaded result' });
    }
  }
  return out;
}

/** "Creatinine 1.2 mg/dL" — as the report printed it. */
export const asPrinted = (c: Pick<FillCandidate, 'rawValue' | 'row'>): string =>
  `${c.rawValue}${c.row.unit ? ` ${c.row.unit}` : ''}`;

/** " (reported as 1.2 mg/dL)" for the note and PDF, when the report's unit differs from the field's. */
export function reportedAs(entry: { unit: string; entered: number } | undefined, qUnit?: string): string {
  if (!entry || unitKey(entry.unit) === unitKey(qUnit)) return '';
  return ` (reported as ${entry.entered} ${entry.unit})`;
}
