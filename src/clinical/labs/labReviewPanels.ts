/**
 * The panels beyond the blood count and electrolytes: liver function and
 * serum proteins, clotting, glucose and HbA1c, calcium (albumin-corrected),
 * magnesium and phosphate, blood gases, and the inflammatory markers.
 *
 * Same rule as the rest of the review: each value is measured against the
 * MIDDLE of its normal range; a value below has a deficit calculated and a
 * correction built, a value above has the measures to bring it down. Where
 * a midpoint is not a safe treatment target (INR, fibrinogen, glucose in a
 * diabetic) the card says so and gives the safe target beside it.
 *
 * Reuses the engine: the acid–base algorithm (interpretAcidBase), the
 * preparation plans for calcium, magnesium and phosphate (correctionPlan via
 * engineFor), and the LRINEC score from the hand-infection review.
 *
 * DRAFT clinical content — wording, thresholds and doses await consultant
 * sign-off.
 */
import { interpretAcidBase } from '../../services/clinicianAssistant/engine/modules/abg';
import type { CorrectionPlan } from '../../services/clinicianAssistant/engine/replacement';
import { lrinecIn } from '../conditions/handInfection';
import type { Correction, ReviewPatient, ReviewedValue } from './labReview';
import { f, ok, rd } from './labReviewUtil';

export interface PanelInterpretation { key: string; title: string; pattern: string[]; actions: string[] }

export interface PanelCtx {
  values: ReviewedValue[];
  get: (key: string) => ReviewedValue | undefined;
  who: ReviewPatient;
  W: number | null;
  egfr: number | null;
  corrections: Correction[];
  alerts: string[];
  checks: string[];
  engineFor: (id: string) => CorrectionPlan | undefined;
  /** Engine finding ids present (e.g. coag.dic). */
  findingIds: Set<string>;
}

const NEED_W = 'Enter the weight to calculate the amounts.';
const KPA = 0.1333;
const val = (v: ReviewedValue) => v.value as number;
const k = (v: ReviewedValue) => v.key ?? '';
const measured = (v: ReviewedValue, label = v.label) =>
  `${label} ${f(v.value, k(v))} ${v.unit}${ok(v.low) && ok(v.high) ? ` (range ${f(v.low, k(v))}–${f(v.high, k(v))})` : ok(v.high) ? ` (range < ${f(v.high, k(v))})` : ''}`.trim();
const midText = (v: ReviewedValue) =>
  ok(v.target) ? `${f(v.target, k(v))} ${v.unit} (midpoint)`.replace(/\s+\(/, ' (') : ok(v.high) ? `below ${f(v.high, k(v))} ${v.unit} (one-sided range — no midpoint)` : '—';
const excessLine = (v: ReviewedValue) =>
  ok(v.target) ? `Excess above the midpoint: ${f(val(v), k(v))} − ${f(v.target, k(v))} = ${f(val(v) - v.target, k(v))} ${v.unit}.`
    : ok(v.high) ? `${rd(val(v) / v.high, 1)} × the upper limit (${f(v.high, k(v))} ${v.unit}).` : '';
const deficitLine = (v: ReviewedValue) =>
  ok(v.target) ? `Deficit to the midpoint: ${f(v.target, k(v))} − ${f(val(v), k(v))} = ${f(v.target - val(v), k(v))} ${v.unit}.` : '';
const timesUln = (v: ReviewedValue | undefined) => (v && ok(v.high) && v.high > 0 ? val(v) / v.high : null);
const isHigh = (v?: ReviewedValue): v is ReviewedValue => v?.status === 'high';
const isLow = (v?: ReviewedValue): v is ReviewedValue => v?.status === 'low';

export function reviewPanels(c: PanelCtx): PanelInterpretation[] {
  const panels: PanelInterpretation[] = [];
  const push = (p: PanelInterpretation | null) => { if (p && (p.pattern.length || p.actions.length)) panels.push(p); };
  push(minerals(c));
  push(glucose(c));
  push(liver(c));
  push(proteins(c));
  push(clotting(c));
  push(gas(c));
  push(inflammation(c));
  return panels;
}

// ───────────────────────── calcium, magnesium, phosphate ─────────────────────────

function minerals(c: PanelCtx): PanelInterpretation | null {
  const { get, W, who, corrections, alerts } = c;
  const pattern: string[] = [];
  const actions: string[] = [];
  const child = who.age !== null && who.age < 12;
  const ca = get('calcium'), corr = get('calcium_corr'), ica = get('ionisedCalcium'), alb = get('albumin');
  const mg = get('magnesium'), po4 = get('phosphate');
  if (!ca && !ica && !mg && !po4) return null;

  // ── Calcium ──
  const use = corr ?? ca ?? ica;
  if (use) {
    const label = use.key === 'calcium_corr' ? 'Albumin-corrected calcium' : use.key === 'ionisedCalcium' ? 'Ionised calcium' : 'Calcium';
    const v = val(use);
    const calc: string[] = [];
    if (corr && ca && alb) {
      calc.push(`Corrected calcium = measured + 0.02 × (40 − albumin) = ${f(val(ca), 'calcium')} + 0.02 × (40 − ${f(val(alb), 'albumin')}) = ${f(v, 'calcium')} mmol/L.`);
      pattern.push(`Albumin-corrected calcium ${f(v, 'calcium')} mmol/L (measured ${f(val(ca), 'calcium')}, albumin ${f(val(alb), 'albumin')} g/L)${ca.status !== corr.status ? ` — the correction changes the answer: measured looks ${ca.status}, corrected is ${corr.status}.` : '.'}`);
    } else if (ca && !alb && !ica) {
      pattern.push('Calcium without albumin: a low albumin makes total calcium look low — check albumin or ionised calcium before treating a mild low.');
    }
    if (use.status === 'low') {
      const severe = use.key === 'ionisedCalcium' ? v < 0.9 : v < 1.9;
      if (ok(use.target)) {
        const d = rd(use.target - v, 2);
        calc.push(deficitLine(use));
        if (W) {
          const mmol = rd(0.2 * W * d, 1);
          calc.push(`Extracellular calcium deficit = 0.2 × weight × deficit = 0.2 × ${W} × ${d} ≈ ${mmol} mmol ≈ ${Math.round(mmol / 0.226)} mL of 10% calcium gluconate (2.26 mmol per 10 mL).`);
          calc.push('Bone takes up calcium as it is given, so this fills the blood only for hours — an infusion or oral calcium must follow until the cause is treated.');
        } else calc.push(NEED_W);
      }
      if (severe) alerts.push(`${label} ${f(v, 'calcium')} mmol/L — severe hypocalcaemia. ECG (long QT); look for tingling, tetany, spasm or seizures.`);
      corrections.push({
        key: 'calcium', kind: 'deficit', urgency: severe ? 'urgent' : 'routine',
        title: 'Low calcium (hypocalcaemia) — correction to the midpoint',
        measured: measured(use, label), target: midText(use), calculation: calc,
        plan: [
          mg && isLow(mg) ? 'Replace magnesium FIRST (see the magnesium card) — calcium will not hold while magnesium is low.' : 'Check magnesium and replace it if low — calcium will not hold while magnesium is low.',
          `Symptoms (tingling, tetany, carpopedal spasm, seizure, long QT) or corrected calcium below 1.9: 10% calcium gluconate 10–20 mL in 50–100 mL of 5% dextrose IV over 10 minutes with cardiac monitoring${child && W ? ` (child: 0.5 mL/kg = ${rd(Math.min(W * 0.5, 20), 0)} mL, max 20 mL)` : ''}; then 100 mL of 10% calcium gluconate in 1 L of 5% dextrose or 0.9% saline, starting at 50 mL/h and adjusted to 4–6 hourly levels.`,
          'Mild, no symptoms: oral calcium 1–1.5 g of elemental calcium a day in divided doses (e.g. calcium carbonate 1.25 g = 500 mg calcium, two or three times a day) with vitamin D; alfacalcidol in kidney failure or after thyroid/parathyroid surgery.',
          'Find the cause: low albumin, vitamin D deficiency, after thyroid or parathyroid surgery, massive transfusion (citrate), pancreatitis, kidney failure (high phosphate), rhabdomyolysis, sepsis. Send phosphate, PTH and vitamin D.',
        ],
        limits: [
          'Calcium is very irritant: use a large vein and check the site often — extravasation causes skin necrosis. Calcium chloride only through a central line.',
          'Never in the same line as bicarbonate or phosphate (it precipitates). Care with digoxin.',
        ],
        monitoring: ['Calcium 4–6 hourly on an infusion, then daily.', 'ECG while low or on IV calcium.', 'Magnesium, phosphate and albumin.'],
        engine: c.engineFor('lyte.hypocalcaemia'),
      });
    } else if (use.status === 'high') {
      const ionised = use.key === 'ionisedCalcium';
      const urgency = (ionised ? v >= 1.6 : v >= 3.5) ? 'emergency' : (ionised ? v >= 1.45 : v >= 3.0) ? 'urgent' : 'routine';
      if (urgency !== 'routine') alerts.push(`${label} ${f(v, 'calcium')} mmol/L — ${urgency === 'emergency' ? 'hypercalcaemic crisis' : 'severe hypercalcaemia'}. ECG; start IV saline.`);
      corrections.push({
        key: 'calcium', kind: 'excess', urgency,
        title: 'High calcium (hypercalcaemia) — measures',
        measured: measured(use, label), target: midText(use),
        calculation: [...calc, excessLine(use)].filter(Boolean),
        plan: [
          'Rehydrate: 0.9% saline 3–4 L over 24 hours if the heart and kidneys allow (less, with close review, in heart failure or oliguria). Dehydration drives the calcium up.',
          'Stop calcium and vitamin D supplements, thiazides and lithium.',
          'After rehydration, if still above 3.0 or the cause is cancer: zoledronic acid 4 mg IV over at least 15 minutes (reduce in kidney impairment) — works over 2–4 days.',
          'Find the cause: PTH (high or normal = hyperparathyroidism), myeloma screen (globulin, protein electrophoresis), chest X-ray and cancer search, long immobilisation (burns, spinal injury), vitamin D excess.',
          'Furosemide only once rehydrated and only for fluid overload — not to lower the calcium.',
        ],
        limits: ['Do not give a bisphosphonate before rehydration, or full dose with poor kidney function.'],
        monitoring: ['Calcium, kidney function and fluid balance daily.', 'ECG if above 3.0.'],
        engine: c.engineFor('lyte.hypercalcaemia'),
      });
    }
  }

  // ── Magnesium ──
  if (mg && (mg.status === 'low' || mg.status === 'high')) {
    const v = val(mg);
    const renal = c.egfr !== null && c.egfr < 30;
    if (mg.status === 'low') {
      const severe = v < 0.5;
      if (v < 0.4) alerts.push(`Magnesium ${f(v, 'magnesium')} mmol/L — severe. ECG; risk of arrhythmia and seizures.`);
      corrections.push({
        key: 'magnesium', kind: 'deficit', urgency: severe ? 'urgent' : 'routine',
        title: 'Low magnesium (hypomagnesaemia) — correction to the midpoint',
        measured: measured(mg), target: midText(mg),
        calculation: [
          deficitLine(mg),
          'Body magnesium is 99% inside cells and bone, so the blood level cannot be turned into a deficit in mmol — replacement is given in standard amounts and titrated to the level.',
          severe ? 'Severe (below 0.5): magnesium sulfate 20 mmol (5 g = 10 mL of 50%) IV.' : 'Moderate: 10–20 mmol a day by mouth, or 8–12 mmol IV if nil by mouth.',
          ...(child && W ? [`Child: 0.1–0.2 mmol/kg = ${rd(W * 0.1, 1)}–${rd(Math.min(W * 0.2, 20), 1)} mmol IV over 30–60 minutes (max 20 mmol).`] : []),
          '1 g of magnesium sulfate = about 4 mmol of magnesium.',
        ].filter(Boolean),
        plan: [
          severe ? `Magnesium sulfate 20 mmol (5 g) in 250–500 mL of 0.9% saline or 5% dextrose IV over 4–12 hours${renal ? ' — HALVE the dose: eGFR below 30' : ''}.` : 'Oral magnesium 10–20 mmol a day in divided doses with food (diarrhoea limits the dose), or IV 8–12 mmol over 2–4 hours if nil by mouth.',
          'Arrhythmia (torsades) or seizures: 8 mmol (2 g) magnesium sulfate IV over 10–15 minutes, whatever the level.',
          'Replace potassium and calcium alongside — neither corrects while magnesium is low.',
          'Find the loss: diuretics, proton pump inhibitors, diarrhoea, fistula or high stoma output, refeeding, alcohol, aminoglycosides.',
        ],
        limits: ['No faster than 20 mmol over 4 hours outside an arrest or eclampsia protocol.', 'Kidney impairment: reduce the dose and check the level before each further dose — magnesium accumulates.'],
        monitoring: ['Magnesium daily while replacing.', 'Tendon reflexes and breathing rate during IV infusion — loss of reflexes is the first sign of excess.'],
        engine: c.engineFor('lyte.hypomagnesaemia'),
      });
    } else {
      const urgency = v >= 3 ? 'emergency' : v >= 2 ? 'urgent' : 'routine';
      if (v >= 2) alerts.push(`Magnesium ${f(v, 'magnesium')} mmol/L — high. Check reflexes, breathing and blood pressure.`);
      corrections.push({
        key: 'magnesium', kind: 'excess', urgency,
        title: 'High magnesium (hypermagnesaemia) — measures',
        measured: measured(mg), target: midText(mg), calculation: [excessLine(mg)],
        plan: [
          'Stop all magnesium: magnesium sulfate infusions, magnesium antacids and laxatives (milk of magnesia, Epsom salts).',
          'Loss of reflexes, low blood pressure, slow pulse or slow breathing: 10% calcium gluconate 10–20 mL IV over 10 minutes (antagonises magnesium).',
          'IV fluids and furosemide if the kidneys work; dialysis if kidney failure and symptomatic.',
        ],
        limits: [], monitoring: ['Magnesium 6–12 hourly until falling.', 'Reflexes, breathing, ECG.'],
      });
    }
  }

  // ── Phosphate ──
  if (po4 && (po4.status === 'low' || po4.status === 'high')) {
    const v = val(po4);
    if (po4.status === 'low') {
      const severe = v < 0.32;
      if (severe) alerts.push(`Phosphate ${f(v, 'phosphate')} mmol/L — severe. Risk of breathing-muscle weakness, heart failure and haemolysis.`);
      const calc = [deficitLine(po4), 'Phosphate is mostly inside cells; the dose is weight-based and titrated to the level, not calculated from a deficit.'];
      if (W) calc.push(severe
        ? `Severe (< 0.32): 0.32 mmol/kg = ${rd(Math.min(W * 0.32, 50), 0)} mmol IV over 12–24 hours (max 50 mmol).`
        : v < 0.6 ? `Moderate (0.32–0.6): 0.16 mmol/kg = ${rd(Math.min(W * 0.16, 50), 0)} mmol IV over 12 hours, or oral.` : 'Mild: oral phosphate.');
      else calc.push(NEED_W);
      corrections.push({
        key: 'phosphate', kind: 'deficit', urgency: severe ? 'urgent' : 'routine',
        title: 'Low phosphate (hypophosphataemia) — correction to the midpoint',
        measured: measured(po4), target: midText(po4), calculation: calc,
        plan: [
          'IV if severe, symptomatic or nil by mouth: potassium phosphate or sodium glycerophosphate (check which your unit stocks and how much potassium it carries) diluted, over 12–24 hours.',
          'Mild with a working gut: oral phosphate (e.g. Phosphate-Sandoz 1–2 tablets three times a day).',
          `If feeding has just started in a malnourished patient, this is REFEEDING SYNDROME: slow the feed to 10 kcal/kg/day${W ? ` (= ${Math.round(W * 10)} kcal)` : ''}, give thiamine 100 mg before feeding, and replace phosphate, potassium and magnesium daily.`,
          'Other causes: insulin or glucose infusion, alcohol, antacids that bind phosphate, recovery from DKA, burns diuresis.',
        ],
        limits: ['No faster than 20 mmol over 6 hours peripherally (risk of low calcium and arrhythmia).', 'Halve the dose in kidney impairment; count the potassium in potassium phosphate.', 'Never in the same line as calcium.'],
        monitoring: ['Phosphate, calcium, potassium and magnesium daily until stable.'],
        engine: c.engineFor('lyte.hypophosphataemia'),
      });
    } else {
      const caV = use ? val(use) : null;
      corrections.push({
        key: 'phosphate', kind: 'excess', urgency: v >= 2.5 ? 'urgent' : 'routine',
        title: 'High phosphate (hyperphosphataemia) — measures',
        measured: measured(po4), target: midText(po4),
        calculation: [excessLine(po4), ...(ok(caV) ? [`Calcium × phosphate product = ${f(caV, 'calcium')} × ${f(v, 'phosphate')} = ${rd(caV * v, 1)} mmol²/L²${caV * v > 4.4 ? ' — above 4.4: risk of calcium deposits in vessels and soft tissue.' : '.'}`] : [])],
        plan: [
          'Exclude a haemolysed or old sample first (falsely high).',
          'Usually the kidneys: treat the kidney injury; low-phosphate diet (less dairy, processed meat, cola) and a phosphate binder with meals (calcium carbonate) in chronic kidney disease.',
          'Look for cell breakdown: crush injury, rhabdomyolysis (CK), tumour lysis, large burns or dead tissue — debride, fluids.',
          'Treat low calcium only if symptomatic while phosphate is very high (risk of deposits).',
        ],
        limits: [], monitoring: ['Phosphate, calcium and kidney function daily if acute.'],
      });
    }
  }

  if (mg && isLow(mg) && (isLow(get('k')) || (use && isLow(use)))) pattern.push('Low magnesium with low potassium or calcium — the magnesium must be corrected first or the others will not hold.');
  if (po4 && isLow(po4) && alb && isLow(alb)) pattern.push('Low phosphate with low albumin — think of malnutrition and refeeding when feeding starts.');
  if (use && isHigh(use) && po4 && isLow(po4)) pattern.push('High calcium with low phosphate — the pattern of hyperparathyroidism (or cancer making a PTH-like hormone); send PTH.');
  if (use && isLow(use) && po4 && isHigh(po4)) pattern.push('Low calcium with high phosphate — kidney failure, cell breakdown (rhabdomyolysis, tumour lysis) or hypoparathyroidism.');
  for (const v of [use, mg, po4]) if (v && v.status === 'normal') pattern.push(`${v === use && use?.key === 'calcium_corr' ? 'Corrected calcium' : v!.label} within range (${f(v!.value, k(v!))} ${v!.unit}).`);
  if (corrections.some(x => ['calcium', 'magnesium', 'phosphate'].includes(x.key))) actions.push('Repeat calcium, magnesium, phosphate and albumin after replacement (daily while correcting).');
  return { key: 'minerals', title: 'Calcium, magnesium and phosphate — interpretation', pattern, actions };
}

// ───────────────────────────── glucose and HbA1c ─────────────────────────────

function glucose(c: PanelCtx): PanelInterpretation | null {
  const { get, W, who, corrections, alerts } = c;
  const g = get('glucose'), a1c = get('hba1c');
  if (!g && !a1c) return null;
  const pattern: string[] = [];
  const actions: string[] = [];
  const child = who.age !== null && who.age < 12;

  if (g) {
    const v = val(g);
    const fasting = /fast/i.test(g.label);
    if (g.status === 'low') {
      const emergency = v < 3;
      alerts.push(`Glucose ${f(v)} mmol/L — hypoglycaemia. Treat now, recheck in 15 minutes.`);
      corrections.push({
        key: 'glucose', kind: 'deficit', urgency: emergency ? 'emergency' : 'urgent',
        title: 'Low glucose (hypoglycaemia) — correction',
        measured: measured(g), target: midText(g),
        calculation: [
          deficitLine(g),
          'Not given as a calculated amount: 15–20 g of quick glucose raises the level within 15 minutes; recheck and repeat (up to 3 times) until above 4.0, then give a longer-acting carbohydrate.',
          ...(W && (child || W < 40) ? [`Child IV dose: 10% dextrose 2 mL/kg = ${Math.round(W * 2)} mL.`] : []),
        ].filter(Boolean),
        plan: [
          'Awake and able to swallow: 15–20 g quick sugar — 4–5 glucose tablets, 150–200 mL fruit juice or a soft drink, or 3–4 teaspoons of sugar in water. Recheck in 15 minutes.',
          'Drowsy, fitting or nil by mouth: 10% dextrose 150–200 mL IV over 15 minutes (or 50% dextrose 25–50 mL into a large vein if 10% is not available — it is irritant); glucagon 1 mg IM if there is no IV access.',
          'Then a meal or snack with starch (bread, pap, rice); if nil by mouth, a dextrose-containing infusion.',
          'Find the cause: insulin or sulfonylurea (glibenclamide, gliclazide) given while not eating, missed meals around theatre, sepsis, liver failure, alcohol, adrenal insufficiency. Review the diabetes drugs before the next dose.',
        ],
        limits: ['Do not omit basal insulin in a type 1 diabetic — reduce it and give glucose.', '50% dextrose damages veins and tissue if it leaks — large vein, check the site.'],
        monitoring: ['Capillary glucose every 15 minutes until above 4.0, then hourly for 4 hours, then 4-hourly.'],
      });
    } else if (g.status === 'high') {
      const calc: string[] = [excessLine(g)];
      const na = get('na'), urea = get('urea');
      if (na && v > 10) {
        const naC = val(na) + 2.4 * (v - 5.5) / 5.5;
        calc.push(`Glucose-corrected sodium = Na + 2.4 × (glucose − 5.5) ÷ 5.5 = ${f(val(na), 'na')} + 2.4 × (${f(v)} − 5.5) ÷ 5.5 = ${rd(naC, 0)} mmol/L.`);
        const osm = 2 * val(na) + v + (urea ? val(urea) : 0);
        calc.push(`Serum osmolality ≈ 2 × Na + glucose${urea ? ' + urea' : ''} = ${rd(osm, 0)} mOsm/kg${osm > 320 ? ' — above 320: hyperosmolar (HHS) range.' : '.'}`);
        if (osm > 320 && v >= 30) alerts.push(`Glucose ${f(v)} mmol/L with osmolality ≈ ${rd(osm, 0)} — hyperosmolar hyperglycaemic state likely. Senior review; slow IV fluid replacement.`);
      }
      if (W) {
        calc.push(`If insulin is needed: starting total daily dose 0.3–0.5 units/kg = ${Math.round(W * 0.3)}–${Math.round(W * 0.5)} units a day — half as basal (long-acting or NPH at night), half as soluble insulin split before the three meals. Use the lower end if elderly, thin, eating poorly or eGFR below 45.`);
        if (v >= 14) calc.push(`If DKA is confirmed: fixed-rate insulin 0.1 unit/kg/h = ${rd(W * 0.1, 1)} units/h with IV fluids, per the DKA protocol.`);
      } else calc.push(NEED_W);
      if (v >= 20) alerts.push(`Glucose ${f(v)} mmol/L — check ketones and a blood gas now (DKA or HHS).`);
      corrections.push({
        key: 'glucose', kind: 'excess', urgency: v >= 30 ? 'emergency' : v >= 20 ? 'urgent' : 'routine',
        title: 'High glucose (hyperglycaemia) — measures',
        measured: measured(g), target: `${midText(g)}; in a diabetic inpatient aim 6–10 mmol/L (4–12 acceptable) — tighter than that risks hypoglycaemia`,
        calculation: calc,
        plan: [
          v >= 11 ? 'Check ketones (capillary or urine) and, if ketones are ≥ 3 or bicarbonate is below 15, a blood gas — DKA needs the DKA protocol.' : 'Repeat as a fasting sample if this was random.',
          'Find what pushed it up: wound or other infection (the commonest cause here), steroids, dextrose infusions, missed diabetes medicine, pain and stress after surgery.',
          'Persistently above 12 mmol/L on two readings: start or increase insulin (dose above) and review with the medical team; above 10 delays wound healing and raises infection risk.',
          fasting ? (v >= 7 ? 'Fasting glucose 7.0 or above is in the diabetes range — confirm with HbA1c or a repeat fasting test.' : 'Fasting glucose 5.6–6.9 is impaired fasting glucose (prediabetes) — check HbA1c.') : (v >= 11.1 ? 'Random glucose 11.1 or above with symptoms is diagnostic of diabetes — send HbA1c.' : 'Send HbA1c if not done in the last 3 months.'),
        ],
        limits: ['Do not use sliding-scale insulin alone for more than 24 hours — give basal insulin.', 'Metformin: stop if eGFR below 30, before contrast, or if the patient is septic or dehydrated.'],
        monitoring: ['Capillary glucose before meals and at bedtime (hourly on an insulin infusion).', 'Ketones daily while above 14 in a type 1 diabetic.'],
      });
    }
    if (g.status === 'normal') pattern.push(`Glucose within range (${f(v)} mmol/L${fasting ? ', fasting' : ''}).`);
    else if (g.status === 'high') pattern.push(`${fasting ? 'Fasting' : 'Random'} glucose ${f(v)} mmol/L — ${fasting ? (v >= 7 ? 'diabetes range' : 'impaired fasting glucose') : v >= 11.1 ? 'diabetes range' : 'above range (stress, infection, steroids or diabetes)'}.`);
  }

  if (a1c) {
    const v = val(a1c);
    const mmol = Math.round((v - 2.15) * 10.929);
    const eag = rd(1.59 * v - 2.59, 1);
    const band = v >= 6.5 ? 'diabetes range' : v >= 5.7 ? 'prediabetes range' : v < 4 ? 'below range' : 'normal';
    pattern.push(`HbA1c ${f(v)}% (${mmol} mmol/mol) — ${band}; average glucose over the last 2–3 months ≈ ${eag} mmol/L.`);
    if (g && ok(g.value) && Math.abs(val(g) - eag) > 5) pattern.push(`Today's glucose (${f(val(g))}) is far from the HbA1c average (${eag}) — an acute rise (infection, steroids, stress) or a change in control.`);
    const anaemia = get('hb')?.status === 'low';
    pattern.push(`HbA1c is unreliable with sickle cell disease or trait (HbS/HbC), recent blood transfusion, bleeding or haemolysis (all falsely LOW), and with iron deficiency or kidney failure (falsely HIGH)${anaemia ? ' — this patient is anaemic, so read it with caution' : ''}. Use glucose profiles or fructosamine instead.`);
    if (v >= 5.7) {
      const calc = [
        excessLine(a1c),
        `Conversion: mmol/mol = (% − 2.15) × 10.929 = (${f(v)} − 2.15) × 10.929 ≈ ${mmol} mmol/mol.`,
        `Estimated average glucose = 1.59 × HbA1c − 2.59 = ${eag} mmol/L.`,
        'HbA1c falls about 1% (11 mmol/mol) for every 2 mmol/L fall in average glucose sustained over 2–3 months — it cannot be corrected quickly.',
      ];
      corrections.push({
        key: 'hba1c', kind: 'excess', urgency: v > 8.5 ? 'urgent' : 'routine',
        title: 'High HbA1c — measures',
        measured: measured(a1c), target: `${midText(a1c)}; treatment goal in a diabetic usually below 7% (53 mmol/mol); before elective surgery below 8.5% (69 mmol/mol)`,
        calculation: calc,
        plan: [
          v >= 6.5 ? 'Diabetes range: confirm with a second test if there are no symptoms; start or intensify treatment with the medical/diabetes team (diet, metformin if eGFR ≥ 30, add others or insulin as needed).' : 'Prediabetes: diet and activity advice; repeat HbA1c yearly.',
          v > 8.5 ? 'Above 8.5% (69 mmol/mol): defer ELECTIVE surgery (flaps, grafts, aesthetic surgery) until control is improved — wound infection and flap failure are much more likely. Do not delay urgent surgery; control the glucose around it.' : 'Elective surgery can proceed with peri-operative glucose monitoring.',
          'Screen for complications that affect the plastic surgery plan: feet (neuropathy, pulses, ulcers), kidneys (eGFR, urine protein), eyes.',
          'Peri-operative plan: capillary glucose every 2–4 hours around theatre; diabetic patients first on the list.',
        ],
        limits: [], monitoring: ['HbA1c every 3 months until at target.'],
      });
    } else if (v < 4) {
      actions.push('Low HbA1c: check for haemoglobinopathy (sickle cell genotype), recent transfusion or bleeding, and for repeated hypoglycaemia if on diabetes drugs.');
    }
  }
  return { key: 'glucose', title: 'Glucose and HbA1c — interpretation', pattern, actions };
}

// ───────────────────────────── liver function ─────────────────────────────

function liver(c: PanelCtx): PanelInterpretation | null {
  const { get, corrections, alerts, who } = c;
  const alt = get('alt'), ast = get('ast'), alp = get('alp'), ggt = get('ggt');
  const bili = get('bilirubinTotal'), dbil = get('bilirubinDirect'), ibil = get('bili_indirect');
  if (!alt && !ast && !alp && !ggt && !bili && !dbil) return null;
  const pattern: string[] = [];
  const actions: string[] = [];
  const child = who.age !== null && who.age < 18;

  // Pattern of injury using the report's own upper limits.
  const altX = timesUln(alt), alpX = timesUln(alp);
  let kind: 'hepatocellular' | 'cholestatic' | 'mixed' | null = null;
  if (ok(altX) && ok(alpX) && alpX > 0 && (isHigh(alt) || isHigh(alp))) {
    const r = altX / alpX;
    kind = r > 5 ? 'hepatocellular' : r < 2 ? 'cholestatic' : 'mixed';
    pattern.push(`R ratio = (ALT ÷ its upper limit) ÷ (ALP ÷ its upper limit) = ${rd(altX, 1)} ÷ ${rd(alpX, 1)} = ${rd(r, 1)} — ${kind} pattern (above 5 hepatocellular, below 2 cholestatic).`);
  }
  if (alt && ast && val(alt) > 0 && (isHigh(alt) || isHigh(ast))) {
    const ratio = val(ast) / val(alt);
    pattern.push(`AST : ALT = ${rd(ratio, 1)}${ratio > 2 ? ' — above 2 suggests alcohol-related liver injury (or muscle injury — check CK).' : ratio > 1 ? ' — above 1: possible cirrhosis, muscle injury or haemolysis.' : ' — below 1: typical of fatty liver, viral hepatitis or drugs.'}`);
  }

  // ── Transaminases ──
  const tx = [alt, ast].filter(isHigh) as ReviewedValue[];
  if (tx.length) {
    const top = tx.reduce((a, b) => ((timesUln(a) ?? 0) >= (timesUln(b) ?? 0) ? a : b));
    const fold = timesUln(top) ?? 1;
    if (fold > 10) alerts.push(`${top.label} ${f(val(top), k(top))} U/L — over 10 × the upper limit: acute liver injury. Check INR, glucose and mental state today.`);
    corrections.push({
      key: 'transaminases', kind: 'excess', urgency: fold > 10 ? 'urgent' : 'routine',
      title: `Raised ${tx.map(x => x.label).join(' and ')} (liver cell injury) — measures`,
      measured: tx.map(x => measured(x)).join('; '), target: tx.map(x => `${x.label} ${midText(x)}`).join('; '),
      calculation: tx.map(x => `${x.label}: ${excessLine(x)} That is ${rd(timesUln(x) ?? 0, 1)} × the upper limit.`),
      plan: [
        'Stop or reduce liver-toxic drugs: herbal and traditional remedies, alcohol, anti-TB drugs (isoniazid, rifampicin, pyrazinamide), co-amoxiclav, fluconazole, methotrexate, statins, high-dose paracetamol.',
        'Paracetamol: no more than 2 g a day while the liver tests are raised (or in adults under 50 kg); if overdose is possible, check a paracetamol level and give N-acetylcysteine without waiting.',
        'Screen: hepatitis B surface antigen and hepatitis C antibody, liver ultrasound, INR and albumin (synthetic function), CK if AST is out of proportion (crush injury, burns, rhabdomyolysis).',
        fold > 10 ? 'Above 10 × the limit: think shock liver after hypotension, drug injury or acute viral hepatitis — urgent senior/medical review.' : 'Mild rise: often fatty liver, drugs or sepsis — repeat in 1–2 weeks.',
        'Before surgery: elective surgery waits until the cause is known if ALT/AST are above 3 × the limit or the INR is raised.',
      ],
      limits: ['Avoid halothane and repeated hepatotoxic anaesthetic exposure; dose-adjust drugs cleared by the liver.'],
      monitoring: [fold > 10 ? 'Liver tests, INR and glucose daily.' : 'Liver tests in 1–2 weeks.'],
    });
  }

  // ── ALP / GGT ──
  const chol = [alp, ggt].filter(isHigh) as ReviewedValue[];
  if (chol.length) {
    const boneLikely = isHigh(alp) && ggt && !isHigh(ggt);
    if (boneLikely) pattern.push('ALP raised with a normal GGT — the ALP is from BONE, not the liver: healing fractures, bone infection, bone secondaries, Paget disease, or growth in a child.');
    if (isHigh(ggt) && !isHigh(alp)) pattern.push('GGT raised alone — alcohol or enzyme-inducing drugs (phenytoin, carbamazepine) are the usual reasons.');
    if (child && isHigh(alp) && alp!.rangeSource === 'built-in') pattern.push('Children and adolescents normally have a much higher ALP (bone growth) — the built-in adult range overcalls it.');
    corrections.push({
      key: 'alp', kind: 'excess', urgency: 'routine',
      title: `Raised ${chol.map(x => x.label).join(' and ')} — measures`,
      measured: chol.map(x => measured(x)).join('; '), target: chol.map(x => `${x.label} ${midText(x)}`).join('; '),
      calculation: chol.map(x => `${x.label}: ${excessLine(x)}`),
      plan: boneLikely ? [
        'Bone source: X-ray the area of concern (fracture, osteomyelitis under a chronic wound or ulcer); calcium, phosphate and vitamin D.',
        'Very high with bone pain or a cancer history: bone scan and cancer search.',
      ] : [
        'Liver ultrasound: dilated bile ducts or stones mean obstruction — surgical/gastroenterology referral.',
        'Drugs that cause cholestasis: co-amoxiclav, flucloxacillin, ceftriaxone (biliary sludge), chlorpromazine, anabolic steroids, parenteral nutrition.',
        'Sepsis itself causes cholestasis — it settles as the infection is treated.',
        'If obstructive jaundice and surgery is planned: vitamin K, hydration to protect the kidneys, and check the INR.',
      ],
      limits: [], monitoring: ['Liver tests in 1–2 weeks (sooner if jaundiced).'],
    });
  }

  // ── Bilirubin ──
  if (isHigh(bili) || isHigh(dbil)) {
    const b = bili ?? dbil!;
    const total = bili ? val(bili) : null;
    const direct = dbil ? val(dbil) : total !== null && ibil ? total - val(ibil) : null;
    const calc = [excessLine(b)];
    let conj: 'conjugated' | 'unconjugated' | 'mixed' | null = null;
    if (ok(total) && ok(direct) && total > 0) {
      const pct = (direct / total) * 100;
      conj = pct > 50 ? 'conjugated' : pct < 20 ? 'unconjugated' : 'mixed';
      calc.push(`Conjugated fraction = ${f(direct, 'bilirubinDirect')} ÷ ${f(total, 'bilirubinTotal')} = ${Math.round(pct)}% — ${conj === 'conjugated' ? 'mostly conjugated (liver or bile duct cause)' : conj === 'unconjugated' ? 'mostly unconjugated (haemolysis, a resolving haematoma or Gilbert)' : 'mixed'}.`);
    }
    if (ok(total)) calc.push(total > 50 ? `Total ${f(total, 'bilirubinTotal')} µmol/L — visible jaundice (above about 50).` : `Total ${f(total, 'bilirubinTotal')} µmol/L — usually not yet visible (visible above about 50).`);
    if (ok(total) && total > 250) alerts.push(`Bilirubin ${f(total, 'bilirubinTotal')} µmol/L — very high. Senior review.`);
    pattern.push(`Raised bilirubin${conj ? ` — ${conj}` : ''}.`);
    corrections.push({
      key: 'bilirubin', kind: 'excess', urgency: ok(total) && total > 250 ? 'urgent' : 'routine',
      title: 'Raised bilirubin (jaundice) — measures',
      measured: [bili ? measured(bili) : '', dbil ? measured(dbil) : ''].filter(Boolean).join('; '),
      target: midText(b), calculation: calc,
      plan: [
        conj === 'unconjugated' ? 'Unconjugated: look for haemolysis — FBC, reticulocytes, blood film, LDH; sickle cell crisis; G6PD deficiency (avoid dapsone, primaquine, sulphonamides, nitrofurantoin); a large haematoma breaking down after injury or surgery.' : 'Conjugated or mixed: liver ultrasound for dilated ducts (stones, tumour), hepatitis B and C screen, drug review, sepsis.',
        'Jaundiced patient going to theatre: vitamin K 10 mg IV if the INR is raised, keep well hydrated (kidneys are at risk — hepatorenal), avoid nephrotoxic drugs, check clotting and glucose.',
        'Itch: colestyramine (if obstructed but partially draining) or antihistamine at night.',
      ],
      limits: [], monitoring: ['Bilirubin and liver tests every 2–3 days while jaundiced.', 'Urine output and creatinine.'],
    });
  }

  // MELD for known chronic liver disease (surgical risk).
  const inr = get('inr'), cr = get('creatinine');
  if (bili && inr && cr && (isHigh(bili) || isHigh(inr))) {
    const bMg = Math.max(val(bili) / 17.1, 1), crMg = Math.min(Math.max(val(cr) / 88.4, 1), 4), i = Math.max(val(inr), 1);
    const meld = Math.round(3.78 * Math.log(bMg) + 11.2 * Math.log(i) + 9.57 * Math.log(crMg) + 6.43);
    pattern.push(`MELD ≈ ${meld} (bilirubin ${rd(bMg, 1)} mg/dL, INR ${f(i, 'inr')}, creatinine ${rd(crMg, 1)} mg/dL) — only meaningful in chronic liver disease: above 15 carries a high risk from elective surgery.`);
  }
  if (isLow(alp)) pattern.push('Low ALP — zinc or magnesium deficiency, malnutrition, or hypothyroidism.');
  if (!tx.length && !chol.length && !isHigh(bili) && !isHigh(dbil)) pattern.push('Liver enzymes and bilirubin within range.');
  if (tx.length || chol.length || isHigh(bili)) actions.push('Repeat the liver function tests and compare — the trend matters more than one value.');
  return { key: 'liver', title: 'Liver function — interpretation', pattern, actions };
}

// ───────────────────────────── serum proteins ─────────────────────────────

function proteins(c: PanelCtx): PanelInterpretation | null {
  const { get, W, corrections, alerts } = c;
  const alb = get('albumin'), tp = get('totalProtein'), glob = get('globulin'), ag = get('ag_ratio');
  if (!alb && !tp && !glob) return null;
  const pattern: string[] = [];
  const actions: string[] = [];
  const inflamed = isHigh(get('crp')) || isHigh(get('wbc'));

  const lowProt = isLow(alb) ? alb : !alb && isLow(tp) ? tp : null;
  if (lowProt) {
    const v = val(lowProt);
    const isAlb = lowProt === alb;
    const calc = [deficitLine(lowProt)];
    if (W && ok(lowProt.target)) {
      const d = lowProt.target - v;
      const grams = Math.round(d * 0.04 * W / (isAlb ? 0.4 : 0.4));
      calc.push(`To raise plasma ${isAlb ? 'albumin' : 'protein'} by ${rd(d, 0)} g/L: plasma volume (0.04 × ${W} = ${rd(0.04 * W, 1)} L) × ${rd(d, 0)} g/L ÷ 0.4 (only 40% stays in the blood) ≈ ${grams} g — about ${Math.ceil(grams / 20)} bottles of 20% albumin (20 g each).`);
      calc.push('That is why a low albumin is NOT corrected by infusion: the albumin leaks into the tissues and is broken down within days. It is corrected by feeding and treating the cause.');
      calc.push(`Protein for wound healing: 1.5 g/kg/day = ${Math.round(W * 1.5)} g of protein a day (2 g/kg = ${Math.round(W * 2)} g in large burns or wounds); energy 25–30 kcal/kg = ${Math.round(W * 25)}–${Math.round(W * 30)} kcal a day.`);
    } else if (!W) calc.push(NEED_W);
    if (isAlb && v < 20) alerts.push(`Albumin ${f(v, 'albumin')} g/L — very low. Expect oedema, poor wound healing and drug-binding problems.`);
    corrections.push({
      key: isAlb ? 'albumin' : 'totalProtein', kind: 'deficit', urgency: isAlb && v < 20 ? 'urgent' : 'routine',
      title: `Low ${isAlb ? 'albumin' : 'total protein'} — correction to the midpoint`,
      measured: measured(lowProt), target: midText(lowProt), calculation: calc,
      plan: [
        'Nutrition first: screen (MUST or the unit tool), dietitian, high-protein diet (eggs, beans, fish, meat, milk, groundnuts), oral supplements between meals; NG feeding if eating less than half of needs for 5 days.',
        inflamed ? 'Infection/inflammation is present — albumin falls in any acute illness and will not rise until the infection is controlled (drain, debride, treat).' : 'Look for inflammation (CRP) — albumin falls in acute illness whatever the diet.',
        'Look for losses: urine protein (nephrotic), wound or burn exudate, fistula, gut losses; and for liver disease (INR, bilirubin).',
        'IV albumin only for specific indications on senior decision (large-volume paracentesis, spontaneous bacterial peritonitis, hepatorenal syndrome, some burns protocols) — not to correct the number.',
        'Low albumin raises the free fraction of some drugs (phenytoin) and makes total calcium look low — use the corrected calcium.',
      ],
      limits: [], monitoring: ['Weight weekly, food chart daily.', 'Albumin every 1–2 weeks — it has a 3-week half-life, so it lags behind the improvement.'],
    });
  }
  if (isHigh(alb)) {
    corrections.push({
      key: 'albumin', kind: 'excess', urgency: 'routine', title: 'High albumin — measures',
      measured: measured(alb), target: midText(alb), calculation: [excessLine(alb)],
      plan: ['Almost always dehydration (haemoconcentration) or a tourniquet left on too long — assess fluid status, rehydrate and repeat.'],
      limits: [], monitoring: ['Repeat with the electrolytes after rehydration.'],
    });
  }
  if (isHigh(glob) || isLow(glob)) {
    const v = val(glob!);
    if (isHigh(glob)) {
      corrections.push({
        key: 'globulin', kind: 'excess', urgency: v > 50 ? 'urgent' : 'routine', title: 'High globulin — measures',
        measured: measured(glob!), target: midText(glob!), calculation: [excessLine(glob!), ...(glob!.rangeSource === 'built-in' && tp && alb ? [`Globulin = total protein − albumin = ${f(val(tp), 'totalProtein')} − ${f(val(alb), 'albumin')} = ${f(v, 'globulin')} g/L.`] : [])],
        plan: [
          'Chronic infection or inflammation is the usual cause: HIV test, hepatitis B and C, TB, chronic osteomyelitis or a long-standing wound infection, autoimmune disease.',
          'Chronic liver disease raises globulin while albumin falls.',
          v > 50 || isHigh(get('calcium_corr') ?? get('calcium')) ? 'Above 50 g/L, or with high calcium, kidney injury or anaemia: serum protein electrophoresis to exclude myeloma.' : 'Serum protein electrophoresis if it stays high without a cause.',
        ],
        limits: [], monitoring: ['Repeat total protein and albumin after treating the cause.'],
      });
    } else {
      pattern.push(`Low globulin (${f(v, 'globulin')} g/L) — protein loss (nephrotic, burns, gut), malnutrition, or antibody deficiency; recurrent infections suggest the last (check immunoglobulins).`);
    }
  }
  if (ag && ok(ag.value)) {
    const r = val(ag);
    pattern.push(`Albumin : globulin ratio ${f(r, 'ag_ratio')}${r < 1 ? ' — below 1: chronic infection or inflammation, chronic liver disease, myeloma, or protein loss with low albumin.' : r > 2.2 ? ' — high: low globulin (antibody deficiency) or dehydration.' : ' — normal.'}`);
  }
  if (tp && alb && isHigh(tp) && !isHigh(alb)) pattern.push('High total protein with a normal albumin — the excess is globulin (see above).');
  if (lowProt && inflamed) pattern.push('Low albumin with raised inflammatory markers — the low albumin is largely the illness itself (albumin is a "negative acute-phase" protein); nutrition still matters.');
  if (!lowProt && !isHigh(alb) && !isHigh(glob) && !isLow(glob)) pattern.push('Serum proteins within range.');
  if (lowProt) actions.push('Refer to the dietitian and start a food chart today.');
  return { key: 'proteins', title: 'Serum proteins — interpretation', pattern, actions };
}

// ───────────────────────────── clotting ─────────────────────────────

function clotting(c: PanelCtx): PanelInterpretation | null {
  const { get, W, corrections, alerts } = c;
  const pt = get('pt'), inr = get('inr'), aptt = get('aptt') ?? get('apttRatio'), fib = get('fibrinogen'), dd = get('ddimer'), plt = get('plt');
  const bt = get('bleedingTime'), ct = get('clottingTime');
  if (!pt && !inr && !aptt && !fib && !dd && !bt && !ct) return null;
  const pattern: string[] = [];
  const actions: string[] = [];

  const extrinsic = isHigh(inr) || (!inr && isHigh(pt));
  const intrinsic = isHigh(aptt);
  if (extrinsic && intrinsic) pattern.push('Both PT/INR and APTT prolonged — the common pathway: DIC (sepsis), liver failure, dilution after massive transfusion or fluids, severe vitamin K deficiency, or anticoagulant overdose.');
  else if (extrinsic) pattern.push('PT/INR prolonged with a normal APTT — warfarin, vitamin K deficiency (poor intake, antibiotics, obstructive jaundice) or early liver disease.');
  else if (intrinsic) pattern.push('APTT prolonged with a normal PT/INR — heparin (or a sample from a heparinised line), haemophilia A/B or von Willebrand disease (ask about bleeding), or a lupus anticoagulant (causes clots, not bleeding).');
  else if (pt || inr || aptt) pattern.push('PT/INR and APTT within range.');
  if (c.findingIds.has('coag.dic') || c.findingIds.has('coag.dicnonovert')) {
    pattern.push('The pattern meets the DIC screen (low platelets, prolonged clotting, low fibrinogen, high D-dimer) — treat the cause (sepsis, dead tissue, crush injury, obstetric) and replace products only for bleeding or a procedure.');
  }

  // ── INR / PT ──
  const ex = inr && isHigh(inr) ? inr : !inr && isHigh(pt) ? pt : null;
  if (ex) {
    const v = val(ex);
    const isInr = ex === inr;
    const urgency = isInr ? (v >= 8 ? 'emergency' : v >= 4.5 ? 'urgent' : 'routine') : (ok(ex.high) && v > ex.high + 6 ? 'urgent' : 'routine');
    if (isInr && v >= 4.5) alerts.push(`INR ${f(v, 'inr')} — high bleeding risk. Check for bleeding; is the patient on warfarin?`);
    const calc = [excessLine(ex)];
    if (W) calc.push(`If plasma is needed: FFP 15 mL/kg = ${Math.round(W * 15)} mL ≈ ${Math.max(1, Math.round(W * 15 / 250))} units (≈ 250 mL each) — raises clotting factors by about 15–20%.`);
    else calc.push(NEED_W);
    corrections.push({
      key: 'inr', kind: 'excess', urgency,
      title: `Prolonged ${isInr ? 'INR' : 'PT'} — measures`,
      measured: measured(ex), target: `${midText(ex)}; the safe target is INR ≤ 1.5 for most surgery (warfarin therapeutic range 2–3)`,
      calculation: calc,
      plan: [
        'On warfarin? INR 5–8 without bleeding: withhold 1–2 doses and restart lower. INR above 8 without bleeding: withhold, vitamin K 1–5 mg by mouth. Major bleeding: stop warfarin, vitamin K 5–10 mg IV slowly plus prothrombin complex concentrate (or FFP 15 mL/kg if not available).',
        'Not on warfarin: vitamin K 10 mg IV slowly over 10–20 minutes (rarely anaphylaxis) once daily for 3 days — for poor intake, long antibiotics, obstructive jaundice or malabsorption. Recheck the INR in 24 hours; no fall means the liver is not making clotting factors.',
        'FFP only for active bleeding or before an urgent procedure — not to correct a number.',
        'Before surgery: INR ≤ 1.5 for most surgery (check the anaesthetist\'s threshold for spinal/epidural); hold enoxaparin decisions until it is known.',
      ],
      limits: ['No IM injections while the INR is high (haematoma).'],
      monitoring: ['INR daily until stable.', 'Wound, drain and flap checks for bleeding.'],
    });
  }

  // ── APTT ──
  if (intrinsic && aptt) {
    const v = val(aptt);
    {
      const calc = [excessLine(aptt)];
      if (aptt.key === 'aptt' && ok(aptt.target)) calc.push(`APTT ratio ≈ ${f(v)} ÷ ${f(aptt.target)} = ${rd(v / aptt.target, 2)} (above 1.5 before surgery: discuss with haematology).`);
      corrections.push({
        key: 'aptt', kind: 'excess', urgency: ok(aptt.target) && v / aptt.target > 2 ? 'urgent' : 'routine',
        title: 'Prolonged APTT — measures',
        measured: measured(aptt), target: `${midText(aptt)}; on an unfractionated heparin infusion the target ratio is 1.5–2.5`,
        calculation: calc,
        plan: [
          'Was the blood taken from a line flushed with heparin, or is the patient on heparin? Repeat from a fresh venepuncture, timed away from the heparin dose.',
          'Ask about bleeding after previous surgery, dental extraction, circumcision or heavy periods, and family history — haemophilia or von Willebrand disease need haematology before surgery.',
          'No bleeding history: a mixing study tells a factor deficiency (corrects) from a lupus anticoagulant (does not) — the latter needs VTE prophylaxis, not plasma.',
          'Heparin overdose with bleeding: stop the infusion; protamine (1 mg per 100 units of heparin given in the last 2 hours, max 50 mg).',
        ],
        limits: [], monitoring: ['APTT 6 hours after any heparin dose change; otherwise repeat once.'],
      });
    }
  }

  // ── Fibrinogen ──
  if (isLow(fib)) {
    const v = val(fib!);
    if (v < 1) alerts.push(`Fibrinogen ${f(v, 'fibrinogen')} g/L — very low. Bleeding risk; check for DIC or massive blood loss.`);
    const calc = [deficitLine(fib!)];
    if (W && ok(fib!.target)) {
      const g = (fib!.target - v) * 0.04 * W;
      calc.push(`Plasma fibrinogen deficit = deficit × plasma volume (0.04 × ${W} = ${rd(0.04 * W, 1)} L) ≈ ${rd(g, 1)} g ≈ ${Math.ceil(rd(g, 2) / 0.2)} units of cryoprecipitate (≈ 0.2 g each) to reach the midpoint.`);
      calc.push(`Usual dose: 1 unit per 10 kg = ${Math.round(W / 10)} units, raising the level by about 0.5 g/L — recheck and repeat.`);
    } else calc.push(NEED_W);
    corrections.push({
      key: 'fibrinogen', kind: 'deficit', urgency: v < 1 ? 'urgent' : 'routine',
      title: 'Low fibrinogen — correction',
      measured: measured(fib!), target: `${midText(fib!)}; the treatment threshold is above 1.5 g/L when bleeding (2.0 in obstetric haemorrhage) — the midpoint is not a transfusion target`,
      calculation: calc,
      plan: [
        'Bleeding or before a procedure with fibrinogen below 1.5: cryoprecipitate (dose above) or fibrinogen concentrate if available.',
        'Not bleeding: treat the cause (sepsis/DIC, liver disease, massive transfusion dilution) and recheck.',
      ],
      limits: [], monitoring: ['Fibrinogen, platelets and clotting after each dose and 6–12 hourly while bleeding.'],
    });
  } else if (isHigh(fib)) pattern.push('Raised fibrinogen — an acute-phase response (infection, inflammation, surgery, pregnancy); adds to clot risk.');

  // ── D-dimer ──
  if (isHigh(dd)) {
    corrections.push({
      key: 'ddimer', kind: 'excess', urgency: 'routine', title: 'Raised D-dimer — measures',
      measured: measured(dd!), target: midText(dd!), calculation: [excessLine(dd!), 'D-dimer is not lowered by treatment — it shows clot is being formed and broken down somewhere.'],
      plan: [
        'It is raised after surgery, trauma, burns, infection, pregnancy and cancer, so it does not prove a clot — use it with the clinical picture.',
        'Calf swelling or pain → leg Doppler; breathlessness, chest pain, low saturation or fast pulse → CT pulmonary angiogram (or treat empirically if very likely and imaging is delayed).',
        'Make sure VTE prophylaxis is prescribed according to the Caprini score, and that the patient is mobilising.',
        'Very high with low platelets and fibrinogen: DIC (see the clotting pattern).',
      ],
      limits: [], monitoring: [],
    });
  }

  // Bleeding and clotting times (older tests still reported).
  if (isHigh(bt)) pattern.push('Prolonged bleeding time — platelet problem: low platelets, aspirin/NSAIDs/clopidogrel, kidney failure (uraemia), or von Willebrand disease.');
  if (isHigh(ct)) pattern.push('Prolonged whole-blood clotting time — a clotting factor problem or heparin; confirm with PT/INR and APTT.');
  if ([pt, inr, aptt].some(isLow)) pattern.push('A shortened clotting time is not a bleeding risk — usually a sample-handling effect.');

  // Readiness for surgery on the clotting results present.
  const ready: string[] = [];
  if (inr) ready.push(`INR ${f(val(inr), 'inr')} ${val(inr) <= 1.5 ? '✓ (≤ 1.5)' : '✗ (needs ≤ 1.5)'}`);
  if (plt) ready.push(`platelets ${f(val(plt), 'plt')} ${val(plt) >= 100 ? '✓' : val(plt) >= 50 ? '— enough for minor surgery only (≥ 100 for major)' : '✗ (needs ≥ 50; ≥ 100 for major)'}`);
  if (fib) ready.push(`fibrinogen ${f(val(fib), 'fibrinogen')} ${val(fib) >= 1.5 ? '✓' : '✗ (needs ≥ 1.5)'}`);
  if (aptt && aptt.key === 'aptt' && ok(aptt.target)) ready.push(`APTT ratio ≈ ${rd(val(aptt) / aptt.target, 2)} ${val(aptt) / aptt.target <= 1.5 ? '✓' : '✗ (needs ≤ 1.5)'}`);
  if (ready.length) actions.push(`Surgery readiness on clotting: ${ready.join('; ')}.`);
  if (extrinsic || intrinsic || isLow(fib)) actions.push('Repeat the clotting screen after treatment and on the morning of surgery.');
  return { key: 'clotting', title: 'Clotting profile — interpretation', pattern, actions };
}

// ───────────────────────────── blood gases ─────────────────────────────

function gas(c: PanelCtx): PanelInterpretation | null {
  const { get, W, corrections, alerts, checks } = c;
  const ph = get('ph'), co2 = get('paco2'), o2 = get('pao2'), hco3 = get('hco3'), be = get('baseExcess'), lac = get('lactate');
  const sat = get('sao2'), fio2 = get('fio2'), cohb = get('cohb'), alb = get('albumin'), na = get('na'), cl = get('cl');
  if (!ph && !co2 && !o2 && !be && !lac && !cohb) return null;
  const pattern: string[] = [];
  const actions: string[] = [];
  const kpa = (v: number) => `${rd(v, 1)} kPa (${Math.round(v / KPA)} mmHg)`;

  const ab = ph && co2 && hco3 ? interpretAcidBase(val(ph), val(co2), val(hco3)) : null;
  if (ab) {
    pattern.push(`${ab.primary === 'normal' ? 'No primary acid–base disturbance' : ab.primary[0].toUpperCase() + ab.primary.slice(1)} (pH ${f(val(ph!), 'ph')}, PaCO₂ ${kpa(val(co2!))}, HCO₃ ${f(val(hco3!), 'hco3')} mmol/L).`);
    if (ab.narrative) pattern.push(ab.narrative);
  } else if (ph && (!co2 || !hco3)) pattern.push('pH without PaCO₂ and bicarbonate — the acid–base disorder cannot be classified.');

  if (na && cl && hco3) {
    const ag = val(na) - val(cl) - val(hco3);
    const agc = alb ? ag + 0.25 * (40 - val(alb)) : ag;
    if (agc >= 3) {
      pattern.push(`Anion gap ${rd(ag, 0)}${alb ? ` (albumin-corrected ${rd(agc, 0)})` : ''} mmol/L${agc > 16 ? ' — raised: lactate, ketones, kidney failure or a toxin.' : ' — normal: a low bicarbonate here means bicarbonate loss (diarrhoea, fistula, saline load, renal tubular acidosis).'}`);
      if (agc > 16 && val(hco3) < 24) {
        const dr = (agc - 12) / (24 - val(hco3));
        pattern.push(`Delta ratio = (AG − 12) ÷ (24 − HCO₃) = ${rd(dr, 1)} — ${dr < 0.4 ? 'below 0.4: mostly a normal-gap (hyperchloraemic) acidosis' : dr < 1 ? '0.4–1: a raised-gap acidosis plus a normal-gap acidosis' : dr <= 2 ? '1–2: a pure raised-gap acidosis' : 'above 2: a raised-gap acidosis plus a metabolic alkalosis (e.g. vomiting)'}.`);
      }
    }
  }

  // ── pH ──
  if (ph && (ph.status === 'low' || ph.status === 'high')) {
    const v = val(ph);
    const acid = ph.status === 'low';
    const metabolic = ab?.primary.startsWith('metabolic') || (!ab && hco3 && (acid ? isLow(hco3) : isHigh(hco3)));
    const resp = ab?.primary.startsWith('respiratory');
    const urgency = acid ? (v < 7.1 ? 'emergency' : v < 7.25 ? 'urgent' : 'routine') : (v > 7.6 ? 'emergency' : v > 7.55 ? 'urgent' : 'routine');
    if (urgency !== 'routine') alerts.push(`pH ${f(v, 'ph')} — severe ${acid ? 'acidaemia' : 'alkalaemia'}. Senior/critical care review.`);
    const calc = [`Hydrogen ion ${acid ? 'excess' : 'deficit'}: pH ${f(v, 'ph')} against a midpoint of ${f(ph.target, 'ph')} — about ${Math.round(10 ** (9 - v))} nmol/L H⁺ against ${Math.round(10 ** (9 - (ph.target ?? 7.4)))} nmol/L.`];
    if (acid && be && val(be) < 0) {
      if (W) {
        const dose = Math.round(0.3 * W * Math.abs(val(be)));
        calc.push(`Bicarbonate deficit from the base excess = 0.3 × weight × |BE| = 0.3 × ${W} × ${Math.abs(val(be))} ≈ ${dose} mmol; if bicarbonate is given at all, give half (${Math.round(dose / 2)} mL of 8.4%) and repeat the gas.`);
      } else calc.push(NEED_W);
    }
    corrections.push({
      key: 'ph', kind: 'excess', urgency,
      title: acid ? 'Acidaemia (low pH) — measures' : 'Alkalaemia (high pH) — measures',
      measured: measured(ph, 'pH'), target: midText(ph), calculation: calc,
      plan: acid ? [
        metabolic ? 'Metabolic: treat the cause — restore perfusion in sepsis or shock (fluids, source control: drain pus, debride dead tissue), insulin and fluids in DKA, treat the kidney injury, replace diarrhoea/fistula losses.' : '',
        resp ? 'Respiratory (high CO₂): the patient is not breathing enough — check airway and conscious level, reverse opioids/sedation (naloxone 100–200 micrograms IV, repeat), sit up, physiotherapy; NIV or ICU if pH below 7.25 and CO₂ rising.' : '',
        'Bicarbonate only if pH below 7.1 in a metabolic acidosis (or with dangerous hyperkalaemia) and after senior review — it does not treat the cause.',
      ].filter(Boolean) : [
        metabolic ? 'Metabolic: usually vomiting, NG drainage or diuretics — 0.9% saline with potassium chloride; replace potassium.' : '',
        resp ? 'Respiratory (low CO₂): pain, anxiety, sepsis, pulmonary embolism, low oxygen — treat the cause; if ventilated, reduce the ventilation.' : '',
        'Check potassium, ionised calcium (falls in alkalosis — tingling, spasm) and magnesium.',
      ].filter(Boolean),
      limits: acid ? ['Bicarbonate: 1 mmol sodium per mL of 8.4%; it lowers potassium and ionised calcium and can worsen a respiratory acidosis.'] : [],
      monitoring: ['Repeat the gas in 1–2 hours while severe, then 4–6 hourly.'],
    });
  }

  // ── Oxygen ──
  const venous = o2 && val(o2) < 6.5 && sat && val(sat) < 80;
  if (venous) checks.push('PaO₂ and saturation are both very low — if this was a VENOUS sample, ignore the oxygen values (pH, bicarbonate and lactate are still usable).');
  if (o2 && isLow(o2) && !venous) {
    const v = val(o2);
    if (v < 8) alerts.push(`PaO₂ ${kpa(v)} — respiratory failure. Oxygen now; senior review.`);
    const calc = [`Deficit to the midpoint: ${rd((o2.target ?? 12) - v, 1)} kPa (${Math.round(((o2.target ?? 12) - v) / KPA)} mmHg).`];
    if (fio2 && ok(fio2.value) && val(fio2) > 0) {
      const pf = v / (val(fio2) / 100);
      calc.push(`P/F ratio = PaO₂ ÷ FiO₂ = ${rd(v, 1)} ÷ ${rd(val(fio2) / 100, 2)} = ${rd(pf, 0)} kPa (${Math.round(pf / KPA)} mmHg)${pf < 13.3 ? ' — severe (ARDS range)' : pf < 26.6 ? ' — moderate impairment' : pf < 40 ? ' — mild impairment' : ''}.`);
    }
    corrections.push({
      key: 'pao2', kind: 'deficit', urgency: v < 8 ? 'urgent' : 'routine',
      title: 'Low oxygen (hypoxaemia) — correction',
      measured: `PaO₂ ${kpa(v)}`, target: `${midText(o2)}; in practice target saturation 94–98% (88–92% if the patient retains CO₂)`,
      calculation: calc,
      plan: [
        'Oxygen to reach the target saturation: nasal cannula 1–4 L/min, face mask 5–10 L/min, non-rebreather 15 L/min if very low.',
        'Find the cause: after surgery — atelectasis (sit up, deep breathing, physiotherapy, pain control), pneumonia, fluid overload (listen, chest X-ray), pulmonary embolism, opioid excess. In burns — inhalation injury and carbon monoxide (check COHb).',
        'PaO₂ below 8 kPa on oxygen, or rising CO₂: critical care review (CPAP/NIV or ventilation).',
      ],
      limits: [], monitoring: ['Continuous pulse oximetry; repeat the gas after changing the oxygen.'],
    });
  } else if (o2 && isHigh(o2) && fio2 && val(fio2) > 21) {
    pattern.push(`PaO₂ above range on ${f(val(fio2), 'fio2')}% oxygen — wean the oxygen to the target saturation; too much oxygen is harmful.`);
  }
  if (co2 && isHigh(co2) && !(ph && ph.status === 'low')) pattern.push(`PaCO₂ raised with a normal pH — a chronic CO₂ retainer (compensated) or compensation for a metabolic alkalosis; aim saturation 88–92%.`);

  // ── Lactate ──
  if (isHigh(lac)) {
    const v = val(lac!);
    if (v >= 4) alerts.push(`Lactate ${f(v)} mmol/L — tissue hypoperfusion. Sepsis/shock bundle now.`);
    const calc = [excessLine(lac!)];
    if (W && v >= 4) calc.push(`Fluid bolus: 30 mL/kg crystalloid = ${Math.round(W * 30)} mL within 3 hours, given in 500 mL boluses with reassessment after each.`);
    else if (!W && v >= 4) calc.push(NEED_W);
    corrections.push({
      key: 'lactate', kind: 'excess', urgency: v >= 4 ? 'urgent' : 'routine',
      title: 'Raised lactate — measures',
      measured: measured(lac!), target: midText(lac!), calculation: calc,
      plan: [
        'Look for shock and sepsis: blood pressure, capillary refill, urine output, temperature. Cultures and antibiotics within 1 hour if septic.',
        v >= 4 ? 'Lactate 4 or more (or low blood pressure): crystalloid 30 mL/kg (above); vasopressors in critical care if pressure does not respond.' : 'Lactate 2–4: fluids if dry, treat the cause, repeat in 2 hours.',
        'Look for dead or ischaemic tissue — a failing flap, compartment syndrome, necrotising soft-tissue infection, an ischaemic limb or gut: these need theatre, not more fluid.',
        'Other causes: adrenaline infusion, metformin (especially with kidney injury), liver failure, seizures, very hard breathing.',
      ],
      limits: ['Do not keep giving fluid to a lactate that is not falling without reassessing — fluid overload harms.'],
      monitoring: ['Repeat lactate within 2 hours: expect a fall of at least 10–20%.'],
    });
  }

  // ── Carbon monoxide ──
  if (isHigh(cohb)) {
    const v = val(cohb!);
    if (v >= 10) alerts.push(`Carboxyhaemoglobin ${f(v)}% — carbon monoxide poisoning. 100% oxygen now.`);
    corrections.push({
      key: 'cohb', kind: 'excess', urgency: v >= 25 ? 'emergency' : v >= 10 ? 'urgent' : 'routine',
      title: 'Raised carboxyhaemoglobin (carbon monoxide) — measures',
      measured: measured(cohb!), target: midText(cohb!),
      calculation: [excessLine(cohb!), 'Half-life of COHb: about 4–5 hours on room air, about 60–90 minutes on 100% oxygen.'],
      plan: [
        '100% oxygen by tight-fitting non-rebreather mask (15 L/min) until COHb is below 3% and symptoms have gone.',
        'Pulse oximetry reads falsely NORMAL in CO poisoning — follow the gas, not the oximeter.',
        'Burns from an enclosed space: assess for inhalation injury (soot, hoarse voice, stridor, singed nasal hairs) — early airway review; cyanide is also possible if lactate is very high.',
        'COHb above 25%, loss of consciousness, neurological signs or pregnancy: discuss hyperbaric oxygen if available.',
      ],
      limits: [], monitoring: ['Repeat COHb 2–4 hourly; neurological observations; ECG.'],
    });
  }
  if (sat && isLow(sat) && !o2) pattern.push(`Saturation ${f(val(sat), 'sao2')}% — low.`);
  if (ph || co2 || o2) actions.push('Record whether the sample was arterial or venous, and the oxygen the patient was on, beside the result.');
  return { key: 'gas', title: 'Blood gas — interpretation', pattern, actions };
}

// ───────────────────────────── inflammatory markers ─────────────────────────────

function inflammation(c: PanelCtx): PanelInterpretation | null {
  const { get, corrections, alerts } = c;
  const crp = get('crp'), esr = get('esr'), pct = get('procalcitonin');
  if (!crp && !esr && !pct) return null;
  const pattern: string[] = [];
  const actions: string[] = [];

  if (crp && ok(crp.value)) {
    const v = val(crp);
    pattern.push(`CRP ${f(v)} mg/L — ${v <= (crp.high ?? 5) ? 'within range' : v < 40 ? 'mild rise: viral infection, mild inflammation, early after minor surgery' : v < 200 ? 'moderate to marked: bacterial infection likely (or the first 2–3 days after major surgery)' : 'very high: severe bacterial infection or sepsis'}.`);
    if (isHigh(crp)) {
      corrections.push({
        key: 'crp', kind: 'excess', urgency: v >= 200 ? 'urgent' : 'routine',
        title: 'Raised CRP — measures',
        measured: measured(crp), target: midText(crp),
        calculation: [excessLine(crp), 'CRP is lowered only by controlling the cause; it halves about every 2 days once the cause is controlled.'],
        plan: [
          'Find the source: the wound or flap (spreading redness, discharge, collection — swab and ultrasound), chest, urine, IV and urinary catheters, pressure areas, deep vein thrombosis.',
          'After surgery CRP peaks on day 2–3 and then falls; a CRP that rises again or is still above 150 after day 3–4 suggests a complication (collection, wound infection, anastomotic or flap problem).',
          'Blood cultures before antibiotics if febrile; drain pus and debride dead tissue — antibiotics alone will not settle a collection.',
          'Review the antibiotic: right drug for the culture, dose for the kidneys, and a stop date.',
        ],
        limits: [], monitoring: ['CRP every 48–72 hours and plot the trend.'],
      });
    }
  }
  if (esr && ok(esr.value)) {
    const v = val(esr);
    if (isHigh(esr)) {
      const anaemic = get('hb')?.status === 'low';
      corrections.push({
        key: 'esr', kind: 'excess', urgency: 'routine', title: 'Raised ESR — measures',
        measured: measured(esr), target: midText(esr),
        calculation: [excessLine(esr), ...(esr.rangeSource === 'built-in' ? ['Upper limit adjusted for age where the report gave none (men: age ÷ 2; women: (age + 10) ÷ 2).'] : [])],
        plan: [
          v > 70 ? 'ESR above 70 under a chronic wound or diabetic foot ulcer strongly suggests OSTEOMYELITIS — probe to bone, X-ray (MRI if available), bone biopsy/culture.' : 'Chronic infection is the usual cause here: osteomyelitis under a chronic wound, TB, HIV; also autoimmune disease.',
          v > 100 ? 'ESR above 100: also think of myeloma (globulin, protein electrophoresis), TB and cancer.' : '',
          anaemic ? 'Anaemia itself raises the ESR — read it with the haemoglobin.' : '',
          'ESR changes slowly (weeks) — use CRP to follow an acute infection, ESR for chronic bone infection.',
        ].filter(Boolean),
        limits: [], monitoring: ['ESR every 2–4 weeks when following osteomyelitis treatment.'],
      });
    } else pattern.push(`ESR ${f(v, 'esr')} mm/hr — within range.`);
  }
  if (pct && ok(pct.value) && isHigh(pct)) {
    const v = val(pct);
    pattern.push(`Procalcitonin ${f(v, 'procalcitonin')} ng/mL — ${v >= 2 ? 'bacterial sepsis likely' : 'bacterial infection possible'}; a fall of more than 80% (or below 0.5) supports stopping antibiotics.`);
  }

  // LRINEC — necrotising soft-tissue infection screen.
  const wbc = get('wbc'), hb = get('hb'), na = get('na'), cr = get('creatinine'), glu = get('glucose');
  if (crp && wbc && hb && na && cr && glu) {
    const score = lrinecIn({ lab: { crp: val(crp), wbc: val(wbc), hb: val(hb), na: val(na), creat: val(cr), rbs: val(glu) } }, 'lab');
    if (score !== null) {
      pattern.push(`LRINEC score ${score} (CRP, WBC, Hb, sodium, creatinine, glucose) — ${score >= 8 ? 'high risk' : score >= 6 ? 'intermediate risk' : 'low risk'} of necrotising soft-tissue infection. An aid only: a low score never excludes it.`);
      if (score >= 6) alerts.push(`LRINEC ${score} — if there is a skin or soft-tissue infection, urgent senior surgical review for necrotising infection (pain out of proportion, crepitus, rapid spread).`);
    }
  }
  if (isHigh(crp) || isHigh(esr)) actions.push('Repeat the inflammatory markers in 48–72 hours and compare with the clinical course.');
  return { key: 'inflammation', title: 'Inflammatory markers — interpretation', pattern, actions };
}
