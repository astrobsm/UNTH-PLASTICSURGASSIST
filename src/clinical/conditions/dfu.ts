/**
 * Diabetic foot ulcer review.
 *
 * Drafted from IWGDF/IDSA 2023 (infection classification and treatment),
 * IWGDF 2023 offloading, PAD and wound-healing guidelines, the SINBAD score
 * (Ince 2008) and SVS WIfI (Mills 2014). Content confirmed by the owner 30 Dec 2026.
 *
 * Red flags first, then the patient's diabetes, the ulcer, measurements and
 * tissue (shared with the wound review, so the photograph tracer works),
 * perfusion, neuropathy, infection, offloading and today's management.
 */
import { ans, has, multi, n, note, num, sel, text } from '../templates/common';
import type { Answers, FlagRule, PlanRule, ScoreDef, TemplateSection } from '../templates/types';
import { areaScore, woundArea, woundSections } from '../templates/woundReview';
import type { InfectionKind, PainSeverity } from '../prescribing/quickPacks';
import type { ConditionDecision, ConditionHandout, ConditionReviewDef, HandoutLang } from './types';
import { finishHandout, handoutT, HANDOUT_LANGS } from './handoutLanguages';
import { isAmputation, limbSalvageFromDfu, type DfuReadings, type LimbSalvageResult } from './dfuLimbSalvage';
import { refer, UNIT } from './referralUnits';

export const DFU_ID = 'dfu';

const RED = 'dfu_red', DM = 'dfu_dm', ULC = 'dfu_ulcer', PERF = 'dfu_perf', NEURO = 'dfu_neuro', INF = 'dfu_inf', OFF = 'dfu_off';

export const EMERGENCY = [
  'Crepitus / gas in the tissues', 'Rapidly spreading erythema or necrosis', 'Wet gangrene', 'Abscess / fluctuance',
  'Pain out of proportion, or numbness over the erythema', 'Bullae / skin necrosis',
  'Acute limb ischaemia (cold, pale, pulseless)', 'Hot, swollen foot (? acute Charcot)',
];
const LOCAL_SIGNS = ['Swelling or induration', 'Erythema > 0.5 cm around the ulcer', 'Local tenderness or pain', 'Local warmth', 'Purulent discharge'];
const DEEP = ['Abscess', 'Osteomyelitis', 'Septic arthritis', 'Fasciitis / tracking along a tendon sheath', 'Lymphangitis'];
export const WAGNER = [
  '0 — intact skin (pre-ulcerative: callus, deformity)', '1 — superficial ulcer', '2 — deep ulcer to tendon, capsule or bone',
  '3 — deep ulcer with abscess, osteomyelitis or septic arthritis', '4 — gangrene of the toes or forefoot', '5 — gangrene of the whole foot',
];
const SITES = ['Toe(s)', 'Forefoot — plantar (metatarsal heads)', 'Forefoot — dorsal', 'Midfoot', 'Heel / hindfoot', 'Malleolus / ankle'];
const FOREFOOT = SITES.slice(0, 3);
const PULSE = ['Palpable', 'Reduced', 'Absent'];

const list = (a: Answers, s: string, q: string): string[] => (Array.isArray(ans(a, s, q)) ? ans(a, s, q) : []).filter((x: string) => x !== 'None');

// ── sections ────────────────────────────────────────────────────────────

export const dfuSections = (): TemplateSection[] => {
  const generic = woundSections();
  const pick = (id: string) => generic.find(s => s.id === id)!;
  return [
    {
      id: RED, title: 'Red flags — check first',
      subtitle: 'Any of these: same-day senior surgical review. Observations also grade the infection (SIRS).',
      questions: [
        num('temp', 'Temperature', '°C', { required: true }),
        num('hr', 'Heart rate', '/min', { required: true }),
        num('rr', 'Respiratory rate', '/min'),
        num('sbp', 'Systolic blood pressure', 'mmHg'),
        num('wbc', 'White cell count', '× 10⁹/L'),
        multi('emergency', 'Limb- or life-threatening findings', ['None', ...EMERGENCY], { required: true, redFlags: EMERGENCY }),
      ],
    },
    {
      id: DM, title: 'Diabetes and other conditions',
      questions: [
        sel('dm_type', 'Diabetes', ['Type 2', 'Type 1', 'Other / secondary', 'New hyperglycaemia — not yet diagnosed'], { required: true }),
        num('dm_years', 'Years since diagnosis', 'years'),
        multi('dm_tx', 'Diabetes treatment', ['Diet only', 'Metformin', 'Sulphonylurea', 'Other tablets', 'Insulin', 'None / stopped', 'Traditional / herbal'], { required: true }),
        num('hba1c', 'HbA1c', '%'),
        num('rbs', 'Random blood glucose', 'mmol/L'),
        num('creat', 'Creatinine', 'µmol/L'),
        num('egfr', 'eGFR', 'mL/min/1.73 m²'),
        sel('kidney', 'Kidney disease', ['None known', 'CKD — not on dialysis', 'On dialysis', 'Unknown'], { required: true }),
        sel('hf', 'Heart failure', ['No', 'Yes', 'Unknown']),
        multi('cvd', 'Cardiovascular', ['None', 'Hypertension', 'Ischaemic heart disease', 'Stroke / TIA', 'Known peripheral arterial disease']),
        sel('smoking', 'Smoking', ['Never', 'Ex-smoker', 'Current smoker'], { required: true, redFlags: ['Current smoker'] }),
        multi('history', 'Foot history', ['None', 'Previous foot ulcer', 'Previous minor amputation (toe / ray)', 'Previous major amputation', 'Charcot foot', 'Visual impairment (retinopathy)']),
        text('allergies', 'Allergies', { required: true, placeholder: 'None known, or list them (e.g. penicillin — rash)' }),
        note('meds', 'All current medicines', { required: true }),
      ],
    },
    {
      id: ULC, title: 'The ulcer',
      questions: [
        sel('side', 'Side', ['Right', 'Left'], { required: true }),
        sel('site', 'Site', SITES, { required: true }),
        num('duration_wk', 'Duration', 'weeks', { required: true }),
        sel('cause', 'Type', ['Neuropathic', 'Ischaemic', 'Neuro-ischaemic', 'Not yet clear'], { required: true }),
        multi('trigger', 'How it started', ['Footwear rubbing', 'Barefoot injury', 'Burn (hot water, sand, fire)', 'Callus breakdown', 'Not known']),
        sel('depth', 'Deepest structure reached', ['Superficial — skin and subcutis only', 'Deep — tendon, capsule or muscle', 'Deep — bone or joint'], { required: true }),
        sel('gangrene', 'Gangrene', ['None', 'Dry gangrene — toe(s)', 'Wet gangrene', 'Gangrene beyond the toes'], { required: true, redFlags: ['Wet gangrene', 'Gangrene beyond the toes'] }),
        sel('probe', 'Probe-to-bone test', ['Negative', 'Positive — bone felt', 'Not done'], { redFlags: ['Positive — bone felt'] }),
        sel('wagner', 'Wagner grade', WAGNER, { required: true }),
        sel('trajectory', 'Since the last review', ['First review', 'Improving', 'Static', 'Deteriorating'], { required: true, redFlags: ['Deteriorating'] }),
      ],
    },
    pick('measure'),
    pick('bed'),
    {
      id: PERF, title: 'Perfusion (peripheral arterial disease)',
      subtitle: 'Every diabetic foot ulcer needs pedal pulses, ABPI and toe pressure: pulses alone miss PAD (IWGDF 2023).',
      questions: [
        sel('dp', 'Dorsalis pedis (affected foot)', PULSE, { required: true, redFlags: ['Absent'] }),
        sel('pt', 'Posterior tibial (affected foot)', PULSE, { required: true, redFlags: ['Absent'] }),
        num('abi', 'ABPI (affected leg)', '', { hint: '> 1.3: calcified vessels — use the toe pressure' }),
        num('toe_p', 'Toe pressure', 'mmHg', { hint: '< 30 mmHg: severe ischaemia' }),
        sel('doppler', 'Arterial Doppler / ABPI', ['Not done', 'Triphasic', 'Biphasic', 'Monophasic', 'Absent signal']),
        sel('rest_pain', 'Ischaemic rest pain', ['No', 'Yes — worse lying flat, eased hanging the leg down'], { redFlags: ['Yes — worse lying flat, eased hanging the leg down'] }),
      ],
    },
    {
      id: NEURO, title: 'Neuropathy and foot shape',
      questions: [
        sel('monofilament', '10 g monofilament (3 sites each foot)', ['Felt at every site — protective sensation present', 'Not felt at one or more sites — protective sensation lost', 'Not tested'], { required: true }),
        sel('vibration', '128 Hz tuning fork at the hallux', ['Felt', 'Reduced / not felt', 'Not tested']),
        multi('deformity', 'Deformity', ['None', 'Claw / hammer toes', 'Hallux valgus', 'Prominent metatarsal heads', 'Charcot (rocker-bottom) foot', 'After amputation']),
        sel('callus', 'Callus', ['None', 'Around / over the ulcer', 'Elsewhere on the foot']),
        sel('footwear', 'Footwear', ['Appropriate', 'Ill-fitting / rubbing', 'Barefoot or slippers only']),
      ],
    },
    {
      id: INF, title: 'Infection (IWGDF / IDSA 2023)',
      subtitle: 'Infected when two or more local signs are present. Severity from the extent of erythema, deep involvement and SIRS.',
      questions: [
        multi('local', 'Local signs', ['None', ...LOCAL_SIGNS], { required: true }),
        sel('erythema', 'Erythema around the ulcer', ['None', '0.5–2 cm from the edge', 'More than 2 cm from the edge'], { redFlags: ['More than 2 cm from the edge'] }),
        multi('deep', 'Deeper involvement', ['None', ...DEEP], { redFlags: DEEP }),
        sel('xray', 'Foot X-ray', ['Not done', 'Normal', 'Osteomyelitis changes', 'Gas in the soft tissue', 'Charcot changes', 'Foreign body'], { redFlags: ['Osteomyelitis changes', 'Gas in the soft tissue'] }),
        num('crp', 'CRP', 'mg/L'),
        num('esr', 'ESR', 'mm/h', { hint: '> 70 mm/h supports osteomyelitis' }),
        sel('culture', 'Deep tissue / bone culture', ['Not done', 'Taken today', 'Result available (note)']),
        text('culture_result', 'Culture result and sensitivities', { showIf: { q: 'culture', in: ['Result available (note)'] } }),
        sel('blood_cx', 'Blood cultures', ['Not done', 'Taken', 'Not needed']),
      ],
    },
    {
      id: OFF, title: 'Offloading and pain',
      questions: [
        sel('offload', 'Offloading now', ['None', 'Own footwear', 'Felt / foam padding', 'Removable knee-high walker', 'Total contact cast / non-removable device', 'Crutches or wheelchair — not weight-bearing', 'Bed rest'], { required: true }),
        sel('adherence', 'Wears it as advised', ['Yes', 'Partly', 'No', 'Not applicable']),
        sel('ambulation', 'Walking before this ulcer', ['Walks independently', 'Walks with an aid / limited', 'Not walking (chair or bed)'], { hint: 'Used by the Limb Salvage pathway' }),
        num('pain', 'Pain at rest', '/10'),
      ],
    },
    pick('manage'),
  ];
};

// ── derived findings ─────────────────────────────────────────────────────

const sirsCount = (a: Answers): number => {
  const t = n(a, RED, 'temp'), hr = n(a, RED, 'hr'), rr = n(a, RED, 'rr'), w = n(a, RED, 'wbc');
  return [t !== null && (t > 38 || t < 36), hr !== null && hr > 90, rr !== null && rr > 20, w !== null && (w > 12 || w < 4)].filter(Boolean).length;
};

export const osteomyelitis = (a: Answers): boolean =>
  list(a, INF, 'deep').includes('Osteomyelitis') || has(a, INF, 'xray', 'Osteomyelitis changes');

/** IWGDF/IDSA infection grade 1–4 (2 mild, 3 moderate, 4 severe), or null before the local signs are recorded. */
export function iwgdfGrade(a: Answers): 1 | 2 | 3 | 4 | null {
  const local = ans(a, INF, 'local');
  if (!Array.isArray(local) || !local.length) return null;
  const signs = list(a, INF, 'local').length;
  const deep = list(a, INF, 'deep').length > 0;
  const wide = has(a, INF, 'erythema', 'More than 2 cm from the edge');
  if (signs < 2 && !deep) return 1;
  if (sirsCount(a) >= 2) return 4;
  return deep || wide ? 3 : 2;
}
const GRADE_LABEL = ['', 'uninfected', 'mild', 'moderate', 'severe'];

const affectedPulses = (a: Answers) => [ans(a, PERF, 'dp'), ans(a, PERF, 'pt')];

/** Toe pressure when recorded; else an ABPI that is not falsely high. */
function ischaemiaGrade(a: Answers): 0 | 1 | 2 | 3 | null {
  const tp = n(a, PERF, 'toe_p');
  if (tp !== null) return tp >= 60 ? 0 : tp >= 40 ? 1 : tp >= 30 ? 2 : 3;
  const abi = n(a, PERF, 'abi');
  if (abi !== null && abi <= 1.3) return abi >= 0.8 ? 0 : abi >= 0.6 ? 1 : abi >= 0.4 ? 2 : 3;
  return null;
}

/** Severe ischaemia: revascularisation is urgent and sharp debridement waits for it. */
export const severeIschaemia = (a: Answers): boolean => {
  const abi = n(a, PERF, 'abi'), tp = n(a, PERF, 'toe_p');
  return (tp !== null && tp < 30) || (abi !== null && abi < 0.5) || affectedPulses(a).every(p => p === 'Absent') || ans(a, PERF, 'doppler') === 'Absent signal';
};
/** Any evidence of PAD. */
const padPresent = (a: Answers): boolean => {
  const abi = n(a, PERF, 'abi'), tp = n(a, PERF, 'toe_p');
  return severeIschaemia(a) || (abi !== null && abi < 0.9) || (tp !== null && tp < 60) || affectedPulses(a).some(p => p && p !== 'Palpable')
    || ['Monophasic'].includes(ans(a, PERF, 'doppler')) || list(a, DM, 'cvd').includes('Known peripheral arterial disease');
};

function woundGrade(a: Answers): 1 | 2 | 3 | null {
  const g = ans(a, ULC, 'gangrene'), d = ans(a, ULC, 'depth');
  if (!g && !d) return null;
  if (g === 'Gangrene beyond the toes') return 3;
  if (g && g !== 'None') return 2;
  if (d && d !== 'Superficial — skin and subcutis only') return 2;
  return d ? 1 : null;
}

export function sinbad(a: Answers): { total: number; parts: string[] } | null {
  const site = ans(a, ULC, 'site'), depth = ans(a, ULC, 'depth'), mono = ans(a, NEURO, 'monofilament'), area = woundArea(a), g = iwgdfGrade(a);
  const pulses = affectedPulses(a);
  if (!site || !depth || !mono || mono === 'Not tested' || area === null || g === null || pulses.some(p => !p)) return null;
  const parts: [string, boolean][] = [
    ['midfoot / hindfoot', !FOREFOOT.includes(site)],
    ['ischaemia', padPresent(a)],
    ['neuropathy', /lost/.test(mono)],
    ['infection', g >= 2],
    ['area ≥ 1 cm²', area >= 1],
    ['deep', depth !== 'Superficial — skin and subcutis only'],
  ];
  return { total: parts.filter(p => p[1]).length, parts: parts.filter(p => p[1]).map(p => p[0]) };
}

const wagnerOf = (a: Answers): number | null => { const w = ans(a, ULC, 'wagner'); return typeof w === 'string' ? Number(w[0]) : null; };
const glucose = (a: Answers) => n(a, DM, 'rbs');
const hasDm = (a: Answers) => !!ans(a, DM, 'dm_type');
const ckd = (a: Answers) => ['CKD — not on dialysis', 'On dialysis'].includes(ans(a, DM, 'kidney')) || (n(a, DM, 'egfr') ?? 99) < 60;
const emergency = (a: Answers) => list(a, RED, 'emergency');
const plantarFore = (a: Answers) => ['Forefoot — plantar (metatarsal heads)', 'Midfoot'].includes(ans(a, ULC, 'site'));
const charcot = (a: Answers) => emergency(a).includes('Hot, swollen foot (? acute Charcot)') || has(a, INF, 'xray', 'Charcot changes');

// ── scores ───────────────────────────────────────────────────────────────

export const dfuScores: ScoreDef[] = [
  {
    id: 'iwgdf', label: 'IWGDF infection', reference: 'IWGDF / IDSA 2023 infection classification (PEDIS)',
    compute: (a) => {
      const g = iwgdfGrade(a);
      if (g === null) return null;
      const o = osteomyelitis(a) ? '(O)' : '';
      return { value: `${g}${o}`, band: `${GRADE_LABEL[g]}${o ? ' with osteomyelitis' : ''}`, tone: g === 4 ? 'danger' : g === 3 ? 'warn' : g === 2 ? 'info' : 'ok' };
    },
  },
  {
    id: 'wagner', label: 'Wagner', reference: 'Wagner 1981',
    compute: (a) => { const w = wagnerOf(a); return w === null ? null : { value: w, band: WAGNER[w].split(' — ')[1], tone: w >= 4 ? 'danger' : w === 3 ? 'warn' : 'info' }; },
  },
  {
    id: 'sinbad', label: 'SINBAD', reference: 'Ince et al. 2008 (IWGDF 2023 recommends SINBAD for communication between clinicians)',
    compute: (a) => { const s = sinbad(a); return s && { value: `${s.total}/6`, band: s.total >= 3 ? 'higher risk of not healing' : 'lower risk', tone: s.total >= 3 ? 'warn' : 'ok', detail: s.parts.join(', ') }; },
  },
  {
    id: 'wifi', label: 'WIfI', reference: 'SVS WIfI (Mills 2014) — read the amputation risk from the SVS chart',
    compute: (a) => {
      const w = woundGrade(a), i = ischaemiaGrade(a), g = iwgdfGrade(a);
      if (w === null || i === null || g === null) return null;
      const fi = g - 1;
      const worst = Math.max(w, i, fi);
      return { value: `W${w} I${i} fI${fi}`, band: worst >= 3 ? 'a grade of 3 — high risk' : worst === 2 ? 'moderate' : 'low', tone: worst >= 3 ? 'danger' : worst === 2 ? 'warn' : 'ok' };
    },
  },
  areaScore,
];

// ── alerts ───────────────────────────────────────────────────────────────

export const dfuFlags: FlagRule[] = [
  { severity: 'urgent', text: 'Limb- or life-threatening diabetic foot — same-day senior surgical review; urgent debridement / drainage', when: (a) => emergency(a).some(e => !/Charcot|ischaemia/.test(e)) || has(a, ULC, 'gangrene', 'Wet gangrene') },
  { severity: 'urgent', text: 'Severe diabetic foot infection (SIRS) — admit, cultures then IV antibiotics, urgent surgical review', when: (a) => iwgdfGrade(a) === 4 },
  { severity: 'urgent', text: 'Acute limb ischaemia — vascular emergency', when: (a) => emergency(a).includes('Acute limb ischaemia (cold, pale, pulseless)') },
  { severity: 'urgent', text: 'Severe ischaemia (toe pressure < 30, ABPI < 0.5 or no pedal pulses) — urgent vascular imaging for revascularisation', when: severeIschaemia },
  { severity: 'warning', text: 'Possible acute Charcot foot — immobilise and offload now; X-ray, MRI if the X-ray is normal', when: charcot },
  { severity: 'warning', text: 'Osteomyelitis likely (probe-to-bone positive or X-ray changes)', when: (a) => osteomyelitis(a) || has(a, ULC, 'probe', 'Positive — bone felt') },
  { severity: 'warning', text: 'Blood glucose above 15 mmol/L — hyperglycaemia slows healing and worsens infection', when: (a) => (glucose(a) ?? 0) > 15 },
  { severity: 'warning', text: 'eGFR below 30 — adjust antibiotic and analgesic doses; avoid NSAIDs and contrast without a plan', when: (a) => (n(a, DM, 'egfr') ?? 99) < 30 },
  {
    severity: 'warning', text: 'Less than 50% smaller after 4 weeks of good care — reassess perfusion, infection and offloading (IWGDF 2023)',
    when: (a) => { const b = n(a, 'measure', 'baseline_area'), now = woundArea(a), wk = n(a, ULC, 'duration_wk'); return b !== null && now !== null && wk !== null && wk >= 4 && now > b * 0.5; },
  },
];

// ── plan ─────────────────────────────────────────────────────────────────

const infected = (a: Answers) => (iwgdfGrade(a) ?? 1) >= 2;
const moderatePlus = (a: Answers) => (iwgdfGrade(a) ?? 1) >= 3;
const notDone = (a: Answers, s: string, q: string) => { const v = ans(a, s, q); return !v || v === 'Not done'; };

export const dfuPlan: PlanRule[] = [
  // Surgery and wound
  { domain: 'Surgical / wound management', priority: 'urgent', text: 'Urgent surgical debridement / drainage within 24 h: remove all infected and necrotic tissue; minor amputation if needed', why: 'IWGDF 2023 — severe or deep infection, abscess, gas or wet gangrene',
    when: (a) => iwgdfGrade(a) === 4 || has(a, ULC, 'gangrene', 'Wet gangrene') || list(a, INF, 'deep').some(d => ['Abscess', 'Fasciitis / tracking along a tendon sheath', 'Septic arthritis'].includes(d)) || emergency(a).some(e => /Crepitus|necrosis|Abscess|Bullae/.test(e)) },
  { domain: 'Surgical / wound management', text: 'Sharp debridement of callus, slough and dead tissue at each visit', why: 'IWGDF 2023 wound healing', when: (a) => !!ans(a, ULC, 'site') && !severeIschaemia(a) },
  { domain: 'Surgical / wound management', text: 'Ischaemic foot: keep dry gangrene dry and protected; gentle debridement only until revascularisation has been assessed', when: (a) => severeIschaemia(a) },
  { domain: 'Surgical / wound management', text: 'Dressings chosen to control exudate and keep the bed moist and clean — they do not speed healing; no occlusive dressing on an infected or ischaemic foot', why: 'IWGDF 2023 wound healing', when: (a) => !!ans(a, ULC, 'site') },
  { domain: 'Surgical / wound management', text: 'Consider a sucrose-octasulfate dressing if this non-infected neuro-ischaemic ulcer has not improved after 2 weeks of good care', why: 'IWGDF 2023 wound healing', when: (a) => has(a, ULC, 'cause', 'Neuro-ischaemic') && iwgdfGrade(a) === 1 },
  { domain: 'Surgical / wound management', text: 'Negative-pressure wound therapy for the wound after debridement or minor amputation', when: (a) => (wagnerOf(a) ?? 0) >= 3 || has(a, ULC, 'depth', 'Deep — bone or joint') },
  // Offloading
  { domain: 'Rehabilitation and function', priority: 'urgent', text: 'Suspected acute Charcot: non-removable knee-high cast now, not weight-bearing; keep until the foot is no longer hot', when: charcot },
  { domain: 'Rehabilitation and function', text: 'Non-removable knee-high offloading (total contact cast, or a walker made non-removable) — first choice for a plantar forefoot / midfoot neuropathic ulcer', why: 'IWGDF 2023 offloading',
    when: (a) => plantarFore(a) && !infected(a) && !padPresent(a) && !charcot(a) },
  { domain: 'Rehabilitation and function', text: 'Removable knee-high walker worn at all times, including indoors (a non-removable device is not used with infection or ischaemia)', why: 'IWGDF 2023 offloading',
    when: (a) => plantarFore(a) && (infected(a) || padPresent(a)) && !charcot(a) },
  { domain: 'Rehabilitation and function', text: 'Heel offloading: knee-high device or heel-offloading boot; float the heel in bed', when: (a) => has(a, ULC, 'site', 'Heel / hindfoot') },
  { domain: 'Rehabilitation and function', text: 'Remove the source of pressure: change or modify footwear, toe spacers / orthoses', when: (a) => ['Toe(s)', 'Forefoot — dorsal', 'Malleolus / ankle'].includes(ans(a, ULC, 'site')) },
  { referrals: refer(UNIT.physio), domain: 'Rehabilitation and function', text: 'Limit standing and walking; crutches or wheelchair as needed; physiotherapy for safe transfers', when: (a) => !!ans(a, OFF, 'offload') },
  { domain: 'Counselling, education and consent', text: 'Explain why the offloading device must be worn at all times — every unprotected step reopens the ulcer', when: (a) => ['Partly', 'No'].includes(ans(a, OFF, 'adherence')) },
  // Infection
  { domain: 'Infection control and antimicrobials', text: 'No antibiotics for an uninfected ulcer', why: 'IWGDF / IDSA 2023', when: (a) => iwgdfGrade(a) === 1 },
  { domain: 'Infection control and antimicrobials', text: 'Deep tissue sample (curettage or biopsy after cleansing and debridement) for culture before the first dose — not a surface swab', why: 'IWGDF / IDSA 2023', when: (a) => infected(a) && notDone(a, INF, 'culture') },
  { domain: 'Infection control and antimicrobials', text: 'Mild infection: oral antibiotic covering streptococci and Staph. aureus for 1–2 weeks', when: (a) => iwgdfGrade(a) === 2 },
  { domain: 'Infection control and antimicrobials', text: 'Moderate / severe infection: IV antibiotics; review with cultures at 48–72 h; oral when improving; 1–2 weeks in total (up to 3–4 if slow)', when: moderatePlus },
  { domain: 'Infection control and antimicrobials', text: 'Pseudomonas: piperacillin-tazobactam 4.5 g IV 8-hourly instead of ceftriaxone + metronidazole if Pseudomonas was cultured before or the infection is severe (tropical climate); ciprofloxacin 750 mg twice daily by mouth for Pseudomonas or bone infection. Severe infection with a penicillin allergy: clindamycin 600 mg IV 8-hourly + ciprofloxacin 400 mg IV 12-hourly', why: 'IWGDF / IDSA 2023', when: moderatePlus },
  { domain: 'Infection control and antimicrobials', text: 'Osteomyelitis: 6 weeks of antibiotics without bone resection, or 3 weeks after resection with residual infected bone; bone biopsy if the organism is unclear', why: 'IWGDF / IDSA 2023', when: osteomyelitis },
  // Investigations
  { domain: 'Investigations', kind: 'investigation', text: 'Full blood count', when: (a) => n(a, RED, 'wbc') === null },
  { domain: 'Investigations', kind: 'investigation', text: 'CRP and ESR', why: 'Baseline for infection and osteomyelitis', when: (a) => infected(a) && (n(a, INF, 'crp') === null || n(a, INF, 'esr') === null) },
  { domain: 'Investigations', kind: 'investigation', text: 'Urea, electrolytes and creatinine', when: (a) => n(a, DM, 'creat') === null && n(a, DM, 'egfr') === null },
  { domain: 'Investigations', kind: 'investigation', text: 'HbA1c', when: (a) => hasDm(a) && n(a, DM, 'hba1c') === null },
  { domain: 'Investigations', kind: 'investigation', text: 'Fasting lipid profile (cardiovascular risk)', when: (a) => hasDm(a) },
  { domain: 'Investigations', kind: 'investigation', text: 'Plain X-ray of the foot (bone involvement, gas, foreign body, Charcot)', why: 'IWGDF / IDSA 2023 — every new infected or deep ulcer', when: (a) => notDone(a, INF, 'xray') && !!ans(a, ULC, 'site') },
  { domain: 'Investigations', kind: 'investigation', text: 'MRI of the foot if osteomyelitis is still uncertain after the X-ray', when: (a) => (has(a, ULC, 'probe', 'Positive — bone felt') || (n(a, INF, 'esr') ?? 0) > 70) && !osteomyelitis(a) },
  { domain: 'Investigations', kind: 'investigation', text: (a) => `Arterial Doppler with ABPI and toe pressures${severeIschaemia(a) ? ' — urgent' : ''}`, why: 'IWGDF 2023 PAD — every diabetic foot ulcer',
    priority: undefined, when: (a) => notDone(a, PERF, 'doppler') && !!ans(a, ULC, 'site') },
  { domain: 'Investigations', kind: 'investigation', priority: 'urgent', text: 'Blood cultures before antibiotics', when: (a) => iwgdfGrade(a) === 4 && notDone(a, INF, 'blood_cx') },
  // Metabolic and vascular
  { referrals: refer(UNIT.endocrinology), domain: 'Comorbidity and metabolic optimisation', text: 'Glycaemic control: capillary glucose before meals and at bedtime; target 6–10 mmol/L; insulin (basal-bolus) while infected or if glucose stays above 15; diabetes team review', when: hasDm },
  { referrals: refer(UNIT.vascular, 'urgent'), domain: 'Comorbidity and metabolic optimisation', priority: 'urgent', text: 'Urgent vascular surgery referral for imaging and revascularisation', why: 'IWGDF 2023 PAD — toe pressure < 30, ABPI < 0.5 or absent pulses', when: severeIschaemia },
  { referrals: refer(UNIT.vascular), domain: 'Comorbidity and metabolic optimisation', text: 'Vascular assessment for revascularisation if the ulcer has not improved in 4–6 weeks despite good care', why: 'IWGDF 2023 PAD', when: (a) => padPresent(a) && !severeIschaemia(a) },
  { domain: 'Comorbidity and metabolic optimisation', text: 'Statin and an antiplatelet (low-dose aspirin or clopidogrel) for peripheral arterial disease unless contraindicated; blood pressure control', when: padPresent },
  { domain: 'Comorbidity and metabolic optimisation', text: 'Stop smoking — cessation support and nicotine replacement', when: (a) => has(a, DM, 'smoking', 'Current smoker') },
  { domain: 'Comorbidity and metabolic optimisation', text: 'Kidney disease: renally adjusted doses, avoid NSAIDs and other nephrotoxins, U&E twice weekly on antibiotics', when: ckd },
  // Counselling and follow-up
  { domain: 'Counselling, education and consent', text: 'Daily foot check by the patient or a carer (mirror if needed); never barefoot, even indoors; check shoes before wearing; test bath water with the elbow', when: (a) => !!ans(a, ULC, 'site') },
  { domain: 'Counselling, education and consent', text: 'Honest discussion of the risk to the limb and the options (including minor or major amputation) with the patient and family', when: (a) => (wagnerOf(a) ?? 0) >= 4 || iwgdfGrade(a) === 4 || severeIschaemia(a) },
  { referrals: refer(UNIT.orthotics, UNIT.endocrinology), domain: 'Follow-up and safety-netting', text: 'Weekly review in the multidisciplinary foot clinic (surgeon, wound nurse, orthotist, diabetes team); measure the area each visit', when: (a) => !!ans(a, ULC, 'site') },
  { domain: 'Follow-up and safety-netting', text: 'After healing: protective footwear / insoles, foot checks every 1–3 months — 4 in 10 ulcers recur within a year', why: 'IWGDF 2023 prevention', when: (a) => !!ans(a, ULC, 'site') },
  { domain: 'Follow-up and safety-netting', text: 'Come back the same day for fever, spreading redness, new pain, black skin or a cold foot', when: (a) => !!ans(a, ULC, 'site') },
];

// ── limb salvage vs amputation (the app's Limb Salvage pathway) ──────────

export const dfuReadings = (a: Answers): DfuReadings => ({
  wagner: wagnerOf(a), iwgdf: iwgdfGrade(a), woundGrade: woundGrade(a), ischaemiaGrade: ischaemiaGrade(a), pad: padPresent(a), osteomyelitis: osteomyelitis(a),
});
export const dfuLimbSalvage = (a: Answers, ageYears: number | null): LimbSalvageResult | null => limbSalvageFromDfu(a, ageYears, dfuReadings(a));

const limbSalvageScore = (ageYears: number | null): ScoreDef => ({
  id: 'limb_salvage', label: 'Limb Salvage', reference: 'The app\'s Limb Salvage pathway (Wagner, Texas, WIfI, comorbidity, renal, sepsis, arterial, osteomyelitis, patient factors)',
  compute: (a) => {
    const r = dfuLimbSalvage(a, ageYears);
    return r && { value: r.totalScore, band: `${r.riskLabel}${r.provisional ? ' (provisional)' : ''}`, tone: r.tone, detail: `salvage ≈ ${r.limbSalvageProbability}% · ${r.interventionLabel}` };
  },
});

const limbSalvageFlag = (ageYears: number | null): FlagRule => ({
  severity: 'warning',
  text: 'Limb Salvage pathway: high risk to the limb — amputation is on the table; consultant and vascular decision with the patient and family',
  when: (a) => { const r = dfuLimbSalvage(a, ageYears); return !!r && (r.tone === 'danger' || isAmputation(r.intervention)); },
});

const limbSalvagePlan = (ageYears: number | null): PlanRule => ({
  domain: 'Surgical / wound management',
  text: (a) => {
    const r = dfuLimbSalvage(a, ageYears)!;
    const head = `Limb salvage vs amputation (Limb Salvage pathway): ${r.riskLabel.toLowerCase()} — score ${r.totalScore}, salvage ≈ ${r.limbSalvageProbability}%; leading option: ${r.interventionLabel}`;
    const tail = r.provisional ? ` — provisional until assessed: ${r.missing.slice(0, 3).join('; ')}` : '';
    return `${head}. The decision is the consultant's, with vascular surgery, the patient and the family${tail}`;
  },
  why: 'A decision aid, not a decision: a sum of the parts recorded here',
  priority: undefined,
  when: (a) => dfuLimbSalvage(a, ageYears) !== null,
});

export const dfuDecision = (a: Answers, ageYears: number | null): ConditionDecision | null => {
  const r = dfuLimbSalvage(a, ageYears);
  if (!r) return null;
  return {
    title: 'Limb salvage or amputation — Limb Salvage pathway',
    headline: `${r.riskLabel} · score ${r.totalScore} · salvage ≈ ${r.limbSalvageProbability}%`,
    tone: r.tone,
    option: `${r.interventionLabel} — ${r.interventionDescription}`,
    components: r.components.map(c => ({ label: c.name, value: c.score === null ? '—' : String(c.score), detail: c.detail })),
    recommendations: r.recommendations,
    missing: r.missing,
    provisional: r.provisional,
    note: 'The same scorer as Encounter record → Limb Salvage. A decision aid: the consultant decides, with vascular surgery, the patient and the family. Every part not yet assessed adds nothing, so the score reads low until it is complete.',
  };
};

// ── patient handout (plain words; English, Igbo, Pidgin) ───────────────────────────────

export function dfuHandout(a: Answers, lang: HandoutLang = 'en'): ConditionHandout | null {
  const site = ans(a, ULC, 'site');
  if (!site) return null;
  const T = handoutT(lang);
  const cause = ans(a, ULC, 'cause');
  const off = String(ans(a, OFF, 'offload') || '');
  const mx = (a.manage || {}) as Record<string, any>;
  const dressing = [...(mx.primary || []), ...(mx.secondary || [])].join(' + ');
  const sections: ConditionHandout['sections'] = [];
  sections.push({ title: T('Your foot ulcer'), lines: [
    T(cause === 'Neuropathic' ? 'Diabetes has damaged the nerves in your foot, so you do not feel pain there. You can hurt the foot without knowing.'
      : cause === 'Ischaemic' ? 'Not enough blood is reaching your foot, so it heals slowly.'
      : cause === 'Neuro-ischaemic' ? 'Diabetes has damaged the nerves in your foot, and not enough blood is reaching it. Both slow healing.'
      : 'Diabetes has made your foot slow to heal. Your doctor will explain the cause.'),
    T('Come to the foot clinic every week. We measure the ulcer each time to check it is healing.'),
    ...(dressing ? [T('Your dressing: {dressing}{freq}.', { dressing, freq: mx.frequency ? T(', changed {f}', { f: T(String(mx.frequency).toLowerCase()) }) : '' })] : []),
    T('Do not put herbs, powders, hot water, salt, kerosene or bleach on the ulcer.'),
    ...(severeIschaemia(a) ? [T('Keep any dry black skin dry and covered. Do not pick at it or soak it.')] : []),
  ] });
  const offLines: string[] = [];
  if (charcot(a)) offLines.push('Your foot may have a Charcot problem: the bones are soft and can collapse.', 'You will have a cast from the foot to the knee. Do not stand or walk on that foot until we say so.');
  else if (off === 'Total contact cast / non-removable device') offLines.push('Your cast stays on. Do not take it off or cut it. Keep it dry.');
  else if (off === 'Removable knee-high walker' || (plantarFore(a) && (infected(a) || padPresent(a)))) offLines.push('Wear your walker boot all the time, also indoors and at night when you get up to the toilet.');
  if (has(a, ULC, 'site', 'Heel / hindfoot')) offLines.push('In bed, keep your heel off the mattress. Ask the nurse how to do this safely.');
  if (['Toe(s)', 'Forefoot — dorsal', 'Malleolus / ankle'].includes(site)) offLines.push('Your shoe must not press on the ulcer. We will help you change or adjust your footwear.');
  if (off) offLines.push('Stand and walk as little as you can. Use crutches or a wheelchair if we gave you one.');
  offLines.push('Every step on an unprotected ulcer opens it again.');
  sections.push({ title: T('Keep weight off the ulcer'), lines: offLines.map(l => T(l)) });
  sections.push({ title: T('Check your feet every day'), lines: [
    'Look at both feet every day, also between the toes. Use a mirror, or ask someone to look.',
    'Never walk barefoot, even inside the house.',
    'Shake out and feel inside your shoes before you put them on.',
    'Test bath water with your elbow, not your foot.',
  ].map(l => T(l)) });
  const health: string[] = ['Eat a protein food at every meal: eggs, fish, beans, chicken, milk, groundnut.'];
  if (hasDm(a)) health.push('Take your diabetes medicines every day and check your sugar as the clinic shows you. High sugar slows healing and makes infection worse.');
  if (has(a, DM, 'smoking', 'Current smoker')) health.push('Stop smoking — it cuts the blood flow to your foot. Ask us for help.');
  if (infected(a)) health.push('Take all of your antibiotics, even when the foot looks better.');
  sections.push({ title: T('Look after your health'), lines: health.map(l => T(l)) });
  sections.push({ title: T('After it heals'), lines: [
    'Wear the special shoes or insoles we advise, every day.',
    'Keep your foot checks every 1 to 3 months. About 4 in 10 foot ulcers come back within a year.',
  ].map(l => T(l)) });
  sections.push({ title: T('Come back the same day if'), lines: [
    'Fever, shivering, or you feel very unwell.',
    'Redness spreading around the ulcer or up the foot.',
    'New pain in the foot.',
    'Skin turning black, or the foot going cold.',
  ].map(l => T(l)) });
  return finishHandout({ title: T('Looking after your diabetic foot ulcer'), sections }, lang);
}

// ── the condition ────────────────────────────────────────────────────────

const EXUDATE: Record<string, 'none' | 'low' | 'moderate' | 'high'> = { None: 'none', Light: 'low', Moderate: 'moderate', Heavy: 'high' };

export const DFU_REFS = [
  'IWGDF / IDSA Guidelines on the diagnosis and treatment of diabetes-related foot infections (2023)',
  'IWGDF Guidelines on offloading foot ulcers in persons with diabetes (2023)',
  'IWGDF / ESVS / SVS Guidelines on peripheral artery disease in people with diabetes and a foot ulcer (2023)',
  'IWGDF Guidelines on interventions to enhance healing of foot ulcers in people with diabetes (2023)',
  'IWGDF Guidelines on the classification of diabetes-related foot ulcers (2023) — SINBAD, WIfI',
  'Ince P et al. SINBAD classification. Diabetes Care 2008',
  'Mills JL et al. SVS lower extremity threatened limb classification (WIfI). J Vasc Surg 2014',
];

export const DFU_DEF: ConditionReviewDef = {
  id: DFU_ID,
  title: 'Diabetic foot ulcer review',
  short: 'Diabetic foot ulcer',
  icon: '🦶',
  subtitle: 'IWGDF 2023 · infection grade · SINBAD · WIfI · offloading',
  description: 'Red flags, diabetes control, ulcer depth and Wagner grade, pulses / ABPI / toe pressure, monofilament, IWGDF infection grade, offloading — with antibiotics, nutrition, hydration and DVT prophylaxis built in.',
  sections: () => dfuSections(),
  scores: (age) => [...dfuScores, limbSalvageScore(age.ageYears)],
  flags: (age) => [...dfuFlags, limbSalvageFlag(age.ageYears)],
  plan: (age) => [...dfuPlan, limbSalvagePlan(age.ageYears)],
  decision: (a, age) => dfuDecision(a, age.ageYears),
  confirmed: 'Content confirmed by the owner (30 Dec 2026). Suggestions only: the clinician examines, decides and signs.',
  healingChart: true,
  references: DFU_REFS,
  counselling: [
    'Daily foot inspection and care', 'Offloading — why the device must be worn at all times', 'Blood glucose control and healing',
    'Stopping smoking', 'Footwear — never barefoot', 'Warning signs that need a same-day visit', 'Risk to the limb and the options, including amputation',
  ],
  diagnosis: (a) => {
    const side = ans(a, ULC, 'side'), site = ans(a, ULC, 'site');
    if (!side || !site) return null;
    const cause = ans(a, ULC, 'cause');
    const parts = [`${side} ${String(site).toLowerCase()} ${cause && cause !== 'Not yet clear' ? `${cause.toLowerCase()} ` : ''}diabetic foot ulcer`];
    const w = wagnerOf(a);
    if (w !== null) parts.push(`Wagner ${w}`);
    const g = iwgdfGrade(a);
    if (g !== null) parts.push(g === 1 ? 'not infected' : `IWGDF infection grade ${g} (${GRADE_LABEL[g]})${osteomyelitis(a) ? ' with osteomyelitis' : ''}`);
    if (severeIschaemia(a)) parts.push('severe limb ischaemia');
    else if (padPresent(a)) parts.push('peripheral arterial disease');
    if (charcot(a)) parts.push('? acute Charcot foot');
    const dm = ans(a, DM, 'dm_type');
    if (dm) parts.push(dm === 'New hyperglycaemia — not yet diagnosed' ? 'new hyperglycaemia' : `${dm.toLowerCase()} diabetes`);
    return parts.join('; ');
  },
  infection: (a): InfectionKind | null => {
    const g = iwgdfGrade(a);
    if (g === null || g === 1) return null;
    if (emergency(a).some(e => /Crepitus|necrosis/.test(e)) || has(a, ULC, 'gangrene', 'Wet gangrene')) return 'necrotising';
    return g === 2 ? 'ssti_oral' : g === 4 ? 'diabetic_foot_severe' : 'diabetic_foot';
  },
  pain: (a): PainSeverity | null => { const p = n(a, OFF, 'pain'); return p === null ? null : p >= 7 ? 'severe' : p >= 4 ? 'moderate' : 'mild'; },
  allergies: (a) => String(ans(a, DM, 'allergies') || ''),
  comorbidityText: (a) => [hasDm(a) ? 'diabetes' : '', ckd(a) ? 'CKD' : '', has(a, DM, 'hf', 'Yes') ? 'heart failure' : ''].filter(Boolean).join(' '),
  nutrition: (a) => {
    const g = iwgdfGrade(a);
    const off = ans(a, OFF, 'offload');
    return {
      diabetes: hasDm(a),
      ckd: ckd(a),
      dialysis: has(a, DM, 'kidney', 'On dialysis'),
      heartFailure: has(a, DM, 'hf', 'Yes'),
      sepsis: g === 4,
      stress: g === 4 ? 'sepsis' : g === 3 ? 'infection' : 'none',
      woundAreaCm2: woundArea(a),
      exudate: EXUDATE[ans(a, 'bed', 'exudate_amt')],
      mobility: off === 'Bed rest' ? 'bedbound' : off === 'Crutches or wheelchair — not weight-bearing' ? 'chair' : 'ambulatory',
      labs: {
        ...(n(a, DM, 'hba1c') !== null ? { hba1cPct: n(a, DM, 'hba1c') } : {}),
        ...(n(a, INF, 'crp') !== null ? { crpMgL: n(a, INF, 'crp') } : {}),
        ...(n(a, DM, 'creat') !== null ? { creatinineUmolL: n(a, DM, 'creat') } : {}),
        ...(glucose(a) !== null ? { glucoseMmolL: glucose(a) } : {}),
      },
    };
  },
  nilByMouth: (a) => has(a, 'nutrition', 'intake', 'Nil by mouth / tube fed'),
  bleedingRisk: () => false,
  handout: (a, _age, lang) => dfuHandout(a, lang),
  handoutLangs: HANDOUT_LANGS,
};
