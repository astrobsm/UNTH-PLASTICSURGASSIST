/**
 * Lymphoedema review (limbs, genitals, breast / chest wall, face).
 *
 * Drafted from the guidelines cited below; content confirmed by the owner
 * 30 Dec 2026 (there is no separate unit protocol for lymphoedema).
 *   - International Society of Lymphology (ISL) consensus document 2020 —
 *     staging 0–III and severity by excess volume (minimal under 20%,
 *     moderate 20–40%, severe over 40%);
 *   - British Lymphology Society (BLS) / International Lymphoedema Framework
 *     (ILF) best practice, and the BLS / LSN consensus on cellulitis in
 *     lymphoedema (2016) — 14-day treatment, prophylaxis after 2 attacks a year;
 *   - WHO lymphatic filariasis morbidity management and disability prevention
 *     (MMDP, 2013 / 2021) and WHO podoconiosis guidance.
 *
 * Compression on a leg follows the same ABPI bands as the chronic leg ulcer
 * review (./legUlcer): a blank ABPI is never taken as normal —
 *   ABPI 0.8–1.3 full compression; 0.5–0.79 reduced, with vascular advice;
 *   under 0.5 or over 1.3 none. The lowest leg decides.
 * An arm needs no ABPI. A child (arterial disease is rare) may be compressed
 * at low pressure when both foot pulses are present — a draft choice.
 *
 * Nigeria: onchocerciasis is co-endemic, so DEC is not used for filariasis
 * (ivermectin + albendazole instead), and Loa loa must be considered before
 * ivermectin where it occurs.
 */
import { ans, has, multi, n, note, num, sel, text } from '../templates/common';
import type { Answers, FlagRule, PlanRule, ScoreDef, TemplateSection } from '../templates/types';
import type { InfectionKind, PainSeverity } from '../prescribing/quickPacks';
import type { AgeProfile } from '../templates/paediatric';
import type { CompressionBand } from './legUlcer';
import type { ConditionHandout, ConditionReviewDef, HandoutLang } from './types';
import { finishHandout, handoutT, HANDOUT_LANGS } from './handoutLanguages';
import { refer, UNIT } from './referralUnits';

export const LYMPHOEDEMA_ID = 'lymphoedema';

const RED = 'ly_red', PT = 'ly_pt', CAUSE = 'ly_cause', EXAM = 'ly_exam', CARE = 'ly_care';

const ISL = 'ISL consensus document (Lymphology 2020)';
const BLS = 'BLS / ILF best practice; BLS–LSN consensus on cellulitis in lymphoedema (2016)';
const WHO_LF = 'WHO lymphatic filariasis MMDP (2013, 2021); WHO guideline on alternative MDA regimens (2017)';
const WHO_PODO = 'WHO podoconiosis guidance; Footwork / NTD podoconiosis care package';
const ABPI_BASIS = 'SIGN 120; NICE CKS leg ulcer – venous (2023); same bands as the chronic leg ulcer review';

export const LY_EMERGENCY = [
  'Sepsis signs (confused, low blood pressure, rigors)',
  'Crepitus or rapidly spreading redness / necrosis',
  'Sudden new swelling or calf pain (? DVT)',
  'New swelling after cancer treatment (? cancer returning)',
  'Purple or bruise-like nodules, or a growing lump, on the swollen limb',
];

export const LY_CAUSES = [
  'Primary — congenital (from birth or before 2 years)',
  'Primary — praecox (puberty to 35 years)',
  'Primary — tarda (after 35 years)',
  'After cancer surgery / radiotherapy',
  'Lymphatic filariasis',
  'Podoconiosis (barefoot on red-clay soil)',
  'After repeated cellulitis',
  'After injury or non-cancer surgery',
  'Obesity-related',
  'Chronic venous disease (phlebolymphoedema)',
  'Not clear yet',
];
const PRIMARY = LY_CAUSES.slice(0, 3);
const LIMBS = ['Right leg', 'Left leg', 'Right arm', 'Left arm', 'Genitals (scrotum / penis / vulva)', 'Breast / chest wall', 'Face / head and neck'];
const EXPOSURE = [
  'Walks barefoot or in open shoes most days',
  'Farms or works on red-clay (volcanic) soil',
  'Lives or lived in a filariasis area',
  'River blindness (onchocerciasis) in the area, or itchy skin nodules',
  'Eye worm (Loa loa) in the area',
  'Family member with the same swelling',
];
const STAGES = [
  'Stage 0 — latent (heaviness, no swelling yet)',
  'Stage I — soft, pits, goes down when raised',
  'Stage II — does not go down when raised; still pits',
  'Late stage II — firm, little or no pitting (fibrosis)',
  'Stage III — elephantiasis (skin changes, folds, warty skin)',
];
const SKIN = [
  'Thickened, hard skin (hyperkeratosis)',
  'Warty skin (papillomatosis)',
  'Deep skin folds',
  'Lymph leaking from the skin (lymphorrhoea)',
  'Small fluid blisters (lymphangiectasia)',
  'Fungal infection between the toes or in the folds',
  'Entry lesions (cracks, cuts, insect bites, eczema)',
  'Mossy foot (podoconiosis nodules)',
  'Open wound or ulcer',
  'Offensive smell',
];
const COMPRESSION = ['None', 'Multilayer short-stretch bandaging', 'Compression garment (stocking or sleeve)', 'Crepe bandage only', 'Home-made wrapping (cloth)'];
const SURGERY = [
  'Not yet decided',
  'Conservative care only',
  'Lymphovenous bypass (where available)',
  'Vascularised lymph node transfer (where available)',
  'Liposuction (non-pitting, fat-dominant)',
  'Debulking / excision (Charles or staged excision)',
  'Excision of folds, warty skin or genital swelling',
  'Not a surgical candidate',
];

const list = (a: Answers, s: string, q: string): string[] => (Array.isArray(ans(a, s, q)) ? ans(a, s, q) : []).filter((x: string) => x !== 'None');

// ── sections ────────────────────────────────────────────────────────────

export const lymphoedemaSections = (age: AgeProfile): TemplateSection[] => [
  {
    id: RED, title: 'Red flags — check first',
    subtitle: 'Any of these: same-day senior review (sepsis, DVT, cancer).',
    questions: [
      num('temp', 'Temperature', '°C', { required: true }),
      num('hr', 'Heart rate', '/min', { required: true }),
      num('sbp', 'Systolic blood pressure', 'mmHg'),
      num('wbc', 'White cell count', '× 10⁹/L'),
      sel('attack_now', 'Acute attack now (hot, red, painful, more swollen; often fever)', ['No', 'Yes'], { required: true, redFlags: ['Yes'] }),
      multi('emergency', 'Findings that need same-day senior review', ['None', ...LY_EMERGENCY], { required: true, redFlags: LY_EMERGENCY }),
    ],
  },
  {
    id: PT, title: 'The patient',
    questions: [
      sel('dm', 'Diabetes', ['No', 'Type 2', 'Type 1', 'Unknown'], { required: true }),
      multi('history', 'Past history', ['None', 'Breast cancer treated (surgery to the armpit / radiotherapy)', 'Pelvic, groin or skin cancer treated (surgery to the groin / radiotherapy)', 'Heart failure', 'Kidney disease', 'Liver disease', 'Deep vein thrombosis', 'Varicose veins', 'HIV', 'Thyroid disease'], { required: true }),
      sel('mobility', 'Mobility', ['Walks unaided', 'Walks with a stick / frame', 'Chair-bound', 'Bed-bound'], { required: true }),
      ...(age.minor ? [] : [sel('pregnant', 'Pregnant or breastfeeding', ['No', 'Pregnant', 'Breastfeeding', 'Not applicable'])]),
      num('hb', 'Haemoglobin', 'g/dL'),
      num('albumin', 'Serum albumin', 'g/L'),
      num('creat', 'Creatinine', 'µmol/L'),
      num('egfr', 'eGFR', 'mL/min/1.73 m²'),
      num('crp', 'CRP', 'mg/L'),
      num('rbs', 'Random blood glucose', 'mmol/L'),
      sel('urine_protein', 'Urine dipstick protein', ['Not done', 'Negative / trace', '1+', '2+ or more'], { redFlags: ['2+ or more'] }),
      text('allergies', 'Allergies', { required: true, placeholder: 'None known, or list them (e.g. penicillin — rash)' }),
      note('meds', 'All current medicines', { required: true, hint: 'Amlodipine / nifedipine, steroids and some others cause swelling' }),
    ],
  },
  {
    id: CAUSE, title: 'Where it is and what caused it',
    questions: [
      multi('limbs', 'Swollen parts', LIMBS, { required: true }),
      num('duration_yr', 'How long it has been swollen', 'years', { required: true }),
      multi('exposure', 'Exposure and family', ['None', ...EXPOSURE], { required: true }),
      num('attacks', 'Acute attacks (cellulitis / ADLA) in the last 12 months', '', { required: true }),
      sel('on_proph', 'Already on antibiotic prophylaxis for attacks', ['No', 'Yes']),
      sel('cause', 'Most likely cause (your impression)', LY_CAUSES, { required: true }),
      sel('hydrocele', 'Hydrocele (males)', ['No', 'Yes', 'Not applicable']),
    ],
  },
  {
    id: EXAM, title: 'Examination, stage and tests',
    subtitle: 'ABPI before any compression on a leg. A blank ABPI is never taken as normal.',
    questions: [
      sel('stage', 'ISL stage (worst limb)', STAGES, { required: true }),
      sel('stemmer', 'Stemmer sign (pinch the skin over the 2nd toe or finger)', ['Negative — a fold can be pinched', 'Positive — no fold can be pinched', 'Not checked'], { required: true }),
      sel('pitting', 'Pitting', ['Pits easily', 'Pits only with firm pressure', 'No pitting'], { required: true }),
      multi('skin', 'Skin changes', ['None', ...SKIN], { required: true, redFlags: ['Lymph leaking from the skin (lymphorrhoea)', 'Open wound or ulcer'] }),
      num('circ_aff', 'Circumference of the swollen limb (marked point)', 'cm', { hint: 'Measure at a fixed distance from the heel or wrist; same point every visit' }),
      num('circ_other', 'Circumference of the other limb (same point)', 'cm'),
      num('vol_aff', 'Volume of the swollen limb (if measured)', 'mL'),
      num('vol_other', 'Volume of the other limb (if measured)', 'mL'),
      sel('pulses', 'Foot pulses (dorsalis pedis / posterior tibial)', ['Both present', 'Weak or one absent', 'Both absent', 'Cannot feel — swelling too great', 'Not applicable (arm only)'], { required: true, redFlags: ['Both absent'] }),
      num('abpi', 'ABPI of the swollen leg (the right leg when both are swollen)', '', { hint: 'Highest ankle pressure ÷ highest arm pressure (hand-held Doppler); a large cuff may be needed' }),
      num('abpi_other', 'ABPI of the left leg (when both legs are swollen)', ''),
      sel('dvt_scan', 'Venous duplex for DVT', ['Not done', 'No DVT', 'DVT found']),
      sel('filaria_test', 'Filarial test', ['Not done', 'Antigen test (FTS / ICT) negative', 'Antigen test positive', 'Night blood film — microfilariae seen', 'Night blood film negative']),
      sel('lymph_imaging', 'Lymphoscintigraphy / ICG lymphography', ['Not done', 'Abnormal — lymphatic failure', 'Normal (think of another cause)']),
    ],
  },
  {
    id: CARE, title: 'Care so far, daily life and the goal',
    questions: [
      sel('compression_now', 'Compression now', COMPRESSION, { required: true }),
      sel('tolerated', 'Tolerates the compression', ['Yes', 'No'], { showIf: { q: 'compression_now', in: COMPRESSION.slice(1, 3) } }),
      sel('therapist', 'Trained lymphoedema therapist / physiotherapist available', ['Yes', 'No']),
      sel('daily_life', age.under13 ? 'Effect on play, school and walking' : 'Effect on work, school and daily life', ['None', 'Some difficulty', 'Cannot work, farm or attend school'], { redFlags: ['Cannot work, farm or attend school'] }),
      sel('stigma', 'Hides the limb, feels ashamed or left out because of it', ['No', 'Yes']),
      num('pain', 'Pain or aching in the limb', '/10', { required: true }),
      sel('surgery', 'Surgical plan', SURGERY, { required: true }),
    ],
  },
];

// ── derived findings ─────────────────────────────────────────────────────

const cause = (a: Answers): string => String(ans(a, CAUSE, 'cause') || '');
const isCause = (a: Answers, ...c: string[]) => c.includes(cause(a));
const emergency = (a: Answers) => list(a, RED, 'emergency');
const limbs = (a: Answers) => list(a, CAUSE, 'limbs');
const legs = (a: Answers) => limbs(a).filter(l => /leg/.test(l));
const legInvolved = (a: Answers) => legs(a).length > 0;
const bothLegs = (a: Answers) => legs(a).length === 2;
const history = (a: Answers) => list(a, PT, 'history');
const exposure = (a: Answers) => list(a, CAUSE, 'exposure');
const skin = (a: Answers) => list(a, EXAM, 'skin');
const hasDm = (a: Answers) => ['Type 2', 'Type 1'].includes(ans(a, PT, 'dm'));
const heartFailure = (a: Answers) => history(a).includes('Heart failure');
const ckd = (a: Answers) => history(a).includes('Kidney disease') || (n(a, PT, 'egfr') ?? 99) < 60;
const liver = (a: Answers) => history(a).includes('Liver disease');
const cancerTreated = (a: Answers) => isCause(a, 'After cancer surgery / radiotherapy') || history(a).some(h => /cancer treated/.test(h));
const sepsis = (a: Answers) => emergency(a).includes(LY_EMERGENCY[0]);
const necrotising = (a: Answers) => emergency(a).includes(LY_EMERGENCY[1]);
const suddenSwelling = (a: Answers) => emergency(a).includes(LY_EMERGENCY[2]);
const recurrence = (a: Answers) => emergency(a).includes(LY_EMERGENCY[3]);
const sarcoma = (a: Answers) => emergency(a).includes(LY_EMERGENCY[4]);
const attackNow = (a: Answers) => has(a, RED, 'attack_now', 'Yes') || sepsis(a);
const attacks = (a: Answers) => n(a, CAUSE, 'attacks') ?? 0;
const filarial = (a: Answers) => isCause(a, 'Lymphatic filariasis') || ['Antigen test positive', 'Night blood film — microfilariae seen'].includes(ans(a, EXAM, 'filaria_test'));
const filariaPositive = (a: Answers) => ['Antigen test positive', 'Night blood film — microfilariae seen'].includes(ans(a, EXAM, 'filaria_test'));
const filariaPossible = (a: Answers) => filarial(a) || exposure(a).includes(EXPOSURE[2]) || isCause(a, 'Not clear yet') || has(a, CAUSE, 'hydrocele', 'Yes');
const podo = (a: Answers) => isCause(a, 'Podoconiosis (barefoot on red-clay soil)') || skin(a).includes('Mossy foot (podoconiosis nodules)');
const primary = (a: Answers) => PRIMARY.includes(cause(a));
const stageIdx = (a: Answers) => STAGES.indexOf(ans(a, EXAM, 'stage'));
const advanced = (a: Answers) => stageIdx(a) >= 3;
const notDone = (a: Answers, s: string, q: string) => { const v = ans(a, s, q); return !v || v === 'Not done'; };
const compressedNow = (a: Answers) => COMPRESSION.slice(1, 3).includes(ans(a, CARE, 'compression_now'));
const penAllergy = (a: Answers) => /penicillin|amoxicillin|ampicillin|augmentin|flucloxacillin|cloxacillin/i.test(String(ans(a, PT, 'allergies') || ''));
const pregnant = (a: Answers) => ['Pregnant', 'Breastfeeding'].includes(ans(a, PT, 'pregnant'));

/** BMI from the nutrition section's measured weight and height (kg/m²), or null. */
export function bmiOf(a: Answers): number | null {
  const w = n(a, 'nutrition', 'weight'), h = n(a, 'nutrition', 'height');
  return w && h && h > 50 ? Math.round((w / (h / 100) ** 2) * 10) / 10 : null;
}

/** Excess volume of the swollen limb over the other, in % (ISL severity), or null. */
export function excessVolume(a: Answers): { pct: number; basis: 'volume' | 'circumference' } | null {
  const va = n(a, EXAM, 'vol_aff'), vo = n(a, EXAM, 'vol_other');
  if (va && vo && vo > 0) return { pct: Math.round(((va - vo) / vo) * 100), basis: 'volume' };
  const ca = n(a, EXAM, 'circ_aff'), co = n(a, EXAM, 'circ_other');
  // Over a segment of equal length the volume goes with the circumference squared.
  if (ca && co && co > 0) return { pct: Math.round(((ca / co) ** 2 - 1) * 100), basis: 'circumference' };
  return null;
}
const severityOf = (pct: number) => (pct < 20 ? 'minimal' : pct <= 40 ? 'moderate' : 'severe');

const abpis = (a: Answers): number[] => [n(a, EXAM, 'abpi'), bothLegs(a) ? n(a, EXAM, 'abpi_other') : null].filter((x): x is number => x != null && x > 0);

export type LymphCompressionBand = CompressionBand | 'not_leg' | 'child_pulses';
/** Same bands as the leg ulcer review: the lowest leg decides, over 1.3 on either leg is unreliable, blank is not normal. */
export function bandFromAbpi(v: number[]): CompressionBand {
  if (!v.length) return 'unknown';
  const lo = Math.min(...v), hi = Math.max(...v);
  if (hi > 1.3) return 'none_high';
  if (lo < 0.5) return 'none_low';
  if (lo < 0.8) return 'reduced';
  return 'full';
}
export function lymphCompressionBand(a: Answers, age: AgeProfile): LymphCompressionBand {
  if (!legInvolved(a)) return limbs(a).length ? 'not_leg' : 'unknown';
  const b = bandFromAbpi(abpis(a));
  // Draft: a child with both foot pulses present may have low-pressure compression without an ABPI.
  if (b === 'unknown' && age.minor && has(a, EXAM, 'pulses', 'Both present')) return 'child_pulses';
  return b;
}
const lowAbpi = (a: Answers) => { const v = abpis(a); return v.length ? Math.min(...v) : null; };
const highAbpi = (a: Answers) => { const v = abpis(a); return v.length ? Math.max(...v) : null; };
const canCompress = (a: Answers, age: AgeProfile) => ['full', 'reduced', 'not_leg', 'child_pulses'].includes(lymphCompressionBand(a, age));

// ── scores ───────────────────────────────────────────────────────────────

const BAND_TEXT: Record<LymphCompressionBand, { band: string; tone: 'ok' | 'warn' | 'danger' | 'info' }> = {
  unknown: { band: 'ABPI not measured — no leg compression yet', tone: 'warn' },
  full: { band: 'Full compression is safe (0.8–1.3)', tone: 'ok' },
  reduced: { band: 'Reduced compression only, with vascular advice (0.5–0.79)', tone: 'warn' },
  none_low: { band: 'No compression — critical arterial disease (under 0.5)', tone: 'danger' },
  none_high: { band: 'No compression — calcified arteries, reading unreliable (over 1.3)', tone: 'danger' },
  not_leg: { band: 'Arm / other site — no ABPI needed', tone: 'info' },
  child_pulses: { band: 'Child with both foot pulses — low-pressure compression (draft)', tone: 'info' },
};

export const lymphoedemaScores = (age: AgeProfile): ScoreDef[] => [
  {
    id: 'isl_stage', label: 'ISL stage', reference: ISL,
    compute: (a) => {
      const i = stageIdx(a);
      if (i < 0) return null;
      return { value: ['0', 'I', 'II', 'II (late)', 'III'][i], band: STAGES[i].split(' — ')[1], tone: i <= 1 ? 'ok' : i === 2 ? 'warn' : 'danger' };
    },
  },
  {
    id: 'excess_volume', label: 'Excess volume', reference: ISL,
    compute: (a) => {
      const e = excessVolume(a);
      if (!e) return null;
      const sev = severityOf(e.pct);
      const notes = [e.basis === 'circumference' ? 'estimated from one circumference — approximate' : 'from measured volumes'];
      if (bothLegs(a)) notes.push('both legs swollen: the comparison limb is also affected');
      return { value: `${e.pct}%`, band: `${sev[0].toUpperCase()}${sev.slice(1)} (ISL: under 20% minimal, 20–40% moderate, over 40% severe)`, tone: sev === 'minimal' ? 'ok' : sev === 'moderate' ? 'warn' : 'danger', detail: notes.join('; ') };
    },
  },
  {
    id: 'ly_compression', label: 'Compression (ABPI)', reference: ABPI_BASIS,
    compute: (a) => {
      if (!limbs(a).length) return null;
      const b = lymphCompressionBand(a, age);
      const lo = lowAbpi(a), hi = highAbpi(a);
      const value = b === 'not_leg' ? 'n/a' : !abpis(a).length ? 'Not measured' : lo === hi ? String(lo) : `${lo}–${hi}`;
      return { value, ...BAND_TEXT[b] };
    },
  },
];

// ── alerts ───────────────────────────────────────────────────────────────

export const lymphoedemaFlags = (age: AgeProfile): FlagRule[] => [
  { severity: 'urgent', text: 'Acute attack with sepsis — sepsis pathway, blood cultures, IV antibiotics; remove compression', when: sepsis },
  { severity: 'urgent', text: 'Crepitus or rapidly spreading necrosis — exclude necrotising soft-tissue infection (surgical emergency)', when: necrotising },
  { severity: 'urgent', text: 'Sudden new swelling or calf pain — exclude DVT today (venous duplex) before compression or massage', when: suddenSwelling },
  { severity: 'urgent', text: 'New or worse swelling after cancer treatment — exclude cancer returning in the armpit, groin or pelvis (examine the nodes, imaging, oncology)', when: recurrence },
  { severity: 'urgent', text: 'Purple nodules or a growing lump on a lymphoedematous limb — urgent biopsy: lymphangiosarcoma (Stewart–Treves) until proved otherwise', when: sarcoma },
  { severity: 'urgent', text: 'ABPI under 0.5 — critical arterial disease: no compression, urgent vascular referral', when: (a) => lymphCompressionBand(a, age) === 'none_low' },
  { severity: 'urgent', text: 'Leg compression on with no ABPI recorded, or with an ABPI under 0.5 / over 1.3 — check the toes now and measure the ABPI before re-applying',
    when: (a) => compressedNow(a) && legInvolved(a) && ['unknown', 'none_low', 'none_high'].includes(lymphCompressionBand(a, age)) },
  { severity: 'warning', text: 'Acute attack — antibiotics today; rest and raise the limb; stop compression until the pain eases', when: (a) => attackNow(a) && !sepsis(a) },
  { severity: 'warning', text: 'ABPI not measured — no leg compression until it is (hand-held Doppler at this visit)', when: (a) => legInvolved(a) && lymphCompressionBand(a, age) === 'unknown' },
  { severity: 'warning', text: '2 or more attacks in a year — start antibiotic prophylaxis and find the entry point', when: (a) => attacks(a) >= 2 && !has(a, CAUSE, 'on_proph', 'Yes') },
  { severity: 'warning', text: 'Filariasis in Nigeria: do NOT give DEC (onchocerciasis is co-endemic — severe eye and skin reactions); use ivermectin + albendazole and think of Loa loa first', when: filarial },
  { severity: 'warning', text: 'Lymph leaking from the skin — high infection risk: absorbent dressing, protect the skin, compression as the ABPI allows', when: (a) => skin(a).includes('Lymph leaking from the skin (lymphorrhoea)') },
  { severity: 'warning', text: 'Both legs swollen with heart, kidney or liver disease, low albumin or protein in the urine — this may be systemic oedema, not lymphoedema',
    when: (a) => bothLegs(a) && (heartFailure(a) || ckd(a) || liver(a) || (n(a, PT, 'albumin') ?? 99) < 30 || has(a, PT, 'urine_protein', '2+ or more')) },
  { severity: 'warning', text: 'Stemmer sign negative with pitting that goes down when raised — question the diagnosis (venous or systemic oedema, lipoedema)',
    when: (a) => has(a, EXAM, 'stemmer', 'Negative — a fold can be pinched') && has(a, EXAM, 'pitting', 'Pits easily') && stageIdx(a) <= 1 },
];

// ── plan ─────────────────────────────────────────────────────────────────

const SW = 'Surgical / wound management', INFX = 'Infection control and antimicrobials', INV = 'Investigations', FU = 'Follow-up and safety-netting',
  MET = 'Comorbidity and metabolic optimisation', REHAB = 'Rehabilitation and function', EDU = 'Counselling, education and consent', PSY = 'Psychological and social care';

export const lymphoedemaPlan = (age: AgeProfile): PlanRule[] => {
  const adult = !age.minor;
  const band = (a: Answers) => lymphCompressionBand(a, age);
  return [
    // Skin and limb care — the WHO MMDP core, for every patient
    { domain: SW, text: 'Limb care every day: wash the whole limb (and between the toes / in the folds) with soap and clean water, dry gently and fully, then a plain emollient (e.g. petroleum jelly or emulsifying ointment) on intact skin', why: `${WHO_LF}; ${BLS}` },
    { domain: SW, text: 'Fungal infection: clotrimazole 1% cream twice daily between the toes / in the folds for 2–4 weeks, continuing 2 weeks after it clears; keep the area dry', why: WHO_LF,
      when: (a) => skin(a).includes('Fungal infection between the toes or in the folds') },
    { domain: SW, text: 'Entry lesions: treat every crack, cut, bite and patch of eczema promptly (antiseptic, emollient, a short topical steroid for eczema); these let the bacteria in', why: BLS,
      when: (a) => skin(a).includes('Entry lesions (cracks, cuts, insect bites, eczema)') },
    { domain: SW, text: adult ? 'Thick, scaly skin: urea 10% or salicylic acid 5% ointment on intact skin, then emollient; soak and gently remove scale' : 'Thick, scaly skin: plain emollient generously twice daily; no salicylic acid in children', why: BLS,
      when: (a) => skin(a).includes('Thickened, hard skin (hyperkeratosis)') },
    { domain: SW, text: 'Lymphorrhoea: absorbent non-adherent dressing changed when wet, barrier cream on the surrounding skin, raise the limb; compression (as the ABPI allows) usually stops the leak within days', why: BLS,
      when: (a) => skin(a).includes('Lymph leaking from the skin (lymphorrhoea)') },
    { domain: SW, text: 'Open wound or ulcer on the limb: complete the Chronic leg ulcer review (cause, ABPI, dressings)', when: (a) => skin(a).includes('Open wound or ulcer') && legInvolved(a) },

    // Compression — decongestive therapy, gated by the ABPI on a leg
    { domain: SW, priority: 'urgent', text: 'No leg compression until the ABPI is measured: hand-held Doppler at this visit (a large cuff may be needed on a swollen leg)', why: ABPI_BASIS,
      when: (a) => band(a) === 'unknown' && legInvolved(a) },
    { domain: SW, text: 'Decongestive therapy, intensive phase (2–4 weeks): multilayer short-stretch bandaging applied daily by a trained nurse or therapist, exercises in the bandage, skin care, and manual lymphatic drainage where a trained therapist is available', why: `${ISL}; ${BLS}`,
      when: (a) => stageIdx(a) >= 2 && ['full', 'not_leg'].includes(band(a)) && !attackNow(a) },
    { domain: SW, text: 'Maintenance: flat-knit compression garment (class 2–3) measured once the swelling is reduced, worn every day from waking; replace every 6 months; self-massage and exercise', why: `${ISL}; ${BLS}`,
      when: (a) => ['full', 'not_leg'].includes(band(a)) && stageIdx(a) >= 2 && !attackNow(a) },
    { domain: SW, text: 'Stage 0 / I: a lighter garment (class 1–2) with exercise and skin care is usually enough', why: ISL,
      when: (a) => ['full', 'not_leg', 'child_pulses'].includes(band(a)) && stageIdx(a) >= 0 && stageIdx(a) <= 1 },
    { domain: SW, priority: 'urgent', text: (a) => `Reduced compression only (about 20–25 mmHg: reduced bandaging or a class 1 garment) and only with vascular advice — ABPI ${lowAbpi(a)}; check the foot colour and pain at each change`, why: ABPI_BASIS,
      when: (a) => band(a) === 'reduced' },
    { referrals: refer(UNIT.vascular), domain: SW, priority: 'urgent', text: (a) => band(a) === 'none_low' ? `No leg compression: ABPI ${lowAbpi(a)} — critical arterial disease; vascular referral` : `No leg compression on this reading: ABPI ${highAbpi(a)} — calcified arteries give a falsely high ABPI; toe pressures or arterial duplex first`, why: ABPI_BASIS,
      when: (a) => ['none_low', 'none_high'].includes(band(a)) },
    { domain: SW, text: 'Child: compression at lower pressures, fitted by a lymphoedema therapist; bandage gently; check the toes and skin at every change; garments resized as the child grows', why: BLS,
      when: (a) => age.minor && canCompress(a, age) },
    { domain: SW, priority: 'urgent', text: 'Heart failure: compress only when it is controlled (no breathlessness at rest, no fluid overload); start low and one limb at a time', why: BLS,
      when: (a) => heartFailure(a) && canCompress(a, age) },
    { domain: SW, text: 'Diabetes or loss of feeling: pad the bony points, check the skin at every change, consider toe pressures', why: ABPI_BASIS,
      when: (a) => hasDm(a) && legInvolved(a) && canCompress(a, age) },
    { domain: SW, text: 'A crepe bandage or home-made wrapping is not effective compression — replace it with short-stretch bandaging or a garment once the ABPI allows', when: (a) => ['Crepe bandage only', 'Home-made wrapping (cloth)'].includes(ans(a, CARE, 'compression_now')) },
    { domain: SW, text: 'Compression not tolerated: find out why (pain, heat, slipping, cost); try a different garment, a wrap system or a lower class rather than stopping', when: (a) => has(a, CARE, 'tolerated', 'No') },

    // Podoconiosis
    { domain: SW, text: 'Podoconiosis: socks and closed shoes every day (wide enough for the foot); daily foot washing and emollient; bandaging for the swelling; family members on the same soil should wear shoes too', why: WHO_PODO, when: podo },

    // Acute attacks and prophylaxis
    { domain: INFX, priority: 'urgent', text: 'Acute attack (cellulitis / ADLA): amoxicillin 500 mg three times daily (flucloxacillin if Staph. aureus is evident — pus, crusting, folliculitis; clindamycin 300 mg four times daily if penicillin allergic) for at least 14 days and until the signs settle; rest and raise the limb; paracetamol; cool the limb; stop compression until the pain eases, then restart', why: BLS,
      when: (a) => attackNow(a) },
    { domain: INFX, text: (a) => {
      if (age.minor) return 'Antibiotic prophylaxis for 2 or more attacks a year: phenoxymethylpenicillin by weight (paediatric formulary / paediatrician); review after 1 year';
      const bmi = bmiOf(a);
      if (penAllergy(a)) return 'Antibiotic prophylaxis for 2 or more attacks a year (penicillin allergy): clarithromycin 250 mg once daily (or erythromycin 250 mg twice daily) for 1 year, then review';
      return `Antibiotic prophylaxis for 2 or more attacks a year: phenoxymethylpenicillin ${bmi !== null && bmi >= 33 ? '500 mg' : '250 mg'} twice daily for 1 year, then review (500 mg if BMI 33 or more, or if an attack occurs on 250 mg)`;
    }, why: BLS, when: (a) => attacks(a) >= 2 && !has(a, CAUSE, 'on_proph', 'Yes') },
    { domain: INFX, text: 'Give a written attack plan and a stand-by course of antibiotics to start at the first sign of an attack (hot, red, painful limb, shivers); come in if not better in 48 hours', why: BLS,
      when: (a) => attacks(a) >= 1 },

    // Filariasis
    { domain: INFX, priority: 'urgent', text: 'Filariasis: do NOT use DEC — onchocerciasis is co-endemic in Nigeria (severe eye and skin reactions)', why: WHO_LF, when: filarial },
    { domain: INFX, text: (a) => {
      const base = 'Filarial infection confirmed: treat in line with the national LF programme (ivermectin + albendazole); screen for heavy Loa loa where it occurs before ivermectin; antifilarial drugs do not reverse established swelling — limb care does the work';
      if (pregnant(a)) return `${base}. Pregnant or breastfeeding: defer ivermectin and albendazole (programme rule)`;
      if (!age.minor) return `${base}. Adults: albendazole 400 mg + ivermectin 200 µg/kg, single doses`;
      if ((age.ageYears ?? 0) < 1) return `${base}. Under 1 year: no antifilarial drugs — paediatrician`;
      return `${base}. Child: albendazole 400 mg from 2 years (200 mg at 1–2 years); ivermectin 200 µg/kg only from 15 kg or 90 cm height`;
    }, why: WHO_LF, when: filariaPositive },
    { referrals: refer(UNIT.urology), domain: SW, text: 'Hydrocele: refer for hydrocelectomy (part of the WHO MMDP minimum package)', why: WHO_LF, when: (a) => has(a, CAUSE, 'hydrocele', 'Yes') },
    { domain: FU, text: 'Link the patient to the state NTD / LF programme and a community self-care group (MMDP)', why: WHO_LF, when: (a) => filarial(a) || podo(a) },

    // Cancer-related and primary
    { referrals: refer(UNIT.oncology), domain: FU, text: 'After cancer treatment: tell the oncology team; check the scar, armpit / groin and nodes at every visit; new swelling means re-staging', why: ISL, when: cancerTreated },
    { referrals: refer(UNIT.paediatrics, UNIT.genetics), domain: FU, text: 'Primary lymphoedema in a child: paediatric review for an associated syndrome (Milroy, Turner, Noonan, overgrowth) and genetic advice; lymphoscintigraphy at a specialist centre', why: ISL, when: (a) => primary(a) && age.minor },

    // Elevation, exercise, weight
    { domain: REHAB, text: age.under13 ? 'Keep the child active (walking, swimming, play); raise the limb when resting; no prolonged sitting with the leg down' : 'Exercise every day (walking, swimming, limb exercises in the compression); raise the limb when resting; avoid long standing or sitting with the leg down', why: `${ISL}; ${WHO_LF}` },
    { referrals: refer(UNIT.dietetics), domain: MET, text: (a) => `Weight management: BMI ${bmiOf(a)} — weight loss reduces limb volume and attacks; dietitian and a realistic activity plan${(bmiOf(a) ?? 0) >= 40 ? '; BMI 40 or more can itself cause lymphoedema — bariatric assessment' : ''}`, why: ISL,
      when: (a) => !age.minor && (bmiOf(a) ?? 0) >= 30 },
    { domain: MET, text: 'Glycaemic control: capillary glucose before meals; target 6–10 mmol/L', when: hasDm },
    { domain: MET, text: 'Review medicines that cause swelling (amlodipine, nifedipine, steroids, pioglitazone) with the prescriber', when: (a) => /amlodipine|nifedipine|pioglitazone|prednisol|dexamethasone/i.test(String(ans(a, PT, 'meds') || '')) },

    // Surgery
    { domain: SW, text: 'Surgery only after at least 6 months of decongestive therapy, with attacks controlled, the skin healthy and the patient willing to wear garments for life afterwards', why: ISL,
      when: (a) => !['Not yet decided', 'Conservative care only', 'Not a surgical candidate'].includes(ans(a, CARE, 'surgery') ?? 'Not yet decided') },
    { domain: SW, text: 'Lymphovenous bypass / lymph node transfer: early (stage I–II, still pitting) with working lymphatics on ICG lymphography — refer to a supermicrosurgery centre', why: ISL,
      when: (a) => ['Lymphovenous bypass (where available)', 'Vascularised lymph node transfer (where available)'].includes(ans(a, CARE, 'surgery')) },
    { domain: SW, text: 'Liposuction: for non-pitting, fat-dominant swelling; garments for life afterwards (24 h a day) or it returns', why: ISL, when: (a) => has(a, CARE, 'surgery', 'Liposuction (non-pitting, fat-dominant)') },
    { domain: SW, text: 'Debulking / excision for advanced stage (Charles or staged excision; folds, warty skin, genital lymphoedema): optimise nutrition and haemoglobin, control infection, plan graft or flap cover, cross-match; compression afterwards', why: ISL,
      when: (a) => ['Debulking / excision (Charles or staged excision)', 'Excision of folds, warty skin or genital swelling'].includes(ans(a, CARE, 'surgery')) || (advanced(a) && has(a, CARE, 'surgery', 'Not yet decided')) },

    // Investigations
    { domain: INV, kind: 'investigation', text: 'Full blood count', when: (a) => n(a, PT, 'hb') === null && n(a, RED, 'wbc') === null },
    { domain: INV, kind: 'investigation', text: 'Urea, electrolytes and creatinine', when: (a) => n(a, PT, 'creat') === null && n(a, PT, 'egfr') === null },
    { domain: INV, kind: 'investigation', text: 'Liver function tests and serum albumin', why: 'Low albumin and liver disease cause swelling that is not lymphoedema', when: (a) => n(a, PT, 'albumin') === null },
    { domain: INV, kind: 'investigation', text: 'Urinalysis for protein', why: 'Nephrotic syndrome', when: (a) => notDone(a, PT, 'urine_protein') },
    { domain: INV, kind: 'investigation', text: 'Random blood glucose', when: (a) => n(a, PT, 'rbs') === null },
    { domain: INV, kind: 'investigation', text: 'CRP', when: (a) => n(a, PT, 'crp') === null && attackNow(a) },
    { domain: INV, kind: 'investigation', priority: 'urgent', text: 'ABPI of the swollen leg(s) (hand-held Doppler)', why: 'Required before leg compression', when: (a) => legInvolved(a) && !abpis(a).length },
    { domain: INV, kind: 'investigation', priority: 'urgent', text: 'Toe pressures / toe–brachial index or arterial duplex', why: 'ABPI over 1.3 — calcified arteries', when: (a) => band(a) === 'none_high' },
    { domain: INV, kind: 'investigation', priority: 'urgent', text: 'Venous duplex of the leg to exclude DVT', why: 'Sudden or one-sided new swelling', when: (a) => notDone(a, EXAM, 'dvt_scan') && legInvolved(a) && (suddenSwelling(a) || history(a).includes('Deep vein thrombosis') || (n(a, CAUSE, 'duration_yr') ?? 99) < 0.5) },
    { domain: INV, kind: 'investigation', text: 'Filarial antigen test (FTS / ICT card, any time of day); or a night blood film taken between 10 pm and 2 am', why: WHO_LF, when: (a) => filariaPossible(a) && notDone(a, EXAM, 'filaria_test') },
    { domain: INV, kind: 'investigation', priority: 'urgent', text: 'Punch / incisional biopsy of the nodule or lump for histology', why: 'Lymphangiosarcoma (Stewart–Treves)', when: sarcoma },
    { referrals: refer(UNIT.oncology, 'urgent'), domain: INV, kind: 'investigation', priority: 'urgent', text: 'Imaging of the draining node basin (ultrasound, then CT / MRI) and oncology review', why: 'Exclude cancer recurrence', when: recurrence },
    { domain: INV, kind: 'investigation', text: 'Echocardiogram', why: 'Both legs swollen with heart failure', when: (a) => bothLegs(a) && heartFailure(a) },
    { domain: INV, kind: 'investigation', text: 'Thyroid function', why: 'Myxoedema can mimic lymphoedema', when: (a) => history(a).includes('Thyroid disease') || isCause(a, 'Not clear yet') },
    { domain: INV, kind: 'investigation', text: 'Lymphoscintigraphy or ICG lymphography (specialist centre)', why: 'Diagnosis unclear, primary lymphoedema, or before lymphatic surgery', when: (a) => notDone(a, EXAM, 'lymph_imaging') && (isCause(a, 'Not clear yet') || primary(a) || ['Lymphovenous bypass (where available)', 'Vascularised lymph node transfer (where available)'].includes(ans(a, CARE, 'surgery'))) },
    { domain: INV, kind: 'investigation', priority: 'urgent', text: 'Blood cultures and lactate before antibiotics', when: sepsis },
    { domain: INV, kind: 'investigation', text: 'HIV test offered (with consent)', when: (a) => isCause(a, 'Not clear yet') || attacks(a) >= 3 },

    // Referrals and VTE
    { referrals: refer(UNIT.vascular), domain: FU, priority: 'urgent', text: 'Vascular surgery referral — ABPI under 0.8 or over 1.3', why: ABPI_BASIS, when: (a) => ['reduced', 'none_low', 'none_high'].includes(band(a)) },
    { referrals: refer(UNIT.physio), domain: FU, text: 'Physiotherapy / lymphoedema therapist for decongestive therapy, exercise and garment fitting', when: (a) => stageIdx(a) >= 1 && canCompress(a, age) },
    { domain: 'VTE prophylaxis', text: 'Anti-embolism stockings do not fit a lymphoedematous leg — use pharmacological prophylaxis as the VTE section advises, or mechanical on the other leg only', why: 'NICE NG89', when: (a) => legInvolved(a) && !age.under16 },

    // Pain, mind, education, follow-up
    { domain: 'Analgesia and comfort', text: 'Aching or heaviness usually eases with compression and raising the limb; new or severe pain needs the compression off and the limb checked (infection, DVT, ischaemia)', when: (a) => (n(a, CARE, 'pain') ?? 0) >= 4 },
    { domain: PSY, text: age.under13 ? 'Stigma: talk with the child and the family; speak with the school; peer and family support' : 'Stigma and low mood: counselling, a self-care / support group, involve the family; screen for depression in the psychological section', why: WHO_LF,
      when: (a) => has(a, CARE, 'stigma', 'Yes') || has(a, CARE, 'daily_life', 'Cannot work, farm or attend school') },
    { domain: EDU, text: 'Explain: lymphoedema is long-term but can be controlled; daily washing and skin care prevent attacks; wear the compression every day; move and raise the limb; start the stand-by antibiotics at the first sign of an attack' },
    { domain: FU, text: 'Measure the limb (same points) and photograph every 4–6 weeks during intensive therapy, then every 3–6 months; refit garments when the size changes', why: ISL },
    { domain: FU, text: 'Come back the same day for a hot, red, painful limb with fever, toes going blue, white, cold or numb under the bandage, sudden new swelling or calf pain, or any new lump or purple patch' },
  ];
};

// ── patient handout (plain words; English, Igbo, Pidgin) ───────────────────────────────

export function lymphoedemaHandout(a: Answers, age: AgeProfile, lang: HandoutLang = 'en'): ConditionHandout | null {
  if (!cause(a) || !limbs(a).length) return null;
  const kid = age.under16;
  const band = lymphCompressionBand(a, age);
  const i = stageIdx(a);
  const sections: ConditionHandout['sections'] = [];
  const T = handoutT(lang);
  const push = (s: { title: string; lines: string[] }) => sections.push({ title: T(s.title), lines: s.lines.map(l => T(l)) });
  const about = [
    'Lymphoedema is swelling that happens when the body\'s drainage channels (the lymph vessels) do not work well.',
    'It lasts a long time, but it can be controlled. What you do every day matters most.',
  ];
  if (filarial(a)) about.push('Here it was caused by tiny worms spread by mosquitoes. Medicine for the worms does not shrink the swelling — the daily skin care does the work.');
  if (podo(a)) about.push('Here it was caused by red-clay soil getting into the skin of bare feet.');
  if (cancerTreated(a)) about.push('It followed cancer treatment. Tell your cancer team about it, and come to us quickly about any new swelling.');
  push({ title: kid ? 'Your child\'s swelling' : 'Your swelling', lines: about });
  const skinLines = [
    'Wash the whole limb every day with soap and clean water — also between the toes and in the skin folds.',
    'Dry gently and fully, then put on a plain moisturiser (petroleum jelly or emulsifying ointment) on unbroken skin.',
    'Treat every crack, cut, insect bite or itchy patch quickly. Germs get in through them and cause attacks.',
  ];
  if (skin(a).includes('Fungal infection between the toes or in the folds')) skinLines.push('Put the antifungal cream (clotrimazole) between the toes and in the folds twice a day for 2 to 4 weeks, and for 2 more weeks after it clears. Keep these places dry.');
  if (skin(a).includes('Thickened, hard skin (hyperkeratosis)')) skinLines.push(age.minor ? 'For the thick skin, use plenty of plain moisturiser twice a day.' : 'For the thick skin, use the urea or salicylic acid ointment on unbroken skin, then moisturiser.');
  if (skin(a).includes('Lymph leaking from the skin (lymphorrhoea)')) skinLines.push('Where fluid leaks from the skin, cover it with an absorbent dressing and change it when wet. Raise the limb.');
  skinLines.push('Do not put herbs, powders, hot water, kerosene or bleach on the skin.');
  push({ title: 'Skin care every day', lines: skinLines });
  const comp: string[] = [];
  if (band === 'unknown') comp.push('Before any bandage or stocking on the leg, we need a simple blood-flow test of the legs (ABPI).', 'Until then, do not wrap the leg tightly yourself.');
  else if (band === 'none_low' || band === 'none_high') comp.push('Do NOT use a tight bandage or stocking on this leg. The blood-flow test showed a problem, and a vascular surgeon will advise.');
  else if (band === 'reduced') comp.push('Only light compression is safe for this leg, fitted by the clinic, with advice from a vascular surgeon.');
  else {
    if (i >= 2) comp.push('First, the nurse or therapist puts on special bandages every day for 2 to 4 weeks to bring the swelling down.', 'Then you will be measured for a compression stocking or sleeve. Put it on every morning when you wake, and wear it every day.', 'Get a new garment every 6 months, or sooner if the size changes.');
    else if (i >= 0) comp.push('A light compression stocking or sleeve, with exercise and skin care, is usually enough.');
    if (age.minor) comp.push('Children need gentle pressure only. Check the toes and skin at every change. The garment must be resized as your child grows.');
  }
  if (['Crepe bandage only', 'Home-made wrapping (cloth)'].includes(ans(a, CARE, 'compression_now'))) comp.push('A crepe bandage or cloth wrapping does not work as compression. We will replace it once it is safe.');
  if (legInvolved(a) && band !== 'none_low' && band !== 'none_high') comp.push('Take the bandage off and come the same day if the toes go blue, white, cold or numb.');
  if (comp.length) push({ title: 'Compression (bandages and stockings)', lines: comp });
  const move = [
    kid ? 'Keep your child active: walking, swimming and play.' : 'Exercise every day: walking, swimming, and the limb exercises (with the compression on).',
    'Raise the limb when resting.',
    'Do not stand or sit for a long time with the leg hanging down.',
  ];
  if (podo(a)) move.push('Wear socks and closed shoes every day, wide enough for the foot. Family members who live on the same soil should wear shoes too.');
  if (!age.minor && (bmiOf(a) ?? 0) >= 30) move.push('Losing weight makes the limb smaller and attacks fewer. We can help with a food and activity plan.');
  if (hasDm(a)) move.push('Keep your sugar under control.');
  push({ title: 'Move, raise and look after your health', lines: move });
  const attack = [
    'An attack is when the limb suddenly becomes hot, red, painful and more swollen, often with fever or shivering.',
    attacks(a) >= 1 ? 'Start the stand-by antibiotics at the first sign of an attack. Come to the clinic if you are not better in 48 hours.' : 'At the first sign of an attack, come to the clinic the same day for antibiotics.',
    'During an attack: rest and raise the limb, and take the compression off until the pain eases. Then put it back on.',
    'Attack antibiotics are taken for at least 14 days, and until the attack has settled.',
  ];
  if (attacks(a) >= 2 && !has(a, CAUSE, 'on_proph', 'Yes')) attack.push(kid ? 'Because of the attacks this year, your child will take a daily antibiotic for 1 year to prevent more.' : 'Because of the attacks this year, you will take a daily antibiotic for 1 year to prevent more.');
  push({ title: 'Attacks and what to do', lines: attack });
  if (filarial(a) || podo(a) || has(a, CAUSE, 'hydrocele', 'Yes')) {
    const more: string[] = [];
    if (filarial(a) || podo(a)) more.push('Join the community self-care group and the state programme for this condition. We will link you.');
    if (has(a, CAUSE, 'hydrocele', 'Yes')) more.push('The swelling of the scrotum (hydrocele) can be treated with an operation. We will refer you.');
    push({ title: 'Extra help', lines: more });
  }
  if (!['Not yet decided', 'Conservative care only', 'Not a surgical candidate'].includes(ans(a, CARE, 'surgery') ?? 'Not yet decided')) push({ title: 'If an operation is planned', lines: [
    'An operation is only done after at least 6 months of bandages and garments, when attacks are controlled and the skin is healthy.',
    'After the operation the compression garment must be worn for life, or the swelling comes back.',
  ] });
  push({ title: 'Your visits', lines: [kid ? 'We measure and photograph your child\'s limb every 4 to 6 weeks during the bandaging, then every 3 to 6 months.' : 'We measure and photograph your limb every 4 to 6 weeks during the bandaging, then every 3 to 6 months.'] });
  push({ title: 'Come back the same day if', lines: [
    'The limb is hot, red and painful, with fever.',
    'The toes go blue, white, cold or numb under the bandage.',
    'Sudden new swelling, or pain in the calf.',
    'Any new lump or purple patch on the limb.',
  ] });
  return finishHandout({ title: T(kid ? 'Looking after your child\'s lymphoedema' : 'Living with lymphoedema'), sections }, lang);
}

// ── the condition ────────────────────────────────────────────────────────

const MOBILITY: Record<string, 'ambulatory' | 'chair' | 'bedbound'> = { 'Walks unaided': 'ambulatory', 'Walks with a stick / frame': 'ambulatory', 'Chair-bound': 'chair', 'Bed-bound': 'bedbound' };
const CAUSE_WORD: Record<string, string> = {
  [LY_CAUSES[0]]: 'primary, congenital', [LY_CAUSES[1]]: 'primary, praecox', [LY_CAUSES[2]]: 'primary, tarda',
  [LY_CAUSES[3]]: 'secondary to cancer treatment', [LY_CAUSES[4]]: 'filarial', [LY_CAUSES[5]]: 'podoconiosis',
  [LY_CAUSES[6]]: 'after repeated cellulitis', [LY_CAUSES[7]]: 'post-traumatic', [LY_CAUSES[8]]: 'obesity-related',
  [LY_CAUSES[9]]: 'phlebolymphoedema', [LY_CAUSES[10]]: 'cause not yet clear',
};
const PLACE_WORD: Record<string, string> = {
  'Genitals (scrotum / penis / vulva)': 'genital', 'Breast / chest wall': 'breast / chest wall', 'Face / head and neck': 'facial',
};
const placeText = (a: Answers): string => {
  const l = limbs(a);
  const parts: string[] = [];
  if (bothLegs(a)) parts.push('both legs'); else parts.push(...l.filter(x => /leg/.test(x)).map(x => x.toLowerCase()));
  const arms = l.filter(x => /arm/.test(x));
  if (arms.length === 2) parts.push('both arms'); else parts.push(...arms.map(x => x.toLowerCase()));
  parts.push(...l.filter(x => PLACE_WORD[x]).map(x => PLACE_WORD[x]));
  return parts.join(' and ');
};

export const LYMPHOEDEMA_REFS = [
  'International Society of Lymphology — The diagnosis and treatment of peripheral lymphedema: 2020 consensus document. Lymphology 2020;53:3-19',
  'Lymphoedema Framework / International Lymphoedema Framework — Best practice for the management of lymphoedema (2006; 2nd ed. 2012)',
  'British Lymphology Society & Lymphoedema Support Network — Consensus document on the management of cellulitis in lymphoedema (2016)',
  'WHO — Lymphatic filariasis: managing morbidity and preventing disability (2013); MMDP aide-mémoire (2021)',
  'WHO — Guideline: alternative mass drug administration regimens to eliminate lymphatic filariasis (2017)',
  'WHO / Deribe K et al. — Podoconiosis: diagnosis, management and prevention (NTD guidance, 2018)',
  'SIGN 120 — Management of chronic venous leg ulcers (2010) — ABPI before compression',
  'NICE NG89 — Venous thromboembolism in over 16s (2018, updated 2019)',
];

export const LYMPHOEDEMA_DEF: ConditionReviewDef = {
  id: LYMPHOEDEMA_ID,
  title: 'Lymphoedema review',
  short: 'Lymphoedema',
  icon: '🦶',
  subtitle: 'ISL stage · cause (filarial, podoconiosis, post-cancer, primary) · ABPI before leg compression · attack prophylaxis',
  description: 'Limb, genital or facial lymphoedema at any age: red flags (sepsis, DVT, cancer returning, lymphangiosarcoma), the cause, ISL stage, Stemmer sign, excess volume, attacks per year, ABPI before compression, filarial tests — then skin care, decongestive therapy, garments, prophylaxis, filariasis and podoconiosis care and the surgical options.',
  sections: (age) => lymphoedemaSections(age),
  scores: (age) => lymphoedemaScores(age),
  flags: (age) => lymphoedemaFlags(age),
  plan: (age) => lymphoedemaPlan(age),
  references: LYMPHOEDEMA_REFS,
  confirmed: 'Content confirmed by the owner (30 Dec 2026). Suggestions only: the clinician examines, decides and signs.',
  counselling: [
    'Daily washing and skin care to prevent attacks', 'Wearing compression every day', 'Exercise and raising the limb',
    'What to do at the first sign of an attack', 'Shoes and socks every day (podoconiosis)', 'Weight and healthy eating',
    'Living with a long-term swelling; stigma and support groups', 'Warning signs that need a same-day visit',
  ],
  diagnosis: (a) => {
    const c = cause(a), place = placeText(a);
    if (!c || !place) return null;
    let head = `Lymphoedema of the ${place} (${CAUSE_WORD[c] || c.toLowerCase()})`;
    const parts = [head];
    const i = stageIdx(a);
    if (i >= 0) parts.push(`ISL stage ${['0', 'I', 'II', 'II (late)', 'III'][i]}`);
    const e = excessVolume(a);
    if (e) parts.push(`excess volume ${e.pct}% (${severityOf(e.pct)})`);
    if (attacks(a) > 0) parts.push(`${attacks(a)} attack${attacks(a) === 1 ? '' : 's'} in 12 months`);
    if (attackNow(a)) parts.push('acute attack now');
    if (hasDm(a)) parts.push('diabetes');
    head = parts.join('; ');
    return head;
  },
  infection: (a): InfectionKind | null => {
    if (necrotising(a)) return 'necrotising';
    if (sepsis(a)) return 'ssti_iv';
    if (attackNow(a)) return 'lymphoedema_attack';
    return null;
  },
  pain: (a): PainSeverity | null => {
    const p = n(a, CARE, 'pain');
    return p === null ? null : p >= 7 ? 'severe' : p >= 4 ? 'moderate' : 'mild';
  },
  allergies: (a) => String(ans(a, PT, 'allergies') || ''),
  comorbidityText: (a) => [hasDm(a) ? 'diabetes' : '', ckd(a) ? 'CKD' : '', heartFailure(a) ? 'heart failure' : '', liver(a) ? 'liver disease' : ''].filter(Boolean).join(' '),
  nutrition: (a) => ({
    diabetes: hasDm(a),
    ckd: ckd(a),
    sepsis: sepsis(a),
    stress: sepsis(a) ? 'sepsis' : attackNow(a) ? 'infection' : 'none',
    mobility: MOBILITY[ans(a, PT, 'mobility')] ?? 'ambulatory',
    labs: {
      ...(n(a, PT, 'crp') !== null ? { crpMgL: n(a, PT, 'crp') } : {}),
      ...(n(a, PT, 'creat') !== null ? { creatinineUmolL: n(a, PT, 'creat') } : {}),
      ...(n(a, PT, 'rbs') !== null ? { glucoseMmolL: n(a, PT, 'rbs') } : {}),
      ...(n(a, PT, 'albumin') !== null ? { albuminGL: n(a, PT, 'albumin') } : {}),
      ...(n(a, PT, 'hb') !== null ? { hbGL: n(a, PT, 'hb')! * 10 } : {}),
    },
  }),
  nilByMouth: (a) => has(a, 'nutrition', 'intake', 'Nil by mouth / tube fed'),
  bleedingRisk: () => false,
  handout: (a, age, lang) => lymphoedemaHandout(a, age, lang),
  handoutLangs: HANDOUT_LANGS,
  differentials: (age) => [
    { id: 'dvt', label: 'Deep vein thrombosis', clue: 'sudden one-sided swelling, calf pain, recent surgery, cancer or immobility', test: 'Venous duplex scan', mustExclude: true },
    { id: 'systemic', label: 'Heart, kidney, liver or low-albumin oedema', clue: 'both legs, pits easily, goes down overnight, breathlessness, protein in the urine, jaundice', test: 'Albumin, LFTs, creatinine, urine protein; echocardiogram' },
    { id: 'venous', label: 'Venous oedema', clue: 'varicose veins, brown staining, eczema; Stemmer negative; goes down when raised', test: 'Venous duplex' },
    ...(age.under13 ? [] : [{ id: 'lipoedema', label: 'Lipoedema', clue: 'woman, both legs symmetrical, feet spared (cuff at the ankle), easy bruising and tenderness; Stemmer negative', test: 'Clinical; lymphoscintigraphy normal early' }]),
    { id: 'malignancy', label: 'Cancer blocking the lymphatics (recurrence or new tumour)', clue: 'new or quickly worsening swelling, pain, a mass in the armpit, groin or pelvis, weight loss', test: 'Node examination; ultrasound / CT of the basin; biopsy' },
    { id: 'drug', label: 'Medicine-induced oedema', clue: 'amlodipine, nifedipine, steroids, pioglitazone', test: 'Review medicines; trial off the drug' },
    ...(age.minor ? [{ referrals: refer(UNIT.interventionalRadiology), id: 'malformation', label: 'Vascular or lymphatic malformation / overgrowth syndrome', clue: 'present from birth, limb longer or larger, port-wine stain, soft compressible mass', test: 'Ultrasound / MRI; vascular anomalies team' }] : []),
  ],
  bundle: (age) => [
    { id: 'hygiene', label: 'Limb washing, drying and emollient routine taught and demonstrated', why: 'the cornerstone of WHO limb care; prevents attacks' },
    { id: 'abpi_first', label: 'ABPI recorded before any leg compression', why: 'compression on an ischaemic leg causes necrosis', when: legInvolved },
    { id: 'cdt', label: 'Decongestive therapy started (bandaging, exercises; drainage massage where available)', when: (a) => stageIdx(a) >= 1 && canCompress(a, age) },
    { id: 'garment', label: 'Compression garment measured and fitted once the swelling is reduced', when: (a) => stageIdx(a) >= 1 && canCompress(a, age) },
    { id: 'footwear', label: 'Closed shoes and socks advised; footwear checked', when: legInvolved },
    { id: 'attack_plan', label: 'Written attack plan and stand-by antibiotics given', when: (a) => attacks(a) >= 1 },
    { id: 'proph', label: 'Antibiotic prophylaxis started', when: (a) => attacks(a) >= 2, urgent: true },
    { id: 'photos', label: 'Clinical photographs taken (with consent)' },
    { id: 'group', label: 'Linked to a self-care / support group or the NTD programme', when: (a) => filarial(a) || podo(a) || has(a, CARE, 'stigma', 'Yes') },
    { id: 'weight', label: 'Weight-management support offered', when: (a) => !age.minor && (bmiOf(a) ?? 0) >= 30 },
    { id: 'tetanus', label: 'Tetanus status checked; toxoid given if due', why: 'broken skin and entry lesions', when: (a) => skin(a).some(s => /Entry lesions|Open wound|lymphorrhoea/.test(s)) },
  ],
};
