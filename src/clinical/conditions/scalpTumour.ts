/**
 * Scalp tumour review.
 *
 * Built first from the app's scalp tumour excision module (procedures.ts:
 * depth by layer, CT / MRI for bony invasion, the reconstruction options,
 * previous radiotherapy, neurosurgery, histology and alopecia follow-up) and
 * the AJCC 8th edition staging engine (services/oncology), then completed
 * from the BAD cSCC (2020) and BCC (2021) guidelines, NICE NG14 (melanoma) and
 * the Leedy (2005) scalp reconstruction algorithm. Awaiting consultant
 * sign-off.
 */
import { ans, has, multi, n, note, num, sel, text } from '../templates/common';
import type { AgeProfile } from '../templates/paediatric';
import type { Answers, FlagRule, PlanRule, ScoreDef, TemplateSection } from '../templates/types';
import type { InfectionKind, PainSeverity } from '../prescribing/quickPacks';
import { highRisk, histology, stagingQuestions, tumourPlan, tumourResultSection, tumourStage } from './skinTumourShared';
import type { ConditionHandout, ConditionReviewDef, HandoutLang } from './types';
import { finishHandout, handoutT, HANDOUT_LANGS } from './handoutLanguages';

export const SCALP_ID = 'scalp_tumour';
const RED = 'st_red', HX = 'st_hx', TUM = 'st_tumour', REC = 'st_recon';

const ST_EMERGENCY = [
  'Bleeding from the tumour', 'Infected / fungating with sepsis', 'Neurological signs (fits, weakness, confusion)', 'CSF leak or exposed brain / dura', 'Severe anaemia (pale, breathless)',
];
export const LAYERS = ['Skin / subcutis only', 'Galea', 'Periosteum / pericranium', 'Outer table of skull', 'Full-thickness skull / dura'];

const list = (a: Answers, s: string, q: string): string[] => (Array.isArray(ans(a, s, q)) ? ans(a, s, q) : []).filter((x: string) => x !== 'None' && x !== 'None known');
const emergency = (a: Answers) => list(a, RED, 'emergency');
const em = (a: Answers, p: string) => emergency(a).some(e => e.startsWith(p));
const layer = (a: Answers): string => String(ans(a, REC, 'layer') || '');
const deepLayer = (a: Answers) => ['Outer table of skull', 'Full-thickness skull / dura'].includes(layer(a)) || has(a, TUM, 'bone', 'Cortical / marrow invasion') || has(a, TUM, 'bone', 'Skull base / through the skull');
const risks = (a: Answers) => list(a, HX, 'risks');
const risky = (a: Answers) => highRisk(a, TUM, { immunosuppressed: risks(a).some(r => /HIV|Transplant|Immuno/.test(r)), recurrent: has(a, HX, 'recurrent', 'Yes') }).length > 0 || deepLayer(a);
const area = (a: Answers) => { const l = n(a, REC, 'defect_l'), w = n(a, REC, 'defect_w'); return l !== null && w !== null ? Math.round(l * w * 0.785 * 10) / 10 : null; };

/** Reconstruction ladder by defect size and depth (Leedy 2005), a suggestion only. */
export function scalpReconSuggestion(a: Answers): string | null {
  const l = n(a, REC, 'defect_l');
  if (l === null || !layer(a)) return null;
  const pericranium = !['Outer table of skull', 'Full-thickness skull / dura'].includes(layer(a)) && !has(a, REC, 'pericranium', 'Removed / bare bone');
  const rt = has(a, HX, 'prior_rt', 'Yes');
  if (layer(a) === 'Full-thickness skull / dura') return 'Cranioplasty (mesh / bone) with free flap cover (latissimus dorsi or ALT) — combined with neurosurgery';
  if (l < 3) return 'Primary closure (undermining in the subgaleal plane, galeal scoring)';
  if (l <= 6) return rt ? 'Rotation / transposition flap from well-vascularised scalp outside the radiotherapy field (or free flap)' : 'Rotation, transposition or advancement flap; skin graft on pericranium if flaps are not possible';
  if (l <= 10) return rt || !pericranium ? 'Large rotation flaps (Orticochea) or free flap; burr the outer table and graft if a flap is not possible' : 'Multiple rotation flaps (Orticochea) or skin graft on intact pericranium; tissue expansion later for alopecia';
  return 'Free flap (latissimus dorsi or ALT) ± skin graft; or skin graft on pericranium / burred outer table and later tissue expansion';
}

// ── sections ────────────────────────────────────────────────────────────

const sections = (): TemplateSection[] => [
  {
    id: RED, title: 'Red flags — check first',
    questions: [
      num('hr', 'Heart rate', '/min', { required: true }),
      num('sbp', 'Systolic blood pressure', 'mmHg', { required: true }),
      num('temp', 'Temperature', '°C'),
      num('hb', 'Haemoglobin', 'g/dL'),
      multi('emergency', 'Emergency findings', ['None', ...ST_EMERGENCY], { required: true, redFlags: ST_EMERGENCY }),
    ],
  },
  {
    id: HX, title: 'History and risk',
    questions: [
      num('duration', 'Duration', 'months', { required: true }),
      sel('growth', 'Growth', ['Slow', 'Rapid (weeks)', 'Static']),
      sel('recurrent', 'Recurrent after previous treatment', ['No', 'Yes'], { required: true }),
      multi('risks', 'Risk factors', ['None', 'Albinism', 'Chronic sun exposure / bald scalp', 'Burn scar / chronic ulcer (Marjolin)', 'Previous radiotherapy to the head', 'HIV', 'Transplant / immunosuppression', 'Xeroderma pigmentosum', 'Naevus sebaceous', 'Previous skin cancer']),
      sel('prior_rt', 'Previous radiotherapy to the scalp', ['No', 'Yes'], { required: true }),
      multi('symptoms', 'Symptoms', ['None', 'Pain', 'Numbness / tingling (? nerve)', 'Headache', 'Bleeding', 'Discharge / smell']),
      text('allergies', 'Allergies', { required: true }),
    ],
  },
  {
    id: TUM, title: 'The tumour — histology and staging',
    subtitle: 'Examine the whole scalp, face, ears and all neck / parotid / occipital nodes.',
    questions: [
      sel('site', 'Site', ['Vertex', 'Frontal / hairline', 'Temporal', 'Parietal', 'Occipital', 'Multiple sites'], { required: true }),
      ...stagingQuestions(),
    ],
  },
  {
    id: REC, title: 'Depth and reconstruction',
    questions: [
      sel('layer', 'Deepest layer involved', LAYERS, { required: true, redFlags: ['Outer table of skull', 'Full-thickness skull / dura'] }),
      sel('imaging', 'CT / MRI of skull and brain', ['Done — no bony invasion', 'Done — bony invasion', 'Not done', 'Not needed (small, mobile)'], { required: true }),
      num('defect_l', 'Expected defect — length', 'cm', { required: true }),
      num('defect_w', 'Expected defect — width', 'cm'),
      sel('pericranium', 'Pericranium after excision', ['Can be kept', 'Removed / bare bone', 'Not yet known']),
      sel('hair', 'Hair-bearing restoration important to the patient', ['Yes', 'No']),
      sel('recon', 'Planned reconstruction', ['Primary closure', 'Rotation / transposition flap(s)', 'Orticochea / multiple flaps', 'Skin graft on pericranium', 'Burr outer table and graft', 'Free flap', 'Tissue expansion (staged)', 'Dressing / staged after margins']),
      sel('neurosurgery', 'Neurosurgery', ['Not needed', 'Planned (combined case)']),
      note('notes', 'Other plan'),
    ],
  },
];

// ── scores ───────────────────────────────────────────────────────────────

const scores = (): ScoreDef[] => [
  { id: 'ajcc', label: 'AJCC stage', reference: 'AJCC 8th edition (2018), the app\'s staging engine',
    compute: (a) => { const s = tumourStage(a, TUM); return s === null || s.T === 'TX' ? null : { value: s.stageGroup === 'Not assignable' ? 'Not assignable' : `Stage ${s.stageGroup}`, band: s.formatted, tone: /III|IV/.test(s.stageGroup) ? 'danger' : 'warn', detail: s.caveats.join(' ') || undefined }; } },
  { id: 'scalp_recon', label: 'Reconstruction suggestion', reference: 'Leedy 2005 algorithm — surgeon decides',
    compute: (a) => { const s = scalpReconSuggestion(a); return s === null ? null : { value: s.split(/[;(]/)[0].trim(), band: s, tone: 'info' }; } },
];

// ── alerts ───────────────────────────────────────────────────────────────

const flags = (): FlagRule[] => [
  { severity: 'urgent', text: 'Bleeding tumour — pressure, haemostatic dressing / suture ligation; check Hb, group and save', when: (a) => em(a, 'Bleeding') },
  { severity: 'urgent', text: 'Fungating tumour with sepsis — cultures, IV antibiotics, wound toilet; plan excision once stable', when: (a) => em(a, 'Infected') },
  { severity: 'urgent', text: 'Neurological signs or exposed dura — urgent CT / MRI brain and neurosurgery', when: (a) => em(a, 'Neurological') || em(a, 'CSF leak') },
  { severity: 'warning', text: 'Skull involvement — CT (bone windows) and MRI; combined excision with neurosurgery', when: deepLayer },
  { severity: 'warning', text: 'Imaging not done for a fixed, large or recurrent tumour — CT skull ± MRI before excision', when: (a) => has(a, REC, 'imaging', 'Not done') && ((n(a, TUM, 'size') ?? 0) >= 3 || has(a, HX, 'recurrent', 'Yes') || !['Skin / subcutis only', ''].includes(layer(a))) },
  { severity: 'warning', text: 'Not yet biopsied — biopsy before definitive surgery', when: (a) => histology(a, TUM) === 'Not yet biopsied' },
  { severity: 'warning', text: 'Numbness, tingling or nerve palsy — possible perineural spread: MRI with contrast', when: (a) => list(a, HX, 'symptoms').some(s => s.startsWith('Numbness')) },
  { severity: 'warning', text: 'Chronic scar / ulcer origin (Marjolin) — aggressive cSCC: wide margins and nodal staging', when: (a) => risks(a).some(r => r.startsWith('Burn scar')) },
  { severity: 'warning', text: 'Previous radiotherapy — poor-quality irradiated scalp: flaps from outside the field or free flap', when: (a) => has(a, HX, 'prior_rt', 'Yes') },
  { severity: 'warning', text: 'Hb under 10 g/dL — correct before major excision; cross-match (scalp bleeds freely)', when: (a) => n(a, RED, 'hb') !== null && n(a, RED, 'hb')! < 10 },
];

// ── plan ─────────────────────────────────────────────────────────────────

const plan = (): PlanRule[] => [
  ...tumourPlan(TUM, risky),
  { domain: 'Investigations', kind: 'investigation', text: 'CT skull (bone windows) ± MRI brain to define depth before excision', when: (a) => has(a, REC, 'imaging', 'Not done') && !['Skin / subcutis only', 'Galea'].includes(layer(a)) },
  { domain: 'Investigations', kind: 'investigation', text: 'FBC, group and save / cross-match, clotting for a large excision', when: (a) => (n(a, REC, 'defect_l') ?? 0) >= 6 || deepLayer(a) },
  { domain: 'Surgical / wound management', text: (a) => `Reconstruction: ${scalpReconSuggestion(a)}`, why: 'Leedy 2005', when: (a) => scalpReconSuggestion(a) !== null },
  { domain: 'Surgical / wound management', text: 'After surgery: head up 30°, firm (not tight) head dressing, check for haematoma under the flap and graft take at day 5–7; drains for large flaps', when: () => true },
  { domain: 'Rehabilitation and function', text: 'Alopecia: tissue expansion or hair transplantation later; wigs / head cover meanwhile', when: (a) => has(a, REC, 'hair', 'Yes') },
  { domain: 'Counselling, education and consent', text: 'Sun protection: hat, shade, sunscreen to the scalp; monthly self-check of the scalp (ask a relative) and nodes', when: () => true },
  { domain: 'Follow-up and safety-netting', text: (a) => `Follow-up ${/III|IV/.test(tumourStage(a, TUM)?.stageGroup ?? '') || risky(a) ? 'every 3 months for 2 years, then 6-monthly to 5 years' : 'at 3 months, then 6–12-monthly'}: scar, scalp, nodes`, why: 'BAD 2020', when: () => true },
];

// ── patient handout (plain words; English, Igbo, Pidgin) ───────────────────────────────

export function scalpTumourHandout(a: Answers, age: AgeProfile, lang: HandoutLang = 'en'): ConditionHandout | null {
  const h = histology(a, TUM);
  if (!h) return null;
  const T = handoutT(lang);
  const kid = age.under16;
  const cancer = !['Benign (cyst, lipoma, pilomatrixoma)'].includes(h);
  const recon = String(ans(a, REC, 'recon') || '');
  const sections: ConditionHandout['sections'] = [];

  sections.push(tumourResultSection(a, TUM, risky(a), kid, lang));

  sections.push({ title: T('After the operation'), lines: [
    ...(recon === 'Skin graft on pericranium' || recon === 'Burr outer table and graft' ? ['The wound is covered with a thin layer of skin (a skin graft) taken from another part of the body.'] : []),
    ...(/flap/i.test(recon) ? ['The wound is closed by moving nearby scalp over it (a flap).'] : []),
    'Keep the head raised on pillows, also when sleeping, for the first days.',
    'Leave the head dressing on — it should be firm but not tight. Do not take it off yourself.',
    'The wound is checked at 5 to 7 days.',
    ...(has(a, REC, 'hair', 'Yes') ? ['Hair will not grow on the scar or a graft. Later, hair can be brought back by stretching the scalp (tissue expansion) or hair transplant. Meanwhile a wig, cap or head tie can cover it.'] : []),
  ].map(x => T(x)) });

  if (cancer) {
    sections.push({ title: T('Protect the scalp from the sun'), lines: [
      'Wear a hat outdoors, every day.',
      'Stay in the shade when the sun is strong.',
      'Put sunscreen on the scalp and any bald skin.',
    ].map(x => T(x)) });
    sections.push({ title: T('Check every month'), lines: [
      kid ? 'Once a month, check your child\'s whole scalp — ask a relative to look, or use a mirror and a phone photo.' : 'Once a month, check your whole scalp — ask a relative to look, or use a mirror and a phone photo.',
      'Feel the neck, behind the ears and the back of the head for new lumps.',
      'Come to the clinic within days (not months) for any new lump, sore that does not heal, or change in the scar.',
    ].map(x => T(x)) });
    const st = tumourStage(a, TUM)?.stageGroup ?? '';
    sections.push({ title: T('Your clinic visits'), lines: [T(/III|IV/.test(st) || risky(a)
      ? 'Every 3 months for 2 years, then every 6 months until 5 years.'
      : 'At 3 months, then every 6 to 12 months.')] });
  } else sections.push({ title: T('Your clinic visits'), lines: [T('Come back for the wound check and the laboratory result as booked.')] });

  sections.push({ title: T('Come back the same day if'), lines: [
    'Bleeding that does not stop with firm pressure.',
    'Swelling under the dressing or flap, or the pain getting much worse.',
    'Fever, pus or a bad smell from the wound.',
    'Clear fluid leaking from the wound.',
    'Fits, weakness, confusion or a bad headache — go to the emergency department now.',
  ].map(x => T(x)) });
  return finishHandout({ title: T(kid ? 'Your child\'s scalp lump: care and checks' : 'Your scalp lump: care and checks'), sections }, lang);
}

const REFS = [
  'Keohane SG et al. BAD guidelines for cutaneous squamous cell carcinoma (2020)',
  'Nasr I et al. BAD guidelines for basal cell carcinoma (2021)',
  'NICE NG14 Melanoma (2015, updated 2022)',
  'Leedy JE et al. Reconstruction of acquired scalp defects: an algorithmic approach. Plast Reconstr Surg 2005',
  'AJCC Cancer Staging Manual 8th edition (2018)',
  'Scalp tumour excision module and oncology staging engine in this app',
];

export const SCALP_DEF: ConditionReviewDef = {
  id: SCALP_ID,
  title: 'Scalp tumour review',
  short: 'Scalp tumour',
  icon: '🧑‍🦲',
  subtitle: 'AJCC 8th staging · BAD margins · depth by layer · Leedy reconstruction ladder',
  description: 'Red flags (bleeding, sepsis, neurological signs), history and risk factors, histology with AJCC stage and nodes, the deepest layer and imaging — then margins, node work-up, the reconstruction ladder by defect and depth, and follow-up.',
  sections: () => sections(),
  scores: () => scores(),
  flags: () => flags(),
  plan: () => plan(),
  confirmed: 'Content confirmed by the owner (30 Dec 2026). Suggestions only: the clinician examines, decides and signs.',
  references: REFS,
  counselling: ['What the tumour is (histology)', 'Why margins matter and may need a second operation', 'The reconstruction and hair loss', 'Neck / node checks', 'Sun protection and self-checks', 'Follow-up'],
  diagnosis: (a) => {
    const h = histology(a, TUM);
    if (!h) return null;
    const site = String(ans(a, TUM, 'site') || '').toLowerCase();
    const s = tumourStage(a, TUM);
    const parts = [`${h === 'Not yet biopsied' ? 'Scalp tumour (not yet biopsied)' : `${h} of the scalp`}${site ? ` — ${site}` : ''}${n(a, TUM, 'size') !== null ? `, ${n(a, TUM, 'size')} cm` : ''}`];
    if (s && s.stageGroup !== 'Not assignable') parts.push(s.formatted);
    if (layer(a) && layer(a) !== 'Skin / subcutis only') parts.push(`involving ${layer(a).toLowerCase()}`);
    if (has(a, HX, 'recurrent', 'Yes')) parts.push('recurrent');
    return parts.join('; ');
  },
  infection: (a): InfectionKind | null => (em(a, 'Infected') ? 'ssti_iv' : null),
  pain: (a): PainSeverity | null => (list(a, HX, 'symptoms').includes('Pain') ? 'moderate' : null),
  allergies: (a) => String(ans(a, HX, 'allergies') || ''),
  comorbidityText: (a) => risks(a).filter(r => ['HIV', 'Albinism'].includes(r)).join(' ').toLowerCase(),
  nutrition: (a) => ({
    stress: deepLayer(a) || (n(a, REC, 'defect_l') ?? 0) > 6 ? 'major_surgery' : 'minor_surgery',
    ...(area(a) !== null ? { woundAreaCm2: area(a) } : {}),
  }),
  nilByMouth: (a) => has(a, 'nutrition', 'intake', 'Nil by mouth / tube fed'),
  bleedingRisk: (a) => em(a, 'Bleeding'),
  handout: (a, age, lang) => scalpTumourHandout(a, age, lang),
  handoutLangs: HANDOUT_LANGS,
  differentials: () => [
    { id: 'cyst', label: 'Benign lesion (pilar / epidermoid cyst, lipoma, pilomatrixoma, cylindroma)', clue: 'slow, smooth, mobile, no ulceration', test: 'Examination; excision with histology' },
    { id: 'scc_bcc', label: 'Keratinocyte cancer (cSCC / BCC)', clue: 'ulcer, rolled edge, crust, sun-damaged bald scalp', test: 'Biopsy', mustExclude: true },
    { id: 'melanoma', label: 'Melanoma (including amelanotic)', clue: 'pigmented or pink nodule, change, bleeding', test: 'Excision biopsy (2 mm margin)', mustExclude: true },
    { id: 'dfsp', label: 'Dermatofibrosarcoma / angiosarcoma', clue: 'firm plaque with nodules; bruise-like spreading patch in the elderly (angiosarcoma)', test: 'Deep incisional biopsy' },
    { id: 'mets', label: 'Metastasis to the scalp / skull', clue: 'known cancer (breast, lung, kidney, thyroid), rapid growth, bony lump', test: 'Biopsy; CT; search for the primary' },
    { id: 'intracranial', label: 'Intracranial extension (meningioma, encephalocele, dermoid with tract)', clue: 'midline, pulsatile, child, bony defect', test: 'CT / MRI before any biopsy', mustExclude: true },
  ],
  bundle: () => [
    { id: 'nodes', label: 'Neck, parotid and occipital nodes examined' },
    { id: 'skin', label: 'Whole scalp, face and ears examined for other lesions' },
    { id: 'photos', label: 'Lesion photographed with a scale (consent)' },
    { id: 'histo', label: 'Histology obtained before definitive surgery' },
    { id: 'imaging', label: 'Imaging reviewed (or decided not needed)' },
    { id: 'mdt', label: 'Skin cancer MDT', when: risky },
  ],
};
