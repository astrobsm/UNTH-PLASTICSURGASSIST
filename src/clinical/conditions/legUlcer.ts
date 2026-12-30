/**
 * Chronic leg ulcer review.
 *
 * Any ulcer of the lower leg open for more than 4–6 weeks. The review first
 * settles the cause (venous, arterial, mixed, diabetic, sickle cell, pressure,
 * Buruli, vasculitic / pyoderma, malignant, lymphoedema), because the cause
 * decides the treatment, and then builds the plan for that cause.
 *
 * Venous and mixed ulcers follow the venous leg ulcer rules the owner
 * confirmed for CAREBRIDGE on 27 Dec 2026 (SIGN 120, NICE CKS 2023, ESVS
 * 2022, EVRA): the ABPI is measured before any compression and a blank ABPI
 * is never taken as normal —
 *   ABPI 0.8–1.3: full compression, about 40 mmHg at the ankle;
 *   ABPI 0.5–0.79: reduced compression (about 20–25 mmHg) only with vascular advice;
 *   ABPI under 0.5, or over 1.3 (calcified arteries): no compression, vascular referral.
 * The lowest leg decides; a reading over 1.3 on either leg is unreliable.
 * The arterial, Buruli, vasculitic and biopsy parts were drafted from
 * ESVS / WHO / standard practice and confirmed by the owner on 30 Dec 2026.
 *
 * Diabetic foot ulcers and sickle cell ulcers have their own reviews; this
 * one points to them when that is the cause.
 */
import { ans, has, multi, n, note, num, sel, text } from '../templates/common';
import type { Answers, FlagRule, PlanRule, ScoreDef, TemplateSection } from '../templates/types';
import { areaScore, infectionLevel, infectionScore, pushScore, woundArea, woundSections } from '../templates/woundReview';
import type { InfectionKind, PainSeverity } from '../prescribing/quickPacks';
import type { AgeProfile } from '../templates/paediatric';
import type { ConditionHandout, ConditionReviewDef, HandoutLang } from './types';
import { finishHandout, handoutT, HANDOUT_LANGS } from './handoutLanguages';
import { refer, UNIT } from './referralUnits';

export const LEG_ULCER_ID = 'leg_ulcer';

const RED = 'lu_red', PT = 'lu_pt', ULC = 'lu_ulcer', VASC = 'lu_vasc', COMP = 'lu_comp', BED = 'bed', INF = 'infection', MSR = 'measure';

const BASIS = 'SIGN 120 (2010); NICE CKS Leg ulcer – venous (2023); ESVS chronic venous disease (2022)';
const ESVS_PAD = 'ESVS 2024 asymptomatic and chronic limb-threatening ischaemia / GVG on CLTI (2019)';
const EVRA = 'EVRA trial (Gohel, NEJM 2018)';

export const LU_EMERGENCY = [
  'Sepsis signs (confused, low blood pressure, rigors)',
  'Crepitus or rapidly spreading redness / necrosis',
  'Acute limb ischaemia (cold, white, pulseless, numb or weak foot)',
  'Wet gangrene',
  'Bleeding from the ulcer or a varicose vein',
];

export const CAUSES = [
  'Venous',
  'Arterial',
  'Mixed arterial and venous',
  'Diabetic / neuropathic',
  'Sickle cell',
  'Pressure',
  'Buruli ulcer (suspected)',
  'Tropical ulcer',
  'Vasculitis / pyoderma gangrenosum',
  'Malignant (Marjolin / skin cancer suspected)',
  'Lymphoedema-related',
  'Traumatic — not healing',
  'Not clear yet',
];
const SITES = [
  'Gaiter area — medial (above the inner ankle)', 'Gaiter area — lateral (above the outer ankle)', 'Shin', 'Calf',
  'Above mid-calf', 'Dorsum of the foot', 'Toes / heel / sole', 'Circumferential',
];
const DEPTHS = ['Skin only', 'Fat exposed', 'Muscle or tendon exposed', 'Bone exposed'];
const ATYPICAL = [
  'Rolled, raised or everted edge, or tissue growing over the edge',
  'Punched-out, very painful, purple / undermined edge',
  'Unusual site (above mid-calf, on the foot) or many ulcers',
  'Painless deep ulcer with undermined edges (Buruli pattern)',
  'Bleeds on contact / cauliflower base',
];
const VENOUS_SIGNS = ['Varicose veins', 'Ankle swelling', 'Brown staining (haemosiderin)', 'Venous eczema (itchy, red, scaly skin)', 'Hard, tight skin (lipodermatosclerosis)', 'White scars (atrophie blanche)', 'Inverted champagne-bottle leg'];
const COMPRESSION = ['None', 'Full (about 40 mmHg, multilayer or two-layer)', 'Reduced (about 20–25 mmHg)', 'Compression stockings', 'Crepe bandage only'];

const list = (a: Answers, s: string, q: string): string[] => (Array.isArray(ans(a, s, q)) ? ans(a, s, q) : []).filter((x: string) => x !== 'None');

// ── sections ────────────────────────────────────────────────────────────

export const legUlcerSections = (): TemplateSection[] => {
  const generic = woundSections();
  const pick = (id: string) => generic.find(s => s.id === id)!;
  return [
    {
      id: RED, title: 'Red flags — check first',
      subtitle: 'Any of these: same-day senior surgical (or vascular) review.',
      questions: [
        num('temp', 'Temperature', '°C', { required: true }),
        num('hr', 'Heart rate', '/min', { required: true }),
        num('sbp', 'Systolic blood pressure', 'mmHg'),
        num('wbc', 'White cell count', '× 10⁹/L'),
        multi('emergency', 'Limb- or life-threatening findings', ['None', ...LU_EMERGENCY], { required: true, redFlags: LU_EMERGENCY }),
      ],
    },
    {
      id: PT, title: 'The patient',
      questions: [
        sel('dm', 'Diabetes', ['No', 'Type 2', 'Type 1', 'Unknown'], { required: true }),
        sel('genotype', 'Haemoglobin genotype', ['AA', 'AS', 'SS', 'SC', 'Not known'], { required: true }),
        multi('history', 'Past history', ['None', 'Deep vein thrombosis', 'Varicose vein surgery or injections', 'Leg fracture or surgery', 'Claudication / peripheral arterial disease', 'Heart failure', 'Rheumatoid arthritis / lupus / vasculitis', 'Inflammatory bowel disease', 'HIV', 'Lymphoedema / podoconiosis', 'Previous leg ulcer'], { required: true }),
        sel('kidney', 'Kidney disease', ['None known', 'CKD — not on dialysis', 'On dialysis', 'Unknown']),
        sel('smoking', 'Smoking', ['Never', 'Ex-smoker', 'Current smoker'], { redFlags: ['Current smoker'] }),
        sel('mobility', 'Mobility', ['Walks unaided', 'Walks with a stick / frame', 'Chair-bound', 'Bed-bound'], { required: true }),
        sel('occupation', 'Standing for long hours (work)', ['No', 'Yes']),
        num('hba1c', 'HbA1c', '%'),
        num('rbs', 'Random blood glucose', 'mmol/L'),
        num('hb', 'Haemoglobin', 'g/dL'),
        num('albumin', 'Serum albumin', 'g/L'),
        num('creat', 'Creatinine', 'µmol/L'),
        num('egfr', 'eGFR', 'mL/min/1.73 m²'),
        num('crp', 'CRP', 'mg/L'),
        num('esr', 'ESR', 'mm/h'),
        text('allergies', 'Allergies', { required: true, placeholder: 'None known, or list them (e.g. penicillin — rash)' }),
        note('meds', 'All current medicines', { required: true }),
      ],
    },
    {
      id: ULC, title: 'The ulcer and its cause',
      subtitle: 'Record the worst ulcer here and any others in the notes.',
      questions: [
        sel('side', 'Leg', ['Right', 'Left', 'Both legs'], { required: true }),
        sel('site', 'Ulcer site', SITES, { required: true }),
        num('n_ulcers', 'Number of ulcers', ''),
        sel('ulcer_depth', 'Deepest tissue in the ulcer', DEPTHS, { required: true, redFlags: ['Bone exposed'] }),
        num('duration_wk', 'How long it has been open', 'weeks', { required: true }),
        sel('episode', 'First ulcer or recurrence', ['First ulcer', 'Has had a leg ulcer before']),
        sel('trajectory', 'Since the last review', ['First review', 'Getting smaller', 'No change', 'Larger or deeper', 'Healed'], { required: true, redFlags: ['Larger or deeper'] }),
        multi('venous_signs', 'Signs of venous disease', ['None', ...VENOUS_SIGNS], { required: true }),
        multi('atypical', 'Atypical features', ['None', ...ATYPICAL], { required: true, redFlags: [ATYPICAL[0], ATYPICAL[4]] }),
        multi('applied', 'Applied before coming', ['Nothing', 'Herbs / traditional medicine', 'Hot water / salt', 'Antibiotic powder', 'Bleach / kerosene / caustic']),
        sel('cause', 'Most likely cause (your impression)', CAUSES, { required: true, redFlags: ['Malignant (Marjolin / skin cancer suspected)'] }),
      ],
    },
    {
      id: VASC, title: 'Blood supply and nerves — ABPI before compression',
      subtitle: 'Compression is safe only when arterial disease is excluded. A blank ABPI is never taken as normal.',
      questions: [
        sel('pulses', 'Foot pulses (dorsalis pedis / posterior tibial)', ['Both present', 'Weak or one absent', 'Both absent'], { required: true, redFlags: ['Both absent'] }),
        num('abpi', 'ABPI of the ulcer leg', '', { hint: 'Highest ankle pressure ÷ highest arm pressure (hand-held Doppler)' }),
        num('abpi_other', 'ABPI of the other leg (when both legs are ulcerated)', ''),
        sel('rest_pain', 'Pain in the foot at night, eased by hanging the leg down', ['No', 'Yes'], { redFlags: ['Yes'] }),
        sel('claudication', 'Calf pain on walking that stops with rest', ['No', 'Yes']),
        sel('cap_refill', 'Capillary refill of the toes', ['2 seconds or less', 'More than 2 seconds']),
        sel('neuropathy', 'Feeling in the foot (10 g monofilament)', ['Normal', 'Lost', 'Not tested']),
        sel('duplex', 'Venous duplex scan', ['Not done', 'Superficial reflux (treatable by ablation)', 'Deep reflux or obstruction', 'Superficial and deep', 'No reflux']),
        sel('art_imaging', 'Arterial duplex / angiography', ['Not done', 'No significant disease', 'Disease — treatable (angioplasty / bypass)', 'Disease — not reconstructable']),
      ],
    },
    pick('measure'),
    pick('bed'),
    pick('infection'),
    {
      id: COMP, title: 'Compression, pain and the goal',
      questions: [
        sel('compression_now', 'Compression now', COMPRESSION, { required: true }),
        sel('tolerated', 'Tolerates the compression', ['Yes', 'No'], { showIf: { q: 'compression_now', in: COMPRESSION.slice(1, 4) } }),
        sel('ankle', 'Ankle moves freely (calf muscle pump)', ['Yes', 'No — stiff or fixed ankle']),
        sel('elevation', 'Raises the legs when resting', ['Yes', 'No']),
        num('pain', 'Pain at rest', '/10', { required: true }),
        num('pain_dressing', 'Pain at dressing change', '/10'),
        sel('surgery', 'Surgical plan', ['Not yet decided', 'Heal with dressings and compression', 'Skin graft once the bed is ready', 'Flap cover (exposed tendon or bone)', 'Revascularisation first', 'Amputation discussed', 'Palliative / symptom control'], { required: true }),
      ],
    },
    pick('manage'),
  ];
};

// ── derived findings ─────────────────────────────────────────────────────

const cause = (a: Answers): string => String(ans(a, ULC, 'cause') || '');
const emergency = (a: Answers) => list(a, RED, 'emergency');
const isCause = (a: Answers, ...c: string[]) => c.includes(cause(a));
export const venousCause = (a: Answers) => isCause(a, 'Venous', 'Mixed arterial and venous') || (isCause(a, 'Not clear yet', 'Lymphoedema-related') && list(a, ULC, 'venous_signs').length > 0);
const hasDm = (a: Answers) => ['Type 2', 'Type 1'].includes(ans(a, PT, 'dm')) || isCause(a, 'Diabetic / neuropathic');
const sickle = (a: Answers) => ['SS', 'SC'].includes(ans(a, PT, 'genotype')) || isCause(a, 'Sickle cell');
const history = (a: Answers) => list(a, PT, 'history');
const heartFailure = (a: Answers) => history(a).includes('Heart failure');
const ckd = (a: Answers) => ['CKD — not on dialysis', 'On dialysis'].includes(ans(a, PT, 'kidney')) || (n(a, PT, 'egfr') ?? 99) < 60;
const neuropathy = (a: Answers) => has(a, VASC, 'neuropathy', 'Lost');
const atypical = (a: Answers) => list(a, ULC, 'atypical');
const healed = (a: Answers) => has(a, ULC, 'trajectory', 'Healed');
const weeks = (a: Answers) => n(a, ULC, 'duration_wk');
const sepsis = (a: Answers) => infectionLevel(a) === 'systemic' || emergency(a).includes(LU_EMERGENCY[0]);
const necrotising = (a: Answers) => emergency(a).includes(LU_EMERGENCY[1]) || has(a, INF, 'spreading', 'Crepitus');
const spreading = (a: Answers) => infectionLevel(a) === 'spreading';
const acuteIschaemia = (a: Answers) => emergency(a).includes(LU_EMERGENCY[2]);
const boneExposed = (a: Answers) => has(a, ULC, 'ulcer_depth', 'Bone exposed') || has(a, BED, 'exposed', 'Bone');
export const arterialSigns = (a: Answers) => has(a, VASC, 'pulses', 'Both absent') || has(a, VASC, 'rest_pain', 'Yes') || has(a, VASC, 'cap_refill', 'More than 2 seconds')
  || history(a).includes('Claudication / peripheral arterial disease');
const notDone = (a: Answers, s: string, q: string) => { const v = ans(a, s, q); return !v || v === 'Not done'; };
const compressed = (a: Answers) => COMPRESSION.slice(1, 4).includes(ans(a, COMP, 'compression_now'));

const abpis = (a: Answers): number[] => [n(a, VASC, 'abpi'), has(a, ULC, 'side', 'Both legs') ? n(a, VASC, 'abpi_other') : null].filter((x): x is number => x != null && x > 0);

export type CompressionBand = 'unknown' | 'full' | 'reduced' | 'none_low' | 'none_high';
/** The compression decision from the ABPI: the lowest leg decides; over 1.3 on either leg is unreliable. */
export function compressionBand(a: Answers): CompressionBand {
  const v = abpis(a);
  if (!v.length) return 'unknown';
  const lo = Math.min(...v), hi = Math.max(...v);
  if (hi > 1.3) return 'none_high';
  if (lo < 0.5) return 'none_low';
  if (lo < 0.8) return 'reduced';
  return 'full';
}
const lowAbpi = (a: Answers) => { const v = abpis(a); return v.length ? Math.min(...v) : null; };
const highAbpi = (a: Answers) => { const v = abpis(a); return v.length ? Math.max(...v) : null; };
const canCompress = (a: Answers) => ['full', 'reduced'].includes(compressionBand(a));
const arterialProblem = (a: Answers) => isCause(a, 'Arterial') || ['none_low', 'none_high', 'reduced'].includes(compressionBand(a)) || arterialSigns(a);

/** % smaller than the first (or previous) measurement, or null. */
export function areaReduction(a: Answers): number | null {
  const area = woundArea(a);
  const base = n(a, MSR, 'baseline_area') ?? n(a, MSR, 'prev_area');
  return area != null && base ? Math.round(((base - area) / base) * 100) : null;
}
const notOnTrack = (a: Answers) => {
  const r = areaReduction(a);
  return (r !== null && r < 40 && (weeks(a) ?? 0) >= 4) || has(a, ULC, 'trajectory', 'No change') || has(a, ULC, 'trajectory', 'Larger or deeper');
};
const biopsyNeeded = (a: Answers) => atypical(a).length > 0 || (weeks(a) ?? 0) >= 26 || isCause(a, 'Malignant (Marjolin / skin cancer suspected)', 'Vasculitis / pyoderma gangrenosum', 'Not clear yet')
  || has(a, BED, 'edge', 'Raised / everted (? malignancy)');
const pyoderma = (a: Answers) => isCause(a, 'Vasculitis / pyoderma gangrenosum') || atypical(a).includes(ATYPICAL[1]);
const buruli = (a: Answers) => isCause(a, 'Buruli ulcer (suspected)') || atypical(a).includes(ATYPICAL[3]);

// ── scores ───────────────────────────────────────────────────────────────

const BAND_TEXT: Record<CompressionBand, { band: string; tone: 'ok' | 'warn' | 'danger' | 'info' }> = {
  unknown: { band: 'ABPI not measured — no compression yet', tone: 'warn' },
  full: { band: 'Full compression is safe (0.8–1.3)', tone: 'ok' },
  reduced: { band: 'Reduced compression only, with vascular advice (0.5–0.79)', tone: 'warn' },
  none_low: { band: 'No compression — critical arterial disease (under 0.5)', tone: 'danger' },
  none_high: { band: 'No compression — calcified arteries, reading unreliable (over 1.3)', tone: 'danger' },
};

export const legUlcerScores: ScoreDef[] = [
  {
    id: 'abpi_band', label: 'Compression (ABPI)', reference: BASIS,
    compute: (a) => {
      if (!ans(a, VASC, 'pulses') && !abpis(a).length) return null;
      const b = compressionBand(a);
      const lo = lowAbpi(a), hi = highAbpi(a);
      return { value: b === 'unknown' ? 'Not measured' : lo === hi ? String(lo) : `${lo}–${hi}`, ...BAND_TEXT[b] };
    },
  },
  areaScore,
  pushScore,
  infectionScore,
];

// ── alerts ───────────────────────────────────────────────────────────────

export const legUlcerFlags: FlagRule[] = [
  { severity: 'urgent', text: 'Infected leg ulcer with sepsis — sepsis pathway, blood cultures, IV antibiotics and urgent surgical review', when: sepsis },
  { severity: 'urgent', text: 'Crepitus or rapidly spreading necrosis — exclude necrotising soft-tissue infection (surgical emergency)', when: necrotising },
  { severity: 'urgent', text: 'Acute limb ischaemia — emergency vascular referral now; heparin if no contraindication', when: acuteIschaemia },
  { severity: 'urgent', text: 'Bleeding from the ulcer or a varix — lie flat, raise the leg, firm direct pressure; suture-ligate if it continues', when: (a) => emergency(a).includes(LU_EMERGENCY[4]) },
  { severity: 'urgent', text: 'ABPI under 0.5 — critical arterial disease: no compression, urgent vascular referral', when: (a) => compressionBand(a) === 'none_low' },
  { severity: 'urgent', text: 'Compression on with no ABPI recorded, or with an ABPI under 0.8 / over 1.3 — check the toes now and measure the ABPI before re-applying', when: (a) => compressed(a) && (compressionBand(a) === 'unknown' || ['none_low', 'none_high'].includes(compressionBand(a)) || (compressionBand(a) === 'reduced' && has(a, COMP, 'compression_now', COMPRESSION[1]))) },
  { severity: 'warning', text: 'ABPI not measured — no compression until it is (hand-held Doppler at this visit)', when: (a) => venousCause(a) && compressionBand(a) === 'unknown' && !healed(a) },
  { severity: 'warning', text: 'Atypical ulcer or open 6 months or more — biopsy the edge (Marjolin ulcer, vasculitis, Buruli)', when: biopsyNeeded },
  { severity: 'warning', text: 'Less than 40% smaller after 4 weeks — re-check the cause, the ABPI, infection and that the compression is worn', when: notOnTrack },
  { severity: 'warning', text: 'Venous cause recorded but no signs of venous disease — question the diagnosis', when: (a) => isCause(a, 'Venous') && has(a, ULC, 'venous_signs', 'None') },
  { severity: 'warning', text: 'Purple, undermined, very painful edge — think of pyoderma gangrenosum: do not debride aggressively (pathergy)', when: pyoderma },
  { severity: 'warning', text: 'Bone exposed or probe-to-bone — exclude osteomyelitis (X-ray, bone biopsy)', when: boneExposed },
  { severity: 'warning', text: 'Caustic or traditional applications on the wound — clean them off; check for chemical injury', when: (a) => list(a, ULC, 'applied').some(x => /Herbs|Bleach/.test(x)) },
];

// ── plan ─────────────────────────────────────────────────────────────────

export const legUlcerPlan = (age: AgeProfile): PlanRule[] => [
  // Cause-specific reviews that already exist
  { domain: 'Surgical / wound management', text: 'Diabetic / neuropathic foot ulcer: complete the Diabetic foot ulcer review as well (off-loading, IWGDF infection grade, limb salvage)', when: (a) => isCause(a, 'Diabetic / neuropathic') || (hasDm(a) && has(a, ULC, 'site', 'Toes / heel / sole')) },
  { referrals: refer(UNIT.haematology), domain: 'Surgical / wound management', text: 'Sickle cell disease: complete the Sickle cell ulcer review as well (unit protocol v1.0 — haematology, transfusion targets, hydroxyurea)', when: sickle },

  // Venous: compression decided by the ABPI
  { domain: 'Surgical / wound management', priority: 'urgent', text: 'No compression until the ABPI is measured: measure the ABPI of the ulcer leg (hand-held Doppler) at this visit', why: `Compression needs arterial disease excluded (${BASIS})`,
    when: (a) => venousCause(a) && compressionBand(a) === 'unknown' && !healed(a) },
  { domain: 'Surgical / wound management', text: 'Full compression, about 40 mmHg at the ankle: a multilayer or two-layer system applied by a trained nurse, changed once or twice a week (more often with heavy exudate); toes to just below the knee', why: BASIS,
    when: (a) => venousCause(a) && compressionBand(a) === 'full' && !healed(a) },
  { domain: 'Surgical / wound management', priority: 'urgent', text: (a) => `Reduced compression only (about 20–25 mmHg) and only with vascular advice — ABPI ${lowAbpi(a)} means mixed arterial and venous disease; check the foot colour and pain at each change`, why: BASIS,
    when: (a) => venousCause(a) && compressionBand(a) === 'reduced' && !healed(a) },
  { domain: 'Surgical / wound management', priority: 'urgent', text: (a) => compressionBand(a) === 'none_low' ? `No compression: ABPI ${lowAbpi(a)} — critical arterial disease` : `No compression on this reading: ABPI ${highAbpi(a)} — calcified arteries give a falsely high ABPI; toe pressures or arterial duplex first`, why: BASIS,
    when: (a) => ['none_low', 'none_high'].includes(compressionBand(a)) && !healed(a) },
  { referrals: refer(UNIT.vascular), domain: 'Surgical / wound management', priority: 'urgent', text: 'Arterial signs recorded despite this ABPI (absent pulses, rest pain or slow refill): vascular assessment before full compression', why: BASIS,
    when: (a) => venousCause(a) && canCompress(a) && arterialSigns(a) },
  { domain: 'Surgical / wound management', priority: 'urgent', text: 'Diabetes or neuropathy under compression: the ABPI may read falsely high and pain may not warn of damage — pad the bony points, check the skin at every change, consider toe pressures', why: BASIS,
    when: (a) => venousCause(a) && canCompress(a) && (hasDm(a) || neuropathy(a)) },
  { domain: 'Surgical / wound management', priority: 'urgent', text: 'Heart failure: compression only when it is controlled (no breathlessness at rest, no fluid overload); start with reduced compression', why: BASIS,
    when: (a) => venousCause(a) && canCompress(a) && heartFailure(a) },
  { domain: 'Surgical / wound management', text: 'Compression not tolerated: find out why (pain, slipping, heat, cost); try a different system or reduced compression rather than stopping', why: BASIS, when: (a) => has(a, COMP, 'tolerated', 'No') },
  { domain: 'Surgical / wound management', text: 'A crepe bandage alone is not compression — replace it with a proper system once the ABPI allows', when: (a) => has(a, COMP, 'compression_now', 'Crepe bandage only') && venousCause(a) },
  { domain: 'Surgical / wound management', text: 'Under the compression: clean with water or saline, remove loose slough, a simple low-adherent dressing; emollient to the leg skin', why: BASIS, when: (a) => venousCause(a) && !healed(a) },
  { domain: 'Surgical / wound management', text: 'Venous eczema: emollient daily and a moderate topical steroid to the eczema (not the ulcer) for 1–2 weeks; patch-test if it does not settle (dressing allergy)', why: BASIS,
    when: (a) => list(a, ULC, 'venous_signs').includes('Venous eczema (itchy, red, scaly skin)') },
  { domain: 'Surgical / wound management', text: 'Healed: below-knee compression stockings (class 2–3, 18–35 mmHg as the ABPI allows) every day for life; replace every 3–6 months; recheck the ABPI yearly', why: `Recurrence prevention (${BASIS})`,
    when: (a) => healed(a) && venousCause(a) },
  { domain: 'Comorbidity and metabolic optimisation', text: 'Pentoxifylline 400 mg three times daily with compression (adults); continue while the ulcer is healing and review at each visit — prescribe from the medicines list', why: `Improves healing with compression (${BASIS}, grade A)`,
    when: (a) => venousCause(a) && !healed(a) && !hasDm(a) && (age.ageYears ?? 0) >= 18 && !emergency(a).includes(LU_EMERGENCY[4]) },
  { domain: 'Rehabilitation and function', text: 'Walk regularly and exercise the ankle (pump the foot up and down 10 times every hour); raise the legs above the hip when resting, 30 minutes 3–4 times a day; avoid standing still for long', why: `Calf muscle pump and elevation (${BASIS})`,
    when: (a) => venousCause(a) || isCause(a, 'Lymphoedema-related') },
  { referrals: refer(UNIT.physio), domain: 'Rehabilitation and function', text: 'Physiotherapy for the stiff ankle: the calf pump needs ankle movement', when: (a) => has(a, COMP, 'ankle', 'No — stiff or fixed ankle') },

  // Arterial
  { domain: 'Surgical / wound management', priority: 'urgent', text: 'Arterial ulcer: keep dry necrosis dry and do not sharp-debride it until the leg is revascularised; no compression; protect the heel and toes; legs level or slightly down at night', why: ESVS_PAD,
    when: (a) => isCause(a, 'Arterial') || compressionBand(a) === 'none_low' },
  { domain: 'Comorbidity and metabolic optimisation', text: 'Peripheral arterial disease: best medical therapy — stop smoking, antiplatelet and statin unless contraindicated, blood pressure and glucose control; supervised walking for claudication', why: ESVS_PAD, when: arterialProblem },
  { domain: 'Surgical / wound management', text: 'Revascularise before grafting or flap cover when the leg is ischaemic', why: ESVS_PAD,
    when: (a) => has(a, COMP, 'surgery', 'Revascularisation first') || (arterialProblem(a) && ['Skin graft once the bed is ready', 'Flap cover (exposed tendon or bone)'].includes(ans(a, COMP, 'surgery'))) },

  // Other causes
  { referrals: refer(UNIT.dermatology, UNIT.rheumatology, 'urgent'), domain: 'Surgical / wound management', text: 'Pyoderma gangrenosum / vasculitis suspected: no aggressive debridement (pathergy); biopsy the edge; dermatology / rheumatology; systemic treatment (e.g. steroids) is their decision', when: pyoderma },
  { domain: 'Infection control and antimicrobials', text: 'Buruli ulcer suspected: swab / fine-needle aspirate for IS2404 PCR before treatment; notify the state Buruli / TB-leprosy programme; WHO treatment is rifampicin 10 mg/kg daily + clarithromycin 7.5 mg/kg twice daily for 8 weeks, with surgery for large lesions', why: 'WHO Buruli ulcer treatment guidance (2017)', when: buruli },
  { domain: 'Surgical / wound management', text: 'Lymphoedema: limb hygiene and skin care, elevation, compression once the ABPI allows; treat fungal infection between the toes', when: (a) => isCause(a, 'Lymphoedema-related') || history(a).includes('Lymphoedema / podoconiosis') },
  { domain: 'Surgical / wound management', text: 'Pressure ulcer of the leg or heel: off-load completely (heel-suspension boot or pillow under the calf)', when: (a) => isCause(a, 'Pressure') },
  { domain: 'Surgical / wound management', text: 'Clean off herbs, powders or caustic applications; explain why they delay healing', when: (a) => list(a, ULC, 'applied').some(x => x !== 'Nothing') },

  // Surgery
  { domain: 'Surgical / wound management', text: 'Split-skin graft once the bed is clean and granulating, infection controlled and (venous) compression possible over the graft; continue compression after it takes', why: BASIS,
    when: (a) => has(a, COMP, 'surgery', 'Skin graft once the bed is ready') },
  { domain: 'Surgical / wound management', text: 'Exposed tendon or bone: debride, consider NPWT to build granulation, then a local or free flap; check the inflow first', when: (a) => has(a, COMP, 'surgery', 'Flap cover (exposed tendon or bone)') || has(a, ULC, 'ulcer_depth', 'Muscle or tendon exposed') || boneExposed(a) },

  // Infection
  { domain: 'Infection control and antimicrobials', text: 'Local infection: antiseptic dressing (cadexomer iodine, silver or PHMB) for 2 weeks, then review; no oral antibiotic', why: 'IWII 2022', when: (a) => infectionLevel(a) === 'local' },
  { domain: 'Infection control and antimicrobials', text: 'No antibiotics for a leg ulcer without spreading or systemic infection — colonisation is expected', why: `IWII 2022; ${BASIS}`, when: (a) => infectionLevel(a) === 'none' },
  { domain: 'Infection control and antimicrobials', priority: 'urgent', text: 'Spreading infection (cellulitis around the ulcer): tissue culture after cleansing, then systemic antibiotics; review at 48–72 h; mark the edge of the redness', why: 'IWII 2022', when: (a) => spreading(a) || sepsis(a) },

  // Investigations
  { domain: 'Investigations', kind: 'investigation', text: 'Full blood count', when: (a) => n(a, PT, 'hb') === null && n(a, RED, 'wbc') === null },
  { domain: 'Investigations', kind: 'investigation', text: 'Urea, electrolytes and creatinine', when: (a) => n(a, PT, 'creat') === null && n(a, PT, 'egfr') === null },
  { domain: 'Investigations', kind: 'investigation', text: 'CRP and ESR', when: (a) => n(a, PT, 'crp') === null || n(a, PT, 'esr') === null },
  { domain: 'Investigations', kind: 'investigation', text: 'Random blood glucose and HbA1c', when: (a) => n(a, PT, 'hba1c') === null && (hasDm(a) || has(a, PT, 'dm', 'Unknown') || n(a, PT, 'rbs') === null) },
  { domain: 'Investigations', kind: 'investigation', text: 'Serum albumin', when: (a) => n(a, PT, 'albumin') === null },
  { domain: 'Investigations', kind: 'investigation', text: 'Haemoglobin electrophoresis (genotype)', why: 'Sickle cell ulcers need their own plan', when: (a) => has(a, PT, 'genotype', 'Not known') },
  { domain: 'Investigations', kind: 'investigation', priority: 'urgent', text: 'ABPI of both legs (hand-held Doppler)', why: `Required before compression (${BASIS})`, when: (a) => !abpis(a).length },
  { domain: 'Investigations', kind: 'investigation', priority: 'urgent', text: 'Toe pressures / toe–brachial index or arterial duplex', why: 'ABPI over 1.3 — calcified arteries', when: (a) => compressionBand(a) === 'none_high' && notDone(a, VASC, 'art_imaging') },
  { referrals: refer(UNIT.vascular), domain: 'Investigations', kind: 'investigation', text: 'Arterial duplex (then angiography if reconstructable) — vascular surgery', why: ESVS_PAD, when: (a) => arterialProblem(a) && notDone(a, VASC, 'art_imaging') && compressionBand(a) !== 'none_high' },
  { domain: 'Investigations', kind: 'investigation', text: 'Venous duplex scan of the leg: superficial reflux can be treated by ablation', why: `${BASIS}; ${EVRA}`, when: (a) => venousCause(a) && notDone(a, VASC, 'duplex') },
  { domain: 'Investigations', kind: 'investigation', priority: 'urgent', text: 'Punch or wedge biopsy from the ulcer edge for histology (and culture)', why: 'Atypical, or open 6 months or more: exclude skin cancer (Marjolin), vasculitis and Buruli', when: biopsyNeeded },
  { domain: 'Investigations', kind: 'investigation', text: 'Vasculitis screen: ANA, ANCA, rheumatoid factor, complement, hepatitis B and C, cryoglobulins, urinalysis', when: pyoderma },
  { domain: 'Investigations', kind: 'investigation', text: 'Plain X-ray of the bone under the ulcer (osteomyelitis, periostitis, Marjolin invasion)', when: boneExposed },
  { domain: 'Investigations', kind: 'investigation', text: 'Wound swab or tissue sample for culture (after cleansing)', when: (a) => spreading(a) || sepsis(a) },
  { domain: 'Investigations', kind: 'investigation', priority: 'urgent', text: 'Blood cultures and lactate before antibiotics', when: sepsis },
  { domain: 'Investigations', kind: 'investigation', text: 'HIV test offered (with consent)', when: (a) => buruli(a) || isCause(a, 'Not clear yet', 'Tropical ulcer') },

  // Referrals
  { referrals: refer(UNIT.vascular), domain: 'Follow-up and safety-netting', priority: 'urgent', text: (a) => `${compressionBand(a) === 'none_low' || acuteIschaemia(a) ? 'Urgent vascular surgery referral' : 'Vascular surgery referral'} — ABPI outside 0.8–1.3 or arterial signs`, why: ESVS_PAD,
    when: (a) => arterialProblem(a) || acuteIschaemia(a) },
  { referrals: refer(UNIT.vascular), domain: 'Follow-up and safety-netting', text: 'Vascular surgery for early endovenous ablation of superficial reflux (within 2 weeks of referral, alongside compression)', why: EVRA,
    when: (a) => venousCause(a) && !healed(a) && !['Deep reflux or obstruction', 'No reflux'].includes(ans(a, VASC, 'duplex')) },
  { referrals: refer(UNIT.woundNursing), domain: 'Follow-up and safety-netting', text: 'Wound care nurse / dressing clinic for compression bandaging', why: `Trained application (${BASIS})`, when: (a) => venousCause(a) && canCompress(a) && !healed(a) },

  // Comorbidity
  { domain: 'Comorbidity and metabolic optimisation', text: 'Glycaemic control: capillary glucose before meals; target 6–10 mmol/L', when: hasDm },
  { domain: 'Comorbidity and metabolic optimisation', text: 'Stop smoking — cessation support and nicotine replacement', when: (a) => has(a, PT, 'smoking', 'Current smoker') },
  { domain: 'Comorbidity and metabolic optimisation', text: 'Correct anaemia (haemoglobin below 10 g/dL) — find the cause', when: (a) => (n(a, PT, 'hb') ?? 99) < 10 },
  { domain: 'Comorbidity and metabolic optimisation', text: 'Kidney disease: renally adjusted doses; avoid NSAIDs', when: ckd },
  { domain: 'VTE prophylaxis', text: 'No anti-embolism stockings on a leg with an ulcer — use mechanical prophylaxis on the other leg only, or a foot pump', why: 'NICE NG89' },

  // Pain
  { domain: 'Analgesia and comfort', text: 'Analgesia 30–60 minutes before dressing changes and compression; atraumatic dressings; worsening pain under compression needs the bandage off and the foot checked', when: (a) => (n(a, COMP, 'pain_dressing') ?? 0) >= 4 || (n(a, COMP, 'pain') ?? 0) >= 4 },

  // Education and follow-up
  { domain: 'Counselling, education and consent', text: 'Explain: compression heals a venous ulcer — keep it on as the nurse says, never cut it off yourself; walk, move the ankle, raise the legs; moisturise the leg skin; avoid knocks', when: venousCause },
  { domain: 'Follow-up and safety-netting', text: 'Measure and photograph every 2–4 weeks; expect about 40% smaller by 4 weeks; recheck the ABPI if not healing, if the pain changes, or every 3–6 months under compression', why: BASIS, when: (a) => !healed(a) },
  { domain: 'Follow-up and safety-netting', text: 'Come back the same day if the toes go blue, white, cold or numb under the bandage, if pain gets much worse, or for spreading redness or fever' },
];

// ── patient handout (plain words; English, Igbo, Pidgin) ───────────────────────────────

export function legUlcerHandout(a: Answers, lang: HandoutLang = 'en'): ConditionHandout | null {
  if (!cause(a)) return null;
  const T = handoutT(lang);
  const band = compressionBand(a);
  const venous = venousCause(a);
  const mx = (a.manage || {}) as Record<string, any>;
  const dressing = [...(mx.primary || []), ...(mx.secondary || [])].join(' + ');
  const sections: ConditionHandout['sections'] = [];
  sections.push({ title: T('Your ulcer'), lines: [
    venous ? T('What we think caused it: weak valves in the leg veins, so blood pools in the lower leg (a venous ulcer).')
      : isCause(a, 'Arterial') ? T('What we think caused it: poor blood flow in the arteries of the leg (an arterial ulcer).')
      : T('What we think caused it: {cause} — your doctor will explain.', { cause: T(CAUSE_WORD[cause(a)] || 'still being worked out') }),
    T('Leg ulcers heal slowly — often over 3 to 6 months. Keep every appointment.'),
    ...(dressing ? [T('Your dressing: {dressing}{freq}.', { dressing, freq: mx.frequency ? T(', changed {f}', { f: T(String(mx.frequency).toLowerCase()) }) : '' })] : []),
  ] });
  if (venous) {
    sections.push({ title: T('The bandage or stocking (compression)'), lines: (band === 'full' || band === 'reduced' ? [
      'The bandage squeezes the leg and pushes blood back up to the heart. This is what heals the ulcer.',
      'Keep it on day and night, as the nurse says. Do not cut it or take it off yourself.',
      'Keep it dry: cover it with a plastic bag to bathe.',
      'Take it off and come the same day if your toes go blue, white, cold or numb, or the pain gets much worse.',
    ] : [
      'You need a simple blood-flow test of the legs (ABPI) before a compression bandage can be used safely.',
      'Until then, do not wrap the leg tightly yourself.',
    ]).map(l => T(l)) });
    sections.push({ title: T('Help the blood flow'), lines: [
      'Walk every day, a little at a time.',
      'Move your foot up and down 10 times every hour when you sit.',
      'Raise your legs above the level of your hip for 30 minutes, 3 or 4 times a day — and at night, raise the foot of the bed.',
      'Do not stand still for long, and do not sit with your legs crossed.',
    ].map(l => T(l)) });
  } else if (arterialProblem(a)) {
    sections.push({ title: T('Blood flow to the leg'), lines: [
      'Do NOT use a tight bandage or stocking on this leg.',
      'Keep the leg level or slightly down when you sleep; do not raise it high.',
      'Stop smoking — it is the most important thing you can do for this leg.',
      'Keep the foot warm, but never use a hot water bottle or fire on it.',
    ].map(l => T(l)) });
  }
  sections.push({ title: T('Skin care'), lines: [
    'Wash the leg gently with water; pat it dry.',
    'Use a simple moisturiser (emollient) on the leg skin every day — not on the ulcer itself.',
    'Do not put herbs, powders, hot water, salt, kerosene or bleach on the ulcer.',
    'Protect the leg from knocks and scratches.',
  ].map(l => T(l)) });
  sections.push({ title: T('Eat well and look after your health'), lines: [
    'Eat a protein food at every meal: eggs, fish, beans, chicken, milk, groundnut.',
    ...(hasDm(a) ? ['Keep your sugar under control — take your diabetes medicines every day.'] : []),
    ...(has(a, PT, 'smoking', 'Current smoker') ? ['Stop smoking — ask us for help.'] : []),
  ].map(l => T(l)) });
  if (venous) sections.push({ title: T('After it heals'), lines: [
    'Wear your compression stockings every day for life. Most venous ulcers come back if the stockings are stopped.',
    'Get new stockings every 3 to 6 months.',
  ].map(l => T(l)) });
  sections.push({ title: T('Come back the same day if'), lines: [
    'Fever, shivering, or you feel very unwell.',
    'Redness or swelling spreading up the leg, or a bad smell.',
    'Toes cold, pale, blue or numb (take the bandage off first).',
    'Heavy bleeding — lie down, raise the leg and press firmly on it.',
  ].map(l => T(l)) });
  return finishHandout({ title: T('Looking after your leg ulcer'), sections }, lang);
}

// ── the condition ────────────────────────────────────────────────────────

const EXUDATE: Record<string, 'none' | 'low' | 'moderate' | 'high'> = { None: 'none', Light: 'low', Moderate: 'moderate', Heavy: 'high' };
const MOBILITY: Record<string, 'ambulatory' | 'chair' | 'bedbound'> = { 'Walks unaided': 'ambulatory', 'Walks with a stick / frame': 'ambulatory', 'Chair-bound': 'chair', 'Bed-bound': 'bedbound' };
const CAUSE_WORD: Record<string, string> = {
  Venous: 'venous', Arterial: 'arterial', 'Mixed arterial and venous': 'mixed arterial–venous', 'Diabetic / neuropathic': 'diabetic / neuropathic',
  'Sickle cell': 'sickle cell', Pressure: 'pressure', 'Buruli ulcer (suspected)': '? Buruli', 'Tropical ulcer': 'tropical', 'Vasculitis / pyoderma gangrenosum': '? vasculitic / pyoderma',
  'Malignant (Marjolin / skin cancer suspected)': '? malignant (Marjolin)', 'Lymphoedema-related': 'lymphoedema-related', 'Traumatic — not healing': 'non-healing traumatic', 'Not clear yet': 'chronic',
};
const SITE_WORD = (s: string) => s.replace('Gaiter area — medial (above the inner ankle)', 'medial gaiter').replace('Gaiter area — lateral (above the outer ankle)', 'lateral gaiter').replace(' / ', '/').toLowerCase();

export const LEG_ULCER_REFS = [
  'SIGN 120 — Management of chronic venous leg ulcers (2010)',
  'NICE CKS — Leg ulcer: venous (2023)',
  'ESVS — Clinical Practice Guidelines on the management of chronic venous disease of the lower limbs (2022)',
  'Gohel MS et al. EVRA: early endovenous ablation in venous ulceration. N Engl J Med 2018;378:2105-14',
  'Global Vascular Guidelines on chronic limb-threatening ischaemia (2019); ESVS 2024 peripheral arterial disease guideline',
  'WHO — Treatment of Mycobacterium ulcerans disease (Buruli ulcer) (2012, updated 2017)',
  'International Wound Infection Institute — Wound infection in clinical practice (2022)',
  'NICE NG89 — Venous thromboembolism in over 16s (2018, updated 2019)',
];

export const LEG_ULCER_DEF: ConditionReviewDef = {
  id: LEG_ULCER_ID,
  title: 'Chronic leg ulcer review',
  short: 'Leg ulcer',
  icon: '🦵',
  subtitle: 'Cause first · ABPI before compression · SIGN 120 / ESVS · biopsy the atypical ulcer',
  description: 'Venous, arterial, mixed, sickle cell, Buruli, vasculitic or malignant: the cause, the ABPI and the compression it allows, the veins and arteries, measurements and tissue, infection, biopsy and the surgical plan — with antibiotics, nutrition, hydration and DVT prophylaxis built in.',
  sections: () => legUlcerSections(),
  scores: () => legUlcerScores,
  flags: () => legUlcerFlags,
  plan: (age) => legUlcerPlan(age),
  references: LEG_ULCER_REFS,
  counselling: [
    'Why compression heals a venous ulcer, and keeping it on', 'Walking, ankle exercises and raising the legs', 'Skin care and avoiding knocks',
    'Stopping smoking', 'Food and protein for healing', 'Stockings for life once healed', 'Why a biopsy is needed', 'Warning signs that need a same-day visit',
  ],
  diagnosis: (a) => {
    const c = cause(a), site = String(ans(a, ULC, 'site') || ''), side = String(ans(a, ULC, 'side') || '');
    if (!c || !site) return null;
    const parts = [`${side === 'Both legs' ? 'Bilateral' : side} ${SITE_WORD(site)} ${CAUSE_WORD[c] || c.toLowerCase()} leg ulcer`.trim()];
    parts[0] = parts[0].charAt(0).toUpperCase() + parts[0].slice(1);
    const wk = weeks(a);
    if (wk) parts.push(`${wk} weeks`);
    const area = woundArea(a);
    if (area) parts.push(`${area} cm²`);
    if (has(a, ULC, 'episode', 'Has had a leg ulcer before')) parts.push('recurrent');
    const b = compressionBand(a);
    if (b !== 'unknown') parts.push(`ABPI ${lowAbpi(a) === highAbpi(a) ? lowAbpi(a) : `${lowAbpi(a)}–${highAbpi(a)}`}`);
    const lvl = infectionLevel(a);
    if (lvl && lvl !== 'none') parts.push(`${lvl === 'local' ? 'local' : lvl === 'spreading' ? 'spreading' : 'systemic'} infection`);
    if (hasDm(a) && c !== 'Diabetic / neuropathic') parts.push('diabetes');
    if (sickle(a) && c !== 'Sickle cell') parts.push(`Hb ${ans(a, PT, 'genotype')}`);
    return parts.join('; ');
  },
  infection: (a): InfectionKind | null => {
    if (necrotising(a)) return 'necrotising';
    if (sepsis(a)) return 'ssti_iv';
    if (spreading(a)) return 'ssti_oral';
    return null;
  },
  pain: (a): PainSeverity | null => {
    const p = Math.max(n(a, COMP, 'pain') ?? -1, n(a, COMP, 'pain_dressing') ?? -1);
    return p < 0 ? null : p >= 7 ? 'severe' : p >= 4 ? 'moderate' : 'mild';
  },
  allergies: (a) => String(ans(a, PT, 'allergies') || ''),
  comorbidityText: (a) => [hasDm(a) ? 'diabetes' : '', ckd(a) ? 'CKD' : '', sickle(a) ? 'sickle cell' : '', heartFailure(a) ? 'heart failure' : ''].filter(Boolean).join(' '),
  nutrition: (a) => ({
    diabetes: hasDm(a),
    ckd: ckd(a),
    dialysis: has(a, PT, 'kidney', 'On dialysis'),
    sepsis: sepsis(a),
    stress: sepsis(a) ? 'sepsis' : spreading(a) ? 'infection' : 'none',
    woundAreaCm2: woundArea(a),
    exudate: EXUDATE[ans(a, BED, 'exudate_amt')],
    mobility: MOBILITY[ans(a, PT, 'mobility')] ?? 'ambulatory',
    labs: {
      ...(n(a, PT, 'hba1c') !== null ? { hba1cPct: n(a, PT, 'hba1c') } : {}),
      ...(n(a, PT, 'crp') !== null ? { crpMgL: n(a, PT, 'crp') } : {}),
      ...(n(a, PT, 'creat') !== null ? { creatinineUmolL: n(a, PT, 'creat') } : {}),
      ...(n(a, PT, 'rbs') !== null ? { glucoseMmolL: n(a, PT, 'rbs') } : {}),
      ...(n(a, PT, 'albumin') !== null ? { albuminGL: n(a, PT, 'albumin') } : {}),
      ...(n(a, PT, 'hb') !== null ? { hbGL: n(a, PT, 'hb')! * 10 } : {}),
    },
  }),
  nilByMouth: (a) => has(a, 'nutrition', 'intake', 'Nil by mouth / tube fed'),
  bleedingRisk: (a) => emergency(a).includes(LU_EMERGENCY[4]),
  handout: (a, _age, lang) => legUlcerHandout(a, lang),
  handoutLangs: HANDOUT_LANGS,
  healingChart: true,
  confirmed: 'Content confirmed by the owner (30 Dec 2026): venous rules as in CAREBRIDGE; arterial, Buruli and biopsy lines confirmed. Suggestions only: the clinician examines, decides and signs.',
  differentials: () => [
    { id: 'arterial', label: 'Arterial disease (arterial or mixed ulcer)', clue: 'absent pulses, rest pain, punched-out ulcer on the foot or shin, cold pale foot, claudication, smoker', test: 'ABPI of both legs (toe pressures if over 1.3); arterial duplex', mustExclude: true },
    { id: 'marjolin', label: 'Malignant change (Marjolin ulcer / SCC / BCC)', clue: 'long-standing ulcer, raised or rolled edge, contact bleeding, exuberant tissue, growth despite care', test: 'Edge biopsy (wedge or punch, at the edge)' },
    { id: 'scd', label: 'Sickle cell ulcer', clue: 'young patient, malleolar ulcer, anaemia, crises; genotype SS or SC', test: 'Haemoglobin electrophoresis' },
    { id: 'diabetic', label: 'Diabetic / neuropathic ulcer', clue: 'diabetes, lost monofilament sensation, ulcer on the foot or over a pressure point', test: 'Glucose / HbA1c; 10 g monofilament' },
    { id: 'buruli', label: 'Buruli ulcer (Mycobacterium ulcerans)', clue: 'painless, deeply undermined edges, young patient from a swampy or riverine area', test: 'Swab / FNA for IS2404 PCR' },
    { id: 'vasculitis', label: 'Vasculitis / pyoderma gangrenosum', clue: 'purple undermined edge, very painful, many ulcers, worse after debridement, joint or bowel disease', test: 'Edge biopsy; vasculitis screen — do not debride aggressively' },
    { id: 'osteo', label: 'Underlying osteomyelitis', clue: 'bone exposed or probe-to-bone, sinus, raised ESR, ulcer over the tibia', test: 'Plain X-ray; bone biopsy' },
  ],
  bundle: () => [
    { id: 'abpi', label: 'ABPI of both legs documented before any compression', why: 'compression on an ischaemic leg causes necrosis' },
    { id: 'cause', label: 'Cause recorded and the matching treatment started (compression / revascularisation / biopsy)' },
    { id: 'compression', label: 'Compression started and applied by a trained nurse', when: (a) => venousCause(a) && canCompress(a) && !healed(a) },
    { id: 'elevation', label: 'Leg elevation and ankle exercises taught', when: venousCause },
    { id: 'duplex', label: 'Venous duplex requested (ablation referral if superficial reflux)', when: venousCause },
    { id: 'glucose', label: 'Glucose / HbA1c and genotype known' },
    { id: 'biopsy', label: 'Edge biopsy taken', when: biopsyNeeded, urgent: true },
    { id: 'tetanus', label: 'Tetanus status checked; toxoid given if due', why: 'open wound' },
    { id: 'hosiery', label: 'Compression stockings for life prescribed', when: (a) => healed(a) && venousCause(a) },
  ],
};
