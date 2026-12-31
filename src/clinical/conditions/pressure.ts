/**
 * Pressure injury review.
 *
 * Drafted from the EPUAP / NPIAP / PPPIA International Guideline 2019
 * (Prevention and Treatment of Pressure Ulcers/Injuries), the NPIAP 2016
 * staging system, the Braden Scale and the PUSH tool, with the reconstructive
 * pathway for stage 3–4 injuries (debridement, optimisation, flap closure).
 * Content confirmed by the owner 30 Dec 2026.
 *
 * Red flags first, then the patient and why they are immobile (continence,
 * sensation, spasticity), the injury and its stage, measurements, tissue and
 * infection (shared with the wound review), pressure risk and the support
 * surface, pain and the surgical decision, then today's management.
 */
import { ans, bradenQuestions, bradenScore, has, multi, n, note, num, sel, text } from '../templates/common';
import type { Answers, FlagRule, PlanRule, ScoreDef, TemplateSection } from '../templates/types';
import { areaScore, infectionLevel, infectionScore, pushScore, woundArea, woundSections } from '../templates/woundReview';
import type { InfectionKind, PainSeverity } from '../prescribing/quickPacks';
import type { ConditionHandout, ConditionReviewDef, HandoutLang } from './types';
import { finishHandout, handoutT, HANDOUT_LANGS } from './handoutLanguages';
import { refer, UNIT } from './referralUnits';

export const PRESSURE_ID = 'pressure_injury';

const RED = 'pi_red', PT = 'pi_pt', ULC = 'pi_ulcer', RISK = 'pi_risk', CARE = 'pi_care', BED = 'bed', INF = 'infection';

export const PI_EMERGENCY = [
  'Sepsis signs (confused, low blood pressure, rigors)', 'Crepitus / gas in the tissues', 'Rapidly spreading redness or necrosis',
  'Abscess / fluctuance', 'Bleeding from the wound',
  'Autonomic dysreflexia (spinal injury at T6 or above: pounding headache, high BP, flushing)',
];
export const STAGES = [
  'Stage 1 — intact skin, non-blanchable redness',
  'Stage 2 — partial-thickness skin loss, dermis exposed',
  'Stage 3 — full-thickness skin loss (fat visible; no fascia, muscle or bone)',
  'Stage 4 — full-thickness tissue loss (fascia, muscle, tendon, cartilage or bone)',
  'Unstageable — base hidden by slough or eschar',
  'Deep tissue injury — intact skin, deep red, maroon or purple',
];
const SITES = ['Sacrum / coccyx', 'Ischial tuberosity', 'Greater trochanter', 'Heel', 'Malleolus / ankle', 'Occiput', 'Scapula', 'Elbow', 'Spine (spinous processes)', 'Under a medical device', 'Other'];
const SCI = ['Spinal cord injury — paraplegia', 'Spinal cord injury — tetraplegia'];
const IMMOBILITY = [...SCI, 'Stroke', 'Head injury / reduced consciousness', 'Fracture / orthopaedic immobilisation', 'Critical illness / ICU', 'Frailty / old age', 'Neurological disease (MS, neuropathy, other)', 'Other'];
const SURFACES = ['Ordinary hospital / home mattress', 'High-specification foam mattress', 'Alternating-pressure air mattress', 'Low-air-loss / air-fluidised bed', 'Hard bed / mat on the floor'];
const ACTIVE = ['Alternating-pressure air mattress', 'Low-air-loss / air-fluidised bed'];

const list = (a: Answers, s: string, q: string): string[] => (Array.isArray(ans(a, s, q)) ? ans(a, s, q) : []).filter((x: string) => x !== 'None');

// ── sections ────────────────────────────────────────────────────────────

export const pressureSections = (): TemplateSection[] => {
  const generic = woundSections();
  const pick = (id: string) => generic.find(s => s.id === id)!;
  return [
    {
      id: RED, title: 'Red flags — check first',
      subtitle: 'Any of these: same-day senior surgical review.',
      questions: [
        num('temp', 'Temperature', '°C', { required: true }),
        num('hr', 'Heart rate', '/min', { required: true }),
        num('rr', 'Respiratory rate', '/min'),
        num('sbp', 'Systolic blood pressure', 'mmHg'),
        num('wbc', 'White cell count', '× 10⁹/L'),
        multi('emergency', 'Limb- or life-threatening findings', ['None', ...PI_EMERGENCY], { required: true, redFlags: PI_EMERGENCY }),
      ],
    },
    {
      id: PT, title: 'The patient and why they are immobile',
      questions: [
        multi('immobility', 'Cause of immobility', IMMOBILITY, { required: true }),
        text('sci_level', 'Level of the spinal cord injury and when', { showIf: { q: 'immobility', in: SCI }, placeholder: 'e.g. T10 complete, March 2026' }),
        sel('sensation', 'Sensation over the injury', ['Normal', 'Reduced', 'Absent'], { required: true }),
        sel('urine', 'Bladder', ['Continent', 'Incontinent', 'Urethral catheter', 'Suprapubic catheter', 'Intermittent self-catheterisation'], { required: true }),
        sel('faeces', 'Bowels', ['Continent', 'Incontinent', 'Bowel programme', 'Stoma'], { required: true, redFlags: ['Incontinent'] }),
        sel('spasm', 'Spasticity and contractures', ['None', 'Spasms / spasticity', 'Fixed contractures', 'Both']),
        sel('acquired', 'Where the injury started', ['At home / in the community', 'In this hospital', 'In another hospital', 'In a care home'], { required: true }),
        sel('dm', 'Diabetes', ['No', 'Type 2', 'Type 1', 'Unknown']),
        num('hba1c', 'HbA1c', '%'),
        num('rbs', 'Random blood glucose', 'mmol/L'),
        num('hb', 'Haemoglobin', 'g/dL'),
        num('albumin', 'Serum albumin', 'g/L'),
        num('creat', 'Creatinine', 'µmol/L'),
        num('egfr', 'eGFR', 'mL/min/1.73 m²'),
        sel('kidney', 'Kidney disease', ['None known', 'CKD — not on dialysis', 'On dialysis', 'Unknown']),
        sel('smoking', 'Smoking', ['Never', 'Ex-smoker', 'Current smoker'], { redFlags: ['Current smoker'] }),
        sel('carer', 'Care at home', ['Family carer available', 'Paid carer', 'Lives alone — no carer', 'Not going home yet']),
        text('allergies', 'Allergies', { required: true, placeholder: 'None known, or list them (e.g. penicillin — rash)' }),
        note('meds', 'All current medicines', { required: true }),
      ],
    },
    {
      id: ULC, title: 'The pressure injury',
      subtitle: 'Stage each injury separately; record the worst here and the others in the notes.',
      questions: [
        num('n_ulcers', 'Number of pressure injuries', ''),
        sel('site', 'Site (the worst injury)', SITES, { required: true }),
        sel('side', 'Side', ['Midline', 'Right', 'Left', 'Both'], { required: true }),
        sel('stage', 'Stage (NPIAP)', STAGES, { required: true, redFlags: [STAGES[3], STAGES[5]] }),
        sel('heel_eschar', 'Heel eschar', ['None', 'Stable — dry, adherent, intact, no redness', 'Unstable — boggy, soft, draining or red at the edge'], { showIf: { q: 'site', in: ['Heel'] }, redFlags: ['Unstable — boggy, soft, draining or red at the edge'] }),
        num('duration_wk', 'Duration', 'weeks', { required: true }),
        sel('trajectory', 'Since the last review', ['First review', 'Improving', 'Static', 'Deteriorating'], { required: true, redFlags: ['Deteriorating'] }),
        sel('probe', 'Probe-to-bone test', ['Negative', 'Positive — bone felt', 'Not done'], { redFlags: ['Positive — bone felt'] }),
        sel('osteo_img', 'Imaging for osteomyelitis', ['Not done', 'X-ray — no bone changes', 'X-ray — bone changes', 'MRI — osteomyelitis', 'MRI — no osteomyelitis'], { redFlags: ['X-ray — bone changes', 'MRI — osteomyelitis'] }),
        num('crp', 'CRP', 'mg/L'),
        num('esr', 'ESR', 'mm/h'),
        sel('bone_bx', 'Bone biopsy', ['Not done', 'Taken', 'Result available (note)']),
        text('bone_result', 'Bone biopsy result', { showIf: { q: 'bone_bx', in: ['Result available (note)'] } }),
      ],
    },
    pick('measure'),
    pick('bed'),
    pick('infection'),
    {
      id: RISK, title: 'Pressure risk and the support surface',
      subtitle: 'Braden — 18 or below is at risk; 12 or below is high risk.',
      questions: [
        ...bradenQuestions(),
        sel('surface', 'Mattress now', SURFACES, { required: true }),
        sel('reposition', 'Repositioning now', ['Not being turned', 'Irregularly', 'Every 4 hours', 'Every 2–3 hours', 'Turns self'], { required: true, redFlags: ['Not being turned'] }),
        sel('cushion', 'Sitting', ['Not sitting yet', 'Sits with no cushion', 'Sits on an ordinary cushion', 'Pressure-redistributing cushion (foam / air)']),
        sel('heels', 'Heels', ['Off-loaded (boot or pillow under the calves)', 'Resting on the mattress']),
        sel('masd', 'Moisture-associated skin damage', ['None', 'Incontinence-associated dermatitis', 'Sweat / intertrigo', 'Maceration around the wound']),
      ],
    },
    {
      id: CARE, title: 'Pain and the surgical decision',
      questions: [
        num('pain', 'Pain at rest', '/10'),
        num('pain_dressing', 'Pain at dressing change', '/10'),
        sel('turn_help', 'Can the patient or a carer reposition', ['Yes — independently', 'With help', 'No']),
        sel('surgery', 'Surgery', ['Not yet considered', 'Heal without surgery', 'Candidate for debridement and flap closure', 'Not fit for surgery / palliative goal'], { required: true }),
      ],
    },
    pick('manage'),
  ];
};

// ── derived findings ─────────────────────────────────────────────────────

/** 1–4, 'U' (unstageable), 'DTI' (deep tissue injury) or null. */
export function stageOf(a: Answers): 1 | 2 | 3 | 4 | 'U' | 'DTI' | null {
  const s = ans(a, ULC, 'stage');
  if (typeof s !== 'string') return null;
  if (s.startsWith('Unstageable')) return 'U';
  if (s.startsWith('Deep tissue')) return 'DTI';
  const k = Number(s.split(' ')[1]);
  return k >= 1 && k <= 4 ? (k as 1 | 2 | 3 | 4) : null;
}
const fullThickness = (a: Answers) => { const s = stageOf(a); return s === 3 || s === 4 || s === 'U'; };
const emergency = (a: Answers) => list(a, RED, 'emergency');
const site = (a: Answers): string => String(ans(a, ULC, 'site') || '');
const heel = (a: Answers) => site(a) === 'Heel';
const stableHeelEschar = (a: Answers) => heel(a) && has(a, ULC, 'heel_eschar', 'Stable — dry, adherent, intact, no redness');
const unstableHeelEschar = (a: Answers) => heel(a) && has(a, ULC, 'heel_eschar', 'Unstable — boggy, soft, draining or red at the edge');
const sci = (a: Answers) => list(a, PT, 'immobility').some(x => SCI.includes(x));
const sitting = (a: Answers) => ['Ischial tuberosity', 'Sacrum / coccyx'].includes(site(a));
const pelvic = (a: Answers) => ['Sacrum / coccyx', 'Ischial tuberosity', 'Greater trochanter'].includes(site(a));
const faecalSoiling = (a: Answers) => has(a, PT, 'faeces', 'Incontinent') && ['Sacrum / coccyx', 'Ischial tuberosity'].includes(site(a));
const hasDm = (a: Answers) => ['Type 2', 'Type 1'].includes(ans(a, PT, 'dm'));
const ckd = (a: Answers) => ['CKD — not on dialysis', 'On dialysis'].includes(ans(a, PT, 'kidney')) || (n(a, PT, 'egfr') ?? 99) < 60;
const crepitus = (a: Answers) => emergency(a).includes('Crepitus / gas in the tissues') || has(a, INF, 'spreading', 'Crepitus');
const sepsis = (a: Answers) => infectionLevel(a) === 'systemic' || emergency(a).includes('Sepsis signs (confused, low blood pressure, rigors)');
const spreading = (a: Answers) => infectionLevel(a) === 'spreading' || emergency(a).includes('Rapidly spreading redness or necrosis');

export const osteomyelitisLikely = (a: Answers): boolean =>
  has(a, ULC, 'probe', 'Positive — bone felt') || has(a, ULC, 'osteo_img', 'X-ray — bone changes') || has(a, ULC, 'osteo_img', 'MRI — osteomyelitis')
  || (stageOf(a) === 4 && has(a, BED, 'exposed', 'Bone'));

const bradenTotal = (a: Answers): number | null => bradenScore(RISK).compute(a)?.value as number ?? null;
const activeSurface = (a: Answers) => ACTIVE.includes(ans(a, RISK, 'surface'));
const notDone = (a: Answers, s: string, q: string) => { const v = ans(a, s, q); return !v || v === 'Not done'; };

// ── scores ───────────────────────────────────────────────────────────────

const STAGE_SHORT: Record<string, string> = { 1: 'Stage 1', 2: 'Stage 2', 3: 'Stage 3', 4: 'Stage 4', U: 'Unstageable', DTI: 'Deep tissue injury' };

export const pressureScores: ScoreDef[] = [
  {
    id: 'npiap_stage', label: 'NPIAP stage', reference: 'NPIAP pressure injury staging (2016)',
    compute: (a) => {
      const s = stageOf(a);
      if (s === null) return null;
      const band = s === 1 ? 'intact skin' : s === 2 ? 'partial thickness' : s === 'DTI' ? 'may evolve rapidly' : s === 'U' ? 'full thickness until proved otherwise' : 'full thickness';
      return { value: STAGE_SHORT[String(s)], band, tone: s === 4 || s === 'U' ? 'danger' : s === 3 || s === 'DTI' ? 'warn' : 'info' };
    },
  },
  bradenScore(RISK),
  pushScore,
  areaScore,
  infectionScore,
];

// ── alerts ───────────────────────────────────────────────────────────────

export const pressureFlags: FlagRule[] = [
  { severity: 'urgent', text: 'Infected pressure injury with sepsis — sepsis pathway, blood cultures, IV antibiotics and urgent surgical debridement / drainage', when: sepsis },
  { severity: 'urgent', text: 'Crepitus or rapidly spreading necrosis — exclude necrotising soft-tissue infection (surgical emergency)', when: (a) => crepitus(a) || emergency(a).includes('Rapidly spreading redness or necrosis') },
  { severity: 'urgent', text: 'Autonomic dysreflexia — sit the patient up, loosen clothing, find the trigger (bladder, bowel, the wound); treat the blood pressure now', when: (a) => emergency(a).some(e => /dysreflexia/.test(e)) },
  { severity: 'urgent', text: 'Unstable heel eschar (boggy, draining or red at the edge) — debride and check the foot pulses / ABPI', when: unstableHeelEschar },
  { severity: 'warning', text: 'Osteomyelitis likely (probe-to-bone, imaging or exposed bone) — bone biopsy for histology and culture', when: osteomyelitisLikely },
  { severity: 'warning', text: 'Braden 12 or below — high risk of further pressure injuries: check every bony prominence at each turn', when: (a) => (bradenTotal(a) ?? 99) <= 12 },
  { severity: 'warning', text: 'Faecal incontinence soiling a sacral / ischial wound — bowel programme or faecal management system; it will not heal soiled', when: faecalSoiling },
  { severity: 'warning', text: 'Not being turned — start a repositioning schedule today', when: (a) => has(a, RISK, 'reposition', 'Not being turned') },
  { severity: 'warning', text: 'Deep tissue injury — may open into a stage 3–4 injury within days; off-load completely and recheck daily', when: (a) => stageOf(a) === 'DTI' },
  { severity: 'warning', text: 'No progress in 2 weeks — reassess the cause, pressure off-loading, infection, nutrition and continence (EPUAP/NPIAP 2019)', when: (a) => ['Static', 'Deteriorating'].includes(ans(a, ULC, 'trajectory')) && (n(a, ULC, 'duration_wk') ?? 0) >= 2 },
  { severity: 'warning', text: 'Hospital-acquired pressure injury — complete an incident report', when: (a) => has(a, PT, 'acquired', 'In this hospital') },
  { severity: 'warning', text: 'Raised / everted edge in a long-standing wound — biopsy the edge (Marjolin ulcer)', when: (a) => has(a, BED, 'edge', 'Raised / everted (? malignancy)') },
];

// ── plan ─────────────────────────────────────────────────────────────────

export const pressurePlan: PlanRule[] = [
  // Pressure off-loading — the treatment
  { domain: 'Rehabilitation and function', text: (a) => `Reposition every 2 hours${activeSurface(a) ? ' (up to 4-hourly on an active air mattress if the skin tolerates it)' : ''}: 30° tilted side-lying, never on the injury or a red area; head of the bed at 30° or lower`, why: 'EPUAP/NPIAP 2019 — repositioning', when: (a) => !!stageOf(a) },
  { domain: 'Rehabilitation and function', priority: 'urgent', text: 'Active support surface (alternating-pressure air mattress) — stage 3, 4, unstageable or deep tissue injury, several injuries, or cannot be turned off the injury', why: 'EPUAP/NPIAP 2019 — support surfaces',
    when: (a) => (fullThickness(a) || stageOf(a) === 'DTI' || (n(a, ULC, 'n_ulcers') ?? 1) > 1) && !activeSurface(a) },
  { domain: 'Rehabilitation and function', text: 'High-specification reactive foam mattress at the least (replace an ordinary mattress or a hard bed)', why: 'EPUAP/NPIAP 2019',
    when: (a) => ['Ordinary hospital / home mattress', 'Hard bed / mat on the floor'].includes(ans(a, RISK, 'surface')) && !fullThickness(a) },
  { domain: 'Rehabilitation and function', text: 'Sitting: pressure-redistributing cushion; limit sitting to 60 minutes up to 3 times a day while an ischial / sacral injury is open; pressure-relief lifts or leans every 15 minutes', why: 'EPUAP/NPIAP 2019 — seating',
    when: (a) => sitting(a) && !has(a, RISK, 'cushion', 'Not sitting yet') },
  { domain: 'Rehabilitation and function', text: 'Off-load the heels completely: heel-suspension boot, or a pillow under the calves with the knee slightly bent', when: (a) => heel(a) || has(a, RISK, 'heels', 'Resting on the mattress') },
  { referrals: refer(UNIT.physio, UNIT.rehab), domain: 'Rehabilitation and function', text: 'Spasticity / contractures: physiotherapy, positioning splints; review antispasmodics (baclofen) with the rehabilitation team', when: (a) => ['Spasms / spasticity', 'Fixed contractures', 'Both'].includes(ans(a, PT, 'spasm')) },
  { domain: 'Rehabilitation and function', text: 'Medical device injury: reposition or pad the device, rotate the site, check under it twice a day', when: (a) => site(a) === 'Under a medical device' },
  // The wound
  { domain: 'Surgical / wound management', text: 'Stage 1 / deep tissue injury: off-load completely, protect the skin (film or silicone foam), no massage; recheck daily', when: (a) => stageOf(a) === 1 || stageOf(a) === 'DTI' },
  { domain: 'Surgical / wound management', text: 'Stage 2: keep moist and protected (hydrocolloid, foam or hydrogel); no debridement needed', when: (a) => stageOf(a) === 2 },
  { domain: 'Surgical / wound management', text: 'Debride devitalised tissue (sharp at the bedside, or surgical for extensive slough / eschar, undermining or tunnelling); then fill the dead space and control exudate', why: 'EPUAP/NPIAP 2019 — wound bed preparation',
    when: (a) => fullThickness(a) && !stableHeelEschar(a) },
  { domain: 'Surgical / wound management', text: 'Stable heel eschar: leave it intact and dry — do not debride while it stays dry, adherent and without redness', why: 'EPUAP/NPIAP 2019', when: stableHeelEschar },
  { domain: 'Surgical / wound management', text: 'Negative-pressure wound therapy after debridement to reduce the wound and prepare for closure (not over untreated osteomyelitis or necrotic tissue)', when: (a) => stageOf(a) === 4 || (stageOf(a) === 3 && (woundArea(a) ?? 0) >= 10) },
  { domain: 'Surgical / wound management', text: 'Flap reconstruction once optimised — nutrition, continence and bowels, spasticity, infection and osteomyelitis treated, stopped smoking, patient and carers able to keep pressure off (e.g. gluteal rotation / V-Y advancement, posterior thigh or TFL flap)', why: 'Reconstructive pathway for stage 3–4 pressure injuries',
    when: (a) => has(a, CARE, 'surgery', 'Candidate for debridement and flap closure') || (stageOf(a) === 4 && pelvic(a) && !has(a, CARE, 'surgery', 'Not fit for surgery / palliative goal')) },
  { domain: 'Surgical / wound management', text: 'Goal is comfort: manage exudate and odour, dressings at the patient\'s pace, prevent new injuries', when: (a) => has(a, CARE, 'surgery', 'Not fit for surgery / palliative goal') },
  // Continence and skin
  { domain: 'Comorbidity and metabolic optimisation', text: 'Faecal soiling: bowel programme (timed evacuation), faecal management system for liquid stool; consider a defunctioning colostomy before flap closure if soiling continues', when: faecalSoiling },
  { domain: 'Comorbidity and metabolic optimisation', text: 'Urinary incontinence: absorbent pads changed promptly or a catheter while the wound is soiled; treat any urinary infection', when: (a) => has(a, PT, 'urine', 'Incontinent') },
  { domain: 'Surgical / wound management', text: 'Moisture-associated skin damage: pH-balanced cleanser, barrier cream or film after each episode', when: (a) => !!ans(a, RISK, 'masd') && ans(a, RISK, 'masd') !== 'None' },
  // Infection
  { domain: 'Infection control and antimicrobials', text: 'No systemic antibiotics for a pressure injury without spreading or systemic infection — cleanse, debride and use a topical antimicrobial if locally infected', why: 'EPUAP/NPIAP 2019 / IWII 2022', when: (a) => ['none', 'local'].includes(infectionLevel(a) || '') && !osteomyelitisLikely(a) },
  { domain: 'Infection control and antimicrobials', text: 'Spreading or systemic infection: tissue culture before the first dose, systemic antibiotics, review at 48–72 h; sacral and perineal wounds need anaerobic cover (add metronidazole)', priority: 'urgent', when: (a) => sepsis(a) || spreading(a) },
  { domain: 'Infection control and antimicrobials', text: 'Osteomyelitis: bone biopsy (histology and culture), resection of infected bone at debridement, then antibiotics targeted to the bone culture (usually 6 weeks; shorter after complete resection)', when: osteomyelitisLikely },
  // Investigations
  { domain: 'Investigations', kind: 'investigation', text: 'Full blood count', when: (a) => n(a, RED, 'wbc') === null && n(a, PT, 'hb') === null },
  { domain: 'Investigations', kind: 'investigation', text: 'CRP and ESR', when: (a) => fullThickness(a) && (n(a, ULC, 'crp') === null || n(a, ULC, 'esr') === null) },
  { domain: 'Investigations', kind: 'investigation', text: 'Urea, electrolytes and creatinine', when: (a) => n(a, PT, 'creat') === null && n(a, PT, 'egfr') === null },
  { domain: 'Investigations', kind: 'investigation', text: 'Serum albumin (before surgery — not a measure of nutrition on its own)', when: (a) => fullThickness(a) && n(a, PT, 'albumin') === null },
  { domain: 'Investigations', kind: 'investigation', text: 'HbA1c', when: (a) => hasDm(a) && n(a, PT, 'hba1c') === null },
  { domain: 'Investigations', kind: 'investigation', text: 'Plain X-ray, then MRI if unclear, of the bone under the injury for osteomyelitis', when: (a) => (stageOf(a) === 4 || has(a, ULC, 'probe', 'Positive — bone felt')) && notDone(a, ULC, 'osteo_img') },
  { domain: 'Investigations', kind: 'investigation', text: 'Bone biopsy for histology and culture at debridement', when: (a) => osteomyelitisLikely(a) && notDone(a, ULC, 'bone_bx') },
  { domain: 'Investigations', kind: 'investigation', priority: 'urgent', text: 'Blood cultures and lactate before antibiotics', when: sepsis },
  { domain: 'Investigations', kind: 'investigation', text: 'Urine microscopy and culture', when: (a) => ['Urethral catheter', 'Suprapubic catheter', 'Intermittent self-catheterisation'].includes(ans(a, PT, 'urine')) && sepsis(a) },
  { domain: 'Investigations', kind: 'investigation', text: 'ABPI / foot pulses before treating a heel injury', when: heel },
  // Metabolic
  { domain: 'Comorbidity and metabolic optimisation', text: 'Correct anaemia (haemoglobin below 10 g/dL) before flap surgery', when: (a) => (n(a, PT, 'hb') ?? 99) < 10 },
  { domain: 'Comorbidity and metabolic optimisation', text: 'Glycaemic control: capillary glucose before meals; target 6–10 mmol/L', when: hasDm },
  { domain: 'Comorbidity and metabolic optimisation', text: 'Stop smoking before any flap — cessation support and nicotine replacement', when: (a) => has(a, PT, 'smoking', 'Current smoker') },
  { domain: 'Comorbidity and metabolic optimisation', text: 'Kidney disease: renally adjusted doses; avoid NSAIDs', when: ckd },
  // Pain
  { domain: 'Analgesia and comfort', text: 'Analgesia 30–60 minutes before dressing changes and repositioning; atraumatic dressings', when: (a) => (n(a, CARE, 'pain_dressing') ?? 0) >= 4 || (n(a, CARE, 'pain') ?? 0) >= 4 },
  // Education and follow-up
  { domain: 'Counselling, education and consent', text: 'Teach the patient and carers: turning schedule, skin checks twice a day (mirror for the sacrum / ischium), keeping skin clean and dry, the equipment needed at home', when: (a) => !!stageOf(a) },
  { domain: 'Counselling, education and consent', text: 'Before flap surgery: explain the weeks of strict off-loading afterwards, the progressive sitting programme, and the high recurrence if pressure is not kept off', when: (a) => has(a, CARE, 'surgery', 'Candidate for debridement and flap closure') },
  { referrals: refer(UNIT.socialWork), domain: 'Psychological and social care', text: 'Home equipment (mattress, cushion, commode) and carer training arranged with the social worker before discharge', when: (a) => fullThickness(a) || has(a, PT, 'carer', 'Lives alone — no carer') },
  { domain: 'Follow-up and safety-netting', text: 'Reassess, measure (PUSH) and photograph weekly; if no progress in 2 weeks, re-evaluate the plan', why: 'EPUAP/NPIAP 2019', when: (a) => !!stageOf(a) },
  { domain: 'Follow-up and safety-netting', text: 'Come back the same day for fever, spreading redness, a new smell or discharge, or a new red / dark area that does not fade', when: (a) => !!stageOf(a) },
];

// ── patient handout (plain words; English, Igbo, Pidgin) ───────────────────────────────

export function pressureHandout(a: Answers, lang: HandoutLang = 'en'): ConditionHandout | null {
  const s = stageOf(a);
  if (s === null) return null;
  const mx = (a.manage || {}) as Record<string, any>;
  const dressing = [...(mx.primary || []), ...(mx.secondary || [])].join(' + ');
  const sections: ConditionHandout['sections'] = [];
  const T = handoutT(lang);
  const push = (s: { title: string; lines: string[] }) => sections.push({ title: T(s.title), lines: s.lines.map(l => T(l)) });
  push({ title: 'Your pressure sore', lines: [
    'A pressure sore comes from lying or sitting in one position for too long. The weight squeezes the blood out of the skin.',
    s === 1 ? 'The skin is damaged but not yet broken. Keep all pressure off it and it can recover.'
      : s === 'DTI' ? 'The damage is deep under the skin. It may open into a deep wound in the next few days — keep all pressure off it.'
      : s === 2 ? 'The top layer of skin has broken. It is a shallow wound.'
      : 'It is a deep wound. Deep sores take weeks or months to heal, and some need an operation.',
    ...(s === 1 || s === 'DTI' ? ['Do not rub or massage the red or dark area.'] : []),
    ...(dressing ? [T('The dressing: {dressing}{freq}.', { dressing, freq: mx.frequency ? T(', changed {f}', { f: T(String(mx.frequency).toLowerCase()) }) : '' })] : []),
    'Do not put herbs, powders, hot water, salt, kerosene or bleach on the sore.',
  ] });
  const turn: string[] = [
    activeSurface(a) ? 'Change position every 2 hours, day and night (on an air mattress, up to every 4 hours if the skin stays healthy).' : 'Change position every 2 hours, day and night.',
    'Lie tilted on one side, with a pillow behind the back. Never lie on the sore or on a red area.',
    'Keep the head of the bed low unless you are eating.',
  ];
  if ((fullThickness(a) || s === 'DTI' || (n(a, ULC, 'n_ulcers') ?? 1) > 1) && !activeSurface(a)) turn.push('You need an air mattress (an alternating-pressure mattress). We will help you get one.');
  else if (['Ordinary hospital / home mattress', 'Hard bed / mat on the floor'].includes(ans(a, RISK, 'surface')) && !fullThickness(a)) turn.push('Do not lie on a hard bed or a mat on the floor. You need a thick pressure-relieving foam mattress.');
  if (heel(a) || has(a, RISK, 'heels', 'Resting on the mattress')) turn.push('Keep your heels off the bed: put a pillow under the calves, with the knees slightly bent.');
  if (site(a) === 'Under a medical device') turn.push('Pad or move the device as the nurse shows you, and look under it twice a day.');
  push({ title: 'Keep the pressure off', lines: turn });
  if (sitting(a) && !has(a, RISK, 'cushion', 'Not sitting yet')) push({ title: 'Sitting', lines: [
    'Always sit on your pressure cushion.',
    'While the sore is open, sit for no more than 1 hour at a time, up to 3 times a day.',
    'Every 15 minutes, lift yourself up or lean to one side to take the weight off.',
  ] });
  const skin: string[] = [
    'Check the skin twice a day over every bony part: back of the head, shoulders, elbows, lower back, hips, buttocks and heels. Use a mirror, or ask your carer.',
    'Keep the skin clean and dry.',
  ];
  if (!!ans(a, RISK, 'masd') && ans(a, RISK, 'masd') !== 'None') skin.push('After each wet or soiled episode, wash gently and put on the barrier cream.');
  if (has(a, PT, 'urine', 'Incontinent')) skin.push('Change wet pads straight away.');
  if (faecalSoiling(a)) skin.push('Stool on the sore stops it healing. Follow the bowel plan the nurses give you.');
  push({ title: 'Skin care', lines: skin });
  const health: string[] = ['Eat a protein food at every meal: eggs, fish, beans, chicken, milk, groundnut.'];
  if (hasDm(a)) health.push('Take your diabetes medicines every day and keep your sugar under control.');
  if (has(a, PT, 'smoking', 'Current smoker')) health.push('Stop smoking — it slows healing, and you must stop before any operation. Ask us for help.');
  push({ title: 'Eat well and look after your health', lines: health });
  if (has(a, CARE, 'surgery', 'Candidate for debridement and flap closure')) push({ title: 'If you have an operation (flap)', lines: [
    'After the operation you must keep all pressure off the area for some weeks.',
    'You will then start sitting again a little at a time, as the team tells you.',
    'If pressure is not kept off, the sore often comes back.',
  ] });
  if (has(a, CARE, 'surgery', 'Not fit for surgery / palliative goal')) push({ title: 'Our aim', lines: [
    'Our aim is to keep you comfortable: control the smell and leakage, and stop new sores.',
    'Dressings can be done at your pace.',
  ] });
  const back = [
    'Fever, shivering, or you feel very unwell or confused.',
    'Spreading redness around the sore.',
    'A new bad smell or discharge.',
    'A new red or dark area that does not fade.',
    'Bleeding from the sore.',
  ];
  if (sci(a)) back.push('With a spinal injury: a pounding headache with flushing or sweating — sit up, loosen clothes, check the catheter or bowel, and come at once.');
  push({ title: 'Come back the same day if', lines: back });
  return finishHandout({ title: T('Looking after a pressure sore'), sections }, lang);
}

// ── the condition ────────────────────────────────────────────────────────

const EXUDATE: Record<string, 'none' | 'low' | 'moderate' | 'high'> = { None: 'none', Light: 'low', Moderate: 'moderate', Heavy: 'high' };

export const PRESSURE_REFS = [
  'EPUAP / NPIAP / PPPIA — Prevention and Treatment of Pressure Ulcers/Injuries: Clinical Practice Guideline, 3rd edition (2019)',
  'NPIAP pressure injury stages (Edsberg et al. 2016)',
  'Bergstrom N et al. The Braden Scale for predicting pressure sore risk (1987)',
  'NPUAP PUSH Tool 3.0',
  'International Wound Infection Institute — Wound infection in clinical practice (2022)',
  'Kwon R et al. Pressure ulcers: surgical treatment and principles (flap reconstruction, osteomyelitis). Plast Reconstr Surg 2019',
];

export const PRESSURE_DEF: ConditionReviewDef = {
  id: PRESSURE_ID,
  title: 'Pressure sore review',
  short: 'Pressure sore',
  icon: '🛏️',
  subtitle: 'EPUAP/NPIAP 2019 · stage · Braden · PUSH · support surface',
  description: 'Why the patient is immobile, continence and sensation, NPIAP stage, measurements and tissue, infection and osteomyelitis, Braden, mattress and repositioning, and the surgical decision — with antibiotics, nutrition, hydration and DVT prophylaxis built in.',
  sections: () => pressureSections(),
  scores: () => pressureScores,
  flags: () => pressureFlags,
  plan: () => pressurePlan,
  confirmed: 'Content confirmed by the owner (30 Dec 2026). Suggestions only: the clinician examines, decides and signs.',
  healingChart: true,
  references: PRESSURE_REFS,
  counselling: [
    'Turning and repositioning — why every 2 hours', 'Skin checks twice a day', 'Sitting time and the cushion', 'Bladder and bowel care',
    'Food and protein for healing', 'Equipment for home', 'Warning signs that need a same-day visit', 'Flap surgery and what it needs from the patient',
  ],
  diagnosis: (a) => {
    const s = stageOf(a), where = site(a);
    if (s === null || !where) return null;
    const side = ans(a, ULC, 'side');
    const loc = `${side && side !== 'Midline' ? `${side.toLowerCase()} ` : ''}${where === 'Under a medical device' ? 'medical-device-related' : where.toLowerCase().replace(' / ', '/')}`;
    const parts = [`${STAGE_SHORT[String(s)]} ${loc} pressure injury`];
    const count = n(a, ULC, 'n_ulcers');
    if (count && count > 1) parts.push(`${count} pressure injuries in all`);
    const lvl = infectionLevel(a);
    if (lvl && lvl !== 'none') parts.push(`${lvl === 'local' ? 'locally' : lvl === 'spreading' ? 'spreading' : 'systemic'} infection`);
    if (osteomyelitisLikely(a)) parts.push('? underlying osteomyelitis');
    const b = bradenTotal(a);
    if (b !== null) parts.push(`Braden ${b}`);
    const why = list(a, PT, 'immobility');
    if (why.length) parts.push(why.map(w => w.replace('Spinal cord injury — ', '')).join(', ').toLowerCase());
    return parts.join('; ');
  },
  infection: (a): InfectionKind | null => {
    if (crepitus(a) || emergency(a).includes('Rapidly spreading redness or necrosis')) return 'necrotising';
    if (sepsis(a) || osteomyelitisLikely(a)) return 'ssti_iv';
    if (spreading(a)) return 'ssti_oral';
    return null;
  },
  pain: (a): PainSeverity | null => {
    const p = Math.max(n(a, CARE, 'pain') ?? -1, n(a, CARE, 'pain_dressing') ?? -1);
    return p < 0 ? null : p >= 7 ? 'severe' : p >= 4 ? 'moderate' : 'mild';
  },
  allergies: (a) => String(ans(a, PT, 'allergies') || ''),
  comorbidityText: (a) => [hasDm(a) ? 'diabetes' : '', ckd(a) ? 'CKD' : ''].filter(Boolean).join(' '),
  nutrition: (a) => {
    const act = String(ans(a, RISK, 'braden_2') || '');
    return {
      diabetes: hasDm(a),
      ckd: ckd(a),
      dialysis: has(a, PT, 'kidney', 'On dialysis'),
      sepsis: sepsis(a),
      stress: sepsis(a) ? 'sepsis' : spreading(a) || osteomyelitisLikely(a) ? 'infection' : 'none',
      woundAreaCm2: woundArea(a),
      exudate: EXUDATE[ans(a, BED, 'exudate_amt')],
      mobility: act.startsWith('1') ? 'bedbound' : act.startsWith('2') ? 'chair' : /^[34]/.test(act) ? 'ambulatory' : sci(a) ? 'chair' : 'bedbound',
      labs: {
        ...(n(a, PT, 'hba1c') !== null ? { hba1cPct: n(a, PT, 'hba1c') } : {}),
        ...(n(a, ULC, 'crp') !== null ? { crpMgL: n(a, ULC, 'crp') } : {}),
        ...(n(a, PT, 'creat') !== null ? { creatinineUmolL: n(a, PT, 'creat') } : {}),
        ...(n(a, PT, 'rbs') !== null ? { glucoseMmolL: n(a, PT, 'rbs') } : {}),
        ...(n(a, PT, 'albumin') !== null ? { albuminGL: n(a, PT, 'albumin') } : {}),
        ...(n(a, PT, 'hb') !== null ? { hbGL: n(a, PT, 'hb')! * 10 } : {}),
      },
    };
  },
  nilByMouth: (a) => has(a, 'nutrition', 'intake', 'Nil by mouth / tube fed'),
  bleedingRisk: (a) => emergency(a).includes('Bleeding from the wound'),
  handout: (a, _age, lang) => pressureHandout(a, lang),
  handoutLangs: HANDOUT_LANGS,
};
