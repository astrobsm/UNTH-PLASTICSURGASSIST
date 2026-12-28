/**
 * Congenital hand and upper-limb anomaly review.
 *
 * Built first from the app's congenital hand modules (templates/congenital.ts:
 * syndactyly, polydactyly, macrodactyly, constriction ring, trigger thumb,
 * radial deficiency — the paediatric block, VACTERL / TAR / Fanconi /
 * Holt–Oram screening, growth follow-up), then completed from the
 * Oberg–Manske–Tonkin (OMT) classification adopted by the IFSSH and standard
 * timing guidance (Ezaki; Goldfarb 2006; Wassel 1969). Awaiting consultant
 * sign-off.
 */
import { ans, has, multi, n, note, num, sel, text } from '../templates/common';
import type { AgeProfile } from '../templates/paediatric';
import type { Answers, FlagRule, PlanRule, ScoreDef, TemplateSection } from '../templates/types';
import type { InfectionKind, PainSeverity } from '../prescribing/quickPacks';
import type { ConditionReviewDef } from './types';

export const CHAND_ID = 'congenital_hand';
const RED = 'ch_red', HAND = 'ch_hand', BODY = 'ch_body', PLAN = 'ch_plan';

const CH_EMERGENCY = [
  'Constriction band with swelling / poor colour beyond it', 'Bleeding, bruising or pallor (? TAR / Fanconi)', 'Cyanosis, breathlessness or murmur (? cardiac)', 'Faltering growth',
];

/** The diagnoses, with their OMT group (the label after the dash is shown on the summary). */
export const CH_DIAGNOSES = [
  'Syndactyly — simple (skin only)', 'Syndactyly — complex (bone joined) / complicated', 'Postaxial polydactyly (little-finger side)', 'Preaxial polydactyly / thumb duplication (Wassel)',
  'Central polydactyly', 'Thumb hypoplasia / radial longitudinal deficiency', 'Ulnar longitudinal deficiency', 'Cleft hand (central deficiency)', 'Symbrachydactyly',
  'Constriction ring (amniotic band)', 'Trigger thumb / finger', 'Camptodactyly (bent little finger PIP)', 'Clinodactyly (sideways bent finger)', 'Macrodactyly',
  'Arthrogryposis', 'Brachial plexus birth injury', 'Other',
];
const OMT: Record<string, string> = {
  Syndactyly: 'Malformation — hand plate (soft-tissue / skeletal)', Postaxial: 'Malformation — hand plate (ulnar)', Preaxial: 'Malformation — hand plate (radial)',
  Central: 'Malformation — hand plate (central)', Thumb: 'Malformation — whole limb, radial–ulnar axis', Ulnar: 'Malformation — whole limb, radial–ulnar axis',
  Cleft: 'Malformation — hand plate (central deficiency)', Symbrachydactyly: 'Malformation — whole limb, proximal–distal axis', Constriction: 'Deformation',
  Trigger: 'Deformation', Camptodactyly: 'Malformation — hand plate', Clinodactyly: 'Malformation — hand plate', Macrodactyly: 'Dysplasia — hypertrophy',
  Arthrogryposis: 'Syndrome / deformation', Brachial: 'Not congenital malformation — birth injury',
};
export const omtGroup = (dx: string): string | null => OMT[dx.split(/[ \/(]/)[0]] ?? null;

const list = (a: Answers, s: string, q: string): string[] => (Array.isArray(ans(a, s, q)) ? ans(a, s, q) : []).filter((x: string) => x !== 'None' && x !== 'None known');
const emergency = (a: Answers) => list(a, RED, 'emergency');
const dx = (a: Answers): string => String(ans(a, HAND, 'dx') || '');
const is = (a: Answers, prefix: string) => dx(a).startsWith(prefix);
const months = (a: Answers, age: AgeProfile) => n(a, RED, 'age_mo') ?? (age.ageYears !== null ? age.ageYears * 12 : null);
const assoc = (a: Answers) => list(a, BODY, 'assoc');
const radial = (a: Answers) => is(a, 'Thumb hypoplasia') || is(a, 'Preaxial');

/** Usual timing of surgery for the diagnosis, in words (consensus; consultant to confirm). */
export function chTiming(a: Answers): string | null {
  const d = dx(a);
  if (!d) return null;
  if (d.startsWith('Syndactyly')) return has(a, HAND, 'digits', 'Border digits (thumb–index or ring–little)') ? 'Release at 6–12 months (border digits tether growth)' : 'Release at 12–18 months; one side of a finger at a time';
  if (d.startsWith('Postaxial')) return has(a, HAND, 'polydactyly_type', 'Type B — small pedunculated nubbin') ? 'Excision (or suture ligation of a very narrow stalk) in infancy' : 'Excision with ligament reconstruction at 9–15 months';
  if (d.startsWith('Preaxial')) return 'Reconstruction at 9–15 months (combine the two thumbs: keep the better one, rebuild ligaments and tendons)';
  if (d.startsWith('Thumb hypoplasia')) return 'Stretching and splinting from birth; centralisation 6–12 months; pollicisation 12–18 months; opponensplasty for Blauth II–IIIA';
  if (d.startsWith('Constriction')) return emergency(a).some(e => e.startsWith('Constriction band')) ? 'URGENT release (distal swelling / poor colour)' : 'Release (Z-plasty) at 6–12 months, staged around the circumference if deep';
  if (d.startsWith('Trigger')) return 'Observe and stretch to 3 years (many resolve); release if it persists or is locked';
  if (d.startsWith('Camptodactyly')) return 'Stretching and splinting; surgery only for severe or progressive contracture';
  if (d.startsWith('Clinodactyly')) return 'Usually observe; osteotomy only if function suffers';
  if (d.startsWith('Macrodactyly')) return 'Debulking / epiphysiodesis when the digit reaches adult (parent\'s) size; ray amputation for severe cases';
  if (d.startsWith('Arthrogryposis')) return 'Early therapy and serial splinting / casting; tendon transfers and osteotomies later';
  if (d.startsWith('Brachial plexus')) return 'Therapy from birth; nerve surgery at 3–6 months if biceps has not recovered';
  return 'Timing per consultant (hand MDT)';
}

// ── sections ────────────────────────────────────────────────────────────

const sections = (): TemplateSection[] => [
  {
    id: RED, title: 'The child — check first',
    questions: [
      num('age_mo', 'Age', 'months', { required: true }),
      num('weight', 'Weight', 'kg', { required: true }),
      multi('emergency', 'Danger signs', ['None', ...CH_EMERGENCY], { required: true, redFlags: CH_EMERGENCY }),
      sel('urti', 'Respiratory infection in the last 2 weeks', ['No', 'Yes — consider postponing'], { required: true, redFlags: ['Yes — consider postponing'] }),
    ],
  },
  {
    id: HAND, title: 'The hand',
    subtitle: 'Examine both hands, both arms, both feet and the chest wall — anomalies often come in pairs.',
    questions: [
      sel('dx', 'Main diagnosis', CH_DIAGNOSES, { required: true }),
      sel('side', 'Side', ['Left', 'Right', 'Bilateral'], { required: true }),
      sel('digits', 'Digits involved', ['Border digits (thumb–index or ring–little)', 'Central digits', 'Whole hand / forearm', 'Not applicable'], { showIf: { q: 'dx', in: ['Syndactyly — simple (skin only)', 'Syndactyly — complex (bone joined) / complicated'] } }),
      sel('polydactyly_type', 'Postaxial type', ['Type A — well-formed digit', 'Type B — small pedunculated nubbin'], { showIf: { q: 'dx', in: ['Postaxial polydactyly (little-finger side)'] } }),
      sel('wassel', 'Wassel type', ['I–II (distal phalanx)', 'III–IV (proximal phalanx — IV most common)', 'V–VI (metacarpal)', 'VII (triphalangeal)'], { showIf: { q: 'dx', in: ['Preaxial polydactyly / thumb duplication (Wassel)'] } }),
      sel('blauth', 'Thumb (Blauth)', ['I — minor hypoplasia', 'II — narrow first web, thenar hypoplasia, unstable MCP', 'IIIA — plus extrinsic tendon anomalies, stable CMC', 'IIIB — unstable CMC (no stable base)', 'IV — floating thumb', 'V — absent thumb'], { showIf: { q: 'dx', in: ['Thumb hypoplasia / radial longitudinal deficiency'] } }),
      sel('bayne', 'Radius (Bayne and Klug)', ['Not affected', '1 — short distal radius', '2 — hypoplastic radius', '3 — partial absence', '4 — total absence'], { showIf: { q: 'dx', in: ['Thumb hypoplasia / radial longitudinal deficiency'] } }),
      sel('perfusion', 'Colour and capillary refill of every digit', ['Normal', 'Abnormal'], { required: true, redFlags: ['Abnormal'] }),
      sel('use', 'Uses the hand', ['Normal use for age', 'Uses with adaptation', 'Avoids using it'], { required: true }),
      sel('grasp', 'Grasp and pinch', ['Normal for age', 'Side pinch only', 'Weak / absent']),
      sel('elbow', 'Elbow flexion (hand reaches the mouth)', ['Normal', 'Limited']),
    ],
  },
  {
    id: BODY, title: 'Other limbs and associated conditions',
    questions: [
      multi('other_limbs', 'Other limbs', ['None', 'Other hand affected', 'Feet affected (syndactyly / polydactyly / cleft foot)', 'Leg length difference / club foot']),
      sel('chest', 'Chest wall (pectoralis major)', ['Normal', 'Absent sternal head (Poland syndrome)']),
      multi('assoc', 'Associated conditions', ['None known', 'Heart anomaly / murmur', 'Kidney anomaly', 'Spine / rib anomaly', 'Anal / oesophageal anomaly (VACTERL)', 'Low platelets (TAR)', 'Anaemia / bone-marrow failure (Fanconi)', 'Craniosynostosis (Apert / Pfeiffer)', 'Other syndromic features'], { required: true }),
      sel('family', 'Family history of hand anomaly', ['No', 'Yes']),
      sel('echo', 'Echocardiogram', ['Normal', 'Abnormal', 'Not done', 'Not needed']),
      sel('fbc', 'Full blood count', ['Normal', 'Low platelets', 'Anaemia', 'Not done']),
      sel('xray', 'X-ray of the hand / forearm', ['Done', 'Not done']),
      text('allergies', 'Allergies', { required: true }),
    ],
  },
  {
    id: PLAN, title: 'Plan',
    questions: [
      sel('next', 'Next step', ['Observe and review', 'Hand therapy / splinting / stretching', 'Book surgery', 'Investigations first', 'Genetics referral', 'Urgent release (band)'], { required: true }),
      note('notes', 'Other plan'),
    ],
  },
];

// ── scores ───────────────────────────────────────────────────────────────

const scores = (): ScoreDef[] => [
  { id: 'omt', label: 'OMT group', reference: 'Oberg–Manske–Tonkin (IFSSH)',
    compute: (a) => { const g = omtGroup(dx(a)); return g === null ? null : { value: g.split(' — ')[0], band: g, tone: 'info' }; } },
  { id: 'timing', label: 'Usual timing', reference: 'Consensus timing — consultant to confirm',
    compute: (a) => { const t = chTiming(a); return t === null ? null : { value: t.startsWith('URGENT') ? 'URGENT' : t.split(/[;(]/)[0].trim(), band: t, tone: t.startsWith('URGENT') ? 'danger' : 'info' }; } },
];

// ── alerts ───────────────────────────────────────────────────────────────

const flags = (): FlagRule[] => [
  { severity: 'urgent', text: 'Constriction band with distal swelling or poor colour — urgent release to save the digit / limb', when: (a) => emergency(a).some(e => e.startsWith('Constriction band')) || (is(a, 'Constriction') && has(a, HAND, 'perfusion', 'Abnormal')) },
  { severity: 'urgent', text: 'Poor colour or capillary refill — urgent senior review', when: (a) => has(a, HAND, 'perfusion', 'Abnormal') && !is(a, 'Constriction') },
  { severity: 'urgent', text: 'Bleeding, bruising or pallor — FBC now; haematology (TAR / Fanconi) before any surgery', when: (a) => emergency(a).some(e => e.startsWith('Bleeding')) || has(a, BODY, 'fbc', 'Low platelets') || has(a, BODY, 'fbc', 'Anaemia') },
  { severity: 'warning', text: 'Radial-side anomaly — screen for VACTERL, Holt–Oram, TAR and Fanconi: echocardiogram, FBC, renal ultrasound, spine X-ray, chromosome breakage test where available', when: radial },
  { severity: 'warning', text: 'Echocardiogram not done — needed before anaesthesia when a cardiac anomaly is possible', when: (a) => has(a, BODY, 'echo', 'Not done') && (radial(a) || assoc(a).length > 0 || emergency(a).some(e => e.startsWith('Cyanosis'))) },
  { severity: 'warning', text: 'Postaxial polydactyly with other anomalies — look for a syndrome (genetics)', when: (a) => is(a, 'Postaxial') && assoc(a).length > 0 },
  { severity: 'warning', text: 'Absent pectoralis with a hand anomaly — Poland syndrome: examine the breast / chest wall and plan follow-up into adolescence', when: (a) => has(a, BODY, 'chest', 'Absent sternal head (Poland syndrome)') },
  { severity: 'warning', text: 'Craniosynostosis with syndactyly (Apert / Pfeiffer) — craniofacial team; complex hand releases staged early', when: (a) => assoc(a).some(x => x.startsWith('Craniosynostosis')) },
  { severity: 'warning', text: 'Limited elbow flexion — do not centralise the wrist if the hand then cannot reach the mouth', when: (a) => has(a, HAND, 'elbow', 'Limited') && is(a, 'Thumb hypoplasia') },
  { severity: 'warning', text: 'Unstable thumb base (Blauth IIIB–V) — pollicisation of the index finger rather than reconstruction', when: (a) => ['IIIB', 'IV ', 'V '].some(x => String(ans(a, HAND, 'blauth') || '').startsWith(x)) },
];

// ── plan ─────────────────────────────────────────────────────────────────

const plan = (age: AgeProfile): PlanRule[] => [
  { domain: 'Surgical / wound management', text: (a) => `Timing: ${chTiming(a)}`, why: 'Consensus timing (consultant to confirm)', when: (a) => !!dx(a) },
  { domain: 'Surgical / wound management', text: 'Syndactyly release: zig-zag flaps and full-thickness skin grafts (groin); release one side of a digit at a time to protect blood supply; long-arm cast 2–3 weeks in a young child', when: (a) => is(a, 'Syndactyly') },
  { domain: 'Surgical / wound management', text: 'Thumb duplication: keep the better-aligned (usually ulnar) thumb, reconstruct the radial collateral ligament from the excised thumb, centralise tendons; pin and cast 4–6 weeks', why: 'Wassel 1969', when: (a) => is(a, 'Preaxial') },
  { domain: 'Rehabilitation and function', text: 'Hand therapy: stretching, splinting and play-based use; teach the parents the exercises', when: (a) => ['Thumb hypoplasia', 'Camptodactyly', 'Arthrogryposis', 'Trigger', 'Brachial plexus', 'Ulnar'].some(p => is(a, p)) },
  { domain: 'Investigations', kind: 'investigation', text: 'X-ray of both hands (and forearms) — bone joins, extra bones and growth plates decide the operation', when: (a) => !has(a, BODY, 'xray', 'Done') && !is(a, 'Trigger') },
  { domain: 'Investigations', kind: 'investigation', text: 'Echocardiogram, FBC (platelets), renal ultrasound and spine X-ray; chromosome breakage test where available', when: radial },
  { domain: 'Investigations', kind: 'investigation', text: 'FBC before surgery', when: (a) => has(a, BODY, 'fbc', 'Not done') && has(a, PLAN, 'next', 'Book surgery') },
  { domain: 'Counselling, education and consent', text: 'Genetics referral / counselling (recurrence risk; syndromes)', when: (a) => has(a, BODY, 'family', 'Yes') || assoc(a).length > 0 || has(a, HAND, 'side', 'Bilateral') },
  { domain: 'Psychological and social care', text: 'Explain that most children adapt and function well; surgery aims at function first, then appearance; parents\' feelings (guilt, worry about school) addressed', when: () => true },
  { domain: 'Follow-up and safety-netting', text: 'Review yearly through growth until skeletal maturity: deformity can recur or appear as the hand grows', when: () => (age.ageYears ?? 0) < 18 },
];

const REFS = [
  'Oberg KC, Manske PR, Tonkin MA et al. OMT classification of congenital upper limb anomalies (IFSSH, updated 2020)',
  'Goldfarb CA et al. Radial longitudinal deficiency: associated conditions. J Hand Surg Am 2006',
  'Wassel HD. The results of surgery for polydactyly of the thumb. Clin Orthop 1969',
  'Bayne & Klug 1987; Blauth 1967 (modified Manske & McCarroll 1992)',
  'Congenital hand and limb procedure modules in this app',
];

export const CHAND_DEF: ConditionReviewDef = {
  id: CHAND_ID,
  title: 'Congenital hand anomaly review',
  short: 'Congenital hand',
  icon: '✋',
  subtitle: 'OMT (IFSSH) · Wassel · Blauth · Bayne · VACTERL / TAR / Fanconi screening',
  description: 'The child first (urgent constriction bands, bleeding, heart), the diagnosis with its grading, digit perfusion and function, other limbs, chest wall and associated syndromes — then timing, screening tests, therapy and genetics.',
  sections: () => sections(),
  scores: () => scores(),
  flags: () => flags(),
  plan,
  references: REFS,
  counselling: ['What the difference is and that it is nobody\'s fault', 'How the child will use the hand', 'Timing and aims of surgery (function first)', 'Therapy at home', 'Growth and later revisions', 'Recurrence risk'],
  diagnosis: (a) => {
    const d = dx(a);
    if (!d) return null;
    const side = String(ans(a, HAND, 'side') || '').toLowerCase();
    const grade = [ans(a, HAND, 'wassel') ? `Wassel ${String(ans(a, HAND, 'wassel')).split(' ')[0]}` : '', ans(a, HAND, 'blauth') ? `Blauth ${String(ans(a, HAND, 'blauth')).split(' ')[0]}` : '', ans(a, HAND, 'bayne') && !has(a, HAND, 'bayne', 'Not affected') ? `Bayne ${String(ans(a, HAND, 'bayne')).split(' ')[0]}` : ''].filter(Boolean);
    const parts = [`${d}${side ? ` — ${side}` : ''}${grade.length ? ` (${grade.join(', ')})` : ''}`];
    const as = assoc(a); if (as.length) parts.push(`with ${as.join(', ').toLowerCase()}`);
    if (has(a, BODY, 'chest', 'Absent sternal head (Poland syndrome)')) parts.push('Poland syndrome');
    return parts.join('; ');
  },
  infection: (): InfectionKind | null => null,
  pain: (): PainSeverity | null => null,
  allergies: (a) => String(ans(a, BODY, 'allergies') || ''),
  comorbidityText: (a) => assoc(a).join(' ').toLowerCase(),
  nutrition: (a) => ({
    ...(n(a, RED, 'weight') !== null ? { weightKg: n(a, RED, 'weight') } : {}),
    ...(n(a, RED, 'age_mo') !== null ? { ageMonths: n(a, RED, 'age_mo') } : {}),
    stress: 'none',
  }),
  nilByMouth: (a) => has(a, 'nutrition', 'intake', 'Nil by mouth / tube fed'),
  bleedingRisk: (a) => has(a, BODY, 'fbc', 'Low platelets'),
  differentials: () => [
    { id: 'syndrome', label: 'A syndrome rather than an isolated hand difference', clue: 'both hands / feet, face, heart, kidney, growth or development affected', test: 'Full examination; genetics', mustExclude: true },
    { id: 'blood', label: 'TAR or Fanconi anaemia with a radial deficiency', clue: 'bruising, pallor, café-au-lait spots, short stature; thumb present in TAR', test: 'FBC; chromosome breakage test', mustExclude: true },
    { id: 'heart', label: 'Holt–Oram / VACTERL cardiac anomaly', clue: 'murmur, radial-side anomaly', test: 'Echocardiogram' },
    { id: 'band', label: 'Constriction ring rather than a true failure of formation', clue: 'normal proximal parts, ring grooves, distal syndactyly with sinuses (acrosyndactyly)', test: 'Examination; X-ray' },
    { id: 'trigger', label: 'Trigger thumb rather than a congenital clasped thumb', clue: 'palpable nodule at the base, IP fixed in flexion; clasped thumb has weak extensors', test: 'Examination' },
    { id: 'acquired', label: 'Acquired deformity (birth injury, burn, infection, trauma)', clue: 'history after birth, scars, nerve palsy pattern', test: 'History; examination' },
  ],
  bundle: () => [
    { id: 'both', label: 'Both hands, both arms and both feet examined' },
    { id: 'chest', label: 'Chest wall and spine examined' },
    { id: 'heart', label: 'Heart examined (echo when indicated)' },
    { id: 'xray', label: 'X-ray reviewed', when: (a) => !is(a, 'Trigger') },
    { id: 'photos', label: 'Standard photographs (consent)' },
    { id: 'therapy', label: 'Hand therapy referral', when: (a) => !is(a, 'Postaxial') },
    { id: 'family', label: 'Plan and timing explained to the family' },
  ],
};
