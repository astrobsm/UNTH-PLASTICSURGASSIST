/**
 * Histology, staging and margin questions shared by the scalp tumour and
 * albinism skin cancer reviews. Staging goes through the app's AJCC 8th
 * edition engine (services/oncology/stagingEngine.ts); margins follow the BAD
 * BCC (2021) and cSCC (2020) guidelines and NICE NG14 / BAD melanoma guidance.
 */
import { ans, has, n, num, sel } from '../templates/common';
import type { Answers, PlanRule, TemplateQuestion } from '../templates/types';
import { computeStage, type StageResult, type TumorFamily } from '../../services/oncology/stagingEngine';
import { refer, UNIT } from './referralUnits';
import { handoutT } from './handoutLanguages';
import type { HandoutLang } from './types';

export const HISTOLOGY = [
  'Not yet biopsied', 'Squamous cell carcinoma', 'Basal cell carcinoma', 'Melanoma', 'Dermatofibrosarcoma protuberans', 'Other sarcoma',
  'Merkel cell carcinoma', 'Adnexal tumour (cylindroma, porocarcinoma…)', 'Actinic keratosis / Bowen\'s (pre-malignant)', 'Benign (cyst, lipoma, pilomatrixoma)', 'Other',
];
export const NODES = ['None palpable', 'Single node up to 3 cm', 'Single node 3–6 cm', 'Several nodes, same side', 'Nodes on both sides / opposite side', 'Node over 6 cm', 'Matted / fixed / skin involved'];

/** The staging questions, to sit in a review's own tumour section. */
export const stagingQuestions = (): TemplateQuestion[] => [
  sel('histology', 'Histology', HISTOLOGY, { required: true }),
  sel('basis', 'Staging basis', ['Clinical', 'Pathological (after excision)'], { required: true }),
  num('size', 'Greatest diameter', 'cm', { required: true }),
  num('breslow', 'Breslow thickness', 'mm', { showIf: { q: 'histology', in: ['Melanoma'] } }),
  sel('ulceration', 'Ulceration', ['No', 'Yes']),
  sel('deep', 'Invasion beyond the fat or deeper than 6 mm', ['No', 'Yes', 'Not known'], { showIf: { q: 'histology', in: ['Squamous cell carcinoma', 'Basal cell carcinoma'] } }),
  sel('pni', 'Perineural invasion (numbness, pain, nerve palsy, or on histology)', ['No', 'Yes', 'Not known']),
  sel('bone', 'Bone', ['Not involved', 'Minor erosion', 'Cortical / marrow invasion', 'Skull base / through the skull'], { required: true, redFlags: ['Cortical / marrow invasion', 'Skull base / through the skull'] }),
  sel('nodes', 'Regional nodes', NODES, { required: true, redFlags: NODES.slice(1) }),
  sel('distant', 'Distant spread', ['None known', 'Suspected', 'Confirmed'], { required: true, redFlags: ['Suspected', 'Confirmed'] }),
  sel('margins', 'Excision margins', ['Not excised yet', 'Clear', 'Close', 'Involved'], { required: true, redFlags: ['Involved'] }),
];

const FAMILY: Record<string, TumorFamily> = {
  'Squamous cell carcinoma': 'cutaneous_scc', 'Basal cell carcinoma': 'cutaneous_bcc', Melanoma: 'cutaneous_melanoma',
  'Merkel cell carcinoma': 'merkel_cell', 'Dermatofibrosarcoma protuberans': 'soft_tissue_sarcoma', 'Other sarcoma': 'soft_tissue_sarcoma',
};

export const histology = (a: Answers, sec: string): string => String(ans(a, sec, 'histology') || '');

/** AJCC stage via the app's engine, or null when the histology has no AJCC staging here. */
export function tumourStage(a: Answers, sec: string): StageResult | null {
  const family = FAMILY[histology(a, sec)];
  if (!family) return null;
  const nodes = String(ans(a, sec, 'nodes') || 'None palpable');
  const nodeCount = nodes === 'None palpable' ? 0 : nodes.startsWith('Several') ? 2 : 1;
  const largest = nodes.includes('up to 3') ? 2 : nodes.includes('3–6') ? 4.5 : nodes.includes('over 6') ? 7 : nodeCount ? 2 : 0;
  const bone = String(ans(a, sec, 'bone') || '');
  return computeStage({
    family,
    basis: has(a, sec, 'basis', 'Pathological (after excision)') ? 'pathological' : 'clinical',
    sizeCm: n(a, sec, 'size'),
    breslowMm: n(a, sec, 'breslow'),
    ulceration: has(a, sec, 'ulceration', 'Yes'),
    deepInvasion: has(a, sec, 'deep', 'Yes'),
    perineuralInvasion: has(a, sec, 'pni', 'Yes'),
    boneErosionMinor: bone === 'Minor erosion',
    boneInvasionCortical: bone === 'Cortical / marrow invasion',
    skullBaseInvasion: bone.startsWith('Skull base'),
    invadesDeepStructures: bone !== '' && bone !== 'Not involved',
    nodesInvolved: nodeCount,
    nodesClinicallyDetected: nodeCount > 0,
    mattedNodes: nodes.startsWith('Matted'),
    extranodalExtension: nodes.startsWith('Matted'),
    largestNodeCm: largest || null,
    contralateralOrBilateralNodes: nodes.startsWith('Nodes on both'),
    distantMets: has(a, sec, 'distant', 'Confirmed'),
    sarcomaSite: 'head_neck',
    grade: 'GX',
    histologyAvailable: histology(a, sec) !== 'Not yet biopsied',
  });
}

/** High-risk features for cSCC / BCC (BAD 2020 / 2021) on the scalp and face. */
export function highRisk(a: Answers, sec: string, opts: { immunosuppressed?: boolean; recurrent?: boolean } = {}): string[] {
  const r: string[] = [];
  if ((n(a, sec, 'size') ?? 0) >= 2) r.push('2 cm or more');
  if (has(a, sec, 'deep', 'Yes')) r.push('deep invasion');
  if (has(a, sec, 'pni', 'Yes')) r.push('perineural invasion');
  if (!has(a, sec, 'bone', 'Not involved') && ans(a, sec, 'bone')) r.push('bone involvement');
  if (opts.immunosuppressed) r.push('immunosuppression');
  if (opts.recurrent) r.push('recurrent');
  return r;
}

/** Excision margin advice by histology (consultant to confirm per case). */
export function marginAdvice(a: Answers, sec: string, risky: boolean): string | null {
  const h = histology(a, sec);
  if (h === 'Squamous cell carcinoma') return risky ? 'cSCC, high risk: excise with at least 6 mm clinical margin (10 mm if very high risk), or Mohs where available' : 'cSCC, low risk: excise with at least 4 mm clinical margin';
  if (h === 'Basal cell carcinoma') return risky ? 'BCC, high risk: 5–10 mm margin or Mohs; avoid closure that hides residual tumour until margins are clear' : 'BCC, low risk: 4 mm clinical margin';
  if (h === 'Melanoma') {
    const b = n(a, sec, 'breslow');
    if (b === null) return 'Melanoma: excision biopsy with 2 mm margin first; wide local excision by Breslow thickness after';
    return `Melanoma (Breslow ${b} mm): wide local excision with ${b <= 1 ? '1 cm' : b <= 2 ? '1–2 cm' : '2 cm'} margin; discuss sentinel node biopsy${b > 0.8 ? ' (Breslow over 0.8 mm)' : ''}`;
  }
  if (h === 'Dermatofibrosarcoma protuberans') return 'DFSP: wide excision with 2–3 cm margin including the deep fascia / pericranium, or Mohs; delay reconstruction until margins are confirmed';
  if (h === 'Merkel cell carcinoma') return 'Merkel cell carcinoma: 1–2 cm margin, sentinel node biopsy and radiotherapy — skin cancer MDT';
  if (h === 'Not yet biopsied') return 'Biopsy first (punch or incisional from the most suspicious part) — never treat a suspected skin cancer without histology';
  return null;
}

/** Plan lines common to the two reviews. */
export const tumourPlan = (sec: string, risky: (a: Answers) => boolean): PlanRule[] => [
  { domain: 'Surgical / wound management', text: (a) => marginAdvice(a, sec, risky(a)) ?? '', why: 'BAD cSCC 2020; BAD BCC 2021; NICE NG14', when: (a) => marginAdvice(a, sec, risky(a)) !== null },
  { domain: 'Surgical / wound management', priority: 'urgent', text: 'Involved margins — re-excision (or radiotherapy if re-excision is not possible); discuss at the skin cancer MDT', when: (a) => has(a, sec, 'margins', 'Involved') },
  { domain: 'Surgical / wound management', text: 'Delay flap reconstruction until margins are confirmed clear (graft or dressing meanwhile) for high-risk tumours', when: (a) => risky(a) && has(a, sec, 'margins', 'Not excised yet') },
  { domain: 'Investigations', kind: 'investigation', text: 'Ultrasound of the regional nodes ± FNA; CT neck / chest when nodes are palpable or the tumour is high risk', when: (a) => !has(a, sec, 'nodes', 'None palpable') || risky(a) },
  { domain: 'Investigations', kind: 'investigation', text: 'CT chest / abdomen (or PET-CT where available) for distant spread', when: (a) => !has(a, sec, 'distant', 'None known') || (tumourStage(a, sec)?.stageGroup ?? '').startsWith('III') || (tumourStage(a, sec)?.stageGroup ?? '').startsWith('IV') },
  { referrals: refer(UNIT.radiotherapy), domain: 'Surgical / wound management', text: 'Neck / regional node dissection for confirmed nodal disease; adjuvant radiotherapy for extranodal extension, several nodes or close / involved margins (MDT)', when: (a) => !has(a, sec, 'nodes', 'None palpable') && !!ans(a, sec, 'nodes') },
  { domain: 'Counselling, education and consent', text: 'Skin cancer MDT discussion before definitive treatment of high-risk, recurrent or advanced tumours', when: (a) => risky(a) || has(a, sec, 'histology', 'Melanoma') || !has(a, sec, 'nodes', 'None palpable') },
];

// ── patient handout pieces (plain words, English) ────────────────────────

const HISTOLOGY_WORDS: Record<string, string> = {
  'Squamous cell carcinoma': 'a skin cancer called squamous cell carcinoma (SCC)',
  'Basal cell carcinoma': 'a skin cancer called basal cell carcinoma (BCC)',
  Melanoma: 'a skin cancer called melanoma',
  'Dermatofibrosarcoma protuberans': 'a rare skin cancer called dermatofibrosarcoma (DFSP)',
  'Other sarcoma': 'a rare cancer of the soft tissue (a sarcoma)',
  'Merkel cell carcinoma': 'a rare skin cancer called Merkel cell carcinoma',
  'Adnexal tumour (cylindroma, porocarcinoma…)': 'a growth of the sweat or hair glands of the skin',
  Other: 'a growth that the doctor will explain',
};

/**
 * The result and treatment section shared by the scalp tumour and albinism
 * skin cancer handouts, built only from the histology, margins and nodes.
 */
export function tumourResultSection(a: Answers, sec: string, risky: boolean, kid: boolean, lang: HandoutLang = 'en'): { title: string; lines: string[] } {
  const T = handoutT(lang);
  const h = histology(a, sec);
  const lines: string[] = [];
  if (h === 'Not yet biopsied') lines.push(
    'A small piece of the lump (a biopsy) is taken and tested in the laboratory.',
    'Come back for the result — the treatment depends on it.',
  );
  else if (h === 'Benign (cyst, lipoma, pilomatrixoma)') lines.push('The laboratory test shows it is NOT a cancer.');
  else if (h === 'Actinic keratosis / Bowen\'s (pre-malignant)') lines.push('The laboratory test shows sun damage that is not a cancer yet, but can turn into one — so it is treated.');
  else lines.push(T('The laboratory test shows {what}.', { what: T(HISTOLOGY_WORDS[h] || 'a skin growth') }));
  const margins = String(ans(a, sec, 'margins') || '');
  if (h !== 'Not yet biopsied' && h !== 'Benign (cyst, lipoma, pilomatrixoma)') {
    if (margins === 'Not excised yet') lines.push('It is removed with a rim of normal skin around it, so that all of it comes out.');
    if (margins === 'Clear') lines.push('The edges of what was removed are clear.');
    if (margins === 'Close') lines.push('The edges of what was removed are close to the growth. The doctors will explain whether more treatment is needed.');
    if (margins === 'Involved') lines.push('Some cells were left at the edge. A second operation (or radiotherapy) is needed to remove them.');
  }
  if (!has(a, sec, 'nodes', 'None palpable') && ans(a, sec, 'nodes')) lines.push('Lumps were felt in the glands (lymph nodes). Scans are needed, and the glands may need to be removed.');
  if (risky || h === 'Melanoma' || (!has(a, sec, 'nodes', 'None palpable') && ans(a, sec, 'nodes'))) lines.push(kid ? 'The skin cancer team will discuss your child\'s treatment together before it starts.' : 'The skin cancer team will discuss your treatment together before it starts.');
  // The histology line is already translated; T leaves a line it has no row for unchanged.
  return { title: T('The result and the treatment'), lines: lines.map(x => T(x)) };
}
