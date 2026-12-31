/**
 * Cutaneous drug reaction review, with care of the skin loss it causes.
 *
 * Built first from what the app already holds — the drug-eruption and
 * bullous-disease differential rules (clerking/differentialsMore.ts: DRESS
 * bloods, stop the culprit, escalate to SJS), the rash module of the clerking,
 * the drug-induced-ulcer and blistering entries of the wound taxonomy and the
 * SJS/TEN content — then completed from the BAD / BSACI drug allergy guidance,
 * NICE CG183 (drug allergy), the RegiSCAR DRESS score (Kardaun 2007) and
 * extravasation guidance. Content confirmed by the owner 30 Dec 2026.
 *
 * SJS / TEN has its own review: this one points there when the skin detaches.
 */
import { ans, has, multi, n, note, num, sel, text } from '../templates/common';
import type { AgeProfile } from '../templates/paediatric';
import type { Answers, FlagRule, PlanRule, ScoreDef, TemplateSection } from '../templates/types';
import type { InfectionKind, PainSeverity } from '../prescribing/quickPacks';
import { CULPRITS } from './sjs';
import type { ConditionHandout, ConditionReviewDef, HandoutLang } from './types';
import { finishHandout, handoutT, HANDOUT_LANGS } from './handoutLanguages';
import { refer, UNIT } from './referralUnits';

export const DRUG_REACTION_ID = 'drug_reaction';
const RED = 'dr_red', DRUG = 'dr_drug', RX = 'dr_rx', DRESS = 'dr_dress', WOUND = 'dr_wound';

export const DR_EMERGENCY = [
  'Anaphylaxis (airway, breathing or circulation problem)', 'Angioedema of the tongue / throat', 'Skin detaching or Nikolsky positive (? SJS / TEN)',
  'Mucosal erosions (eyes, mouth, genitals)', 'Fever with facial swelling and lymph nodes (? DRESS)', 'Purpura or skin necrosis',
];
export const REACTIONS = [
  'Morbilliform (maculopapular) exanthem', 'Urticaria / angioedema', 'Fixed drug eruption', 'DRESS (drug reaction with eosinophilia)',
  'AGEP (acute generalised pustulosis)', 'SJS / TEN', 'Photosensitive eruption', 'Drug-induced vasculitis', 'Lichenoid / eczematous eruption',
  'Extravasation / injection-site injury', 'Chemical or herbal burn (topical application)', 'Warfarin / heparin skin necrosis', 'Not yet clear',
];

const list = (a: Answers, s: string, q: string): string[] => (Array.isArray(ans(a, s, q)) ? ans(a, s, q) : []).filter((x: string) => x !== 'None');
const emergency = (a: Answers) => list(a, RED, 'emergency');
const type = (a: Answers): string => String(ans(a, RX, 'type') || '');
const anaphylaxis = (a: Answers) => emergency(a).some(e => /Anaphylaxis|Angioedema of the tongue/.test(e));
const detaching = (a: Answers) => type(a) === 'SJS / TEN' || emergency(a).some(e => /detaching|Mucosal erosions/.test(e));
const dressSuspect = (a: Answers) => type(a) === 'DRESS (drug reaction with eosinophilia)' || emergency(a).some(e => /DRESS/.test(e));
const extravasation = (a: Answers) => type(a) === 'Extravasation / injection-site injury';
const skinLoss = (a: Answers) => !!ans(a, WOUND, 'loss') && ans(a, WOUND, 'loss') !== 'None — skin intact';
const notStopped = (a: Answers) => has(a, DRUG, 'stopped', 'Not yet');
const conds = (a: Answers) => list(a, DRUG, 'conditions');

/** RegiSCAR DRESS score (Kardaun 2007): < 2 no case, 2–3 possible, 4–5 probable, > 5 definite. Needs every item answered. */
export function regiscar(a: Answers): number | null {
  const items = ['fever', 'nodes', 'eos', 'atypical', 'extent', 'features', 'biopsy', 'organs', 'resolution', 'others'];
  const v = items.map(i => ans(a, DRESS, i));
  if (v.some(x => !x)) return null;
  const lead = (x: string) => Number(String(x).match(/^\(([-+]?\d)\)/)?.[1] ?? 0);
  return v.reduce((s, x) => s + lead(x), 0);
}
const regiscarBand = (s: number) => (s < 2 ? 'no case' : s <= 3 ? 'possible' : s <= 5 ? 'probable' : 'definite');

// ── sections ────────────────────────────────────────────────────────────

const sections = (): TemplateSection[] => [
  {
    id: RED, title: 'Red flags — check first',
    subtitle: 'Anaphylaxis: adrenaline first. Detaching skin or mucosal erosions: open the SJS / TEN review.',
    questions: [
      num('temp', 'Temperature', '°C', { required: true }),
      num('hr', 'Heart rate', '/min', { required: true }),
      num('sbp', 'Systolic blood pressure', 'mmHg', { required: true }),
      num('spo2', 'Oxygen saturation', '%'),
      multi('emergency', 'Danger signs', ['None', ...DR_EMERGENCY], { required: true, redFlags: DR_EMERGENCY }),
    ],
  },
  {
    id: DRUG, title: 'The drug',
    subtitle: 'Every drug, injection, herbal and over-the-counter remedy in the last 8 weeks, with dates.',
    questions: [
      multi('culprit', 'Suspected culprit(s)', CULPRITS, { required: true }),
      note('all_drugs', 'All drugs in the last 8 weeks with start and stop dates', { required: true }),
      num('latency', 'Time from starting the drug to the reaction', 'days', { required: true }),
      sel('stopped', 'Suspect drug stopped', ['Yes', 'Not yet', 'Essential — continued with senior agreement'], { required: true, redFlags: ['Not yet'] }),
      sel('rechallenge', 'Taken before', ['Never before', 'Before without a reaction', 'Before WITH a reaction (same drug or class)']),
      multi('conditions', 'Conditions', ['None', 'HIV', 'Epilepsy', 'Asthma', 'Kidney disease', 'Liver disease', 'Pregnancy', 'Previous drug allergy']),
      text('allergies', 'Allergies', { required: true, placeholder: 'Record the suspected culprit here too' }),
    ],
  },
  {
    id: RX, title: 'The reaction',
    questions: [
      sel('type', 'Type of reaction', REACTIONS, { required: true, redFlags: ['DRESS (drug reaction with eosinophilia)', 'SJS / TEN', 'Warfarin / heparin skin necrosis'] }),
      num('bsa', 'Body surface involved', '%', { required: true }),
      multi('features', 'Features', ['None', 'Itch', 'Pain / burning', 'Blisters', 'Pustules', 'Purpura', 'Facial swelling', 'Target lesions', 'Lymph nodes', 'Sun-exposed sites only', 'Same site as before (fixed)']),
      num('eos', 'Eosinophils', '× 10⁹/L'),
      num('alt', 'ALT', 'U/L'),
      num('creat', 'Creatinine', 'µmol/L'),
      num('wbc', 'White cell count', '× 10⁹/L'),
    ],
  },
  {
    id: DRESS, title: 'RegiSCAR (if DRESS is suspected)',
    subtitle: 'Answer every item to score. < 2 no case · 2–3 possible · 4–5 probable · > 5 definite.',
    questions: [
      sel('fever', 'Fever ≥ 38.5 °C', ['(-1) No / unknown', '(0) Yes']),
      sel('nodes', 'Enlarged lymph nodes (> 1 cm, ≥ 2 sites)', ['(0) No / unknown', '(1) Yes']),
      sel('eos', 'Eosinophilia', ['(0) None / unknown', '(1) 0.7–1.49 × 10⁹/L (or 10–19.9%)', '(2) ≥ 1.5 × 10⁹/L (or ≥ 20%)']),
      sel('atypical', 'Atypical lymphocytes', ['(0) No / unknown', '(1) Yes']),
      sel('extent', 'Rash over 50% of the body', ['(0) No / unknown', '(1) Yes']),
      sel('features', 'Rash suggests DRESS (≥ 2 of facial oedema, infiltration, purpura, scaling)', ['(-1) No', '(0) Unknown', '(1) Yes']),
      sel('biopsy', 'Skin biopsy suggests DRESS', ['(-1) No — suggests something else', '(0) Yes / not done']),
      sel('organs', 'Internal organs involved (liver, kidney, lung, heart, pancreas…)', ['(0) None', '(1) One organ', '(2) Two or more']),
      sel('resolution', 'Resolution in 15 days or more', ['(-1) No / unknown', '(0) Yes']),
      sel('others', 'At least 3 other causes excluded (ANA, blood culture, hepatitis A/B/C, mycoplasma/chlamydia)', ['(0) No / unknown', '(1) Yes']),
    ],
  },
  {
    id: WOUND, title: 'Skin loss and wound care',
    subtitle: 'For erosions, blisters, necrosis, extravasation or chemical injury. Skip if the skin is intact.',
    questions: [
      sel('loss', 'Skin loss', ['None — skin intact', 'Erosions / denuded areas', 'Blisters', 'Full-thickness necrosis / ulcer', 'Extravasation injury'], { required: true }),
      text('agent', 'Agent that extravasated (and volume, concentration)', { showIf: { q: 'loss', in: ['Extravasation injury'] }, placeholder: 'e.g. calcium chloride 10%, 20 mL' }),
      num('hours_ext', 'Hours since the extravasation', 'h', { showIf: { q: 'loss', in: ['Extravasation injury'] } }),
      num('length', 'Size of the worst area — length', 'cm'),
      num('width', 'Width', 'cm'),
      sel('infected', 'Infection', ['No signs', 'Local signs', 'Spreading / systemic']),
      num('pain', 'Pain', '/10'),
    ],
  },
];

// ── scores ───────────────────────────────────────────────────────────────

const scores = (): ScoreDef[] => [
  { id: 'regiscar', label: 'RegiSCAR (DRESS)', reference: 'Kardaun 2007',
    compute: (a) => { const s = regiscar(a); return s === null ? null : { value: s, band: regiscarBand(s), tone: s >= 4 ? 'danger' : s >= 2 ? 'warn' : 'ok' }; } },
];

// ── alerts ───────────────────────────────────────────────────────────────

const flags = (): FlagRule[] => [
  { severity: 'urgent', text: 'Anaphylaxis — adrenaline 0.5 mg IM (0.01 mg/kg in a child) now, repeat at 5 minutes if needed; oxygen, IV fluids; then mast-cell tryptase at 1–2 h', when: anaphylaxis },
  { severity: 'urgent', text: 'Skin detaching or mucosal erosions — treat as SJS / TEN: stop every suspect drug and open the SJS / TEN review (SCORTEN, eyes within 24 h)', when: detaching },
  { severity: 'urgent', text: 'Suspect drug not yet stopped — stop it now (and drugs of the same class)', when: notStopped },
  { severity: 'warning', text: 'DRESS suspected — check liver, kidneys, heart and lungs; dermatology review; systemic steroids are usual for organ involvement', when: (a) => dressSuspect(a) || (regiscar(a) ?? 0) >= 4 },
  { severity: 'warning', text: 'Purpura or necrosis — exclude vasculitis (urine dipstick for blood and protein) and warfarin/heparin necrosis (platelets, protein C)', when: (a) => emergency(a).includes('Purpura or skin necrosis') || type(a) === 'Drug-induced vasculitis' || type(a) === 'Warfarin / heparin skin necrosis' },
  { severity: 'urgent', text: 'Extravasation — stop the infusion, aspirate through the cannula, elevate; for vesicants and high-osmolar agents consider saline flush-out / hyaluronidase within hours (plastic surgery)', when: (a) => has(a, WOUND, 'loss', 'Extravasation injury') && (n(a, WOUND, 'hours_ext') ?? 0) <= 24 },
  { severity: 'warning', text: 'Previous reaction to the same drug or class — this is a re-exposure: document clearly and review how it was prescribed', when: (a) => has(a, DRUG, 'rechallenge', 'Before WITH a reaction (same drug or class)') },
];

// ── plan ─────────────────────────────────────────────────────────────────

const plan = (): PlanRule[] => [
  { domain: 'Surgical / wound management', priority: 'urgent', text: 'Stop the suspect drug(s); choose an alternative from a different class; record the reaction (drug, reaction, date, severity) in the notes and the allergy field', why: 'NICE CG183', when: () => true },
  { domain: 'Surgical / wound management', text: 'Mild exanthem / urticaria: emollient, potent topical steroid to inflamed skin (not the face), non-sedating antihistamine; review in 48–72 h', when: (a) => ['Morbilliform (maculopapular) exanthem', 'Urticaria / angioedema', 'Lichenoid / eczematous eruption', 'Photosensitive eruption'].includes(type(a)) },
  { domain: 'Surgical / wound management', text: 'Fixed drug eruption: potent topical steroid; non-adherent dressing over erosions; it recurs at the same sites on re-exposure', when: (a) => type(a) === 'Fixed drug eruption' },
  { domain: 'Surgical / wound management', text: 'AGEP: stop the drug, topical steroid and emollient; resolves in about 2 weeks with superficial peeling', when: (a) => type(a) === 'AGEP (acute generalised pustulosis)' },
  { domain: 'Surgical / wound management', text: 'Eroded / blistered skin: cleanse gently, leave blister roofs as a dressing (de-roof only tense blisters), non-adherent silicone or paraffin gauze, emollient around; no silver sulfadiazine if a sulfonamide is suspected', when: (a) => ['Erosions / denuded areas', 'Blisters'].includes(ans(a, WOUND, 'loss')) },
  { domain: 'Surgical / wound management', text: 'Full-thickness necrosis: allow demarcation, then debride; graft or flap once clean (plastic surgery)', when: (a) => has(a, WOUND, 'loss', 'Full-thickness necrosis / ulcer') },
  { domain: 'Surgical / wound management', text: 'Extravasation: mark the area, elevate, photograph; warm compress for vinca alkaloids, cold for most others; antidote if one exists; review at 24 h and 48 h for blistering or necrosis', when: (a) => has(a, WOUND, 'loss', 'Extravasation injury') },
  { domain: 'Surgical / wound management', text: 'Chemical / herbal burn: irrigate copiously with water (at least 20 minutes), remove the remaining substance, then dress as a burn', when: (a) => type(a) === 'Chemical or herbal burn (topical application)' },
  { referrals: refer(UNIT.dermatology, 'urgent'), domain: 'Comorbidity and metabolic optimisation', text: 'DRESS with organ involvement: systemic corticosteroid (e.g. prednisolone 0.5–1 mg/kg/day) tapered slowly over 6–8 weeks or more, under dermatology; monitor LFT, renal function, eosinophils weekly; later thyroid function (autoimmune thyroiditis)', when: (a) => dressSuspect(a) || (regiscar(a) ?? 0) >= 4 },
  { domain: 'Infection control and antimicrobials', text: 'Antibiotics only for clinical infection of eroded skin, guided by a swab', when: (a) => has(a, WOUND, 'infected', 'Local signs') || has(a, WOUND, 'infected', 'Spreading / systemic') },
  { domain: 'Investigations', kind: 'investigation', text: 'Full blood count with eosinophils, LFT, urea and creatinine, CRP', when: (a) => n(a, RX, 'eos') === null || n(a, RX, 'alt') === null },
  { domain: 'Investigations', kind: 'investigation', text: 'Mast-cell tryptase at 1–2 h and 24 h after anaphylaxis', when: anaphylaxis },
  { domain: 'Investigations', kind: 'investigation', text: 'Skin biopsy for an uncertain, blistering, pustular or purpuric eruption', when: (a) => ['Not yet clear', 'Drug-induced vasculitis', 'AGEP (acute generalised pustulosis)', 'DRESS (drug reaction with eosinophilia)'].includes(type(a)) },
  { domain: 'Investigations', kind: 'investigation', text: 'Urine dipstick (blood, protein) and renal function for vasculitis', when: (a) => type(a) === 'Drug-induced vasculitis' || emergency(a).includes('Purpura or skin necrosis') },
  { domain: 'Investigations', kind: 'investigation', text: 'DRESS work-up: troponin and ECG, chest X-ray, TSH, HHV-6 / EBV / CMV, hepatitis serology, ANA', when: dressSuspect },
  { domain: 'Analgesia and comfort', text: 'Itch: sedating antihistamine at night; avoid hot baths; menthol in aqueous cream', when: (a) => list(a, RX, 'features').includes('Itch') },
  { referrals: refer(UNIT.immunology), domain: 'Counselling, education and consent', text: 'Explain the reaction, the drug and its class to avoid; give a written allergy card; report to the national pharmacovigilance centre (NAFDAC ADR form); allergy clinic referral for severe or uncertain reactions (patch / skin testing later, never re-challenge after SJS / TEN or DRESS)', why: 'NICE CG183', when: () => true },
  { domain: 'Follow-up and safety-netting', text: 'Return the same day for blistering, sore eyes or mouth, fever, swelling of the face or tongue, or breathing difficulty', when: () => true },
];

// ── patient handout (plain words; English, Igbo, Pidgin) ───────────────────────────────

const REACTION_WORDS: Record<string, string> = {
  'Morbilliform (maculopapular) exanthem': 'a widespread red, spotty rash caused by a medicine',
  'Urticaria / angioedema': 'hives (itchy raised welts) and swelling caused by a medicine',
  'Fixed drug eruption': 'a "fixed drug eruption": dark patches that come back in the same places each time the medicine is taken',
  'DRESS (drug reaction with eosinophilia)': 'DRESS — a serious medicine reaction that affects the skin and can affect the liver, kidneys and other organs',
  'AGEP (acute generalised pustulosis)': 'AGEP — many small pus spots on red skin, caused by a medicine (they are not an infection)',
  'SJS / TEN': 'Stevens–Johnson syndrome / TEN — a serious reaction where the skin blisters and peels',
  'Photosensitive eruption': 'a rash on sun-exposed skin, caused by a medicine together with sunlight',
  'Drug-induced vasculitis': 'inflamed small blood vessels in the skin, caused by a medicine',
  'Lichenoid / eczematous eruption': 'an itchy, scaly rash caused by a medicine',
  'Extravasation / injection-site injury': 'an injury where a drip or injection leaked into the skin around the vein',
  'Chemical or herbal burn (topical application)': 'a burn from something put on the skin',
  'Warfarin / heparin skin necrosis': 'damage to the skin caused by a blood-thinning medicine',
  'Not yet clear': 'a skin reaction — the exact type is still being worked out',
};

export function drugReactionHandout(a: Answers, age: AgeProfile, lang: HandoutLang = 'en'): ConditionHandout | null {
  const t = type(a);
  if (!t) return null;
  const T = handoutT(lang);
  const kid = age.under16;
  const cul = list(a, DRUG, 'culprit').filter(x => x !== 'Not identified yet').map(c => c === 'Herbal / traditional medicine' ? 'the herbal or traditional medicine that was taken' : c);
  const severe = t === 'SJS / TEN' || dressSuspect(a) || detaching(a);
  const essential = has(a, DRUG, 'stopped', 'Essential — continued with senior agreement');
  const loss = String(ans(a, WOUND, 'loss') || '');
  const sections: ConditionHandout['sections'] = [];

  sections.push({ title: 'What happened', lines: [
    T(kid ? 'Your child has {what}.' : 'You have {what}.', { what: T(REACTION_WORDS[t] || 'a reaction to a medicine') }),
    ...(anaphylaxis(a) ? ['This included a severe allergic reaction (anaphylaxis).'] : []),
    'It is not catching.',
  ] });

  sections.push({ title: 'The medicine to avoid', lines: [
    ...(cul.length ? [T('The medicine we think caused it: {drugs}.', { drugs: cul.map(x => T(x)).join(', ') })] : ['The medicine that caused it has not been found yet. Do not restart any medicine that was stopped until a doctor says it is safe.']),
    ...(essential
      ? ['The doctors decided this medicine is needed for now and are watching closely. Do not stop it or change it on your own.']
      : cul.length ? [`${kid ? 'Your child must not take it again' : 'Do not take it again'} — nor any medicine from the same family.`] : []),
    ...(severe ? ['After a reaction this serious, the medicine must never be tried again, not even as a test.'] : []),
    'Carry the allergy card. Show it to every doctor, nurse, dentist, pharmacist and chemist before taking any medicine — including herbal medicines and medicines bought at a shop.',
    ...(!severe ? ['You may be sent to an allergy clinic for tests later.'] : []),
  ] });

  const care: string[] = [];
  if (['Morbilliform (maculopapular) exanthem', 'Urticaria / angioedema', 'Lichenoid / eczematous eruption', 'Photosensitive eruption'].includes(t)) care.push(
    'Use a moisturiser on the skin every day.',
    'Use the steroid cream only on the red, inflamed skin — not on the face — exactly as prescribed.',
    'Take the allergy (antihistamine) medicine as prescribed.',
    'Come back for review in 2 to 3 days.',
  );
  if (t === 'Fixed drug eruption') care.push('Use the steroid cream as prescribed. Cover any raw areas with the dressing given.', 'The patches come back in the same places if the medicine is taken again.');
  if (t === 'AGEP (acute generalised pustulosis)') care.push('Use the steroid cream and moisturiser as prescribed.', 'It usually settles in about 2 weeks, with some peeling of the skin.');
  if (['Erosions / denuded areas', 'Blisters'].includes(loss)) care.push('Leave blister roofs in place — they protect the skin underneath.', 'Keep the raw areas covered with the non-stick dressings given; use moisturiser on the skin around them.');
  if (loss === 'Full-thickness necrosis / ulcer') care.push('The dead skin will be removed when it separates; the area may need a skin graft later.');
  if (loss === 'Extravasation injury') care.push('Keep the arm or leg raised.', 'The area will be checked again at 24 and 48 hours for blisters or dark skin.');
  if (t === 'Chemical or herbal burn (topical application)') care.push('Do not put herbs, powders or chemicals on the skin again.', 'Care for it as a burn, with the dressings given.');
  if (dressSuspect(a) || (regiscar(a) ?? 0) >= 4) care.push(
    'Steroid tablets may be given and reduced slowly over 6 to 8 weeks or more. Never stop them suddenly.',
    'Blood tests every week check the liver, kidneys and blood count; a thyroid test is done later.',
  );
  if (list(a, RX, 'features').includes('Itch')) care.push('For itch: avoid hot baths; the night-time allergy medicine helps sleep.');
  if (care.length) sections.push({ title: 'Skin care at home', lines: care });

  sections.push({ title: 'Come back the same day if', lines: [
    'Blisters, or the skin starts to peel.',
    'Sore eyes or a sore mouth.',
    'Fever.',
    'Swelling of the face, lips or tongue.',
    'Difficulty breathing — go to the emergency department now.',
  ] });
  // Every title and line goes through T (keyed by its exact English); lines built
  // from lists were translated above.
  return finishHandout({ title: T(kid ? 'Your child\'s medicine reaction' : 'Your medicine reaction'), sections: sections.map(s => ({ title: T(s.title), lines: s.lines.map(l => T(l)) })) }, lang);
}

const REFS = [
  'NICE CG183 — Drug allergy: diagnosis and management (2014, updated)',
  'Kardaun SH et al. Variability in the clinical pattern of DRESS: RegiSCAR. Br J Dermatol 2007',
  'Resuscitation Council UK — Emergency treatment of anaphylaxis (2021)',
  'Creamer D et al. UK SJS/TEN guidelines (BAD 2016) — for detachment',
  'Extravasation guidance (EONS 2007; RCN infusion standards 2016)',
  'Clerking differential rules (drug eruption, bullous disease) and wound taxonomy in this app',
];

export const DRUG_REACTION_DEF: ConditionReviewDef = {
  id: DRUG_REACTION_ID,
  title: 'Drug reaction and wound care review',
  short: 'Drug reaction',
  icon: '💊',
  subtitle: 'NICE CG183 · RegiSCAR · anaphylaxis · extravasation · skin-loss care',
  description: 'Danger signs (anaphylaxis, SJS/TEN, DRESS), the culprit drug and timing, the type of reaction, RegiSCAR for DRESS, and care of the skin loss (erosions, necrosis, extravasation, chemical burns) — with the allergy card and pharmacovigilance report.',
  sections: () => sections(),
  scores: () => scores(),
  flags: () => flags(),
  plan: () => plan(),
  confirmed: 'Content confirmed by the owner (30 Dec 2026). Suggestions only: the clinician examines, decides and signs.',
  references: REFS,
  counselling: ['What the reaction is', 'The drug and its class to avoid', 'The allergy card', 'Skin care at home', 'Warning signs: blisters, sore eyes or mouth, face swelling, breathing'],
  diagnosis: (a) => {
    const t = type(a);
    if (!t) return null;
    const cul = list(a, DRUG, 'culprit').filter(x => x !== 'Not identified yet');
    const parts = [`${t === 'Not yet clear' ? 'Cutaneous drug reaction (type not yet clear)' : t}${n(a, RX, 'bsa') !== null ? ` (${n(a, RX, 'bsa')}% of the body)` : ''}`];
    parts.push(cul.length ? `suspected: ${cul.join(', ').toLowerCase()}` : 'culprit not yet identified');
    const r = regiscar(a); if (r !== null) parts.push(`RegiSCAR ${r} (${regiscarBand(r)})`);
    if (skinLoss(a)) parts.push(String(ans(a, WOUND, 'loss')).toLowerCase());
    return parts.join('; ');
  },
  infection: (a): InfectionKind | null => (has(a, WOUND, 'infected', 'Spreading / systemic') ? 'ssti_iv' : has(a, WOUND, 'infected', 'Local signs') ? 'ssti_oral' : null),
  pain: (a): PainSeverity | null => { const p = n(a, WOUND, 'pain'); return p === null ? null : p >= 7 ? 'severe' : p >= 4 ? 'moderate' : 'mild'; },
  allergies: (a) => [String(ans(a, DRUG, 'allergies') || ''), ...list(a, DRUG, 'culprit').filter(x => x !== 'Not identified yet')].filter(Boolean).join('; '),
  comorbidityText: (a) => [conds(a).includes('Kidney disease') ? 'CKD' : '', conds(a).includes('Liver disease') ? 'liver disease' : '', conds(a).includes('Pregnancy') ? 'pregnancy' : ''].filter(Boolean).join(' '),
  nutrition: (a) => ({
    stress: dressSuspect(a) || (n(a, RX, 'bsa') ?? 0) >= 30 ? 'infection' : 'none',
    ckd: conds(a).includes('Kidney disease'),
    liverDisease: conds(a).includes('Liver disease'),
    ...(skinLoss(a) && n(a, WOUND, 'length') !== null && n(a, WOUND, 'width') !== null ? { woundAreaCm2: Math.round(n(a, WOUND, 'length')! * n(a, WOUND, 'width')! * 0.785 * 10) / 10 } : {}),
    labs: { ...(n(a, RX, 'creat') !== null ? { creatinineUmolL: n(a, RX, 'creat') } : {}) },
  }),
  nilByMouth: (a) => has(a, 'nutrition', 'intake', 'Nil by mouth / tube fed'),
  bleedingRisk: (a) => type(a) === 'Warfarin / heparin skin necrosis',
  handout: (a, age, lang) => drugReactionHandout(a, age, lang),
  handoutLangs: HANDOUT_LANGS,
  differentials: () => [
    { id: 'viral', label: 'Viral exanthem (measles, rubella, EBV with amoxicillin, HIV seroconversion)', clue: 'fever, coryza, conjunctivitis, contacts, rash from the face downward', test: 'Clinical; measles IgM, EBV / HIV tests' },
    { id: 'sjs', label: 'Early SJS / TEN', clue: 'painful dusky skin, atypical targets, mucosal erosions, Nikolsky positive', test: 'Mucosal examination and Nikolsky sign; skin biopsy', mustExclude: true },
    { id: 'infection', label: 'Infection (cellulitis, staphylococcal scalded skin, meningococcal or other sepsis)', clue: 'fever, toxic, purpura, rapid spread', test: 'Blood cultures, FBC, CRP; urgent antibiotics if purpura with fever', mustExclude: true },
    { id: 'urticarial_vasculitis', label: 'Urticarial vasculitis / systemic vasculitis', clue: 'wheals lasting over 24 h, bruising, joint pain, kidney involvement', test: 'Biopsy; urine dipstick, complement, ANCA' },
    { id: 'contact', label: 'Contact dermatitis or herbal / chemical application', clue: 'shape matches what was applied, itch, blisters at the contact site', test: 'History of topical applications; patch testing later' },
    { id: 'autoimmune', label: 'Autoimmune blistering disease or lupus', clue: 'tense blisters, chronic oral ulcers, photosensitive rash without a new drug', test: 'Biopsy with immunofluorescence; ANA, serology' },
  ],
  bundle: () => [
    { id: 'allergy', label: 'Reaction recorded in the allergy field and drug chart' },
    { id: 'card', label: 'Written allergy card given to the patient' },
    { id: 'adr', label: 'Reported to the pharmacovigilance centre (NAFDAC ADR form)' },
    { id: 'photos', label: 'Rash / wound photographed' },
    { id: 'mucosa', label: 'Eyes, mouth and genitals examined' },
    { id: 'bloods', label: 'FBC with eosinophils, LFT and renal function sent' },
    { id: 'clinic', label: 'Allergy / dermatology follow-up arranged (severe or uncertain reactions)' },
  ],
};
