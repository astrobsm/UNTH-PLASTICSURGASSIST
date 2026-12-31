/**
 * Results-aware prescribing (ported from CAREBRIDGE #298): each medicine
 * being prescribed against the patient's latest results. Pure.
 *
 * It widens the existing prescribing safety (safety.ts), it is not a second
 * engine: the drug classes reuse safety.ts's name lists; values come from the
 * results series (labs/resultSeries.ts: the lab engine's analyte mapping and
 * units); the eGFR is the lab's, else calculated from the creatinine with the
 * app's one eGFR (renal/egfr.ts: CKD-EPI 2021 adults, bedside Schwartz under
 * 18 with a height); acute kidney injury, platelets halving and INR before a
 * booked operation come from the results trend alerts.
 *
 * Never a refusal: the prescriber holds, changes the dose, or continues with
 * a one-line reason that is saved with the prescription. A missing result is
 * never read as normal: a kidney-cleared medicine with no creatinine in the
 * last 7 days says so (information, no reason needed). Children: no adult
 * doses (BNF for Children wording). No doses are changed and nothing is sent.
 *
 * Rules and wording: as confirmed by the owner for CAREBRIDGE on 30 Dec 2026,
 * ported verbatim; awaiting UNTH consultant confirmation.
 */
import { estimateEgfr } from '../renal/egfr';
import {
  buildSeries, gasRecords, latestSince, resultAgeText, trendAlerts,
  type ResultRecord, type ResultSex, type Series, type SeriesPoint, type SurgeryForRisk, type TrendAlert,
} from '../labs/resultSeries';
import { ACE_ARB, AMINOGLYCOSIDES, COXIBS, MACROLIDES, NSAIDS_NONSELECTIVE, QT_DRUGS, QUINOLONES, STEROIDS } from './safety';

/** The rules below are CAREBRIDGE's, owner-confirmed there on 30 Dec 2026; not yet confirmed for UNTH. */
export const RESULTS_RULES_CONFIRMED_FROM_CAREBRIDGE = true;
export const RESULTS_RULES_LABEL = 'Rules as confirmed for CAREBRIDGE 30 Dec 2026 — awaiting UNTH consultant confirmation';

export const BNFC = 'Dose with the BNF for Children (weight-based); no adult dose is given for a child.';

export const RESULTS_RX_RULES = {
  /** Only results from the last N days are used. */
  days: 7,
  /** Potassium (mmol/L): high from, red from; low below, red below. */
  kHighFrom: 5.5,
  kHighRedFrom: 6.0,
  kLowBelow: 3.0,
  kLowRedBelow: 2.5,
  /** Warfarin: INR above the usual 2–3 range; red from. */
  inrAboveRange: 3.0,
  inrRedFrom: 5.0,
  /** Heparin / LMWH with platelets below this (x10^9/L). */
  pltLowBelow: 50,
  /** Liver: ALT/AST at or above N× the upper limit, or bilirubin at or above N×. */
  altMultiple: 3,
  biliMultiple: 2,
  /** Glucose (mmol/L): low below, red below; high above (with steroids). */
  glucoseLowBelow: 4.0,
  glucoseLowRedBelow: 3.0,
  glucoseHighAbove: 11.0,
} as const;

// ── Drug classes (names as safety.ts spells them) ──────────────────────────
type RxClass =
  | 'metformin' | 'nsaid' | 'aminoglycoside' | 'glycopeptide' | 'lmwh' | 'heparin' | 'doac' | 'vka' | 'antiplatelet'
  | 'k_sparing' | 'k_supplement' | 'loop' | 'thiazide' | 'acei_arb' | 'trimethoprim' | 'nitrofurantoin' | 'gabapentinoid'
  | 'pethidine' | 'opioid_renal' | 'digoxin' | 'qt' | 'insulin' | 'sulfonylurea' | 'corticosteroid' | 'methotrexate'
  | 'hepatotoxic_tb' | 'paracetamol';

const W = (s: string) => new RegExp(`\\b(${s})`, 'i');
const CLASSES: Record<RxClass, RegExp> = {
  metformin: W('metformin|glucophage'),
  nsaid: W(`${NSAIDS_NONSELECTIVE}|${COXIBS}`),
  aminoglycoside: W(AMINOGLYCOSIDES),
  glycopeptide: W('vancomycin|teicoplanin'),
  lmwh: W('enoxaparin|clexane|dalteparin|fragmin|tinzaparin|low molecular weight heparin|lmwh'),
  heparin: W('heparin|unfractionated heparin'),
  doac: W('rivaroxaban|xarelto|apixaban|eliquis|dabigatran|pradaxa|edoxaban'),
  vka: W('warfarin|coumadin|acenocoumarol'),
  antiplatelet: W('clopidogrel|plavix|ticagrelor|prasugrel|dipyridamole'),
  k_sparing: W('spironolactone|aldactone|eplerenone|amiloride|triamterene'),
  k_supplement: W('potassium chloride|kcl|slow-k|sando-k|potassium citrate|potassium supplement'),
  loop: W('furosemide|frusemide|lasix|bumetanide|torasemide'),
  thiazide: W('hydrochlorothiazide|bendroflumethiazide|chlorthalidone|indapamide|metolazone'),
  acei_arb: W(ACE_ARB),
  trimethoprim: W('trimethoprim|co-?trimoxazole|septrin|bactrim|sulfamethoxazole|sulphamethoxazole'),
  nitrofurantoin: W('nitrofurantoin|macrodantin'),
  gabapentinoid: W('gabapentin|neurontin|pregabalin|lyrica'),
  pethidine: W('pethidine|meperidine'),
  opioid_renal: W('morphine|tramadol|codeine'),
  digoxin: W('digoxin|lanoxin'),
  qt: W(`${MACROLIDES}|${QUINOLONES}|${QT_DRUGS}`),
  insulin: W('insulin|actrapid|mixtard|humulin|novorapid|lantus|glargine|levemir|detemir|aspart|lispro|soluble insulin'),
  sulfonylurea: W('glibenclamide|daonil|gliclazide|diamicron|glimepiride|amaryl|glipizide|tolbutamide|chlorpropamide'),
  corticosteroid: W(STEROIDS),
  methotrexate: W('methotrexate'),
  hepatotoxic_tb: W('isoniazid|rifampicin|rifampin|pyrazinamide|rhze|rifinah|ketoconazole'),
  paracetamol: W('paracetamol|acetaminophen|panadol|perfalgan'),
};

/** The classes a medicine name belongs to. */
export function rxClasses(name: string): Set<RxClass> {
  const out = new Set<RxClass>();
  for (const [c, re] of Object.entries(CLASSES) as [RxClass, RegExp][]) if (re.test(name)) out.add(c);
  // An LMWH is not also "heparin" for the platelet rule (it is covered by lmwh).
  return out;
}

/** The kidney table (CAREBRIDGE mdt/safetyRules RENAL_RULES, verbatim). */
type Sev = 'major' | 'caution' | 'info';
export const RENAL_RULES: Array<{ classes: RxClass[]; below: number; severity: 'contraindicated' | Sev; message: string }> = [
  { classes: ['metformin'], below: 30, severity: 'contraindicated', message: 'Metformin is contraindicated below eGFR 30 (lactic acidosis).' },
  { classes: ['metformin'], below: 45, severity: 'caution', message: 'Metformin: eGFR 30–44, maximum 1 g a day; review.' },
  { classes: ['nsaid'], below: 30, severity: 'major', message: 'Avoid NSAIDs below eGFR 30.' },
  { classes: ['nsaid'], below: 60, severity: 'caution', message: 'NSAID with reduced kidney function: shortest course, check creatinine.' },
  { classes: ['aminoglycoside'], below: 60, severity: 'caution', message: 'Aminoglycoside in kidney impairment: extend the interval and dose by levels.' },
  { classes: ['lmwh'], below: 30, severity: 'major', message: 'LMWH accumulates below eGFR 30: reduce the dose (enoxaparin treatment 1 mg/kg once daily; prophylaxis 20 mg) or use heparin.' },
  { classes: ['doac'], below: 30, severity: 'major', message: 'DOAC below eGFR 30: dose reduction or avoid (dabigatran is contraindicated).' },
  { classes: ['k_sparing'], below: 30, severity: 'major', message: 'Potassium-sparing diuretic below eGFR 30: hyperkalaemia; avoid.' },
  { classes: ['k_supplement'], below: 30, severity: 'caution', message: 'Potassium supplement in kidney impairment: check potassium.' },
  { classes: ['nitrofurantoin'], below: 45, severity: 'major', message: 'Nitrofurantoin is ineffective and toxic below eGFR 45.' },
  { classes: ['trimethoprim'], below: 30, severity: 'caution', message: 'Co-trimoxazole below eGFR 30: halve the dose; check potassium.' },
  { classes: ['gabapentinoid'], below: 60, severity: 'caution', message: 'Gabapentin / pregabalin: reduce the dose for kidney function.' },
  { classes: ['pethidine'], below: 30, severity: 'major', message: 'Pethidine metabolites accumulate (seizures): avoid in kidney impairment.' },
  { classes: ['opioid_renal'], below: 30, severity: 'caution', message: 'Opioid metabolites accumulate below eGFR 30: lower dose, longer interval.' },
  { classes: ['digoxin'], below: 60, severity: 'caution', message: 'Digoxin in kidney impairment: lower dose; check the level.' },
  { classes: ['glycopeptide'], below: 60, severity: 'caution', message: 'Vancomycin in kidney impairment: dose by levels.' },
  { classes: ['acei_arb'], below: 30, severity: 'caution', message: 'ACE inhibitor / ARB below eGFR 30: check creatinine and potassium.' },
];

const D = 86_400_000;
const dateText = (t: number) => new Date(t).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
const rnd = (n: number, dp = 1) => { const f = 10 ** dp; return Math.round(n * f) / f; };
const DOSE_RE = /\b\d+(?:\.\d+)?\s*(?:mg|mcg|micrograms?|g|mmol|mL|ml|units?|IU)\b(?!\s*\/\s*(?:L|dL|day|kg))|\b\d+(?:\.\d+)?\s*mg\/kg\b/i;
/** Topical, eye, ear and dressing routes are not checked against blood results. */
const LOCAL_ROUTE = /topical|cutaneous|skin|cream|ointment|lotion|gel\b|eye|ocular|ophthalm|\bear\b|otic|aural|dressing|wound|mouthwash|nasal/i;
export const isSystemicRoute = (route?: string) => !route || !LOCAL_ROUTE.test(route);

export interface ResultValue { value: number; t: number; invId: string; note?: string }

export interface ResultsRxPatient {
  ageYears?: number | null;
  sex?: ResultSex | string | null;
  heightCm?: number | null;
  surgeries?: SurgeryForRisk[];
}

/** What the rules read from the results (each within the window, or absent). */
export interface ResultFacts {
  now: number;
  /** Under 18, or the age is not recorded: no adult doses. */
  child: boolean;
  k?: ResultValue;
  glucose?: ResultValue;
  inr?: ResultValue;
  plt?: ResultValue;
  transX?: ResultValue & { label: string };
  biliX?: ResultValue;
  egfr?: ResultValue & { source: 'lab' | 'calculated' };
  creatinineOnly?: ResultValue & { missing: string[] };
  aki?: TrendAlert;
  pltFall?: TrendAlert;
  inrSurgery?: TrendAlert;
}

const sexOf = (raw: unknown): ResultSex | undefined => {
  const s = String(raw ?? '').toLowerCase();
  return s === 'male' || s === 'm' ? 'male' : s === 'female' || s === 'f' ? 'female' : undefined;
};

/** The patient's results as the prescribing rules read them. */
export function resultFacts(records: ResultRecord[], p: ResultsRxPatient, now: Date = new Date()): ResultFacts {
  const t0 = now.getTime();
  const since = t0 - RESULTS_RX_RULES.days * D;
  const child = p.ageYears == null || p.ageYears < 18;
  const out: ResultFacts = { now: t0, child };
  if (!records?.length) return out;
  const sex = sexOf(p.sex);
  const series = buildSeries(records, { sex });
  return factsFromSeries(series, p, now, out, since);
}

function factsFromSeries(series: Series[], p: ResultsRxPatient, now: Date, out: ResultFacts, since: number): ResultFacts {
  const by = (key: string) => series.find(s => s.key === key);
  const gas = gasRecords(series);
  const pv = (pt: SeriesPoint | undefined, note?: string): ResultValue | undefined =>
    (pt ? { value: pt.value, t: pt.t, invId: pt.investigationId, ...(note ? { note } : {}) } : undefined);

  // Potassium: the laboratory's first; a blood gas's only when there is nothing else.
  const kLab = latestSince(by('k'), since, gas);
  const kAny = latestSince(by('k'), since);
  out.k = kLab ? pv(kLab) : pv(kAny, kAny ? '(blood gas)' : undefined);
  out.glucose = pv(latestSince(by('glucose'), since));
  out.inr = pv(latestSince(by('inr'), since));
  out.plt = pv(latestSince(by('plt'), since));

  for (const key of ['alt', 'ast']) {
    const s = by(key); const pt = latestSince(s, since); const hi = s?.range?.high;
    if (pt && hi && hi > 0) {
      const x = pt.value / hi;
      if (!out.transX || x > out.transX.value) out.transX = { value: x, t: pt.t, invId: pt.investigationId, label: `${key.toUpperCase()} ${rnd(pt.value, 0)}` };
    }
  }
  { const s = by('bilirubinTotal'); const pt = latestSince(s, since); const hi = s?.range?.high; if (pt && hi && hi > 0) out.biliX = { value: pt.value / hi, t: pt.t, invId: pt.investigationId }; }

  // eGFR: the lab's reported eGFR when it is the newest; else calculated from the newest creatinine.
  const egfrLab = latestSince(by('egfr'), since);
  const cr = latestSince(by('creatinine'), since);
  if (egfrLab && (!cr || egfrLab.t >= cr.t)) out.egfr = { value: egfrLab.value, t: egfrLab.t, invId: egfrLab.investigationId, source: 'lab' };
  else if (cr) {
    const e = estimateEgfr({ creatinine: cr.value, creatinineUnit: 'umol/L', ageYears: p.ageYears ?? null, sex: p.sex, heightCm: p.heightCm ?? null });
    if (e.value != null && Number.isFinite(e.value)) out.egfr = { value: Math.round(e.value), t: cr.t, invId: cr.investigationId, source: 'calculated' };
    else out.creatinineOnly = { value: cr.value, t: cr.t, invId: cr.investigationId, missing: e.missing.filter(m => m !== 'creatinine') };
  }

  const alerts = trendAlerts(series, { surgeries: p.surgeries ?? [], now });
  const recent = (a: TrendAlert | undefined) => (a && a.at >= since ? a : undefined);
  out.aki = recent(alerts.find(a => a.kind === 'cr-rise'));
  out.pltFall = recent(alerts.find(a => a.kind === 'plt-fall'));
  out.inrSurgery = recent(alerts.find(a => a.kind === 'inr-surgery'));
  return out;
}

// ── The rules ───────────────────────────────────────────────────────────────

export interface ResultFlag {
  /** labrx:<rule>:<result>|<medicine> — the part before "|" names the rule and the result read. */
  id: string;
  medication: string;
  severity: Sev;
  message: string;
  action?: string;
  /** When the result read was taken (ms), for "from 3 days ago". */
  resultAt?: number;
}

const isRenalDrug = (c: Set<RxClass>) => RENAL_RULES.some(r => r.classes.some(x => c.has(x)));
const any = (c: Set<RxClass>, xs: RxClass[]) => xs.some(x => c.has(x));

interface Hit { rule: string; invId: string; severity: Sev; message: string; action?: string; at?: number }

function hitsFor(name: string, c: Set<RxClass>, f: ResultFacts): Hit[] {
  const R = RESULTS_RX_RULES;
  const out: Hit[] = [];
  const at = (v: { t: number }) => dateText(v.t);

  // ── Kidney ──
  if (isRenalDrug(c)) {
    if (f.aki) {
      const stop = any(c, ['nsaid']) ? 'Avoid NSAIDs in acute kidney injury.'
        : any(c, ['acei_arb', 'metformin', 'k_sparing', 'loop', 'thiazide']) ? `Hold ${name} while the kidney injury lasts (restart when creatinine is back to baseline).`
          : any(c, ['aminoglycoside', 'glycopeptide']) ? `${name} in acute kidney injury: use an alternative if possible; otherwise dose by levels and the current kidney function.`
            : `${name} is kidney-cleared: re-dose for the current kidney function.`;
      out.push({ rule: 'aki', invId: f.aki.investigationId, severity: 'major', at: f.aki.at, message: `${f.aki.title} (${dateText(f.aki.at)}). ${stop}`, action: 'Hold, change the dose, or continue with your reason. Repeat creatinine, urea and potassium within 24 hours.' });
    }
    if (f.egfr) {
      const rule = RENAL_RULES.find(r => r.classes.some(x => c.has(x)) && f.egfr!.value < r.below);
      if (rule) {
        const src = f.egfr.source === 'lab' ? 'eGFR' : 'eGFR (calculated from creatinine)';
        out.push({
          rule: `egfr-${RENAL_RULES.indexOf(rule)}`, invId: f.egfr.invId, at: f.egfr.t,
          severity: rule.severity === 'caution' || rule.severity === 'info' ? 'caution' : 'major',
          message: f.child && DOSE_RE.test(rule.message)
            ? `${src} ${f.egfr.value} on ${at(f.egfr)}: ${name} needs a kidney dose adjustment. ${BNFC}`
            : `${src} ${f.egfr.value} on ${at(f.egfr)}: ${rule.message}`,
        });
      }
    } else if (!f.aki) {
      const why = f.creatinineOnly
        ? `Creatinine ${rnd(f.creatinineOnly.value, 0)} µmol/L on ${at(f.creatinineOnly)}, but the eGFR cannot be worked out (${f.creatinineOnly.missing.join(', ') || 'details'} not recorded)`
        : `No creatinine in the last ${R.days} days`;
      out.push({ rule: f.creatinineOnly ? 'egfr-unknown' : 'no-cr', invId: f.creatinineOnly?.invId ?? 'none', severity: 'info', at: f.creatinineOnly?.t,
        message: `${why}: ${name} depends on kidney function. Check the creatinine (eGFR) before relying on this dose.` });
    }
  }

  // ── Potassium ──
  if (f.k) {
    const kText = `Potassium ${f.k.value}${f.k.note ? ` ${f.k.note}` : ''} on ${at(f.k)}`;
    if (f.k.value >= R.kHighFrom && any(c, ['acei_arb', 'k_sparing', 'k_supplement', 'trimethoprim'])) {
      out.push({ rule: 'k-high', invId: f.k.invId, at: f.k.t, severity: f.k.value >= R.kHighRedFrom ? 'major' : 'caution',
        message: `${kText}: ${name} raises potassium further. Hold or reduce it; repeat the potassium.`, action: f.k.value >= R.kHighRedFrom ? 'ECG and the high-potassium steps in the results review.' : undefined });
    }
    if (f.k.value < R.kLowBelow && any(c, ['digoxin', 'qt'])) {
      out.push({ rule: 'k-low', invId: f.k.invId, at: f.k.t, severity: f.k.value < R.kLowRedBelow ? 'major' : 'caution',
        message: `${kText}: low potassium raises the risk of ${c.has('digoxin') ? 'digoxin toxicity' : 'a QT arrhythmia'} with ${name}. Correct potassium (and magnesium) first; ECG.` });
    }
  }

  // ── Clotting and platelets ──
  if (f.inr && c.has('vka') && f.inr.value > R.inrAboveRange) {
    out.push({ rule: 'inr-warfarin', invId: f.inr.invId, at: f.inr.t, severity: f.inr.value >= R.inrRedFrom ? 'major' : 'caution',
      message: `INR ${f.inr.value} on ${at(f.inr)}: above the usual warfarin range (2–3). Omit or reduce ${name} as the clotting review sets out; check for bleeding.` });
  }
  if (any(c, ['lmwh', 'heparin'])) {
    if (f.pltFall) {
      out.push({ rule: 'plt-fall', invId: f.pltFall.investigationId, at: f.pltFall.at, severity: 'major',
        message: `${f.pltFall.title} (${dateText(f.pltFall.at)}). Score the 4Ts; if HIT is likely, stop all heparin (including ${name}) and discuss a non-heparin anticoagulant with haematology.` });
    } else if (f.plt && f.plt.value < R.pltLowBelow) {
      out.push({ rule: 'plt-low', invId: f.plt.invId, at: f.plt.t, severity: 'major',
        message: `Platelets ${rnd(f.plt.value, 0)} on ${at(f.plt)}: bleeding risk on ${name}. Review whether it is still needed; check for HIT if heparin was started in the last 5–10 days.` });
    }
  }
  if (f.inrSurgery && any(c, ['lmwh', 'heparin', 'doac', 'vka', 'antiplatelet'])) {
    out.push({ rule: 'inr-surgery', invId: f.inrSurgery.investigationId, at: f.inrSurgery.at, severity: 'caution',
      message: `${f.inrSurgery.title}: plan when ${name} stops before theatre (and any bridging) with the surgeon.` });
  }

  // ── Liver ──
  const liver = (f.transX && f.transX.value >= R.altMultiple) || (f.biliX && f.biliX.value >= R.biliMultiple);
  if (liver) {
    const what = [f.transX && f.transX.value >= R.altMultiple ? `${f.transX.label} (${rnd(f.transX.value)}× the upper limit) on ${at(f.transX)}` : '',
      f.biliX && f.biliX.value >= R.biliMultiple ? `bilirubin ${rnd(f.biliX.value)}× the upper limit on ${at(f.biliX)}` : ''].filter(Boolean).join(' and ');
    const src = f.transX && f.transX.value >= R.altMultiple ? f.transX : f.biliX!;
    if (c.has('paracetamol')) {
      out.push({ rule: 'liver-paracetamol', invId: src.invId, at: src.t, severity: 'caution',
        message: f.child
          ? `${what}: paracetamol with liver injury. Check the total given in 24 hours. ${BNFC}`
          : `${what}: paracetamol with liver injury. Adult maximum 4 g a day; at most 15 mg/kg per dose (about 3 g a day) if under 50 kg, malnourished, alcohol excess or liver disease. Review with a senior whether to continue.` });
    } else if (any(c, ['methotrexate', 'hepatotoxic_tb'])) {
      out.push({ rule: 'liver-hepatotoxic', invId: src.invId, at: src.t, severity: 'major',
        message: `${what}: ${name} is hepatotoxic. Hold it and review with a senior (or the TB / specialist team).` });
    }
  }

  // ── Glucose ──
  if (f.glucose) {
    if (f.glucose.value < R.glucoseLowBelow && any(c, ['insulin', 'sulfonylurea'])) {
      out.push({ rule: 'glucose-low', invId: f.glucose.invId, at: f.glucose.t, severity: f.glucose.value < R.glucoseLowRedBelow ? 'major' : 'caution',
        message: `Glucose ${f.glucose.value} mmol/L on ${at(f.glucose)}: hypoglycaemia on ${name}. Review the dose before the next one; check the glucose before each dose.` });
    }
    if (f.glucose.value > R.glucoseHighAbove && c.has('corticosteroid')) {
      out.push({ rule: 'glucose-high', invId: f.glucose.invId, at: f.glucose.t, severity: 'caution',
        message: `Glucose ${f.glucose.value} mmol/L on ${at(f.glucose)}: ${name} raises glucose further. Check the glucose at least twice a day and adjust the diabetes treatment.` });
    }
  }
  return out;
}

export interface ResultsRxMed { name: string; route?: string }

/** The result warnings for these medicines (systemic routes only), red first. */
export function resultFlags(meds: Array<ResultsRxMed | string>, facts: ResultFacts): ResultFlag[] {
  const out: ResultFlag[] = [];
  const seen = new Set<string>();
  for (const m of meds) {
    const med = typeof m === 'string' ? { name: m } : m;
    const name = (med.name || '').trim();
    if (!name || !isSystemicRoute(med.route)) continue;
    const c = rxClasses(name);
    if (!c.size) continue;
    for (const h of hitsFor(name, c, facts)) {
      const id = `labrx:${h.rule}:${h.invId}|${name}`;
      if (seen.has(id)) continue;
      seen.add(id);
      out.push({ id, medication: name, severity: h.severity, message: h.message, ...(h.action ? { action: h.action } : {}), ...(h.at != null ? { resultAt: h.at } : {}) });
    }
  }
  const ORDER: Record<Sev, number> = { major: 0, caution: 1, info: 2 };
  return out.sort((a, b) => ORDER[a.severity] - ORDER[b.severity]);
}

/** "from 3 days ago" for a flag's result. */
export const flagAgeText = (f: ResultFlag, now: Date = new Date()) => (f.resultAt != null ? `from ${resultAgeText(f.resultAt, now)}` : '');

/** Warnings that need a one-line reason to continue (information notes do not). */
export const needsReason = (f: ResultFlag) => f.severity !== 'info';
export const MIN_REASON = 5;

/** One line per continued warning, for the prescription's saved notes / instructions. */
export function resultOverrideText(flags: ResultFlag[], reasons: Record<string, string>, now: Date = new Date()): Record<string, string> {
  const byMed: Record<string, string> = {};
  for (const f of flags) {
    const why = (reasons[f.id] || '').trim();
    if (!needsReason(f) || !why) continue;
    const age = flagAgeText(f, now);
    const line = `RESULT WARNING continued — ${f.message.split('. ')[0]}${age ? ` (${age})` : ''}: ${why}`;
    byMed[f.medication] = [byMed[f.medication], line].filter(Boolean).join('; ');
  }
  return byMed;
}
