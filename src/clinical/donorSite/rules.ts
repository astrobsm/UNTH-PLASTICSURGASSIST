/**
 * Split-skin graft donor site that will not heal, or heals and breaks down
 * again — the rules behind the donor site condition review
 * (src/clinical/conditions/donorSite.ts).
 *
 * Source: the owner's brief (sections 5 and 6, 31 Dec 2026) and the
 * references in DONOR_SITE_REFS. Every threshold comes from the ONE table in
 * api/_lib/graftAnalysis.js (DONOR_SITE_THRESHOLDS) — no second table here.
 *
 * Evidence labels follow src/clinical/scdUlcer/rules.ts:
 *   [Donor]     evidence from donor sites
 *   [General]   borrowed from other wounds or general guidelines
 *   [Judgement] expert opinion or the owner's brief
 *
 * DRAFT: awaiting consultant approval. The differential is a transparent
 * table of findings for and against each cause — never a percentage and
 * never a single diagnosis. No tissue percentage is computed from a
 * photograph and nothing is diagnosed from one.
 */
import { DONOR_SITE_THRESHOLDS } from '../../../api/_lib/graftAnalysis.js';

export type Basis = '[Donor]' | '[General]' | '[Judgement]';
export const BASIS_TAGS: Basis[] = ['[Donor]', '[General]', '[Judgement]'];
export const DONOR_BASIS_LEGEND = '[Donor] evidence from donor sites · [General] borrowed from other wounds · [Judgement] expert opinion or the owner\'s brief';
export const DONOR_DRAFT = 'Draft: awaiting consultant approval';

export const T = DONOR_SITE_THRESHOLDS as unknown as Record<'nonHealingDay' | 'cyclingBreakdowns' | 'biopsyOpenWeeks' | 'mdtOpenWeeks' | 'preventionAge' | 'expectedHealingDay' | 'durableConfirmDaysApart', { value: number; basis: string }>;

// ── What the review records ─────────────────────────────────────────────

/** Section A: stop and escalate the same day (the lump: urgent biopsy). */
export const RED_FLAGS = {
  spreading: 'Spreading redness, warmth or swelling (on dark skin: warmth, induration, pain or colour change — not redness alone)',
  systemic: 'Fever, fast heart rate, low blood pressure or confusion',
  crepitus: 'Crepitus, or pain out of proportion to the wound',
  necrosis: 'Rapid deepening or necrosis',
  blisters: 'Widespread blisters, or mouth, eye or genital erosions',
  bleeding: 'Heavy bleeding',
  lump: 'A growing lump, or a raised or rolled edge',
} as const;
export type RedFlagId = keyof typeof RED_FLAGS;

/** Section C: the pattern of the present lesion — this decides the pathway. */
export const PATTERNS = {
  never_closed: 'Never closed since the harvest',
  blister: 'Closed, then blisters (tense, flaccid or blood-filled)',
  peel: 'Closed, then peels off in sheets with friction or dressing removal',
  pustule: 'Crusts, pustules or "lakes of pus" on thin skin',
  hypergranulation: 'Raised, moist, red overgrown granulation',
  ring: 'Ring-shaped or spreading scaly edge',
  pg_edge: 'Punched-out, undermined or violaceous (purple) edge',
  contact: 'Itchy weeping area matching the shape of a dressing or adhesive',
  nodule: 'Nodule or rolled edge',
} as const;
export type PatternId = keyof typeof PATTERNS;

/** The five exclusions the topical steroid waits for. */
export const EXCLUSIONS = {
  infection: 'Bacterial infection',
  mycobacterial: 'Mycobacterial infection (TB, atypical, Buruli)',
  fungal: 'Fungal infection (candida, tinea)',
  herpes: 'Herpes',
  malignancy: 'Malignancy (SCC, keratoacanthoma)',
} as const;
export type ExclusionId = keyof typeof EXCLUSIONS;
export type ExclusionState = 'excluded' | 'suspected' | 'not_assessed';

/** Plain findings, mapped from the review's answers by the condition def. */
export interface DonorFindings {
  /** Days since the harvest. */
  day: number | null;
  /** Weeks the present open area has been open. */
  openWeeks: number | null;
  /** Breakdowns after closure (photographs + history). */
  breakdowns: number | null;
  patterns: PatternId[];
  redFlags: RedFlagId[];
  firstReview: boolean;
  /** Spread beyond the donor rectangle. */
  beyondDonor: boolean | null;
  /** Lesions elsewhere on the skin. */
  elsewhere: boolean;
  mucosal: boolean;
  /** Local signs of infection (IWII local signs, purulent or offensive). */
  infectionSigns: boolean;
  spreadingOrSystemic: boolean;
  /** No change or larger since the last review. */
  stall: boolean;
  exudateHeavy: boolean;
  offensive: boolean;
  friable: boolean;
  lowerLimb: boolean;
  oedema: boolean;
  pulsesReduced: boolean;
  abpi: number | null;
  vascularDisease: boolean;
  weightBearingOrJoint: boolean;
  nikolskyPositive: boolean;
  itch: number | null;
  fatOrDeepDermisSeen: boolean;
  repeatHarvest: boolean;
  thinSkin: boolean;
  ageYears: number | null;
  diabetes: boolean;
  anaemia: boolean;
  sickleCell: boolean;
  malnutrition: boolean;
  organDisease: boolean;
  hivPositive: boolean;
  smoking: boolean;
  steroidsOrImmunosuppressed: boolean;
  gliptin: boolean;
  retinoid: boolean;
  autoimmuneHistory: boolean;
  /** Hydrogen peroxide, undiluted antiseptic, neomycin, dry gauze or honey in use. */
  irritants: string[];
  strippingRemoval: boolean;
  scratching: boolean;
  bizarreEdges: boolean;
  accessProblem: boolean;
  missedDressings: boolean;
  /** Tier 1 values already known. */
  have: { fbc: boolean; glucose: boolean; hba1c: boolean; eucr: boolean; lft: boolean; crp: boolean; genotype: boolean; hiv: boolean; photo: boolean };
  exclusions: Record<ExclusionId, ExclusionState>;
  dif: 'not_done' | 'pending' | 'negative' | 'positive';
  /** Topical steroid stop and review dates (YYYY-MM-DD or free text). */
  steroidStop: string;
  steroidReview: string;
}

export const has = (f: DonorFindings, ...p: PatternId[]) => p.some(x => f.patterns.includes(x));

// ── A. Red flags ────────────────────────────────────────────────────────

export interface Escalation { id: RedFlagId; text: string; urgency: 'same_day' | 'urgent_biopsy'; tag: Basis }
export function escalations(f: DonorFindings): Escalation[] {
  return f.redFlags.map(id => id === 'lump'
    ? { id, text: 'Growing lump or raised / rolled edge: URGENT biopsy — exclude squamous cell carcinoma (it can appear within weeks to months of the harvest)', urgency: 'urgent_biopsy' as const, tag: '[Donor]' as Basis }
    : { id, text: `${RED_FLAGS[id]}: stop and escalate — same-day senior review`, urgency: 'same_day' as const, tag: '[Judgement]' as Basis });
}

// ── 6.1 Differential: a transparent rules table ─────────────────────────

export interface DifferentialRow {
  id: string;
  group: string;
  causes: string;
  supporting: string[];
  against: string[];
  missing: string[];
  nextTest: string;
  /** A safety caution that goes with the group (e.g. no debridement). */
  caution?: string;
  tag: Basis;
}

export function differential(f: DonorFindings): DifferentialRow[] {
  const closedThenBroke = has(f, 'blister', 'peel') || (f.breakdowns ?? 0) >= 1;
  const rows: DifferentialRow[] = [];
  const add = (r: DifferentialRow) => rows.push(r);

  // Fragile new epithelium — first to consider for closed-peeled-closed.
  add({
    id: 'fragile', group: 'Fragile new epithelium',
    causes: 'Delayed blistering from a poorly formed basement membrane; repeated friction or shear; dressing stripping',
    supporting: [
      ...(has(f, 'blister') ? ['Blisters after closure'] : []),
      ...(has(f, 'peel') ? ['Peels off in sheets with friction or dressing removal'] : []),
      ...(f.beyondDonor === false ? ['Confined to the donor site'] : []),
      ...((f.breakdowns ?? 0) >= 1 ? [`Heals and breaks down again (${f.breakdowns} breakdown${f.breakdowns === 1 ? '' : 's'})`] : []),
      ...(f.strippingRemoval ? ['Painful or skin-stripping dressing removal'] : []),
    ],
    against: [
      ...(f.beyondDonor ? ['Spreads beyond the donor site'] : []),
      ...(f.mucosal ? ['Mouth, eye or genital lesions'] : []),
      ...(f.dif === 'positive' ? ['Immunofluorescence positive'] : []),
      ...(has(f, 'never_closed') && !closedThenBroke ? ['Never closed (this pattern needs closure first)'] : []),
    ],
    missing: [
      ...(f.beyondDonor === null ? ['Confined to the donor rectangle or beyond?'] : []),
      ...(f.dif === 'not_done' ? ['Immunofluorescence (to exclude immune causes)'] : f.dif === 'pending' ? ['Immunofluorescence result'] : []),
    ],
    nextTest: 'Biopsy for H&E and PAS, plus perilesional immunofluorescence to exclude immune causes',
    tag: '[Donor]',
  });

  add({
    id: 'inflammatory', group: 'Inflammatory',
    causes: 'Hypergranulation; erosive pustular dermatosis; irritant or allergic contact dermatitis; pyoderma gangrenosum; bullous lichen planus',
    supporting: [
      ...(has(f, 'hypergranulation') ? ['Overgrown granulation'] : []),
      ...(has(f, 'pustule') ? ['Crusts and pustules (sterile pustules suggest erosive pustular dermatosis)'] : []),
      ...(has(f, 'contact') ? ['Rash in the shape of a product or adhesive'] : []),
      ...(has(f, 'pg_edge') ? ['Violaceous, undermined, painful edge'] : []),
      ...(f.irritants.length ? [`Irritant products: ${f.irritants.join(', ')}`] : []),
      ...(f.autoimmuneHistory ? ['Previous inflammatory or autoimmune skin disease'] : []),
    ],
    against: [
      ...(!has(f, 'hypergranulation', 'pustule', 'contact', 'pg_edge') ? ['None of the inflammatory patterns recorded'] : []),
    ],
    missing: [
      ...(has(f, 'pustule', 'hypergranulation', 'pg_edge') ? ['Swab result', 'Biopsy result'] : []),
      ...(has(f, 'contact') ? ['Patch test'] : []),
    ],
    nextTest: 'Swab and biopsy; patch test if allergy is suspected',
    caution: has(f, 'pg_edge') ? 'Pyoderma gangrenosum suspected: NO debridement (pathergy)' : undefined,
    tag: '[Donor]',
  });

  add({
    id: 'autoimmune', group: 'Autoimmune blistering',
    causes: 'Bullous pemphigoid; epidermolysis bullosa acquisita; pemphigus',
    supporting: [
      ...(has(f, 'blister') ? ['Tense or flaccid blisters'] : []),
      ...((f.itch ?? 0) > 0 ? ['Itch'] : []),
      ...(f.elsewhere ? ['Lesions elsewhere on the skin'] : []),
      ...(f.mucosal ? ['Mucosal disease'] : []),
      ...(f.gliptin ? ['Takes a gliptin (DPP-4 inhibitor)'] : []),
      ...(f.nikolskyPositive ? ['Positive shear (Nikolsky) test'] : []),
      ...(f.dif === 'positive' ? ['Immunofluorescence positive'] : []),
    ],
    against: [
      ...(f.beyondDonor === false && !f.elsewhere && !f.mucosal ? ['Confined to the donor site, no mucosal lesions'] : []),
      ...(f.dif === 'negative' ? ['Immunofluorescence negative'] : []),
    ],
    missing: [
      ...(f.dif === 'not_done' ? ['Perilesional immunofluorescence'] : f.dif === 'pending' ? ['Immunofluorescence result'] : []),
    ],
    nextTest: 'Perilesional direct immunofluorescence; dermatology',
    tag: '[Donor]',
  });

  add({
    id: 'infection', group: 'Infection',
    causes: 'S. aureus including MRSA, streptococci, Pseudomonas, biofilm; candida or tinea; herpes; atypical or TB mycobacteria; Buruli ulcer',
    supporting: [
      ...(f.infectionSigns ? ['Local signs of infection'] : []),
      ...(f.exudateHeavy ? ['Moderate or heavy exudate'] : []),
      ...(f.offensive ? ['Offensive smell'] : []),
      ...(f.friable ? ['Friable bed'] : []),
      ...(f.stall ? ['Sudden stall'] : []),
      ...(has(f, 'ring') ? ['Ring-shaped scale (fungal)'] : []),
      ...(has(f, 'pg_edge') ? ['Undermined edge (mycobacteria, Buruli)'] : []),
      ...(has(f, 'pustule') ? ['Pustules'] : []),
    ],
    against: [
      ...(!f.infectionSigns && !f.exudateHeavy && !f.offensive && !f.friable ? ['No local signs, exudate, smell or friable bed'] : []),
      ...(f.exclusions.infection === 'excluded' ? ['Bacterial infection recorded as excluded'] : []),
    ],
    missing: [
      ...(f.exclusions.infection === 'not_assessed' ? ['Swab after cleaning'] : []),
      ...(has(f, 'ring') && f.exclusions.fungal === 'not_assessed' ? ['KOH scraping'] : []),
      ...(f.exclusions.mycobacterial === 'not_assessed' && ((f.openWeeks ?? 0) >= T.biopsyOpenWeeks.value || has(f, 'pg_edge')) ? ['Tissue culture, AFB and PCR'] : []),
    ],
    nextTest: 'Swab after cleaning; KOH scraping; tissue culture, AFB and PCR when chronic or atypical',
    tag: '[General]',
  });

  add({
    id: 'harvest', group: 'Harvest related',
    causes: 'Harvested too deep; repeated harvest; few skin appendages; thin, aged or steroid-damaged skin; a poor site',
    supporting: [
      ...(has(f, 'never_closed') ? ['Never closed, or slow from the start'] : []),
      ...(f.fatOrDeepDermisSeen ? ['Fat or deep dermis seen'] : []),
      ...(f.repeatHarvest ? ['Harvested from this site before'] : []),
      ...(f.thinSkin ? ['Thin, aged or steroid-damaged skin'] : []),
    ],
    against: [
      ...(closedThenBroke && !has(f, 'never_closed') ? ['Closed first, then broke down'] : []),
    ],
    missing: ['Operation note: thickness setting, dermatome'],
    nextTest: 'Read the operation note; assess for regrafting',
    tag: '[Donor]',
  });

  add({
    id: 'perfusion', group: 'Perfusion and mechanical',
    causes: 'Arterial or venous disease, oedema, pressure, joint movement, tight clothing',
    supporting: [
      ...(f.lowerLimb ? ['Lower-limb donor site'] : []),
      ...(f.oedema ? ['Oedema'] : []),
      ...(f.vascularDisease ? ['Arterial, venous or lymphatic disease'] : []),
      ...(f.pulsesReduced ? ['Reduced or absent pulses'] : []),
      ...(f.weightBearingOrJoint ? ['Weight-bearing, pressure, joint movement or tight clothing'] : []),
    ],
    against: [
      ...(!f.lowerLimb && !f.oedema && !f.vascularDisease ? ['Not on the lower limb, no oedema, no vascular disease'] : []),
    ],
    missing: [
      ...(f.lowerLimb && f.abpi == null ? ['ABPI'] : []),
    ],
    nextTest: 'Pulses, ABPI, duplex',
    tag: '[General]',
  });

  const systemic = [
    ...(f.diabetes ? ['Diabetes'] : []), ...(f.anaemia ? ['Anaemia'] : []), ...(f.sickleCell ? ['Sickle cell disease'] : []),
    ...(f.malnutrition ? ['Malnutrition or weight loss'] : []), ...(f.organDisease ? ['Renal, liver or heart disease'] : []),
    ...(f.hivPositive ? ['HIV'] : []), ...(f.steroidsOrImmunosuppressed ? ['Steroids, chemotherapy or other immunosuppressants'] : []),
    ...(f.smoking ? ['Smoking'] : []),
  ];
  add({
    id: 'systemic', group: 'Systemic',
    causes: 'Diabetes, anaemia, sickle cell disease, malnutrition, low zinc or vitamin C, renal / liver / heart failure, HIV, medicines, smoking',
    supporting: systemic,
    against: systemic.length ? [] : ['No systemic factor recorded'],
    missing: tier1(f).filter(t => t.id !== 'photo' && t.id !== 'swab').map(t => t.test),
    nextTest: 'The tiered tests (tier 1 now; zinc and vitamin C at tier 2)',
    tag: '[General]',
  });

  add({
    id: 'malignancy', group: 'Malignancy',
    causes: 'Squamous cell carcinoma, keratoacanthoma — may appear within weeks to months of the harvest',
    supporting: [
      ...(has(f, 'nodule') ? ['Nodule or rolled edge'] : []),
      ...(f.redFlags.includes('lump') ? ['Growing lump'] : []),
    ],
    against: [
      ...(f.exclusions.malignancy === 'excluded' ? ['Malignancy recorded as excluded (histology)'] : []),
    ],
    missing: [
      ...(f.exclusions.malignancy === 'not_assessed' && (has(f, 'nodule') || f.redFlags.includes('lump')) ? ['Histology'] : []),
    ],
    nextTest: has(f, 'nodule') || f.redFlags.includes('lump') ? 'URGENT biopsy' : 'Biopsy if a nodule, rolled edge, rapid growth, pain or bleeding appears',
    tag: '[Donor]',
  });

  add({
    id: 'behavioural', group: 'Behavioural and access',
    causes: 'Scratching, missed dressings, harmful topical substances, cost, self-inflicted injury',
    supporting: [
      ...(f.scratching ? ['Scratching before a breakdown'] : []),
      ...(f.bizarreEdges ? ['Straight or bizarre edges'] : []),
      ...(f.missedDressings ? ['Missed dressings'] : []),
      ...(f.accessProblem ? ['Cost of or access to dressings'] : []),
      ...(f.irritants.length ? ['Harmful topical substances'] : []),
    ],
    against: [],
    missing: [],
    nextTest: 'A private, non-judgemental discussion',
    tag: '[Judgement]',
  });

  // Fragile epithelium first for closed-then-broke; otherwise keep the brief's order.
  return rows;
}

// ── 6.2 Investigations by tier [Judgement unless local policy says otherwise] ──

export interface TierTest { id: string; test: string; why: string; tag: Basis; urgent?: boolean }

const HBA1C_CAVEAT = 'HbA1c can mislead in sickle cell disease, anaemia or after a recent transfusion';

/** Tier 1 at the first review (and while not yet done). */
export function tier1(f: DonorFindings): TierTest[] {
  const out: TierTest[] = [];
  const due = (got: boolean) => f.firstReview || !got;
  if (due(f.have.fbc)) out.push({ id: 'fbc', test: 'Full blood count', why: 'Tier 1', tag: '[Judgement]' });
  if (due(f.have.glucose && f.have.hba1c)) out.push({ id: 'glucose', test: `Blood glucose and HbA1c (${HBA1C_CAVEAT})`, why: 'Tier 1', tag: '[Judgement]' });
  if (due(f.have.eucr)) out.push({ id: 'eucr', test: 'Urea, electrolytes and creatinine', why: 'Tier 1', tag: '[Judgement]' });
  if (due(f.have.lft && f.have.crp)) out.push({ id: 'lft', test: 'Liver function tests with albumin, and CRP (read albumin and CRP together)', why: 'Tier 1', tag: '[Judgement]' });
  if (!f.have.genotype) out.push({ id: 'genotype', test: 'Haemoglobin genotype (not known)', why: 'Tier 1', tag: '[Judgement]' });
  if (!f.have.hiv) out.push({ id: 'hiv', test: 'HIV test offered, with consent', why: 'Tier 1', tag: '[Judgement]' });
  if (f.infectionSigns || f.spreadingOrSystemic || f.stall) out.push({ id: 'swab', test: 'Wound swab after cleaning', why: 'Tier 1: signs of infection or an unexplained stall (no routine swab)', tag: '[General]' });
  if (due(f.have.photo)) out.push({ id: 'photo', test: 'Calibrated photograph (scale in view)', why: 'Tier 1', tag: '[Judgement]' });
  return out;
}

/** Tier 2: day 28 or later, or any breakdown after closure. */
export function tier2Due(f: DonorFindings): boolean {
  return (f.day ?? 0) >= T.nonHealingDay.value || (f.breakdowns ?? 0) >= 1 || has(f, 'blister', 'peel');
}
export function tier2(f: DonorFindings): TierTest[] {
  if (!tier2Due(f)) return [];
  return [
    ...(has(f, 'ring') ? [{ id: 'koh', test: 'KOH skin scraping (scaly or ring-shaped edge)', why: 'Tier 2', tag: '[General]' as Basis }] : []),
    { id: 'micro', test: 'Serum zinc and vitamin C, if available', why: 'Tier 2', tag: '[Judgement]' },
    ...(f.lowerLimb ? [{ id: 'vascular', test: 'Vascular studies: pulses, ABPI, arterial and venous duplex (lower-limb site)', why: 'Tier 2', tag: '[General]' as Basis }] : []),
    { id: 'meds', test: 'Medicine review (steroids, immunosuppressants, gliptins, retinoids, new products)', why: 'Tier 2', tag: '[Judgement]' },
  ];
}

/** Tier 3 biopsy: why it is due now, or [] when it is not. */
export function biopsyReasons(f: DonorFindings): string[] {
  const r: string[] = [];
  if ((f.openWeeks ?? 0) >= T.biopsyOpenWeeks.value) r.push(`open ${f.openWeeks} weeks (${T.biopsyOpenWeeks.value} or more)`);
  if ((f.breakdowns ?? 0) >= T.cyclingBreakdowns.value) r.push(`${f.breakdowns} breakdowns (${T.cyclingBreakdowns.value} or more)`);
  if (has(f, 'blister')) r.push('blisters');
  if (has(f, 'pustule')) r.push('pustules');
  if (has(f, 'nodule')) r.push('nodule or rolled edge');
  if (has(f, 'pg_edge')) r.push('atypical edge');
  if (f.redFlags.includes('lump') && !has(f, 'nodule')) r.push('growing lump');
  return r;
}
/** Malignancy is suspected: the biopsy is URGENT, at any day after the harvest. */
export const urgentBiopsy = (f: DonorFindings) => has(f, 'nodule') || f.redFlags.includes('lump');

/** Printed with the request form, one line per specimen. */
export const SPECIMEN_CHECKLIST = [
  '1) Lesion edge in FORMALIN: H&E, PAS and, if indicated, Gram, fungal and Ziehl-Neelsen stains',
  '2) Perilesional intact skin for direct immunofluorescence in MICHEL\'S MEDIUM or saline-soaked gauze — NEVER formalin (confirm transport with the lab)',
  '3) Sterile fresh tissue (no fixative) for bacterial, fungal and mycobacterial culture',
];

// ── 6.3 Safety gate for a topical corticosteroid ────────────────────────

export interface SteroidGate {
  /** The pattern is one a steroid treats (hypergranulation, erosive pustular dermatosis). */
  indicated: boolean;
  allowed: boolean;
  /** What is still missing, in plain words. */
  blockers: string[];
}

export function steroidGate(f: DonorFindings): SteroidGate {
  const indicated = has(f, 'hypergranulation', 'pustule');
  const blockers = (Object.keys(EXCLUSIONS) as ExclusionId[])
    .filter(k => f.exclusions[k] !== 'excluded')
    .map(k => `${EXCLUSIONS[k]} not recorded as excluded`);
  if (!f.steroidStop.trim()) blockers.push('No stop date');
  if (!f.steroidReview.trim()) blockers.push('No review date');
  return { indicated, allowed: indicated && blockers.length === 0, blockers };
}

export const STEROID_RISK = 'Risk: skin thinning (atrophy) of the new epithelium — use the shortest reviewed course';

// ── Step 2 and prevention ──────────────────────────────────────────────

export const step2Due = (f: DonorFindings) =>
  (f.openWeeks ?? 0) >= T.mdtOpenWeeks.value
  || ((f.day ?? 0) >= T.mdtOpenWeeks.value * 7 && (f.breakdowns ?? 0) >= T.cyclingBreakdowns.value);

/** Reasons to flag this patient for prevention at the next harvest. */
export function preventionFlags(f: DonorFindings): string[] {
  return [
    ...((f.ageYears ?? 0) >= T.preventionAge.value ? [`aged ${T.preventionAge.value} or over`] : []),
    ...(f.diabetes ? ['diabetes'] : []),
    ...(f.vascularDisease ? ['vascular disease'] : []),
    ...(f.organDisease ? ['renal, liver or heart disease'] : []),
    ...(f.steroidsOrImmunosuppressed ? ['long-term steroids or immunosuppression'] : []),
    ...(f.sickleCell ? ['sickle cell disease'] : []),
    ...(f.malnutrition ? ['poor nutrition'] : []),
  ];
}

/** Stated on screen with the ladder. */
export const LIMITS = [
  'The dressing trials concern FRESH donor sites, not chronic ones [Donor].',
  'Treatment of recurrent breakdown rests on case reports and small series [Donor].',
  'The time limits (day 28, 6 weeks, 8–12 weeks, 2 breakdowns) are judgement and need unit approval [Judgement].',
];

// ── References (section 11 of the brief; † = abstract only) ────────────

export interface DonorRef { cite: string; link: string; abstractOnly?: boolean; verified: boolean }
/** `verified`: the DOI was resolved to the named article on 31 Dec 2026; false = not yet checked (publisher blocked). */
export const DONOR_SITE_REFS: DonorRef[] = [
  { cite: 'Anolik R, et al. Delayed and recurring blisters in the donor graft site of a burn patient. Dermatol Online J 2010', link: 'doi:10.5070/d35171885m', abstractOnly: true, verified: true },
  { cite: 'Chetty BV, et al. Basement membrane and fibroblast aberration in blisters at the donor, graft and spontaneously healed sites in patients with burns. Arch Dermatol 1992', link: 'doi:10.1001/archderm.1992.01680120053003', abstractOnly: true, verified: true },
  { cite: 'Bergman R, et al. Delayed postburn blisters: an immunohistochemical and ultrastructural study. J Cutan Pathol 1997', link: 'doi:10.1111/j.1600-0560.1997.tb00818.x', abstractOnly: true, verified: true },
  { cite: 'Dhawan AK, et al. Delayed burn blister. Indian J Dermatol 2015', link: 'doi:10.4103/0019-5154.156470', verified: true },
  { cite: 'Bhargava S, et al. Erosive pustular dermatosis: delving into etiopathogenesis and management. Life 2022', link: 'doi:10.3390/life12122097', verified: true },
  { cite: 'Roche-Kubler B, et al. Erosive pustular dermatosis of the scalp and thigh associated with skin graft recipient and donor sites. Eur J Dermatol 2015', link: 'doi:10.1684/ejd.2015.2528', verified: true },
  { cite: 'Lee KH, et al. Treatment of erosive pustular dermatosis: a systematic review. Int J Dermatol 2020', link: 'doi:10.1111/ijd.14744', abstractOnly: true, verified: true },
  { cite: 'Nicol P, et al. Erosive pustular dermatosis of the leg: 36 cases. Ann Dermatol Venereol 2017', link: 'doi:10.1016/j.annder.2017.02.007', abstractOnly: true, verified: true },
  { cite: 'Dall\'Olio E, et al. Erosive pustular dermatosis of the leg: long-term control with topical tacrolimus. Australas J Dermatol 2011', link: 'doi:10.1111/j.1440-0960.2009.00584.x', abstractOnly: true, verified: true },
  { cite: 'Duff, et al. Topical steroids in burn patients: a systematic review, and topical Kenacomb use at a major tertiary burn centre. JPRAS Open 2022', link: 'doi:10.1016/j.jpra.2022.05.004', verified: true },
  { cite: 'McGrath J, Black M. Split skin grafting and bullous pemphigoid. Clin Exp Dermatol 1991', link: 'doi:10.1111/j.1365-2230.1991.tb00306.x', abstractOnly: true, verified: true },
  { cite: 'Epidermolysis bullosa acquisita after skin grafting (case report)', link: 'https://www.sciencedirect.com/science/article/pii/S2468912223000196', verified: false },
  { cite: 'McCormick M, et al. Squamous cell carcinoma at split thickness skin graft donor site: case report and review. J Burn Care Res 2023', link: 'doi:10.1093/jbcr/irac137', abstractOnly: true, verified: true },
  { cite: 'Romanelli M, et al. Donor site consensus (Wounds International 2019; industry supported)', link: 'https://woundsinternational.com/wp-content/uploads/2023/02/4a138f37fac1c741cd4b5a0bc06674ec.pdf', verified: false },
  { cite: 'Network meta-analysis of donor site dressings. Plast Reconstr Surg Glob Open 2025', link: 'doi:10.1097/GOX.0000000000006748', verified: false },
  { cite: 'Ho, et al. Moist versus non-moist dressings for split-thickness skin graft donor sites: systematic review and meta-analysis. Health Sci Rep 2025', link: 'doi:10.1002/hsr2.70315', abstractOnly: true, verified: true },
  { cite: 'Macharia, et al. Effects of dressing materials on donor site morbidity. Ann Plast Surg 2019', link: 'doi:10.1097/SAP.0000000000001938', abstractOnly: true, verified: true },
  { cite: 'Ugbala A, et al. Early versus late exposure dressing of split-thickness skin graft donor sites. Niger J Clin Pract 2025', link: 'doi:10.4103/njcp.njcp_250_25', abstractOnly: true, verified: true },
  { cite: 'Bradow BP, et al. Immediate regrafting of the split thickness skin graft donor site assists healing. Plast Reconstr Surg Glob Open 2017', link: 'doi:10.1097/GOX.0000000000001339', verified: true },
  { cite: 'van Niekerk, et al. Scalp as a donor site in children: is it really the best option? Burns 2018', link: 'doi:10.1016/j.burns.2018.02.021', abstractOnly: true, verified: true },
];

export const refText = (r: DonorRef) => `${r.cite}${r.abstractOnly ? ' †' : ''} — ${r.link}${r.verified ? '' : ' (link not yet verified)'}`;

/** Short source labels used in the rule lines' "why". */
export const SRC = {
  blisters: 'Anolik 2010; Chetty 1992; Bergman 1997; Dhawan 2015',
  epd: 'Bhargava 2022; Roche-Kubler 2015; Lee 2020; Nicol 2017; Dall\'Olio 2011',
  steroidCourse: 'Duff 2022',
  scalp: 'van Niekerk 2018',
  autoimmune: 'McGrath 1991; EBA after grafting (case report)',
  scc: 'McCormick 2023',
  dressings: 'Romanelli 2019 consensus (industry supported); network meta-analysis 2025; Ho 2025; Macharia 2019',
  regraft: 'Bradow 2017',
  local: 'Ugbala 2025',
} as const;
