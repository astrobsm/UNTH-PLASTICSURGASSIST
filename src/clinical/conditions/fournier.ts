/**
 * Fournier's gangrene review (necrotising soft-tissue infection of the
 * perineum, genitalia and perianal region).
 *
 * Built first from what the app already holds — the soft-tissue infection
 * protocol (data/softTissueInfectionProtocol.ts: Fournier's classification,
 * LRINEC, qSOFA, lab panels, nursing and education), the LRINEC calculation of
 * the hand-infection review and the 'necrotising' antibiotic pack — then
 * completed from the WSES/SIS-E 2018 necrotising soft-tissue infection
 * guideline, the EAU guidance on Fournier's gangrene, the Fournier's Gangrene
 * Severity Index (Laor 1995) and the Uludag FGSI (Yilmazlar 2010).
 * Content confirmed by the owner 30 Dec 2026.
 *
 * Order: resuscitation red flags and bloods, the patient and the source, the
 * extent, then the surgical plan (debridement, diversion, cover).
 */
import { ans, has, multi, n, note, num, sel, text } from '../templates/common';
import type { AgeProfile } from '../templates/paediatric';
import type { Answers, FlagRule, PlanRule, ScoreDef, TemplateSection } from '../templates/types';
import type { InfectionKind, PainSeverity } from '../prescribing/quickPacks';
import { lrinecIn } from './handInfection';
import type { ConditionHandout, ConditionReviewDef, HandoutLang } from './types';
import { finishHandout, handoutT, HANDOUT_LANGS } from './handoutLanguages';
import { refer, UNIT } from './referralUnits';

export const FOURNIER_ID = 'fournier';
const RED = 'fg_red', PT = 'fg_pt', EXT = 'fg_ext', P = 'fg_plan';

export const FG_EMERGENCY = [
  'Septic shock (low blood pressure despite fluids)', 'Confusion / reduced consciousness', 'Crepitus / gas in the tissues',
  'Skin necrosis, bullae or dusky skin', 'Rapid spread (hours)', 'Pain out of proportion to the skin', 'Diabetic ketoacidosis',
];
const AREAS = [
  'Scrotum', 'Penis', 'Labia / vulva', 'Perineum', 'Perianal skin', 'Buttock', 'Groin / inguinal', 'Thigh',
  'Lower anterior abdominal wall', 'Above the umbilicus / flank / chest wall',
];
const SOURCES = [
  'Anorectal (perianal / ischiorectal abscess, fissure, fistula)', 'Urological (urethral stricture, catheter, instrumentation, urethritis)',
  'Genital skin (boil, injury, piercing)', 'Trauma / injection', 'After surgery (circumcision, haemorrhoids, hernia, vasectomy)',
  'Gynaecological (Bartholin abscess, episiotomy, abortion)', 'Not found yet',
];

const list = (a: Answers, s: string, q: string): string[] => (Array.isArray(ans(a, s, q)) ? ans(a, s, q) : []).filter((x: string) => x !== 'None');
const emergency = (a: Answers) => list(a, RED, 'emergency');
const areas = (a: Answers) => list(a, EXT, 'areas');
const conds = (a: Answers) => list(a, PT, 'conditions');
const diabetic = (a: Answers) => conds(a).includes('Diabetes');
const ckd = (a: Answers) => conds(a).includes('Chronic kidney disease') || (n(a, RED, 'creat') ?? 0) > 150;
const shock = (a: Answers) => emergency(a).includes('Septic shock (low blood pressure despite fluids)') || (n(a, RED, 'sbp') ?? 999) < 90 || (n(a, RED, 'lactate') ?? 0) >= 4;
const sepsis = (a: Answers) => shock(a) || emergency(a).includes('Confusion / reduced consciousness') || ((n(a, RED, 'temp') ?? 37) > 38.3 && (n(a, RED, 'hr') ?? 0) > 100) || (qsofa(a) ?? 0) >= 2;
const debrided = (a: Answers) => ['Done — first debridement', 'Done — relook / serial debridements'].includes(ans(a, P, 'debridement'));
const notYetDebrided = (a: Answers) => ['Not yet', 'Booked — waiting'].includes(ans(a, P, 'debridement'));
const sphincter = (a: Answers) => has(a, EXT, 'sphincter', 'Involved / exposed') || has(a, EXT, 'faecal', 'Yes — soiling the wound');
const urethra = (a: Answers) => has(a, EXT, 'urethra', 'Involved / stricture / extravasation');

export function qsofa(a: Answers): number | null {
  const rr = n(a, RED, 'rr'), sbp = n(a, RED, 'sbp');
  if (rr === null && sbp === null) return null;
  return ((rr ?? 0) >= 22 ? 1 : 0) + (sbp !== null && sbp <= 100 ? 1 : 0) + (emergency(a).includes('Confusion / reduced consciousness') ? 1 : 0);
}

/** One FGSI parameter: [threshold, points] bands from high to low, checked in order. */
const band = (v: number, hi: [number, number][], lo: [number, number][]): number => {
  for (const [t, p] of hi) if (v >= t) return p;
  for (const [t, p] of lo) if (v <= t) return p;
  return 0;
};

/**
 * Fournier's Gangrene Severity Index (Laor 1995): nine APACHE-style
 * parameters, 0–4 each. Only when all nine are recorded. > 9 = high mortality.
 * Creatinine is entered in µmol/L and converted to mg/dL here.
 */
export function fgsi(a: Answers): number | null {
  const t = n(a, RED, 'temp'), hr = n(a, RED, 'hr'), rr = n(a, RED, 'rr'), na = n(a, RED, 'na'), k = n(a, RED, 'k'), cr = n(a, RED, 'creat'),
    hct = n(a, RED, 'hct'), wbc = n(a, RED, 'wbc'), hco3 = n(a, RED, 'hco3');
  if ([t, hr, rr, na, k, cr, hct, wbc, hco3].some(v => v === null)) return null;
  const crMg = cr! / 88.4;
  return band(t!, [[41, 4], [39, 3], [38.5, 1]], [[29.9, 4], [31.9, 3], [33.9, 2], [35.9, 1]])
    + band(hr!, [[180, 4], [140, 3], [110, 2]], [[39, 4], [54, 3], [69, 2]])
    + band(rr!, [[50, 4], [35, 3], [25, 1]], [[5, 4], [9, 2], [11, 1]])
    + band(na!, [[180, 4], [160, 3], [155, 2], [150, 1]], [[110, 4], [119, 3], [129, 2]])
    + band(k!, [[7, 4], [6, 3], [5.5, 1]], [[2.49, 4], [2.9, 2], [3.4, 1]])
    + band(crMg, [[3.5, 4], [2, 3], [1.5, 2]], [[0.59, 2]])
    + band(hct!, [[60, 4], [50, 2], [46, 1]], [[19.9, 4], [29.9, 2]])
    + band(wbc!, [[40, 4], [20, 2], [15, 1]], [[0.99, 4], [2.9, 2]])
    + band(hco3!, [[52, 4], [41, 3], [32, 1]], [[14.9, 4], [17.9, 3], [21.9, 2]]);
}

/** Uludag FGSI: FGSI + age ≥ 50 (1) + spread (genital or perianal only 1, pelvis 2, beyond the pelvis 6). > 9 = poor prognosis. */
export function ufgsi(a: Answers, ageYears: number | null): number | null {
  const f = fgsi(a);
  const ar = areas(a);
  if (f === null || !ar.length || ageYears === null) return null;
  const beyond = ar.some(x => /umbilicus|Thigh|Lower anterior/.test(x));
  const pelvis = ar.some(x => /Groin|Buttock/.test(x));
  return f + (ageYears >= 50 ? 1 : 0) + (beyond ? 6 : pelvis ? 2 : 1);
}

// ── sections ────────────────────────────────────────────────────────────

const sections = (): TemplateSection[] => [
  {
    id: RED, title: 'Resuscitate first — red flags and bloods',
    subtitle: 'A clinical diagnosis: do not wait for bloods or a scan to call theatre. The bloods below give LRINEC and the severity index.',
    questions: [
      num('temp', 'Temperature', '°C', { required: true }),
      num('hr', 'Heart rate', '/min', { required: true }),
      num('rr', 'Respiratory rate', '/min', { required: true }),
      num('sbp', 'Systolic blood pressure', 'mmHg', { required: true }),
      num('urine', 'Urine output', 'mL/kg/h'),
      multi('emergency', 'Life-threatening findings', ['None', ...FG_EMERGENCY], { required: true, redFlags: FG_EMERGENCY }),
      num('wbc', 'White cell count', '× 10⁹/L'),
      num('hb', 'Haemoglobin', 'g/dL'),
      num('hct', 'Haematocrit', '%'),
      num('na', 'Sodium', 'mmol/L'),
      num('k', 'Potassium', 'mmol/L'),
      num('creat', 'Creatinine', 'µmol/L'),
      num('hco3', 'Bicarbonate', 'mmol/L'),
      num('crp', 'CRP', 'mg/L'),
      num('rbs', 'Blood glucose', 'mmol/L'),
      num('lactate', 'Lactate', 'mmol/L'),
      num('albumin', 'Albumin', 'g/L'),
    ],
  },
  {
    id: PT, title: 'The patient and the source',
    questions: [
      sel('sex', 'Sex', ['Male', 'Female'], { required: true }),
      multi('conditions', 'Risk factors', ['None', 'Diabetes', 'HIV', 'Alcohol excess', 'Obesity', 'Chronic kidney disease', 'Liver disease', 'Immunosuppression / steroids / chemotherapy', 'Malignancy', 'Paraplegia / long-term catheter'], { required: true }),
      num('hba1c', 'HbA1c', '%'),
      multi('source', 'Likely source', SOURCES, { required: true }),
      num('days', 'Days since symptoms began', 'days', { required: true }),
      sel('tetanus', 'Tetanus immunisation', ['Up to date (within 10 years)', 'Not up to date / unknown'], { required: true }),
      sel('prior', 'Treatment before arrival', ['None', 'Oral antibiotics', 'Incision elsewhere', 'Herbal / traditional application'], { redFlags: ['Herbal / traditional application'] }),
      text('allergies', 'Allergies', { required: true, placeholder: 'None known, or list them (e.g. penicillin — rash)' }),
      note('meds', 'All current medicines', { required: true }),
    ],
  },
  {
    id: EXT, title: 'Extent of the infection',
    subtitle: 'Mark the skin edge of the erythema and time it; the fascial necrosis usually extends beyond the skin changes.',
    questions: [
      multi('areas', 'Areas involved', AREAS, { required: true, redFlags: ['Above the umbilicus / flank / chest wall', 'Thigh'] }),
      sel('skin', 'Worst skin finding', ['Erythema and swelling only', 'Dusky / purple skin', 'Bullae', 'Black necrosis', 'Crepitus'], { required: true, redFlags: ['Black necrosis', 'Crepitus'] }),
      sel('testes', 'Testes', ['Viable (usually spared)', 'Involved — orchidectomy considered', 'Not applicable']),
      sel('urethra', 'Urethra', ['Not involved', 'Involved / stricture / extravasation', 'Not assessed']),
      sel('sphincter', 'Anal sphincter / rectum', ['Not involved', 'Involved / exposed', 'Not assessed']),
      sel('faecal', 'Faecal soiling of the wound', ['No', 'Yes — soiling the wound']),
      sel('imaging', 'Imaging', ['Not done (clinical diagnosis — straight to theatre)', 'X-ray / ultrasound — gas', 'CT — gas along fascial planes', 'CT — extent mapped, no gas', 'CT — intra-abdominal / retroperitoneal source']),
      num('area_pct', 'Estimated body surface involved', '%'),
    ],
  },
  {
    id: P, title: 'Surgery and diversion',
    questions: [
      sel('debridement', 'Radical debridement', ['Not yet', 'Booked — waiting', 'Done — first debridement', 'Done — relook / serial debridements'], { required: true, redFlags: ['Not yet', 'Booked — waiting'] }),
      num('n_debride', 'Number of debridements so far', ''),
      sel('relook', 'Relook planned', ['Yes — within 24–48 h', 'No — wound clean', 'Not yet decided']),
      sel('urinary', 'Urinary diversion', ['None needed', 'Urethral catheter', 'Suprapubic catheter']),
      sel('stoma', 'Faecal diversion', ['None needed', 'Faecal management system', 'Diverting colostomy — planned', 'Diverting colostomy — done']),
      sel('wound', 'Wound management now', ['Packed, dressed twice daily', 'Negative-pressure wound therapy', 'Granulating — ready for cover']),
      sel('cover', 'Reconstruction plan', ['Not yet', 'Heal by secondary intention', 'Delayed primary / secondary closure', 'Split-thickness skin graft', 'Testes into thigh pockets', 'Local flaps (scrotal advancement, thigh / gracilis / ALT)']),
      num('pain', 'Pain', '/10'),
    ],
  },
];

// ── scores ───────────────────────────────────────────────────────────────

const scores = (age: AgeProfile): ScoreDef[] => [
  { id: 'lrinec', label: 'LRINEC', reference: 'Wong 2004 — supports, never excludes, necrotising infection',
    compute: (a) => { const v = lrinecIn(a, RED); return v === null ? null : { value: v, band: v >= 8 ? 'high risk' : v >= 6 ? 'intermediate' : 'low — does NOT exclude', tone: v >= 6 ? 'danger' : 'warn' }; } },
  { id: 'fgsi', label: 'FGSI', reference: 'Laor 1995 — Fournier\'s Gangrene Severity Index',
    compute: (a) => { const v = fgsi(a); return v === null ? null : { value: v, band: v > 9 ? 'high mortality (> 9)' : 'lower mortality (≤ 9)', tone: v > 9 ? 'danger' : 'warn' }; } },
  { id: 'ufgsi', label: 'Uludag FGSI', reference: 'Yilmazlar 2010 — FGSI + age + extent',
    compute: (a) => { const v = ufgsi(a, age.ageYears); return v === null ? null : { value: v, band: v > 9 ? 'poor prognosis (> 9)' : 'better prognosis (≤ 9)', tone: v > 9 ? 'danger' : 'warn' }; } },
  { id: 'qsofa', label: 'qSOFA', reference: 'Sepsis-3',
    compute: (a) => { const v = qsofa(a); return v === null ? null : { value: v, band: v >= 2 ? 'high risk of death — sepsis pathway' : 'not high risk', tone: v >= 2 ? 'danger' : 'ok' }; } },
];

// ── alerts ───────────────────────────────────────────────────────────────

const flags = (age: AgeProfile): FlagRule[] => [
  { severity: 'urgent', text: 'Not yet debrided — emergency radical debridement in theatre now; every hour of delay raises mortality', when: (a) => notYetDebrided(a) },
  { severity: 'urgent', text: 'Septic shock — sepsis six now: high-flow oxygen, cultures, IV antibiotics within 1 hour, fluids, lactate, urine output; vasopressors and ICU', when: shock },
  { severity: 'urgent', text: 'Diabetic ketoacidosis — DKA protocol alongside resuscitation; it worsens the anaesthetic risk but does not delay source control', when: (a) => emergency(a).includes('Diabetic ketoacidosis') },
  { severity: 'urgent', text: 'Spread above the umbilicus / flank — extensive disease: plan a wide debridement, ICU bed, blood available', when: (a) => areas(a).includes('Above the umbilicus / flank / chest wall') },
  { severity: 'warning', text: 'FGSI above 9 — high predicted mortality: ICU, early relook and family counselling', when: (a) => (fgsi(a) ?? 0) > 9 },
  { severity: 'warning', text: 'Anal sphincter involved or faecal soiling — diverting colostomy (or a faecal management system) so the wound can heal', when: (a) => sphincter(a) && !['Diverting colostomy — planned', 'Diverting colostomy — done', 'Faecal management system'].includes(ans(a, P, 'stoma')) },
  { severity: 'warning', text: 'Urethral involvement or stricture — suprapubic catheter', when: (a) => urethra(a) && !has(a, P, 'urinary', 'Suprapubic catheter') },
  { severity: 'warning', text: 'Source not yet found — examine the anorectum (EUA) and urethra; a missed source keeps the infection going', when: (a) => list(a, PT, 'source').includes('Not found yet') },
  { severity: 'warning', text: 'Relook not planned after a first debridement — relook in theatre within 24–48 hours is standard', when: (a) => has(a, P, 'debridement', 'Done — first debridement') && !has(a, P, 'relook', 'Yes — within 24–48 h') },
  { severity: 'warning', text: 'Glucose above 10 mmol/L — variable-rate insulin; hyperglycaemia feeds the infection', when: (a) => (n(a, RED, 'rbs') ?? 0) > 10 },
];

// ── plan ─────────────────────────────────────────────────────────────────

const plan = (): PlanRule[] => [
  { domain: 'Surgical / wound management', priority: 'urgent', text: 'Emergency radical debridement of all necrotic skin, fat and fascia back to bleeding tissue — usually within hours of diagnosis; testes are usually viable and kept', why: 'WSES/SIS-E 2018', when: (a) => !debrided(a) },
  { domain: 'Surgical / wound management', text: 'Relook in theatre at 24–48 h and repeat until no further necrosis (most patients need 2–4 debridements)', why: 'WSES/SIS-E 2018', when: () => true },
  { domain: 'Surgical / wound management', text: 'Tissue (not swab) for Gram stain, culture and histology at every debridement', when: () => true },
  { domain: 'Surgical / wound management', text: 'Diverting colostomy when the anal sphincter is involved or faecal soiling continues; a faecal management system may do in less extensive disease', when: sphincter },
  { domain: 'Surgical / wound management', text: 'Urinary diversion: urethral catheter, or suprapubic catheter if the urethra is involved or strictured', when: () => true },
  { domain: 'Surgical / wound management', text: 'Once clean and granulating: negative-pressure wound therapy, then cover — secondary healing, split-skin graft, scrotal advancement, testes in thigh pockets, or a flap (gracilis / ALT / pudendal thigh)', when: (a) => debrided(a) },
  { domain: 'Infection control and antimicrobials', priority: 'urgent', text: 'Broad-spectrum IV antibiotics within 1 hour (necrotising pack): ceftriaxone + metronidazole + clindamycin for toxin suppression; piperacillin-tazobactam or meropenem + clindamycin instead if hospital-acquired, catheterised, recent antibiotics or immunocompromised; add vancomycin for MRSA risk — then adjust to tissue culture', why: 'WSES/SIS-E 2018; IDSA 2014 (owner-confirmed 30 Dec 2026)', when: () => true },
  { domain: 'Infection control and antimicrobials', text: 'Tetanus toxoid ± immunoglobulin', when: (a) => has(a, PT, 'tetanus', 'Not up to date / unknown') },
  { referrals: refer(UNIT.icu, 'emergency'), domain: 'Comorbidity and metabolic optimisation', priority: 'urgent', text: 'Sepsis resuscitation: balanced crystalloid, target MAP ≥ 65 mmHg and urine ≥ 0.5 mL/kg/h; ICU / HDU', when: sepsis },
  { domain: 'Comorbidity and metabolic optimisation', text: 'Glycaemic control: variable-rate insulin infusion while unwell; target 6–10 mmol/L', when: (a) => diabetic(a) || (n(a, RED, 'rbs') ?? 0) > 10 },
  { domain: 'Comorbidity and metabolic optimisation', text: 'Transfuse to haemoglobin ≥ 8 g/dL before and after debridement; group and cross-match', when: () => true },
  { domain: 'Investigations', kind: 'investigation', priority: 'urgent', text: 'Blood cultures × 2, lactate and arterial / venous blood gas before antibiotics', when: () => true },
  { domain: 'Investigations', kind: 'investigation', text: 'Full blood count, urea and electrolytes, creatinine, LFT, glucose, CRP, coagulation, group and cross-match', when: (a) => n(a, RED, 'wbc') === null || n(a, RED, 'creat') === null },
  { domain: 'Investigations', kind: 'investigation', text: 'Bicarbonate, potassium and haematocrit for the severity index (FGSI)', when: (a) => fgsi(a) === null },
  { domain: 'Investigations', kind: 'investigation', text: 'HbA1c (undiagnosed diabetes is common)', when: (a) => n(a, PT, 'hba1c') === null },
  { domain: 'Investigations', kind: 'investigation', text: 'HIV test with consent', when: (a) => !conds(a).includes('HIV') },
  { domain: 'Investigations', kind: 'investigation', text: 'CT abdomen and pelvis if the extent or source is unclear and the patient is stable — never delay theatre for it', when: (a) => !ans(a, EXT, 'imaging') || /^Not done/.test(ans(a, EXT, 'imaging')) },
  { domain: 'Investigations', kind: 'investigation', text: 'Urine dipstick, microscopy and culture', when: () => true },
  { domain: 'Analgesia and comfort', text: 'Analgesia before dressing changes (opioid or ketamine for large wounds)', when: () => true },
  { referrals: refer(UNIT.physio), domain: 'Rehabilitation and function', text: 'Early mobilisation once haemodynamically stable; physiotherapy', when: (a) => debrided(a) },
  { domain: 'Counselling, education and consent', text: 'Explain to the patient and family: life-threatening infection, several operations, possible stoma and catheter, reconstruction later, effect on sexual and urinary function', when: () => true },
  { referrals: refer(UNIT.psychology), domain: 'Psychological and social care', text: 'Psychological support — genital disfigurement and sexual function', when: (a) => debrided(a) },
  { referrals: refer(UNIT.urology), domain: 'Follow-up and safety-netting', text: 'After discharge: wound and stoma review, urology follow-up for stricture, plan stoma reversal once healed', when: (a) => debrided(a) },
];

// ── patient handout (plain words; English, Igbo, Pidgin) ───────────────────────────────

export function fournierHandout(a: Answers, lang: HandoutLang = 'en'): ConditionHandout | null {
  if (!areas(a).length) return null;
  const T = handoutT(lang);
  const stoma = String(ans(a, P, 'stoma') || '');
  const wound = String(ans(a, P, 'wound') || '');
  const cover = String(ans(a, P, 'cover') || '');
  const sections: ConditionHandout['sections'] = [];
  sections.push({ title: 'What is happening', lines: [
    'Fournier\'s gangrene is a serious infection of the skin and the tissue under it, around the genitals and back passage. It spreads fast and kills the tissue.',
    'The treatment is an operation to remove all the dead tissue, with strong antibiotics through a drip.',
    'Most people need 2 to 4 operations. The team looks at the wound again in theatre 1 to 2 days after each one.',
    ...(debrided(a) ? [] : ['The first operation must happen within hours. Waiting makes it more dangerous.']),
  ] });
  const tubes: string[] = [has(a, P, 'urinary', 'Suprapubic catheter') ? 'A tube through the lower belly drains urine from the bladder (a suprapubic catheter).' : 'A tube (catheter) drains urine from the bladder, so urine does not soil the wound.'];
  if (stoma.startsWith('Diverting colostomy')) tubes.push('A colostomy (stool comes out into a bag on the belly) keeps stool away from the wound so it can heal. It can usually be closed again once you have healed.');
  else if (stoma === 'Faecal management system') tubes.push('A soft tube collects stool so it does not soil the wound.');
  sections.push({ title: 'Catheter and stool', lines: tubes });
  const care: string[] = [];
  if (wound === 'Packed, dressed twice daily') care.push('The wound is packed and dressed twice a day.');
  if (wound === 'Negative-pressure wound therapy') care.push('A vacuum dressing (a small pump) draws fluid out of the wound and helps it shrink. Keep the pump switched on.');
  care.push('You will get pain medicine before dressing changes.');
  care.push('Do not put herbs or traditional medicines on the wound.');
  if (cover === 'Split-thickness skin graft') care.push('Once the wound is clean, it will be covered with a skin graft (thin skin taken from another part of the body).');
  else if (cover === 'Testes into thigh pockets') care.push('Once the wound is clean, the testicles may be placed in pockets under the skin of the thighs to keep them safe and covered.');
  else if (/^Local flaps/.test(cover)) care.push('Once the wound is clean, it will be covered with nearby skin and tissue (a flap).');
  else if (cover === 'Delayed primary / secondary closure') care.push('Once the wound is clean, it may be stitched closed.');
  else if (cover === 'Heal by secondary intention') care.push('The wound will heal from the bottom up with dressings.');
  sections.push({ title: 'The wound', lines: care });
  const rec = [
    'Eat plenty of protein and energy foods: eggs, fish, beans, chicken, milk, groundnut. The dietitian will help.',
    'Start moving and walking as soon as the team says it is safe. The physiotherapist will help.',
  ];
  if (diabetic(a) || (n(a, RED, 'rbs') ?? 0) > 10) rec.push('High blood sugar feeds this infection. Your sugar will be controlled with insulin while you are unwell — keep it controlled at home too.');
  sections.push({ title: 'Getting better', lines: rec });
  sections.push({ title: 'Feelings, sex and passing urine', lines: [
    'This infection and its operations can change how the genitals look, and can affect sex and passing urine.',
    'It is normal to feel worried or low. Talk to us — support is available.',
  ] });
  if (debrided(a)) sections.push({ title: 'After you go home', lines: [
    'Keep every wound and stoma check.',
    'You will see the urology team to check for narrowing of the urine pipe (stricture).',
    ...(stoma.startsWith('Diverting colostomy') ? ['Once you have healed, we will plan an operation to close the colostomy.'] : []),
  ] });
  sections.push({ title: 'Come back the same day if', lines: [
    'Fever, shivering, or you feel very unwell, drowsy or confused.',
    'Redness or swelling spreading again around the wound.',
    'Skin turning dusky, purple or black, or blisters.',
    'Pain much worse than before.',
  ] });
  // Every title and line goes through T (keyed by its exact English); lines built
  // from lists were translated above.
  return finishHandout({ title: T('Fournier\'s gangrene: what to expect'), sections: sections.map(s => ({ title: T(s.title), lines: s.lines.map(l => T(l)) })) }, lang);
}

const REFS = [
  'Sartelli M et al. WSES/SIS-E consensus conference: recommendations for the management of skin and soft-tissue infections (2018)',
  'Laor E et al. Outcome prediction in patients with Fournier\'s gangrene (FGSI). J Urol 1995',
  'Yilmazlar T et al. Fournier\'s gangrene: an analysis of 80 patients and a novel scoring system (UFGSI). Tech Coloproctol 2010',
  'Wong CH et al. The LRINEC score. Crit Care Med 2004',
  'Singer M et al. Sepsis-3 definitions (qSOFA). JAMA 2016',
  'Unit protocol — soft-tissue infection (Fournier\'s gangrene) in this app',
];

export const FOURNIER_DEF: ConditionReviewDef = {
  id: FOURNIER_ID,
  title: 'Fournier\'s gangrene review',
  short: 'Fournier\'s gangrene',
  icon: '🚨',
  subtitle: 'WSES 2018 · LRINEC · FGSI / UFGSI · qSOFA · debridement · diversion',
  description: 'Resuscitation and bloods, risk factors and the source, extent (areas, testes, urethra, sphincter), debridement and relook, urinary and faecal diversion, and cover — with antibiotics, nutrition, fluids and DVT prophylaxis.',
  sections: () => sections(),
  scores,
  flags,
  plan: () => plan(),
  confirmed: 'Content confirmed by the owner (30 Dec 2026). Suggestions only: the clinician examines, decides and signs.',
  references: REFS,
  counselling: ['What Fournier\'s gangrene is and why surgery is urgent', 'Several operations and the relook', 'Catheter and possible stoma', 'Reconstruction and appearance', 'Sexual and urinary function', 'Diabetes control', 'Warning signs after discharge'],
  diagnosis: (a) => {
    const ar = areas(a);
    if (!ar.length) return null;
    const parts = [`Fournier's gangrene — ${ar.join(', ').toLowerCase()}`];
    const src = list(a, PT, 'source').filter(s => s !== 'Not found yet');
    if (src.length) parts.push(`source: ${src.map(s => s.split(' (')[0].toLowerCase()).join(', ')}`);
    if (shock(a)) parts.push('septic shock'); else if (sepsis(a)) parts.push('sepsis');
    const f = fgsi(a); if (f !== null) parts.push(`FGSI ${f}`);
    if (diabetic(a)) parts.push('diabetes');
    return parts.join('; ');
  },
  infection: (): InfectionKind => 'necrotising',
  pain: (a): PainSeverity | null => { const p = n(a, P, 'pain'); return p === null ? null : p >= 7 ? 'severe' : p >= 4 ? 'moderate' : 'mild'; },
  allergies: (a) => String(ans(a, PT, 'allergies') || ''),
  comorbidityText: (a) => [diabetic(a) ? 'diabetes' : '', ckd(a) ? 'CKD' : '', conds(a).includes('Liver disease') ? 'liver disease' : ''].filter(Boolean).join(' '),
  nutrition: (a) => ({
    diabetes: diabetic(a),
    ckd: ckd(a),
    sepsis: sepsis(a),
    stress: sepsis(a) ? 'sepsis' : 'infection',
    mobility: 'bedbound',
    labs: {
      ...(n(a, PT, 'hba1c') !== null ? { hba1cPct: n(a, PT, 'hba1c') } : {}),
      ...(n(a, RED, 'crp') !== null ? { crpMgL: n(a, RED, 'crp') } : {}),
      ...(n(a, RED, 'creat') !== null ? { creatinineUmolL: n(a, RED, 'creat') } : {}),
      ...(n(a, RED, 'rbs') !== null ? { glucoseMmolL: n(a, RED, 'rbs') } : {}),
      ...(n(a, RED, 'albumin') !== null ? { albuminGL: n(a, RED, 'albumin') } : {}),
      ...(n(a, RED, 'hb') !== null ? { hbGL: n(a, RED, 'hb')! * 10 } : {}),
    },
  }),
  nilByMouth: (a) => has(a, 'nutrition', 'intake', 'Nil by mouth / tube fed') || notYetDebrided(a),
  bleedingRisk: () => false,
  handout: (a, _age, lang) => fournierHandout(a, lang),
  handoutLangs: HANDOUT_LANGS,
  differentials: () => [
    { id: 'cellulitis', label: 'Scrotal / perineal cellulitis without necrosis', clue: 'well-demarcated erythema, no crepitus, no skin necrosis, improving on antibiotics', test: 'Serial examination every 4–6 h with the margin marked; low threshold for exploration' },
    { id: 'abscess', label: 'Simple perianal, ischiorectal or scrotal abscess', clue: 'localised fluctuant swelling, no spreading necrosis', test: 'Examination under anaesthetic; ultrasound' },
    { referrals: refer(UNIT.urology, 'emergency'), id: 'torsion', label: 'Testicular torsion or epididymo-orchitis', clue: 'tender testis, sudden pain, young man', test: 'Scrotal Doppler ultrasound / urgent urology exploration', mustExclude: false },
    { id: 'hernia', label: 'Strangulated inguinal / scrotal hernia', clue: 'irreducible groin swelling, vomiting, bowel obstruction', test: 'Examination, ultrasound or CT; emergency surgery', mustExclude: true },
    { referrals: refer(UNIT.dermatology), id: 'pyoderma', label: 'Pyoderma gangrenosum / vasculitis', clue: 'ulcer with violaceous edge, worse after surgery, no gas, inflammatory disease', test: 'Biopsy; dermatology review' },
    { referrals: refer(UNIT.generalSurgery, 'urgent'), id: 'intraabdominal', label: 'Intra-abdominal or retroperitoneal source (perforated colon, appendix)', clue: 'abdominal pain or peritonism, spread from above, faeculent discharge', test: 'CT abdomen and pelvis; general surgery', mustExclude: true },
  ],
  bundle: () => [
    { id: 'theatre', label: 'Radical debridement in theatre (within hours)', urgent: true, why: 'source control' },
    { id: 'abx', label: 'Broad-spectrum IV antibiotics within 1 hour', urgent: true },
    { id: 'cultures', label: 'Blood cultures and tissue culture' },
    { id: 'catheter', label: 'Urinary catheter (suprapubic if the urethra is involved)' },
    { id: 'tetanus', label: 'Tetanus status checked; toxoid ± immunoglobulin' },
    { id: 'insulin', label: 'Glucose checked; insulin infusion if high' },
    { id: 'icu', label: 'ICU / HDU review', when: sepsis },
    { id: 'blood', label: 'Group and cross-match' },
    { id: 'hiv', label: 'HIV test offered' },
    { id: 'relook', label: 'Relook booked for 24–48 h', when: debrided },
    { id: 'dietitian', label: 'Dietitian: high-protein, high-energy feeding' },
  ],
};
