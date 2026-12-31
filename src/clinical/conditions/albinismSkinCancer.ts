/**
 * Skin cancer in a person with albinism.
 *
 * Built first from what the app holds — the clerking's albinism flag and its
 * skin cancer / melanoma differential rules (sun protection counselling,
 * excision with margins, node management by stage) and the AJCC 8th edition
 * staging engine — then completed from the BAD cSCC (2020), BCC (2021) and
 * actinic keratosis (2017) guidelines, NICE NG14, and published African
 * albinism skin-cancer programmes (Kilimanjaro / Tanzania model; Lekalakala
 * 2015; Kiprono 2014). Content confirmed by the owner 30 Dec 2026.
 */
import { ans, has, multi, n, note, num, sel, text } from '../templates/common';
import type { AgeProfile } from '../templates/paediatric';
import type { Answers, FlagRule, PlanRule, ScoreDef, TemplateSection } from '../templates/types';
import type { InfectionKind, PainSeverity } from '../prescribing/quickPacks';
import { highRisk, histology, stagingQuestions, tumourPlan, tumourResultSection, tumourStage } from './skinTumourShared';
import type { ConditionHandout, ConditionReviewDef, HandoutLang } from './types';
import { finishHandout, handoutT, HANDOUT_LANGS } from './handoutLanguages';
import { refer, UNIT } from './referralUnits';

export const ALB_ID = 'albinism_skin_cancer';
const RED = 'al_red', PT = 'al_pt', SKIN = 'al_skin', TUM = 'al_tumour', PLAN = 'al_plan';

const AL_EMERGENCY = ['Bleeding from a tumour', 'Fungating / infected tumour with fever', 'Severe anaemia (pale, breathless)', 'Tumour eroding the eye, ear or skull'];
const SUN = ['Wide-brimmed hat', 'Long sleeves / trousers', 'Sunscreen SPF 30+ daily', 'Avoids midday sun', 'Sunglasses'];

const list = (a: Answers, s: string, q: string): string[] => (Array.isArray(ans(a, s, q)) ? ans(a, s, q) : []).filter((x: string) => x !== 'None' && x !== 'None known');
const emergency = (a: Answers) => list(a, RED, 'emergency');
const em = (a: Answers, p: string) => emergency(a).some(e => e.startsWith(p));
const sun = (a: Answers) => list(a, PT, 'sun');
const social = (a: Answers) => list(a, PT, 'social');
const lesions = (a: Answers) => n(a, SKIN, 'count');
const risky = (a: Answers) => highRisk(a, TUM, { immunosuppressed: has(a, PT, 'hiv', 'Yes'), recurrent: (n(a, PT, 'previous') ?? 0) > 0 && has(a, SKIN, 'recurrence', 'Yes — at a treated site') }).length > 0;

/** Sun-protection gaps out of the five measures. */
export function sunGaps(a: Answers): string[] {
  const s = sun(a);
  return SUN.filter(x => !s.includes(x));
}

// ── sections ────────────────────────────────────────────────────────────

const sections = (age: AgeProfile): TemplateSection[] => [
  {
    id: RED, title: 'Red flags — check first',
    questions: [
      num('hr', 'Heart rate', '/min', { required: true }),
      num('sbp', 'Systolic blood pressure', 'mmHg', { required: true }),
      num('temp', 'Temperature', '°C'),
      num('hb', 'Haemoglobin', 'g/dL'),
      multi('emergency', 'Emergency findings', ['None', ...AL_EMERGENCY], { required: true, redFlags: AL_EMERGENCY }),
    ],
  },
  {
    id: PT, title: 'The person, sun exposure and protection',
    questions: [
      sel('outdoor', 'Outdoor work / schooling', ['Mostly indoors', 'Mixed', 'Mostly outdoors (farming, trading, hawking)'], { required: true }),
      multi('sun', 'Sun protection used now', ['None', ...SUN], { required: true }),
      sel('sunscreen_access', 'Can get sunscreen', ['Yes, regularly', 'Sometimes / cannot afford', 'Never had it']),
      num('previous', 'Skin cancers treated before', 'n', { required: true }),
      sel('hiv', 'HIV', ['Negative', 'Positive', 'Not known']),
      sel('vision', 'Vision', ['Low vision — aided (glasses / magnifiers)', 'Low vision — no aids', 'Not assessed'], { required: true }),
      multi('social', age.minor ? 'School and safety' : 'Work, safety and support', ['None', 'Stigma / discrimination', 'Fear for personal safety', 'Difficulty at school / work', 'No family support', 'Low mood']),
      text('allergies', 'Allergies', { required: true }),
    ],
  },
  {
    id: SKIN, title: 'Whole-skin examination',
    subtitle: 'Examine all the skin, including the scalp, ears, lips, back and legs. Photograph and number every suspicious lesion.',
    questions: [
      sel('full_exam', 'Whole skin examined', ['Yes', 'Partly'], { required: true }),
      num('count', 'Suspicious lesions (needing biopsy or treatment)', 'n', { required: true }),
      sel('ak', 'Actinic keratoses / sun damage', ['None', 'A few', 'Many (field change)'], { required: true }),
      multi('sites', 'Sites with lesions', ['Head and neck', 'Ears', 'Lips', 'Scalp', 'Trunk', 'Arms / hands', 'Legs']),
      sel('recurrence', 'Recurrence', ['No', 'Yes — at a treated site']),
      sel('lip', 'Lips', ['Normal', 'Actinic cheilitis (crusted, scaly)', 'Ulcer / lump']),
    ],
  },
  {
    id: TUM, title: 'The main tumour — histology and staging',
    questions: [
      sel('site', 'Site of the main tumour', ['Head and neck', 'Scalp', 'Ear', 'Lip', 'Trunk', 'Upper limb', 'Lower limb'], { required: true }),
      ...stagingQuestions(),
    ],
  },
  {
    id: PLAN, title: 'Plan',
    questions: [
      sel('next', 'Next step', ['Biopsy', 'Excision', 'Excision and reconstruction', 'Field treatment of keratoses', 'Radiotherapy referral', 'Palliative care', 'Review'], { required: true }),
      note('notes', 'Other plan'),
    ],
  },
];

// ── scores ───────────────────────────────────────────────────────────────

const scores = (): ScoreDef[] => [
  { id: 'ajcc', label: 'AJCC stage (main tumour)', reference: 'AJCC 8th edition (2018)',
    compute: (a) => { const s = tumourStage(a, TUM); return s === null || s.T === 'TX' ? null : { value: s.stageGroup === 'Not assignable' ? 'Not assignable' : `Stage ${s.stageGroup}`, band: s.formatted, tone: /III|IV/.test(s.stageGroup) ? 'danger' : 'warn', detail: s.caveats.join(' ') || undefined }; } },
  { id: 'sun', label: 'Sun protection', reference: 'Five measures: hat, covering clothes, sunscreen, midday shade, sunglasses',
    compute: (a) => { if (!ans(a, PT, 'sun')) return null; const g = sunGaps(a); return { value: `${5 - g.length} / 5`, band: g.length ? `missing: ${g.join(', ').toLowerCase()}` : 'all five in use', tone: g.length >= 3 ? 'danger' : g.length ? 'warn' : 'ok' }; } },
];

// ── alerts ───────────────────────────────────────────────────────────────

const flags = (): FlagRule[] => [
  { severity: 'urgent', text: 'Bleeding tumour — pressure, haemostatic dressing / suture; Hb, group and save', when: (a) => em(a, 'Bleeding') },
  { severity: 'urgent', text: 'Fungating tumour with fever — cultures, antibiotics, wound toilet; excision once stable', when: (a) => em(a, 'Fungating') },
  { severity: 'urgent', text: 'Tumour eroding the eye, ear or skull — urgent CT / MRI and MDT (orbit / skull base)', when: (a) => em(a, 'Tumour eroding') },
  { severity: 'warning', text: 'Several suspicious lesions — map, photograph and number each; biopsy or excise them in one planned sitting where possible', when: (a) => (lesions(a) ?? 0) >= 2 },
  { severity: 'warning', text: 'Field sun damage — treat the field (cryotherapy, 5-fluorouracil cream) as well as the tumours', when: (a) => has(a, SKIN, 'ak', 'Many (field change)') },
  { severity: 'warning', text: 'Poor sun protection — counsel today and provide sunscreen and a hat if at all possible', when: (a) => sunGaps(a).length >= 3 },
  { severity: 'warning', text: 'Fear for personal safety / discrimination — social work; protection services and albinism association contacts', when: (a) => social(a).some(s => /safety|Stigma/.test(s)) },
  { severity: 'warning', text: 'Low vision without aids — ophthalmology / low-vision services (magnifiers, large print, seating at school)', when: (a) => has(a, PT, 'vision', 'Low vision — no aids') },
  { severity: 'warning', text: 'Whole skin not examined — complete it; second primaries are common', when: (a) => has(a, SKIN, 'full_exam', 'Partly') },
  { severity: 'warning', text: 'Lip ulcer / lump — lip cSCC metastasises more often: biopsy and nodal assessment', when: (a) => has(a, SKIN, 'lip', 'Ulcer / lump') },
];

// ── plan ─────────────────────────────────────────────────────────────────

const plan = (age: AgeProfile): PlanRule[] => [
  ...tumourPlan(TUM, risky),
  { domain: 'Surgical / wound management', text: 'Field treatment of actinic keratoses: cryotherapy for few thick lesions; 5-fluorouracil 5% cream twice daily for 3–4 weeks (or imiquimod) for field change; biopsy any keratosis that is thick, tender or growing', why: 'BAD actinic keratosis 2017', when: (a) => !has(a, SKIN, 'ak', 'None') && !!ans(a, SKIN, 'ak') },
  { domain: 'Surgical / wound management', text: 'Actinic cheilitis: emollient lip balm with sunscreen; 5-FU / cryotherapy; vermilionectomy for severe or dysplastic change', when: (a) => has(a, SKIN, 'lip', 'Actinic cheilitis (crusted, scaly)') },
  { domain: 'Counselling, education and consent', priority: 'urgent', text: 'Sun protection every day: wide-brimmed hat, long sleeves and trousers, broad-spectrum sunscreen SPF 30+ (ideally 50) reapplied every 2 hours outdoors, shade between 10 am and 4 pm, sunglasses; indoor or shaded work where possible', why: 'Albinism skin-cancer programmes; BAD', when: () => true },
  { domain: 'Follow-up and safety-netting', text: 'Lifelong whole-skin checks every 3–6 months (sooner for any new or changing lesion); teach self / family skin checks with a mirror and photos', when: () => true },
  { referrals: refer(UNIT.ophthalmology), domain: 'Rehabilitation and function', text: 'Ophthalmology / low-vision review (refraction, magnifiers, tinted lenses); letter to the school or employer for reasonable adjustments', when: (a) => !has(a, PT, 'vision', 'Low vision — aided (glasses / magnifiers)') },
  { referrals: refer(UNIT.socialWork, UNIT.psychology), domain: 'Psychological and social care', text: 'Link with an albinism association for free sunscreen, hats and support; social work for safety concerns; psychological support for stigma or low mood', when: (a) => social(a).length > 0 || !has(a, PT, 'sunscreen_access', 'Yes, regularly') },
  { referrals: refer(UNIT.genetics), domain: 'Counselling, education and consent', text: 'Genetic counselling: albinism is usually autosomal recessive — each further child of the same parents has a 1 in 4 chance', when: () => !age.under13 },
  { domain: 'Comorbidity and metabolic optimisation', text: 'HIV test (opt-out) — immunosuppression makes skin cancers more aggressive', when: (a) => !has(a, PT, 'hiv', 'Negative') && !has(a, PT, 'hiv', 'Positive') },
  { domain: 'Comorbidity and metabolic optimisation', text: 'Vitamin D: dietary sources or a supplement, as strict sun avoidance lowers it', when: () => true },
];

// ── patient handout (plain words; English, Igbo, Pidgin) ───────────────────────────────

const SUN_WORDS: Record<string, string> = {
  'Wide-brimmed hat': 'a wide-brimmed hat',
  'Long sleeves / trousers': 'long sleeves and trousers',
  'Sunscreen SPF 30+ daily': 'sunscreen every day',
  'Avoids midday sun': 'staying out of the midday sun',
  Sunglasses: 'sunglasses',
};

export function albinismHandout(a: Answers, age: AgeProfile, lang: HandoutLang = 'en'): ConditionHandout | null {
  const h = histology(a, TUM);
  if (!h) return null;
  const T = handoutT(lang);
  const kid = age.under16;
  const gaps = ans(a, PT, 'sun') ? sunGaps(a) : [];
  const sections: ConditionHandout['sections'] = [];

  sections.push(tumourResultSection(a, TUM, risky(a), kid, lang));
  if (has(a, SKIN, 'ak', 'A few') || has(a, SKIN, 'ak', 'Many (field change)')) sections.push({ title: T('Sun-damaged skin'), lines: [
    'Rough, scaly patches are sun damage that can turn into cancer.',
    'They are treated by freezing or with a cream. Use the cream exactly as the clinic shows you.',
    'Show us any patch that gets thick, sore or keeps growing.',
  ].map(x => T(x)) });
  if (has(a, SKIN, 'lip', 'Actinic cheilitis (crusted, scaly)')) sections.push({ title: T('The lips'), lines: [T('Use a lip balm with sunscreen every day.')] });

  sections.push({ title: T('Protect the skin from the sun — every day'), lines: [
    T('Wear a wide-brimmed hat, long sleeves and trousers outdoors.'),
    T('Put sunscreen (SPF 30 or more — 50 is best) on all uncovered skin, including the ears and lips. Put it on again every 2 hours outdoors.'),
    T('Stay in the shade between 10 am and 4 pm.'),
    T('Wear sunglasses.'),
    T(kid ? 'Ask the school to let your child stay indoors or in the shade at break times.' : 'Work indoors or in the shade where you can.'),
    ...(gaps.length && gaps.length < 5 ? [T('Not yet using: {list} — please start.', { list: gaps.map(g => T(SUN_WORDS[g] || g)).join(', ') })] : []),
  ] });

  sections.push({ title: T('Check the skin'), lines: [
    kid ? 'Once a month, check your child\'s whole skin with a mirror, or ask a relative — take phone photos to compare.' : 'Once a month, check your whole skin with a mirror, or ask a relative — take phone photos to compare.',
    'Look for a new lump, a sore that does not heal, a rough patch that grows, or a pink spot that bleeds.',
    'Skin checks at the clinic every 3 to 6 months, for life — sooner for anything new or changing.',
  ].map(x => T(x)) });

  if (!has(a, PT, 'vision', 'Low vision — aided (glasses / magnifiers)')) sections.push({ title: T('Eyes and vision'), lines: [
    'See the eye clinic (low-vision service) for glasses, tinted lenses and magnifiers.',
    'We can write a letter to the school or employer about seating, large print and other help.',
  ].map(x => T(x)) });

  sections.push({ title: T('Health and support'), lines: [
    'Vitamin D: eat foods like eggs, oily fish and fortified milk — keeping out of the sun can lower it. Ask whether a supplement is needed.',
    'An albinism association can help with free sunscreen, hats and support. Ask us for contacts.',
    ...(list(a, PT, 'social').some(x => /safety|Stigma/.test(x)) ? ['If you are afraid for your safety, tell us — the social worker can help.'] : []),
    ...(!age.under13 ? ['Albinism runs in families: each further child of the same parents has a 1 in 4 chance of albinism.'] : []),
  ].map(x => T(x)) });

  sections.push({ title: T('Come back the same day if'), lines: [
    'A growth is bleeding and does not stop with firm pressure.',
    'A growth becomes smelly or weeping, with fever.',
    kid ? 'Your child looks very pale, weak or breathless.' : 'You feel very pale, weak or breathless.',
    'A growth near the eye or ear is getting bigger or painful.',
  ].map(x => T(x)) });
  return finishHandout({ title: T(kid ? 'Your child\'s skin: sun protection and skin checks' : 'Your skin: sun protection and skin checks'), sections }, lang);
}

const REFS = [
  'Keohane SG et al. BAD guidelines for cutaneous squamous cell carcinoma (2020)',
  'Nasr I et al. BAD guidelines for basal cell carcinoma (2021)',
  'de Berker D et al. BAD guidelines for actinic keratosis (2017)',
  'NICE NG14 Melanoma (2015, updated 2022)',
  'Lekalakala PT et al. Oculocutaneous albinism and squamous cell carcinoma of the skin of the head and neck in sub-Saharan Africa. J Skin Cancer 2015',
  'Kiprono SK et al. Histological review of skin cancers in African albinos: a 10-year retrospective review. BMC Cancer 2014',
  'Albinism flag and skin cancer differential rules in this app; AJCC 8th edition staging engine',
];

export const ALB_DEF: ConditionReviewDef = {
  id: ALB_ID,
  title: 'Skin cancer in albinism review',
  short: 'Albinism skin cancer',
  icon: '☀️',
  subtitle: 'Whole-skin check · AJCC 8th staging · field treatment · sun protection · vision and safety',
  description: 'Red flags, sun exposure and the five protection measures, a whole-skin examination (number of lesions, field damage, lips), the main tumour with AJCC stage — then margins, field treatment, lifelong skin checks, vision, social safety and genetic counselling.',
  sections,
  scores: () => scores(),
  flags: () => flags(),
  plan,
  confirmed: 'Content confirmed by the owner (30 Dec 2026). Suggestions only: the clinician examines, decides and signs.',
  references: REFS,
  counselling: ['What the skin cancer is and that more can appear', 'Sun protection every day (the five measures)', 'Treatment of the tumour and of sun-damaged skin', 'Skin checks every 3–6 months for life', 'Vision support', 'Safety and support groups'],
  diagnosis: (a) => {
    const h = histology(a, TUM);
    if (!h) return null;
    const s = tumourStage(a, TUM), site = String(ans(a, TUM, 'site') || '').toLowerCase();
    const parts = [`${h === 'Not yet biopsied' ? 'Suspected skin cancer (not yet biopsied)' : h}${site ? ` — ${site}` : ''}, in oculocutaneous albinism`];
    if (s && s.stageGroup !== 'Not assignable') parts.push(s.formatted);
    const c = lesions(a); if (c !== null && c > 1) parts.push(`${c} suspicious lesions`);
    if (has(a, SKIN, 'ak', 'Many (field change)')) parts.push('field actinic damage');
    return parts.join('; ');
  },
  infection: (a): InfectionKind | null => (em(a, 'Fungating') ? 'ssti_iv' : null),
  pain: (): PainSeverity | null => null,
  allergies: (a) => String(ans(a, PT, 'allergies') || ''),
  comorbidityText: (a) => (has(a, PT, 'hiv', 'Positive') ? 'HIV' : ''),
  nutrition: (a) => ({ stress: (lesions(a) ?? 0) >= 3 || risky(a) ? 'major_surgery' : 'minor_surgery' }),
  nilByMouth: (a) => has(a, 'nutrition', 'intake', 'Nil by mouth / tube fed'),
  bleedingRisk: (a) => em(a, 'Bleeding'),
  handout: (a, age, lang) => albinismHandout(a, age, lang),
  handoutLangs: HANDOUT_LANGS,
  differentials: () => [
    { id: 'scc', label: 'Cutaneous squamous cell carcinoma (most common in albinism)', clue: 'keratotic nodule or ulcer on sun-exposed skin, head and neck', test: 'Biopsy', mustExclude: true },
    { id: 'melanoma', label: 'Amelanotic melanoma', clue: 'pink / red nodule, fast growth, bleeding — melanoma in albinism is usually not pigmented', test: 'Excision biopsy (2 mm margin)', mustExclude: true },
    { id: 'bcc', label: 'Basal cell carcinoma', clue: 'pearly rolled edge, telangiectasia, slow growth', test: 'Biopsy' },
    { id: 'ka', label: 'Keratoacanthoma', clue: 'dome with central keratin plug, grew over weeks', test: 'Excise as for cSCC' },
    { id: 'ak', label: 'Actinic keratosis / Bowen\'s disease (pre-malignant)', clue: 'rough scaly patches, flat red plaque', test: 'Biopsy if thick, tender or growing' },
    { id: 'infection', label: 'Infection or chronic ulcer (tropical ulcer, fungal, burn)', clue: 'history of injury, pus, fast healing with treatment', test: 'Swab and biopsy of non-healing ulcers' },
  ],
  bundle: () => [
    { id: 'whole', label: 'Whole skin examined and lesions mapped' },
    { id: 'photos', label: 'Lesions photographed with a scale (consent)' },
    { id: 'nodes', label: 'Regional nodes examined' },
    { id: 'histo', label: 'Histology obtained before definitive surgery' },
    { id: 'sun', label: 'Sun-protection counselling given (written)' },
    { id: 'eyes', label: 'Vision addressed / ophthalmology' },
    { id: 'support', label: 'Albinism association / social support offered' },
  ],
};
