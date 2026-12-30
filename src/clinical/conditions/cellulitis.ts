/**
 * Cellulitis / skin abscess / necrotising soft-tissue infection review.
 *
 * Content mirrors the owner-confirmed CAREBRIDGE cellulitis / abscess review
 * (signed off 27 Dec 2026, with the 28 Dec changes): Eron class (CREST 2005)
 * decides tablets or a drip and admission; an abscess is drained (IDSA 2014)
 * and antibiotics are added only for cellulitis, systemic signs,
 * immunosuppression or a bite; red flags for necrotising infection mean
 * surgery today AND empirical IV ceftriaxone + metronidazole + clindamycin
 * started at once (severe beta-lactam allergy: ciprofloxacin in place of
 * ceftriaxone; MRSA risk: add vancomycin); eye signs mean same-day
 * ophthalmology and ENT with a CT of the orbits if available; mark the edge,
 * elevate, review at 48 h, treat the way in (tinea, a wound, an ulcer) and
 * lymphoedema to prevent recurrence (NICE NG141, NG184 for bites). Oral
 * first line is cloxacillin (co-amoxiclav near the eyes / nose or for a bite;
 * clindamycin for penicillin allergy; doxycycline added for MRSA risk).
 * Children (under 16) and an unrecorded age get no adult regimen.
 *
 * Anything else — the LRINEC aid (reused from the hand infection review),
 * the hand / Fournier / leg ulcer pointers, pyomyositis, the differentials
 * and treatment checklist, and the extra imaging and culture questions — is
 * content confirmed by the owner 30 Dec 2026.
 */
import { ans, has, multi, n, note, num, sel, text } from '../templates/common';
import type { AgeProfile } from '../templates/paediatric';
import type { Answers, FlagRule, PlanRule, ScoreDef, TemplateSection } from '../templates/types';
import type { InfectionKind, PainSeverity } from '../prescribing/quickPacks';
import { lrinecIn } from './handInfection';
import type { ConditionHandout, ConditionReviewDef, HandoutLang } from './types';
import { finishHandout, handoutT, HANDOUT_LANGS } from './handoutLanguages';
import { refer, UNIT } from './referralUnits';

export const CELLULITIS_ID = 'cellulitis';

const RED = 'cl_red', PT = 'cl_pt', INF = 'cl_inf', P = 'cl_plan';

const BASIS = 'NICE NG141 (2019); IDSA skin and soft-tissue infections (2014); CREST / Eron classification (2005); NICE NG184 bites (2020)';
const ERON_REF = 'Eron LJ et al. J Antimicrob Chemother 2003; CREST cellulitis guideline (2005)';
const NSTI_REF = 'IDSA 2014; WSES / SIS-E necrotising soft-tissue infection guideline (2018)';

export const ERON = [
  'Class I — well, no fever, no uncontrolled illness',
  'Class II — unwell (fever, feeling ill) or an illness that may slow recovery (diabetes, obesity, lymphoedema, kidney or liver disease)',
  'Class III — very unwell (confusion, fast pulse, fast breathing, low blood pressure), unstable illness, or the limb is threatened',
  'Class IV — sepsis, or a life-threatening infection such as necrotising fasciitis',
];
export const NSTI_FLAGS = [
  'Pain out of proportion to what is seen',
  'Spreading fast (hours) despite antibiotics',
  'Blisters, especially dark or blood-filled',
  'Grey or black skin',
  'Crackling under the skin (gas)',
  'Skin numb over the redness',
  'Hard, woody swelling beyond the redness',
];
export const TYPES = ['Cellulitis (spreading redness, no pus collection)', 'Abscess (a collection of pus), little redness around it', 'Abscess with cellulitis around it'];
export const SITES = [
  'Face', 'Around the eye (eyelids)', 'Scalp or head (not the face)', 'Neck', 'Armpit', 'Arm or forearm', 'Hand or finger',
  'Chest wall or breast area', 'Abdominal wall', 'Back', 'Groin', 'Perineum, genitals or around the anus', 'Buttock', 'Thigh or leg', 'Foot', 'Toe',
];
const SIDED = ['Armpit', 'Arm or forearm', 'Hand or finger', 'Thigh or leg', 'Foot', 'Toe'];
const LEG_SITES = ['Thigh or leg', 'Foot', 'Toe'];
const FACE_SITES = ['Face', 'Around the eye (eyelids)'];
const CAUSES = [
  'No cause found', 'A wound, ulcer, cut or surgical wound', "Broken skin: athlete's foot (tinea), eczema, scratching", 'Injection or injecting drug use',
  'Insect bite', 'Dog bite', 'Cat bite', 'Human bite', 'Other animal bite',
];
const BITES = ['Dog bite', 'Cat bite', 'Human bite', 'Other animal bite'];
const EYE_SIGNS = ['Eye pushed forward', 'Pain or double vision on moving the eye', 'Vision reduced or colours look washed out'];
const RECURRENCE = ['Cellulitis before in the same place', 'Lymphoedema or chronic leg swelling', 'Venous disease or leg ulcer', "Athlete's foot (tinea pedis)", 'Obesity'];
const ALLERGY = ['None known', 'Penicillin — mild (rash only)', 'Severe beta-lactam allergy (anaphylaxis, angioedema, severe skin reaction)', 'Another antibiotic (list it below)'];
const DRAINAGE = ['Needed, not done yet', 'Drained at the bedside / in clinic', 'Drained in theatre', 'Burst and drained by itself'];
const MANAGEMENT = [
  'Home on tablets — review in 48 hours', 'Drain today under local anaesthetic, then home', 'Admit — IV antibiotics and elevation',
  'Theatre today — drainage', 'Theatre now — emergency exploration and debridement',
];

const list = (a: Answers, s: string, q: string): string[] => (Array.isArray(ans(a, s, q)) ? ans(a, s, q) : []).filter((x: string) => x !== 'None' && !String(x).startsWith('None'));
const notDone = (a: Answers, s: string, q: string) => { const v = ans(a, s, q); return !v || v === 'Not done'; };

// ── sections ────────────────────────────────────────────────────────────

const sections = (): TemplateSection[] => [
  {
    id: RED, title: 'Red flags, severity and bloods — check first',
    subtitle: 'Any red flag for necrotising infection means surgery today, whatever the bloods say. The Eron class decides tablets or a drip.',
    questions: [
      num('temp', 'Temperature', '°C', { required: true }),
      num('hr', 'Heart rate', '/min', { required: true }),
      num('rr', 'Respiratory rate', '/min'),
      num('sbp', 'Systolic blood pressure', 'mmHg'),
      multi('nsti', 'Red flags for necrotising infection (tick each present)', ['None', ...NSTI_FLAGS], { required: true, redFlags: NSTI_FLAGS }),
      sel('eron', 'Eron class', ERON, { required: true, redFlags: [ERON[2], ERON[3]] }),
      num('wbc', 'White cell count', '× 10⁹/L'),
      num('hb', 'Haemoglobin', 'g/dL'),
      num('crp', 'CRP', 'mg/L'),
      num('na', 'Sodium', 'mmol/L'),
      num('creat', 'Creatinine', 'µmol/L'),
      num('rbs', 'Random blood glucose', 'mmol/L'),
      num('lactate', 'Lactate', 'mmol/L'),
    ],
  },
  {
    id: PT, title: 'The patient',
    questions: [
      multi('conditions', 'Conditions that change the treatment', ['None', 'Diabetes', 'HIV', 'Immunosuppression / long-term steroids / chemotherapy', 'Chronic kidney disease', 'Liver disease', 'Sickle cell disease', 'Injecting drug use'], { required: true }),
      num('hba1c', 'HbA1c', '%'),
      num('egfr', 'eGFR', 'mL/min/1.73 m²'),
      sel('mrsa', 'MRSA risk (MRSA before, hospital stay or dialysis in the last year, injecting drug use, boils that keep coming back)', ['No', 'Yes'], { required: true }),
      sel('pregnant', 'Pregnant or could be pregnant', ['No', 'Yes', 'Not applicable']),
      sel('tetanus', 'Tetanus immunisation', ['Up to date (within 10 years)', 'Not up to date / unknown'], { required: true }),
      sel('abx_allergy', 'Antibiotic allergy', ALLERGY, { required: true }),
      text('allergies', 'All allergies and what happened', { required: true, placeholder: 'None known, or list them (e.g. penicillin — rash)' }),
      sel('before', 'Treatment before coming', ['None', 'Oral antibiotics already', 'IV antibiotics already', 'Herbal / traditional application', 'Incisions or scarification by a healer'], { redFlags: ['Incisions or scarification by a healer'] }),
      note('meds', 'All current medicines', { required: true }),
    ],
  },
  {
    id: INF, title: 'The infection',
    subtitle: 'A hand or finger infection: use the hand infection review. The perineum or genitals: think of Fournier’s gangrene.',
    questions: [
      sel('type', 'Cellulitis or abscess', TYPES, { required: true }),
      sel('site', 'Site', SITES, { required: true }),
      sel('side', 'Side', ['Right', 'Left'], { required: true, showIf: { q: 'site', in: SIDED } }),
      num('days', 'Days since it started', 'days'),
      sel('cause', 'How it started', CAUSES, { required: true, redFlags: ['Cat bite', 'Human bite'] }),
      num('extent_cm', 'Size of the redness (longest length)', 'cm'),
      sel('edge_marked', 'Edge of the redness marked with a pen, with date and time', ['Yes', 'No'], { required: true }),
      multi('eye', 'Eye signs (tick each present)', ['None: eye moves freely, vision normal', ...EYE_SIGNS], { required: true, redFlags: EYE_SIGNS, showIf: { q: 'site', in: FACE_SITES } }),
      sel('trend', 'Redness compared with the marked edge', ['First visit — not marked before', 'Inside the edge and fading', 'At the edge, not spreading', 'Spreading beyond the edge'], { required: true, redFlags: ['Spreading beyond the edge'] }),
      sel('both_legs', 'Both legs red and swollen', ['No', 'Yes'], { showIf: { q: 'site', in: LEG_SITES } }),
      multi('recurrence', 'Risks for coming back (tick all)', ['None of these', ...RECURRENCE]),
      num('abscess_cm', 'Abscess size', 'cm', { showIf: { q: 'type', in: TYPES.slice(1) } }),
      sel('fluctuant', 'Fluctuance', ['Fluctuant / pointing', 'Firm — no fluctuance'], { showIf: { q: 'type', in: TYPES.slice(1) } }),
      sel('drained', 'Drainage', DRAINAGE, { required: true, showIf: { q: 'type', in: TYPES.slice(1) } }),
      sel('packing', 'Packing after drainage', ['Not packed (small abscess)', 'Loosely packed — remove in 24–48 h', 'Wick / drain left in'], { showIf: { q: 'drained', in: DRAINAGE.slice(1, 3) } }),
      sel('us', 'Ultrasound', ['Not done', 'Shows a collection', 'No collection', 'Collection deep in the muscle (pyomyositis)', 'Fluid along the fascia (? necrotising)'], { redFlags: ['Fluid along the fascia (? necrotising)'] }),
      sel('xray', 'X-ray of the part', ['Not done', 'Normal', 'Gas in the soft tissue', 'Foreign body', 'Bone changes (osteomyelitis)'], { redFlags: ['Gas in the soft tissue'] }),
      sel('culture', 'Pus / tissue culture', ['Not done', 'Taken', 'Result available (note)']),
      text('culture_result', 'Culture result and sensitivities', { showIf: { q: 'culture', in: ['Result available (note)'] } }),
      sel('blood_cx', 'Blood cultures', ['Not done', 'Taken', 'Not needed']),
    ],
  },
  {
    id: P, title: 'Plan and pain',
    questions: [
      sel('management', 'Management today', MANAGEMENT, { required: true }),
      sel('route', 'Antibiotics now', ['None', 'By mouth', 'IV']),
      num('pain', 'Pain', '/10'),
    ],
  },
];

// ── derived findings ─────────────────────────────────────────────────────

const type = (a: Answers): string => String(ans(a, INF, 'type') || '');
const site = (a: Answers): string => String(ans(a, INF, 'site') || '');
const cause = (a: Answers): string => String(ans(a, INF, 'cause') || '');
const eronIdx = (a: Answers): number | null => { const i = ERON.indexOf(ans(a, RED, 'eron')); return i < 0 ? null : i + 1; };
const conds = (a: Answers) => list(a, PT, 'conditions');
const recurrence = (a: Answers) => list(a, INF, 'recurrence');
export const nstiFlags = (a: Answers) => list(a, RED, 'nsti');
const diabetic = (a: Answers) => conds(a).includes('Diabetes');
const immuno = (a: Answers) => conds(a).some(c => /HIV|Immunosuppression/.test(c));
const ckd = (a: Answers) => conds(a).includes('Chronic kidney disease') || (n(a, PT, 'egfr') ?? 99) < 60;
const hasAbscess = (a: Answers) => TYPES.slice(1).includes(type(a));
const drained = (a: Answers) => DRAINAGE.slice(1).includes(ans(a, INF, 'drained'));
const bite = (a: Answers) => BITES.includes(cause(a));
const onLeg = (a: Answers) => LEG_SITES.includes(site(a));
const facial = (a: Answers) => FACE_SITES.includes(site(a));
export const orbital = (a: Answers) => facial(a) && list(a, INF, 'eye').length > 0;
const perineal = (a: Answers) => ['Perineum, genitals or around the anus', 'Groin', 'Buttock'].includes(site(a));
const hand = (a: Answers) => site(a) === 'Hand or finger';
/** LRINEC (Wong 2004) from the red-flag bloods — the hand infection review's calculation. An aid only. */
export const lrinec = (a: Answers): number | null => lrinecIn(a, RED);
export const necrotising = (a: Answers): boolean =>
  nstiFlags(a).length > 0 || has(a, INF, 'xray', 'Gas in the soft tissue') || has(a, INF, 'us', 'Fluid along the fascia (? necrotising)')
  || has(a, P, 'management', 'Theatre now — emergency exploration and debridement');
const sepsis = (a: Answers) => eronIdx(a) === 4 || (n(a, RED, 'sbp') ?? 999) < 90 || (n(a, RED, 'lactate') ?? 0) >= 4
  || ((n(a, RED, 'temp') ?? 37) > 38.3 && (n(a, RED, 'hr') ?? 0) > 100 && (n(a, RED, 'rr') ?? 0) >= 22);
const admitted = (a: Answers) => ['Admit — IV antibiotics and elevation', 'Theatre today — drainage', 'Theatre now — emergency exploration and debridement'].includes(ans(a, P, 'management'));
/** IV, not tablets: Eron III–IV, sepsis or admitted (owner-confirmed rule). */
export const needsIv = (a: Answers) => sepsis(a) || (eronIdx(a) ?? 0) >= 3 || admitted(a);
const mildHost = (a: Answers) => !sepsis(a) && (eronIdx(a) === null || eronIdx(a) === 1) && !bite(a) && !immuno(a);
/** A drained abscess with no cellulitis, Eron I, no bite, no immunosuppression: no antibiotic (IDSA 2014). */
export const drainedOnly = (a: Answers) => type(a) === TYPES[1] && drained(a) && mildHost(a);
const undrainedSimple = (a: Answers) => type(a) === TYPES[1] && !drained(a) && mildHost(a);
const mrsa = (a: Answers) => has(a, PT, 'mrsa', 'Yes') || cause(a) === 'Injection or injecting drug use' || conds(a).includes('Injecting drug use');
const severeAllergy = (a: Answers) => has(a, PT, 'abx_allergy', ALLERGY[2]);
const mildAllergy = (a: Answers) => has(a, PT, 'abx_allergy', ALLERGY[1]);
const pregnant = (a: Answers) => has(a, PT, 'pregnant', 'Yes');
const highRiskHost = (a: Answers) => diabetic(a) || immuno(a) || cause(a) === 'Injection or injecting drug use';
const trend = (a: Answers) => String(ans(a, INF, 'trend') || '');
const worse = (a: Answers) => trend(a) === 'Spreading beyond the edge';
const pyomyositis = (a: Answers) => has(a, INF, 'us', 'Collection deep in the muscle (pyomyositis)');
const adult = (age: AgeProfile) => age.ageYears !== null && age.ageYears >= 16;

// ── scores ───────────────────────────────────────────────────────────────

const scores: ScoreDef[] = [
  {
    id: 'eron', label: 'Eron class', reference: ERON_REF,
    compute: (a) => {
      const e = eronIdx(a);
      if (e === null) return null;
      return { value: ['I', 'II', 'III', 'IV'][e - 1], band: e <= 2 ? 'tablets at home may be enough' : e === 3 ? 'admit for IV antibiotics' : 'sepsis or necrotising — sepsis bundle and surgical review today', tone: e === 1 ? 'ok' : e === 2 ? 'warn' : 'danger' };
    },
  },
  {
    id: 'lrinec', label: 'LRINEC', reference: 'Wong et al. 2004 — an aid only; a low score does not exclude necrotising infection',
    compute: (a) => { const s = lrinec(a); return s === null ? null : { value: `${s}/13`, band: s >= 8 ? 'high risk' : s >= 6 ? 'intermediate — suspicious' : 'low (does not exclude)', tone: s >= 6 ? 'danger' : 'info' }; },
  },
];

// ── alerts ───────────────────────────────────────────────────────────────

const flags: FlagRule[] = [
  { severity: 'urgent', text: 'Possible necrotising soft-tissue infection — surgery today (exploration and debridement); start empirical IV antibiotics at once while theatre is arranged; do not wait for imaging or bloods', when: necrotising },
  { severity: 'urgent', text: 'LRINEC 6 or more — necrotising infection must be excluded surgically', when: (a) => (lrinec(a) ?? 0) >= 6 && !necrotising(a) },
  { severity: 'urgent', text: 'Orbital cellulitis suspected — same-day ophthalmology and ENT; CT of the orbits and sinuses if available', when: orbital },
  { severity: 'urgent', text: 'Eron III–IV or sepsis — admit for IV antibiotics; lactate and blood cultures before the first dose; sepsis bundle if criteria are met', when: (a) => sepsis(a) || (eronIdx(a) ?? 0) >= 3 },
  { severity: 'urgent', text: 'Spreading beyond the marked edge despite treatment — change to IV, look for pus or necrotising infection; surgical review today', when: worse },
  { severity: 'warning', text: 'No better after 48–72 hours — look for pus, a deeper infection, a wrong diagnosis (DVT, gout, venous eczema) or resistance', when: (a) => trend(a) === 'At the edge, not spreading' },
  { severity: 'warning', text: 'Hand or finger infection — use the hand infection review (flexor sheath, deep spaces, fight bites)', when: hand },
  { severity: 'warning', text: 'Perineum, genitals, groin or buttock — think of Fournier’s gangrene; complete the Fournier review if any necrotising feature', when: perineal },
  { severity: 'warning', text: 'Cat or human bite — deep inoculation, high infection risk; human bite needs a blood-borne virus risk assessment', when: (a) => ['Cat bite', 'Human bite'].includes(cause(a)) },
  { severity: 'warning', text: 'Diabetes or immunosuppression — spreads faster, needs earlier surgery and broader cover', when: (a) => diabetic(a) || immuno(a) },
  { severity: 'warning', text: 'Blood glucose above 15 mmol/L — control it; hyperglycaemia worsens infection', when: (a) => (n(a, RED, 'rbs') ?? 0) > 15 },
  { severity: 'warning', text: 'Abscess not yet drained — drainage is the treatment', when: (a) => hasAbscess(a) && has(a, INF, 'drained', 'Needed, not done yet') },
  { severity: 'warning', text: 'Tetanus not up to date — booster (and immunoglobulin if never immunised)', when: (a) => has(a, PT, 'tetanus', 'Not up to date / unknown') },
  { severity: 'warning', text: 'Incisions or scarification by a healer — extra contamination; look for deeper spread', when: (a) => has(a, PT, 'before', 'Incisions or scarification by a healer') },
];

// ── plan ─────────────────────────────────────────────────────────────────

const plan = (age: AgeProfile): PlanRule[] => [
  // Urgent
  { domain: 'Surgical / wound management', priority: 'urgent', text: (a) => `Possible necrotising soft-tissue infection${nstiFlags(a).length ? ` (${nstiFlags(a).join(', ').toLowerCase()})` : ''}: surgical review now and emergency exploration / debridement to bleeding healthy tissue; send tissue for culture and histology; planned re-look in 24–48 h; ICU / HDU review`, why: NSTI_REF, when: necrotising },
  { domain: 'Surgical / wound management', priority: 'urgent', text: 'Perineum or genitals with necrotising features: complete the Fournier’s gangrene review as well (FGSI, diversion, catheter)', when: (a) => necrotising(a) && perineal(a) },
  { referrals: refer(UNIT.ophthalmology, UNIT.ent, 'emergency'), domain: 'Follow-up and safety-netting', priority: 'urgent', text: 'Orbital signs: ophthalmology and ENT today; CT of the orbits and sinuses if available; IV antibiotics as agreed with them', why: BASIS, when: orbital },
  { domain: 'Infection control and antimicrobials', priority: 'urgent', text: 'Admit for IV antibiotics; sepsis screen (lactate, blood cultures before the first dose) and the sepsis bundle if criteria are met', why: ERON_REF, when: (a) => (sepsis(a) || (eronIdx(a) ?? 0) >= 3) && !necrotising(a) },
  { domain: 'Follow-up and safety-netting', priority: 'urgent', text: 'Surgeon today: spreading beyond the marked edge despite treatment', when: (a) => worse(a) && !necrotising(a) },

  // Pointers to other reviews
  { domain: 'Surgical / wound management', text: 'Hand or finger infection: complete the Hand infection review (Kanavel signs, deep spaces, bites)', when: hand },
  { domain: 'Surgical / wound management', text: 'Cellulitis around a leg ulcer or venous disease: complete the Chronic leg ulcer review once settled (cause, ABPI, compression)', why: BASIS, when: (a) => recurrence(a).includes('Venous disease or leg ulcer') || (onLeg(a) && cause(a) === 'A wound, ulcer, cut or surgical wound') },

  // Local care
  { domain: 'Surgical / wound management', priority: 'urgent', text: 'Incision and drainage of the abscess (local anaesthetic, or theatre if large, deep or near the face, hand, breast or perineum); break up the loculi; send pus for culture; pack only if large', why: BASIS,
    when: (a) => hasAbscess(a) && !drained(a) },
  { domain: 'Surgical / wound management', text: 'Firm swelling with no fluctuance: bedside ultrasound before cutting; if no collection, treat as cellulitis and re-examine in 24–48 h', when: (a) => hasAbscess(a) && has(a, INF, 'fluctuant', 'Firm — no fluctuance') && notDone(a, INF, 'us') },
  { domain: 'Surgical / wound management', text: 'Packing: remove or change in 24–48 h; stop packing once the cavity is small and draining', when: (a) => has(a, INF, 'packing', 'Loosely packed — remove in 24–48 h') || has(a, INF, 'packing', 'Wick / drain left in') },
  { domain: 'Surgical / wound management', priority: 'urgent', text: 'Irrigate the bite with plenty of saline, debride dead tissue; leave it open', why: 'NICE NG184', when: bite },
  { domain: 'Surgical / wound management', text: 'Mark the edge of the redness with a skin pen, with the date and time, to judge the response', why: BASIS, when: (a) => !has(a, INF, 'edge_marked', 'Yes') },
  { domain: 'Surgical / wound management', text: (a) => (onLeg(a) ? 'Raise the leg above the hip when sitting or lying' : 'Raise the affected part where possible'), why: `Reduces swelling and speeds recovery (${BASIS})`, when: (a) => !!type(a) },
  { domain: 'Surgical / wound management', text: "Treat athlete's foot or the broken skin (topical antifungal between the toes, emollient) — the way in for recurrence", why: BASIS,
    when: (a) => recurrence(a).includes("Athlete's foot (tinea pedis)") || cause(a) === "Broken skin: athlete's foot (tinea), eczema, scratching" },
  { domain: 'Surgical / wound management', text: 'Pyomyositis: drain the muscle abscess (ultrasound-guided or open) and send pus for culture; IV anti-staphylococcal antibiotics', when: pyomyositis },

  // Antibiotics — the owner-confirmed choices (the pack line below lists the pack)
  { domain: 'Infection control and antimicrobials', text: 'Abscess drained, with no cellulitis around it: no antibiotic needed; review in 2 days', why: `Drained abscess (${BASIS})`, when: drainedOnly },
  { domain: 'Infection control and antimicrobials', text: 'Drain the abscess first; no antibiotic is needed after drainage unless cellulitis, systemic signs or immunosuppression are present', why: BASIS, when: undrainedSimple },
  { domain: 'Infection control and antimicrobials', priority: 'urgent', text: 'Necrotising features: start empirical IV antibiotics at once, without waiting for theatre (blood cultures first if that causes no delay) — ceftriaxone 2 g once daily + metronidazole 500 mg 8-hourly + clindamycin 600 mg 8-hourly; the surgical team adjusts them after debridement and cultures', why: NSTI_REF,
    when: (a) => necrotising(a) && adult(age) && !severeAllergy(a) },
  { domain: 'Infection control and antimicrobials', priority: 'urgent', text: (a) => (pregnant(a)
    ? 'Necrotising features with a severe beta-lactam allergy in pregnancy: metronidazole + clindamycin IV now, and choose the Gram-negative cover with microbiology now (no ciprofloxacin in pregnancy)'
    : 'Necrotising features with a severe beta-lactam allergy: ciprofloxacin 400 mg IV 12-hourly in place of ceftriaxone, + metronidazole 500 mg 8-hourly + clindamycin 600 mg 8-hourly, started at once'), why: NSTI_REF,
    when: (a) => necrotising(a) && adult(age) && severeAllergy(a) },
  { domain: 'Infection control and antimicrobials', text: (a) => (bite(a)
    ? (mildAllergy(a) || severeAllergy(a) ? (pregnant(a) ? 'Bite with a penicillin allergy in pregnancy: choose with microbiology (no doxycycline)' : 'Bite, by mouth, with a penicillin allergy: doxycycline 100 mg twice daily + metronidazole 400 mg three times daily, 5–7 days, then review') : 'Bite, by mouth: co-amoxiclav 625 mg three times daily, 5–7 days, then review')
    : mildAllergy(a) || severeAllergy(a) ? 'By mouth, penicillin allergy: clindamycin 300 mg four times daily, 5–7 days, then review'
      : facial(a) ? 'By mouth, near the eyes or nose: co-amoxiclav 625 mg three times daily, 5–7 days, then review'
        : 'By mouth (Eron I–II): cloxacillin 500 mg four times daily on an empty stomach, 5–7 days, then review'),
  why: `Owner-confirmed first line (${BASIS})`,
  when: (a) => adult(age) && !!type(a) && !necrotising(a) && !orbital(a) && !needsIv(a) && !drainedOnly(a) && !undrainedSimple(a) && eronIdx(a) !== null },
  { domain: 'Infection control and antimicrobials', priority: 'urgent', text: (a) => (severeAllergy(a)
    ? `IV, severe beta-lactam allergy: clindamycin 600 mg 8-hourly${bite(a) || highRiskHost(a) ? (pregnant(a) ? '; Gram-negative cover with microbiology (no ciprofloxacin in pregnancy)' : ' + ciprofloxacin 400 mg 12-hourly') : ''}, 5–7 days, then review`
    : mildAllergy(a) ? `IV, mild penicillin allergy: ceftriaxone 2 g once daily${bite(a) ? ' + metronidazole 500 mg 8-hourly' : ''}, 5–7 days, then review`
      : bite(a) || facial(a) || highRiskHost(a) ? 'IV (face, bite, diabetes or immunosuppression): co-amoxiclav 1.2 g 8-hourly, 5–7 days, then review'
        : 'IV (Eron III–IV or admitted): cloxacillin 2 g 6-hourly, 5–7 days, then review'),
  why: `Owner-confirmed choice (${BASIS})`,
  when: (a) => adult(age) && !!type(a) && !necrotising(a) && !orbital(a) && needsIv(a) },
  { domain: 'Infection control and antimicrobials', text: (a) => (needsIv(a) || necrotising(a)
    ? 'MRSA risk: add vancomycin 15 mg/kg IV 12-hourly, adjusted by levels and kidney function (weigh the patient)'
    : pregnant(a) ? 'MRSA risk in pregnancy: choose the MRSA cover with microbiology (no doxycycline)' : 'MRSA risk: add doxycycline 100 mg twice daily'),
  why: BASIS, when: (a) => adult(age) && mrsa(a) && !!type(a) && !drainedOnly(a) && !undrainedSimple(a) && !orbital(a) },
  { domain: 'Infection control and antimicrobials', priority: 'urgent', text: 'Record the Eron class (how unwell the patient is) to choose oral or IV treatment', why: ERON_REF,
    when: (a) => !!type(a) && eronIdx(a) === null && !needsIv(a) && !necrotising(a) && !drainedOnly(a) && !undrainedSimple(a) },
  { domain: 'Infection control and antimicrobials', priority: 'urgent', text: 'Ask about antibiotic allergy (and what happened) before an antibiotic is chosen', when: (a) => !ans(a, PT, 'abx_allergy') && (!!type(a) || necrotising(a)) },
  { domain: 'Infection control and antimicrobials', text: 'Another antibiotic allergy is recorded: check each antibiotic against the allergy list', when: (a) => has(a, PT, 'abx_allergy', ALLERGY[3]) },
  { referrals: refer(UNIT.paediatrics), domain: 'Infection control and antimicrobials', priority: 'urgent', text: (age.ageYears === null ? 'Age not recorded' : 'Child') + ': antibiotic and dose by weight from the BNF for Children, with the paediatric team — no adult regimen',
    when: (a) => !adult(age) && (necrotising(a) || (!!type(a) && !drainedOnly(a) && !undrainedSimple(a))) },
  { domain: 'Infection control and antimicrobials', text: 'Switch IV to tablets when the redness stops spreading and the fever settles (usually 48–72 hours); narrow to the culture; total course usually 5–7 days', why: BASIS,
    when: (a) => (needsIv(a) || has(a, P, 'route', 'IV')) && !necrotising(a) },
  { domain: 'Infection control and antimicrobials', text: 'Take pus / tissue for culture before the first dose where possible', when: (a) => (hasAbscess(a) || necrotising(a)) && notDone(a, INF, 'culture') },
  { domain: 'Infection control and antimicrobials', text: 'Animal bite: rabies post-exposure prophylaxis by WHO category (wash 15 minutes with soap and water, vaccine ± immunoglobulin); report the animal', why: 'WHO rabies 2018', when: (a) => ['Dog bite', 'Cat bite', 'Other animal bite'].includes(cause(a)) },
  { domain: 'Infection control and antimicrobials', text: 'Human bite: HIV, hepatitis B and C risk assessment; post-exposure prophylaxis if indicated', why: 'NICE NG184', when: (a) => cause(a) === 'Human bite' },
  { domain: 'Infection control and antimicrobials', text: 'Tetanus toxoid booster; tetanus immunoglobulin if never immunised', when: (a) => has(a, PT, 'tetanus', 'Not up to date / unknown') },
  { domain: 'Infection control and antimicrobials', text: 'Two or more episodes in a year in the same place: discuss long-term preventive antibiotics with the consultant once the risk factors are treated', why: `Recurrent cellulitis (${BASIS})`, when: (a) => recurrence(a).includes('Cellulitis before in the same place') },

  // Investigations
  { domain: 'Investigations', kind: 'investigation', text: 'Full blood count', when: (a) => (n(a, RED, 'wbc') === null || n(a, RED, 'hb') === null) && (eronIdx(a) !== 1 || hasAbscess(a) || necrotising(a)) },
  { domain: 'Investigations', kind: 'investigation', text: 'CRP', when: (a) => n(a, RED, 'crp') === null && (eronIdx(a) !== 1 || hasAbscess(a) || necrotising(a)) },
  { domain: 'Investigations', kind: 'investigation', text: 'Urea, electrolytes and creatinine', when: (a) => (n(a, RED, 'na') === null || n(a, RED, 'creat') === null) && (eronIdx(a) !== 1 || hasAbscess(a) || necrotising(a)) },
  { domain: 'Investigations', kind: 'investigation', text: 'Random blood glucose', when: (a) => n(a, RED, 'rbs') === null },
  { domain: 'Investigations', kind: 'investigation', text: 'HbA1c: recurrent skin infection can be the first sign of diabetes', why: BASIS, when: (a) => n(a, PT, 'hba1c') === null && (diabetic(a) || recurrence(a).includes('Cellulitis before in the same place') || hasAbscess(a)) },
  { domain: 'Investigations', kind: 'investigation', priority: 'urgent', text: 'Blood cultures before the first IV dose; lactate', when: (a) => (sepsis(a) || (eronIdx(a) ?? 0) >= 3 || necrotising(a)) && !has(a, INF, 'blood_cx', 'Taken') },
  { domain: 'Investigations', kind: 'investigation', priority: 'urgent', text: 'LRINEC bloods (CRP, WBC, haemoglobin, sodium, creatinine, glucose) — do not delay surgery for them', why: 'Wong 2004 — an aid only', when: (a) => necrotising(a) && lrinec(a) === null },
  { domain: 'Investigations', kind: 'investigation', text: 'Send pus for culture and sensitivity at drainage', why: BASIS, when: (a) => hasAbscess(a) && notDone(a, INF, 'culture') },
  { domain: 'Investigations', kind: 'investigation', text: 'Bedside ultrasound if a hidden collection is possible (firm, tender lump)', why: BASIS, when: (a) => type(a) === TYPES[0] && notDone(a, INF, 'us') },
  { domain: 'Investigations', kind: 'investigation', text: 'If both legs are red, or there is no fever or raised CRP: think of venous eczema, DVT or gout before treating as cellulitis (Doppler ultrasound for DVT if suspected)', why: BASIS,
    when: (a) => onLeg(a) && type(a) === TYPES[0] },
  { domain: 'Investigations', kind: 'investigation', text: 'Plain X-ray of the part (gas, foreign body, bone changes)', when: (a) => notDone(a, INF, 'xray') && (necrotising(a) || bite(a) || (n(a, INF, 'days') ?? 0) >= 14) },
  { domain: 'Investigations', kind: 'investigation', text: 'Offer an HIV test (severe, recurrent or unusual infection)', when: (a) => !conds(a).includes('HIV') && (necrotising(a) || pyomyositis(a) || recurrence(a).includes('Cellulitis before in the same place')) },

  // Referrals and recurrence
  { referrals: refer(UNIT.physio), domain: 'Follow-up and safety-netting', text: 'Lymphoedema service once the infection has settled (compression, skin care)', why: BASIS, when: (a) => recurrence(a).includes('Lymphoedema or chronic leg swelling') },

  // Comorbidity and comfort
  { domain: 'Comorbidity and metabolic optimisation', text: 'Glycaemic control: capillary glucose before meals and at bedtime; target 6–10 mmol/L; insulin while infected if needed', when: (a) => diabetic(a) || (n(a, RED, 'rbs') ?? 0) > 11 },
  { domain: 'Comorbidity and metabolic optimisation', text: 'Kidney disease: renally adjusted doses; avoid NSAIDs', when: ckd },
  { domain: 'Analgesia and comfort', text: 'Diabetes recorded: no NSAIDs — paracetamol, then a weak opioid if needed', when: diabetic },
  { domain: 'VTE prophylaxis', text: 'No anti-embolism stockings on an infected leg — mechanical prophylaxis on the other leg only', why: 'NICE NG89', when: onLeg },

  // Monitoring and education
  { domain: 'Follow-up and safety-netting', text: (a) => `Review at 48 hours (daily when admitted): the redness should stay inside the marked edge${sepsis(a) || necrotising(a) ? '; observations every 4 hours' : ''}`, why: BASIS, when: (a) => !!type(a) || necrotising(a) },
  { domain: 'Follow-up and safety-netting', text: 'Redness may look worse in the first 24 hours of antibiotics: judge spread against the marked edge, not colour alone', why: BASIS, when: (a) => !!type(a) },
  { domain: 'Counselling, education and consent', text: (a) => `Explain: the pen line — come back the same day if the redness spreads past it; ${onLeg(a) ? 'raise your leg above your hip when you sit or lie down' : 'keep the area raised'}; take every antibiotic dose until the course is finished; keep the skin clean and moisturised, treat athlete's foot, cover cuts`, when: (a) => !!type(a) },
  { domain: 'Follow-up and safety-netting', text: 'Come the same day for fever or shivering, redness spreading past the line, blisters, grey or black skin, very bad pain, or confusion' },
];

// ── patient handout (plain words; English, Igbo, Pidgin) ───────────────────────────────

export function cellulitisHandout(a: Answers, age: AgeProfile, lang: HandoutLang = 'en'): ConditionHandout | null {
  const t = type(a);
  if (!t) return null;
  const T = handoutT(lang);
  const kid = age.under16;
  const your = kid ? 'your child\'s' : 'your';
  const sections: ConditionHandout['sections'] = [];
  const what: string[] = [];
  if (t === TYPES[0] || t === TYPES[2]) what.push('Cellulitis is an infection of the skin and the layer under it. The skin goes red, hot, swollen and sore.');
  if (hasAbscess(a)) {
    what.push('An abscess is a pocket of pus under the skin.');
    what.push(drained(a) ? 'The pus has been let out (drained). This is the main treatment.' : 'The pus must be let out (drained) — this is the main treatment.');
    if (has(a, INF, 'packing', 'Loosely packed — remove in 24–48 h') || has(a, INF, 'packing', 'Wick / drain left in')) what.push('The packing in the wound will be removed or changed in 1 to 2 days. Keep that appointment.');
  }
  sections.push({ title: T(kid ? 'Your child\'s infection' : 'Your infection'), lines: what.map(l => T(l)) });
  sections.push({ title: T('The pen line'), lines: [
    'We drew a line around the edge of the redness, with the date and time.',
    'In the first day of antibiotics the redness can look a little worse. Judge it by the line, not the colour.',
    'If the redness spreads past the line, come back the same day.',
  ].map(l => T(l)) });
  if (drainedOnly(a)) sections.push({ title: T('Antibiotics'), lines: [T('No antibiotic is needed after the pus has been drained. Come back in 2 days so we can check the wound.')] });
  else if (!undrainedSimple(a)) sections.push({ title: T('Antibiotics'), lines: [
    ...(needsIv(a) ? ['Antibiotics are given through a drip at first. You change to tablets when the redness stops spreading and the fever settles.'] : []),
    'Take every dose until the course is finished, even when the skin looks better.',
    'Tell us if you are allergic to any medicine.',
  ].map(l => T(l)) });
  sections.push({ title: T('Raise it'), lines: [
    T(onLeg(a) ? `Raise ${your} leg above the hip when sitting or lying down. This brings down the swelling.` : 'Keep the infected part raised when you can. This brings down the swelling.'),
  ] });
  const prevent = [
    'Keep the skin clean, and use a moisturiser on dry skin.',
    'Cover cuts and scratches until they heal.',
  ];
  if (recurrence(a).includes("Athlete's foot (tinea pedis)") || cause(a) === "Broken skin: athlete's foot (tinea), eczema, scratching") prevent.push('Treat the athlete\'s foot: put the antifungal cream between the toes as shown. It is the way the infection got in.');
  if (recurrence(a).includes('Lymphoedema or chronic leg swelling')) prevent.push('Once the infection has settled, we will send you to the lymphoedema clinic for the leg swelling.');
  if (recurrence(a).includes('Cellulitis before in the same place')) prevent.push('If this keeps coming back, the consultant may talk with you about antibiotics to prevent it.');
  if (diabetic(a)) prevent.push('Keep your sugar under control — high sugar makes infection worse.');
  sections.push({ title: T('Stop it coming back'), lines: prevent.map(l => T(l)) });
  if (bite(a)) {
    const b: string[] = [];
    if (['Dog bite', 'Cat bite', 'Other animal bite'].includes(cause(a))) b.push('Rabies injections may be needed. Come for every injection on the days given — do not miss one.', 'Report the animal.');
    if (cause(a) === 'Human bite') b.push('A human bite can pass on HIV and hepatitis. We will talk with you about blood tests and protective medicine.');
    sections.push({ title: T('After a bite'), lines: b.map(l => T(l)) });
  }
  sections.push({ title: T('Your next visit'), lines: [T(needsIv(a) ? 'The team will check the infection every day while you are in hospital.' : 'Come back in 2 days (48 hours) so we can check the redness against the line.')] });
  const back = [
    'Fever or shivering.',
    'Redness spreading past the pen line.',
    'Blisters, or grey or black skin.',
    'Very bad pain.',
    kid ? 'Your child is confused or very sleepy.' : 'Confusion.',
  ];
  if (facial(a)) back.push('The eye is pushed forward, it hurts to move the eye, or vision is blurred or double.');
  sections.push({ title: T('Come back the same day if'), lines: back.map(l => T(l)) });
  return finishHandout({ title: T(kid ? 'Your child\'s skin infection' : 'Looking after a skin infection'), sections }, lang);
}

// ── the condition ────────────────────────────────────────────────────────

const TYPE_WORD: Record<string, string> = { [TYPES[0]]: 'Cellulitis', [TYPES[1]]: 'Abscess', [TYPES[2]]: 'Abscess with cellulitis' };

export const CELLULITIS_REFS = [
  'NICE NG141 — Cellulitis and erysipelas: antimicrobial prescribing (2019)',
  'Stevens DL et al. IDSA practice guidelines for skin and soft tissue infections (2014)',
  'Eron LJ et al. Managing skin and soft tissue infections: expert panel recommendations. J Antimicrob Chemother 2003;52 Suppl 1:i3–17; CREST cellulitis guidelines (2005)',
  'NICE NG184 — Human and animal bites: antimicrobial prescribing (2020)',
  'Sartelli M et al. WSES / SIS-E guidelines for skin and soft-tissue infections (2018)',
  'Wong CH et al. The LRINEC score. Crit Care Med 2004 — an aid, not a rule-out',
  'NICE NG89 — Venous thromboembolism in over 16s (2018, updated 2019)',
];

export const CELLULITIS_DEF: ConditionReviewDef = {
  id: CELLULITIS_ID,
  title: 'Cellulitis / abscess / necrotising infection review',
  short: 'Cellulitis / abscess',
  icon: '🔥',
  subtitle: 'Eron class · drain the abscess · necrotising red flags → theatre today · LRINEC · eye signs · bites',
  description: 'Cellulitis, skin abscess and necrotising soft-tissue infection: red flags and Eron class, LRINEC, the site (face and eye, hand, perineum, leg), drainage and packing, bites, cultures and imaging, IV-to-oral switch and recurrence prevention — with antibiotics, tetanus, nutrition, hydration and DVT prophylaxis built in.',
  sections: () => sections(),
  scores: () => scores,
  flags: () => flags,
  plan: (age) => plan(age),
  references: CELLULITIS_REFS,
  confirmed: 'Content confirmed by the owner (30 Dec 2026). Suggestions only: the clinician examines, decides and signs.',
  counselling: ['The pen line and when to come back', 'Keeping the part raised', 'Antibiotics — finishing the course', "Skin care and athlete's foot", 'Leg swelling and recurrence', 'Bites: rabies / HIV / hepatitis protection', 'Diabetes control'],
  diagnosis: (a) => {
    const t = type(a), s = site(a);
    if (!t && !necrotising(a)) return null;
    if (!s) return null;
    const side = SIDED.includes(s) ? String(ans(a, INF, 'side') || '').toLowerCase() : '';
    const where = `${side ? `${side} ` : ''}${s.toLowerCase()}`;
    const parts = [necrotising(a) ? `Suspected necrotising soft-tissue infection of the ${where}` : `${TYPE_WORD[t]} of the ${where}`];
    if (necrotising(a) && t) parts.push(TYPE_WORD[t].toLowerCase());
    const e = eronIdx(a);
    if (e) parts.push(`Eron ${['I', 'II', 'III', 'IV'][e - 1]}`);
    if (bite(a)) parts.push(`after a ${cause(a).toLowerCase()}`);
    if (orbital(a)) parts.push('? orbital cellulitis');
    if (hasAbscess(a) && drained(a)) parts.push('drained');
    if (diabetic(a)) parts.push('diabetes');
    const d = n(a, INF, 'days');
    if (d !== null) parts.push(`${d} day${d === 1 ? '' : 's'}`);
    return parts.join('; ');
  },
  infection: (a): InfectionKind | null => {
    if (necrotising(a)) return 'necrotising';
    if (!type(a)) return null;
    if (drainedOnly(a) || undrainedSimple(a)) return null;
    if (orbital(a)) return 'ssti_iv';
    if (bite(a)) return needsIv(a) ? 'ssti_iv' : 'bite';
    return needsIv(a) ? 'ssti_iv' : 'ssti_oral';
  },
  pain: (a): PainSeverity | null => { const p = n(a, P, 'pain'); return p === null ? null : p >= 7 ? 'severe' : p >= 4 ? 'moderate' : 'mild'; },
  allergies: (a) => {
    const typed = String(ans(a, PT, 'allergies') || '');
    const cls = severeAllergy(a) ? 'penicillin allergy — severe' : mildAllergy(a) ? 'penicillin allergy — mild (rash only)' : '';
    return [typed, cls].filter(Boolean).join('; ');
  },
  comorbidityText: (a) => [diabetic(a) ? 'diabetes' : '', ckd(a) ? 'CKD' : '', conds(a).includes('Sickle cell disease') ? 'sickle cell' : '', conds(a).includes('Liver disease') ? 'liver disease' : '', pregnant(a) ? 'pregnant' : ''].filter(Boolean).join(' '),
  nutrition: (a) => ({
    diabetes: diabetic(a), ckd: ckd(a), sepsis: sepsis(a) || necrotising(a),
    stress: sepsis(a) || necrotising(a) ? 'sepsis' : needsIv(a) ? 'infection' : 'none',
    mobility: 'ambulatory',
    labs: {
      ...(n(a, RED, 'crp') !== null ? { crpMgL: n(a, RED, 'crp') } : {}),
      ...(n(a, RED, 'creat') !== null ? { creatinineUmolL: n(a, RED, 'creat') } : {}),
      ...(n(a, RED, 'rbs') !== null ? { glucoseMmolL: n(a, RED, 'rbs') } : {}),
      ...(n(a, RED, 'na') !== null ? { naMmolL: n(a, RED, 'na') } : {}),
      ...(n(a, RED, 'hb') !== null ? { hbGL: n(a, RED, 'hb')! * 10 } : {}),
      ...(n(a, PT, 'hba1c') !== null ? { hba1cPct: n(a, PT, 'hba1c') } : {}),
    },
  }),
  nilByMouth: (a) => has(a, 'nutrition', 'intake', 'Nil by mouth / tube fed') || has(a, P, 'management', 'Theatre now — emergency exploration and debridement') || has(a, P, 'management', 'Theatre today — drainage'),
  bleedingRisk: () => false,
  handout: (a, age, lang) => cellulitisHandout(a, age, lang),
  handoutLangs: HANDOUT_LANGS,
  differentials: () => [
    { id: 'nsti', label: 'Necrotising soft-tissue infection', clue: 'pain out of proportion, rapid spread, bullae, grey skin, crepitus, numb skin, very unwell', test: 'Surgical exploration (finger test) — do not wait for imaging; LRINEC is an aid only', mustExclude: true },
    { id: 'dvt', label: 'Deep vein thrombosis', clue: 'swollen calf, little fever, recent immobility, surgery, pregnancy or cancer', test: 'Doppler ultrasound of the leg veins' },
    { id: 'eczema', label: 'Venous eczema / lipodermatosclerosis', clue: 'both legs, itchy and scaly, no fever, normal CRP, long history', test: 'Clinical; emollient and topical steroid trial — no antibiotics' },
    { id: 'gout', label: 'Gout or pseudogout', clue: 'red hot joint (big toe, ankle, knee), past attacks, diuretics', test: 'Joint aspiration for crystals; serum urate' },
    { id: 'septic_joint', label: 'Septic arthritis or osteomyelitis under the redness', clue: 'joint very painful to move, bone tenderness, sickle cell disease, slow response', test: 'Joint aspiration; X-ray; MRI if available' },
    { id: 'pyomyositis', label: 'Pyomyositis (deep muscle abscess)', clue: 'deep, woody muscle pain and swelling (thigh, buttock, calf), little skin redness, tropics, HIV', test: 'Ultrasound (MRI if available) of the muscle' },
    { id: 'contact', label: 'Contact dermatitis / insect-bite reaction', clue: 'itch more than pain, sharp edge matching a dressing or plant, no fever', test: 'Clinical; remove the cause' },
  ],
  bundle: () => [
    { id: 'raise', label: 'Raising the part taught and started' },
    { id: 'portal', label: 'Way in treated (tinea between the toes, eczema, a wound or an ulcer)', why: 'prevents recurrence' },
    { id: 'review48', label: 'Review at 48–72 hours booked (daily if admitted)' },
    { id: 'stop_date', label: 'Antibiotic stop date written (usually 5–7 days)', when: (a) => !drainedOnly(a) && !!type(a) },
    { id: 'iv_switch', label: 'IV-to-oral switch criteria written on the chart', when: needsIv },
    { id: 'icu', label: 'ICU / HDU review', when: (a) => sepsis(a) || necrotising(a), urgent: true },
    { id: 'lymph', label: 'Lymphoedema referral once settled', when: (a) => recurrence(a).includes('Lymphoedema or chronic leg swelling') },
  ],
};
