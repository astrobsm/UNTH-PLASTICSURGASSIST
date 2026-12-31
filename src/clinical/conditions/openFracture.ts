/**
 * Open fracture review — the orthoplastic pathway.
 *
 * Built first from what the app already holds — the 'open_fracture'
 * antibiotic pack (prescribing/quickPacks.ts), the open-fracture differential
 * rule (BOAST: antibiotics within 1 h, photograph, debridement), the injury
 * clerking module and the open/closed and contamination fields of the tendon
 * review — then completed from BOAST 4 / BAPRAS-BOA Standards for the
 * management of open fractures (2017, updated 2020), NICE NG37, the
 * Gustilo–Anderson classification and the Mangled Extremity Severity Score
 * (Johansen 1990). Content confirmed by the owner 30 Dec 2026.
 */
import { ans, has, multi, n, note, num, sel, text } from '../templates/common';
import type { AgeProfile } from '../templates/paediatric';
import type { Answers, FlagRule, PlanRule, ScoreDef, TemplateSection } from '../templates/types';
import type { InfectionKind, PainSeverity } from '../prescribing/quickPacks';
import type { ConditionHandout, ConditionReviewDef, HandoutLang } from './types';
import { finishHandout, handoutT, HANDOUT_LANGS } from './handoutLanguages';
import { refer, UNIT } from './referralUnits';

export const OPEN_FRACTURE_ID = 'open_fracture';
const RED = 'of_red', PT = 'of_pt', INJ = 'of_inj', P = 'of_plan';

export const OF_EMERGENCY = [
  'Haemorrhagic shock', 'Pulseless / cold limb', 'Compartment syndrome signs (pain on passive stretch, tense compartment)',
  'Gross contamination (farmyard, sewage, water)', 'Other life-threatening injury (head, chest, abdomen, pelvis)', 'Mangled limb',
];
const BONES = ['Tibia / fibula', 'Femur', 'Ankle', 'Foot', 'Patella / knee', 'Humerus', 'Radius / ulna', 'Wrist / hand', 'Pelvis', 'Clavicle', 'Other'];
const MECH = ['Motorcycle crash', 'Car / bus crash — occupant', 'Pedestrian knocked down', 'Fall from height', 'Gunshot', 'Crush / machinery', 'Farm / animal injury', 'Assault / machete', 'Fall from standing'];

const list = (a: Answers, s: string, q: string): string[] => (Array.isArray(ans(a, s, q)) ? ans(a, s, q) : []).filter((x: string) => x !== 'None');
const emergency = (a: Answers) => list(a, RED, 'emergency');
const bones = (a: Answers) => list(a, INJ, 'bone');
const lowerLimb = (a: Answers) => bones(a).some(b => /Tibia|Femur|Ankle|Foot|Patella|Pelvis/.test(b));
const gross = (a: Answers) => emergency(a).includes('Gross contamination (farmyard, sewage, water)') || has(a, INJ, 'contamination', 'Gross (soil, faeces, water, farmyard)');
const pulseless = (a: Answers) => emergency(a).includes('Pulseless / cold limb') || has(a, INJ, 'perfusion', 'Pulseless — cool, pale') || has(a, INJ, 'perfusion', 'Cool, paralysed, insensate');
const compartment = (a: Answers) => emergency(a).some(e => /Compartment/.test(e));
const hours = (a: Answers) => n(a, PT, 'hours');
const abxHours = (a: Answers) => n(a, PT, 'abx_hours');
const abxGiven = (a: Answers) => !has(a, PT, 'abx', 'Not yet');
const conds = (a: Answers) => list(a, PT, 'conditions');
const diabetic = (a: Answers) => conds(a).includes('Diabetes');

/** Gustilo–Anderson grade suggested from the findings (final grade at debridement). */
export function gustilo(a: Answers): 'I' | 'II' | 'IIIA' | 'IIIB' | 'IIIC' | null {
  const set = ans(a, INJ, 'gustilo');
  if (typeof set === 'string' && set && !set.startsWith('Not')) return set.split(' ')[0] as any;
  const size = n(a, INJ, 'wound_cm');
  if (size === null) return null;
  if (has(a, INJ, 'vessel', 'Arterial injury needing repair') || pulseless(a)) return 'IIIC';
  if (has(a, INJ, 'cover', 'Bone exposed — will need a flap') || has(a, INJ, 'cover', 'Periosteal stripping')) return 'IIIB';
  const highEnergy = has(a, INJ, 'energy', 'High (segmental, comminuted, crush)') || gross(a) || has(a, PT, 'mechanism', 'Gunshot');
  if (size > 10 || highEnergy) return 'IIIA';
  if (size >= 1) return 'II';
  return has(a, INJ, 'contamination', 'Clean') ? 'I' : 'II';
}
const grade3 = (a: Answers) => /^III/.test(gustilo(a) || '');

/** Mangled Extremity Severity Score (Johansen 1990): ≥ 7 has predicted amputation — a decision aid, never a decision. */
export function mess(a: Answers, ageYears: number | null): number | null {
  const e = ans(a, P, 'mess_energy'), i = ans(a, P, 'mess_ischaemia'), s = ans(a, P, 'mess_shock');
  if (!e || !i || !s || ageYears === null) return null;
  const lead = (x: string) => Number(String(x).split(' ')[0]);
  const isch = lead(i) * (has(a, P, 'mess_long', 'Yes') ? 2 : 1);
  return lead(e) + isch + lead(s) + (ageYears > 50 ? 2 : ageYears >= 30 ? 1 : 0);
}

// ── sections ────────────────────────────────────────────────────────────

const sections = (): TemplateSection[] => [
  {
    id: RED, title: 'ATLS first — red flags',
    subtitle: 'Life before limb: primary survey, haemorrhage control, then the limb.',
    questions: [
      num('hr', 'Heart rate', '/min', { required: true }),
      num('sbp', 'Systolic blood pressure', 'mmHg', { required: true }),
      num('gcs', 'Glasgow Coma Scale', '/15'),
      multi('emergency', 'Limb- or life-threatening findings', ['None', ...OF_EMERGENCY], { required: true, redFlags: OF_EMERGENCY }),
      sel('atls', 'Primary survey', ['Done — no other major injury', 'Done — other injuries (note)', 'Not done'], { required: true, redFlags: ['Not done'] }),
      text('other_inj', 'Other injuries', { showIf: { q: 'atls', in: ['Done — other injuries (note)'] } }),
      num('hb', 'Haemoglobin', 'g/dL'),
      num('lactate', 'Lactate', 'mmol/L'),
    ],
  },
  {
    id: PT, title: 'The patient and the timeline',
    questions: [
      sel('mechanism', 'Mechanism', MECH, { required: true }),
      num('hours', 'Hours since the injury', 'h', { required: true }),
      sel('abx', 'First antibiotic dose', ['Given', 'Not yet'], { required: true, redFlags: ['Not yet'] }),
      num('abx_hours', 'Hours from injury to the first antibiotic', 'h', { showIf: { q: 'abx', in: ['Given'] } }),
      sel('tetanus', 'Tetanus immunisation', ['Up to date (within 10 years)', 'Not up to date / unknown'], { required: true }),
      multi('conditions', 'Conditions affecting healing', ['None', 'Diabetes', 'Smoker', 'HIV', 'Sickle cell disease', 'Peripheral arterial disease', 'Steroids / immunosuppression', 'Malnutrition']),
      sel('dominance', 'Hand dominance (upper limb injuries)', ['Right-handed', 'Left-handed', 'Not applicable']),
      text('occupation', 'Occupation', { required: true }),
      text('allergies', 'Allergies', { required: true, placeholder: 'None known, or list them (e.g. penicillin — rash)' }),
      note('meds', 'All current medicines', { required: true }),
    ],
  },
  {
    id: INJ, title: 'The fracture and the soft tissue',
    subtitle: 'Photograph the wound, then cover it — do not re-expose or probe it in the emergency room.',
    questions: [
      multi('bone', 'Bone(s)', BONES, { required: true }),
      sel('side', 'Side', ['Right', 'Left', 'Both'], { required: true }),
      num('wound_cm', 'Wound length', 'cm', { required: true }),
      sel('contamination', 'Contamination', ['Clean', 'Minor (some dirt / debris)', 'Gross (soil, faeces, water, farmyard)'], { required: true, redFlags: ['Gross (soil, faeces, water, farmyard)'] }),
      sel('energy', 'Fracture pattern / energy', ['Low (simple transverse / oblique)', 'Moderate (some comminution)', 'High (segmental, comminuted, crush)'], { required: true }),
      sel('cover', 'Soft-tissue cover', ['Adequate — bone can be covered', 'Periosteal stripping', 'Bone exposed — will need a flap', 'Not yet assessed (at debridement)'], { required: true }),
      sel('perfusion', 'Distal perfusion', ['Normal pulses and capillary refill', 'Reduced pulse, perfusion normal', 'Pulseless — cool, pale', 'Cool, paralysed, insensate'], { required: true, redFlags: ['Pulseless — cool, pale', 'Cool, paralysed, insensate'] }),
      sel('vessel', 'Vascular injury', ['None', 'Arterial injury needing repair', 'Not yet assessed']),
      multi('nerves', 'Nerve deficit (document before any block)', ['None', 'Sensation reduced', 'Sensation absent (e.g. plantar)', 'Motor weakness'], { required: true }),
      sel('compartments', 'Compartments', ['Soft', 'Tense / pain on passive stretch', 'Not assessable']),
      sel('gustilo', 'Gustilo–Anderson grade (final grade is given at debridement)', ['Not yet — use the suggestion', 'I (< 1 cm, clean)', 'II (1–10 cm, no extensive soft-tissue damage)', 'IIIA (high energy / extensive, but bone can be covered)', 'IIIB (periosteal stripping, needs a flap)', 'IIIC (arterial injury needing repair)']),
      sel('xray', 'X-rays', ['Not done', 'Two views incl. joints above and below', 'Single view only']),
      sel('ct', 'CT', ['Not needed', 'Requested', 'Done (intra-articular fracture)']),
      sel('photo', 'Wound photographed before covering', ['Yes', 'No'], { required: true, redFlags: ['No'] }),
      sel('dressing', 'Emergency-room care', ['Gross contamination removed, saline-soaked gauze and film, splinted', 'Dressed but not splinted', 'Nothing yet'], { required: true, redFlags: ['Nothing yet'] }),
    ],
  },
  {
    id: P, title: 'Orthoplastic plan',
    questions: [
      sel('debride_time', 'Debridement', ['Not yet booked', 'Booked — within 12 h (high energy)', 'Booked — within 24 h (low energy)', 'Done — immediately (gross contamination / vascular)', 'Done'], { required: true }),
      sel('fixation', 'Skeletal stabilisation', ['Not yet', 'Splint / traction', 'Temporary external fixator', 'Definitive internal fixation', 'Definitive external fixation (frame)']),
      sel('cover_plan', 'Reconstruction plan (cover)', ['Not yet decided', 'Primary closure (low energy, clean)', 'Split-skin graft', 'Local flap', 'Free flap', 'Fix and flap together (within 72 h)']),
      sel('joint', 'Joint orthopaedic–plastic surgery plan', ['Agreed and documented', 'Not yet'], { required: true }),
      sel('mess_energy', 'MESS — skeletal / soft-tissue injury', ['1 Low energy (stab, simple fracture, low-velocity gunshot)', '2 Medium energy (open or multiple fractures, dislocation)', '3 High energy (close-range gunshot, crush)', '4 Very high energy (above + gross contamination, avulsion)']),
      sel('mess_ischaemia', 'MESS — limb ischaemia', ['0 None', '1 Pulse reduced or absent, perfusion normal', '2 Pulseless, paraesthesia, slow capillary refill', '3 Cool, paralysed, insensate, numb']),
      sel('mess_long', 'Ischaemia longer than 6 hours', ['No', 'Yes']),
      sel('mess_shock', 'MESS — shock', ['0 Systolic always above 90 mmHg', '1 Transient hypotension', '2 Persistent hypotension']),
      num('pain', 'Pain', '/10'),
    ],
  },
];

// ── scores ───────────────────────────────────────────────────────────────

const scores = (age: AgeProfile): ScoreDef[] => [
  { id: 'gustilo', label: 'Gustilo–Anderson', reference: 'Gustilo & Anderson 1976, 1984 — confirmed at debridement',
    compute: (a) => { const g = gustilo(a); return g === null ? null : { value: g, band: g === 'IIIC' ? 'vascular repair needed' : g === 'IIIB' ? 'flap cover needed' : g === 'IIIA' ? 'high energy' : 'lower energy', tone: /^III[BC]/.test(g) ? 'danger' : g === 'IIIA' ? 'warn' : 'info' }; } },
  { id: 'mess', label: 'MESS', reference: 'Johansen 1990 — a decision aid only',
    compute: (a) => { const v = mess(a, age.ageYears); return v === null ? null : { value: v, band: v >= 7 ? '≥ 7: amputation often predicted — senior joint decision' : '< 7: salvage usually attempted', tone: v >= 7 ? 'danger' : 'ok' }; } },
];

// ── alerts ───────────────────────────────────────────────────────────────

const flags = (age: AgeProfile): FlagRule[] => [
  { severity: 'urgent', text: 'Pulseless limb — revascularise (shunt) within 3–4 hours of injury, before or with fixation; vascular surgery now', when: pulseless },
  { severity: 'urgent', text: 'Compartment syndrome signs — fasciotomy now (all compartments)', when: (a) => compartment(a) || has(a, INJ, 'compartments', 'Tense / pain on passive stretch') },
  { severity: 'urgent', text: 'No antibiotic yet — give IV antibiotics now (target within 1 hour of injury)', when: (a) => !abxGiven(a) },
  { severity: 'warning', text: 'Antibiotic later than 1 hour after the injury — document the reason; infection risk rises with delay', when: (a) => (abxHours(a) ?? 0) > 1 },
  { severity: 'urgent', text: 'Gross contamination — immediate debridement (not wait for the 12-hour window)', when: (a) => gross(a) && !has(a, P, 'debride_time', 'Done — immediately (gross contamination / vascular)') && !has(a, P, 'debride_time', 'Done') },
  { severity: 'warning', text: 'High-energy open fracture not yet debrided — debridement within 12 hours by senior orthopaedic and plastic surgeons together', when: (a) => grade3(a) && has(a, P, 'debride_time', 'Not yet booked') },
  { severity: 'warning', text: 'Gustilo IIIB — definitive soft-tissue cover within 72 hours (ideally fix and flap together); refer to the orthoplastic team now', when: (a) => gustilo(a) === 'IIIB' },
  { severity: 'warning', text: 'MESS 7 or more — a senior joint decision on salvage versus primary amputation, with the patient; never on the score alone', when: (a) => (mess(a, age.ageYears) ?? 0) >= 7 },
  { severity: 'warning', text: 'Wound not photographed — photograph it at the next dressing; do not re-expose repeatedly', when: (a) => has(a, INJ, 'photo', 'No') },
  { severity: 'warning', text: 'Nerve deficit — document clearly before any block; explore at debridement', when: (a) => list(a, INJ, 'nerves').length > 0 },
  { severity: 'warning', text: 'No joint orthopaedic–plastic surgery plan — agree and document it before the first debridement', when: (a) => has(a, P, 'joint', 'Not yet') && grade3(a) },
];

// ── plan ─────────────────────────────────────────────────────────────────

const plan = (): PlanRule[] => [
  { domain: 'Infection control and antimicrobials', priority: 'urgent', text: 'IV antibiotics within 1 hour of injury (open-fracture pack: co-amoxiclav 1.2 g 8-hourly or cefuroxime 1.5 g 8-hourly; clindamycin 600 mg 8-hourly if penicillin allergic), continued until soft-tissue closure, at most 72 h from injury; gentamicin 1.5 mg/kg at the first debridement (Gustilo III); gentamicin 1.5 mg/kg + vancomycin 1 g (or teicoplanin 800 mg) at definitive fixation / soft-tissue closure for every open fracture, not continued after', why: 'BAPRAS / BOAST open fractures', when: () => true },
  { domain: 'Infection control and antimicrobials', text: 'Tetanus toxoid ± human tetanus immunoglobulin (contaminated or delayed wounds)', when: (a) => has(a, PT, 'tetanus', 'Not up to date / unknown') || gross(a) },
  { domain: 'Surgical / wound management', text: 'Emergency room: remove gross contamination only, photograph, cover with saline-soaked gauze and an occlusive film, splint, document neurovascular status before and after splinting', why: 'BOAST 4', when: (a) => !has(a, INJ, 'dressing', 'Gross contamination removed, saline-soaked gauze and film, splinted') },
  { referrals: refer(UNIT.orthopaedics, 'emergency'), domain: 'Surgical / wound management', priority: 'urgent', text: (a) => `Debridement by senior orthopaedic and plastic surgeons together: ${gross(a) || pulseless(a) ? 'IMMEDIATELY (gross contamination / vascular injury)' : grade3(a) ? 'within 12 hours (high-energy)' : 'within 24 hours (low-energy)'}`, why: 'BOAST 4', when: (a) => !has(a, P, 'debride_time', 'Done') && !has(a, P, 'debride_time', 'Done — immediately (gross contamination / vascular)') },
  { domain: 'Surgical / wound management', text: 'Debridement technique: extend the wound along fasciotomy lines, excise all devitalised tissue and bone fragments without soft-tissue attachment, washout with 6 L+ of saline (low pressure), tissue samples for culture', when: () => true },
  { domain: 'Surgical / wound management', text: 'Skeletal stabilisation at the first debridement (temporary external fixator if definitive cover is not done at the same time)', when: () => true },
  { domain: 'Surgical / wound management', text: 'Definitive soft-tissue cover within 72 hours (and definitive fixation with it — "fix and flap"); negative-pressure dressing only as a short bridge', why: 'BOAST 4', when: grade3 },
  { referrals: refer(UNIT.vascular, 'emergency'), domain: 'Surgical / wound management', priority: 'urgent', text: 'Arterial injury: temporary vascular shunt to restore flow within 3–4 hours, then fixation and definitive repair; four-compartment fasciotomy after revascularisation', when: pulseless },
  { domain: 'Investigations', kind: 'investigation', text: 'X-rays: two orthogonal views including the joints above and below', when: (a) => !has(a, INJ, 'xray', 'Two views incl. joints above and below') },
  { domain: 'Investigations', kind: 'investigation', text: 'CT for intra-articular or complex fractures (and the trauma CT in polytrauma)', when: (a) => has(a, INJ, 'ct', 'Requested') || bones(a).some(b => /Ankle|Patella|Pelvis|Wrist/.test(b)) },
  { domain: 'Investigations', kind: 'investigation', text: 'CT angiogram if pulses are absent or asymmetric and the limb is perfused (do not delay a shunt for an ischaemic limb)', when: (a) => has(a, INJ, 'perfusion', 'Reduced pulse, perfusion normal') || has(a, INJ, 'vessel', 'Not yet assessed') },
  { domain: 'Investigations', kind: 'investigation', text: 'Full blood count, urea and electrolytes, group and cross-match, coagulation', when: (a) => n(a, RED, 'hb') === null },
  { domain: 'Investigations', kind: 'investigation', text: 'Blood glucose / HbA1c', when: diabetic },
  { domain: 'Rehabilitation and function', text: 'Neurovascular and compartment observations hourly for 24 h (pain on passive stretch, pressure, pulses, sensation)', when: () => true },
  { referrals: refer(UNIT.physio), domain: 'Rehabilitation and function', text: 'Elevate the limb; physiotherapy and a weight-bearing plan from the orthopaedic team after fixation', when: () => true },
  { domain: 'Comorbidity and metabolic optimisation', text: 'Stop smoking — it doubles non-union and flap failure; nicotine replacement', when: (a) => conds(a).includes('Smoker') },
  { domain: 'Comorbidity and metabolic optimisation', text: 'Glycaemic control: capillary glucose before meals; target 6–10 mmol/L', when: diabetic },
  { domain: 'Analgesia and comfort', text: 'Analgesia early (IV opioid titrated; regional block only after the neurovascular and compartment assessment is documented)', when: () => true },
  { domain: 'Counselling, education and consent', text: 'Explain: several operations, the risk of infection and non-union, flap surgery, months of rehabilitation; in a mangled limb, salvage versus amputation discussed honestly', when: () => true },
  { domain: 'Follow-up and safety-netting', text: 'Fracture clinic and plastic surgery follow-up; watch for deep infection (pain, discharge, fever) and non-union', when: () => true },
];

// ── patient handout (plain words; English, Igbo, Pidgin) ───────────────────────────────

export function openFractureHandout(a: Answers, age: AgeProfile, lang: HandoutLang = 'en'): ConditionHandout | null {
  const b = bones(a);
  if (!b.length) return null;
  const T = handoutT(lang);
  const kid = age.under16;
  const your = kid ? 'your child\'s' : 'your';
  const limb = lowerLimb(a) ? 'leg' : 'arm';
  const fix = String(ans(a, P, 'fixation') || '');
  const frame = /external fix/i.test(fix);
  const cover = String(ans(a, P, 'cover_plan') || '');
  const sections: ConditionHandout['sections'] = [];

  sections.push({ title: kid ? 'Your child\'s injury' : 'Your injury', lines: [
    T('An open fracture: the broken bone ({bones}) is open to the outside through a wound in the skin, so germs can reach the bone.', { bones: b.map(x => T(x.toLowerCase())).join(', ') }),
    'It usually needs more than one operation: to clean the wound, to hold the bone still, and to cover the wound.',
    ...(cover === 'Split-skin graft' ? ['The wound will be covered with a thin layer of skin taken from another part of the body (a skin graft).'] : []),
    ...(['Local flap', 'Free flap', 'Fix and flap together (within 72 h)'].includes(cover) ? ['The wound will be covered with a flap — healthy skin and tissue moved over the bone with its own blood supply.'] : []),
    'Healing takes months. The bone can be slow to join, and infection is the main risk.',
  ] });

  if (frame) sections.push({ title: 'The metal frame (external fixator)', lines: [
    'The frame holds the bone still while it heals. Never loosen or adjust it.',
    'The nurses will show you how to keep the skin around the pins clean.',
    'Tell us if the skin around a pin goes red, swollen or painful, or leaks pus.',
  ] });

  sections.push({ title: 'Antibiotics', lines: [
    'Antibiotics were given through a drip to prevent infection. They are stopped about 3 days after the injury, or once the wound is closed.',
    'Take only the medicines on the discharge list.',
  ] });

  sections.push({ title: kid ? 'Looking after the ' + limb : `Looking after your ${limb}`, lines: [
    `Keep the ${limb} raised on pillows when resting — it helps the swelling go down.`,
    lowerLimb(a)
      ? `Do not put weight on the leg until the bone doctors tell ${kid ? 'you how much your child may' : 'you how much you may'}. Use crutches or a frame as the physiotherapist shows.`
      : 'Do not lift, push or lean on the arm until the bone doctors say so.',
    'Do the exercises the physiotherapist teaches, every day.',
    'Keep the dressing clean and dry, and do not open it yourself.',
    ...(conds(a).includes('Smoker') && !kid ? ['Stop smoking — it doubles the chance of the bone not healing and of the flap failing. Ask us for help.'] : []),
    ...(diabetic(a) ? ['Keep the blood sugar under control — take the diabetes medicines every day.'] : []),
    'Eat a protein food at every meal: eggs, fish, beans, chicken, milk, groundnut.',
  ] });

  sections.push({ title: 'Your clinic visits', lines: [
    `Keep every appointment at the fracture clinic and the plastic surgery clinic — ${your} bone and wound are checked each time.`,
  ] });

  sections.push({ title: 'Come back the same day if', lines: [
    'Pain getting much worse, or not eased by the pain medicine.',
    `The fingers or toes go cold, pale, blue or numb, or ${kid ? 'your child cannot' : 'you cannot'} move them.`,
    'Fever, a bad smell, or pus or fluid leaking from the wound or a pin site.',
    ...(lowerLimb(a) ? ['The calf swells or hurts, or chest pain or difficulty breathing (a possible blood clot).'] : []),
    'Heavy bleeding — press firmly on it and come at once.',
  ] });
  // Every title and line goes through T (keyed by its exact English); lines built
  // from lists were translated above.
  return finishHandout({ title: T(kid ? 'Looking after your child\'s open fracture' : 'Looking after your open fracture'), sections: sections.map(s => ({ title: T(s.title), lines: s.lines.map(l => T(l)) })) }, lang);
}

const REFS = [
  'BOAST 4 / BAPRAS–BOA Standards for the Management of Open Fractures (2017; 2020)',
  'NICE NG37 — Fractures (complex): assessment and management (2016)',
  'Gustilo RB, Anderson JT 1976; Gustilo RB, Mendoza RM, Williams DN 1984 — classification of open fractures',
  'Johansen K et al. Objective criteria accurately predict amputation following lower extremity trauma (MESS). J Trauma 1990',
  'NICE NG89 — Venous thromboembolism in over 16s (lower-limb immobilisation)',
];

export const OPEN_FRACTURE_DEF: ConditionReviewDef = {
  id: OPEN_FRACTURE_ID,
  title: 'Open fracture review',
  short: 'Open fracture',
  icon: '🦴',
  subtitle: 'BOAST 4 · Gustilo–Anderson · MESS · fix and flap within 72 h',
  description: 'ATLS red flags, timeline to antibiotics, the wound (size, contamination, cover), perfusion, nerves and compartments, Gustilo grade and MESS, debridement timing and the joint orthoplastic plan — with antibiotics, nutrition, fluids and DVT prophylaxis.',
  sections: () => sections(),
  scores,
  flags,
  plan: () => plan(),
  confirmed: 'Content confirmed by the owner (30 Dec 2026). Suggestions only: the clinician examines, decides and signs.',
  references: REFS,
  counselling: ['What an open fracture means and why it is urgent', 'Operations: clean-out, fixation and cover', 'Infection and non-union risks', 'Stopping smoking', 'Rehabilitation and weight-bearing', 'Salvage or amputation (mangled limb)', 'Warning signs: pain, swelling, fever, discharge'],
  diagnosis: (a) => {
    const b = bones(a);
    if (!b.length) return null;
    const side = ans(a, INJ, 'side');
    const g = gustilo(a);
    const parts = [`Open fracture — ${side ? `${String(side).toLowerCase()} ` : ''}${b.join(', ').toLowerCase()}${g ? `, Gustilo–Anderson ${g}` : ''}`];
    if (gross(a)) parts.push('grossly contaminated');
    if (pulseless(a)) parts.push('vascular injury');
    if (list(a, INJ, 'nerves').length) parts.push('nerve deficit');
    const h = hours(a); if (h !== null) parts.push(`${h} h since injury`);
    return parts.join('; ');
  },
  infection: (): InfectionKind => 'open_fracture',
  pain: (a): PainSeverity | null => { const p = n(a, P, 'pain'); return p === null ? null : p >= 7 ? 'severe' : p >= 4 ? 'moderate' : 'mild'; },
  allergies: (a) => String(ans(a, PT, 'allergies') || ''),
  comorbidityText: (a) => [diabetic(a) ? 'diabetes' : '', conds(a).includes('Sickle cell disease') ? 'sickle cell' : ''].filter(Boolean).join(' '),
  nutrition: (a) => ({
    diabetes: diabetic(a),
    stress: emergency(a).includes('Other life-threatening injury (head, chest, abdomen, pelvis)') || has(a, RED, 'atls', 'Done — other injuries (note)') ? 'multiple_trauma' : 'major_surgery',
    mobility: lowerLimb(a) ? 'bedbound' : 'ambulatory',
    labs: { ...(n(a, RED, 'hb') !== null ? { hbGL: n(a, RED, 'hb')! * 10 } : {}) },
  }),
  nilByMouth: (a) => has(a, 'nutrition', 'intake', 'Nil by mouth / tube fed') || !['Done', 'Done — immediately (gross contamination / vascular)'].includes(ans(a, P, 'debride_time')),
  bleedingRisk: (a) => emergency(a).includes('Haemorrhagic shock') || emergency(a).includes('Other life-threatening injury (head, chest, abdomen, pelvis)'),
  vteFloor: (a) => (lowerLimb(a) ? { band: 'high', why: 'lower-limb fracture / immobilisation (NICE NG89)' } : null),
  handout: (a, age, lang) => openFractureHandout(a, age, lang),
  handoutLangs: HANDOUT_LANGS,
  differentials: () => [
    { id: 'compartment', label: 'Compartment syndrome (an open wound does not decompress it)', clue: 'pain out of proportion, pain on passive stretch, tense compartment, rising analgesia needs', test: 'Clinical; compartment pressure (ΔP < 30 mmHg) if unclear — fasciotomy', mustExclude: true },
    { referrals: refer(UNIT.vascular, 'emergency'), id: 'vascular', label: 'Arterial injury', clue: 'absent or asymmetric pulses, ABPI < 0.9, expanding haematoma, knee dislocation', test: 'Pulses, ABPI, CT angiogram; vascular surgery', mustExclude: true },
    { id: 'nerve', label: 'Nerve injury', clue: 'numbness, weakness distal to the fracture', test: 'Document sensation and power before any block; explore at debridement' },
    { id: 'missed', label: 'Missed injuries elsewhere (other fractures, head, chest, abdomen, spine)', clue: 'high-energy mechanism, distracting injury, reduced consciousness', test: 'ATLS primary and secondary survey; tertiary survey within 24 h', mustExclude: true },
    { id: 'pathological', label: 'Pathological fracture (tumour, osteomyelitis, sickle bone)', clue: 'low-energy injury, pre-existing pain, lytic lesion on X-ray', test: 'X-ray review; biopsy at debridement if suspicious' },
    { id: 'fat_embolism', label: 'Fat embolism syndrome', clue: 'long-bone fracture, then hypoxia, confusion and petechiae at 24–72 h', test: 'Oxygen saturation monitoring; clinical criteria (Gurd)' },
  ],
  bundle: () => [
    { id: 'abx1h', label: 'IV antibiotics within 1 hour of injury', urgent: true, why: 'BOAST 4' },
    { id: 'tetanus', label: 'Tetanus status checked; toxoid ± immunoglobulin' },
    { id: 'photo', label: 'Wound photographed, then covered (saline gauze + film)' },
    { id: 'splint', label: 'Splinted; neurovascular status before and after' },
    { id: 'xray', label: 'X-rays including the joints above and below' },
    { id: 'theatre', label: 'Debridement booked with orthopaedics and plastics together' },
    { id: 'nv_obs', label: 'Hourly neurovascular / compartment observations' },
    { id: 'tertiary', label: 'Tertiary survey within 24 hours (missed injuries)' },
    { id: 'cover72', label: 'Definitive cover planned within 72 hours', when: grade3 },
    { id: 'vte', label: 'VTE prophylaxis prescribed (unless bleeding)', when: lowerLimb },
  ],
};
