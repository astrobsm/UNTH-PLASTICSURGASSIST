/**
 * Hidradenitis suppurativa review.
 *
 * Ported from the owner's "HS Care-Planning Assistant" protocol v1.0
 * (December 2026; North American 2019, European S2k / EHSF 2024 and BAD 2018
 * guidance, adapted for resource-limited settings), as built and
 * owner-confirmed in CAREBRIDGE (src/domains/derm-rheum/hs). Every dose,
 * duration and caution is the protocol's own wording — do not change one
 * without the owner. The per-area counts are collected as totals here (the
 * sum gives the same IHS4) to keep the review quick.
 */
import { ans, has, multi, n, num, sel, text } from '../templates/common';
import type { AgeProfile } from '../templates/paediatric';
import type { Answers, FlagRule, PlanRule, ScoreDef, TemplateSection } from '../templates/types';
import type { InfectionKind, PainSeverity } from '../prescribing/quickPacks';
import type { ConditionHandout, ConditionReviewDef, HandoutLang } from './types';
import { finishHandout, handoutT, HANDOUT_LANGS } from './handoutLanguages';
import { refer, UNIT } from './referralUnits';

export const HS_ID = 'hidradenitis';
const RED = 'hs_red', PT = 'hs_pt', EXT = 'hs_ext', QOL = 'hs_qol', RES = 'hs_res';
export const HS_PROTOCOL = "Owner's HS care-planning protocol v1.0 (Dec 2026)";

export const HS_AREAS = ['Left armpit', 'Right armpit', 'Under the left breast', 'Under the right breast', 'Left groin', 'Right groin', 'Genital', 'Perianal', 'Buttocks (gluteal)', 'Pubic', 'Other area'];
const TYPICAL = HS_AREAS.slice(0, 10);
export const HS_HURLEY = [
  'I — nodules / abscesses, no tunnels or scarring',
  'II — tunnels and scarring, lesions widely separated',
  'III — diffuse, or interconnected tunnels across the area',
];
const HS_EMERGENCY = [
  'Confused or drowsy',
  'Necrotising infection signs (pain out of proportion, necrosis, crepitus, bullae, numb skin, rapid spread)',
  "Perineal / genital spreading swelling with systemic illness (? Fournier's)",
  'Thoughts of self-harm (PHQ-9 item 9 above 0, or disclosed)',
  'Severe drug reaction (anaphylaxis, SJS / TEN, jaundice on rifampicin, bloody diarrhoea on clindamycin)',
];
const FINDINGS = [
  'Surrounding cellulitis', 'Hypergranulation', 'Single very painful fluctuant abscess', 'Non-healing ulcer over 3 months', 'Rapidly growing / exophytic / bleeding lesion',
  'Fistula to urethra / rectum / bladder', 'Genital or limb lymphoedema', 'Proteinuria, oedema or rising creatinine', 'Bowel symptoms', 'Joint pain / back stiffness',
  'Neuropathic pain (burning, shooting)', 'PCOS features (irregular periods, hirsutism, acne, acanthosis)', 'Premenstrual flares',
];
export const HS_UNAVAILABLE = [
  'Biologics (adalimumab / biosimilar, secukinumab, bimekizumab, infliximab)', 'Rifampicin', 'Lymecycline / minocycline', 'Intralesional triamcinolone',
  'Silver nitrate', 'Dapsone', 'Acitretin', 'Moxifloxacin / IV ertapenem', 'Spironolactone', 'Deroofing in this clinic', 'Theatre (wide excision)', 'Laser',
  'Dietitian / weight programme', 'Psychological support service',
];

// ── The protocol's medicines (Section 7 wording) ───────────────────────

const RX = {
  wash: 'Chlorhexidine 4% or benzoyl peroxide 5–10% wash to the affected areas, topical, once daily, ongoing (leave on 1–2 min, then rinse; irritation; benzoyl peroxide bleaches fabric)',
  clindaTopical: 'Clindamycin 1% solution / gel to the whole affected area (not only the lesions), topical, twice daily for 12 weeks (combine with the benzoyl peroxide wash; stop while on an oral antibiotic)',
  triamcinolone: 'Triamcinolone acetonide 10 mg/mL, 0.2–1 mL into each painful inflamed nodule (max 40 mg per session), intralesional, once; repeat after 2–4 weeks if needed (skin atrophy and hypopigmentation, more visible on darker skin)',
  resorcinol: 'Option: Resorcinol 15% cream to the lesions, topical, once or twice daily (keratolytic; off-label in many places)',
  silverNitrate: 'Silver nitrate stick to the hypergranulating tissue only (protect the surrounding skin), every 3–7 days until flat (exuberant granulation usually means a tunnel underneath: plan deroofing)',
  clobetasol: 'Clobetasol propionate 0.05% to the granulation tissue, topical, once daily, up to 1–2 weeks (short course only)',
  doxycycline: 'Doxycycline 100 mg oral twice daily (or once daily if GI upset) for 12 weeks (take with water, upright, not at bedtime; photosensitivity; separate from iron, zinc, calcium and antacids by 2–3 h; not in pregnancy, breastfeeding or under 12 years). Before: pregnancy test in a woman who could be pregnant; contraception counselling',
  lymecycline: 'Lymecycline 408 mg oral once daily for 12 weeks (as doxycycline)',
  clindaRif: 'Clindamycin 300 mg + rifampicin 300 mg oral twice daily (or rifampicin 600 mg once daily) for 10–12 weeks (never rifampicin alone, never in undiagnosed TB; hormonal contraception unreliable — condoms / IUD during and for 4 weeks after; lowers many drug levels — antiretrovirals, warfarin, anticonvulsants, azoles; orange urine, tears, sweat; stop and seek care for severe or bloody diarrhoea). Before: exclude active TB, baseline ALT, HIV on ART — check interactions with the HIV clinic. ALT at 4 weeks',
  amoxClav: 'Amoxicillin-clavulanate 625 mg oral three times daily for 7 days (flare with surrounding cellulitis; adjust to the swab culture)',
  clindaCellulitis: 'Clindamycin 300–450 mg oral four times daily for 7 days (penicillin allergy; adjust to the swab culture)',
  metformin: 'Metformin 500 mg once daily with food, increasing weekly by 500 mg to 1 g twice daily (1.5–2 g/day), oral, ongoing (avoid if eGFR under 30; reduce the dose if eGFR 30–45; GI upset; B12 yearly on long-term use)',
  spironolactone: 'Option: Spironolactone 50 mg, increasing to 100–150 mg, oral, once daily (women only; contraception required; not in pregnancy; potassium and creatinine at baseline)',
  coc: 'Combined oral contraceptive with an anti-androgenic progestin (ethinylestradiol with cyproterone acetate or drospirenone), daily (not with migraine with aura, VTE risk, smoker over 35 or uncontrolled hypertension; avoid progestin-only methods)',
  zinc: 'Option: Zinc gluconate 90 mg/day oral daily with food, maintenance (GI upset; copper deficiency long term; separate from doxycycline by 2–3 h)',
  adalimumab: 'Adalimumab (or biosimilar) 160 mg week 0, 80 mg week 2, then 40 mg weekly or 80 mg every 2 weeks from week 4, subcutaneous; assess at week 12–16 (serious infections; no live vaccines; biosimilar usually the most affordable). Before: TB screen, HBsAg ± anti-HBc, hepatitis C, HIV, FBC, LFTs, pregnancy test, vaccinations',
  otherBiologics: 'Other biologics (specialist choice): secukinumab 300 mg weeks 0–4 then every 4 weeks; bimekizumab 320 mg every 2 weeks to week 16 then every 4 weeks; infliximab 5 mg/kg IV weeks 0, 2, 6 then every 4–8 weeks (off-label). IL-17 agents: caution with inflammatory bowel disease',
  severeNoBio: 'Severe HS without a biologic: clindamycin + rifampicin 10–12 weeks; specialist options — rifampicin + moxifloxacin + metronidazole 6–12 weeks (QT, neuropathy), ertapenem 1 g IV once daily 6 weeks (rescue / bridge to surgery), dapsone 50–150 mg daily (G6PD first), acitretin 0.3–0.5 mg/kg/day (teratogenic for 3 years)',
  prednisolone: 'Option: Prednisolone 0.5 mg/kg/day oral, taper over 2–3 weeks — bridge only; avoid repeated courses; monitor glucose and BP',
};

// ── helpers ──────────────────────────────────────────────────────────────

const list = (a: Answers, s: string, q: string): string[] => (Array.isArray(ans(a, s, q)) ? ans(a, s, q) : []).filter((x: string) => x !== 'None' && x !== 'None known');
const emergency = (a: Answers) => list(a, RED, 'emergency');
const findings = (a: Answers) => list(a, EXT, 'findings');
const finding = (a: Answers, prefix: string) => findings(a).some(f => f.startsWith(prefix));
const conds = (a: Answers) => list(a, PT, 'conditions');
const failed = (a: Answers) => list(a, PT, 'failed');
const failedHas = (a: Answers, p: string) => failed(a).some(f => f.startsWith(p));
const off = (a: Answers, p: string) => list(a, RES, 'unavailable').some(u => u.startsWith(p));
const female = (a: Answers) => has(a, PT, 'sex', 'Female');
const pregnant = (a: Answers) => female(a) && ['Pregnant', 'Possibly pregnant'].includes(ans(a, PT, 'pregnancy'));
const breastfeeding = (a: Answers) => female(a) && has(a, PT, 'breastfeeding', 'Yes');
const tb = (a: Answers): string => String(ans(a, PT, 'tb') || '');
const tbUnknown = (a: Answers) => !tb(a) || tb(a) === 'Unknown';
const flare = (a: Answers) => has(a, EXT, 'flare', 'Yes — acute flare now');
const penAllergy = (a: Answers) => list(a, PT, 'drug_allergy').includes('Penicillin');

export function hsBmi(a: Answers): number | null {
  const w = n(a, PT, 'weight'), h = n(a, PT, 'height');
  return w && h ? Math.round((w / ((h / 100) ** 2)) * 10) / 10 : null;
}
export function ihs4(a: Answers): number | null {
  const nod = n(a, EXT, 'nodules'), ab = n(a, EXT, 'abscesses'), t = n(a, EXT, 'tunnels');
  return nod === null || ab === null || t === null ? null : nod + ab * 2 + t * 4;
}
const ihs4Band = (v: number) => (v <= 3 ? 'mild' : v <= 10 ? 'moderate' : 'severe');
export function hurley(a: Answers): 1 | 2 | 3 | null {
  const h = String(ans(a, EXT, 'hurley') || '');
  return h.startsWith('III') ? 3 : h.startsWith('II') ? 2 : h.startsWith('I') ? 1 : null;
}

/** Protocol 2.5: the higher of the Hurley and IHS4 categories, raised for refractory disease. */
export function hsCategory(a: Answers): { cat: 'mild' | 'moderate' | 'severe' | null; because: string[] } {
  const rank = { mild: 1, moderate: 2, severe: 3 } as const;
  let cat: 'mild' | 'moderate' | 'severe' | null = null;
  const because: string[] = [];
  const up = (c: 'mild' | 'moderate' | 'severe', why: string) => { if (!cat || rank[c] > rank[cat]) cat = c; because.push(why); };
  const h = hurley(a), s = ihs4(a);
  if (h === 3) up('severe', 'Hurley III'); else if (h === 2) up('moderate', 'Hurley II');
  if (s !== null) { if (s >= 11) up('severe', `IHS4 ${s} (11 or more)`); else if (s >= 4) up('moderate', `IHS4 ${s} (4–10)`); }
  if (!cat && h === 1 && (s === null || s <= 3)) { cat = 'mild'; because.push(s === null ? 'Hurley I' : `Hurley I and IHS4 ${s}`); }
  if (!cat && h === null && s !== null && s <= 3) { cat = 'mild'; because.push(`IHS4 ${s}`); }
  const sys = failed(a).filter(f => /^(Tetracycline|Clindamycin \+ rifampicin|Biologic)/.test(f)).length;
  if ((cat as string | null) === 'moderate' && sys >= 2) up('severe', 'failed 2 adequate systemic courses');
  const dlqi = n(a, QOL, 'dlqi');
  if (dlqi !== null && dlqi >= 11 && sys >= 1) up('severe', `DLQI ${dlqi} despite an adequate systemic course`);
  return { cat, because };
}
const cat = (a: Answers) => hsCategory(a).cat;

/** Why a protocol medicine is not for this patient (protocol exclusions), or null. */
export function hsExclusion(drug: 'tetracycline' | 'rifampicin' | 'spironolactone' | 'coc' | 'biologic' | 'metformin' | 'ibuprofen' | 'amoxclav', a: Answers, age: AgeProfile): string | null {
  const preg = pregnant(a);
  switch (drug) {
    case 'tetracycline':
      if (preg) return 'pregnancy (possible or confirmed)';
      if (breastfeeding(a)) return 'breastfeeding';
      if (age.ageYears !== null && age.ageYears < 12) return 'under 12 years';
      if (failedHas(a, 'Tetracycline')) return 'already failed a 12-week course';
      return null;
    case 'rifampicin':
      if (tb(a) === 'Active') return 'active TB — never outside a TB regimen';
      if (tbUnknown(a)) return 'TB status not known — exclude active TB first';
      if (preg) return 'pregnancy (specialist decision only)';
      if (off(a, 'Rifampicin')) return 'not available / not affordable here';
      return null;
    case 'spironolactone':
      if (!female(a)) return 'women only';
      if (preg || has(a, PT, 'pregnancy', 'Planning a pregnancy')) return 'pregnancy or planning one';
      if (breastfeeding(a)) return 'breastfeeding';
      return null;
    case 'coc':
      if (!female(a)) return 'women only';
      if (preg) return 'pregnancy';
      if (has(a, PT, 'smoker', 'Yes') && (age.ageYears ?? 0) > 35) return 'smoker over 35';
      return null;
    case 'biologic':
      if (tb(a) === 'Active') return 'active TB — treat TB first';
      if (tbUnknown(a)) return 'TB status not known — TB screen first';
      if (age.ageYears !== null && age.ageYears < 12) return 'under 12 years — specialist only';
      if (off(a, 'Biologics')) return 'not available / not affordable here';
      return null;
    case 'metformin': { const e = n(a, PT, 'egfr'); return e !== null && e < 30 ? `eGFR ${e}` : null; }
    case 'ibuprofen': {
      const e = n(a, PT, 'egfr');
      if (preg) return 'pregnancy';
      if (conds(a).includes('Kidney disease') || (e !== null && e < 60)) return 'renal impairment';
      if (list(a, PT, 'drug_allergy').includes('NSAID')) return 'NSAID allergy';
      return null;
    }
    case 'amoxclav': return penAllergy(a) ? 'penicillin allergy' : null;
  }
}
const ok = (d: Parameters<typeof hsExclusion>[0], a: Answers, age: AgeProfile) => hsExclusion(d, a, age) === null;

// ── sections ────────────────────────────────────────────────────────────

const sections = (age: AgeProfile): TemplateSection[] => [
  {
    id: RED, title: 'Red flags — check first',
    subtitle: 'Sepsis, necrotising infection, Fournier\'s, self-harm and severe drug reactions come before routine HS care.',
    questions: [
      num('temp', 'Temperature', '°C', { required: true }),
      num('hr', 'Heart rate', '/min', { required: true }),
      num('rr', 'Respiratory rate', '/min'),
      num('sbp', 'Systolic blood pressure', 'mmHg', { required: true }),
      num('hb', 'Haemoglobin', 'g/dL'),
      multi('emergency', 'Emergency findings', ['None', ...HS_EMERGENCY], { required: true, redFlags: HS_EMERGENCY }),
    ],
  },
  {
    id: EXT, title: 'Extent and staging',
    subtitle: 'Count from the examination (never a photo alone). Totals across all areas give the IHS4.',
    questions: [
      multi('areas', 'Areas affected', HS_AREAS, { required: true }),
      num('nodules', 'Inflammatory nodules (total)', 'n', { required: true }),
      num('abscesses', 'Abscesses (total)', 'n', { required: true }),
      num('tunnels', 'Draining tunnels (total)', 'n', { required: true }),
      sel('hurley', 'Hurley stage (worst area)', HS_HURLEY, { required: true }),
      sel('chronic', 'Recurrence', ['Yes — 2 or more episodes in 6 months', 'No — first episode', 'Not sure'], { required: true }),
      sel('flare', 'Acute flare now', ['No', 'Yes — acute flare now'], { required: true }),
      multi('findings', 'Other findings', ['None', ...FINDINGS], { redFlags: ['Non-healing ulcer over 3 months', 'Rapidly growing / exophytic / bleeding lesion', 'Fistula to urethra / rectum / bladder'] }),
    ],
  },
  {
    id: PT, title: 'The patient and safe prescribing',
    subtitle: 'These answers decide which protocol medicines are safe.',
    questions: [
      sel('sex', 'Sex', ['Female', 'Male'], { required: true }),
      sel('pregnancy', 'Pregnancy', ['Not pregnant', 'Pregnant', 'Possibly pregnant', 'Planning a pregnancy', 'Unknown'], { required: true, showIf: { q: 'sex', in: ['Female'] } }),
      sel('breastfeeding', 'Breastfeeding', ['No', 'Yes'], { showIf: { q: 'sex', in: ['Female'] } }),
      num('weight', 'Weight', 'kg', { required: true }),
      num('height', 'Height', 'cm', { required: true }),
      sel('smoker', 'Smokes', ['No', 'Yes'], { required: true }),
      multi('conditions', 'Conditions', ['None', 'Diabetes', 'HIV', 'Kidney disease', 'Liver disease', 'Sickle cell disease', 'Inflammatory bowel disease'], { required: true }),
      num('egfr', 'eGFR', 'mL/min/1.73m²'),
      sel('tb', 'TB status', ['None / screen negative', 'Past, treated', 'Latent', 'Active', 'Unknown'], { required: true, redFlags: ['Active'] }),
      sel('g6pd', 'G6PD', ['Normal', 'Deficient', 'Not known']),
      multi('failed', 'Adequate courses already tried that did not work', ['None', 'Topical clindamycin 12 weeks', 'Tetracycline 12 weeks', 'Clindamycin + rifampicin 10–12 weeks', 'Biologic'], { required: true }),
      multi('current', 'Taking now', ['None', 'Tetracycline', 'Spironolactone', 'Acitretin', 'Rifampicin', 'Hormonal contraception', 'Antiretrovirals', 'Warfarin']),
      multi('drug_allergy', 'Drug allergies', ['None known', 'Penicillin', 'NSAID', 'Clindamycin', 'Tetracycline', 'Sulfonamide'], { required: true }),
      text('allergies', 'Other allergies / reactions', { placeholder: 'Drug and reaction' }),
    ],
  },
  {
    id: QOL, title: 'Pain, quality of life and mood',
    subtitle: age.under13 ? 'Ask the child and the parent.' : 'PHQ-2 at every visit; PHQ-9 if 3 or more.',
    questions: [
      num('pain', 'Pain (worst in the last 24 h)', '/10', { required: true }),
      num('dlqi', 'DLQI', '/30'),
      num('phq2', 'PHQ-2', '/6', { required: true }),
      num('phq9', 'PHQ-9 (if PHQ-2 is 3 or more)', '/27'),
    ],
  },
  {
    id: RES, title: 'What is available',
    subtitle: 'Tick what this patient cannot get or afford — the plan moves to the next option and records the gap.',
    questions: [multi('unavailable', 'Not available / not affordable', ['None', ...HS_UNAVAILABLE])],
  },
];

// ── scores ───────────────────────────────────────────────────────────────

const scores = (): ScoreDef[] => [
  { id: 'ihs4', label: 'IHS4', reference: 'Zouboulis 2017 — nodules + 2 × abscesses + 4 × draining tunnels',
    compute: (a) => { const s = ihs4(a); return s === null ? null : { value: s, band: ihs4Band(s), tone: s >= 11 ? 'danger' : s >= 4 ? 'warn' : 'ok' }; } },
  { id: 'hs_category', label: 'Plan category', reference: HS_PROTOCOL,
    compute: (a) => { const c = hsCategory(a); return c.cat === null ? null : { value: c.cat.toUpperCase(), band: c.because.join('; '), tone: c.cat === 'severe' ? 'danger' : c.cat === 'moderate' ? 'warn' : 'ok' }; } },
  { id: 'hs_an', label: 'AN count', reference: 'HiSCR needs a baseline AN count of 3 or more',
    compute: (a) => { const nod = n(a, EXT, 'nodules'), ab = n(a, EXT, 'abscesses'); return nod === null || ab === null ? null : { value: nod + ab, band: nod + ab >= 3 ? 'HiSCR can be used' : 'too few for HiSCR', tone: 'ok' }; } },
];

// ── alerts (protocol Section 6) ──────────────────────────────────────────

const sepsis = (a: Answers) => {
  const t = n(a, RED, 'temp');
  const abnormalT = t !== null && (t >= 38.3 || t < 36);
  const other = (n(a, RED, 'hr') ?? 0) > 100 || (n(a, RED, 'rr') ?? 0) > 22 || (n(a, RED, 'sbp') !== null && n(a, RED, 'sbp')! <= 100) || emergency(a).includes('Confused or drowsy');
  return abnormalT && other;
};

const flags = (): FlagRule[] => [
  { severity: 'urgent', text: 'Sepsis features — same-day admission: sepsis pathway (cultures, IV antibiotics within 1 h, fluids, source control)', when: sepsis },
  { severity: 'urgent', text: 'Necrotising infection or spreading perineal swelling — surgical emergency: same-day exploration and debridement (open the Fournier review)', when: (a) => emergency(a).some(e => /Necrotising|Fournier/.test(e)) },
  { severity: 'urgent', text: 'Thoughts of self-harm — same-day mental health safety assessment', when: (a) => emergency(a).some(e => e.startsWith('Thoughts of self-harm')) },
  { severity: 'urgent', text: 'Severe anaemia (Hb under 7 g/dL) — same-day assessment; transfusion per guideline', when: (a) => n(a, RED, 'hb') !== null && n(a, RED, 'hb')! < 7 },
  { severity: 'urgent', text: 'Severe drug reaction — stop the drug now; same-day assessment', when: (a) => emergency(a).some(e => e.startsWith('Severe drug reaction')) },
  { severity: 'warning', text: 'Possible squamous cell carcinoma — biopsy within 2 weeks (especially long-standing gluteal / perianal disease in men)', when: (a) => finding(a, 'Non-healing ulcer') || finding(a, 'Rapidly growing') },
  { severity: 'warning', text: "Fistula, or perianal disease with bowel symptoms (? Crohn's) — colorectal / gastroenterology review within 2 weeks", when: (a) => finding(a, 'Fistula') || (finding(a, 'Bowel symptoms') && list(a, EXT, 'areas').includes('Perianal')) },
  { severity: 'warning', text: 'Proteinuria, oedema or rising creatinine (? amyloidosis) — urine protein, creatinine; renal review within 2 weeks', when: (a) => finding(a, 'Proteinuria') },
  { severity: 'warning', text: 'Genital or limb lymphoedema — specialist review within 2 weeks', when: (a) => finding(a, 'Genital or limb lymphoedema') },
  { severity: 'urgent', text: 'Pregnant while taking a teratogen (tetracycline, spironolactone or acitretin) — stop it and counsel; obstetric review', when: (a) => pregnant(a) && list(a, PT, 'current').some(d => ['Tetracycline', 'Spironolactone', 'Acitretin'].includes(d)) },
  { severity: 'warning', text: 'Active TB — TB programme referral; no rifampicin-based HS course or biologic until treated', when: (a) => tb(a) === 'Active' },
  { severity: 'warning', text: 'PHQ-2 of 3 or more — complete a PHQ-9 today', when: (a) => (n(a, QOL, 'phq2') ?? 0) >= 3 && n(a, QOL, 'phq9') === null },
  { severity: 'warning', text: 'Moderate depression (PHQ-9 10–19) — mental health review within 2 weeks', when: (a) => { const p = n(a, QOL, 'phq9'); return p !== null && p >= 10 && p <= 19; } },
];

// ── plan (protocol Section 5) ────────────────────────────────────────────

const W = 'Surgical / wound management', INF = 'Infection control and antimicrobials', MET = 'Comorbidity and metabolic optimisation', INV = 'Investigations';
const P = HS_PROTOCOL;

const plan = (age: AgeProfile): PlanRule[] => {
  const moderateStep = (a: Answers): 'tetra' | 'cr' | 'severe' => {
    if (!failedHas(a, 'Tetracycline') && ok('tetracycline', a, age)) return 'tetra';
    if (!failedHas(a, 'Clindamycin + rifampicin')) return 'cr';
    return 'severe';
  };
  const severePath = (a: Answers) => cat(a) === 'severe' || (cat(a) === 'moderate' && moderateStep(a) === 'severe');
  const childbearing = (a: Answers) => female(a) && (age.ageYears === null || (age.ageYears >= 12 && age.ageYears < 50));
  return [
    // Core bundle
    { domain: W, text: `Core: ${RX.wash}`, why: P, when: () => true },
    { domain: W, text: 'Draining lesions: non-adherent absorbent dressing (foam or alginate; else non-adherent gauze with a paraffin gauze contact layer), changed at strike-through; barrier cream to the surrounding skin; tubular bandage or breathable tape, no adhesive on inflamed skin', why: P, when: (a) => (n(a, EXT, 'tunnels') ?? 0) > 0 || finding(a, 'Hypergranulation') },
    { domain: W, text: (a) => (off(a, 'Silver nitrate') ? RX.clobetasol : RX.silverNitrate), why: P, when: (a) => finding(a, 'Hypergranulation') },
    // Acute flare
    { domain: W, text: `Acute flare (1–3 inflamed nodules): ${RX.triamcinolone}`, why: P, when: (a) => flare(a) && !off(a, 'Intralesional triamcinolone') },
    { domain: W, text: 'Single very painful fluctuant abscess: incision and drainage FOR RELIEF ONLY (packing not routinely needed); recurrence is expected — plan deroofing at this site', why: `${P} — I&D is never definitive`, when: (a) => flare(a) && finding(a, 'Single very painful fluctuant abscess') },
    { domain: INF, text: (a) => (ok('amoxclav', a, age) ? RX.amoxClav : RX.clindaCellulitis), why: P, when: (a) => flare(a) && finding(a, 'Surrounding cellulitis') },
    { domain: INV, kind: 'investigation', text: 'Swab for MCS before antibiotics', when: (a) => finding(a, 'Surrounding cellulitis') },
    // Mild
    { domain: W, text: `Mild HS, first line: ${RX.clindaTopical}`, why: P, when: (a) => cat(a) === 'mild' },
    { domain: W, text: `Painful inflamed nodules: ${RX.triamcinolone}`, why: P, when: (a) => cat(a) === 'mild' && !flare(a) && !off(a, 'Intralesional triamcinolone') },
    { domain: W, text: RX.resorcinol, why: P, when: (a) => cat(a) === 'mild' },
    { domain: W, text: 'Nodule recurring at the same site 2–3 times: deroofing of that lesion', why: P, when: (a) => cat(a) === 'mild' },
    // Moderate ladder
    { domain: INF, text: `Moderate HS, step 1: ${RX.doxycycline}; stop topical clindamycin, keep the wash. Alternative: ${RX.lymecycline}`, why: P, when: (a) => cat(a) === 'moderate' && moderateStep(a) === 'tetra' },
    { domain: INF, text: (a) => (ok('rifampicin', a, age) ? `Moderate HS, step 2: ${RX.clindaRif}` : `Rifampicin not for this patient (${hsExclusion('rifampicin', a, age)}): clindamycin 300 mg twice daily alone (less evidence), or the severe pathway`), why: P, when: (a) => cat(a) === 'moderate' && moderateStep(a) === 'cr' },
    { domain: W, text: 'Deroofing of persistent / recurrent tunnels and nodules under local anaesthesia, in parallel with medical treatment; heals by secondary intention in 2–6 weeks with daily dressings. Local excision for a single well-defined recurring area', why: `${P} — tunnels do not resolve with medicines alone`, when: (a) => cat(a) === 'moderate' || cat(a) === 'severe' },
    { domain: INF, text: 'After the antibiotic course: no continuous long-term antibiotics; maintenance with the wash, zinc, metformin / hormonal treatment where indicated, intralesional steroid for flares and procedures for fixed lesions. Escalate if relapse is within 3 months', why: P, when: (a) => cat(a) === 'moderate' },
    // Severe
    { domain: INF, text: (a) => (ok('biologic', a, age) ? `Severe HS: ${RX.adalimumab}` : `Biologic not for this patient now (${hsExclusion('biologic', a, age)}). ${RX.severeNoBio}`), why: P, when: severePath },
    { domain: INF, text: RX.otherBiologics, why: P, when: (a) => severePath(a) && ok('biologic', a, age) },
    { domain: MET, text: RX.prednisolone, why: P, when: severePath },
    { domain: W, text: (a) => `Wide local excision of the whole affected hair-bearing area (secondary intention, split-skin graft or flap) once inflammation is reduced medically; physiotherapy (shoulder abduction) after axillary surgery; continue medical treatment after${off(a, 'Theatre') ? ' — theatre not available here: refer to plastics / general surgery' : ''}`, why: `${P} — the only potentially curative option for fixed tunnels`, when: severePath },
    { domain: MET, text: 'Before surgery: optimise glucose, haemoglobin, nutrition (albumin) and stop smoking', when: severePath },
    { domain: INV, kind: 'investigation', text: 'Screen for complications of severe disease: FBC (anaemia), albumin, urine protein and renal function (amyloidosis)', when: severePath },
    { domain: INV, kind: 'investigation', text: 'TB screen: symptom screen and chest X-ray, ± GeneXpert; IGRA or Mantoux before a biologic', priority: 'urgent', why: 'Before rifampicin or a biologic (TB-endemic setting)', when: (a) => tbUnknown(a) && (severePath(a) || (cat(a) === 'moderate' && moderateStep(a) !== 'tetra')) },
    { domain: INV, kind: 'investigation', text: 'Hepatitis B (HBsAg ± anti-HBc), hepatitis C, LFTs before a biologic', when: severePath },
    // Adjuncts
    { domain: MET, text: (a) => (ok('metformin', a, age) ? `${RX.metformin}${(n(a, PT, 'egfr') ?? 99) <= 45 ? ' — eGFR 30–45: reduce the dose' : ''}` : 'Metformin not for this patient (eGFR under 30)'), why: P, when: (a) => (hsBmi(a) ?? 0) >= 30 || conds(a).includes('Diabetes') || finding(a, 'PCOS') },
    { domain: MET, text: (a) => (ok('coc', a, age) ? RX.coc : `Combined pill not suitable (${hsExclusion('coc', a, age)})`), why: P, when: (a) => female(a) && (finding(a, 'Premenstrual') || finding(a, 'PCOS')) },
    { domain: MET, text: RX.spironolactone, why: P, when: (a) => female(a) && (finding(a, 'Premenstrual') || finding(a, 'PCOS')) && ok('spironolactone', a, age) && !off(a, 'Spironolactone') },
    { domain: MET, text: RX.zinc, why: P, when: (a) => cat(a) !== null },
    { domain: 'Counselling, education and consent', text: 'Rifampicin makes her hormonal contraception unreliable: condoms / IUD during and for 4 weeks after', when: (a) => list(a, PT, 'current').includes('Hormonal contraception') && cat(a) === 'moderate' && moderateStep(a) === 'cr' },
    { referrals: refer(UNIT.infectious), domain: MET, text: 'HIV clinic: CD4 and viral load; check every new HS drug (especially rifampicin) against the ART regimen; higher infection risk with biologics', when: (a) => conds(a).includes('HIV') },
    { referrals: refer(UNIT.gastro), domain: MET, text: 'Bowel symptoms / IBD: gastroenterology assessment (IL-17 biologics need caution)', when: (a) => conds(a).includes('Inflammatory bowel disease') || finding(a, 'Bowel symptoms') },
    { domain: MET, text: 'Joint pain / back stiffness: assess for spondyloarthritis', when: (a) => finding(a, 'Joint pain') },
    { referrals: refer(UNIT.haematology), domain: MET, text: 'Sickle cell disease: avoid dehydration with procedures; infection risk; haematology input before major surgery', when: (a) => conds(a).includes('Sickle cell disease') },
    { domain: MET, text: 'Pregnancy: washes, topical clindamycin, intralesional triamcinolone, oral clindamycin, amoxicillin(-clavulanate), erythromycin / azithromycin, metformin, minor surgery under local and paracetamol are allowed; review postpartum', when: pregnant },
    { referrals: refer(UNIT.paedEndocrinology), domain: MET, text: 'Under 12: paediatric / endocrine review (precocious puberty, obesity); weight-based clindamycin; adalimumab from 12 years and 30 kg (specialist)', when: () => age.ageYears !== null && age.ageYears < 12 },
    // Analgesia
    { domain: 'Analgesia and comfort', text: (a) => `Paracetamol 1 g oral every 6–8 hours as needed (max 4 g/day; 2–3 g/day if low weight, liver disease or alcohol use)${ok('ibuprofen', a, age) ? ' ± ibuprofen 400 mg three times daily with food' : ` — no NSAID (${hsExclusion('ibuprofen', a, age)})`}. Warm compress for acute nodules; avoid long-term opioids`, why: P, when: () => true },
    { domain: 'Analgesia and comfort', text: 'Neuropathic features: consider amitriptyline 10–25 mg at night, or gabapentin (specialist titration)', when: (a) => finding(a, 'Neuropathic') },
    // Lifestyle, mood
    { domain: 'Counselling, education and consent', text: 'HS is chronic and inflammatory — not an infection, not poor hygiene, not contagious; early treatment prevents tunnels and scarring. Clip, don\'t shave over lesions; loose cotton clothing; avoid friction', why: P, when: () => true },
    { domain: 'Counselling, education and consent', text: 'Smoking cessation: brief advice, plus referral or pharmacotherapy if available', when: (a) => has(a, PT, 'smoker', 'Yes') },
    { referrals: refer(UNIT.dietetics), domain: 'Nutrition', text: (a) => `BMI ${hsBmi(a)}: aim for 5–10% weight loss${off(a, 'Dietitian') ? '' : '; dietitian / weight programme'}; avoid a high glycaemic load diet`, when: (a) => (hsBmi(a) ?? 0) >= 25 },
    { referrals: refer(UNIT.psychology), domain: 'Psychological and social care', text: (a) => (off(a, 'Psychological') ? 'Low mood: follow up at each visit with PHQ (no psychological service available here)' : 'Low mood: psychological support / mental health service'), when: (a) => (n(a, QOL, 'phq2') ?? 0) >= 3 || (n(a, QOL, 'phq9') ?? 0) >= 10 },
    // Screening
    { domain: INV, kind: 'investigation', text: 'HbA1c or fasting glucose, fasting lipids, FBC, CRP / ESR; HIV test (opt-out); BMI, waist and BP (baseline, then yearly)', why: P, when: () => true },
    { domain: INV, kind: 'investigation', text: 'Pregnancy test before any teratogen (tetracycline, spironolactone, acitretin)', when: childbearing },
    { domain: INV, kind: 'investigation', text: 'Biopsy for histology, AFB stain and GeneXpert on tissue (atypical picture)', when: (a) => list(a, EXT, 'areas').length > 0 && (!list(a, EXT, 'areas').some(x => TYPICAL.includes(x)) || has(a, EXT, 'chronic', 'No — first episode')) },
    { domain: INV, kind: 'investigation', text: 'Biopsy within 2 weeks of the non-healing / growing lesion (SCC)', priority: 'urgent', when: (a) => finding(a, 'Non-healing ulcer') || finding(a, 'Rapidly growing') },
    { domain: 'Follow-up and safety-netting', text: (a) => `Review in ${flare(a) ? '1–2 weeks (flare)' : cat(a) === 'mild' ? '12 weeks' : '4–6 weeks'}: lesion counts (IHS4), pain, DLQI, PHQ-2, flares, side effects, adherence, photos of the same areas`, why: P, when: () => true },
    { domain: 'Follow-up and safety-netting', text: 'Baseline photos of each affected area (same position, distance and lighting)', when: () => true },
  ];
};

// ── patient handout (plain words; English, Igbo, Pidgin) ───────────────────────────────

export function hsHandout(a: Answers, age: AgeProfile, lang: HandoutLang = 'en'): ConditionHandout | null {
  const c = cat(a);
  if (!c) return null;
  const T = handoutT(lang);
  const kid = age.under16;
  const step: 'tetra' | 'cr' | 'severe' = !failedHas(a, 'Tetracycline') && ok('tetracycline', a, age) ? 'tetra' : !failedHas(a, 'Clindamycin + rifampicin') ? 'cr' : 'severe';
  const severePath = c === 'severe' || (c === 'moderate' && step === 'severe');
  const sections: ConditionHandout['sections'] = [];
  sections.push({ title: 'About HS', lines: [
    'Hidradenitis suppurativa (HS) causes painful lumps, boils and tunnels under the skin, mostly in the armpits, groin and buttocks.',
    'It is a long-term inflammation of the skin. It is NOT an infection, NOT caused by poor washing, and you cannot catch it or pass it on.',
    'Early treatment helps prevent tunnels and scars.',
  ] });
  const daily = [
    'Wash the affected areas once a day with the antiseptic wash (chlorhexidine or benzoyl peroxide). Leave it on for 1 to 2 minutes, then rinse.',
    'Benzoyl peroxide can bleach towels and clothes.',
    'Clip the hair over the lumps; do not shave.',
    'Wear loose cotton clothes. Avoid tight clothes that rub.',
  ];
  if ((n(a, EXT, 'tunnels') ?? 0) > 0 || finding(a, 'Hypergranulation')) daily.push('Cover draining areas with the dressing we gave you and change it when it soaks through. Use barrier cream on the skin around it. Do not stick tape on inflamed skin.');
  sections.push({ title: 'Every day', lines: daily });
  const tx: string[] = [];
  if (c === 'mild') tx.push('Put the clindamycin lotion or gel on the whole affected area (not only the lumps) twice a day for 12 weeks, together with the wash.');
  if (c === 'moderate' && step === 'tetra') tx.push(
    'You will take antibiotic tablets (doxycycline) for 12 weeks. Stop the clindamycin lotion but keep using the wash.',
    'Swallow the tablet with water, sitting up, and not at bedtime. Your skin burns more easily in the sun.',
    'Keep 2 to 3 hours between this tablet and iron, zinc, calcium or antacid medicines.',
  );
  if (c === 'moderate' && step === 'cr' && ok('rifampicin', a, age)) tx.push(
    'You will take two antibiotics (clindamycin and rifampicin) for 10 to 12 weeks. Never take the rifampicin on its own.',
    'Rifampicin turns urine, tears and sweat orange. This is harmless.',
    ...(female(a) ? ['Rifampicin stops the contraceptive pill working. Use condoms or a coil (IUD) during the course and for 4 weeks after.'] : []),
    'Rifampicin changes how many other medicines work. Tell every doctor and pharmacist you are taking it.',
  );
  if (c === 'moderate' || c === 'severe') tx.push('Tunnels do not go away with medicines alone. A small operation under local anaesthetic (deroofing) opens them. It heals in 2 to 6 weeks with daily dressings.');
  if (severePath) tx.push('Your HS is severe. A specialist will plan stronger treatment, and an operation to remove the affected skin once the inflammation is calmer.');
  if (c === 'moderate') tx.push('After the antibiotic course, you do not stay on antibiotics. Keep up the wash and daily care.');
  if (tx.length) sections.push({ title: kid ? 'Your child\'s treatment' : 'Your treatment', lines: tx });
  sections.push({ title: 'Flare plan', lines: [
    'A flare is when new painful lumps come up.',
    'A warm compress on a painful lump can ease it. Take the pain medicine we prescribed.',
    'Come to the clinic early in a flare: an injection into a painful lump can settle it.',
    'A single very painful boil can be opened to let the pus out. This eases the pain but the lump often comes back in the same place.',
  ] });
  const life: string[] = [];
  if ((hsBmi(a) ?? 0) >= 25) life.push('Losing 5 to 10 percent of your body weight (5 to 10 kg if you weigh 100 kg) makes HS better. Cut down on sugary drinks, sweets and large amounts of starchy food.');
  if (has(a, PT, 'smoker', 'Yes')) life.push('Stop smoking — smoking makes HS worse. Ask us for help.');
  life.push('HS can make you feel low or ashamed. Tell us — we will ask how you feel at every visit, and help is available.');
  sections.push({ title: 'Weight, smoking and feelings', lines: life });
  sections.push({ title: 'Your next visit', lines: [`Come back in ${flare(a) ? '1 to 2 weeks' : c === 'mild' ? '12 weeks' : '4 to 6 weeks'}. We will count the lumps, ask about pain and mood, and take photos.`] });
  sections.push({ title: 'Come back the same day if', lines: [
    'Fever with feeling very unwell, drowsy or confused.',
    'Swelling that spreads fast, very bad pain, or skin turning dark or black — especially around the genitals or back passage.',
    'A severe reaction to a medicine: a rash with blisters or peeling skin, swelling of the face or trouble breathing, yellow eyes, or bloody diarrhoea.',
    'Thoughts of harming yourself.',
  ] });
  // Every title and line goes through T (keyed by its exact English); lines built
  // from lists were translated above.
  return finishHandout({ title: T(kid ? 'Your child\'s HS: a guide for parents' : 'Living with hidradenitis suppurativa (HS)'), sections: sections.map(s => ({ title: T(s.title), lines: s.lines.map(l => T(l)) })) }, lang);
}

const REFS = [
  HS_PROTOCOL + ': North American HS guidelines (Alikhan 2019), European S2k / EHSF guideline (2024 update), BAD guidelines (Ingram 2018), adapted for resource-limited settings',
  'Zouboulis CC et al. IHS4. Br J Dermatol 2017',
  'Kimball AB et al. HiSCR. Br J Dermatol 2014',
];

export const HS_DEF: ConditionReviewDef = {
  id: HS_ID,
  title: 'Hidradenitis suppurativa review',
  short: 'Hidradenitis',
  icon: '🩹',
  subtitle: 'Owner\'s HS protocol v1.0 · IHS4 · Hurley · treatment ladder · safe prescribing',
  description: 'Red flags first, the extent (IHS4 and Hurley give the plan category), safe-prescribing checks (pregnancy, TB, G6PD, eGFR, allergies), pain, DLQI and mood, and what is available — then the protocol\'s ladder: core bundle, flare care, mild / moderate / severe steps, deroofing and wide excision.',
  sections,
  scores: () => scores(),
  flags: () => flags(),
  plan,
  confirmed: 'Content confirmed by the owner (30 Dec 2026): doses from the owner protocol v1.0. Suggestions only: the clinician examines, decides and signs.',
  references: REFS,
  counselling: ['What HS is (not an infection, not hygiene, not contagious)', 'Skin care, clipping not shaving, clothing', 'Weight and smoking', 'The medicine plan and its cautions', 'Deroofing / excision and dressings', 'Contraception with rifampicin, tetracyclines and spironolactone', 'When to come back early'],
  diagnosis: (a) => {
    const areas = list(a, EXT, 'areas');
    if (!areas.length && hurley(a) === null) return null;
    const h = hurley(a), s = ihs4(a), c = hsCategory(a).cat;
    const parts = [`Hidradenitis suppurativa${areas.length ? ` (${areas.join(', ').toLowerCase()})` : ''}`];
    if (h) parts.push(`Hurley ${['', 'I', 'II', 'III'][h]}`);
    if (s !== null) parts.push(`IHS4 ${s} (${ihs4Band(s)})`);
    if (c) parts.push(`plan category ${c}${flare(a) ? ' + acute flare' : ''}`);
    return parts.join('; ');
  },
  infection: (a): InfectionKind | null => (sepsis(a) ? 'ssti_iv' : null),
  pain: (a): PainSeverity | null => { const p = n(a, QOL, 'pain'); return p === null ? null : p >= 7 ? 'severe' : p >= 4 ? 'moderate' : 'mild'; },
  allergies: (a) => [...list(a, PT, 'drug_allergy'), String(ans(a, PT, 'allergies') || '')].filter(Boolean).join('; '),
  comorbidityText: (a) => [conds(a).includes('Diabetes') ? 'diabetes' : '', conds(a).includes('Kidney disease') ? 'CKD' : '', conds(a).includes('Liver disease') ? 'liver disease' : '', pregnant(a) ? 'pregnancy' : ''].filter(Boolean).join(' '),
  nutrition: (a) => ({
    diabetes: conds(a).includes('Diabetes'),
    ckd: conds(a).includes('Kidney disease'),
    liverDisease: conds(a).includes('Liver disease'),
    sepsis: sepsis(a),
    stress: sepsis(a) ? 'sepsis' : cat(a) === 'severe' ? 'infection' : 'none',
    pregnant: pregnant(a),
    ...(n(a, PT, 'weight') !== null ? { weightKg: n(a, PT, 'weight') } : {}),
    ...(n(a, PT, 'height') !== null ? { heightCm: n(a, PT, 'height') } : {}),
    exudate: (n(a, EXT, 'tunnels') ?? 0) > 0 ? 'moderate' : 'none',
  }),
  nilByMouth: (a) => has(a, 'nutrition', 'intake', 'Nil by mouth / tube fed'),
  bleedingRisk: () => false,
  handout: (a, age, lang) => hsHandout(a, age, lang),
  handoutLangs: HANDOUT_LANGS,
  differentials: () => [
    { id: 'furuncle', label: 'Furunculosis / carbuncle', clue: 'single episode, hair-bearing skin anywhere, no tunnels or double comedones', test: 'Pattern over time; swab' },
    { id: 'tb', label: 'Cutaneous TB (scrofuloderma) / actinomycosis', clue: 'neck or unusual site, cold abscess, sulphur granules, chronic sinus', test: 'Biopsy with AFB stain, GeneXpert and culture', mustExclude: true },
    { id: 'sti', label: 'Lymphogranuloma venereum / donovanosis', clue: 'genital ulcer, inguinal buboes, sexual history', test: 'Chlamydia NAAT, tissue smear / biopsy' },
    { referrals: refer(UNIT.gastro), id: 'crohns', label: "Cutaneous / perianal Crohn's disease", clue: 'perianal fistulae with diarrhoea, weight loss, abdominal pain', test: 'Faecal calprotectin, colonoscopy (gastroenterology)', mustExclude: true },
    { id: 'pilonidal', label: 'Pilonidal disease, infected epidermoid cysts, Bartholin abscess', clue: 'natal cleft only, single punctum, labial position', test: 'Examination; single-site history' },
    { id: 'scc', label: 'Squamous cell carcinoma in long-standing HS', clue: 'non-healing ulcer over 3 months, exophytic or bleeding lesion, gluteal disease in men', test: 'Biopsy within 2 weeks', mustExclude: true },
  ],
  bundle: (age) => [
    { id: 'counts', label: 'Lesions counted per area (not from a photo)' },
    { id: 'photos', label: 'Baseline photos of each affected area' },
    { id: 'phq', label: 'PHQ-2 asked (PHQ-9 if 3 or more)' },
    { id: 'tb', label: 'TB screen before rifampicin or a biologic', when: (a) => tbUnknown(a) && cat(a) !== 'mild' },
    { id: 'preg', label: 'Pregnancy test before a teratogen', when: (a) => female(a) && (age.ageYears === null || age.ageYears < 50) && cat(a) !== 'mild' },
    { id: 'metabolic', label: 'HbA1c / glucose, lipids, BP and BMI screened' },
    { id: 'hiv', label: 'HIV test offered' },
    { id: 'no_iandd', label: 'Told that incision and drainage is relief only, not the treatment' },
  ],
};
