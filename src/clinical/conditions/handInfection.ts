/**
 * Hand infection review.
 *
 * Drafted from standard hand-surgery practice (BSSH; Green's Operative Hand
 * Surgery; Koshy & Bell, Hand infections, J Hand Surg Eur 2019), the IDSA 2014
 * skin and soft-tissue infection guideline, Kanavel's signs for flexor
 * tenosynovitis, the LRINEC score (Wong 2004) as an aid only, and WHO rabies
 * post-exposure guidance (2018) for animal bites. Content confirmed by the owner 30 Dec 2026.
 *
 * Red flags and the bloods first (they also give LRINEC), then the patient,
 * the infection and its type, imaging and cultures, then today's plan.
 */
import { ans, has, multi, n, note, num, sel, text } from '../templates/common';
import type { AgeProfile } from '../templates/paediatric';
import type { Answers, FlagRule, PlanRule, ScoreDef, TemplateSection } from '../templates/types';
import type { InfectionKind, PainSeverity } from '../prescribing/quickPacks';
import type { ConditionHandout, ConditionReviewDef, HandoutLang } from './types';
import { finishHandout, handoutT, HANDOUT_LANGS } from './handoutLanguages';
import { refer, UNIT } from './referralUnits';

export const HAND_INFECTION_ID = 'hand_infection';

const RED = 'hi_red', PT = 'hi_pt', INF = 'hi_inf', P = 'hi_plan';

export const HI_EMERGENCY = [
  'Sepsis signs (confused, low blood pressure, rigors)', 'Crepitus / gas in the tissues',
  'Pain out of proportion, dusky skin, bullae or rapid spread (? necrotising fasciitis)',
  'Pale or cold digit', 'Compartment syndrome signs (hand / forearm)', 'Lymphangitis spreading up the arm',
];
export const HI_TYPES = [
  'Cellulitis (no collection)', 'Acute paronychia', 'Chronic paronychia', 'Felon (pulp space abscess)', 'Herpetic whitlow',
  'Flexor tenosynovitis', 'Deep space — thenar', 'Deep space — midpalmar', 'Web space (collar-button) abscess',
  'Dorsal subcutaneous / subaponeurotic abscess', 'Septic arthritis', 'Osteomyelitis', 'Bite wound infection',
  'Necrotising fasciitis', 'Not yet clear',
];
export const KANAVEL = ['Fusiform swelling of the whole finger', 'Finger held in slight flexion', 'Pain on passive extension', 'Tenderness along the flexor sheath'];
const CAUSES = ['Unknown / spontaneous', 'Minor cut, splinter or thorn', 'Manicure or nail biting', 'Human bite / fight bite (punch to the mouth)', 'Dog bite', 'Cat or other animal bite', 'Injection (including drug use)', 'Fish, water or soil exposure', 'After surgery'];

const list = (a: Answers, s: string, q: string): string[] => (Array.isArray(ans(a, s, q)) ? ans(a, s, q) : []).filter((x: string) => x !== 'None');
const notDone = (a: Answers, s: string, q: string) => { const v = ans(a, s, q); return !v || v === 'Not done'; };

// ── sections ────────────────────────────────────────────────────────────

const sections = (): TemplateSection[] => [
  {
    id: RED, title: 'Red flags and bloods — check first',
    subtitle: 'Necrotising infection is a clinical diagnosis: pain out of proportion, dusky skin or rapid spread means theatre, whatever the bloods say.',
    questions: [
      num('temp', 'Temperature', '°C', { required: true }),
      num('hr', 'Heart rate', '/min', { required: true }),
      num('sbp', 'Systolic blood pressure', 'mmHg'),
      multi('emergency', 'Limb- or life-threatening findings', ['None', ...HI_EMERGENCY], { required: true, redFlags: HI_EMERGENCY }),
      num('wbc', 'White cell count', '× 10⁹/L'),
      num('hb', 'Haemoglobin', 'g/dL'),
      num('crp', 'CRP', 'mg/L'),
      num('na', 'Sodium', 'mmol/L'),
      num('creat', 'Creatinine', 'µmol/L'),
      num('rbs', 'Random blood glucose', 'mmol/L'),
    ],
  },
  {
    id: PT, title: 'The patient',
    questions: [
      sel('dominance', 'Hand dominance', ['Right-handed', 'Left-handed', 'Ambidextrous'], { required: true }),
      text('occupation', 'Occupation', { required: true }),
      multi('conditions', 'Conditions', ['None', 'Diabetes', 'HIV', 'Immunosuppression / long-term steroids', 'Chronic kidney disease', 'Sickle cell disease', 'Injecting drug use']),
      num('hba1c', 'HbA1c', '%'),
      num('egfr', 'eGFR', 'mL/min/1.73 m²'),
      sel('smoking', 'Smoking', ['Never', 'Ex-smoker', 'Current smoker']),
      sel('tetanus', 'Tetanus immunisation', ['Up to date (within 10 years)', 'Not up to date / unknown'], { required: true }),
      sel('traditional', 'Treatment before coming', ['None', 'Antibiotics already', 'Herbal / traditional application', 'Incisions or scarification by a healer'], { redFlags: ['Incisions or scarification by a healer'] }),
      text('allergies', 'Allergies', { required: true, placeholder: 'None known, or list them (e.g. penicillin — rash)' }),
      note('meds', 'All current medicines', { required: true }),
    ],
  },
  {
    id: INF, title: 'The infection',
    questions: [
      sel('side', 'Side', ['Right', 'Left'], { required: true }),
      multi('where', 'Where', ['Thumb', 'Index', 'Middle', 'Ring', 'Little', 'Palm', 'Dorsum of the hand', 'Wrist / forearm'], { required: true }),
      sel('type', 'Working diagnosis', HI_TYPES, { required: true, redFlags: ['Flexor tenosynovitis', 'Septic arthritis', 'Necrotising fasciitis'] }),
      sel('cause', 'How it started', CAUSES, { required: true, redFlags: ['Human bite / fight bite (punch to the mouth)'] }),
      num('days', 'Days since symptoms began', 'days', { required: true }),
      multi('kanavel', 'Kanavel signs (flexor sheath)', ['None', ...KANAVEL], { required: true }),
      sel('collection', 'Collection', ['No', 'Fluctuant collection', 'Pus already draining'], { required: true }),
      multi('findings', 'Other findings', ['None', 'Clustered vesicles (? herpetic whitlow)', 'Joint swollen, painful to move', 'Bone exposed or probes to bone', 'Wound over the knuckle (MCP)', 'Axillary lymph nodes']),
      sel('xray', 'Hand X-ray', ['Not done', 'Normal', 'Gas in the soft tissue', 'Foreign body (tooth, glass, thorn)', 'Bone or joint changes (osteomyelitis / septic arthritis)', 'Fracture'], { redFlags: ['Gas in the soft tissue', 'Bone or joint changes (osteomyelitis / septic arthritis)'] }),
      sel('us', 'Ultrasound of the hand', ['Not done', 'No collection', 'Collection', 'Fluid in the flexor sheath']),
      sel('culture', 'Pus / tissue culture', ['Not done', 'Taken', 'Result available (note)']),
      text('culture_result', 'Culture result and sensitivities', { showIf: { q: 'culture', in: ['Result available (note)'] } }),
      sel('blood_cx', 'Blood cultures', ['Not done', 'Taken', 'Not needed']),
    ],
  },
  {
    id: P, title: 'Plan and pain',
    questions: [
      sel('management', 'Management today', [
        'Antibiotics, elevation and splint — no collection', 'Drain under local / digital block today', 'Theatre — drainage and washout',
        'Theatre now — emergency debridement', 'Antiviral, no incision', 'Treat as chronic (antifungal, avoid wet work)',
      ], { required: true }),
      sel('splint', 'Splint', ['None', 'Safe position (wrist extended, MCPs flexed, fingers straight)', 'Volar slab']),
      num('pain', 'Pain', '/10'),
    ],
  },
];

// ── derived findings ─────────────────────────────────────────────────────

const type = (a: Answers): string => String(ans(a, INF, 'type') || '');
const emergency = (a: Answers) => list(a, RED, 'emergency');
const kanavelCount = (a: Answers): number | null => { const k = ans(a, INF, 'kanavel'); return Array.isArray(k) ? list(a, INF, 'kanavel').length : null; };
const findings = (a: Answers) => list(a, INF, 'findings');
const cause = (a: Answers): string => String(ans(a, INF, 'cause') || '');
const conds = (a: Answers) => list(a, PT, 'conditions');
const diabetic = (a: Answers) => conds(a).includes('Diabetes');
const ckd = (a: Answers) => conds(a).includes('Chronic kidney disease') || (n(a, PT, 'egfr') ?? 99) < 60;
const immuno = (a: Answers) => conds(a).some(c => /HIV|Immunosuppression/.test(c)) || diabetic(a);

/** LRINEC (Wong 2004) — only when all six bloods are in. An aid: a low score never excludes NSTI. */
export function lrinec(a: Answers): number | null { return lrinecIn(a, RED); }

/** LRINEC from any section that asks crp, wbc, hb (g/dL), na, creat (µmol/L) and rbs (mmol/L). */
export function lrinecIn(a: Answers, sec: string): number | null {
  const crp = n(a, sec, 'crp'), wbc = n(a, sec, 'wbc'), hb = n(a, sec, 'hb'), na = n(a, sec, 'na'), cr = n(a, sec, 'creat'), glu = n(a, sec, 'rbs');
  if ([crp, wbc, hb, na, cr, glu].some(v => v === null)) return null;
  return (crp! >= 150 ? 4 : 0) + (wbc! > 25 ? 2 : wbc! >= 15 ? 1 : 0) + (hb! < 11 ? 2 : hb! <= 13.5 ? 1 : 0)
    + (na! < 135 ? 2 : 0) + (cr! > 141 ? 2 : 0) + (glu! > 10 ? 1 : 0);
}

export const necrotising = (a: Answers): boolean =>
  type(a) === 'Necrotising fasciitis' || emergency(a).some(e => /Crepitus|necrotising/.test(e)) || has(a, INF, 'xray', 'Gas in the soft tissue');
const sepsis = (a: Answers) => emergency(a).some(e => /Sepsis/.test(e)) || ((n(a, RED, 'temp') ?? 37) > 38.3 && (n(a, RED, 'hr') ?? 0) > 100);
export const flexorSheath = (a: Answers): boolean => type(a) === 'Flexor tenosynovitis' || (kanavelCount(a) ?? 0) >= 3 || has(a, INF, 'us', 'Fluid in the flexor sheath');
const deepSpace = (a: Answers) => /^Deep space|Web space/.test(type(a));
const septicJoint = (a: Answers) => type(a) === 'Septic arthritis' || findings(a).includes('Joint swollen, painful to move') || has(a, INF, 'xray', 'Bone or joint changes (osteomyelitis / septic arthritis)');
const fightBite = (a: Answers) => cause(a) === 'Human bite / fight bite (punch to the mouth)' && (findings(a).includes('Wound over the knuckle (MCP)') || type(a) === 'Bite wound infection' || septicJoint(a));
const animalBite = (a: Answers) => ['Dog bite', 'Cat or other animal bite'].includes(cause(a));
const anyBite = (a: Answers) => animalBite(a) || cause(a) === 'Human bite / fight bite (punch to the mouth)';
const herpetic = (a: Answers) => type(a) === 'Herpetic whitlow' || findings(a).includes('Clustered vesicles (? herpetic whitlow)');
const osteo = (a: Answers) => type(a) === 'Osteomyelitis' || findings(a).includes('Bone exposed or probes to bone');
const collection = (a: Answers) => ['Fluctuant collection', 'Pus already draining'].includes(ans(a, INF, 'collection')) || has(a, INF, 'us', 'Collection');
const needsTheatre = (a: Answers) => necrotising(a) || flexorSheath(a) || deepSpace(a) || septicJoint(a) || fightBite(a) || osteo(a);

// ── scores ───────────────────────────────────────────────────────────────

const scores: ScoreDef[] = [
  {
    id: 'kanavel', label: 'Kanavel signs', reference: 'Kanavel 1912 — flexor tenosynovitis',
    compute: (a) => { const k = kanavelCount(a); return k === null ? null : { value: `${k}/4`, band: k >= 3 ? 'flexor tenosynovitis likely' : k >= 1 ? 'possible — examine again in hours' : 'none', tone: k >= 3 ? 'danger' : k >= 1 ? 'warn' : 'ok' }; },
  },
  {
    id: 'lrinec', label: 'LRINEC', reference: 'Wong et al. 2004 — an aid only; a low score does not exclude necrotising infection',
    compute: (a) => { const s = lrinec(a); return s === null ? null : { value: `${s}/13`, band: s >= 8 ? 'high risk' : s >= 6 ? 'intermediate — suspicious' : 'low (does not exclude)', tone: s >= 6 ? 'danger' : 'info' }; },
  },
];

// ── alerts ───────────────────────────────────────────────────────────────

const flags: FlagRule[] = [
  { severity: 'urgent', text: 'Possible necrotising fasciitis — theatre now for exploration and debridement; IV antibiotics with clindamycin; do not wait for imaging', when: necrotising },
  { severity: 'urgent', text: 'LRINEC 6 or more — necrotising infection must be excluded surgically', when: (a) => (lrinec(a) ?? 0) >= 6 && !necrotising(a) },
  { severity: 'urgent', text: 'Sepsis — blood cultures, IV antibiotics within the hour, source control in theatre', when: sepsis },
  { severity: 'urgent', text: 'Flexor tenosynovitis — hand surgeon now; sheath irrigation in theatre (IV antibiotics alone only if seen in the first 24–48 h with mild signs, reviewed within 12–24 h)', when: flexorSheath },
  { severity: 'urgent', text: 'Fight bite / septic joint — assume the joint is open: theatre washout, wound left open, IV antibiotics', when: (a) => fightBite(a) || septicJoint(a) },
  { severity: 'urgent', text: 'Deep space infection — drainage in theatre', when: deepSpace },
  { severity: 'urgent', text: 'Pale or cold digit — tense swelling or thrombosis: decompress now', when: (a) => emergency(a).includes('Pale or cold digit') },
  { severity: 'warning', text: 'Herpetic whitlow — do NOT incise (spreads the virus, secondary infection); aciclovir if seen early', when: herpetic },
  { severity: 'warning', text: 'Animal bite — assess for rabies post-exposure prophylaxis today (vaccine ± immunoglobulin)', when: animalBite },
  { severity: 'warning', text: 'Human bite — assess for HIV and hepatitis B post-exposure prophylaxis', when: (a) => cause(a) === 'Human bite / fight bite (punch to the mouth)' },
  { severity: 'warning', text: 'Diabetes or immunosuppression — infection spreads faster, needs earlier surgery and broader (Gram-negative) cover', when: immuno },
  { severity: 'warning', text: 'Blood glucose above 15 mmol/L — control it; hyperglycaemia worsens infection', when: (a) => (n(a, RED, 'rbs') ?? 0) > 15 },
  { severity: 'warning', text: 'Incisions or scarification by a healer — extra contamination; tetanus status and deeper spread to be checked', when: (a) => has(a, PT, 'traditional', 'Incisions or scarification by a healer') },
  { severity: 'warning', text: 'Fish, water or soil exposure with a slow-healing infection — think of atypical mycobacteria / fungi: biopsy for mycobacterial and fungal culture and histology', when: (a) => cause(a) === 'Fish, water or soil exposure' && (n(a, INF, 'days') ?? 0) >= 14 },
  { severity: 'warning', text: 'Tetanus not up to date — booster (and immunoglobulin if never immunised)', when: (a) => has(a, PT, 'tetanus', 'Not up to date / unknown') },
];

// ── plan ─────────────────────────────────────────────────────────────────

const plan = (age: AgeProfile): PlanRule[] => [
  // General
  { domain: 'Surgical / wound management', text: 'Elevate in a high arm sling, splint in the safe position, mark the edge of the redness with the time', why: 'Standard hand infection care', when: (a) => !!type(a) && !herpetic(a) },
  // By type
  { referrals: refer(UNIT.icu, 'emergency'), domain: 'Surgical / wound management', priority: 'urgent', text: 'Necrotising fasciitis: emergency radical debridement to bleeding healthy tissue, send tissue for culture and histology; ICU review; planned re-look in 24 h', when: necrotising },
  { domain: 'Surgical / wound management', priority: 'urgent', text: 'Flexor sheath irrigation in theatre: proximal (A1) and distal incisions, catheter irrigation with saline until clear; splint; start movement at 24–48 h', why: 'Koshy & Bell 2019',
    when: (a) => flexorSheath(a) && !necrotising(a) },
  { domain: 'Surgical / wound management', text: 'Early, mild flexor sheath infection (under 48 h): IV antibiotics, splint and elevation with a hand-surgeon review within 12–24 h — theatre if not clearly better', when: (a) => flexorSheath(a) && (n(a, INF, 'days') ?? 99) <= 2 && (kanavelCount(a) ?? 4) <= 2 },
  { domain: 'Surgical / wound management', priority: 'urgent', text: 'Deep space drainage in theatre (thenar: dorsal and volar approaches; midpalmar; web space: dorsal and volar incisions without cutting the web)', when: deepSpace },
  { domain: 'Surgical / wound management', priority: 'urgent', text: 'Arthrotomy and washout in theatre; X-ray for a tooth fragment or fracture; leave the wound open', when: (a) => septicJoint(a) || fightBite(a) },
  { domain: 'Surgical / wound management', text: 'Osteomyelitis: debride the infected bone, send bone for culture and histology; antibiotics for 4–6 weeks guided by the culture', when: osteo },
  { domain: 'Surgical / wound management', text: 'Acute paronychia: warm soaks and an oral antibiotic if there is no pus; if there is pus, drain by lifting the nail fold under a digital block (remove part of the nail if pus is under it)', when: (a) => type(a) === 'Acute paronychia' },
  { domain: 'Surgical / wound management', text: 'Felon: drain under a digital block through a mid-lateral (or longitudinal volar) incision; do not cross the DIP crease; avoid the fish-mouth incision; release the septa', when: (a) => type(a) === 'Felon (pulp space abscess)' && collection(a) },
  { domain: 'Surgical / wound management', text: 'Drain the collection (incision, break up loculations, send pus for culture); leave open or loosely packed', when: (a) => collection(a) && !needsTheatre(a) && !['Felon (pulp space abscess)', 'Acute paronychia'].includes(type(a)) && !herpetic(a) },
  { domain: 'Surgical / wound management', text: 'Herpetic whitlow: no incision; aciclovir if seen within 48 h; cover the finger; no contact sports or nursing duties until crusted', when: herpetic },
  { domain: 'Surgical / wound management', text: 'Chronic paronychia: keep the hands dry (gloves with cotton liners for wet work), topical steroid ± antifungal; marsupialisation if it fails', when: (a) => type(a) === 'Chronic paronychia' },
  { domain: 'Surgical / wound management', text: 'Bite wound: thorough washout and debridement, leave open (no primary closure of a hand bite)', when: anyBite },
  // Antibiotics
  { domain: 'Infection control and antimicrobials', text: 'Take pus / tissue for culture before the first dose where possible', when: (a) => (collection(a) || needsTheatre(a)) && notDone(a, INF, 'culture') },
  { domain: 'Infection control and antimicrobials', text: 'Empirical cover for Staph. aureus and streptococci; add Gram-negative and anaerobic cover for bites, diabetes, injecting drug use or a contaminated wound; MRSA cover if colonised or failing; narrow with the culture', why: 'IDSA 2014', when: (a) => !!type(a) && !herpetic(a) && type(a) !== 'Chronic paronychia' },
  { domain: 'Infection control and antimicrobials', text: 'Review the response at 24–48 h (redness edge, swelling, pain, temperature); no improvement → look for a collection and consider theatre', when: (a) => !!type(a) && !herpetic(a) },
  { domain: 'Infection control and antimicrobials', text: 'Animal bite: rabies post-exposure prophylaxis by WHO category (wound washing 15 minutes with soap and water, vaccine ± rabies immunoglobulin); report the animal', why: 'WHO rabies 2018', when: animalBite },
  { domain: 'Infection control and antimicrobials', text: 'Human bite: HIV, hepatitis B and C risk assessment; post-exposure prophylaxis if indicated; hepatitis B vaccine if not immune', when: (a) => cause(a) === 'Human bite / fight bite (punch to the mouth)' },
  { domain: 'Infection control and antimicrobials', text: 'Tetanus toxoid booster; tetanus immunoglobulin if never immunised', when: (a) => has(a, PT, 'tetanus', 'Not up to date / unknown') },
  // Investigations
  { domain: 'Investigations', kind: 'investigation', text: 'Full blood count', when: (a) => n(a, RED, 'wbc') === null || n(a, RED, 'hb') === null },
  { domain: 'Investigations', kind: 'investigation', text: 'CRP', when: (a) => n(a, RED, 'crp') === null },
  { domain: 'Investigations', kind: 'investigation', text: 'Urea, electrolytes and creatinine', when: (a) => n(a, RED, 'na') === null || n(a, RED, 'creat') === null },
  { domain: 'Investigations', kind: 'investigation', text: 'Random blood glucose (and HbA1c if diabetic or the glucose is high)', when: (a) => n(a, RED, 'rbs') === null || (diabetic(a) && n(a, PT, 'hba1c') === null) },
  { domain: 'Investigations', kind: 'investigation', text: 'Hand X-ray (gas, foreign body or tooth, bone and joint changes)', when: (a) => notDone(a, INF, 'xray') && (needsTheatre(a) || anyBite(a) || (n(a, INF, 'days') ?? 0) >= 7) },
  { domain: 'Investigations', kind: 'investigation', text: 'Ultrasound of the hand when a collection or sheath fluid is uncertain', when: (a) => notDone(a, INF, 'us') && !collection(a) && ['Cellulitis (no collection)', 'Not yet clear', 'Dorsal subcutaneous / subaponeurotic abscess'].includes(type(a)) },
  { domain: 'Investigations', kind: 'investigation', priority: 'urgent', text: 'Blood cultures before antibiotics', when: (a) => (sepsis(a) || necrotising(a)) && !has(a, INF, 'blood_cx', 'Taken') },
  { domain: 'Investigations', kind: 'investigation', text: 'Offer an HIV test (severe, recurrent or unusual infection)', when: (a) => !conds(a).includes('HIV') && (needsTheatre(a) || (n(a, INF, 'days') ?? 0) >= 14) },
  // Metabolic and comfort
  { domain: 'Comorbidity and metabolic optimisation', text: 'Glycaemic control: capillary glucose before meals and at bedtime; target 6–10 mmol/L; insulin while infected if needed', when: (a) => diabetic(a) || (n(a, RED, 'rbs') ?? 0) > 11 },
  { domain: 'Comorbidity and metabolic optimisation', text: 'Kidney disease: renally adjusted doses; avoid NSAIDs', when: ckd },
  { domain: 'Analgesia and comfort', text: 'Elevation, regular paracetamol ± NSAID, digital / regional block for drainage', when: (a) => (n(a, P, 'pain') ?? 0) >= 4 },
  // Rehabilitation and counselling
  { referrals: refer(UNIT.physio), domain: 'Rehabilitation and function', text: 'Start finger movement 24–48 h after drainage, with hand therapy; daily soaks or dressing changes until the wound closes', when: (a) => needsTheatre(a) || collection(a) },
  { domain: 'Rehabilitation and function', text: 'Child: a parent-supervised soak and dressing routine; splint until the swelling settles', when: () => age.ageYears !== null && age.ageYears < 12 },
  { domain: 'Counselling, education and consent', text: 'Consent: may need more than one operation, stiffness, tendon loss after sheath infection, and amputation of a finger in neglected or necrotising infection', when: needsTheatre },
  { domain: 'Follow-up and safety-netting', text: 'Review in 24–48 h, then until healed; return the same day if the redness passes the mark, the pain or swelling increases, or a fever starts', when: (a) => !!type(a) },
];

// ── patient handout (plain words; English, Igbo, Pidgin) ───────────────────────────────

const HAND_WORDS: Record<string, string> = {
  'Cellulitis (no collection)': 'an infection of the skin of the hand, with no pus collection',
  'Acute paronychia': 'an infection beside the nail (paronychia)',
  'Chronic paronychia': 'a long-lasting soreness and swelling beside the nail (chronic paronychia), often from wet work',
  'Felon (pulp space abscess)': 'a pus collection in the tip of the finger (felon)',
  'Herpetic whitlow': 'a virus infection of the finger (herpetic whitlow), the same virus as cold sores',
  'Flexor tenosynovitis': 'an infection inside the tunnel of the tendon that bends the finger. It can damage the tendon quickly',
  'Deep space — thenar': 'a pus collection deep in the palm near the thumb',
  'Deep space — midpalmar': 'a pus collection deep in the middle of the palm',
  'Web space (collar-button) abscess': 'a pus collection in the web between the fingers',
  'Dorsal subcutaneous / subaponeurotic abscess': 'a pus collection on the back of the hand',
  'Septic arthritis': 'an infection inside a joint of the hand',
  'Osteomyelitis': 'an infection of the bone',
  'Bite wound infection': 'an infected bite wound',
  'Necrotising fasciitis': 'a very serious, fast-spreading infection that kills tissue',
  'Not yet clear': 'a hand infection; the exact type is still being worked out',
};

export function handInfectionHandout(a: Answers, age: AgeProfile, lang: HandoutLang = 'en'): ConditionHandout | null {
  const t = type(a);
  if (!t) return null;
  const kid = age.under16;
  const sections: ConditionHandout['sections'] = [];
  const T = handoutT(lang);
  const push = (s: { title: string; lines: string[] }) => sections.push({ title: T(s.title), lines: s.lines.map(l => T(l)) });
  const about = [T(kid ? 'Your child has {what}.' : 'You have {what}.', { what: T(HAND_WORDS[t] || 'a hand infection') })];
  if (needsTheatre(a)) about.push('It needs an operation to let the pus out and wash the infection away. Sometimes more than one operation is needed.', 'Afterwards the hand can be stiff. Exercises and hand therapy help it work again.');
  push({ title: kid ? 'Your child\'s hand' : 'Your hand', lines: about });
  if (!herpetic(a)) {
    const up = [
      kid ? 'Keep your child\'s hand up in the high arm sling. This brings the swelling down.' : 'Keep your hand up in the high arm sling. This brings the swelling down.',
      'We drew a line around the edge of the redness, with the time. If the redness spreads past it, come back the same day.',
    ];
    if (ans(a, P, 'splint') && ans(a, P, 'splint') !== 'None') up.push(age.ageYears !== null && age.ageYears < 12 ? 'Keep the splint on until the swelling settles.' : 'Wear the splint as it was fitted. Do not take it off unless we tell you.');
    push({ title: 'Raise and rest the hand', lines: up });
  }
  if (needsTheatre(a) || collection(a)) push({ title: 'After the pus is let out', lines: [
    'Start moving the fingers 1 to 2 days (24 to 48 hours) after the drainage. The hand therapist will show you the exercises.',
    'Soak the hand or change the dressing every day, as shown, until the wound closes.',
    ...(age.ageYears !== null && age.ageYears < 12 ? ['A parent should do the soaks and dressings with the child.'] : []),
  ] });
  if (t === 'Acute paronychia' && !collection(a)) push({ title: 'Warm soaks', lines: ['Soak the finger in warm water as the nurse shows you.'] });
  if (t === 'Chronic paronychia') push({ title: 'Keep the hands dry', lines: [
    'Keep your hands dry. For wet work (washing, cooking), wear rubber gloves with cotton gloves inside.',
    'Use the cream we give you on the nail fold.',
  ] });
  if (herpetic(a)) push({ title: 'The virus infection', lines: [
    'This must NOT be cut open — that spreads the virus.',
    'Keep the finger covered.',
    'No contact sports, and no nursing or caring work, until the blisters have crusted over.',
  ] });
  if (!herpetic(a) && t !== 'Chronic paronychia') push({ title: 'Antibiotics', lines: [
    'Take every dose of the antibiotic until the course is finished, even when the hand looks better.',
    'Come back in 1 to 2 days (24 to 48 hours) so we can check the hand.',
  ] });
  const bite: string[] = [];
  if (animalBite(a)) bite.push('Rabies injections may be needed. Come for every injection on the days given — do not miss one.', 'Report the animal.');
  if (cause(a) === 'Human bite / fight bite (punch to the mouth)') bite.push('A human bite can pass on HIV and hepatitis. We will talk with you about blood tests and protective medicine.');
  if (bite.length) push({ title: 'After a bite', lines: bite });
  if (diabetic(a)) push({ title: 'Diabetes', lines: ['Infection spreads faster with diabetes. Keep your sugar under control and check it as the clinic shows you.'] });
  push({ title: 'Come back the same day if', lines: [
    'The redness spreads past the pen line.',
    'The pain or swelling gets worse.',
    'Fever or shivering.',
    'A red line spreading up the arm.',
    'A finger goes pale or cold.',
  ] });
  return finishHandout({ title: T(kid ? 'Your child\'s hand infection' : 'Looking after a hand infection'), sections }, lang);
}

// ── the condition ────────────────────────────────────────────────────────

export const HAND_INFECTION_DEF: ConditionReviewDef = {
  id: HAND_INFECTION_ID,
  title: 'Hand infection review',
  short: 'Hand infection',
  icon: '🖐️',
  subtitle: 'Kanavel · LRINEC · paronychia to necrotising fasciitis · bites',
  description: 'Red flags and bloods (LRINEC), the patient, the type of infection (paronychia, felon, flexor tenosynovitis, deep space, septic joint, bites, necrotising), Kanavel signs, imaging and cultures — with antibiotics, tetanus, rabies / bite prophylaxis, nutrition, hydration and DVT prophylaxis built in.',
  sections: () => sections(),
  scores: () => scores,
  flags: () => flags,
  plan: (age) => plan(age),
  confirmed: 'Content confirmed by the owner (30 Dec 2026). Suggestions only: the clinician examines, decides and signs.',
  references: [
    'Koshy JC, Bell B. Hand infections. J Hand Surg Am 2019;44(1):46–54',
    'Stevens DL et al. IDSA practice guidelines for skin and soft tissue infections (2014)',
    'Kanavel AB. Infections of the Hand (1912) — the four cardinal signs',
    'Wong CH et al. The LRINEC score. Crit Care Med 2004 — an aid, not a rule-out',
    'WHO — Rabies vaccines: WHO position paper (2018); post-exposure prophylaxis categories',
    "Green's Operative Hand Surgery, 8th edition — Acute infections of the hand",
  ],
  counselling: ['Keeping the hand raised', 'Antibiotics — finishing the course', 'Movement after drainage', 'Warning signs (the line on the skin)', 'Bites: rabies / HIV / hepatitis protection', 'Diabetes control'],
  diagnosis: (a) => {
    const side = ans(a, INF, 'side'), t = type(a);
    if (!side || !t) return null;
    const where = list(a, INF, 'where').map(w => w.toLowerCase());
    const loc = where.length ? `${where.join(', ').replace(/, ([^,]*)$/, ' and $1')}` : 'hand';
    const name = t === 'Not yet clear' ? 'hand infection (type not yet clear)' : t.replace(' (no collection)', '').replace(/^Deep space — (\w+)/, '$1 space infection').toLowerCase();
    const parts = [`${side} ${loc} — ${name}`];
    const c = cause(a);
    if (c && !c.startsWith('Unknown')) parts.push(`after ${c.toLowerCase().replace(' (punch to the mouth)', '')}`);
    const k = kanavelCount(a);
    if (k && k > 0 && t !== 'Flexor tenosynovitis') parts.push(`Kanavel ${k}/4`);
    if (collection(a) && !/abscess|Felon|paronychia/i.test(t)) parts.push('with a collection');
    if (sepsis(a)) parts.push('sepsis');
    if (diabetic(a)) parts.push('diabetes');
    const d = n(a, INF, 'days');
    if (d !== null) parts.push(`${d} day${d === 1 ? '' : 's'}`);
    return parts.join('; ');
  },
  infection: (a): InfectionKind | null => {
    if (necrotising(a)) return 'necrotising';
    if (anyBite(a)) return septicJoint(a) || sepsis(a) ? 'ssti_iv' : 'bite';
    if (herpetic(a) || type(a) === 'Chronic paronychia') return null;
    if (sepsis(a) || flexorSheath(a) || deepSpace(a) || septicJoint(a) || osteo(a)) return 'ssti_iv';
    if (type(a)) return 'ssti_oral';
    return null;
  },
  pain: (a): PainSeverity | null => { const p = n(a, P, 'pain'); return p === null ? null : p >= 7 ? 'severe' : p >= 4 ? 'moderate' : 'mild'; },
  allergies: (a) => String(ans(a, PT, 'allergies') || ''),
  comorbidityText: (a) => [diabetic(a) ? 'diabetes' : '', ckd(a) ? 'CKD' : '', conds(a).includes('Sickle cell disease') ? 'sickle cell' : ''].filter(Boolean).join(' '),
  nutrition: (a) => ({
    diabetes: diabetic(a), ckd: ckd(a), sepsis: sepsis(a) || necrotising(a),
    stress: sepsis(a) || necrotising(a) ? 'sepsis' : needsTheatre(a) ? 'infection' : 'none',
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
  nilByMouth: (a) => has(a, 'nutrition', 'intake', 'Nil by mouth / tube fed') || has(a, P, 'management', 'Theatre now — emergency debridement'),
  bleedingRisk: () => false,
  handout: (a, age, lang) => handInfectionHandout(a, age, lang),
  handoutLangs: HANDOUT_LANGS,
};
