/**
 * Age-aware versions of the shared review sections.
 *
 * The shared sections were written for adults: MUST, PHQ-2 / GAD-2, Caprini,
 * NEWS2, STOP-BANG, RCRI and "capacity to consent" are adult tools, and none
 * of them is validated in a baby. When the patient's age is known the review
 * swaps them for child versions at the age each adult tool stops applying:
 *
 *   under 18  STRONGkids nutrition screen (validated 1 month – 18 years);
 *             parent / guardian consent with the child's assent; safeguarding
 *   under 16  child fitness for anaesthesia (prematurity, recent respiratory
 *             infection, snoring), child fasting times, child VTE risk
 *             factors instead of Caprini (NICE NG89 and NEWS2 start at 16),
 *             observations against age ranges instead of NEWS2
 *   under 13  child and family questions instead of PHQ-2 / GAD-2 (validated
 *             in adolescents from 13)
 *
 * Unknown age keeps the adult review, as before, and a saved review is always
 * re-opened with the age it was written at.
 *
 * Sources: STRONGkids (Hulst et al., Clin Nutr 2010); WHO 2013 MUAC cut-offs
 * for children 6–59 months; APLS normal ranges by age (ALSG, 6th ed.);
 * PHQ-2 in adolescents (Richardson et al., Pediatrics 2010); ASH 2018
 * paediatric VTE guideline (Monagle et al.); APA consensus on paediatric
 * fasting (2018).
 */
import { ASA_OPTIONS, ans, has, multi, n, note, num, sel, text } from './common';
import { HEALING_FACTORS, counsellingSection, healingSection, psychSection } from './holistic';
import type { Answers, FlagRule, PlanRule, ScoreDef, TemplateQuestion, TemplateSection } from './types';
import { refer, UNIT } from '../conditions/referralUnits';

// ── who counts as a child ─────────────────────────────────────────────────

export interface AgeProfile {
  ageYears: number | null;
  /** Under 18: paediatric nutrition screen, parent / guardian consent, safeguarding. */
  minor: boolean;
  /** Under 16: paediatric anaesthesia, fasting, VTE and observations. */
  under16: boolean;
  /** Under 13: child and family questions in place of PHQ-2 / GAD-2. */
  under13: boolean;
}

export function ageProfile(ageYears?: number | null): AgeProfile {
  const age = typeof ageYears === 'number' && Number.isFinite(ageYears) && ageYears >= 0 ? ageYears : null;
  return { ageYears: age, minor: age !== null && age < 18, under16: age !== null && age < 16, under13: age !== null && age < 13 };
}

export function ageLabel(p: AgeProfile): string | null {
  if (!p.minor) return null;
  return p.ageYears === 0 ? 'Infant (under 1 year) — paediatric review' : `Child (${p.ageYears} y) — paediatric review`;
}

/**
 * Procedure questions the shared child sections already ask (a procedure
 * module written for children asks them too): dropped so the clinician
 * answers each once.
 */
export function childProcedureQuestions(qs: TemplateQuestion[], p: AgeProfile): TemplateQuestion[] {
  const drop = new Set<string>();
  if (p.minor) { drop.add('consent_by'); drop.add('weight_kg'); }
  if (p.under16) drop.add('urti');
  return drop.size ? qs.filter(q => !drop.has(q.id)) : qs;
}

// ── fitness for anaesthesia (under 16) ────────────────────────────────────

export const childFitnessSection = (extraInvestigations: string[] = []): TemplateSection => ({
  id: 'fitness',
  title: 'Fitness for anaesthesia and optimisation (child)',
  questions: [
    sel('asa', 'ASA physical status', ASA_OPTIONS, { required: true }),
    sel('anaesthesia', 'Planned anaesthesia', ['General', 'General with caudal / regional block', 'Regional block', 'Local anaesthesia', 'Local with sedation', 'To be decided by anaesthetist'], { required: true }),
    sel('born', 'Born', ['At term', 'Preterm — now over 60 weeks post-conceptual age', 'Preterm — under 60 weeks post-conceptual age (apnoea risk)'], { required: true, redFlags: ['Preterm — under 60 weeks post-conceptual age (apnoea risk)'] }),
    sel('urti', 'Respiratory infection in the last 2 weeks', ['No', 'Yes — consider postponing'], { required: true, redFlags: ['Yes — consider postponing'] }),
    sel('sdb', 'Snoring / sleep-disordered breathing', ['No', 'Snores', 'Observed apnoea / known obstructive sleep apnoea'], { redFlags: ['Observed apnoea / known obstructive sleep apnoea'] }),
    multi('comorbid', 'Conditions to optimise', ['None', 'Congenital heart disease', 'Asthma / recurrent wheeze', 'Sickle cell disease', 'Syndrome / genetic condition', 'Developmental delay', 'Epilepsy', 'Bleeding disorder', 'HIV', 'Malnutrition', 'Anaemia', 'Obesity', 'Diabetes mellitus'], { required: true }),
    sel('immunisation', 'Immunisations', ['Up to date for age', 'Incomplete — catch up', 'Unknown']),
    num('hb', 'Haemoglobin', 'g/dL'),
    sel('airway', 'Airway assessment', ['No concerns', 'Possible difficult airway (e.g. small jaw, craniofacial anomaly) — anaesthetist aware', 'Known difficult airway'], { redFlags: ['Known difficult airway'] }),
    sel('bleed_hx', 'Bleeding tendency in the child or family', ['No', 'Yes — screen before surgery'], { redFlags: ['Yes — screen before surgery'] }),
    multi('meds_hold', 'Medicines needing a peri-operative plan', ['None', 'Anticonvulsants', 'Inhalers / steroids', 'Insulin', 'Anticoagulant / antiplatelet', 'Antiretrovirals', 'Herbal / traditional medicines'], { required: true }),
    note('meds_plan', 'Medication plan (what to give on the day, by weight)', { showIf: { q: 'meds_hold', in: ['Anticonvulsants', 'Inhalers / steroids', 'Insulin', 'Anticoagulant / antiplatelet', 'Antiretrovirals', 'Herbal / traditional medicines'] } }),
    multi('allergy', 'Allergies', ['None known', 'Penicillin', 'Cephalosporin', 'Sulphonamide', 'Latex', 'Chlorhexidine', 'Iodine', 'NSAIDs', 'Opioid', 'Other (note below)'], { required: true, redFlags: ['Latex', 'Chlorhexidine'] }),
    multi('workup', 'Investigations reviewed', ['FBC', 'Sickling / genotype', 'Group & save', 'Cross-match', 'U&E / creatinine', 'Coagulation (INR / APTT)', 'Echocardiogram', 'HIV screening', 'Albumin', ...extraInvestigations]),
  ],
});

// ── VTE (under 16) ────────────────────────────────────────────────────────

export const CHILD_VTE_FACTORS = [
  'Post-pubertal / adolescent', 'Central venous catheter', 'Expected immobility > 72 h', 'Major surgery, trauma or burns', 'Obesity',
  'Oestrogen-containing medicine', 'Previous VTE', 'Known thrombophilia / family history of VTE', 'Active infection / sepsis', 'Malignancy',
  'Nephrotic syndrome / inflammatory bowel disease',
];

export const childVteSection = (): TemplateSection => ({
  id: 'vte',
  title: 'VTE risk (child)',
  subtitle: 'Caprini is not validated under 16. VTE is rare in children; pharmacological prophylaxis is not routine.',
  questions: [
    multi('child_vte', 'Risk factors present', ['None', ...CHILD_VTE_FACTORS], { required: true }),
    sel('vte_plan', 'VTE prophylaxis plan', ['Early mobilisation and hydration — no prophylaxis', 'Mechanical (stockings / IPC that fit)', 'LMWH on haematology advice', 'Already anticoagulated'], { required: true }),
  ],
});

const childVteFactors = (a: Answers): string[] => (ans(a, 'vte', 'child_vte') || []).filter((x: string) => x !== 'None');

// ── consent (under 18) ────────────────────────────────────────────────────

export const childConsentSection = (risks: string[], alternatives: string[] = []): TemplateSection => ({
  id: 'consent',
  title: 'Counselling and consent (parent / guardian)',
  subtitle: 'Document each specific risk discussed, and the child’s own view at their level of understanding.',
  questions: [
    sel('consent_by', 'Consent given by', ['Parent with parental responsibility', 'Legal guardian', 'Young person, with parent involved', 'Emergency — best interests (no parent available)'], { required: true }),
    sel('assent', 'Child’s assent (explained at their level)', ['Child agrees', 'Too young to give assent', 'Child objects — revisit before elective surgery'], { required: true, redFlags: ['Child objects — revisit before elective surgery'] }),
    multi('risks', 'Risks discussed', ['Bleeding / haematoma', 'Infection', 'Scarring (hypertrophic / keloid)', 'Pain', 'Anaesthetic risks', 'Need for further surgery', 'Effect of growth on the result', ...risks], { required: true }),
    multi('alternatives', 'Alternatives discussed', ['Non-operative management', 'Delay / observation until older', ...alternatives]),
    sel('photo_consent', 'Consent for clinical photography', ['Given', 'Declined', 'Not asked']),
    sel('consent_signed', 'Consent form signed', ['Yes', 'No — to be completed'], { required: true, redFlags: ['No — to be completed'] }),
    text('interpreter', 'Language / interpreter used'),
  ],
});

// ── day of surgery (under 16) ─────────────────────────────────────────────

export const CHILD_FASTING = 'Fasting: solids and formula milk 6 h, breast milk 4 h, clear fluids 1 h';

export const childDaySection = (extra: string[] = []): TemplateSection => ({
  id: 'day',
  title: 'Day-of-surgery readiness (WHO Surgical Safety Checklist — sign in)',
  questions: [
    multi('checks', 'Confirmed', ['Identity and procedure confirmed with the parent (and child)', 'Site and side marked', 'Consent signed by parent / guardian', CHILD_FASTING, 'Weighed today (drug doses)', 'Anaesthetic review done', 'Topical anaesthetic cream on cannula sites', 'Blood available / group & save', 'Antibiotic prophylaxis planned (dose by weight)', 'Parent to accompany to induction', 'Pre-operative photographs taken', 'Bed / ward booked for after surgery', ...extra], { required: true }),
    sel('abx', 'Antibiotic prophylaxis', ['Not indicated (clean surgery)', 'Single dose by weight at induction (within 60 min of incision)', 'Therapeutic course already running', 'Per microbiology advice']),
    sel('decision', 'Decision', ['Fit — proceed as planned', 'Proceed with conditions (note)', 'Postpone — optimise first', 'Cancel'], { required: true, redFlags: ['Postpone — optimise first', 'Cancel'] }),
    note('decision_note', 'Conditions / reason', { showIf: { q: 'decision', in: ['Proceed with conditions (note)', 'Postpone — optimise first', 'Cancel'] } }),
  ],
});

// ── post-op observations (under 16) ───────────────────────────────────────

/** The adult observation questions, with the hints a child needs. */
export function childObsSection(adult: TemplateSection): TemplateSection {
  const hint: Record<string, string> = {
    pain: 'Under 3 years or non-verbal: FLACC (0–10). From about 4 years: FACES scale (0–10). Older children: numeric 0–10.',
    urine: 'Expect at least 1 mL/kg/h in children and 2 mL/kg/h in infants.',
    sbp: 'A low blood pressure is a late sign in children; watch heart rate and capillary refill.',
  };
  return {
    ...adult,
    subtitle: 'NEWS2 is for adults (16 and over); observations are checked against the normal range for age (APLS).',
    questions: adult.questions.map(q => (hint[q.id] ? { ...q, hint: hint[q.id] } : q)),
  };
}

/** APLS normal ranges by age: [under this age, RR, HR, systolic BP]. */
const APLS: [number, [number, number], [number, number], [number, number]][] = [
  [1, [30, 40], [110, 160], [70, 90]],
  [2, [25, 35], [100, 150], [80, 95]],
  [5, [25, 30], [95, 140], [80, 100]],
  [12, [20, 25], [80, 120], [90, 110]],
  [Infinity, [15, 20], [60, 100], [100, 120]],
];

export function aplsRange(ageYears: number) {
  const r = APLS.find(([under]) => ageYears < under)!;
  return { rr: r[1], hr: r[2], sbp: r[3] };
}

/** Observations outside the normal range for age. A high BP in a crying child is not flagged; a low one is. */
export function obsOutOfRange(a: Answers, ageYears: number): string[] {
  const r = aplsRange(ageYears);
  const out: string[] = [];
  const rr = n(a, 'obs', 'rr'), hr = n(a, 'obs', 'hr'), sbp = n(a, 'obs', 'sbp'), spo2 = n(a, 'obs', 'spo2'), temp = n(a, 'obs', 'temp');
  if (rr !== null && (rr < r.rr[0] || rr > r.rr[1])) out.push(`RR ${rr} (normal ${r.rr[0]}–${r.rr[1]})`);
  if (hr !== null && (hr < r.hr[0] || hr > r.hr[1])) out.push(`HR ${hr} (normal ${r.hr[0]}–${r.hr[1]})`);
  if (sbp !== null && sbp < r.sbp[0]) out.push(`Systolic BP ${sbp} (normal ${r.sbp[0]}–${r.sbp[1]})`);
  if (spo2 !== null && spo2 < 94) out.push(`SpO₂ ${spo2}%`);
  if (temp !== null && (temp >= 38 || temp < 36)) out.push(`Temperature ${temp} °C`);
  return out;
}

const obsAnswered = (a: Answers) => ['rr', 'hr', 'sbp', 'spo2', 'temp'].some(k => n(a, 'obs', k) !== null);
const notAlert = (a: Answers) => { const v = ans(a, 'obs', 'avpu'); return !!v && v !== 'Alert'; };

export const childObsScore = (ageYears: number): ScoreDef => ({
  id: 'child_obs', label: 'Observations for age', reference: 'APLS normal ranges by age (ALSG)',
  compute: (a) => {
    if (!obsAnswered(a)) return null;
    const off = obsOutOfRange(a, ageYears);
    if (!off.length && !notAlert(a)) return { value: 'In range', band: `Normal for age ${ageYears}`, tone: 'ok' };
    const serious = off.length >= 2 || notAlert(a);
    return { value: `${off.length} out of range`, band: [...off, ...(notAlert(a) ? ['Not alert'] : [])].join('; '), tone: serious ? 'danger' : 'warn' };
  },
});

// ── nutrition (under 18) ──────────────────────────────────────────────────

export const childNutritionSection = (): TemplateSection => ({
  id: 'nutrition',
  title: 'Nutritional assessment (STRONGkids)',
  subtitle: 'MUST is for adults. Plot the weight on the WHO growth chart.',
  questions: [
    num('weight', 'Weight', 'kg', { required: true }),
    num('height', 'Length / height', 'cm'),
    sel('sk_disease', 'Illness with a malnutrition risk, or major surgery expected', ['No', 'Yes'], { required: true, hint: 'e.g. burns, major surgery, cleft with feeding difficulty, congenital heart disease, chronic kidney / liver / bowel disease, cancer, prematurity, trauma, neurological impairment' }),
    sel('sk_clinical', 'Looks poorly nourished (wasted, little fat or muscle, hollow face)', ['No', 'Yes'], { required: true }),
    sel('sk_intake', 'In the last few days: diarrhoea ≥ 5 a day, vomiting > 3 a day, eating less, or unable to eat enough (e.g. pain)', ['No', 'Yes'], { required: true }),
    sel('sk_weight', 'Weight loss, or no weight gain in a baby under 1, in the last few weeks or months', ['No', 'Yes'], { required: true }),
    num('muac', 'Mid-upper-arm circumference', 'cm', { hint: 'Children 6–59 months: under 11.5 cm is severe and 11.5–12.4 cm moderate acute malnutrition (WHO)' }),
    sel('oedema', 'Bilateral pitting oedema of the feet', ['No', 'Yes'], { redFlags: ['Yes'] }),
    num('albumin', 'Serum albumin', 'g/L'),
    multi('micro', 'Micronutrient concerns', ['None', 'Iron deficiency', 'Vitamin A', 'Zinc', 'Vitamin D', 'Protein deficit']),
    sel('dietitian', 'Dietitian involvement', ['Not needed', 'Refer', 'Already under dietitian']),
  ],
});

const SK_POINTS: [string, number][] = [['sk_disease', 2], ['sk_clinical', 1], ['sk_intake', 1], ['sk_weight', 1]];

export function strongKidsOf(a: Answers): number | null {
  let s = 0;
  for (const [id, pts] of SK_POINTS) {
    const v = ans(a, 'nutrition', id);
    if (v !== 'Yes' && v !== 'No') return null;
    if (v === 'Yes') s += pts;
  }
  return s;
}

export const strongKidsScore: ScoreDef = {
  id: 'strongkids', label: 'STRONGkids', reference: 'Hulst et al., Clin Nutr 2010',
  compute: (a) => {
    const s = strongKidsOf(a);
    if (s === null) return null;
    if (s === 0) return { value: s, band: 'Low risk — weigh weekly', tone: 'ok' };
    if (s <= 3) return { value: s, band: 'Medium risk — weigh twice a week, review intake', tone: 'warn' };
    return { value: s, band: 'High risk — dietitian and full nutritional assessment', tone: 'danger' };
  },
};

/** The child's age is in years; a baby's months come from the procedure module when it asks. */
function inMuacAgeRange(a: Answers, ageYears: number): boolean {
  if (ageYears >= 1 && ageYears < 5) return true;
  if (ageYears !== 0) return false;
  const mo = n(a, 'procedure', 'age_mo') ?? (n(a, 'procedure', 'age_wk') !== null ? n(a, 'procedure', 'age_wk')! / 4.35 : null);
  return mo !== null && mo >= 6;
}

/** WHO acute malnutrition from MUAC (6–59 months) or bilateral oedema (any age). */
export function acuteMalnutritionOf(a: Answers, ageYears: number): 'severe' | 'moderate' | 'none' | null {
  if (has(a, 'nutrition', 'oedema', 'Yes')) return 'severe';
  const m = n(a, 'nutrition', 'muac');
  if (m === null || !inMuacAgeRange(a, ageYears)) return null;
  return m < 11.5 ? 'severe' : m < 12.5 ? 'moderate' : 'none';
}

export const acuteMalnutritionScore = (ageYears: number): ScoreDef => ({
  id: 'child_muac', label: 'Acute malnutrition (WHO)', reference: 'WHO 2013 — MUAC and oedema, 6–59 months',
  compute: (a) => {
    const r = acuteMalnutritionOf(a, ageYears);
    if (r === null) return null;
    if (r === 'severe') return { value: 'Severe', band: has(a, 'nutrition', 'oedema', 'Yes') ? 'Bilateral pitting oedema' : `MUAC ${n(a, 'nutrition', 'muac')} cm (< 11.5)`, tone: 'danger' };
    if (r === 'moderate') return { value: 'Moderate', band: `MUAC ${n(a, 'nutrition', 'muac')} cm (11.5–12.4)`, tone: 'warn' };
    return { value: 'None', band: `MUAC ${n(a, 'nutrition', 'muac')} cm`, tone: 'ok' };
  },
});

// ── psychological and social (under 18) ───────────────────────────────────

/** Under 13: the child and the family, not adult depression screening. */
export const childPsychSection = (): TemplateSection => ({
  id: 'psych',
  title: 'The child and the family',
  subtitle: 'PHQ-2 and GAD-2 are not validated under 13.',
  questions: [
    sel('development', 'Development for age', ['Appropriate', 'Delayed — note for anaesthesia and consent', 'Not assessed']),
    sel('child_coping', 'Child’s fear or anxiety about the operation', ['Settled', 'Anxious — prepare with play and explanation', 'Very distressed — specialist support'], { redFlags: ['Very distressed — specialist support'] }),
    sel('parent_coping', 'Parent / carer coping', ['Coping well', 'Anxious — needs more information', 'Struggling — needs support'], { required: true }),
    sel('body_image', 'Appearance concerns, teasing or bullying', ['None', 'Some — monitor', 'Affecting school or friendships', 'Too young to apply']),
    sel('expectations', 'Family’s expectations of the outcome', ['Realistic', 'Unclear — needs further discussion', 'Unrealistic'], { redFlags: ['Unrealistic'] }),
    sel('safeguarding', 'Safeguarding concern', ['No concern', 'Concern — follow the child protection procedure'], { required: true, redFlags: ['Concern — follow the child protection procedure'] }),
    sel('support', 'Family support at home', ['Good', 'Limited', 'Unstable / no consistent carer'], { required: true, redFlags: ['Unstable / no consistent carer'] }),
    multi('barriers', 'Practical barriers to care', ['None', 'Cost of dressings / medicines', 'Distance / transport to clinic', 'Parent’s loss of income from time off work', 'Other children to care for', 'Housing / hygiene', 'Language / literacy', 'Religious or cultural considerations', 'Traditional / herbal treatment use']),
    text('occupation', 'Nursery / school, and the time off it will need'),
  ],
});

/** 13–17: the adult screen (PHQ-2 is validated from 13) plus safeguarding and school. */
export const adolescentPsychSection = (): TemplateSection => {
  const s = psychSection();
  return {
    ...s,
    questions: [
      ...s.questions.map(q => (q.id === 'occupation' ? { ...q, label: 'School / college, and the time off it will need' } : q)),
      sel('safeguarding', 'Safeguarding concern', ['No concern', 'Concern — follow the child protection procedure'], { required: true, redFlags: ['Concern — follow the child protection procedure'] }),
    ],
  };
};

/** Counselling is with the parent / carer and the child at their level. */
export const childCounsellingSection = (topics: string[] = []): TemplateSection => {
  const s = counsellingSection(['Return to nursery / school', ...topics]);
  const relabel: Record<string, string> = {
    discussed: 'Discussed with the parent / carer (and the child, at their level)',
    understanding: 'Parent / carer understanding (teach-back)',
    agrees: 'Family agrees with the plan',
    patient_concerns: 'Family’s and child’s own concerns and priorities',
  };
  return { ...s, questions: s.questions.map(q => (relabel[q.id] ? { ...q, label: relabel[q.id] } : q)) };
};

/** Healing factors that only apply to adults are not offered for a child. */
export const CHILD_HEALING_EXCLUDE = new Set(['Advanced age (> 70)']);
export const childHealingFactors = HEALING_FACTORS.filter(f => !CHILD_HEALING_EXCLUDE.has(f));
export const childHealingSection = (): TemplateSection => {
  const s = healingSection();
  return { ...s, questions: s.questions.map(q => (q.id === 'factors' ? { ...q, options: ['None', ...childHealingFactors] } : q)) };
};

// ── flags and plan ────────────────────────────────────────────────────────

export const CHILD_HOLISTIC_FLAGS: FlagRule[] = [
  { severity: 'urgent', text: 'Safeguarding concern — follow the child protection procedure and inform the consultant today', when: (a) => has(a, 'psych', 'safeguarding', 'Concern — follow the child protection procedure') },
  { severity: 'warning', text: 'High nutritional risk (STRONGkids ≥ 4) — dietitian and full nutritional assessment', when: (a) => (strongKidsOf(a) ?? 0) >= 4 },
];

export const childAcuteMalnutritionFlag = (ageYears: number): FlagRule => ({
  severity: 'urgent', text: 'Severe acute malnutrition (WHO) — treat with paediatrics before any elective surgery', when: (a) => acuteMalnutritionOf(a, ageYears) === 'severe',
});

export const CHILD_PREOP_FLAGS: FlagRule[] = [
  { severity: 'warning', text: 'Ex-preterm under 60 weeks post-conceptual age — risk of post-operative apnoea; overnight monitoring, not a day case', when: (a) => has(a, 'fitness', 'born', 'Preterm — under 60 weeks post-conceptual age (apnoea risk)') },
  { severity: 'warning', text: 'Respiratory infection in the last 2 weeks — discuss postponing with the anaesthetist', when: (a) => has(a, 'fitness', 'urti', 'Yes — consider postponing') },
  { severity: 'warning', text: 'Post-pubertal child with another VTE risk factor — discuss prophylaxis with haematology', when: (a) => { const f = childVteFactors(a); return f.includes('Post-pubertal / adolescent') && f.length >= 2 && !['LMWH on haematology advice', 'Already anticoagulated'].includes(ans(a, 'vte', 'vte_plan')); } },
  { severity: 'warning', text: 'Child objects to the operation — revisit before elective surgery', when: (a) => has(a, 'consent', 'assent', 'Child objects — revisit before elective surgery') },
];

export const childPostopFlags = (ageYears: number): FlagRule[] => [
  { severity: 'urgent', text: 'Two or more observations outside the normal range for age, or not alert — urgent paediatric / surgical review', when: (a) => obsOutOfRange(a, ageYears).length >= 2 || notAlert(a) },
  { severity: 'warning', text: 'An observation is outside the normal range for age — repeat and review', when: (a) => obsOutOfRange(a, ageYears).length === 1 && !notAlert(a) },
];

export const CHILD_HOLISTIC_PLAN: PlanRule[] = [
  { referrals: refer(UNIT.dietetics), domain: 'Nutrition', text: 'Dietitian referral; full nutritional assessment on WHO growth charts; feeding plan before elective surgery', why: 'STRONGkids ≥ 4', when: (a) => (strongKidsOf(a) ?? 0) >= 4 },
  { domain: 'Nutrition', text: 'Weigh twice a week and review intake; dietitian if no improvement in a week', why: 'STRONGkids 1–3', when: (a) => { const s = strongKidsOf(a); return s !== null && s >= 1 && s <= 3; } },
  { domain: 'Psychological and social care', text: 'Follow the child protection procedure; inform the consultant and the safeguarding lead today', priority: 'urgent', when: (a) => has(a, 'psych', 'safeguarding', 'Concern — follow the child protection procedure') },
  { domain: 'Psychological and social care', text: 'Prepare the child with play and an age-appropriate explanation; parent present at induction', when: (a) => ['Anxious — prepare with play and explanation', 'Very distressed — specialist support'].includes(ans(a, 'psych', 'child_coping')) },
  { domain: 'Psychological and social care', text: 'Support the parents: clear written information, a named contact, medical social worker if needed', when: (a) => ['Anxious — needs more information', 'Struggling — needs support'].includes(ans(a, 'psych', 'parent_coping')) },
  { domain: 'Psychological and social care', text: 'Psychology support for appearance-related teasing or bullying; letter to the school if the family wishes', when: (a) => has(a, 'psych', 'body_image', 'Affecting school or friendships') },
  { domain: 'Comorbidity and metabolic optimisation', text: 'Developmental delay: involve paediatrics; tailor consent, preparation and post-operative care', when: (a) => has(a, 'psych', 'development', 'Delayed — note for anaesthesia and consent') },
];

export const childAcuteMalnutritionPlan = (ageYears: number): PlanRule[] => [
  { domain: 'Nutrition', text: 'Severe acute malnutrition: treat with paediatrics per WHO protocol (F-75 / F-100 or RUTF); defer elective surgery', priority: 'urgent', why: 'WHO MUAC / oedema', when: (a) => acuteMalnutritionOf(a, ageYears) === 'severe' },
  { referrals: refer(UNIT.dietetics, 'urgent'), domain: 'Nutrition', text: 'Moderate acute malnutrition: supplementary feeding and dietitian review before elective surgery', why: 'MUAC 11.5–12.4 cm', when: (a) => acuteMalnutritionOf(a, ageYears) === 'moderate' },
];

export const CHILD_PREOP_PLAN: PlanRule[] = [
  { domain: 'Comorbidity and metabolic optimisation', text: 'Pre-assessment anaesthetic review (ASA III or above)', when: (a) => /ASA (III|IV|V)/.test(ans(a, 'fitness', 'asa') || '') },
  { domain: 'Comorbidity and metabolic optimisation', text: 'Overnight apnoea monitoring after general anaesthesia; not suitable as a day case', when: (a) => has(a, 'fitness', 'born', 'Preterm — under 60 weeks post-conceptual age (apnoea risk)') },
  { domain: 'Comorbidity and metabolic optimisation', text: 'Recent respiratory infection: anaesthetist to decide; consider postponing elective surgery 2–4 weeks', when: (a) => has(a, 'fitness', 'urti', 'Yes — consider postponing') },
  { domain: 'Comorbidity and metabolic optimisation', text: 'Suspected sleep apnoea — anaesthetic alert, minimise opioids, monitored bed overnight', when: (a) => has(a, 'fitness', 'sdb', 'Observed apnoea / known obstructive sleep apnoea') },
  { domain: 'Comorbidity and metabolic optimisation', text: 'Congenital heart disease: cardiology / echocardiogram review and endocarditis prophylaxis decision before surgery', when: (a) => has(a, 'fitness', 'comorbid', 'Congenital heart disease') },
  { domain: 'Comorbidity and metabolic optimisation', text: 'Sickle cell disease: haematology review, keep warm, well hydrated and oxygenated; avoid tourniquet unless agreed', when: (a) => has(a, 'fitness', 'comorbid', 'Sickle cell disease') },
  { domain: 'Comorbidity and metabolic optimisation', text: 'Diabetes: paediatric diabetes team peri-operative plan', when: (a) => has(a, 'fitness', 'meds_hold', 'Insulin') || has(a, 'fitness', 'comorbid', 'Diabetes mellitus') },
  { domain: 'Comorbidity and metabolic optimisation', text: (a) => `Medication plan: ${ans(a, 'fitness', 'meds_plan') || 'per peri-operative medicines guidance, by weight'}`, when: (a) => (ans(a, 'fitness', 'meds_hold') || []).some((x: string) => x !== 'None') },
  { domain: 'Comorbidity and metabolic optimisation', text: 'Catch up missed immunisations (not in the week before surgery if live vaccines)', when: (a) => has(a, 'fitness', 'immunisation', 'Incomplete — catch up') },
  { domain: 'Investigations', kind: 'investigation', text: 'Coagulation screen; haematology advice if abnormal', when: (a) => has(a, 'fitness', 'bleed_hx', 'Yes — screen before surgery') },
  { domain: 'Investigations', kind: 'investigation', text: 'Haemoglobin genotype (sickling) if not known', when: (a) => ans(a, 'fitness', 'workup') !== undefined && !(ans(a, 'fitness', 'workup') || []).includes('Sickling / genotype') && !/Local anaesthesia/.test(ans(a, 'fitness', 'anaesthesia') || '') },
  { domain: 'VTE prophylaxis', text: (a) => (['LMWH on haematology advice', 'Already anticoagulated'].includes(ans(a, 'vte', 'vte_plan')) ? `VTE: ${ans(a, 'vte', 'vte_plan')} — dose by weight` : 'Early mobilisation and hydration; pharmacological prophylaxis is not routine in children'), why: 'Paediatric VTE risk (ASH 2018)', when: (a) => !!ans(a, 'vte', 'vte_plan') },
  { domain: 'Infection control and antimicrobials', text: (a) => `Antibiotic prophylaxis: ${ans(a, 'day', 'abx') || 'per local policy'}`, when: (a) => !!ans(a, 'day', 'abx') },
  { domain: 'Infection control and antimicrobials', text: 'Latex-free / chlorhexidine-free theatre — allergy alert on the list', priority: 'urgent', when: (a) => has(a, 'fitness', 'allergy', 'Latex') || has(a, 'fitness', 'allergy', 'Chlorhexidine') },
  { domain: 'Analgesia and comfort', text: 'Analgesia by weight: local anaesthetic infiltration / caudal or regional block, regular paracetamol, NSAID unless contraindicated, opioid for breakthrough' },
  { domain: 'Counselling, education and consent', text: 'Parent / guardian to complete and sign the consent form (material risks documented) before the day of surgery', priority: 'urgent', when: (a) => has(a, 'consent', 'consent_signed', 'No — to be completed') },
  { domain: 'Counselling, education and consent', text: `Fasting instructions to the parent (${CHILD_FASTING.replace('Fasting: ', '')}) and what to bring on the day` },
  { domain: 'Surgical / wound management', text: (a) => `Decision: ${ans(a, 'day', 'decision')}${ans(a, 'day', 'decision_note') ? ` — ${ans(a, 'day', 'decision_note')}` : ''}`, when: (a) => !!ans(a, 'day', 'decision') },
];

export const childPostopPlan = (ageYears: number): PlanRule[] => [
  { domain: 'Surgical / wound management', text: 'Urgent paediatric / surgical review — observations outside the normal range for age', priority: 'urgent', when: (a) => obsOutOfRange(a, ageYears).length >= 2 || notAlert(a) },
];

export const CHILD_PREOP_REFS = [
  'WHO Surgical Safety Checklist (2009)',
  'APA consensus statement on clear fluids fasting for elective paediatric general anaesthesia (2018)',
  'ASH 2018 guidelines for management of VTE: treatment of paediatric VTE (Monagle et al.)',
  'Montgomery v Lanarkshire (2015) — material risks in consent',
];
export const CHILD_POSTOP_REFS = [
  'APLS — normal physiological values by age (ALSG)',
  'CDC/NHSN surgical site infection criteria',
  'NICE NG125 — Surgical site infections (2019)',
];
export const CHILD_HOLISTIC_REFS = [
  'STRONGkids nutritional risk screening (Hulst et al. 2010)',
  'WHO 2013 — Updates on the management of severe acute malnutrition in infants and children',
  'Guo & DiPietro 2010 — Factors affecting wound healing',
];
export const ADOLESCENT_PSYCH_REF = 'PHQ-2 in adolescents (Richardson et al. 2010); GAD-2 (Kroenke 2007)';
