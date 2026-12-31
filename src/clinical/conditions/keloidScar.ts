/**
 * Keloid / hypertrophic scar review.
 *
 * Content mirrors the owner-confirmed CAREBRIDGE keloid / hypertrophic scar
 * review (owner sign-off 27 Dec 2026; keloidScarReview.ts + keloidManagement.ts):
 *   - keloid (beyond the wound edges) or hypertrophic scar (within them);
 *   - site and recurrence risk (chest, shoulder / upper back and suprapubic
 *     are high-tension sites), cause, size, number, family history and
 *     Fitzpatrick type; acne keloidalis at the nape;
 *   - the Vancouver Scar Scale and the POSAS v2.0 patient scale, scored with
 *     the Scar Monitor's own scales (api/_lib/scarScales.js) so the numbers
 *     match the Scar Monitor;
 *   - intralesional triamcinolone 10–40 mg/mL (10 mg/mL for thin scars and
 *     the face) every 4–6 weeks, at most 40 mg a session in adults and about
 *     1 mg/kg (not over 40 mg) in children; the tests before the first
 *     injection (FBC, fasting blood sugar, Mantoux; pregnancy test for women
 *     aged 15–49);
 *   - 5-fluorouracil for a resistant keloid; cryotherapy with its warning in
 *     Fitzpatrick V–VI skin;
 *   - never excision alone: excision with steroid, or with radiotherapy
 *     started within 24–72 hours (site doses 10 Gy / 2 earlobe, 20 Gy / 4
 *     high-tension sites, 15 Gy / 3 elsewhere — final dose by clinical
 *     oncology); radiotherapy in a child or adolescent only after MDT
 *     discussion with thyroid and breast shielding; not in pregnancy;
 *   - pressure earring / clip and silicone; the hypertrophic scar plan
 *     (silicone, pressure, steroid if still raised at 3 months, revision only
 *     after maturation); the response and steroid side effects at follow-up.
 *
 * Anything else here is content confirmed by the owner 30 Dec 2026: the scar
 * contracture questions and plan (release with Z-plasty / flap / graft,
 * splinting), the wider list of atypical features that trigger a biopsy
 * (rapid growth, fixed to deep tissue, unusual appearance — CAREBRIDGE has
 * ulceration / bleeding), the spreading-infection line, the pain grading from
 * the POSAS pain item, the differentials and the treatment checklist.
 */
import { ans, has, multi, n, note, num, sel, text } from '../templates/common';
import type { Answers, FlagRule, PlanRule, ScoreDef, TemplateQuestion, TemplateSection } from '../templates/types';
import type { InfectionKind, PainSeverity } from '../prescribing/quickPacks';
import type { AgeProfile } from '../templates/paediatric';
import type { ConditionHandout, ConditionReviewDef, HandoutLang } from './types';
import { finishHandout, handoutT, HANDOUT_LANGS } from './handoutLanguages';
// The Scar Monitor's own instruments (plain ES module, shared with the server).
import { POSAS_PATIENT_ITEMS, VSS_ITEMS, scoreScale } from '../../../api/_lib/scarScales.js';
import { refer, UNIT } from './referralUnits';

export const KELOID_ID = 'keloid_scar';

const RED = 'kl_red', PT = 'kl_pt', SCAR = 'kl_scar', SCALE = 'kl_scale', HX = 'kl_hx', RESP = 'kl_resp';

const SCAR_BASIS = 'Gold MH et al. Updated international clinical recommendations on scar management (Dermatol Surg 2014); Monstrey S et al. (J Plast Reconstr Aesthet Surg 2014); Ogawa R et al. JSW consensus 2018 (Burns Trauma 2019)';
const JSW = 'Ogawa / JSW 2018 consensus';
const EXCISION_ALONE_WHY = 'Excision alone recurs in 45–100% (Monstrey 2014; Gold 2014)';

/** Most triamcinolone per session (mg): adults 40 mg; children about 1 mg/kg, not over 40 mg (CAREBRIDGE keloid module; local protocol decides). */
export const TRIAMCINOLONE_ADULT_MAX_MG = 40;
export const TRIAMCINOLONE_CHILD_MG_PER_KG = 1;

/** Tests before the first triamcinolone injection — the Keloid Care page's list (keloidCareService REQUIRED_PRETREATMENT_TESTS + PREGNANCY_TEST). */
const PRE_STEROID_TESTS = ['Full blood count', 'Fasting blood sugar', 'Mantoux test (latent TB)'];

/** Radiotherapy referral criteria (CAREBRIDGE keloid/types RADIOTHERAPY_INDICATIONS, owner-confirmed). */
export const KELOID_RT_INDICATIONS = [
  'Recurrent keloid after surgical excision',
  'Large keloids (>2cm)',
  'Keloids in high-risk recurrence areas (chest, shoulder)',
  'Failed multimodality treatment',
  'Multiple previous recurrences',
  'Keloid with wide base',
];

export const KELOID_WARNING = [
  'Ulceration or bleeding',
  'Rapid growth (over weeks to months)',
  'Fixed to deeper tissue, or an unusual look (purple-red nodules, no injury recalled at an odd site)',
  'Discharge, abscess or sinus',
  'Spreading redness or fever',
];
/** Features that need a biopsy before any treatment: DFSP and squamous cell carcinoma can look like a keloid. */
const ATYPICAL = KELOID_WARNING.slice(0, 3);

export const SCAR_KINDS = [
  'Keloid — grows beyond the edges of the original wound',
  'Hypertrophic scar — raised but within the edges of the wound',
  'Scar contracture — a tight band that limits movement',
  'Not sure yet',
];
export const KELOID_SITES = [
  'Earlobe', 'Helix / other ear', 'Face, jawline or beard area', 'Nape / occiput (acne keloidalis)', 'Presternal chest',
  'Shoulder / upper back', 'Suprapubic / abdominal (e.g. caesarean scar)', 'Neck (front or side)', 'Hand or across a joint', 'Limb', 'Other',
];
const HIGH_TENSION = ['Presternal chest', 'Shoulder / upper back', 'Suprapubic / abdominal (e.g. caesarean scar)'];
const CAUSES = ['Ear piercing', 'Surgical scar', 'Acne / folliculitis', 'Burn or injury', 'Vaccination (BCG)', 'Tribal marks / scarification', 'No recalled injury'];
export const FITZPATRICK = [
  'I — always burns, never tans', 'II — usually burns, tans minimally', 'III — sometimes burns, tans gradually',
  'IV — rarely burns, tans well', 'V — very rarely burns (brown skin)', 'VI — never burns (deeply pigmented skin)',
];
const SYMPTOMS = ['None', 'Itch', 'Pain / tenderness', 'Still growing', 'Restricts movement / clothing / earring', 'Worried about how it looks'];
const PREVIOUS = ['None', 'Intralesional steroid', 'Excision alone', 'Excision with adjuvant', 'Radiotherapy', 'Cryotherapy', 'Silicone / pressure', '5-fluorouracil', 'Traditional / herbal treatment'];
export const KELOID_PLANS = [
  'Intralesional triamcinolone (± 5-fluorouracil) series',
  'Cryotherapy plus intralesional steroid',
  'Excision + intralesional steroid',
  'Excision + post-operative radiotherapy',
  'Excision alone',
  'Silicone / pressure only',
  'Contracture release (Z-plasty, local flap or skin graft)',
];
const [P_STEROID, P_CRYO, P_EXC_STEROID, P_EXC_RT, P_EXC_ALONE, P_CONSERVATIVE, P_RELEASE] = KELOID_PLANS;
const STATUS = ['First visit — not yet treated', 'Flat, symptom-free', 'Improving', 'Early recurrence (firm, itchy nodule at the scar)', 'Recurred', 'No response to injections'];
const SIDE_EFFECTS = ['None', 'Skin atrophy / dent', 'Hypopigmentation', 'Telangiectasia', 'Menstrual change / Cushingoid features', 'Radiotherapy skin change (pigment, dryness)'];

const list = (a: Answers, s: string, q: string): string[] => (Array.isArray(ans(a, s, q)) ? ans(a, s, q) : []).filter((x: string) => x !== 'None');
const lead = (v: any): number | null => { const m = /^(\d+)/.exec(String(v ?? '')); return m ? Number(m[1]) : null; };

// ── scale questions (the Scar Monitor's items) ───────────────────────────

interface ScaleItem { key: string; label: string; min: number; max: number; anchors: string[] }
const VSS: ScaleItem[] = VSS_ITEMS;
const POSAS: ScaleItem[] = POSAS_PATIENT_ITEMS;

const vssOptions = (i: ScaleItem) => i.anchors.map((t, k) => `${i.min + k} — ${t}`);
const posasOptions = (i: ScaleItem) => Array.from({ length: i.max - i.min + 1 }, (_, k) => {
  const v = i.min + k;
  return v === i.min ? `${v} — ${i.anchors[0]}` : v === i.max ? `${v} — ${i.anchors[1]}` : String(v);
});
const scaleQuestions = (): TemplateQuestion[] => [
  ...VSS.map(i => sel(`vss_${i.key}`, `${i.label} (VSS)`, vssOptions(i))),
  ...POSAS.map(i => sel(`posas_${i.key}`, `Patient: ${i.label.charAt(0).toLowerCase()}${i.label.slice(1)}`, posasOptions(i), { hint: '1 = as normal skin, 10 = worst imaginable — the patient answers' })),
];

// ── sections ────────────────────────────────────────────────────────────

export const keloidSections = (age: AgeProfile): TemplateSection[] => [
  {
    id: RED, title: 'Warning signs — check first',
    subtitle: 'A rapidly growing, ulcerated or bleeding "keloid" needs a biopsy before any treatment.',
    questions: [
      multi('warning', 'Warning signs in the lesion', ['None', ...KELOID_WARNING], { required: true, redFlags: KELOID_WARNING }),
    ],
  },
  {
    id: PT, title: 'The patient and safe prescribing',
    questions: [
      sel('sex', 'Sex (for safe prescribing)', ['Female', 'Male'], { required: true }),
      ...(age.under13 ? [] : [sel('pregnancy', 'Pregnancy or breastfeeding', ['Not pregnant', 'Pregnant', 'Possibly pregnant', 'Breastfeeding'], { showIf: { q: 'sex', in: ['Female'] }, redFlags: ['Pregnant', 'Possibly pregnant'] })]),
      sel('dm', 'Diabetes', ['No', 'Yes', 'Unknown'], { required: true }),
      multi('conditions', 'Conditions that matter for steroid injections', ['None', 'Past or latent tuberculosis', 'Peptic ulcer', 'Immunosuppressed / HIV', 'Bleeding disorder or anticoagulant', 'Sickle cell disease']),
      sel('fitzpatrick', 'Fitzpatrick skin type', FITZPATRICK, { required: true, hint: 'Fitzpatrick 1988. Darker skin (IV–VI) carries more keloid and post-inflammatory pigment change.' }),
      sel('family_history', 'Family history of keloids', ['No', 'Yes', 'Not known']),
      text('allergies', 'Allergies', { required: true, placeholder: 'None known, or list them (e.g. penicillin — rash)' }),
      note('meds', 'All current medicines', { required: true }),
    ],
  },
  {
    id: SCAR, title: 'The scar',
    subtitle: 'A keloid grows beyond the edges of the original wound; a hypertrophic scar stays within them and often settles.',
    questions: [
      sel('scar_kind', 'Type of scar', SCAR_KINDS, { required: true }),
      sel('site', 'Site', KELOID_SITES, { required: true }),
      text('site_detail', 'Exact site and side'),
      sel('cause', 'What started it', CAUSES, { required: true }),
      num('size_cm', 'Greatest dimension', 'cm', { required: true }),
      sel('number', 'Number of keloids or raised scars', ['Single', '2–4', '5 or more']),
      num('months', 'How long it has been there', 'months', { required: true }),
      multi('symptoms', 'Symptoms', SYMPTOMS, { required: true }),
      sel('function', 'Movement limited by the scar', ['No', 'Yes — noticeable, no limit on daily activity', 'Yes — limits daily activity'], { required: true }),
      text('joint', 'Which joint or movement, and the range lost', { showIf: { q: 'function', in: ['Yes — noticeable, no limit on daily activity', 'Yes — limits daily activity'] } }),
    ],
  },
  {
    id: SCALE, title: 'The scar today — Vancouver Scar Scale and POSAS patient scale',
    subtitle: 'The Scar Monitor\'s own scales, so the numbers match. Photograph with a ruler at every visit.',
    questions: scaleQuestions(),
  },
  {
    id: HX, title: 'Previous treatment and the plan',
    questions: [
      multi('previous', 'Previous treatment', PREVIOUS, { required: true }),
      sel('recurred', 'Came back after a previous excision', ['No', 'Yes', 'Never excised'], { required: true }),
      sel('plan', 'Planned treatment', KELOID_PLANS, { required: true, redFlags: [P_EXC_ALONE] }),
      sel('technique', 'Excision technique', ['Extramarginal (complete) excision', 'Intramarginal / core excision (keloid fillet or rim retained)', 'Excision with deep tension-reducing sutures ± Z-plasty'],
        { showIf: { q: 'plan', in: [P_EXC_STEROID, P_EXC_RT, P_EXC_ALONE] } }),
      sel('rt_access', 'Post-operative radiotherapy access', ['Booked to start within 72 hours of excision', 'Available, but only later', 'Not available / unaffordable'], { showIf: { q: 'plan', in: [P_EXC_RT] } }),
      sel('commitment', 'Can attend the full adjuvant schedule (injections every 4–6 weeks, pressure device)', ['Yes', 'Uncertain (distance, cost, work)'], { required: true }),
    ],
  },
  {
    id: RESP, title: 'Response at follow-up',
    questions: [
      sel('status', 'The scar now', STATUS, { required: true, redFlags: ['Recurred'] }),
      num('injections', 'Injection sessions so far', ''),
      multi('side_effects', 'Steroid / radiotherapy effects', SIDE_EFFECTS),
      sel('adherence', 'Pressure / silicone use', ['Not prescribed', 'As advised (12 hours or more a day)', 'Irregular / stopped']),
    ],
  },
];

// ── derived findings ─────────────────────────────────────────────────────

const warning = (a: Answers) => list(a, RED, 'warning');
const atypical = (a: Answers) => warning(a).filter(w => ATYPICAL.includes(w));
const discharge = (a: Answers) => warning(a).includes(KELOID_WARNING[3]);
const spreading = (a: Answers) => warning(a).includes(KELOID_WARNING[4]);
const kind = (a: Answers) => String(ans(a, SCAR, 'scar_kind') || '');
const hypertrophic = (a: Answers) => kind(a) === SCAR_KINDS[1];
const contractureKind = (a: Answers) => kind(a) === SCAR_KINDS[2];
/** Keloid rules run for a keloid and while the type is not yet clear (as CAREBRIDGE runs them unless hypertrophic). */
const keloidLike = (a: Answers) => kind(a) === SCAR_KINDS[0] || kind(a) === SCAR_KINDS[3];
const site = (a: Answers) => String(ans(a, SCAR, 'site') || '');
const highTension = (a: Answers) => HIGH_TENSION.includes(site(a));
const plan = (a: Answers) => String(ans(a, HX, 'plan') || '');
const steroidPlan = (a: Answers) => [P_STEROID, P_CRYO, P_EXC_STEROID].includes(plan(a));
const excising = (a: Answers) => [P_EXC_STEROID, P_EXC_RT, P_EXC_ALONE].includes(plan(a));
const functionLost = (a: Answers) => /^Yes/.test(String(ans(a, SCAR, 'function') || ''));
const contracture = (a: Answers) => contractureKind(a) || functionLost(a) || plan(a) === P_RELEASE;
const female = (a: Answers) => has(a, PT, 'sex', 'Female');
const pregnant = (a: Answers) => female(a) && ['Pregnant', 'Possibly pregnant'].includes(ans(a, PT, 'pregnancy'));
const hasDm = (a: Answers) => has(a, PT, 'dm', 'Yes');
const darkSkin = (a: Answers) => /^(V|VI) —/.test(String(ans(a, PT, 'fitzpatrick') || ''));
const status = (a: Answers) => String(ans(a, RESP, 'status') || '');
const followUp = (a: Answers) => !!status(a) && status(a) !== STATUS[0];
const sideEffects = (a: Answers) => list(a, RESP, 'side_effects');
const acneKeloidalis = (a: Answers) => site(a) === KELOID_SITES[3] && has(a, SCAR, 'cause', 'Acne / folliculitis');
/** Steroid in play: planned now, or a hypertrophic scar being followed up (CAREBRIDGE steroidSafety). */
const steroidInPlay = (a: Answers) => steroidPlan(a) || (hypertrophic(a) && followUp(a));

/** The features that predict recurrence (CAREBRIDGE highRecurrence). */
export function recurrenceFeatures(a: Answers): string[] {
  const out: string[] = [];
  if (highTension(a)) out.push('high-tension site');
  if (has(a, HX, 'recurred', 'Yes')) out.push('recurred after excision');
  if (has(a, SCAR, 'number', '5 or more')) out.push('5 or more keloids');
  if (has(a, PT, 'family_history', 'Yes')) out.push('family history');
  return out;
}
const highRecurrence = (a: Answers) => recurrenceFeatures(a).length > 0;

/** The most triamcinolone per session, or why it cannot be set yet. */
export function triamcinoloneMaxMg(ageYears: number | null, weightKg: number | null): { mg: number; why: string } | { missing: string } {
  if (ageYears == null) return { missing: 'Record the age to set the most triamcinolone per session' };
  if (ageYears >= 18) return { mg: TRIAMCINOLONE_ADULT_MAX_MG, why: 'adult' };
  if (weightKg == null || weightKg <= 0) return { missing: `Child: record the weight to set the most triamcinolone per session (about ${TRIAMCINOLONE_CHILD_MG_PER_KG} mg/kg, not over ${TRIAMCINOLONE_ADULT_MAX_MG} mg)` };
  return { mg: Math.min(TRIAMCINOLONE_ADULT_MAX_MG, Math.round(weightKg * TRIAMCINOLONE_CHILD_MG_PER_KG)), why: `child, ${weightKg} kg` };
}
const weight = (a: Answers) => n(a, 'nutrition', 'weight');

/** Published radiotherapy dose by site (Ogawa / JSW 2018; the radiotherapy team decides). */
export function radiotherapyDose(a: Answers): string {
  if (site(a) === 'Earlobe') return '10 Gy in 2 fractions';
  return highTension(a) ? '20 Gy in 4 fractions' : '15 Gy in 3 fractions';
}

function scaleAnswers(a: Answers, prefix: string, items: ScaleItem[]): Record<string, number | null> {
  return Object.fromEntries(items.map(i => [i.key, lead(ans(a, SCALE, `${prefix}_${i.key}`))]));
}
export function vssTotal(a: Answers): number | null {
  const r = scoreScale('vss', scaleAnswers(a, 'vss', VSS));
  return r?.ok ? r.total : null;
}

// ── scores ───────────────────────────────────────────────────────────────

const scaleScore = (id: string, label: string, scaleKey: 'vss' | 'posas_patient', prefix: string, items: ScaleItem[], max: number, normal: string, reference: string): ScoreDef => ({
  id, label, reference,
  compute: (a) => {
    const given = scaleAnswers(a, prefix, items);
    const answered = Object.values(given).filter(v => v != null).length;
    if (!answered) return null;
    const r = scoreScale(scaleKey, given);
    if (!r?.ok) return { value: 'Check', band: r?.reason || 'Out of range', tone: 'warn' };
    if (r.total == null) return { value: `${answered}/${items.length} items`, band: 'Score every item to total the scale', tone: 'info' };
    return { value: `${r.total}/${max}`, band: `${normal}; no published severity bands — follow this patient's own trend`, tone: 'info' };
  },
});

export const keloidScores = (age: AgeProfile): ScoreDef[] => [
  scaleScore('kl_vss', 'Vancouver Scar Scale (modified, 0–14)', 'vss', 'vss', VSS, 14, 'Observer-rated, higher is worse', 'Sullivan 1990; Baryza 1995 — the Scar Monitor\'s scale'),
  scaleScore('kl_posas', 'POSAS v2.0 — patient scale', 'posas_patient', 'posas', POSAS, 60, 'Patient-rated, 6 = normal skin, 60 = worst', 'Draaijers 2004 (POSAS v2.0) — the Scar Monitor\'s scale'),
  {
    id: 'kl_recurrence', label: 'Recurrence risk features', reference: JSW,
    compute: (a) => {
      if (!ans(a, SCAR, 'site') && !ans(a, HX, 'recurred')) return null;
      const f = recurrenceFeatures(a);
      return f.length ? { value: 'High', band: f.join(', '), tone: 'warn' } : { value: 'Lower', band: 'No high-recurrence feature recorded', tone: 'ok' };
    },
  },
  {
    id: 'kl_tac_max', label: 'Most triamcinolone per session', reference: 'CAREBRIDGE keloid module (local protocol decides)',
    compute: (a) => {
      if (!steroidInPlay(a)) return null;
      const m = triamcinoloneMaxMg(age.ageYears, weight(a));
      return 'missing' in m ? { value: 'Not set', band: m.missing, tone: 'warn' } : { value: `${m.mg} mg`, band: m.why, tone: 'info' };
    },
  },
];

// ── alerts ───────────────────────────────────────────────────────────────

export const keloidFlags = (age: AgeProfile): FlagRule[] => [
  { severity: 'urgent', text: 'Ulcerated, bleeding, rapidly growing or unusual "keloid" — biopsy before any treatment: dermatofibrosarcoma protuberans (DFSP) or squamous cell carcinoma can mimic a keloid', when: (a) => atypical(a).length > 0 },
  { severity: 'urgent', text: 'Spreading redness or fever around the scar — treat as cellulitis / abscess before any injection or surgery', when: spreading },
  { severity: 'warning', text: 'Infected keloid / sinus: drain and treat the infection before injecting or excising', when: discharge },
  { severity: 'urgent', text: `Excision alone planned — ${EXCISION_ALONE_WHY}: add an adjuvant (steroid, radiotherapy, pressure)`, when: (a) => plan(a) === P_EXC_ALONE },
  { severity: 'warning', text: 'High-tension site (chest, shoulder, suprapubic): high recurrence after excision — prefer non-surgical treatment; excise only with radiotherapy', when: (a) => highTension(a) && keloidLike(a) },
  { severity: 'warning', text: 'Multiple keloids: strong keloid tendency — high recurrence; non-surgical treatment first', when: (a) => has(a, SCAR, 'number', '5 or more') && keloidLike(a) },
  { severity: 'warning', text: 'Recurrence after excision: further excision only with radiotherapy or a strict adjuvant protocol; consider non-surgical treatment', when: (a) => has(a, HX, 'recurred', 'Yes') },
  { severity: 'warning', text: 'Radiotherapy works best started within 24–72 hours of excision — reschedule the excision to match the radiotherapy slot', when: (a) => has(a, HX, 'rt_access', 'Available, but only later') },
  { severity: 'warning', text: 'No radiotherapy: use intralesional steroid at closure and in series, with pressure / silicone', when: (a) => has(a, HX, 'rt_access', 'Not available / unaffordable') },
  { severity: 'warning', text: 'An adjuvant schedule that will not be completed means a likely recurrence: agree it, or choose non-surgical treatment', when: (a) => has(a, HX, 'commitment', 'Uncertain (distance, cost, work)') && excising(a) },
  { severity: 'urgent', text: 'Radiotherapy for a benign condition in a child or adolescent: only after careful MDT discussion, shielding thyroid and breast', when: (a) => plan(a) === P_EXC_RT && !!age.minor },
  { severity: 'urgent', text: 'Pregnancy: radiotherapy is contraindicated — defer', when: (a) => plan(a) === P_EXC_RT && pregnant(a) },
  { severity: 'warning', text: 'Pregnancy: defer elective keloid treatment and avoid 5-fluorouracil; keloids often worsen in pregnancy and are re-assessed after delivery', when: (a) => pregnant(a) && steroidPlan(a) },
  { severity: 'warning', text: 'Cryotherapy in Fitzpatrick V–VI skin causes lasting hypopigmentation: warn the patient, or prefer intralesional cryotherapy', when: (a) => plan(a) === P_CRYO && darkSkin(a) },
  { severity: 'warning', text: 'Child: record the weight — the triamcinolone limit is about 1 mg/kg a session', when: (a) => !!age.minor && steroidInPlay(a) && !weight(a) },
  { severity: 'warning', text: 'Early recurrence: inject now — small early recurrences respond best', when: (a) => status(a) === STATUS[3] },
  { severity: 'warning', text: 'Established recurrence: steroid series ± 5-FU; re-excision only with radiotherapy', when: (a) => status(a) === STATUS[4] },
  { severity: 'warning', text: 'Steroid atrophy, hypopigmentation or systemic effects: lengthen the interval, lower the concentration and inject only into the scar', when: (a) => sideEffects(a).some(s => /atrophy|Hypopig|Cushingoid/.test(s)) },
  { severity: 'warning', text: 'Pressure / silicone only work with daily use for months: find the barrier (comfort, heat, cost)', when: (a) => has(a, RESP, 'adherence', 'Irregular / stopped') },
  { severity: 'warning', text: 'Scar contracture limiting daily activity — plan release (and splint / physiotherapy) rather than waiting for the scar to mature', when: (a) => has(a, SCAR, 'function', 'Yes — limits daily activity') },
];

// ── plan ─────────────────────────────────────────────────────────────────

export const keloidPlan = (age: AgeProfile): PlanRule[] => {
  const childBearing = age.ageYears == null || (age.ageYears >= 15 && age.ageYears <= 49);
  return [
    // Before anything: biopsy and infection
    { domain: 'Investigations', kind: 'investigation', priority: 'urgent', text: 'Biopsy before treatment (incisional or punch, with histology): exclude dermatofibrosarcoma protuberans and squamous cell carcinoma', why: 'Ulcerated, bleeding, rapidly growing or unusual lesion', when: (a) => atypical(a).length > 0 },
    { domain: 'Infection control and antimicrobials', text: 'Drain abscesses, lay open sinuses and treat infection (culture-guided antibiotics if cellulitis) before steroid or surgery', why: 'Infected keloid / sinus', when: (a) => discharge(a) || spreading(a) },
    { domain: 'Investigations', kind: 'investigation', text: 'Pus or tissue for culture and sensitivity', when: (a) => discharge(a) || spreading(a) },

    // Keloid: the plan
    { domain: 'Surgical / wound management', priority: 'urgent', text: 'Add an adjuvant: intralesional triamcinolone at closure and every 4–6 weeks, or radiotherapy within 72 hours; plus pressure / silicone', why: `Excision alone planned — ${EXCISION_ALONE_WHY}`, when: (a) => plan(a) === P_EXC_ALONE },
    { domain: 'Surgical / wound management', priority: 'urgent', text: (a) => {
      const m = triamcinoloneMaxMg(age.ageYears, weight(a));
      return 'missing' in m ? m.missing : `Triamcinolone acetonide intralesional, up to ${m.mg} mg this session (${m.why}): 10–40 mg/mL into the scar only, 10 mg/mL for thin scars and the face; repeat every 4–6 weeks`;
    }, why: 'Intralesional corticosteroid — first-line for keloids (Monstrey 2014; Gold 2014; JSW 2018); dose limit from the CAREBRIDGE keloid module, local protocol decides',
    when: steroidInPlay },
    { domain: 'Investigations', kind: 'investigation', text: (a) => {
      const preg = female(a) && childBearing ? ', pregnancy test' : '';
      return `Before the first triamcinolone injection: ${PRE_STEROID_TESTS.join(', ').toLowerCase()}${preg}`;
    }, why: 'Tests before triamcinolone (Keloid Care pathway)', when: (a) => steroidInPlay(a) && !followUp(a) },
    { domain: 'Investigations', kind: 'investigation', priority: 'urgent', text: 'Record the sex: a pregnancy test is needed for women aged 15–49 before triamcinolone', why: 'Tests before triamcinolone (Keloid Care pathway)',
      when: (a) => steroidInPlay(a) && !ans(a, PT, 'sex') && childBearing },
    { domain: 'Surgical / wound management', text: 'Option: 5-fluorouracil 50 mg/mL mixed with triamcinolone (e.g. 9:1) into the keloid for a resistant keloid; not in pregnancy; check the full blood count', why: `Resistant keloid (${SCAR_BASIS})`, when: keloidLike },
    { referrals: refer(UNIT.radiotherapy), domain: 'Follow-up and safety-netting', text: `Refer for radiotherapy (within 24–72 hours of excision) when: ${KELOID_RT_INDICATIONS.join('; ').toLowerCase()}${age.minor ? ' — in a child or adolescent only after careful MDT discussion, shielding thyroid and breast' : ''}`, why: 'Radiotherapy referral criteria (Keloid Care pathway; JSW 2018)', when: keloidLike },
    { domain: 'Surgical / wound management', text: 'Inject triamcinolone into the wound edges at closure, then continue the series after healing', why: 'Excision with steroid adjuvant (Monstrey 2014; series length is a local-protocol choice)', when: (a) => plan(a) === P_EXC_STEROID },
    { domain: 'Surgical / wound management', priority: 'urgent', text: (a) => `Post-operative radiotherapy starting within 24–72 hours of excision; published site-based dose ${radiotherapyDose(a)} (final dose by clinical oncology)`, why: (`Site and dose: ${JSW}`), when: (a) => plan(a) === P_EXC_RT && !pregnant(a) },
    { referrals: refer(UNIT.radiotherapy), domain: 'Follow-up and safety-netting', priority: 'urgent', text: 'Clinical oncology / radiotherapy booking before the excision date', why: 'Radiotherapy must start within 72 hours of excision', when: (a) => plan(a) === P_EXC_RT && !pregnant(a) },
    { domain: 'Surgical / wound management', text: 'Chest, shoulder and suprapubic keloids recur most: excise only if symptoms justify it, with radiotherapy where available, deep tension-reducing sutures and Z-plasty to break up the line', why: `High-tension site (${JSW})`,
      when: (a) => excising(a) && highTension(a) && plan(a) !== P_EXC_RT },
    { domain: 'Surgical / wound management', text: 'Earlobe: excise (core / intramarginal excision preserves the lobe shape), then a pressure earring or clip worn at least 12 hours a day for 6–12 months once healed', why: 'Earlobe keloid — pressure is effective at this site (duration is a local-protocol choice)',
      when: (a) => excising(a) && site(a) === 'Earlobe' },
    { domain: 'Surgical / wound management', text: 'Once healed: silicone gel or sheet over the scar most of the day, and pressure where the site allows, for at least 3–6 months', why: 'Silicone and pressure reduce recurrence (Monstrey 2014; Gold 2014)',
      when: (a) => keloidLike(a) && (plan(a) === P_CONSERVATIVE || excising(a)) },
    { domain: 'Investigations', kind: 'investigation', text: 'Send the excised keloid for histology', when: excising },
    { domain: 'Surgical / wound management', text: 'Stop close shaving of the nape; treat the folliculitis (topical or oral antibiotic per the dermatology plan)', why: `Acne keloidalis (${SCAR_BASIS})`, when: acneKeloidalis },

    // Hypertrophic scar (International Clinical Recommendations on Scar Management)
    { domain: 'Surgical / wound management', text: 'Aim: a flat, soft, comfortable scar; most hypertrophic scars improve over 12–18 months', why: `Hypertrophic scar (${SCAR_BASIS})`, when: hypertrophic },
    { domain: 'Surgical / wound management', text: 'Silicone gel or sheet over the scar at least 12 hours a day for at least 2–3 months; massage with moisturiser', why: `First line for hypertrophic scars (${SCAR_BASIS})`, when: hypertrophic },
    { domain: 'Surgical / wound management', text: 'Pressure where the site allows (garment about 23 hours a day for burn scars)', why: `Hypertrophic scar (${SCAR_BASIS})`, when: hypertrophic },
    { domain: 'Surgical / wound management', text: 'Still raised or itchy after about 3 months of silicone and pressure: intralesional triamcinolone every 4–6 weeks', why: `Resistant hypertrophic scar (${SCAR_BASIS})`, when: hypertrophic },
    { domain: 'Surgical / wound management', text: 'Surgical revision (e.g. Z-plasty) only after the scar has matured (12–18 months), unless a contracture limits movement now', why: `Scar revision timing (${SCAR_BASIS})`, when: hypertrophic },

    // Contracture (owner-confirmed 30 Dec 2026)
    { domain: 'Surgical / wound management', text: 'Scar contracture: release the band — Z-plasty or multiple Z-plasties for a linear band, a local flap, or a full- or split-thickness skin graft for a wide defect; splint in the stretched position after release', why: 'DRAFT — standard plastic surgery practice', when: contracture },
    { referrals: refer(UNIT.physio, UNIT.occupational), domain: 'Rehabilitation and function', text: 'Physiotherapy / occupational therapy: stretching, range-of-movement exercises and a night splint before and after release', why: 'DRAFT — standard practice', when: contracture },
    { domain: 'Rehabilitation and function', text: 'Child: a contracture across a joint can distort growth — do not wait for scar maturation; plan release early and splint', why: 'DRAFT — standard practice', when: (a) => contracture(a) && !!age.minor },

    // Follow-up responses
    { domain: 'Surgical / wound management', text: 'Restart intralesional triamcinolone every 4–6 weeks (± 5-fluorouracil); re-excision only with radiotherapy', why: 'Keloid recurrence', when: (a) => status(a) === STATUS[3] || status(a) === STATUS[4] },
    { domain: 'Surgical / wound management', text: (a) => {
      const k = n(a, RESP, 'injections');
      return `Steroid-resistant keloid${k != null ? ` after ${k} sessions` : ''}: add 5-fluorouracil, consider intralesional cryotherapy, or excision with radiotherapy; refer to the Keloid Care pathway`;
    }, when: (a) => status(a) === STATUS[5] },
    { domain: 'Surgical / wound management', text: 'Reduce the steroid concentration / total dose and lengthen the interval; inject strictly intralesionally', why: 'Steroid side effects', when: (a) => sideEffects(a).some(s => /atrophy|Hypopig|Cushingoid/.test(s)) },

    // Comorbidity and comfort
    { domain: 'Analgesia and comfort', text: 'No NSAIDs: kidney risk in diabetes (owner decision 26 Dec)', when: hasDm },
    { domain: 'Analgesia and comfort', text: 'Itch: silicone and emollient; the steroid injection usually eases it within weeks', why: SCAR_BASIS, when: (a) => list(a, SCAR, 'symptoms').includes('Itch') },
    { domain: 'Comorbidity and metabolic optimisation', text: 'Diabetes: check capillary glucose in the days after each triamcinolone session (steroid raises glucose)', why: 'DRAFT', when: (a) => hasDm(a) && steroidInPlay(a) },
    { domain: 'Comorbidity and metabolic optimisation', text: 'Past or latent tuberculosis: TB clinic advice before repeated steroid injections', why: 'DRAFT — the Mantoux test screens for latent TB', when: (a) => list(a, PT, 'conditions').includes('Past or latent tuberculosis') && steroidInPlay(a) },

    // Counselling
    { domain: 'Counselling, education and consent', text: 'Silicone and pressure: use the silicone gel or sheet every day and the pressure device as shown; they work only with daily use for months', why: SCAR_BASIS },
    { domain: 'Counselling, education and consent', text: 'Injections: the injection goes into the scar every 4–6 weeks; the skin around it can become thinner or lighter — tell us if you notice this', why: SCAR_BASIS, when: steroidInPlay },
    { domain: 'Counselling, education and consent', text: 'Steroid in dark skin: injected steroid can lighten and thin the skin; inject only into the keloid; it usually improves over months', why: 'Fitzpatrick V–VI with intralesional steroid', when: (a) => darkSkin(a) && steroidPlan(a) },
    { domain: 'Counselling, education and consent', text: 'Recurrence: keloids can come back even with the best treatment, sometimes larger; treatment controls rather than cures; come back early for any regrowth so it can be injected while small', why: 'High-recurrence features (site, previous recurrence, multiple keloids or family history)', when: (a) => highRecurrence(a) && keloidLike(a) },
    { domain: 'Counselling, education and consent', text: 'Prevention: avoid new piercings, tattoos and elective cuts; treat acne early; any future surgery should be planned with keloid prevention (steroid, silicone)', why: 'Keloid tendency persists for life', when: (a) => !hypertrophic(a) && !contractureKind(a) },
    { domain: 'Counselling, education and consent', text: 'An adjuvant schedule that may not be completed: excision without it is likely to recur larger — agree a plan the patient can complete (local clinic for injections, pressure device)', when: (a) => has(a, HX, 'commitment', 'Uncertain (distance, cost, work)') && excising(a) },
    { domain: 'Psychological and social care', text: 'Ask about the effect of the scar on mood, school or work and relationships; offer counselling support where it is distressing', why: 'DRAFT', when: (a) => list(a, SCAR, 'symptoms').includes('Worried about how it looks') },

    // Follow-up
    { domain: 'Follow-up and safety-netting', text: 'Review every 4–6 weeks while injecting, then every 3 months for at least 12–24 months; photograph and score (VSS / POSAS) at each visit', why: `Most keloid recurrences appear within 1–2 years (${JSW})` },
    { domain: 'Follow-up and safety-netting', text: 'Come back early for any new firm, itchy lump at the scar, or for bleeding, ulceration or rapid growth' },
  ];
};

// ── patient handout (plain words; English, Igbo, Pidgin) ───────────────────────────────

export function keloidHandout(a: Answers, age: AgeProfile, lang: HandoutLang = 'en'): ConditionHandout | null {
  if (!kind(a) || !site(a)) return null;
  const kid = age.under16;
  const childBearing = age.ageYears == null || (age.ageYears >= 15 && age.ageYears <= 49);
  const sections: ConditionHandout['sections'] = [];
  const T = handoutT(lang);
  const push = (s: { title: string; lines: string[] }) => sections.push({ title: T(s.title), lines: s.lines.map(l => T(l)) });
  const about: string[] = [];
  if (keloidLike(a)) about.push(
    'A keloid is a scar that keeps growing beyond the edges of the original wound.',
    'Treatment controls a keloid but does not cure it. It can come back, even after the best treatment.',
  );
  else if (hypertrophic(a)) about.push(
    'A hypertrophic scar is raised, but it stays within the edges of the wound.',
    'Most get flatter and softer over 12 to 18 months. Our aim is a flat, soft, comfortable scar.',
  );
  else about.push('The scar has become a tight band that stops the joint moving fully (a contracture).');
  if (atypical(a).length) about.push('Before any treatment, we take a small piece of the lump (biopsy) to check it under the microscope.');
  if (discharge(a) || spreading(a)) about.push('The infection in the scar is treated first, before any injection or operation.');
  if (pregnant(a)) about.push('In pregnancy, keloid treatment is usually put off until after the baby is born.');
  push({ title: kid ? 'Your child\'s scar' : 'Your scar', lines: about });
  if (steroidInPlay(a)) {
    const inj = [
      'A steroid medicine is injected into the scar every 4 to 6 weeks. Come for every injection.',
      'The skin around it can become thinner or lighter. Tell us if you notice this.',
    ];
    if (darkSkin(a) && steroidPlan(a)) inj.push('On dark skin the injection can leave a lighter patch. This usually improves over months.');
    if (!followUp(a)) inj.push(female(a) && childBearing ? 'Before the first injection you need some tests: a blood count, a fasting blood sugar and a skin test for TB (Mantoux), and a pregnancy test.' : 'Before the first injection you need some tests: a blood count, a fasting blood sugar and a skin test for TB (Mantoux).');
    if (hasDm(a)) inj.push('The injection raises blood sugar. Check your sugar in the days after each injection.');
    if (list(a, SCAR, 'symptoms').includes('Itch')) inj.push('The injection usually eases the itch within a few weeks.');
    push({ title: 'The injections', lines: inj });
  }
  if (excising(a)) {
    const op = ['Cutting out a keloid on its own is not enough — it usually comes back, often bigger. Extra treatment after the operation is needed.'];
    if (plan(a) === P_EXC_STEROID) op.push('Steroid is injected at the operation, and the injections carry on after the wound heals.');
    if (plan(a) === P_EXC_RT && !pregnant(a)) op.push('Radiotherapy must start within 1 to 3 days (24 to 72 hours) of the operation. Keep that appointment.');
    if (site(a) === 'Earlobe') op.push('Once the ear has healed, wear the pressure earring or clip for at least 12 hours a day, for 6 to 12 months.');
    if (has(a, HX, 'commitment', 'Uncertain (distance, cost, work)')) op.push('If the visits after the operation will be hard for you, tell us now so we can agree a plan you can keep.');
    push({ title: 'The operation', lines: op });
  }
  const sp: string[] = [];
  if (hypertrophic(a)) sp.push(
    'Put the silicone gel or sheet on the scar for at least 12 hours a day, for at least 2 to 3 months.',
    'Massage the scar with moisturiser every day.',
    'Use pressure on the scar if we have given you a garment or device.',
    'If the scar is still raised or itchy after about 3 months, steroid injections can help.',
  );
  else if (keloidLike(a) && (plan(a) === P_CONSERVATIVE || excising(a))) sp.push('Once the skin has healed, put the silicone gel or sheet on the scar for most of the day, and use pressure where we show you, for at least 3 to 6 months.');
  if (sp.length) push({ title: 'Silicone and pressure', lines: [...sp, 'Silicone and pressure only work if you use them every day, for months.'] });
  if (contracture(a)) {
    const c = [
      'A small operation can release the tight band (for example a Z-plasty, a flap or a skin graft).',
      'Do the stretching and movement exercises every day, before and after the operation.',
      'Wear the splint as shown, especially at night.',
    ];
    if (age.minor) c.push('In a growing child a tight scar across a joint can affect growth, so it is released early.');
    push({ title: 'The tight scar', lines: c });
  }
  if (acneKeloidalis(a)) push({ title: 'The back of the neck', lines: ['Stop shaving the back of the neck close to the skin.', 'Use the treatment for the spots (folliculitis) as prescribed.'] });
  if (!hypertrophic(a) && !contractureKind(a)) push({ title: 'Prevent new keloids', lines: [
    kid ? 'Your child should avoid new piercings, tattoos, tribal marks and any cuts that are not needed.' : 'Avoid new piercings, tattoos, tribal marks and any cuts that are not needed.',
    'Treat acne early.',
    'Before any future operation, tell the surgeon about the keloid so they can plan to prevent a new one.',
  ] });
  push({ title: 'Your visits and what a return looks like', lines: [
    'Visits are every 4 to 6 weeks while you have injections, then every 3 months for at least 1 to 2 years.',
    'A keloid coming back starts as a new firm, itchy lump in the scar. Come back early if you see one — small ones respond best to injection.',
    kid ? 'Come back early also if your child\'s scar grows quickly.' : 'Come back early also if your scar grows quickly.',
  ] });
  push({ title: 'Come back the same day if', lines: [
    'Redness spreading around the scar, or fever.',
    'Pus or discharge from the scar.',
    'The scar bleeds or breaks open into a sore.',
  ] });
  return finishHandout({ title: T(kid ? 'Your child\'s keloid or scar' : 'Looking after your keloid or scar'), sections }, lang);
}

// ── the condition ────────────────────────────────────────────────────────

const SITE_WORD: Record<string, string> = {
  Earlobe: 'earlobe', 'Helix / other ear': 'ear', 'Face, jawline or beard area': 'face / jawline', 'Nape / occiput (acne keloidalis)': 'nape',
  'Presternal chest': 'presternal chest', 'Shoulder / upper back': 'shoulder / upper back', 'Suprapubic / abdominal (e.g. caesarean scar)': 'suprapubic / abdominal wall',
  'Neck (front or side)': 'neck', 'Hand or across a joint': 'hand / joint', Limb: 'limb', Other: 'other site',
};
const KIND_WORD = ['Keloid', 'Hypertrophic scar', 'Scar contracture', 'Raised scar (keloid or hypertrophic, not yet clear)'];

export const KELOID_REFS = [
  'Gold MH et al. Updated international clinical recommendations on scar management: part 2. Dermatol Surg 2014;40:825-31',
  'Monstrey S et al. Updated scar management practical guidelines: non-invasive and invasive measures. J Plast Reconstr Aesthet Surg 2014;67:1017-25',
  'Ogawa R et al. Diagnosis and treatment of keloids and hypertrophic scars — Japan Scar Workshop Consensus Document 2018. Burns Trauma 2019;7:39',
  'Mankowski P et al. Optimizing radiotherapy for keloids: a meta-analysis. Ann Plast Surg 2017;78:403-11',
  'Vancouver Scar Scale (Sullivan 1990; Baryza 1995) and POSAS v2.0 (Draaijers 2004)',
  'Fitzpatrick TB. The validity and practicality of sun-reactive skin types I through VI. Arch Dermatol 1988;124:869-71',
];

export const KELOID_DEF: ConditionReviewDef = {
  id: KELOID_ID,
  title: 'Keloid / hypertrophic scar review',
  short: 'Keloid / scar',
  icon: '🩹',
  subtitle: 'Keloid or hypertrophic · VSS + POSAS · triamcinolone with its dose limit · never excision alone',
  description: 'Keloids, hypertrophic scars and scar contractures: type, site and recurrence risk, VSS and POSAS, silicone and pressure, intralesional triamcinolone with its dose limit and pre-treatment tests, 5-FU, cryotherapy, excision only with an adjuvant, radiotherapy timing, contracture release and biopsy of the atypical lesion.',
  sections: (age) => keloidSections(age),
  scores: (age) => keloidScores(age),
  flags: (age) => keloidFlags(age),
  plan: (age) => keloidPlan(age),
  references: KELOID_REFS,
  confirmed: 'Content confirmed by the owner (30 Dec 2026). Suggestions only: the clinician examines, decides and signs.',
  counselling: [
    'Why surgery alone is not enough and what the adjuvant schedule involves', 'The realistic chance of recurrence at this site',
    'Steroid injection effects on dark skin', 'Silicone and pressure: how long, how many hours a day',
    'Avoiding new keloids (piercings, tattoos, acne)', 'Living with how the scar looks',
  ],
  diagnosis: (a) => {
    const k = SCAR_KINDS.indexOf(kind(a)), s = site(a);
    if (k < 0 || !s) return null;
    const parts = [acneKeloidalis(a) ? 'Acne keloidalis nuchae' : `${KIND_WORD[k]} of the ${SITE_WORD[s] || s.toLowerCase()}`];
    const size = n(a, SCAR, 'size_cm');
    if (size) parts.push(`${size} cm`);
    const m = n(a, SCAR, 'months');
    if (m) parts.push(`${m} months`);
    const c = String(ans(a, SCAR, 'cause') || '');
    if (c && c !== 'No recalled injury') parts.push(`after ${c.toLowerCase()}`);
    if (has(a, HX, 'recurred', 'Yes')) parts.push('recurrent after excision');
    if (has(a, SCAR, 'number', '5 or more')) parts.push('multiple');
    const v = vssTotal(a);
    if (v != null) parts.push(`VSS ${v}/14`);
    if (functionLost(a) && k !== 2) parts.push('with contracture');
    return parts.join('; ');
  },
  infection: (a): InfectionKind | null => (spreading(a) ? 'ssti_oral' : null),
  pain: (a): PainSeverity | null => {
    const p = lead(ans(a, SCALE, 'posas_pain'));
    if (p == null || p <= 1) return null;
    return p >= 7 ? 'severe' : p >= 4 ? 'moderate' : 'mild';
  },
  allergies: (a) => String(ans(a, PT, 'allergies') || ''),
  comorbidityText: (a) => [hasDm(a) ? 'diabetes' : '', pregnant(a) ? 'pregnancy' : '', list(a, PT, 'conditions').includes('Sickle cell disease') ? 'sickle cell' : ''].filter(Boolean).join(' '),
  nutrition: (a) => ({
    diabetes: hasDm(a),
    stress: spreading(a) ? 'infection' : 'none',
    mobility: 'ambulatory',
    pregnant: pregnant(a),
  }),
  nilByMouth: (a) => has(a, 'nutrition', 'intake', 'Nil by mouth / tube fed'),
  bleedingRisk: (a) => list(a, PT, 'conditions').includes('Bleeding disorder or anticoagulant'),
  handout: (a, age, lang) => keloidHandout(a, age, lang),
  handoutLangs: HANDOUT_LANGS,
  differentials: () => [
    { id: 'dfsp', label: 'Dermatofibrosarcoma protuberans (DFSP)', clue: 'no preceding injury, steady growth, firm purple-red nodules on the trunk, recurs after "keloid" excision', test: 'Incisional / punch biopsy with CD34 staining' },
    { id: 'scc', label: 'Squamous cell carcinoma (incl. Marjolin ulcer in an old burn scar)', clue: 'ulceration, bleeding, rolled edge, change in a long-standing scar', test: 'Edge biopsy for histology' },
    { id: 'cyst', label: 'Infected epidermoid cyst / abscess or sinus', clue: 'punctum, discharge, fluctuance, recurrent swelling within the scar', test: 'Examination; ultrasound; drain and culture' },
    { id: 'akn', label: 'Acne keloidalis nuchae', clue: 'papules and plaques at the nape after close shaving, with folliculitis', test: 'Clinical; treat the folliculitis' },
    { id: 'dermatofibroma', label: 'Dermatofibroma or other benign fibrous lesion', clue: 'small firm papule, dimple sign, no growth beyond a wound', test: 'Examination; excision biopsy if in doubt' },
  ],
  bundle: () => [
    { id: 'photo', label: 'Standard photograph with a ruler taken and filed (Scar Monitor)', why: 'the response is judged against it' },
    { id: 'tests_done', label: 'Pre-injection tests resulted and reviewed before the first injection', when: (a) => steroidInPlay(a) && !followUp(a) },
    { id: 'schedule', label: 'Injection dates given in writing (every 4–6 weeks)', when: steroidInPlay },
    { id: 'silicone', label: 'Silicone gel or sheet prescribed and its use shown' },
    { id: 'rt_slot', label: 'Radiotherapy slot confirmed within 72 hours of the excision date', when: (a) => plan(a) === P_EXC_RT, urgent: true },
    { id: 'earring', label: 'Pressure earring / clip ordered for after healing', when: (a) => excising(a) && site(a) === 'Earlobe' },
    { id: 'histology', label: 'Histology result seen', when: (a) => excising(a) || atypical(a).length > 0 },
  ],
};
