/**
 * Stevens–Johnson syndrome / toxic epidermal necrolysis review.
 *
 * Built first from what the app already holds — the SJS management page
 * (src/pages/SJSManagementPage.tsx: culprit drugs, organ checklist, BSA
 * classification, wound care, systemic therapy, monitoring, counselling) and
 * the SCORTEN calculation in burnCareService — then completed from the UK
 * guidelines for SJS/TEN in adults (British Association of Dermatologists
 * 2016) and children (2019). Content confirmed by the owner 30 Dec 2026.
 */
import { ans, has, multi, n, note, num, sel, text } from '../templates/common';
import type { AgeProfile } from '../templates/paediatric';
import type { Answers, FlagRule, PlanRule, ScoreDef, TemplateSection } from '../templates/types';
import type { InfectionKind, PainSeverity } from '../prescribing/quickPacks';
import { burnCareService } from '../../services/burnCareService';
import type { ConditionHandout, ConditionReviewDef, HandoutLang } from './types';
import { finishHandout, handoutT, HANDOUT_LANGS } from './handoutLanguages';
import { refer, UNIT } from './referralUnits';

export const SJS_ID = 'sjs_ten';
const RED = 'sjs_red', DRUG = 'sjs_drug', SKIN = 'sjs_skin', CARE = 'sjs_care';

export const SJS_EMERGENCY = [
  'Breathing difficulty, hypoxia or stridor (airway / bronchial involvement)', 'Shock / low blood pressure', 'Sepsis signs (rigors, confusion)',
  'Eye pain, photophobia or corneal involvement', 'Cannot swallow or drink', 'Detachment still spreading', 'Detachment over 30% of the body',
];
export const CULPRITS = [
  'Allopurinol', 'Carbamazepine', 'Phenytoin', 'Lamotrigine', 'Phenobarbital', 'Oxcarbazepine', 'Nevirapine', 'Co-trimoxazole / sulfonamide',
  'Sulfasalazine', 'Sulfadoxine–pyrimethamine (Fansidar / IPT)', 'Penicillin / amoxicillin', 'Cephalosporin', 'Quinolone', 'Oxicam NSAID (piroxicam, meloxicam)',
  'Other NSAID', 'Dapsone', 'Anti-TB drugs', 'Herbal / traditional medicine', 'Not identified yet',
];
const MUCOSA = ['Eyes', 'Mouth / lips', 'Genital / urethral', 'Airway / bronchial', 'Gut (oesophagus / bowel)'];

const list = (a: Answers, s: string, q: string): string[] => (Array.isArray(ans(a, s, q)) ? ans(a, s, q) : []).filter((x: string) => x !== 'None');
const emergency = (a: Answers) => list(a, RED, 'emergency');
const mucosa = (a: Answers) => list(a, SKIN, 'mucosa');
const bsa = (a: Answers) => n(a, SKIN, 'bsa');
const conds = (a: Answers) => list(a, DRUG, 'conditions');
const notStopped = (a: Answers) => has(a, DRUG, 'stopped', 'Not yet');
const eyes = (a: Answers) => mucosa(a).includes('Eyes') || emergency(a).some(e => /Eye pain/.test(e));
const airway = (a: Answers) => mucosa(a).includes('Airway / bronchial') || emergency(a).some(e => /Breathing/.test(e));
const sepsis = (a: Answers) => emergency(a).some(e => /Sepsis|Shock/.test(e));
const betaLactamCulprit = (a: Answers) => list(a, DRUG, 'culprit').some(c => /Penicillin|Cephalosporin/.test(c));
const sulfa = (a: Answers) => list(a, DRUG, 'culprit').some(c => /sulfa|Sulfa|Co-trimoxazole|Fansidar|Dapsone/.test(c));

/** SJS < 10%, overlap 10–30%, TEN > 30% of body surface detached. */
export function sjsClass(a: Answers): 'SJS' | 'SJS–TEN overlap' | 'TEN' | null {
  const b = bsa(a);
  if (b === null) return null;
  return b < 10 ? 'SJS' : b <= 30 ? 'SJS–TEN overlap' : 'TEN';
}

/** SCORTEN (Bastuji-Garin 2000), via the app's burn-care calculator. Needs all seven items. */
export function scorten(a: Answers, ageYears: number | null): { score: number; mortality: string } | null {
  const hr = n(a, RED, 'hr'), b = bsa(a), urea = n(a, RED, 'urea'), hco3 = n(a, RED, 'hco3'), glu = n(a, RED, 'glucose');
  const mal = ans(a, DRUG, 'conditions');
  if (ageYears === null || [hr, b, urea, hco3, glu].some(v => v === null) || !Array.isArray(mal)) return null;
  const r = burnCareService.calculateSCORTEN({
    age: ageYears, heartRate: hr!, hasMalignancy: conds(a).includes('Cancer / haematological malignancy'), bsaDetached: b!,
    serumUrea: urea!, serumBicarbonate: hco3!, serumGlucose: glu!,
  });
  return { score: r.score, mortality: r.predictedMortality };
}

// ── sections ────────────────────────────────────────────────────────────

const sections = (): TemplateSection[] => [
  {
    id: RED, title: 'Red flags and SCORTEN bloods — check first',
    subtitle: 'SCORTEN is scored in the first 24 hours and again on day 3.',
    questions: [
      num('temp', 'Temperature', '°C', { required: true }),
      num('hr', 'Heart rate', '/min', { required: true }),
      num('rr', 'Respiratory rate', '/min'),
      num('sbp', 'Systolic blood pressure', 'mmHg', { required: true }),
      num('spo2', 'Oxygen saturation', '%'),
      multi('emergency', 'Life-threatening findings', ['None', ...SJS_EMERGENCY], { required: true, redFlags: SJS_EMERGENCY }),
      num('urea', 'Urea', 'mmol/L'),
      num('hco3', 'Bicarbonate', 'mmol/L'),
      num('glucose', 'Glucose', 'mmol/L'),
      num('wbc', 'White cell count', '× 10⁹/L'),
      num('hb', 'Haemoglobin', 'g/dL'),
      num('creat', 'Creatinine', 'µmol/L'),
      num('alt', 'ALT', 'U/L'),
      num('albumin', 'Albumin', 'g/L'),
    ],
  },
  {
    id: DRUG, title: 'The drug and the patient',
    subtitle: 'List every drug (including herbal) started in the last 8 weeks — the culprit usually began 4–28 days before the rash.',
    questions: [
      multi('culprit', 'Suspected culprit(s)', CULPRITS, { required: true }),
      note('all_drugs', 'Every drug started in the last 8 weeks, with start dates', { required: true }),
      num('latency', 'Days from starting the suspect drug to the first symptom', 'days'),
      sel('stopped', 'All suspect and non-essential drugs stopped', ['Yes', 'Not yet'], { required: true, redFlags: ['Not yet'] }),
      multi('conditions', 'Conditions', ['None', 'HIV', 'Epilepsy', 'Gout', 'Tuberculosis', 'Cancer / haematological malignancy', 'Pregnancy', 'Kidney disease', 'Liver disease'], { required: true }),
      sel('prodrome', 'Prodrome', ['None', 'Fever and flu-like illness 1–3 days before', 'Sore eyes / sore throat first']),
      sel('previous', 'Previous drug reaction', ['None known', 'Yes — same drug or class', 'Yes — another drug']),
      text('allergies', 'Allergies', { required: true, placeholder: 'Record the suspected culprit here too' }),
      note('meds', 'Medicines continued (essential only)', { required: true }),
    ],
  },
  {
    id: SKIN, title: 'Skin and mucosa',
    subtitle: 'Count only detached or detachable (Nikolsky-positive) skin for the BSA — not erythema. Use the burns chart / rule of nines.',
    questions: [
      num('day', 'Day of disease (since the first skin lesion)', 'day', { required: true }),
      num('bsa', 'Body surface area detached or detachable', '%', { required: true }),
      sel('lesions', 'Lesions', ['Atypical (flat) targets and purpuric macules', 'Flaccid blisters', 'Sheets of detached epidermis', 'Mixed'], { required: true }),
      sel('nikolsky', 'Nikolsky sign', ['Positive', 'Negative', 'Not tested']),
      multi('mucosa', 'Mucosal involvement', ['None', ...MUCOSA], { required: true, redFlags: ['Eyes', 'Airway / bronchial'] }),
      sel('eye_grade', 'Eyes', ['Not involved', 'Conjunctival redness only', 'Pseudomembranes or epithelial defect', 'Corneal ulcer / loss of vision'], { required: true, redFlags: ['Pseudomembranes or epithelial defect', 'Corneal ulcer / loss of vision'] }),
      sel('progress', 'Since yesterday', ['First assessment', 'New blisters still forming', 'Stable — no new detachment', 'Re-epithelialising']),
      sel('infection', 'Skin infection', ['No signs', 'Swab positive, patient well', 'Spreading infection / sepsis']),
      sel('biopsy', 'Skin biopsy', ['Not done', 'Taken (histology ± immunofluorescence)', 'Result: full-thickness epidermal necrosis', 'Result: other (note)']),
    ],
  },
  {
    id: CARE, title: 'Where and how',
    questions: [
      sel('setting', 'Setting', ['General ward', 'Side room, warmed', 'Burns unit', 'ICU / HDU'], { required: true }),
      sel('dressing', 'Skin care', ['Not started', 'Non-adherent silicone / paraffin dressings, blisters de-roofed only if tense', 'Biosynthetic / biological dressing', 'Surgical debridement (exceptional)']),
      sel('immuno', 'Immunomodulation (with dermatology)', ['None — supportive care', 'Ciclosporin', 'IVIG', 'Etanercept', 'Short corticosteroid pulse (early)', 'Under discussion']),
      sel('feeding', 'Feeding', ['Eating and drinking', 'Soft diet', 'Nasogastric tube', 'Nil by mouth']),
      num('pain', 'Pain', '/10'),
    ],
  },
];

// ── scores ───────────────────────────────────────────────────────────────

const scores = (age: AgeProfile): ScoreDef[] => [
  { id: 'sjs_class', label: 'Classification', reference: 'Bastuji-Garin 1993 (by BSA detached)',
    compute: (a) => { const c = sjsClass(a); return c === null ? null : { value: c, band: `${bsa(a)}% detached`, tone: c === 'TEN' ? 'danger' : c === 'SJS' ? 'warn' : 'danger' }; } },
  { id: 'scorten', label: 'SCORTEN', reference: 'Bastuji-Garin 2000 — score in the first 24 h and on day 3',
    compute: (a) => { const s = scorten(a, age.ageYears); return s === null ? null : { value: s.score, band: `predicted mortality ${s.mortality}`, tone: s.score >= 3 ? 'danger' : s.score === 2 ? 'warn' : 'ok' }; } },
];

// ── alerts ───────────────────────────────────────────────────────────────

const flags = (age: AgeProfile): FlagRule[] => [
  { severity: 'urgent', text: 'Suspect drugs not yet stopped — stop every suspect and non-essential drug now (early withdrawal lowers mortality)', when: notStopped },
  { severity: 'urgent', text: 'Eye involvement — ophthalmology within 24 hours; lubricants 2-hourly and daily review to prevent blindness and adhesions', when: eyes },
  { severity: 'urgent', text: 'Airway / bronchial involvement or hypoxia — ICU, anaesthetic review; early intubation if deteriorating', when: airway },
  { severity: 'urgent', text: 'SCORTEN 3 or more, or more than 10% detached — manage in a burns unit or ICU', when: (a) => (scorten(a, age.ageYears)?.score ?? 0) >= 3 || (bsa(a) ?? 0) > 10 },
  { severity: 'urgent', text: 'Sepsis or shock — cultures (blood, skin from 3 sites), IV antibiotics guided by them; no prophylactic antibiotics otherwise', when: sepsis },
  { severity: 'warning', text: 'Sulfonamide culprit — no silver sulfadiazine dressings; avoid co-trimoxazole and related sulfa drugs', when: sulfa },
  { severity: 'warning', text: 'Genital involvement — daily genital care to prevent adhesions and stenosis (gynaecology / urology review)', when: (a) => mucosa(a).includes('Genital / urethral') },
  { severity: 'warning', text: 'Cannot drink or swallow — nasogastric feeding and IV fluids', when: (a) => emergency(a).includes('Cannot swallow or drink') },
  { severity: 'warning', text: 'HIV: check the antiretroviral (nevirapine) and co-trimoxazole prophylaxis — never re-start the culprit; HIV clinic to choose the replacement', when: (a) => conds(a).includes('HIV') },
];

// ── plan ─────────────────────────────────────────────────────────────────

const plan = (): PlanRule[] => [
  { domain: 'Surgical / wound management', priority: 'urgent', text: 'Stop all suspect and non-essential drugs; record the culprit as an allergy (drug + class) in the notes and on the allergy card', why: 'BAD 2016', when: () => true },
  { domain: 'Surgical / wound management', text: 'Skin: warmed side room (25–28 °C), pressure-relieving mattress; cleanse gently with warmed water or antimicrobial; leave detached epidermis in place as a biological dressing; de-roof only tense blisters; non-adherent dressings (silicone / paraffin gauze) with a secondary absorbent layer; emollient (50/50 white soft paraffin and liquid paraffin) to the whole skin', why: 'BAD 2016', when: () => true },
  { domain: 'Surgical / wound management', text: 'No silver sulfadiazine (sulfonamide)', when: sulfa },
  { referrals: refer(UNIT.ophthalmology, 'urgent'), domain: 'Surgical / wound management', text: 'Eyes: preservative-free lubricant every 2 hours, daily ophthalmology review, removal of pseudomembranes / glass-rod sweep; amniotic membrane if the cornea is involved', when: eyes },
  { domain: 'Surgical / wound management', text: 'Mouth: white soft paraffin to the lips 2-hourly, antiseptic mouthwash twice daily, benzydamine before meals; soft diet', when: (a) => mucosa(a).includes('Mouth / lips') },
  { domain: 'Surgical / wound management', text: 'Genitals: white soft paraffin, silicone dressings between surfaces; urinary catheter; vaginal dilator / mould as advised', when: (a) => mucosa(a).includes('Genital / urethral') },
  { domain: 'Comorbidity and metabolic optimisation', text: 'Fluids guided by urine output (0.5–1 mL/kg/h) and fluid balance; needs are lower than an equivalent burn (about 2 mL/kg/% BSA detached in 24 h to start)', when: (a) => (bsa(a) ?? 0) >= 10 },
  { domain: 'Comorbidity and metabolic optimisation', text: 'Stress-ulcer prophylaxis (PPI) while nil by mouth or in ICU', when: (a) => ['Nil by mouth', 'Nasogastric tube'].includes(ans(a, CARE, 'feeding')) || has(a, CARE, 'setting', 'ICU / HDU') },
  { referrals: refer(UNIT.dermatology, 'urgent'), domain: 'Comorbidity and metabolic optimisation', text: 'Immunomodulation is a dermatology decision (ciclosporin 3–5 mg/kg/day for 7–10 days has the best evidence; IVIG or etanercept as alternatives) — start early, within the first days, if chosen', why: 'BAD 2016; meta-analyses 2017–2021', when: (a) => (bsa(a) ?? 0) >= 10 || !has(a, CARE, 'immuno', 'None — supportive care') },
  { domain: 'Infection control and antimicrobials', text: 'No prophylactic antibiotics; skin swabs from 3 lesional sites every 48 h; treat only clinical infection guided by culture', why: 'BAD 2016', when: (a) => !sepsis(a) },
  { domain: 'Infection control and antimicrobials', priority: 'urgent', text: (a) => `Spreading infection / sepsis: blood and skin cultures, then IV antibiotics chosen by culture, covering Staph. aureus and Gram-negatives; after day 7 (Pseudomonas common) piperacillin-tazobactam 4.5 g 6-hourly ± vancomycin for MRSA${betaLactamCulprit(a) ? ' — but the culprit was a beta-lactam: no penicillin, cephalosporin or carbapenem; choose with microbiology' : ''}`, why: 'BAD 2016 (owner-confirmed 30 Dec 2026)', when: (a) => sepsis(a) || has(a, SKIN, 'infection', 'Spreading infection / sepsis') },
  { domain: 'Investigations', kind: 'investigation', text: 'Full blood count, urea, electrolytes, creatinine, bicarbonate, glucose, LFT, albumin, CRP (SCORTEN items on day 1 and day 3)', when: (a) => n(a, RED, 'urea') === null || n(a, RED, 'hco3') === null },
  { domain: 'Investigations', kind: 'investigation', text: 'Skin biopsy from the edge of a fresh blister (histology) and perilesional skin (direct immunofluorescence) to confirm and exclude other blistering diseases', when: (a) => has(a, SKIN, 'biopsy', 'Not done') || !ans(a, SKIN, 'biopsy') },
  { domain: 'Investigations', kind: 'investigation', text: 'Mycoplasma serology / PCR and chest X-ray (mycoplasma is a non-drug cause, especially in children)', when: () => true },
  { domain: 'Investigations', kind: 'investigation', text: 'HIV test with consent', when: (a) => !conds(a).includes('HIV') },
  { domain: 'Investigations', kind: 'investigation', text: 'Arterial blood gas and chest X-ray; bronchoscopy if airway involvement is suspected', when: airway },
  { domain: 'Analgesia and comfort', text: 'Analgesia to keep pain below 4/10 at rest — paracetamol and opioids; extra analgesia before dressing changes; avoid NSAIDs', when: () => true },
  { referrals: refer(UNIT.psychology), domain: 'Psychological and social care', text: 'Psychological support for the patient and family (frightening illness, appearance; screen for PTSD later)', when: () => true },
  { domain: 'Counselling, education and consent', text: 'Before discharge: written allergy card naming the culprit and its class, report to the national pharmacovigilance centre (NAFDAC ADR form), and first-degree relatives told (shared genetic risk for some drugs)', when: () => true },
  { referrals: refer(UNIT.dermatology), domain: 'Follow-up and safety-netting', text: 'Follow-up: dermatology at 2–6 weeks; ophthalmology if the eyes were involved; gynaecology / urology for genital involvement; watch for nail, dental, dry-eye and scarring problems', when: () => true },
];

// ── patient handout (plain words; English, Igbo, Pidgin) ───────────────────────────────

/** The medicines named for the patient to avoid, in plain words. */
const culpritWords = (c: string) => c === 'Herbal / traditional medicine' ? 'the herbal or traditional medicine that was taken' : c;

export function sjsHandout(a: Answers, age: AgeProfile, lang: HandoutLang = 'en'): ConditionHandout | null {
  const c = sjsClass(a);
  if (!c) return null;
  const T = handoutT(lang);
  const kid = age.under16;
  const cul = list(a, DRUG, 'culprit').filter(x => x !== 'Not identified yet');
  const m = mucosa(a);
  const sections: ConditionHandout['sections'] = [];

  sections.push({ title: 'What happened', lines: [
    `${kid ? 'Your child' : 'You'} had a rare, serious reaction to a medicine, called ${c === 'TEN' ? 'toxic epidermal necrolysis (TEN)' : c === 'SJS' ? 'Stevens–Johnson syndrome (SJS)' : 'Stevens–Johnson syndrome / toxic epidermal necrolysis'}.`,
    'The skin and the inside of the mouth, eyes or private parts blister and peel. It is not catching.',
  ] });

  sections.push({ title: 'The medicine that caused it', lines: [
    ...(cul.length
      ? [T('The medicine we think caused it: {drugs}.', { drugs: cul.map(x => T(culpritWords(x))).join(', ') }), `${kid ? 'Your child must NEVER take it again' : 'NEVER take it again'} — nor any medicine from the same family. Taking it again could cause the same reaction, or worse.`]
      : ['The medicine that caused it has not been found yet.', 'Do not restart any of the medicines that were stopped until a doctor says it is safe.']),
    ...(sulfa(a) ? ['This includes co-trimoxazole (Septrin) and other "sulfa" medicines.'] : []),
    ...(conds(a).includes('HIV') ? ['Do not stop or change HIV medicines on your own. The HIV clinic will choose a safe replacement.'] : []),
  ] });

  sections.push({ title: 'The allergy card', lines: [
    'Carry the allergy card at all times. It names the medicine and its family.',
    'Show it to every doctor, nurse, dentist, pharmacist and chemist before taking any medicine — including herbal medicines and medicines bought at a shop.',
    `Tell ${kid ? 'the child\'s brothers, sisters and parents' : 'your parents, brothers, sisters and children'}: the same medicine may be risky for them too.`,
  ] });

  sections.push({ title: 'Skin care at home', lines: [
    'Use a greasy moisturiser (such as white soft paraffin) on the skin every day.',
    'Wash gently with lukewarm water; pat dry. Do not pick or peel the skin.',
    'Do not put herbs, powders, hot water or chemicals on the skin.',
  ] });

  if (eyes(a)) sections.push({ title: 'Eye care', lines: [
    'Use the eye drops or ointment exactly as prescribed.',
    'Go to every eye clinic appointment — the eyes can be damaged after the skin heals.',
    'Dry, gritty eyes are common afterwards; tell the eye clinic.',
  ] });
  if (m.includes('Mouth / lips')) sections.push({ title: 'Mouth care', lines: [
    'Put white soft paraffin on the lips often.',
    'Use the mouthwash as prescribed.',
    'Eat soft food until the mouth heals.',
  ] });
  if (m.includes('Genital / urethral')) sections.push({ title: 'Care of the private parts', lines: [
    'Keep using the paraffin and dressings as the nurses showed you.',
    'Keep the gynaecology or urology appointments — they check that the skin heals without sticking together.',
  ] });

  sections.push({ title: 'Recovery', lines: [
    'Watch for problems with the nails, teeth, dry eyes or scarring — tell the clinic about any of them.',
    'This was a frightening illness. It is normal to feel upset afterwards — talk to us; help is available.',
    `Clinic visits: skin (dermatology) clinic in 2 to 6 weeks${eyes(a) ? ', and the eye clinic' : ''}${m.includes('Genital / urethral') ? ', and gynaecology or urology' : ''}.`,
  ] });

  sections.push({ title: 'Come back the same day if', lines: [
    'New blisters, peeling skin or a new rash.',
    'Fever or feeling very unwell.',
    'Red, painful or sticky eyes, blurred vision, or light hurting the eyes.',
    `${kid ? 'Your child cannot' : 'You cannot'} swallow, eat or drink.`,
    'Difficulty breathing — go to the emergency department now.',
  ] });
  // Every title and line goes through T (keyed by its exact English); lines built
  // from lists were translated above.
  return finishHandout({ title: T(`After ${c === 'SJS' ? 'Stevens–Johnson syndrome' : c === 'TEN' ? 'toxic epidermal necrolysis' : 'SJS / TEN'}: ${kid ? 'caring for your child' : 'looking after yourself'}`), sections: sections.map(s => ({ title: T(s.title), lines: s.lines.map(l => T(l)) })) }, lang);
}

const REFS = [
  'Creamer D et al. UK guidelines for the management of Stevens–Johnson syndrome/toxic epidermal necrolysis in adults 2016. Br J Dermatol 2016',
  'McPherson T et al. British Association of Dermatologists guidelines for SJS/TEN in children and young people 2018. Br J Dermatol 2019',
  'Bastuji-Garin S et al. SCORTEN: a severity-of-illness score for toxic epidermal necrolysis. J Invest Dermatol 2000',
  'Unit SJS/TEN management page and burns SCORTEN calculator in this app',
];

export const SJS_DEF: ConditionReviewDef = {
  id: SJS_ID,
  title: 'Stevens–Johnson syndrome / TEN review',
  short: 'SJS / TEN',
  icon: '🧴',
  subtitle: 'BAD 2016 · SCORTEN · BSA detached · eyes, mouth, genitals, airway',
  description: 'Red flags and SCORTEN bloods, the culprit drug and its timing, BSA detached and the mucosae (eyes graded), setting, skin care and immunomodulation — with nutrition, fluids, DVT prophylaxis and the allergy card.',
  sections: () => sections(),
  scores,
  flags,
  plan: () => plan(),
  confirmed: 'Content confirmed by the owner (30 Dec 2026). Suggestions only: the clinician examines, decides and signs.',
  references: REFS,
  counselling: ['What SJS / TEN is', 'The drug that caused it — never again, nor its class', 'The allergy card and telling every prescriber', 'Skin, eye and mouth care', 'What recovery looks like', 'Family members and the same drug', 'Warning signs after discharge'],
  diagnosis: (a) => {
    const c = sjsClass(a);
    if (!c) return null;
    const parts = [`${c === 'SJS' ? 'Stevens–Johnson syndrome' : c === 'TEN' ? 'Toxic epidermal necrolysis' : 'SJS–TEN overlap'} (${bsa(a)}% BSA detached)`];
    const cul = list(a, DRUG, 'culprit').filter(x => x !== 'Not identified yet');
    parts.push(cul.length ? `suspected culprit: ${cul.join(', ').toLowerCase()}` : 'culprit not yet identified');
    const m = mucosa(a);
    if (m.length) parts.push(`mucosa: ${m.join(', ').toLowerCase()}`);
    const d = n(a, SKIN, 'day'); if (d !== null) parts.push(`day ${d}`);
    return parts.join('; ');
  },
  infection: (a): InfectionKind | null => (sepsis(a) || has(a, SKIN, 'infection', 'Spreading infection / sepsis') ? 'sjs_sepsis' : null),
  pain: (a): PainSeverity | null => { const p = n(a, CARE, 'pain'); return p === null ? null : p >= 7 ? 'severe' : p >= 4 ? 'moderate' : 'mild'; },
  // A beta-lactam culprit rules out every beta-lactam (piperacillin-tazobactam in the sepsis pack included).
  allergies: (a) => [String(ans(a, DRUG, 'allergies') || ''), ...list(a, DRUG, 'culprit').filter(x => x !== 'Not identified yet'), betaLactamCulprit(a) ? 'beta-lactam (SJS/TEN culprit)' : ''].filter(Boolean).join('; '),
  comorbidityText: (a) => [conds(a).includes('Kidney disease') ? 'CKD' : '', conds(a).includes('Liver disease') ? 'liver disease' : '', conds(a).includes('Pregnancy') ? 'pregnancy' : ''].filter(Boolean).join(' '),
  nutrition: (a) => ({
    sepsis: sepsis(a),
    stress: (bsa(a) ?? 0) >= 10 ? 'burns' : sepsis(a) ? 'sepsis' : 'infection',
    tbsaPct: bsa(a),
    daysSinceInjury: n(a, SKIN, 'day'),
    icu: has(a, CARE, 'setting', 'ICU / HDU'),
    ckd: conds(a).includes('Kidney disease'),
    liverDisease: conds(a).includes('Liver disease'),
    mobility: (bsa(a) ?? 0) >= 10 ? 'bedbound' : 'ambulatory',
    labs: {
      ...(n(a, RED, 'glucose') !== null ? { glucoseMmolL: n(a, RED, 'glucose') } : {}),
      ...(n(a, RED, 'creat') !== null ? { creatinineUmolL: n(a, RED, 'creat') } : {}),
      ...(n(a, RED, 'albumin') !== null ? { albuminGL: n(a, RED, 'albumin') } : {}),
      ...(n(a, RED, 'hb') !== null ? { hbGL: n(a, RED, 'hb')! * 10 } : {}),
    },
  }),
  nilByMouth: (a) => has(a, CARE, 'feeding', 'Nil by mouth') || has(a, 'nutrition', 'intake', 'Nil by mouth / tube fed'),
  bleedingRisk: () => false,
  handout: (a, age, lang) => sjsHandout(a, age, lang),
  handoutLangs: HANDOUT_LANGS,
  differentials: (age) => [
    { id: 'ssss', label: 'Staphylococcal scalded skin syndrome', clue: age.minor ? 'young child, tender skin, NO mucosal involvement, superficial peeling, often after a skin or nose infection' : 'renal failure or immunosuppression, no mucosal involvement, superficial split', test: 'Skin biopsy or frozen section (split below the granular layer, not full-thickness necrosis); swab the source', mustExclude: true },
    { id: 'em', label: 'Erythema multiforme major (herpes / mycoplasma)', clue: 'typical raised three-zone targets on the limbs, under 10% detachment, recent cold sore', test: 'Clinical pattern; HSV PCR, mycoplasma serology' },
    { id: 'dress', label: 'DRESS', clue: 'facial swelling, widespread rash, fever, lymph nodes, eosinophilia, abnormal liver — 2–8 weeks after the drug, little detachment', test: 'FBC with eosinophils, LFT, renal function; RegiSCAR score' },
    { id: 'agep', label: 'Acute generalised exanthematous pustulosis (AGEP)', clue: 'hundreds of small sterile pustules on red skin within days of an antibiotic', test: 'Clinical; biopsy (subcorneal pustules)' },
    { id: 'gbfde', label: 'Generalised bullous fixed drug eruption', clue: 'well-demarcated dusky patches recurring at the same sites, previous episodes, patient well', test: 'History of recurrence at the same sites; biopsy' },
    { id: 'autoimmune', label: 'Autoimmune blistering disease (pemphigus, bullous pemphigoid, linear IgA)', clue: 'no clear drug, older patient, tense blisters, oral erosions for weeks', test: 'Skin biopsy with direct immunofluorescence; serology' },
    { id: 'burn', label: 'Thermal / chemical burn or herbal application injury', clue: 'history of contact, sharp margins, distribution matching the exposure', test: 'History and distribution' },
  ],
  bundle: () => [
    { id: 'ophth', label: 'Ophthalmology review within 24 hours', when: eyes, urgent: true },
    { id: 'allergy', label: 'Culprit recorded as an allergy (notes, drug chart, allergy card)' },
    { id: 'adr', label: 'Adverse drug reaction reported (NAFDAC pharmacovigilance form)' },
    { id: 'biopsy', label: 'Skin biopsy taken (histology ± immunofluorescence)' },
    { id: 'swabs', label: 'Skin swabs from 3 sites (repeat every 48 h)' },
    { id: 'room', label: 'Warm side room and pressure-relieving mattress' },
    { id: 'mouth', label: 'Mouth and lip care started', when: (a) => mucosa(a).includes('Mouth / lips') },
    { id: 'catheter', label: 'Urinary catheter for genital involvement or strict fluid balance', when: (a) => mucosa(a).includes('Genital / urethral') || (bsa(a) ?? 0) >= 10 },
    { id: 'photos', label: 'Skin photographed and BSA charted (daily)' },
    { id: 'derm', label: 'Dermatology involved in the decisions' },
  ],
};
