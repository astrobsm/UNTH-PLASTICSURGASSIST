/**
 * Donor site review — a split-skin graft donor site that will not heal, or
 * heals and breaks down again (the 23rd condition review; owner's decision,
 * 31 Dec 2026).
 *
 * Order (owner's brief, section 5): A red flags, B timeline, C pattern of the
 * present lesion (decides the pathway), D patient factors, E local
 * examination, F dressing and product audit — then the exclusions and
 * results the treatment ladder waits for.
 *
 * The rules live in ../donorSite/rules.ts; the thresholds in the single
 * DONOR_SITE_THRESHOLDS table (api/_lib/graftAnalysis.js). Every line is
 * tagged [Donor] / [General] / [Judgement]. Each treatment-ladder line starts
 * UNTICKED: the clinician accepts, edits or rejects it line by line.
 *
 * DRAFT: awaiting consultant approval — `confirmed` is deliberately unset.
 */
import { ans, has as hasAns, multi, n, note, num, sel, text } from '../templates/common';
import type { Answers, FlagRule, PlanRule, ScoreDef, TemplateSection } from '../templates/types';
import { areaScore, infectionLevel, infectionScore, woundArea, woundSections } from '../templates/woundReview';
import type { InfectionKind, PainSeverity } from '../prescribing/quickPacks';
import type { AgeProfile } from '../templates/paediatric';
import { CLEANSER, COBAN, STOPAIN } from '../wound/unitFormulary';
import type { ConditionHandout, ConditionReviewDef, HandoutLang } from './types';
import { finishHandout, handoutT, HANDOUT_LANGS } from './handoutLanguages';
import { refer, UNIT } from './referralUnits';
import {
  biopsyReasons, differential, DONOR_SITE_REFS, EXCLUSIONS, escalations, has, LIMITS, PATTERNS, preventionFlags, RED_FLAGS,
  refText, SPECIMEN_CHECKLIST, SRC, step2Due, steroidGate, STEROID_RISK, T, tier1, tier2, urgentBiopsy,
  type Basis, type DonorFindings, type ExclusionId, type ExclusionState, type PatternId, type RedFlagId,
} from '../donorSite/rules';

export const DONOR_SITE_ID = 'donor_site';

export const DS = { red: 'ds_red', time: 'ds_time', pattern: 'ds_pattern', pt: 'ds_pt', exam: 'ds_exam', products: 'ds_products', work: 'ds_work' } as const;
const MSR = 'measure', BED = 'bed', INF = 'infection';

const SITES = ['Thigh — anterior / lateral', 'Thigh — posterior', 'Lower leg (below the knee)', 'Buttock', 'Upper arm', 'Forearm', 'Back', 'Abdomen / flank', 'Scalp', 'Other'];
const LOWER_LIMB = SITES.slice(0, 3);
const TRIGGERS = ['Dressing removal', 'Clothing friction', 'Scratching', 'A new product', 'Sweating / heat', 'Infection', 'Pressure', 'Travel', 'Nothing known'];
export const EXCL_OPTIONS = ['Not assessed', 'Excluded', 'Suspected or present'];
const EXCL_HOW: Record<ExclusionId, string> = {
  infection: 'Clinical signs; swab after cleaning',
  mycobacterial: 'Tissue culture, AFB and PCR when chronic or atypical',
  fungal: 'KOH scraping; PAS on the biopsy',
  herpes: 'Clinical pattern; swab for PCR if suspected',
  malignancy: 'Histology of the edge biopsy',
};
export const DIF_OPTIONS = ['Not done', 'Sent — awaiting the result', 'Negative', 'Positive (immune blistering disease)'];
const HISTOLOGY = ['Not done', 'Awaiting', 'Fragile epithelium — no specific cause', 'Erosive pustular dermatosis', 'Pyoderma gangrenosum', 'Lichen planus', 'Contact dermatitis', 'Squamous cell carcinoma / keratoacanthoma', 'Infection (fungal or mycobacterial)', 'Other'];
const IRRITANT_LABELS = {
  peroxide: 'Hydrogen peroxide',
  undiluted: 'Undiluted antiseptic (povidone-iodine, chlorhexidine, Savlon, Dettol)',
  dryGauze: 'Dry gauze',
  honey: 'Medical honey / honey gauze',
  neomycin: 'Neomycin cream or powder',
};

const list = (a: Answers, s: string, q: string): string[] => (Array.isArray(ans(a, s, q)) ? ans(a, s, q) : []).filter((x: string) => !/^None|^Nothing/.test(x));
const tagged = (t: string, tag: Basis) => `${t} ${tag}`;

// ── sections ────────────────────────────────────────────────────────────

export const donorSiteSections = (): TemplateSection[] => {
  const generic = woundSections();
  const pick = (id: string) => generic.find(s => s.id === id)!;
  return [
    {
      id: DS.red, title: 'A. Red flags — stop and escalate the same day',
      subtitle: 'On dark skin rely on warmth, induration, pain and colour change, not on redness alone. A growing lump or raised edge: urgent biopsy.',
      questions: [
        multi('emergency', 'Red flags present', ['None', ...Object.values(RED_FLAGS)], { required: true, redFlags: Object.values(RED_FLAGS) }),
      ],
    },
    {
      id: DS.time, title: 'B. Timeline of the donor site',
      subtitle: 'Linked to a graft episode, the harvest date and the breakdowns are filled from the photographs — check and edit them.',
      questions: [
        sel('review', 'This review', ['First review of this donor site', 'Follow-up review'], { required: true }),
        text('harvest_date', 'Harvest date', { required: true, placeholder: 'YYYY-MM-DD' }),
        num('day', 'Days since the harvest', 'days', { required: true, hint: 'Filled from the harvest date; edit if needed' }),
        sel('site', 'Donor site', SITES, { required: true }),
        sel('side', 'Side', ['Right', 'Left', 'Midline', 'Both']),
        text('site_detail', 'Site details (as on the graft episode)'),
        sel('reason', 'Reason for grafting', ['Burn', 'Traumatic wound', 'Chronic ulcer', 'Defect after tumour excision', 'Contracture release', 'Other']),
        text('thickness', 'Thickness setting and dermatome (as on the operation note)', { placeholder: 'e.g. 0.3 mm, powered dermatome' }),
        sel('mesh', 'Mesh', ['Sheet (not meshed)', 'Meshed', 'Not known']),
        sel('prev_harvest', 'This site harvested before', ['No — first harvest', 'Yes — once before', 'Yes — twice or more', 'Not known'], { required: true }),
        text('first_closed', 'First date closed', { placeholder: 'YYYY-MM-DD, or "never"' }),
        num('n_breakdowns', 'Breakdowns after closure', '', { required: true }),
        note('breakdown_dates', 'Date of every breakdown and every re-closure'),
        multi('triggers', 'Just before each breakdown', TRIGGERS),
        num('open_wk', 'The present open area has been open for', 'weeks', { required: true }),
        sel('trajectory', 'Since the last review', ['First review', 'Getting smaller', 'No change (stalled)', 'Larger', 'Closed'], { required: true, redFlags: ['Larger'] }),
      ],
    },
    {
      id: DS.pattern, title: 'C. Pattern of the present lesion — decides the pathway',
      questions: [
        multi('pattern', 'Pattern (tick every one present)', Object.values(PATTERNS), { required: true, redFlags: [PATTERNS.nodule] }),
        multi('blister_type', 'Blisters', ['Tense', 'Flaccid', 'Blood-filled'], { showIf: { q: 'pattern', in: [PATTERNS.blister] } }),
        sel('extent', 'Extent', ['Confined to the donor rectangle', 'Spreads beyond the donor site'], { required: true }),
        multi('elsewhere', 'Lesions elsewhere', ['None', 'Skin elsewhere', 'Mouth', 'Eyes', 'Genitals'], { required: true, redFlags: ['Mouth', 'Eyes', 'Genitals'] }),
      ],
    },
    {
      id: DS.pt, title: 'D. Patient factors',
      questions: [
        sel('dm', 'Diabetes', ['No', 'Type 2', 'Type 1', 'Unknown'], { required: true }),
        multi('factors', 'Other conditions', ['None', 'Anaemia', 'Large burn (this admission)', 'Malnutrition', 'Weight loss', 'Previous autoimmune skin disease', 'Psoriasis / eczema / lichen planus', 'Pyoderma gangrenosum before', 'Keloid tendency']),
        sel('genotype', 'Haemoglobin genotype', ['AA', 'AS', 'SS', 'SC', 'Not known'], { required: true }),
        sel('hiv', 'HIV status (with consent)', ['Negative', 'Positive', 'Not known — test offered', 'Declined'], { required: true }),
        multi('organ', 'Organ disease', ['None', 'Kidney disease', 'Liver disease', 'Heart disease']),
        multi('vascular', 'Vascular / lymphatic disease', ['None', 'Peripheral arterial disease', 'Venous disease', 'Lymphoedema']),
        num('muac', 'Mid-upper-arm circumference', 'cm'),
        num('bmi', 'BMI', 'kg/m²'),
        sel('smoking', 'Smoking', ['Never', 'Ex-smoker', 'Current smoker']),
        sel('alcohol', 'Alcohol', ['None', 'Within safe limits', 'Heavy']),
        multi('meds', 'Medicines', ['None', 'Systemic steroids', 'Chemotherapy', 'Other immunosuppressant', 'Gliptin (DPP-4 inhibitor, e.g. sitagliptin)', 'Retinoid']),
        text('allergies', 'Allergies', { required: true, placeholder: 'None known, or list them' }),
        multi('traditional', 'Traditional or herbal applications', ['None', 'Herbs / leaves', 'Powders', 'Hot water / salt', 'Other']),
        sel('access', 'Dressings: access and cost', ['Can get and afford them', 'Struggles with cost or access'], { required: true }),
        num('hb', 'Haemoglobin', 'g/dL'),
        num('rbs', 'Random blood glucose', 'mmol/L'),
        num('hba1c', 'HbA1c', '%', { hint: 'Can mislead in sickle cell disease, anaemia or after a recent transfusion' }),
        num('creat', 'Creatinine', 'µmol/L'),
        num('egfr', 'eGFR', 'mL/min/1.73 m²'),
        sel('lft', 'Liver function tests', ['Not done', 'Normal', 'Abnormal']),
        num('albumin', 'Serum albumin', 'g/L'),
        num('crp', 'CRP', 'mg/L'),
        num('zinc', 'Zinc', 'µmol/L'),
      ],
    },
    pick(MSR),
    pick(BED),
    pick(INF),
    {
      id: DS.exam, title: 'E. Local examination',
      questions: [
        sel('depth_seen', 'Deepest tissue seen', ['Superficial (pink dermis)', 'Deep dermis', 'Fat visible', 'Closed — no open area']),
        sel('skin_quality', 'Skin of the site', ['Normal', 'Thin, aged or steroid-damaged']),
        num('pain', 'Pain score', '/10', { required: true }),
        num('itch', 'Itch score', '/10', { required: true }),
        sel('stability', 'Epithelial stability', ['Stable', 'Fragile', 'Blistering', 'Peeling', 'Not yet closed'], { required: true }),
        sel('nikolsky', 'Gentle shear (Nikolsky) test — doctor only', ['Not done', 'Negative', 'Positive — skin slides off with gentle shear']),
        sel('edge_shape', 'Edge shape', ['Irregular (natural)', 'Straight or bizarre (geometric) edges']),
        multi('mechanical', 'Mechanical factors', ['None', 'Weight-bearing or pressure', 'Over a moving joint', 'Tight clothing or straps']),
        sel('oedema', 'Oedema of the limb', ['None', 'Present']),
        sel('pulses', 'Pulses (limb sites)', ['Palpable', 'Reduced', 'Absent', 'Not applicable'], { redFlags: ['Absent'] }),
        num('abpi', 'ABPI (if the site is on the lower leg)', ''),
        sel('peel_today', 'Clinician records a peel or blister today', ['No', 'Yes'], { required: true }),
        sel('closed', 'Clinician confirms the site is closed', ['No — open areas', 'Yes — closed today'], { required: true }),
        sel('dressing_needed', 'Dressing still needed?', ['Yes', 'No — no dressing needed'], { required: true }),
        text('exam_date', 'Date of this examination', { placeholder: 'YYYY-MM-DD (today if blank)' }),
      ],
    },
    {
      id: DS.products, title: 'F. Dressing and product audit',
      subtitle: 'Every cleanser, antiseptic, cream, dressing and adhesive used since the harvest.',
      questions: [
        multi('cleansers', 'Cleansers and antiseptics', ['None', 'Normal saline', 'Clean water', CLEANSER, IRRITANT_LABELS.peroxide, IRRITANT_LABELS.undiluted, 'Diluted antiseptic']),
        multi('dressings', 'Dressings', ['None', 'Silicone / non-adherent contact layer', 'Hydrocolloid', 'Foam', 'Alginate', 'Paraffin gauze', IRRITANT_LABELS.dryGauze, IRRITANT_LABELS.honey, 'Silver', 'Iodine', 'Hydrogel', 'Other']),
        multi('creams', 'Creams and powders', ['None', IRRITANT_LABELS.neomycin, 'Other antibiotic cream', 'Steroid cream', 'Emollient', 'Herbal preparation']),
        multi('adhesives', 'Fixing', ['None', 'Adhesive tape on the skin', 'Adhesive (bordered) dressing', 'Tubular / retention bandage', COBAN]),
        sel('change_freq', 'Change frequency', ['Daily', 'Alternate days', 'Twice weekly', 'Weekly', 'Left in place']),
        sel('removal', 'Dressing removal', ['Painless', 'Painful', 'Strips skin or bleeds on removal'], { required: true, redFlags: ['Strips skin or bleeds on removal'] }),
        sel('missed', 'Missed dressings', ['No', 'Yes']),
        sel('asked', 'Asked specifically about hydrogen peroxide, undiluted antiseptics, dry gauze, neomycin and honey', ['Yes', 'No'], { required: true }),
      ],
    },
    {
      id: DS.work, title: 'Exclusions and results (the ladder waits for these)',
      subtitle: 'The topical steroid stays blocked until all five are recorded as excluded and a stop date and review date are set.',
      questions: [
        ...(Object.keys(EXCLUSIONS) as ExclusionId[]).map(k => sel(`ex_${k}`, `${EXCLUSIONS[k]}`, EXCL_OPTIONS, { required: true, hint: EXCL_HOW[k] })),
        sel('biopsy', 'Donor site biopsy (3 specimens)', ['Not done', 'Taken — awaiting the result', 'Result available']),
        sel('dif', 'Direct immunofluorescence', DIF_OPTIONS),
        sel('histology', 'Histology', HISTOLOGY),
        sel('patch', 'Patch test', ['Not done', 'Negative', 'Positive (note the product)']),
        text('steroid_stop', 'Topical steroid: stop date', { placeholder: 'YYYY-MM-DD' }),
        text('steroid_review', 'Topical steroid: review date', { placeholder: 'YYYY-MM-DD' }),
      ],
    },
  ];
};

// ── answers → findings ───────────────────────────────────────────────────

const ids = <K extends string>(labels: Record<K, string>, picked: string[]): K[] =>
  (Object.keys(labels) as K[]).filter(k => picked.includes(labels[k]));

export function donorFindings(a: Answers, ageYears: number | null = null): DonorFindings {
  const lvl = infectionLevel(a);
  const patterns = ids<PatternId>(PATTERNS, list(a, DS.pattern, 'pattern'));
  const redFlags = ids<RedFlagId>(RED_FLAGS, list(a, DS.red, 'emergency'));
  const elsewhere = list(a, DS.pattern, 'elsewhere');
  const products = [...list(a, DS.products, 'cleansers'), ...list(a, DS.products, 'dressings'), ...list(a, DS.products, 'creams')];
  const meds = list(a, DS.pt, 'meds');
  const factors = list(a, DS.pt, 'factors');
  const excl = (k: ExclusionId): ExclusionState => {
    const v = ans(a, DS.work, `ex_${k}`);
    return v === 'Excluded' ? 'excluded' : v === 'Suspected or present' ? 'suspected' : 'not_assessed';
  };
  const difV = String(ans(a, DS.work, 'dif') || '');
  const extent = ans(a, DS.pattern, 'extent');
  return {
    day: n(a, DS.time, 'day'),
    openWeeks: n(a, DS.time, 'open_wk'),
    breakdowns: n(a, DS.time, 'n_breakdowns'),
    patterns,
    redFlags,
    firstReview: ans(a, DS.time, 'review') !== 'Follow-up review',
    beyondDonor: extent === 'Spreads beyond the donor site' ? true : extent === 'Confined to the donor rectangle' ? false : null,
    elsewhere: elsewhere.includes('Skin elsewhere'),
    mucosal: elsewhere.some(x => ['Mouth', 'Eyes', 'Genitals'].includes(x)),
    infectionSigns: lvl === 'local' || lvl === 'spreading' || lvl === 'systemic',
    spreadingOrSystemic: lvl === 'spreading' || lvl === 'systemic' || redFlags.includes('spreading') || redFlags.includes('systemic'),
    stall: ['No change (stalled)', 'Larger'].includes(ans(a, DS.time, 'trajectory')),
    exudateHeavy: ['Moderate', 'Heavy'].includes(ans(a, BED, 'exudate_amt')),
    offensive: hasAns(a, BED, 'odour', 'Offensive'),
    friable: hasAns(a, INF, 'local_covert', 'Friable bleeding granulation'),
    lowerLimb: LOWER_LIMB.includes(ans(a, DS.time, 'site')),
    oedema: hasAns(a, DS.exam, 'oedema', 'Present'),
    pulsesReduced: ['Reduced', 'Absent'].includes(ans(a, DS.exam, 'pulses')),
    abpi: n(a, DS.exam, 'abpi'),
    vascularDisease: list(a, DS.pt, 'vascular').length > 0,
    weightBearingOrJoint: list(a, DS.exam, 'mechanical').length > 0 || list(a, DS.time, 'triggers').some(x => ['Pressure', 'Clothing friction'].includes(x)),
    nikolskyPositive: /^Positive/.test(String(ans(a, DS.exam, 'nikolsky') || '')),
    itch: n(a, DS.exam, 'itch'),
    fatOrDeepDermisSeen: ['Deep dermis', 'Fat visible'].includes(ans(a, DS.exam, 'depth_seen')),
    repeatHarvest: /^Yes/.test(String(ans(a, DS.time, 'prev_harvest') || '')),
    thinSkin: hasAns(a, DS.exam, 'skin_quality', 'Thin, aged or steroid-damaged'),
    ageYears,
    diabetes: ['Type 1', 'Type 2'].includes(ans(a, DS.pt, 'dm')),
    anaemia: factors.includes('Anaemia'),
    sickleCell: ['SS', 'SC'].includes(ans(a, DS.pt, 'genotype')),
    malnutrition: factors.includes('Malnutrition') || factors.includes('Weight loss'),
    organDisease: list(a, DS.pt, 'organ').length > 0,
    hivPositive: hasAns(a, DS.pt, 'hiv', 'Positive'),
    smoking: hasAns(a, DS.pt, 'smoking', 'Current smoker'),
    steroidsOrImmunosuppressed: meds.some(m => ['Systemic steroids', 'Chemotherapy', 'Other immunosuppressant'].includes(m)),
    gliptin: meds.some(m => m.startsWith('Gliptin')),
    retinoid: meds.includes('Retinoid'),
    autoimmuneHistory: factors.some(f => ['Previous autoimmune skin disease', 'Psoriasis / eczema / lichen planus', 'Pyoderma gangrenosum before'].includes(f)),
    irritants: Object.values(IRRITANT_LABELS).filter(l => products.includes(l)),
    strippingRemoval: ['Painful', 'Strips skin or bleeds on removal'].includes(ans(a, DS.products, 'removal')),
    scratching: list(a, DS.time, 'triggers').includes('Scratching'),
    bizarreEdges: hasAns(a, DS.exam, 'edge_shape', 'Straight or bizarre (geometric) edges'),
    accessProblem: hasAns(a, DS.pt, 'access', 'Struggles with cost or access'),
    missedDressings: hasAns(a, DS.products, 'missed', 'Yes'),
    have: {
      fbc: n(a, DS.pt, 'hb') !== null,
      glucose: n(a, DS.pt, 'rbs') !== null,
      hba1c: n(a, DS.pt, 'hba1c') !== null,
      eucr: n(a, DS.pt, 'creat') !== null || n(a, DS.pt, 'egfr') !== null,
      lft: ['Normal', 'Abnormal'].includes(ans(a, DS.pt, 'lft')) && n(a, DS.pt, 'albumin') !== null,
      crp: n(a, DS.pt, 'crp') !== null,
      genotype: ['AA', 'AS', 'SS', 'SC'].includes(ans(a, DS.pt, 'genotype')),
      hiv: ['Negative', 'Positive', 'Declined'].includes(ans(a, DS.pt, 'hiv')),
      photo: hasAns(a, MSR, 'photo', 'Yes'),
    },
    exclusions: { infection: excl('infection'), mycobacterial: excl('mycobacterial'), fungal: excl('fungal'), herpes: excl('herpes'), malignancy: excl('malignancy') },
    dif: difV.startsWith('Negative') ? 'negative' : difV.startsWith('Positive') ? 'positive' : difV.startsWith('Sent') ? 'pending' : 'not_done',
    steroidStop: String(ans(a, DS.work, 'steroid_stop') || ''),
    steroidReview: String(ans(a, DS.work, 'steroid_review') || ''),
  };
}

// Rules read the findings at no age unless the engine passes one.
const F = (a: Answers) => donorFindings(a);
const infected = (f: DonorFindings) => f.infectionSigns || f.spreadingOrSystemic || f.exclusions.infection === 'suspected';
const pgSuspected = (f: DonorFindings) => has(f, 'pg_edge');
const immuneOrInflammatory = (f: DonorFindings) => has(f, 'pustule', 'pg_edge', 'contact') || f.dif === 'positive' || f.mucosal || f.nikolskyPositive
  || (has(f, 'blister') && (f.elsewhere || f.gliptin || (f.itch ?? 0) > 0));
const urgentDerm = (f: DonorFindings) => has(f, 'pg_edge') || f.mucosal || f.dif === 'positive';
const malignancyConfirmed = (a: Answers) => /^Squamous/.test(String(ans(a, DS.work, 'histology') || '')) || F(a).exclusions.malignancy === 'suspected';
const notClosed = (f: DonorFindings) => f.patterns.length > 0 || (f.openWeeks ?? 0) > 0;

// ── scores ───────────────────────────────────────────────────────────────

export const donorScores: ScoreDef[] = [
  {
    id: 'ds_cycles', label: 'Donor site', reference: 'DONOR_SITE_THRESHOLDS (draft)',
    compute: (a) => {
      const f = F(a);
      if (f.day == null && f.breakdowns == null) return null;
      const bd = f.breakdowns ?? 0;
      return {
        value: `day ${f.day ?? '?'}`,
        band: bd >= T.cyclingBreakdowns.value ? `${bd} breakdowns — recurrent (cycling)` : bd === 1 ? '1 breakdown after closure' : has(f, 'never_closed') ? 'never closed' : 'no breakdown recorded',
        tone: bd >= T.cyclingBreakdowns.value || (f.day ?? 0) >= T.nonHealingDay.value ? 'danger' : bd ? 'warn' : 'info',
      };
    },
  },
  areaScore,
  infectionScore,
];

// ── alerts ───────────────────────────────────────────────────────────────

export const donorFlags: FlagRule[] = [
  ...(Object.keys(RED_FLAGS) as RedFlagId[]).map((id): FlagRule => ({
    severity: 'urgent',
    text: tagged(escalations({ redFlags: [id] } as DonorFindings)[0].text, escalations({ redFlags: [id] } as DonorFindings)[0].tag),
    when: (a) => F(a).redFlags.includes(id),
  })),
  { severity: 'urgent', text: tagged('Nodule or rolled edge on the donor site: URGENT biopsy — squamous cell carcinoma can appear within weeks to months of the harvest, not only after years', '[Donor]'), when: (a) => has(F(a), 'nodule') },
  { severity: 'warning', text: tagged('Biopsy due (tier 3) — see Investigations for the three specimens', '[Judgement]'), when: (a) => biopsyReasons(F(a)).length > 0 && !urgentBiopsy(F(a)) },
  { severity: 'warning', text: tagged('Undermined or violaceous edge: think of pyoderma gangrenosum — NO debridement (pathergy)', '[General]'), when: (a) => pgSuspected(F(a)) },
  { severity: 'warning', text: tagged('Occlusive hydrocolloid on an infected site — do not use it while infected', '[General]'), when: (a) => infected(F(a)) && list(a, DS.products, 'dressings').includes('Hydrocolloid') },
  { severity: 'warning', text: tagged('Topical corticosteroid blocked until bacterial, mycobacterial, fungal and herpes infection and malignancy are each recorded as excluded, with a stop date and a review date', '[Judgement]'), when: (a) => { const g = steroidGate(F(a)); return g.indicated && !g.allowed; } },
  { severity: 'warning', text: tagged('Harmful products in use (hydrogen peroxide, undiluted antiseptic, dry gauze, neomycin or honey) — stop them', '[General]'), when: (a) => F(a).irritants.length > 0 },
  { severity: 'warning', text: tagged('Adhesive on new skin — remove it; use a retention bandage instead', '[Judgement]'), when: (a) => list(a, DS.products, 'adhesives').some(x => x.startsWith('Adhesive')) },
];

// ── plan ─────────────────────────────────────────────────────────────────

const tier1Rule = (id: string): PlanRule => ({
  domain: 'Investigations', kind: 'investigation',
  text: (a) => { const t = tier1(F(a)).find(x => x.id === id)!; return tagged(`Tier 1: ${t.test}`, t.tag); },
  why: '[Judgement] Tier 1 at the first review, unless local policy says otherwise',
  when: (a) => tier1(F(a)).some(x => x.id === id),
});
const tier2Rule = (id: string): PlanRule => ({
  domain: 'Investigations', kind: 'investigation',
  text: (a) => { const t = tier2(F(a)).find(x => x.id === id)!; return tagged(`Tier 2: ${t.test}`, t.tag); },
  why: `[Judgement] Tier 2 at day ${T.nonHealingDay.value} or later, or any breakdown after closure`,
  when: (a) => tier2(F(a)).some(x => x.id === id),
});

/** A treatment-ladder line: starts unticked, the clinician accepts, edits or rejects it. */
const ladder = (r: Omit<PlanRule, 'domain'> & { domain?: PlanRule['domain'] }): PlanRule => ({ domain: 'Surgical / wound management', optIn: true, ...r });

const steroidDates = (f: DonorFindings) => `stop ${f.steroidStop}, review ${f.steroidReview}`;

export const donorPlan = (age: AgeProfile): PlanRule[] => [
  // ── Investigations by tier ───────────────────────────────────────────
  ...['fbc', 'glucose', 'eucr', 'lft', 'genotype', 'hiv', 'swab', 'photo'].map(tier1Rule),
  ...['koh', 'micro', 'vascular', 'meds'].map(tier2Rule),
  {
    domain: 'Investigations', kind: 'investigation', priority: 'urgent', referrals: refer(UNIT.histopathology, 'urgent'),
    text: (a) => tagged(`URGENT biopsy (tier 3) — ${biopsyReasons(F(a)).join(', ')}. Specimens: ${SPECIMEN_CHECKLIST.join('; ')}`, '[Donor]'),
    why: `[Donor] ${SRC.scc}; [Judgement] specimen handling`,
    when: (a) => urgentBiopsy(F(a)),
  },
  {
    domain: 'Investigations', kind: 'investigation', referrals: refer(UNIT.histopathology),
    text: (a) => tagged(`Biopsy (tier 3) — ${biopsyReasons(F(a)).join(', ')}. Specimens: ${SPECIMEN_CHECKLIST.join('; ')}`, '[Judgement]'),
    why: `[Judgement] Tier 3: open ${T.biopsyOpenWeeks.value} weeks or more, ${T.cyclingBreakdowns.value} or more breakdowns, or earlier for a blister, pustule, nodule or atypical edge; [Donor] ${SRC.blisters}`,
    when: (a) => biopsyReasons(F(a)).length > 0 && !urgentBiopsy(F(a)),
  },

  // ── Step 0, everyone ─────────────────────────────────────────────────
  ladder({ text: tagged('Step 0 — stop the injury: a non-adherent silicone (or similar) contact layer left in place between changes; soak the dressing before removal; no adhesive on new skin; no dry gauze', '[Donor]'), why: `[Donor] ${SRC.dressings}` }),
  ladder({ text: tagged(`Step 0 — cleanse with ${CLEANSER} or saline; no hydrogen peroxide or undiluted antiseptic`, '[Judgement]'), why: '[Judgement] unit formulary' }),
  ladder({ text: tagged(`Step 0 — protect from friction and clothing: soft tubular retention bandage, or ${COBAN} applied without stretch; loose soft clothing`, '[Judgement]'), why: '[Judgement]' }),
  ladder({ domain: 'Analgesia and comfort', text: tagged(`Step 0 — control pain and itch: ${STOPAIN} before dressing changes; treat the itch`, '[Judgement]'), why: '[Judgement] unit formulary' }),
  ladder({ domain: 'Comorbidity and metabolic optimisation', text: tagged('Step 0 — correct anaemia, glucose, protein and energy deficits (nutrition plan below)', '[General]'), why: '[General]' }),
  ladder({ text: (a) => tagged(`Step 0 — stop irritant products: ${F(a).irritants.join(', ')}`, '[General]'), why: '[General]', when: (a) => F(a).irritants.length > 0 }),
  ladder({ text: tagged('Step 0 — fresh open area: keep it moist; hydrocolloid has the most consistent donor-site trial support (the trials are in FRESH donor sites)', '[Donor]'), why: `[Donor] ${SRC.dressings}`,
    when: (a) => { const f = F(a); return !infected(f) && (has(f, 'never_closed', 'blister', 'peel') || (f.openWeeks ?? 0) > 0); } }),
  { domain: 'Surgical / wound management', text: tagged('Do NOT use occlusive hydrocolloid on this infected site', '[General]'), why: '[General]', when: (a) => infected(F(a)) },

  // ── Step 1, treat the pattern ────────────────────────────────────────
  ladder({ domain: 'Infection control and antimicrobials',
    text: (a) => tagged(pgSuspected(F(a))
      ? 'Step 1 — infection: cleanse gently, NO debridement (pyoderma gangrenosum suspected); a short course of a topical antimicrobial dressing; systemic antibiotics only for spreading or systemic infection, guided by culture and the local antibiogram'
      : 'Step 1 — infection: cleanse, remove slough, a short course of a topical antimicrobial dressing; systemic antibiotics only for spreading or systemic infection, guided by culture and the local antibiogram', '[General]'),
    why: '[General] IWII 2022', when: (a) => infected(F(a)) }),
  ladder({ text: tagged('Step 1 — fragile or blistering epithelium, immunofluorescence NEGATIVE: drain tense blisters and keep the roof; silicone contact layer; soft tubular retention bandage; emollient once closed; protect for months after closure. Explain that recurrence is common and usually settles', '[Donor]'),
    why: `[Donor] ${SRC.blisters}`, when: (a) => { const f = F(a); return has(f, 'blister', 'peel') && f.dif === 'negative'; } }),
  ladder({ text: (a) => {
      const f = F(a);
      return steroidGate(f).allowed
        ? tagged(`Step 1 — hypergranulation (infection and malignancy excluded): a short, reviewed course of topical corticosteroid — ${steroidDates(f)}; one burn centre limits its steroid-antimicrobial ointment to 7 days at a time. ${STEROID_RISK}`, '[Judgement]')
        : tagged('Step 1 — hypergranulation: exclude infection and malignancy first; the steroid stays blocked until all five exclusions, a stop date and a review date are recorded', '[Judgement]');
    }, why: `[Judgement]; 7-day limit: ${SRC.steroidCourse}`, when: (a) => has(F(a), 'hypergranulation') }),
  ladder({ referrals: refer(UNIT.dermatology), text: (a) => {
      const f = F(a);
      return steroidGate(f).allowed
        ? tagged(`Step 1 — erosive pustular dermatosis (after swab and biopsy, ideally with dermatology): potent topical corticosteroid (published: clobetasol propionate 0.05%), then taper — ${steroidDates(f)}; topical tacrolimus 0.1% described for maintenance; relapse after stopping is common, so schedule reviews after stopping. ${STEROID_RISK}`, '[Donor]')
        : tagged('Step 1 — crusts or pustules: swab and biopsy first, ideally with dermatology; the steroid stays blocked until all five exclusions, a stop date and a review date are recorded', '[Donor]');
    }, why: `[Donor] ${SRC.epd}`, when: (a) => has(F(a), 'pustule') }),
  ladder({ referrals: refer(UNIT.dermatology, 'urgent'), text: tagged('Step 1 — autoimmune blistering, pyoderma or vasculitis suspected: urgent dermatology; no unsupervised surgery', '[Donor]'),
    why: `[Donor] ${SRC.autoimmune}`, when: (a) => urgentDerm(F(a)) }),
  ladder({ referrals: refer(UNIT.dermatology), text: tagged('Step 1 — contact dermatitis: stop the product; patch test', '[General]'), why: '[General]', when: (a) => has(F(a), 'contact') }),
  ladder({ referrals: refer(UNIT.oncology, 'urgent'), text: tagged('Step 1 — malignancy: excision and the oncology pathway', '[Donor]'), why: `[Donor] ${SRC.scc}`, when: malignancyConfirmed }),

  // The gate, stated plainly while it blocks (not a suggestion to accept).
  { domain: 'Surgical / wound management', priority: 'urgent',
    text: (a) => tagged(`Topical corticosteroid NOT offered yet — ${steroidGate(F(a)).blockers.join('; ')}`, '[Judgement]'),
    why: '[Judgement] safety gate (owner\'s brief 6.3)', when: (a) => { const g = steroidGate(F(a)); return g.indicated && !g.allowed; } },

  // ── Step 2 ───────────────────────────────────────────────────────────
  ladder({ referrals: refer(UNIT.dermatology, UNIT.histopathology, UNIT.dietetics, UNIT.woundNursing),
    text: (a) => tagged(`Step 2 — still open or cycling at about ${T.mdtOpenWeeks.value}–12 weeks: MDT review (plastic surgery, dermatology, pathology, nutrition, wound nurse). Options: ${pgSuspected(F(a)) ? 'no debridement while pyoderma is suspected; ' : 'gentle debridement and a thin split-skin regraft, or '}minced / epidermal micrografts; autologous PRP or skin cell suspension only if available (limited evidence for chronic donor sites). Do not regraft into active infection, active inflammatory disease or an unexplained diagnosis`, '[Judgement]'),
    why: `[Judgement] ${T.mdtOpenWeeks.basis}`, when: (a) => step2Due(F(a)) }),

  // ── Prevention at the next harvest ───────────────────────────────────
  ladder({ domain: 'Follow-up and safety-netting',
    text: (a) => tagged(`Next harvest (flagged: ${preventionFlags({ ...F(a), ageYears: age.ageYears ?? null }).join(', ')}): harvest thin and even; avoid repeat harvest from this site; return leftover graft to the donor site; avoid the scalp as a routine donor site in children with tightly curled hair`, '[Judgement]'),
    why: `[Judgement]; [Donor] ${SRC.regraft} (returning graft); ${SRC.scalp} (scalp in children)`, when: (a) => preventionFlags({ ...F(a), ageYears: age.ageYears ?? null }).length > 0 }),

  // ── Referrals (consult letters on signing) ───────────────────────────
  { domain: 'Follow-up and safety-netting', referrals: refer(UNIT.dermatology), priority: 'routine',
    text: tagged('Dermatology referral — immune or inflammatory pattern', '[Judgement]'),
    why: '[Judgement]', when: (a) => immuneOrInflammatory(F(a)) && !urgentDerm(F(a)) },
  { domain: 'Follow-up and safety-netting', referrals: refer(UNIT.dermatology, 'urgent'), priority: 'urgent',
    text: tagged('Urgent dermatology referral — mucosal disease, positive immunofluorescence or a pyoderma-like edge', '[Judgement]'),
    why: '[Judgement]', when: (a) => urgentDerm(F(a)) },
  { domain: 'Follow-up and safety-netting', referrals: refer(UNIT.vascular),
    text: tagged('Vascular surgery review — lower-limb donor site with perfusion findings (pulses, ABPI, duplex)', '[General]'),
    why: '[General]', when: (a) => { const f = F(a); return f.lowerLimb && (f.pulsesReduced || f.vascularDisease); } },
  { domain: 'Nutrition', referrals: refer(UNIT.dietetics),
    text: tagged('Dietitian referral — malnutrition or weight loss delaying healing', '[General]'), why: '[General]', when: (a) => F(a).malnutrition },
  { domain: 'Follow-up and safety-netting', referrals: refer(UNIT.woundNursing),
    text: tagged('Wound care nurse referral — soak-off technique, contact layer, no adhesive, teaching the family', '[Judgement]'), why: '[Judgement]', when: (a) => notClosed(F(a)) },

  // ── Behavioural, education, follow-up ────────────────────────────────
  { domain: 'Psychological and social care', text: tagged('A private, non-judgemental discussion about scratching, missed dressings, home products and the cost of dressings', '[Judgement]'), why: '[Judgement]',
    when: (a) => { const f = F(a); return f.scratching || f.bizarreEdges || f.missedDressings || f.accessProblem; } },
  { domain: 'Counselling, education and consent', text: tagged('Explain: new skin on a donor site is fragile; blistering or peeling can recur and usually settles; protect the site for months after it closes', '[Donor]'), why: `[Donor] ${SRC.blisters}`,
    when: (a) => has(F(a), 'blister', 'peel') },
  { domain: 'Follow-up and safety-netting', text: tagged(`At each review record "clinician confirms closed" and "dressing still needed": durable healing = closed with no dressing at two reviews at least ${T.durableConfirmDaysApart.value} days apart`, '[Judgement]'), why: '[Judgement]' },
  { domain: 'Follow-up and safety-netting', text: tagged('Come back the same day for spreading redness or warmth, fever, new blisters in the mouth or eyes, a growing lump, or heavy bleeding', '[Judgement]'), why: '[Judgement]' },
];

// ── patient handout (plain words; English, Igbo, Pidgin) ───────────────

export function donorSiteHandout(a: Answers, lang: HandoutLang = 'en'): ConditionHandout | null {
  const f = F(a);
  if (!f.patterns.length && !ans(a, DS.time, 'site')) return null;
  const T_ = handoutT(lang);
  const sections: ConditionHandout['sections'] = [];
  sections.push({ title: T_('Your donor site'), lines: [
    'This is the place where skin was taken for your graft. The new skin there is thin and fragile for months.',
    ...(has(f, 'blister', 'peel') ? ['The new skin can blister or peel again. This is common and usually settles with time and protection.'] : []),
    ...(has(f, 'never_closed') ? ['It has not fully healed yet. We are looking for the reason and will treat it.'] : []),
    ...(biopsyReasons(f).length ? ['We need a small skin sample (biopsy) to find the cause.'] : []),
  ].map(l => T_(l)) });
  sections.push({ title: T_('Protect the new skin'), lines: [
    'Leave the soft contact layer in place; the nurse changes the dressing over it.',
    'Soak the dressing with clean water or saline before taking it off. Never pull it off dry.',
    'Do not put sticking plaster (tape) on the new skin.',
    'Wear loose, soft clothing over the area. Avoid rubbing and scratching.',
    'Once it has closed, use a plain moisturiser on it every day.',
    'Keep protecting the area for some months after it closes.',
  ].map(l => T_(l)) });
  sections.push({ title: T_('Do not use'), lines: [
    'Do not use hydrogen peroxide, strong antiseptics, dry gauze, herbs, powders or creams we have not prescribed.',
  ].map(l => T_(l)) });
  sections.push({ title: T_('Eat well and look after your health'), lines: [
    'Eat a protein food at every meal: eggs, fish, beans, chicken, milk, groundnut.',
    ...(f.diabetes ? ['Keep your sugar under control — take your diabetes medicines every day.'] : []),
    ...(f.smoking ? ['Stop smoking — ask us for help.'] : []),
  ].map(l => T_(l)) });
  sections.push({ title: T_('Come back the same day if'), lines: [
    'Fever or shivering.',
    'Spreading redness, warmth, swelling or a bad smell.',
    'New blisters in your mouth, eyes or private parts, or blisters spreading on the skin.',
    'A lump growing on the site, or heavy bleeding.',
    'Very bad pain.',
  ].map(l => T_(l)) });
  return finishHandout({ title: T_('Looking after your skin graft donor site'), sections }, lang);
}

// ── the condition ────────────────────────────────────────────────────────

const PATTERN_WORD: Record<PatternId, string> = {
  never_closed: 'never closed', blister: 'blistering after closure', peel: 'peeling after closure', pustule: 'crusts / pustules',
  hypergranulation: 'hypergranulation', ring: 'ring-shaped scaly edge', pg_edge: 'undermined / violaceous edge', contact: 'product-shaped dermatitis', nodule: 'nodule / rolled edge',
};
const EXUDATE: Record<string, 'none' | 'low' | 'moderate' | 'high'> = { None: 'none', Light: 'low', Moderate: 'moderate', Heavy: 'high' };

export const DONOR_SITE_REFERENCES = [
  ...DONOR_SITE_REFS.map(refText),
  'International Wound Infection Institute — Wound infection in clinical practice (2022)',
  ...LIMITS.map(l => `Limits: ${l}`),
];

export const DONOR_SITE_DEF: ConditionReviewDef = {
  id: DONOR_SITE_ID,
  title: 'Donor site review (non-healing or recurrent breakdown)',
  short: 'Donor site',
  icon: '🩹',
  subtitle: 'Red flags · timeline · pattern decides the pathway · tiered tests · biopsy · gated steroid · DRAFT',
  description: 'A split-skin graft donor site that will not heal, or heals and breaks down again: red flags, the timeline from the graft photographs, the pattern of the lesion, patient factors, examination and a dressing and product audit — with a transparent differential, tiered investigations, a biopsy specimen checklist and a treatment ladder accepted line by line.',
  sections: () => donorSiteSections(),
  scores: () => donorScores,
  flags: () => donorFlags,
  plan: (age) => donorPlan(age),
  references: DONOR_SITE_REFERENCES,
  counselling: [
    'Why the new skin is fragile and why breakdown can recur', 'Soaking the dressing off; no tape on new skin', 'Avoiding friction and scratching',
    'Products to avoid', 'Why a biopsy is needed', 'Food and protein for healing', 'Warning signs that need a same-day visit',
  ],
  diagnosis: (a) => {
    const f = F(a);
    const site = String(ans(a, DS.time, 'site') || '');
    if (!site || !f.patterns.length) return null;
    const side = String(ans(a, DS.time, 'side') || '');
    const parts = [`Split-skin graft donor site — ${[side, site].filter(Boolean).join(' ').toLowerCase()}`];
    if (f.day != null) parts.push(`day ${f.day}`);
    if ((f.breakdowns ?? 0) > 0) parts.push(`${f.breakdowns} breakdown${f.breakdowns === 1 ? '' : 's'} after closure`);
    parts.push(f.patterns.map(p => PATTERN_WORD[p]).join(', '));
    const area = woundArea(a);
    if (area) parts.push(`${area} cm²`);
    return parts.join('; ');
  },
  infection: (a): InfectionKind | null => {
    const f = F(a);
    if (f.redFlags.includes('crepitus')) return 'necrotising';
    const lvl = infectionLevel(a);
    if (lvl === 'systemic' || f.redFlags.includes('systemic')) return 'ssti_iv';
    if (lvl === 'spreading' || f.redFlags.includes('spreading')) return 'ssti_oral';
    return null;
  },
  pain: (a): PainSeverity | null => {
    const p = n(a, DS.exam, 'pain');
    return p == null ? null : p >= 7 ? 'severe' : p >= 4 ? 'moderate' : 'mild';
  },
  allergies: (a) => String(ans(a, DS.pt, 'allergies') || ''),
  comorbidityText: (a) => { const f = F(a); return [f.diabetes ? 'diabetes' : '', list(a, DS.pt, 'organ').includes('Kidney disease') ? 'CKD' : '', f.sickleCell ? 'sickle cell' : ''].filter(Boolean).join(' '); },
  nutrition: (a) => {
    const f = F(a);
    const lvl = infectionLevel(a);
    return {
      diabetes: f.diabetes,
      ckd: list(a, DS.pt, 'organ').includes('Kidney disease') || (n(a, DS.pt, 'egfr') ?? 99) < 60,
      sepsis: lvl === 'systemic',
      stress: lvl === 'systemic' ? 'sepsis' : lvl === 'spreading' ? 'infection' : 'none',
      woundAreaCm2: woundArea(a),
      exudate: EXUDATE[ans(a, BED, 'exudate_amt')],
      labs: {
        ...(n(a, DS.pt, 'hba1c') !== null ? { hba1cPct: n(a, DS.pt, 'hba1c') } : {}),
        ...(n(a, DS.pt, 'crp') !== null ? { crpMgL: n(a, DS.pt, 'crp') } : {}),
        ...(n(a, DS.pt, 'creat') !== null ? { creatinineUmolL: n(a, DS.pt, 'creat') } : {}),
        ...(n(a, DS.pt, 'rbs') !== null ? { glucoseMmolL: n(a, DS.pt, 'rbs') } : {}),
        ...(n(a, DS.pt, 'albumin') !== null ? { albuminGL: n(a, DS.pt, 'albumin') } : {}),
        ...(n(a, DS.pt, 'hb') !== null ? { hbGL: n(a, DS.pt, 'hb')! * 10 } : {}),
      },
    };
  },
  nilByMouth: (a) => hasAns(a, 'nutrition', 'intake', 'Nil by mouth / tube fed'),
  bleedingRisk: (a) => F(a).redFlags.includes('bleeding'),
  handout: (a, _age, lang) => donorSiteHandout(a, lang),
  handoutLangs: HANDOUT_LANGS,
  // confirmed: deliberately unset — DRAFT, awaiting consultant approval.
  differentials: () => [
    { id: 'fragile', label: 'Fragile new epithelium (delayed blistering, friction, dressing stripping)', clue: 'closed, then blisters or sheets peel off; confined to the donor site; heals and recurs over weeks to months', test: 'Biopsy for H&E and PAS plus immunofluorescence to exclude immune causes' },
    { id: 'inflammatory', label: 'Inflammatory (hypergranulation, erosive pustular dermatosis, contact dermatitis, pyoderma, lichen planus)', clue: 'overgrown granulation; crusts and sterile pustules; product-shaped rash; violaceous painful edge', test: 'Swab and biopsy; patch test — no debridement if pyoderma is suspected' },
    { id: 'autoimmune', label: 'Autoimmune blistering (pemphigoid, EBA, pemphigus)', clue: 'tense or flaccid blisters, itch, lesions elsewhere, mucosal disease, gliptin use', test: 'Perilesional direct immunofluorescence; dermatology', referrals: refer(UNIT.dermatology) },
    { id: 'infection', label: 'Infection (bacterial, fungal, herpes, mycobacterial, Buruli)', clue: 'exudate, smell, friable bed, sudden stall; ring-shaped scale; undermined edge', test: 'Swab after cleaning; KOH; tissue culture, AFB and PCR when chronic or atypical' },
    { id: 'harvest', label: 'Harvest related (too deep, repeated harvest, thin skin)', clue: 'never closed or slow from the start; fat or deep dermis seen', test: 'Operation note; assess for regrafting' },
    { id: 'perfusion', label: 'Perfusion and mechanical', clue: 'lower limb; oedema; weight-bearing; joint movement; tight clothing', test: 'Pulses, ABPI, duplex' },
    { id: 'systemic', label: 'Systemic (diabetes, anaemia, SCD, malnutrition, zinc / vitamin C, organ failure, HIV, medicines, smoking)', clue: 'the patient factors in section D', test: 'The tiered tests' },
    { id: 'malignancy', label: 'Malignancy (squamous cell carcinoma, keratoacanthoma)', clue: 'nodule, rolled edge, rapid growth, pain, bleeding — even within weeks to months of the harvest', test: 'URGENT biopsy', mustExclude: true, referrals: refer(UNIT.histopathology, 'urgent') },
    { id: 'behavioural', label: 'Behavioural and access', clue: 'straight or bizarre edges; scratching; missed dressings; harmful products; cost', test: 'A private, non-judgemental discussion' },
  ],
  bundle: () => [
    { id: 'photo', label: 'Calibrated photograph taken (scale in view)' },
    { id: 'audit', label: 'Product audit done — asked about hydrogen peroxide, undiluted antiseptics, dry gauze, neomycin and honey' },
    { id: 'contact', label: 'Contact layer left in place, soaked before removal, no adhesive on new skin' },
    { id: 'tier1', label: 'Tier 1 tests sent (FBC, glucose / HbA1c, E/U/Cr, LFT with albumin, CRP, genotype, HIV offered)' },
    { id: 'biopsy', label: 'Biopsy taken: edge in formalin, perilesional skin for immunofluorescence NOT in formalin, fresh tissue for culture', when: (a) => biopsyReasons(F(a)).length > 0, urgent: true },
    { id: 'pain_itch', label: 'Pain and itch controlled' },
  ],
};

/** For the review panel: the tests that apply now, in tier order. */
export const donorTiers = (a: Answers, ageYears: number | null) => {
  const f = donorFindings(a, ageYears);
  return { f, tier1: tier1(f), tier2: tier2(f), biopsy: biopsyReasons(f), urgent: urgentBiopsy(f), gate: steroidGate(f), differential: differential(f), prevention: preventionFlags(f) };
};
