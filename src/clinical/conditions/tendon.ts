/**
 * Tendon injury reviews — upper limb and lower limb.
 *
 * Upper limb drafted from the BSSH hand trauma standards and BOAST guidance on
 * open hand injuries, Verdan / Kleinert flexor and extensor zones, and the
 * early active motion literature (Tang; Saint John / Belfast / Manchester
 * short-splint regimens). Lower limb from the BOAST Achilles tendon rupture
 * guideline (2021), the UKSTAR trial (Costa 2020) and NICE NG89 (VTE with
 * lower-limb immobilisation). Content confirmed by the owner 30 Dec 2026.
 *
 * Both share the patient and wound sections; each has its own tendon,
 * examination and plan sections.
 */
import { ans, has, multi, n, note, num, sel, text } from '../templates/common';
import type { AgeProfile } from '../templates/paediatric';
import type { Answers, FlagRule, PlanRule, ScoreDef, TemplateSection } from '../templates/types';
import type { InfectionKind, PainSeverity } from '../prescribing/quickPacks';
import type { ConditionHandout, ConditionReviewDef, HandoutLang } from './types';
import { finishHandout, handoutT, HANDOUT_LANGS } from './handoutLanguages';
import { refer, UNIT } from './referralUnits';

export const TENDON_UL_ID = 'tendon_ul';
export const TENDON_LL_ID = 'tendon_ll';

const PT = 'tendon_pt', WND = 'tendon_wound';

const list = (a: Answers, s: string, q: string): string[] => (Array.isArray(ans(a, s, q)) ? ans(a, s, q) : []).filter((x: string) => x !== 'None');
const notDone = (a: Answers, s: string, q: string) => { const v = ans(a, s, q); return !v || v === 'Not done'; };

// ── shared sections ──────────────────────────────────────────────────────

const CONDITIONS = ['None', 'Diabetes', 'Rheumatoid / inflammatory arthritis', 'Long-term steroids', 'Fluoroquinolone (e.g. ciprofloxacin) in the last 6 months', 'Chronic kidney disease', 'Gout'];

const patientSection = (upper: boolean): TemplateSection => ({
  id: PT, title: 'The patient',
  questions: [
    ...(upper ? [sel('dominance', 'Hand dominance', ['Right-handed', 'Left-handed', 'Ambidextrous'], { required: true })] : []),
    text('occupation', 'Occupation', { required: true, placeholder: upper ? 'e.g. carpenter, tailor, student' : 'e.g. trader, footballer, farmer' }),
    sel('demand', upper ? 'Hand use' : 'Activity level', upper ? ['Heavy manual work', 'Fine / skilled hand work', 'Light / office work', 'Not working'] : ['Competitive sport', 'Recreational sport', 'Active daily life', 'Low demand']),
    multi('conditions', 'Conditions affecting tendon healing', CONDITIONS),
    num('rbs', 'Random blood glucose', 'mmol/L'),
    num('egfr', 'eGFR', 'mL/min/1.73 m²'),
    sel('smoking', 'Smoking', ['Never', 'Ex-smoker', 'Current smoker'], { redFlags: ['Current smoker'] }),
    sel('tetanus', 'Tetanus immunisation', ['Up to date (within 10 years)', 'Not up to date / unknown'], { required: true }),
    sel('anticoag', 'Anticoagulant or antiplatelet', ['None', 'Antiplatelet (aspirin / clopidogrel)', 'Anticoagulant (warfarin / DOAC / heparin)']),
    text('allergies', 'Allergies', { required: true, placeholder: 'None known, or list them (e.g. penicillin — rash)' }),
    note('meds', 'All current medicines', { required: true }),
  ],
});

const UL_MECH = ['Glass', 'Knife', 'Machete / cutlass', 'Saw / power tool', 'Crush', 'Bite or fight bite', 'Closed — sudden forced bending or straightening', 'Closed — attrition (no injury)', 'Other'];
const LL_MECH = ['Glass', 'Knife / machete', 'Motorcycle / road traffic', 'Crush', 'Bite', 'Closed — push-off or jump (sport)', 'Closed — fall / stumble', 'Closed — no injury (degenerative)', 'Other'];
export const UL_CLOSED = ['Mallet finger — tendon only', 'Mallet finger — with a bony fragment', 'Jersey finger (FDP avulsion)', 'Boutonnière (central slip)', 'Sagittal band rupture', 'Attritional rupture (e.g. EPL after a wrist fracture, rheumatoid)', 'Other'];
export const LL_CLOSED = ['Achilles tendon rupture', 'Patellar tendon rupture', 'Quadriceps tendon rupture', 'Tibialis anterior rupture', 'Tibialis posterior rupture', 'Peroneal tendon tear / dislocation', 'Other'];

const woundSection = (upper: boolean): TemplateSection => ({
  id: WND, title: 'The injury',
  questions: [
    sel('side', 'Side', ['Right', 'Left'], { required: true }),
    sel('open', 'Open or closed', ['Open wound', 'Closed injury'], { required: true }),
    sel('closed_type', 'Closed injury type', upper ? UL_CLOSED : LL_CLOSED, { showIf: { q: 'open', in: ['Closed injury'] }, required: true }),
    sel('mechanism', 'Mechanism', upper ? UL_MECH : LL_MECH, { required: true, redFlags: [upper ? 'Bite or fight bite' : 'Bite'] }),
    num('days', 'Time since injury', 'days', { required: true, hint: 'Part days as decimals: 12 hours = 0.5' }),
    sel('contamination', 'Contamination', ['Clean', 'Contaminated (soil, dirty object)', 'Heavily contaminated / devitalised tissue'], { showIf: { q: 'open', in: ['Open wound'] } }),
    sel('infected', 'Signs of infection', ['None', 'Cellulitis around the wound', 'Pus / abscess / tenosynovitis'], { redFlags: ['Pus / abscess / tenosynovitis'] }),
    num('wound_len', 'Wound length', 'cm', { showIf: { q: 'open', in: ['Open wound'] } }),
    sel('xray', upper ? 'Hand X-ray' : 'X-ray of the limb', ['Not done', 'Normal', 'Fracture', 'Foreign body (glass / metal)', ...(upper ? [] : ['Avulsion fragment / abnormal patella height'])], { redFlags: ['Foreign body (glass / metal)'] }),
  ],
});

const days = (a: Answers) => n(a, WND, 'days');
const isOpen = (a: Answers) => has(a, WND, 'open', 'Open wound');
const closedType = (a: Answers): string => (has(a, WND, 'open', 'Closed injury') ? String(ans(a, WND, 'closed_type') || '') : '');
const bite = (a: Answers) => /Bite/.test(String(ans(a, WND, 'mechanism') || ''));
const anticoagulated = (a: Answers) => has(a, PT, 'anticoag', 'Anticoagulant (warfarin / DOAC / heparin)');
const condList = (a: Answers) => list(a, PT, 'conditions');
const diabetic = (a: Answers) => condList(a).includes('Diabetes');
const ckd = (a: Answers) => condList(a).includes('Chronic kidney disease') || (n(a, PT, 'egfr') ?? 99) < 60;

function woundInfection(a: Answers, emergencyOpenFracture: boolean): InfectionKind | null {
  if (has(a, WND, 'infected', 'Pus / abscess / tenosynovitis')) return 'ssti_iv';
  if (bite(a)) return 'bite';
  if (emergencyOpenFracture || has(a, WND, 'contamination', 'Heavily contaminated / devitalised tissue')) return 'open_fracture';
  if (has(a, WND, 'infected', 'Cellulitis around the wound') || has(a, WND, 'contamination', 'Contaminated (soil, dirty object)')) return 'ssti_oral';
  return null; // clean: a single prophylactic dose at surgery (the default pack)
}

const painOf = (s: string) => (a: Answers): PainSeverity | null => { const p = n(a, s, 'pain'); return p === null ? null : p >= 7 ? 'severe' : p >= 4 ? 'moderate' : 'mild'; };

const sharedPlan = (planSection: string): PlanRule[] => [
  { domain: 'Infection control and antimicrobials', text: 'Tetanus: toxoid booster now; add tetanus immunoglobulin if never immunised and the wound is tetanus-prone', priority: 'urgent', when: (a) => isOpen(a) && has(a, PT, 'tetanus', 'Not up to date / unknown') },
  { domain: 'Infection control and antimicrobials', text: 'Clean, sharp wound: a single prophylactic dose at surgery; no course of antibiotics', why: 'BOAST open hand injuries', when: (a) => isOpen(a) && has(a, WND, 'contamination', 'Clean') && !bite(a) && has(a, WND, 'infected', 'None') },
  { domain: 'Infection control and antimicrobials', text: 'Bite: washout and debridement in theatre, leave the wound open, co-amoxiclav (penicillin allergy: doxycycline 100 mg twice daily + metronidazole 400 mg three times daily; in pregnancy or under 12 years choose with microbiology)', why: 'NICE NG184', priority: 'urgent', when: bite },
  { domain: 'Surgical / wound management', text: 'Irrigate, remove foreign material and dress the wound now; elevate; formal exploration under tourniquet in theatre — not in the emergency room', when: isOpen },
  { domain: 'Comorbidity and metabolic optimisation', text: 'Stop smoking — it slows tendon and wound healing', when: (a) => has(a, PT, 'smoking', 'Current smoker') },
  { domain: 'Comorbidity and metabolic optimisation', text: 'Glycaemic control around surgery: capillary glucose before meals; target 6–10 mmol/L', when: diabetic },
  { domain: 'Comorbidity and metabolic optimisation', text: 'Already anticoagulated: plan peri-operative bridging / holding with the anaesthetist; no additional LMWH', when: anticoagulated },
  { domain: 'Investigations', kind: 'investigation', text: 'Random blood glucose', when: (a) => diabetic(a) && n(a, PT, 'rbs') === null },
  { domain: 'Analgesia and comfort', text: 'Elevation, regular paracetamol, an NSAID if not contraindicated, and a regional block for surgery', when: (a) => (n(a, planSection, 'pain') ?? 0) >= 4 },
];

const sharedFlags: FlagRule[] = [
  { severity: 'warning', text: 'Tetanus not up to date — give a booster (and immunoglobulin if never immunised)', when: (a) => isOpen(a) && has(a, PT, 'tetanus', 'Not up to date / unknown') },
  { severity: 'warning', text: 'Glass or a foreign body — X-ray before exploration', when: (a) => (has(a, WND, 'mechanism', 'Glass') && notDone(a, WND, 'xray')) || has(a, WND, 'xray', 'Foreign body (glass / metal)') },
  { severity: 'urgent', text: 'Infected tendon injury (pus, abscess or tenosynovitis) — washout in theatre today, IV antibiotics', when: (a) => has(a, WND, 'infected', 'Pus / abscess / tenosynovitis') },
];

// ── upper limb ───────────────────────────────────────────────────────────

const UL_RED = 'tu_red', UL_T = 'tu_tendon', UL_NV = 'tu_nv', UL_P = 'tu_plan';

export const UL_EMERGENCY = [
  'Uncontrolled bleeding', 'Pale, cold or no capillary refill in a digit or the hand', 'High-pressure injection injury',
  'Open fracture or open joint', 'Compartment syndrome signs (hand / forearm)', 'Amputation or near-amputation',
];
const DIGITS = ['Thumb', 'Index', 'Middle', 'Ring', 'Little', 'Wrist / forearm only'];
export const FLEXOR_ZONES = [
  'Zone I — distal to the FDS insertion (FDP only)', 'Zone II — A1 pulley to the FDS insertion', 'Zone III — palm', 'Zone IV — carpal tunnel', 'Zone V — wrist and forearm',
  'Thumb T I — distal to the IP joint', 'Thumb T II — A1 pulley to the IP joint', 'Thumb T III — thenar eminence',
];
export const EXTENSOR_ZONES = [
  'Zone I — DIP joint', 'Zone II — middle phalanx', 'Zone III — PIP joint (central slip)', 'Zone IV — proximal phalanx', 'Zone V — MCP joint',
  'Zone VI — dorsum of the hand', 'Zone VII — extensor retinaculum', 'Zone VIII — distal forearm', 'Thumb T I–T II', 'Thumb T III–T V',
];

const ulSections = (): TemplateSection[] => [
  {
    id: UL_RED, title: 'Red flags — check first',
    subtitle: 'Any of these: same-day senior hand / plastic surgical review.',
    questions: [multi('emergency', 'Limb- or digit-threatening findings', ['None', ...UL_EMERGENCY], { required: true, redFlags: UL_EMERGENCY })],
  },
  patientSection(true),
  woundSection(true),
  {
    id: UL_T, title: 'Tendons injured',
    subtitle: 'Zone by where the tendon is cut with the finger straight — it may lie elsewhere when the finger was flexed.',
    questions: [
      sel('system', 'Tendons', ['Flexor', 'Extensor', 'Both'], { required: true }),
      multi('digits', 'Digits', DIGITS, { required: true }),
      sel('flexor_zone', 'Flexor zone (worst)', FLEXOR_ZONES, { showIf: { q: 'system', in: ['Flexor', 'Both'] }, required: true, redFlags: [FLEXOR_ZONES[1], FLEXOR_ZONES[6]] }),
      multi('flexors', 'Flexors cut', ['FDP', 'FDS', 'FPL', 'FCR', 'FCU', 'Palmaris longus'], { showIf: { q: 'system', in: ['Flexor', 'Both'] } }),
      sel('extensor_zone', 'Extensor zone (worst)', EXTENSOR_ZONES, { showIf: { q: 'system', in: ['Extensor', 'Both'] }, required: true }),
      sel('extent', 'Extent', ['Complete', 'Partial — under 50%', 'Partial — 50% or more', 'Not sure — explore'], { required: true }),
      sel('cascade', 'Finger cascade at rest', ['Normal', 'Disturbed — a finger lies straight'], { showIf: { q: 'system', in: ['Flexor', 'Both'] } }),
      sel('fdp', 'FDP test (flex the DIP with the PIP held)', ['Intact', 'Absent', 'Weak or painful (? partial)', 'Not tested'], { showIf: { q: 'system', in: ['Flexor', 'Both'] } }),
      sel('fds', 'FDS test (flex the PIP with the other fingers held straight)', ['Intact', 'Absent', 'Weak or painful (? partial)', 'Not tested'], { showIf: { q: 'system', in: ['Flexor', 'Both'] } }),
      sel('ext_lag', 'Extension', ['Full', 'Extension lag', 'Cannot extend'], { showIf: { q: 'system', in: ['Extensor', 'Both'] } }),
      sel('elson', 'Elson test (central slip)', ['Normal', 'Positive — central slip torn', 'Not tested'], { showIf: { q: 'system', in: ['Extensor', 'Both'] } }),
    ],
  },
  {
    id: UL_NV, title: 'Nerves and circulation',
    questions: [
      multi('sensation', 'Sensation', ['Normal', 'Reduced on one side of a digit (? digital nerve)', 'Median territory', 'Ulnar territory', 'Radial territory'], { required: true, redFlags: ['Median territory', 'Ulnar territory'] }),
      multi('motor', 'Motor', ['Normal', 'Thenar weakness (median)', 'Weak finger abduction / clawing (ulnar)', 'Wrist or finger drop (radial / PIN)']),
      sel('crt', 'Capillary refill', ['Under 2 s in every digit', 'Delayed in a digit', 'Absent in a digit'], { required: true, redFlags: ['Absent in a digit'] }),
    ],
  },
  {
    id: UL_P, title: 'Plan and pain',
    questions: [
      sel('timing', 'Repair', ['Next trauma list (within 24–72 h)', 'Delayed primary repair (within 2–3 weeks)', 'Late — reconstruction (graft / transfer)', 'Non-operative — splint'], { required: true }),
      sel('therapy', 'Hand therapy', ['Referred', 'Not yet referred', 'Not available — therapy by the surgical team']),
      num('pain', 'Pain', '/10'),
    ],
  },
];

const ulEmergency = (a: Answers) => list(a, UL_RED, 'emergency');
const ulFlexor = (a: Answers) => ['Flexor', 'Both'].includes(ans(a, UL_T, 'system'));
const ulExtensor = (a: Answers) => ['Extensor', 'Both'].includes(ans(a, UL_T, 'system'));
const flexZone = (a: Answers): string => (ulFlexor(a) ? String(ans(a, UL_T, 'flexor_zone') || '') : '');
const extZone = (a: Answers): string => (ulExtensor(a) ? String(ans(a, UL_T, 'extensor_zone') || '') : '');
const ulDigits = (a: Answers) => list(a, UL_T, 'digits');
const ulNerve = (a: Answers) => list(a, UL_NV, 'sensation').some(s => s !== 'Normal') || list(a, UL_NV, 'motor').some(s => s !== 'Normal');
const partialSmall = (a: Answers) => has(a, UL_T, 'extent', 'Partial — under 50%');
const ulOperative = (a: Answers) => !has(a, UL_P, 'timing', 'Non-operative — splint');
const fightBite = (a: Answers) => bite(a) && /Zone V/.test(extZone(a));
const zoneShort = (z: string) => z.split(' — ')[0];

/** Days since injury against the repair window. */
const ulTimingScore: ScoreDef = {
  id: 'tendon_timing', label: 'Repair window', reference: 'BSSH hand trauma standards; flexor tendons retract and shorten after 3–4 weeks (Tang 2007)',
  compute: (a) => {
    const d = days(a);
    if (d === null || (!isOpen(a) && !closedType(a))) return null;
    if (d <= 3) return { value: `${d} d`, band: 'primary repair window', tone: 'ok' };
    if (d <= 21) return { value: `${d} d`, band: 'delayed primary — repair soon', tone: 'warn' };
    return { value: `${d} d`, band: 'late — likely retracted; plan reconstruction', tone: 'danger' };
  },
};

const ulScores: ScoreDef[] = [
  {
    id: 'tendon_zone', label: 'Zone', reference: 'Verdan / Kleinert flexor zones; Kleinert–Verdan extensor zones (IFSSH)',
    compute: (a) => {
      const f = flexZone(a), e = extZone(a);
      if (!f && !e) return closedType(a) ? { value: closedType(a).split(' — ')[0].split(' (')[0], band: 'closed injury', tone: 'info' } : null;
      const parts = [f && `Flexor ${zoneShort(f)}`, e && `Extensor ${zoneShort(e)}`].filter(Boolean).join(' · ');
      const z2 = /Zone II —|Thumb T II/.test(f);
      return { value: parts, band: z2 ? 'zone II — specialist hand surgeon' : 'tendon injury', tone: z2 ? 'warn' : 'info' };
    },
  },
  ulTimingScore,
];

const ulFlags: FlagRule[] = [
  { severity: 'urgent', text: 'Ischaemic digit or hand — vascular repair or revascularisation now (theatre today)', when: (a) => has(a, UL_NV, 'crt', 'Absent in a digit') || ulEmergency(a).some(e => /Pale, cold/.test(e)) },
  { severity: 'urgent', text: 'High-pressure injection injury — surgical emergency: decompression and debridement today, whatever the small entry wound looks like', when: (a) => ulEmergency(a).includes('High-pressure injection injury') },
  { severity: 'urgent', text: 'Fight bite over the knuckle — assume the MCP joint is open: washout in theatre, IV antibiotics', when: fightBite },
  { severity: 'urgent', text: 'Open fracture / joint, compartment syndrome or amputation — senior hand surgeon today', when: (a) => ulEmergency(a).some(e => /Open fracture|Compartment|Amputation/.test(e)) },
  { severity: 'warning', text: 'Zone II flexor injury — repair by an experienced hand surgeon; hand therapy from day 3–5', when: (a) => /Zone II —|Thumb T II/.test(flexZone(a)) },
  { severity: 'warning', text: 'Nerve injury as well — repair the nerve (microsurgery) at the same operation', when: ulNerve },
  { severity: 'warning', text: 'Jersey finger — repair within 7–10 days before the FDP retracts and shortens', when: (a) => closedType(a) === 'Jersey finger (FDP avulsion)' },
  { severity: 'warning', text: 'More than 3 weeks since injury — the tendon has likely retracted: plan a staged reconstruction (graft / transfer)', when: (a) => (days(a) ?? 0) > 21 && ulFlexor(a) && isOpen(a) },
  ...sharedFlags,
];

const ulPlan = (age: AgeProfile): PlanRule[] => [
  // Surgery
  { domain: 'Surgical / wound management', priority: 'urgent', text: 'Theatre today for the threatened digit / hand: revascularise, then fix bone, tendon and nerve', when: (a) => has(a, UL_NV, 'crt', 'Absent in a digit') || ulEmergency(a).some(e => /Pale, cold|Amputation|Compartment|High-pressure/.test(e)) },
  { domain: 'Surgical / wound management', text: (a) => `Primary flexor tendon repair${/Zone II —|Thumb T II/.test(flexZone(a)) ? ' (zone II)' : ''}: 4–6-strand core suture with an epitendinous suture; repair FDS and FDP where both glide, vent the A2 / A4 pulley if needed; check gliding before closure`, why: 'Tang 2007; BSSH',
    when: (a) => ulFlexor(a) && !partialSmall(a) && ulOperative(a) && !has(a, UL_P, 'timing', 'Late — reconstruction (graft / transfer)') && !((days(a) ?? 0) > 21 && isOpen(a)) },
  { domain: 'Surgical / wound management', text: 'Partial tear under 50%: trim the frayed edge, no core repair; protect as for a repair', when: (a) => partialSmall(a) },
  { domain: 'Surgical / wound management', text: 'Late presentation: staged flexor reconstruction (silicone rod, then tendon graft) or tendon transfer / fusion — discuss options', when: (a) => has(a, UL_P, 'timing', 'Late — reconstruction (graft / transfer)') || ((days(a) ?? 0) > 21 && ulFlexor(a) && isOpen(a)) },
  { domain: 'Surgical / wound management', text: 'Repair the open extensor tendon (zones III–VIII); zone I–II: repair or splint', when: (a) => ulExtensor(a) && isOpen(a) && !partialSmall(a) },
  { domain: 'Surgical / wound management', text: 'Repair cut digital nerves (and the artery if the digit is poorly perfused) at the same operation, under magnification', when: ulNerve },
  { domain: 'Surgical / wound management', text: 'Jersey finger: reinsert the FDP to the distal phalanx (pull-out suture or anchor) — early', when: (a) => closedType(a) === 'Jersey finger (FDP avulsion)' },
  // Closed extensor injuries
  { domain: 'Rehabilitation and function', text: 'Mallet finger: DIP extension splint worn continuously for 6 weeks (PIP free; keep the DIP straight even when changing the splint), then 2 weeks at night', why: 'BSSH',
    when: (a) => closedType(a) === 'Mallet finger — tendon only' || (closedType(a) === 'Mallet finger — with a bony fragment' && !has(a, WND, 'xray', 'Not done')) },
  { domain: 'Investigations', kind: 'investigation', text: 'Lateral X-ray of the finger — a fragment over one-third of the joint or a subluxed joint needs a surgical opinion', when: (a) => /Mallet/.test(closedType(a)) && notDone(a, WND, 'xray') },
  { domain: 'Rehabilitation and function', text: 'Boutonnière (closed central slip): PIP extension splint for 6 weeks with active DIP flexion exercises', when: (a) => closedType(a) === 'Boutonnière (central slip)' },
  { domain: 'Rehabilitation and function', text: 'Sagittal band rupture: relative-motion (yoke) splint for 6 weeks', when: (a) => closedType(a) === 'Sagittal band rupture' },
  { domain: 'Surgical / wound management', text: 'Attritional rupture: tendon transfer (e.g. EIP to EPL) or graft; treat the cause (bony spur, synovitis)', when: (a) => /Attritional/.test(closedType(a)) },
  // Rehabilitation
  { domain: 'Rehabilitation and function', text: 'Flexor repair — early active motion: dorsal blocking splint (wrist neutral to slight extension, MCPs flexed, fingers straight), active flexion from day 3–5 with the hand therapist; splint 6 weeks; light use at 6–8 weeks; no heavy grip until 12 weeks', why: 'Early active motion regimens (Saint John, Manchester short splint)',
    when: (a) => ulFlexor(a) && ulOperative(a) && (age.ageYears === null || age.ageYears >= 10) },
  { domain: 'Rehabilitation and function', text: 'Extensor repair zones IV–VII: relative-motion extension splint with early active motion; zones I–III: splint the joint straight for 6 weeks', when: (a) => ulExtensor(a) && isOpen(a) },
  { domain: 'Rehabilitation and function', text: 'Young child: protect the repair in a cast for about 4 weeks (an early active motion programme needs cooperation)', when: (a) => age.ageYears !== null && age.ageYears < 10 && (ulFlexor(a) || ulExtensor(a)) },
  { referrals: refer(UNIT.physio, 'urgent'), domain: 'Rehabilitation and function', text: 'Hand therapy referral so the first session is on day 3–5', when: (a) => !has(a, UL_P, 'therapy', 'Referred') && (ulFlexor(a) || ulExtensor(a) || !!closedType(a)) },
  { domain: 'Rehabilitation and function', text: 'High arm sling and elevation for the first days; move the shoulder and elbow', when: (a) => ulFlexor(a) || ulExtensor(a) },
  // Investigations
  { domain: 'Investigations', kind: 'investigation', text: 'Hand X-ray (fracture, glass or metal)', when: (a) => isOpen(a) && notDone(a, WND, 'xray') && !/Mallet/.test(closedType(a)) },
  { domain: 'Investigations', kind: 'investigation', text: 'Ultrasound of the tendon when a closed or partial injury is uncertain', when: (a) => has(a, UL_T, 'extent', 'Not sure — explore') && !isOpen(a) },
  // Counselling and follow-up
  { domain: 'Counselling, education and consent', text: 'Consent: re-rupture (about 1 in 20), adhesions needing tenolysis at 3–6 months, stiffness, nerve symptoms, infection, CRPS; the result depends on following the therapy programme', when: (a) => ulOperative(a) && (ulFlexor(a) || ulExtensor(a)) },
  { domain: 'Counselling, education and consent', text: (a) => `Return to work: light duties at 6–8 weeks, heavy manual work at about 12 weeks${has(a, PT, 'demand', 'Heavy manual work') ? ' — plan time off with the employer' : ''}`, when: (a) => ulFlexor(a) || ulExtensor(a) },
  { domain: 'Follow-up and safety-netting', text: 'Wound check at 5–7 days, sutures out at 10–14 days; clinic with the therapist at 3, 6 and 12 weeks', when: (a) => ulFlexor(a) || ulExtensor(a) || !!closedType(a) },
  { domain: 'Follow-up and safety-netting', text: 'Return now for a sudden loss of finger movement (re-rupture), fever, spreading redness or increasing pain', when: (a) => ulFlexor(a) || ulExtensor(a) },
  ...sharedPlan(UL_P),
];

// ── patient handouts (plain words; English, Igbo, Pidgin) ──────────────────────────────

/** "You" for an adult; "your child" for a parent or carer of a child under 16. */
const words = (age: AgeProfile) => (age.under16
  ? { you: 'your child', You: 'Your child', your: 'your child\'s', Your: 'Your child\'s', kid: true }
  : { you: 'you', You: 'You', your: 'your', Your: 'Your', kid: false });

export function tendonUlHandout(a: Answers, age: AgeProfile, lang: HandoutLang = 'en'): ConditionHandout | null {
  const side = ans(a, WND, 'side');
  const ct = closedType(a);
  if (!side || (!ct && !ans(a, UL_T, 'system'))) return null;
  const w = words(age);
  const repaired = ulFlexor(a) || ulExtensor(a);
  const youngChild = age.ageYears !== null && age.ageYears < 10;
  const fingers = ulDigits(a).filter(d => !/Wrist/.test(d)).map(d => d.toLowerCase());
  const sections: ConditionHandout['sections'] = [];
  const T = handoutT(lang);
  const push = (s: { title: string; lines: string[] }) => sections.push({ title: T(s.title), lines: s.lines.map(l => T(l)) });

  const fw = fingers.map(f => T(f));
  const where = !fw.length ? T('hand') : fw.length === 1 ? (fingers[0] !== 'thumb' ? T('{f} finger', { f: fw[0] }) : fw[0]) : T('{list} and {last}', { list: fw.slice(0, -1).join(', '), last: fw[fw.length - 1] });
  const what = /Mallet/.test(ct) ? 'the tendon that straightens the tip of the finger has torn (a mallet finger)'
    : ct === 'Jersey finger (FDP avulsion)' ? 'the tendon that bends the tip of the finger has pulled off the bone (a jersey finger)'
      : ct === 'Boutonnière (central slip)' ? 'the tendon over the middle joint of the finger has torn (a boutonnière injury)'
        : ct === 'Sagittal band rupture' ? 'the band that holds the tendon over the knuckle has torn'
          : /Attritional/.test(ct) ? 'a tendon has worn through and snapped'
            : ct ? 'a tendon has been injured'
              : T(ulFlexor(a) && ulExtensor(a) ? 'tendons that bend and straighten the {where} were cut' : ulFlexor(a) ? 'a tendon that bends the {where} was cut' : 'a tendon that straightens the {where} was cut', { where });
  push({ title: w.kid ? 'Your child\'s injury' : 'Your injury', lines: [
    T(side === 'Left' ? 'In the left hand, {what}.' : 'In the right hand, {what}.', { what: T(what) }),
    ...(ulNerve(a) ? ['A nerve was also hurt, so part of the finger may feel numb. The nerve is repaired at the same operation and recovers slowly.'] : []),
    'Tendons heal slowly. The repair is weak for the first weeks, so it must be protected.',
  ] });

  // The splint, cast or programme — only what the review's plan says.
  const splint: string[] = [];
  if (ct === 'Mallet finger — tendon only' || (ct === 'Mallet finger — with a bony fragment' && !has(a, WND, 'xray', 'Not done'))) splint.push(
    'Wear the finger splint day and night for 6 weeks. The middle joint stays free to bend.',
    'Keep the tip of the finger straight at all times — even when the splint is taken off to clean it.',
    'After 6 weeks, wear the splint at night only for 2 more weeks.',
  );
  else if (/Mallet/.test(ct)) splint.push('An X-ray of the finger is needed first, to decide between a splint and an operation.');
  if (ct === 'Boutonnière (central slip)') splint.push('Wear the splint that keeps the middle joint straight for 6 weeks.', 'Bend the tip of the finger often, as the therapist shows you.');
  if (ct === 'Sagittal band rupture') splint.push('Wear the special (yoke) splint for 6 weeks.');
  if (repaired && youngChild) splint.push('After the operation the hand is kept in a cast for about 4 weeks to protect the repair. Keep the cast on until the clinic takes it off.');
  else if (ulFlexor(a) && ulOperative(a)) splint.push(
    w.kid ? 'After the operation your child wears a splint on the back of the hand and wrist for 6 weeks — day and night.' : 'After the operation you wear a splint on the back of the hand and wrist for 6 weeks — day and night.',
    'Gentle exercises start 3 to 5 days after the operation with the hand therapist. Do them exactly as shown — no more, no less.',
    'From 6 to 8 weeks: light use of the hand only.',
    'No heavy gripping or lifting until 12 weeks.',
  );
  if (!youngChild && ulExtensor(a) && isOpen(a)) splint.push(/Zone (IV|V|VI|VII) —/.test(extZone(a))
    ? (w.kid ? 'Your child wears a small splint that lets the fingers move a little, and gentle exercises start early as the therapist shows.' : 'You wear a small splint that lets the fingers move a little, and gentle exercises start early as the therapist shows.')
    : (w.kid ? 'Your child wears a splint that keeps the injured joint straight for 6 weeks.' : 'You wear a splint that keeps the injured joint straight for 6 weeks.'));
  if (has(a, UL_P, 'timing', 'Late — reconstruction (graft / transfer)') || ((days(a) ?? 0) > 21 && ulFlexor(a) && isOpen(a))) splint.push('Because the injury is more than a few weeks old, the tendon may need rebuilding (a graft or transfer). The surgeon will explain the options.');
  if (splint.length) push({ title: youngChild && repaired ? 'The cast' : 'The splint and the exercises', lines: splint });

  if (repaired || ct) push({ title: 'Look after the hand', lines: [
    ...(repaired ? ['Keep the hand raised (in the high sling) for the first few days to keep the swelling down.', 'Move the shoulder and elbow every day so they do not get stiff.'] : []),
    ...(repaired || isOpen(a) ? ['Wound check at 5 to 7 days; stitches out at 10 to 14 days.'] : []),
    ...(has(a, UL_P, 'therapy', 'Not available — therapy by the surgical team') ? ['The surgical team will teach the exercises.'] : ['Go to every hand therapy session — the result depends on the exercises.']),
    ...(has(a, PT, 'smoking', 'Current smoker') ? ['Stop smoking — it slows the healing of the tendon and the wound.'] : []),
    ...(diabetic(a) ? ['Keep the blood sugar under control — take the diabetes medicines every day.'] : []),
  ] });

  push({ title: 'Do not', lines: [
    'Do not take the splint off yourself, except as the therapist has shown you.',
    'Do not grip, lift, carry or push with this hand until the clinic says so.',
  ] });

  if (repaired) push({ title: w.kid ? 'School and play' : 'Work', lines: w.kid
    ? ['Ask the clinic when your child can go back to sport and rough play.']
    : [
      'Light work: usually from 6 to 8 weeks.',
      has(a, PT, 'demand', 'Heavy manual work') ? 'Heavy work with the hands: usually from about 12 weeks — plan the time off with your employer now.' : 'Heavy work with the hands: usually from about 12 weeks.',
    ] });

  if (repaired || ct) push({ title: 'Your clinic visits', lines: [
    'Clinic with the hand therapist at 3, 6 and 12 weeks.',
    ...(repaired && ulOperative(a) ? ['Some people need a small second operation later to free a stiff tendon.'] : []),
  ] });

  push({ title: 'Come back the same day if', lines: [
    w.kid ? 'Your child suddenly cannot bend or straighten the finger any more (the repair may have snapped).' : 'You suddenly cannot bend or straighten the finger any more (the repair may have snapped).',
    'Fever, or redness spreading from the wound.',
    'Pain getting worse instead of better.',
    'The finger turns pale, blue or cold, or the cast or splint feels too tight.',
  ] });
  return finishHandout({ title: T(w.kid ? 'Looking after your child\'s hand tendon injury' : 'Looking after your hand tendon injury'), sections }, lang);
}

export const TENDON_UL_DEF: ConditionReviewDef = {
  id: TENDON_UL_ID,
  title: 'Tendon injury review — upper limb',
  short: 'Tendon injury (upper limb)',
  icon: '✋',
  subtitle: 'BSSH · flexor / extensor zones · early active motion',
  description: 'Mechanism and wound, flexor and extensor zones, FDP / FDS and extensor tests, closed injuries (mallet, jersey, boutonnière), nerves and circulation, repair timing and hand therapy — with antibiotics, tetanus, nutrition, hydration and DVT prophylaxis built in.',
  sections: () => ulSections(),
  scores: () => ulScores,
  flags: () => ulFlags,
  plan: (age) => ulPlan(age),
  confirmed: 'Content confirmed by the owner (30 Dec 2026). Suggestions only: the clinician examines, decides and signs.',
  references: [
    'BSSH — Standards of care in hand trauma (2021); BOAST — Management of open hand injuries',
    'Tang JB. Indications, methods, postoperative motion and outcome evaluation of primary flexor tendon repairs in zone 2. J Hand Surg Eur 2007',
    'IFSSH flexor and extensor tendon zones (Verdan, Kleinert)',
    'Early active motion after flexor repair — Saint John protocol (Higgins 2018); Manchester short splint (Peck 2014)',
    'Relative motion extension splinting for zone IV–VII extensor repairs (Hirth 2016)',
    'Mallet finger — 6 weeks continuous extension splinting (BSSH patient guidance; Handoll Cochrane review)',
  ],
  counselling: ['Keeping the splint on and the therapy programme', 'What a re-rupture feels like', 'Wound care and elevation', 'Stopping smoking', 'Return to work and driving', 'Possible further surgery (tenolysis)'],
  diagnosis: (a) => {
    const side = ans(a, WND, 'side');
    if (!side) return null;
    const ct = closedType(a);
    if (ct) return `${side} ${ulDigits(a).filter(d => !/Wrist/.test(d)).map(d => d.toLowerCase()).join(' and ') || 'hand'} — ${ct.toLowerCase()}`;
    const sys = ans(a, UL_T, 'system');
    if (!sys) return null;
    const digits = ulDigits(a).map(d => d.toLowerCase());
    const where = digits.length ? `${digits.join(', ').replace(/, ([^,]*)$/, ' and $1')}${digits.some(d => /wrist/.test(d)) ? '' : digits.length > 1 ? ' fingers' : ' finger'}` : 'hand';
    const extent = ans(a, UL_T, 'extent');
    const parts = [`${side} ${where.replace('thumb finger', 'thumb')} ${sys === 'Both' ? 'flexor and extensor' : String(sys).toLowerCase()} tendon injury`];
    const z = [flexZone(a) && `flexor ${zoneShort(flexZone(a)).toLowerCase()}`, extZone(a) && `extensor ${zoneShort(extZone(a)).toLowerCase()}`].filter(Boolean).join(', ');
    if (z) parts[0] += `, ${z}`;
    const fl = list(a, UL_T, 'flexors');
    if (fl.length) parts.push(fl.join(' + '));
    if (extent && extent !== 'Not sure — explore') parts.push(String(extent).toLowerCase());
    if (ulNerve(a)) parts.push('with nerve injury');
    if (has(a, UL_NV, 'crt', 'Absent in a digit')) parts.push('ischaemic digit');
    const d = days(a);
    if (d !== null) parts.push(d < 1 ? `${Math.round(d * 24)} h old` : `${d} days old`);
    const dom = ans(a, PT, 'dominance');
    if (dom && dom !== 'Ambidextrous') parts.push(`${dom.toLowerCase()}${(dom === 'Right-handed') === (side === 'Right') ? ' (dominant hand)' : ''}`);
    return parts.join('; ');
  },
  infection: (a) => woundInfection(a, ulEmergency(a).includes('Open fracture or open joint')),
  pain: painOf(UL_P),
  allergies: (a) => String(ans(a, PT, 'allergies') || ''),
  comorbidityText: (a) => [diabetic(a) ? 'diabetes' : '', ckd(a) ? 'CKD' : ''].filter(Boolean).join(' '),
  nutrition: (a) => ({ diabetes: diabetic(a), ckd: ckd(a), stress: has(a, WND, 'infected', 'Pus / abscess / tenosynovitis') ? 'infection' : ulOperative(a) ? 'minor_surgery' : 'none', mobility: 'ambulatory' }),
  nilByMouth: (a) => has(a, 'nutrition', 'intake', 'Nil by mouth / tube fed'),
  bleedingRisk: (a) => anticoagulated(a) || ulEmergency(a).includes('Uncontrolled bleeding'),
  handout: (a, age, lang) => tendonUlHandout(a, age, lang),
  handoutLangs: HANDOUT_LANGS,
};

// ── lower limb ───────────────────────────────────────────────────────────

const LL_RED = 'tl_red', LL_T = 'tl_tendon', LL_P = 'tl_plan';

export const LL_EMERGENCY = [
  'Uncontrolled bleeding', 'Cold, pale foot or absent pulses', 'Compartment syndrome signs (leg)', 'Open fracture or open joint',
];
export const LL_TENDONS = [
  'Achilles', 'Tibialis anterior', 'Extensor hallucis longus', 'Extensor digitorum longus', 'Tibialis posterior', 'Peroneal tendons',
  'Flexor hallucis longus / toe flexors', 'Patellar tendon', 'Quadriceps tendon', 'Hamstring',
];
export const IMMOBILISATION = ['Not immobilised', 'Below-knee cast', 'Boot with heel wedges (equinus)', 'Knee brace locked straight', 'Backslab'];

const llSections = (): TemplateSection[] => [
  {
    id: LL_RED, title: 'Red flags — check first',
    subtitle: 'Any of these: same-day senior review.',
    questions: [multi('emergency', 'Limb-threatening findings', ['None', ...LL_EMERGENCY], { required: true, redFlags: LL_EMERGENCY })],
  },
  patientSection(false),
  woundSection(false),
  {
    id: LL_T, title: 'Tendons injured and examination',
    questions: [
      multi('tendons', 'Tendons', LL_TENDONS, { required: true }),
      sel('extent', 'Extent', ['Complete', 'Partial — under 50%', 'Partial — 50% or more', 'Not sure'], { required: true }),
      sel('achilles_level', 'Achilles — level', ['Mid-substance (2–6 cm above the insertion)', 'Insertional / bony avulsion', 'Musculotendinous junction'], { showIf: { q: 'tendons', in: ['Achilles'] } }),
      sel('thompson', 'Simmonds–Thompson calf squeeze', ['Normal — the foot plantarflexes', 'Positive — no plantarflexion', 'Not tested'], { showIf: { q: 'tendons', in: ['Achilles'] } }),
      sel('gap', 'Palpable gap', ['No', 'Yes'], { showIf: { q: 'tendons', in: ['Achilles', 'Patellar tendon', 'Quadriceps tendon'] } }),
      sel('matles', 'Matles test (prone, knees bent — resting foot angle)', ['Normal — foot plantarflexed', 'Positive — foot falls to neutral / dorsiflexion', 'Not tested'], { showIf: { q: 'tendons', in: ['Achilles'] } }),
      sel('slr', 'Straight-leg raise', ['Can straight-leg raise', 'Cannot straight-leg raise'], { showIf: { q: 'tendons', in: ['Patellar tendon', 'Quadriceps tendon'] }, redFlags: ['Cannot straight-leg raise'] }),
      num('df_power', 'Ankle dorsiflexion power (MRC)', '/5'),
      multi('sensation', 'Sensation', ['Normal', 'Sural (lateral foot)', 'Superficial peroneal (dorsum of the foot)', 'Deep peroneal (first web space)', 'Tibial (sole)'], { required: true }),
      sel('pulses', 'Foot pulses', ['Dorsalis pedis and posterior tibial palpable', 'Reduced', 'Absent'], { required: true, redFlags: ['Absent'] }),
      sel('us', 'Ultrasound of the tendon', ['Not done', 'Complete rupture', 'Partial tear', 'Intact'], {}),
      num('us_gap', 'Gap on ultrasound with the foot in equinus', 'cm', { showIf: { q: 'us', in: ['Complete rupture'] } }),
    ],
  },
  {
    id: LL_P, title: 'Plan, immobilisation and pain',
    questions: [
      sel('management', 'Management', ['Operative repair', 'Non-operative — functional rehabilitation in a boot', 'Non-operative — cast', 'Undecided — discussing with the patient'], { required: true }),
      sel('immobilised', 'Immobilisation now', IMMOBILISATION, { required: true }),
      sel('wb', 'Weight-bearing', ['Full / as tolerated in the device', 'Partial', 'Non-weight-bearing']),
      num('pain', 'Pain', '/10'),
    ],
  },
];

const llEmergency = (a: Answers) => list(a, LL_RED, 'emergency');
const llTendons = (a: Answers) => list(a, LL_T, 'tendons');
const tendon = (a: Answers, t: string) => llTendons(a).includes(t) || (t === 'Achilles' && closedType(a) === 'Achilles tendon rupture')
  || (t === 'Patellar tendon' && closedType(a) === 'Patellar tendon rupture') || (t === 'Quadriceps tendon' && closedType(a) === 'Quadriceps tendon rupture');
const achilles = (a: Answers) => tendon(a, 'Achilles');
const extMech = (a: Answers) => tendon(a, 'Patellar tendon') || tendon(a, 'Quadriceps tendon');
const closedAchilles = (a: Answers) => achilles(a) && !isOpen(a);
const llImmobilised = (a: Answers) => { const i = ans(a, LL_P, 'immobilised'); return !!i && i !== 'Not immobilised'; };
const fluoroSteroid = (a: Answers) => condList(a).some(c => /Fluoroquinolone|steroids/.test(c));

const llScores: ScoreDef[] = [
  {
    id: 'tendon_ll', label: 'Tendon', reference: 'BOAST Achilles tendon rupture (2021)',
    compute: (a) => {
      const ts = llTendons(a);
      const name = ts.length ? ts.join(' + ') : closedType(a);
      if (!name) return null;
      const t = has(a, LL_T, 'thompson', 'Positive — no plantarflexion') ? 'Thompson positive' : has(a, LL_T, 'slr', 'Cannot straight-leg raise') ? 'extensor mechanism disrupted' : isOpen(a) ? 'open' : 'closed';
      return { value: name, band: t, tone: extMech(a) && has(a, LL_T, 'slr', 'Cannot straight-leg raise') ? 'warn' : 'info' };
    },
  },
  {
    id: 'tendon_timing', label: 'Since injury', reference: 'BOAST Achilles 2021 (presentation over 2 weeks changes the options)',
    compute: (a) => {
      const d = days(a);
      if (d === null) return null;
      if (d <= 14) return { value: `${d} d`, band: 'acute', tone: 'ok' };
      if (d <= 42) return { value: `${d} d`, band: 'delayed — discuss options', tone: 'warn' };
      return { value: `${d} d`, band: 'chronic — reconstruction likely', tone: 'danger' };
    },
  },
];

const llFlags: FlagRule[] = [
  { severity: 'urgent', text: 'Cold, pale foot or absent pulses — vascular injury until proved otherwise; vascular surgeon today', when: (a) => llEmergency(a).includes('Cold, pale foot or absent pulses') || has(a, LL_T, 'pulses', 'Absent') },
  { severity: 'urgent', text: 'Compartment syndrome signs — fasciotomy decision now', when: (a) => llEmergency(a).includes('Compartment syndrome signs (leg)') },
  { severity: 'warning', text: 'Cannot straight-leg raise — extensor mechanism rupture: early surgical repair (best within the first 1–2 weeks)', when: (a) => has(a, LL_T, 'slr', 'Cannot straight-leg raise') },
  { severity: 'warning', text: 'Lower-limb immobilisation — high VTE risk (NICE NG89): LMWH for as long as the leg is immobilised unless the bleeding risk outweighs it', when: llImmobilised },
  { severity: 'warning', text: 'Achilles rupture on a fluoroquinolone or steroids — stop the fluoroquinolone; higher re-rupture risk', when: (a) => achilles(a) && fluoroSteroid(a) },
  { severity: 'warning', text: 'Achilles rupture over 2 weeks old — the gap may not close in equinus: ultrasound and a surgical opinion', when: (a) => closedAchilles(a) && (days(a) ?? 0) > 14 },
  { severity: 'warning', text: 'Open wound over the Achilles — thin skin: plastic surgical closure planned with the repair; watch for wound breakdown', when: (a) => achilles(a) && isOpen(a) },
  ...sharedFlags,
];

const llPlan: PlanRule[] = [
  // Surgery
  { referrals: refer(UNIT.vascular, 'emergency'), domain: 'Surgical / wound management', priority: 'urgent', text: 'Threatened limb: vascular repair / fasciotomy first, then the tendons', when: (a) => llEmergency(a).some(e => /Cold|Compartment/.test(e)) },
  { domain: 'Surgical / wound management', text: 'Achilles (closed, acute): shared decision — non-operative functional rehabilitation gives similar function and re-rupture rates to surgery, without the wound risk; surgery is favoured for insertional / avulsion injuries, re-ruptures, late presentation or a gap that will not close in equinus', why: 'BOAST 2021; UKSTAR (Costa 2020)',
    when: (a) => closedAchilles(a) && (days(a) ?? 0) <= 14 },
  { domain: 'Surgical / wound management', text: 'Chronic Achilles rupture: reconstruction (V–Y advancement, turndown or FHL transfer)', when: (a) => closedAchilles(a) && (days(a) ?? 0) > 42 },
  { domain: 'Surgical / wound management', text: 'Open Achilles laceration: washout and debridement, repair in equinus, tension-free skin closure — local flap if needed', when: (a) => achilles(a) && isOpen(a) },
  { domain: 'Surgical / wound management', text: 'Patellar / quadriceps tendon rupture: early surgical repair (transosseous sutures or anchors)', when: extMech },
  { domain: 'Surgical / wound management', text: 'Repair the cut tendons (tibialis anterior, EHL, EDL, peroneal, tibialis posterior) at exploration; protect in a backslab', when: (a) => isOpen(a) && llTendons(a).some(t => !['Achilles', 'Patellar tendon', 'Quadriceps tendon'].includes(t)) },
  { referrals: refer(UNIT.orthopaedics), domain: 'Surgical / wound management', text: 'Closed tibialis posterior / peroneal / tibialis anterior rupture: orthopaedic foot and ankle opinion', when: (a) => ['Tibialis posterior rupture', 'Peroneal tendon tear / dislocation', 'Tibialis anterior rupture'].includes(closedType(a)) },
  // Rehabilitation
  { domain: 'Rehabilitation and function', text: 'Achilles functional rehabilitation: boot with heel wedges (about 2 cm), weight-bearing as tolerated from the start; reduce the wedges every 2 weeks from week 4–6; out of the boot at 8–10 weeks; no stretching of the calf for 12 weeks; return to sport at 6–9 months', why: 'BOAST 2021',
    when: (a) => achilles(a) && !has(a, LL_P, 'management', 'Non-operative — cast') },
  { domain: 'Rehabilitation and function', text: 'Patellar / quadriceps repair: knee brace locked straight, weight-bearing as tolerated; progressive bending from about week 2–6 with physiotherapy', when: extMech },
  { referrals: refer(UNIT.physio), domain: 'Rehabilitation and function', text: 'Physiotherapy referral', when: (a) => llTendons(a).length > 0 || !!closedType(a) },
  { domain: 'Rehabilitation and function', text: 'Ankle tendon repair (tibialis anterior / EHL): backslab with the ankle dorsiflexed, then a boot; protected weight-bearing 6 weeks', when: (a) => llTendons(a).some(t => ['Tibialis anterior', 'Extensor hallucis longus', 'Extensor digitorum longus'].includes(t)) },
  // VTE — shown in the VTE domain alongside the Caprini line
  { domain: 'VTE prophylaxis', text: 'Lower-limb immobilisation: LMWH while immobilised (NICE NG89), unless the bleeding risk outweighs it; stop when out of the cast / boot and fully weight-bearing', why: 'NICE NG89', when: (a) => llImmobilised(a) && !anticoagulated(a) },
  // Investigations
  { domain: 'Investigations', kind: 'investigation', text: 'Ultrasound of the tendon (gap in equinus, partial tear)', when: (a) => (achilles(a) && (days(a) ?? 0) > 14 || has(a, LL_T, 'extent', 'Not sure') || has(a, LL_T, 'extent', 'Partial — under 50%')) && notDone(a, LL_T, 'us') },
  { domain: 'Investigations', kind: 'investigation', text: 'X-ray (avulsion fragment; lateral knee for patella height)', when: (a) => (extMech(a) || has(a, LL_T, 'achilles_level', 'Insertional / bony avulsion') || isOpen(a)) && notDone(a, WND, 'xray') },
  // Counselling
  { domain: 'Counselling, education and consent', text: 'Achilles: re-rupture about 2–5% either way; the boot stays on (including at night for the first weeks); no driving in a boot on the right leg', when: achilles },
  { domain: 'Counselling, education and consent', text: 'Stop the fluoroquinolone; avoid them in future', when: (a) => achilles(a) && condList(a).some(c => /Fluoroquinolone/.test(c)) },
  { domain: 'Follow-up and safety-netting', text: 'Clinic at 2, 6 and 12 weeks; wound check at 2 weeks after repair', when: (a) => llTendons(a).length > 0 || !!closedType(a) },
  { domain: 'Follow-up and safety-netting', text: 'Return now for calf swelling or pain, chest pain or breathlessness (clot), a sudden pop or loss of push-off (re-rupture), or a wound that opens', when: (a) => llTendons(a).length > 0 || !!closedType(a) },
  ...sharedPlan(LL_P),
];

export function tendonLlHandout(a: Answers, age: AgeProfile, lang: HandoutLang = 'en'): ConditionHandout | null {
  const side = ans(a, WND, 'side');
  const ct = closedType(a);
  const ts = llTendons(a);
  if (!side || (!ct && !ts.length)) return null;
  const w = words(age);
  const leg = String(side).toLowerCase();
  const sections: ConditionHandout['sections'] = [];
  const T = handoutT(lang);
  const push = (s: { title: string; lines: string[] }) => sections.push({ title: T(s.title), lines: s.lines.map(l => T(l)) });
  const name = achilles(a) ? 'the Achilles tendon (the big tendon at the back of the ankle)'
    : tendon(a, 'Patellar tendon') ? 'the tendon below the kneecap'
      : tendon(a, 'Quadriceps tendon') ? 'the tendon above the kneecap'
        : ts.length ? (leg === 'left' ? 'a tendon in the left leg or foot' : 'a tendon in the right leg or foot') : 'a tendon in the leg';
  push({ title: w.kid ? 'Your child\'s injury' : 'Your injury', lines: [
    T(leg === 'left' ? (isOpen(a) ? 'In the left leg, {name} has been cut.' : 'In the left leg, {name} has torn.') : (isOpen(a) ? 'In the right leg, {name} has been cut.' : 'In the right leg, {name} has torn.'), { name: T(name) }),
    ...(achilles(a) && closedAchilles(a) && (days(a) ?? 0) <= 14 ? ['It can heal in a special boot or with an operation — both work about as well. The doctor will help you choose.'] : []),
    'Tendons heal slowly. The repair must be protected for the first weeks.',
  ] });

  const device: string[] = [];
  if (achilles(a) && !has(a, LL_P, 'management', 'Non-operative — cast')) device.push(
    'You wear a boot with heel wedges (raises) that keep the toes pointing down.',
    'Keep the boot on, including at night for the first weeks.',
    'Walk in the boot, putting weight on the foot as comfort allows, from the start.',
    'From week 4 to 6, the clinic takes out one wedge every 2 weeks.',
    'Most people are out of the boot at 8 to 10 weeks.',
    'Do not stretch the calf for 12 weeks.',
  );
  if (extMech(a)) device.push('You wear a knee brace locked straight. You may put weight on the leg as comfort allows.', 'The physiotherapist will slowly let the knee bend more, from about week 2 to 6.');
  if (ts.some(t => ['Tibialis anterior', 'Extensor hallucis longus', 'Extensor digitorum longus'].includes(t))) device.push('You wear a backslab (half cast), then a boot.', 'Put only some weight on the foot for 6 weeks, as the clinic shows you.');
  const wb = ans(a, LL_P, 'wb');
  if (wb === 'Non-weight-bearing') device.push('For now, do not put any weight on this leg — use crutches.');
  else if (wb === 'Partial') device.push('For now, put only some weight on this leg — use crutches.');
  if (device.length) push({ title: 'The boot, cast or brace', lines: w.kid ? device.map(l => l.replace(/^You wear/, 'Your child wears')) : device });

  const clot = llImmobilised(a) && !anticoagulated(a) && !w.kid;
  push({ title: 'Look after the leg', lines: [
    ...(clot ? ['A leg in a cast or boot can form a blood clot. A daily injection to prevent clots is usually given until the leg is out of the cast or boot and walking fully.'] : []),
    ...(isOpen(a) || has(a, LL_P, 'management', 'Operative repair') ? ['Keep the wound clean and dry. Wound check at 2 weeks.'] : []),
    'Go to physiotherapy — the exercises bring back strength.',
    ...(achilles(a) && leg === 'right' && !w.kid ? ['Do not drive while the boot is on your right leg.'] : []),
    ...(achilles(a) && condList(a).some(c => /Fluoroquinolone/.test(c)) ? ['Antibiotics like ciprofloxacin (quinolones) can weaken tendons. Do not take them again — tell every doctor and pharmacist.'] : []),
    ...(has(a, PT, 'smoking', 'Current smoker') ? ['Stop smoking — it slows the healing of the tendon and the wound.'] : []),
    ...(diabetic(a) ? ['Keep the blood sugar under control — take the diabetes medicines every day.'] : []),
  ] });

  if (achilles(a)) push({ title: w.kid ? 'Sport and play' : 'Getting back to sport', lines: ['Sport is usually possible again at 6 to 9 months. Ask the clinic first.'] });
  push({ title: 'Your clinic visits', lines: ['Clinic at 2, 6 and 12 weeks.'] });
  push({ title: 'Come back the same day if', lines: [
    'The calf swells or hurts (a possible blood clot).',
    'Chest pain or difficulty breathing — go to the emergency department now.',
    'A sudden pop, or the foot can no longer push off (the tendon may have torn again).',
    'The wound opens, or there is fever or spreading redness.',
  ] });
  return finishHandout({ title: T(w.kid ? 'Looking after your child\'s leg tendon injury' : 'Looking after your leg tendon injury'), sections }, lang);
}

export const TENDON_LL_DEF: ConditionReviewDef = {
  id: TENDON_LL_ID,
  title: 'Tendon injury review — lower limb',
  short: 'Tendon injury (lower limb)',
  icon: '🦵',
  subtitle: 'BOAST Achilles 2021 · extensor mechanism · NICE NG89 VTE',
  description: 'Achilles (Thompson, Matles, gap, ultrasound), patellar / quadriceps (straight-leg raise), ankle tendons, nerves and pulses, operative vs functional rehabilitation, immobilisation — with antibiotics, tetanus, nutrition, hydration and DVT prophylaxis for the immobilised leg.',
  sections: () => llSections(),
  scores: () => llScores,
  flags: () => llFlags,
  plan: () => llPlan,
  confirmed: 'Content confirmed by the owner (30 Dec 2026). Suggestions only: the clinician examines, decides and signs.',
  references: [
    'BOAST — Management of acute Achilles tendon rupture (2021)',
    'Costa ML et al. UKSTAR: plaster cast vs functional brace for non-operative Achilles rupture. Lancet 2020',
    'Ochen Y et al. Operative vs non-operative treatment of Achilles tendon ruptures: meta-analysis. BMJ 2019',
    'NICE NG89 — Venous thromboembolism: reducing the risk (lower-limb immobilisation), 2018 (updated 2019)',
    'Garner MR et al. Extensor mechanism injuries of the knee. J Am Acad Orthop Surg 2015',
  ],
  counselling: ['The boot / brace and weight-bearing', 'Signs of a clot', 'What a re-rupture feels like', 'Driving and work', 'Return to sport', 'Stopping smoking'],
  diagnosis: (a) => {
    const side = ans(a, WND, 'side');
    if (!side) return null;
    const ct = closedType(a);
    const ts = llTendons(a);
    if (!ct && !ts.length) return null;
    const what = ct && !ts.length ? ct.toLowerCase().replace('achilles', 'Achilles') : `${ts.map(t => t.replace(' tendon', '').replace('Achilles', 'Achilles')).join(' + ')} tendon ${has(a, LL_T, 'extent', 'Complete') ? 'rupture' : 'injury'}`;
    const parts = [`${side} ${what} (${isOpen(a) ? 'open' : 'closed'}${has(a, LL_T, 'achilles_level', 'Mid-substance (2–6 cm above the insertion)') ? ', mid-substance' : ''})`];
    if (has(a, LL_T, 'thompson', 'Positive — no plantarflexion')) parts.push('Thompson positive');
    if (has(a, LL_T, 'slr', 'Cannot straight-leg raise')) parts.push('unable to straight-leg raise');
    const sens = list(a, LL_T, 'sensation').filter(s => s !== 'Normal');
    if (sens.length) parts.push(`${sens.map(s => s.split(' (')[0].toLowerCase()).join(', ')} nerve sensory loss`);
    const d = days(a);
    if (d !== null) parts.push(d < 1 ? `${Math.round(d * 24)} h old` : `${d} days old`);
    return parts.join('; ');
  },
  infection: (a) => woundInfection(a, llEmergency(a).includes('Open fracture or open joint')),
  pain: painOf(LL_P),
  allergies: (a) => String(ans(a, PT, 'allergies') || ''),
  comorbidityText: (a) => [diabetic(a) ? 'diabetes' : '', ckd(a) ? 'CKD' : ''].filter(Boolean).join(' '),
  nutrition: (a) => ({
    diabetes: diabetic(a), ckd: ckd(a),
    stress: has(a, WND, 'infected', 'Pus / abscess / tenosynovitis') ? 'infection' : has(a, LL_P, 'management', 'Operative repair') ? 'minor_surgery' : 'none',
    mobility: has(a, LL_P, 'wb', 'Non-weight-bearing') ? 'chair' : 'ambulatory',
  }),
  nilByMouth: (a) => has(a, 'nutrition', 'intake', 'Nil by mouth / tube fed'),
  bleedingRisk: (a) => anticoagulated(a) || llEmergency(a).includes('Uncontrolled bleeding'),
  vteFloor: (a) => (llImmobilised(a) && !anticoagulated(a) ? { band: 'high', why: 'lower-limb immobilisation (NICE NG89)' } : null),
  handout: (a, age, lang) => tendonLlHandout(a, age, lang),
  handoutLangs: HANDOUT_LANGS,
};
