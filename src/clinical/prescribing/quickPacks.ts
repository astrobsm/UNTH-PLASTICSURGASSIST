/**
 * Quick prescription packs — analgesia, antibiotics and VTE prophylaxis.
 *
 * Each pack lists the unit's preferred regimens for the patient's clinical
 * state, with route, dose, frequency and duration filled in. The clinician
 * ticks what is needed and may change any field before it is added: these are
 * suggestions to confirm against the patient, not orders.
 *
 * Safety is not decided here. Every item is checked with the app's prescribing
 * safety rules (checkMedications in ./safety): "avoid" removes it from the
 * choices, with the reason shown; "caution" is shown beside it. This module
 * only chooses which regimens apply to the clinical state and adjusts doses
 * for age and kidney function.
 *
 * Adult regimens. Change a regimen here and every quick pack follows.
 */
import { checkMedications, screenFromRecord, type ConditionId, type PrescribingScreen } from './safety';
import { checkAntimicrobialCombinations } from './antimicrobialCombos';

export type PackKind = 'analgesia' | 'antibiotics' | 'vte';
export type PainSeverity = 'mild' | 'moderate' | 'severe';
export type InfectionKind =
  | 'prophylaxis' | 'ssti_oral' | 'ssti_iv' | 'necrotising' | 'intra_abdominal' | 'diabetic_foot' | 'diabetic_foot_severe'
  | 'open_fracture' | 'bite' | 'lymphoedema_attack' | 'burn' | 'burn_invasive' | 'sjs_sepsis';
export type VteBand = 'low' | 'moderate' | 'high' | 'highest';

export const INFECTION_LABEL: Record<InfectionKind, string> = {
  prophylaxis: 'Surgical prophylaxis (clean / clean-contaminated)',
  ssti_oral: 'Cellulitis / wound infection — oral',
  ssti_iv: 'Severe cellulitis / abscess — IV',
  necrotising: 'Necrotising soft-tissue infection / sepsis',
  intra_abdominal: 'Abdominal / pelvic sepsis (gut or pelvic source)',
  diabetic_foot: 'Diabetic foot infection',
  diabetic_foot_severe: 'Diabetic foot infection — severe (SIRS)',
  open_fracture: 'Open fracture / contaminated wound',
  bite: 'Human or animal bite',
  lymphoedema_attack: 'Lymphoedema — acute attack (cellulitis)',
  burn: 'Burn wound',
  burn_invasive: 'Invasive burn wound infection',
  sjs_sepsis: 'SJS / TEN — infection or sepsis',
};

export interface PackState {
  ageYears?: number | null;
  /** Saved prescribing screen merged with what the record implies. */
  screen: PrescribingScreen;
  pain: PainSeverity;
  nilByMouth: boolean;
  infection: InfectionKind;
  vte: VteBand;
  /** Active bleeding, or a bleeding risk that rules out an anticoagulant. */
  bleedingRisk: boolean;
  /** Major cancer surgery: extended prophylaxis. */
  cancerSurgery: boolean;
  /** The penicillin allergy is mild (rash only): a cephalosporin may be used (IV skin pack). */
  mildPenicillinAllergy?: boolean;
}

/** A recorded penicillin reaction that is mild (rash only) and nothing suggesting a severe one. */
export function isMildPenicillinAllergy(allergyText: string): boolean {
  const t = (allergyText || '').toLowerCase();
  return /\b(mild|rash)\b/.test(t) && !/severe|anaphyla|angio-?oedema|angioedema|sjs|stevens|\bten\b|dress|blister|wheez|collapse/.test(t);
}

export interface PackItem {
  key: string;
  name: string;
  dosage: string;
  route: string;
  frequency: string;
  duration: string;
  notes: string;
  /** Preferred for this clinical state. Nothing is ticked until the clinician ticks it. */
  suggested: boolean;
  /** Items sharing a group are alternatives: ticking one unticks the others. */
  group?: string;
  /** Set when the safety rules say avoid: shown, but cannot be ticked. */
  excluded?: string;
  cautions: string[];
}

export interface Pack { kind: PackKind; title: string; items: PackItem[]; notes: string[] }

const has = (s: PackState, c: ConditionId) => s.screen.conditions.includes(c);

type Draft = Omit<PackItem, 'excluded' | 'cautions'>;
const item = (d: Partial<Draft> & Pick<Draft, 'key' | 'name' | 'dosage' | 'route' | 'frequency' | 'duration'>): Draft =>
  ({ notes: '', suggested: false, ...d });

/** Merge a saved screen with the ticks the record's own allergy / comorbidity text implies. */
export function mergeScreen(saved: PrescribingScreen | null, allergyText: string, conditionText: string): PrescribingScreen {
  const fromRecord = screenFromRecord(allergyText || '', conditionText || '');
  return {
    conditions: [...new Set([...(saved?.conditions || []), ...fromRecord.conditions])],
    otherAllergies: [saved?.otherAllergies, fromRecord.otherAllergies].filter(Boolean).join(', '),
  };
}

/** VTE band from the Caprini score the treatment plan already calculates. */
export function vteBandFromCaprini(score: number): VteBand {
  if (score <= 0) return 'low';
  if (score <= 2) return 'moderate';
  if (score <= 4) return 'high';
  return 'highest';
}

/** The likely infection from the diagnosis text; the clinician can change it. */
export function infectionFromDiagnosis(text: string): InfectionKind {
  const t = (text || '').toLowerCase();
  if (/peritonitis|intra-?abdominal|anastomotic leak|pyocolpos|pyometra|pelvic abscess/.test(t)) return 'intra_abdominal';
  if (/necroti[sz]|fournier|gangrene|sepsis|septic/.test(t)) return 'necrotising';
  if (/diabetic foot|dfu|diabetic ulcer/.test(t)) return 'diabetic_foot';
  if (/open fracture|gustilo|degloving|crush|contaminated|traumatic wound|laceration/.test(t)) return 'open_fracture';
  if (/\bbite\b/.test(t)) return 'bite';
  if (/lymph(o)?edema|lymphoedema/.test(t) && /cellulitis|attack|adla|erysipelas/.test(t)) return 'lymphoedema_attack';
  if (/burn/.test(t)) return /invasive|burn wound sepsis/.test(t) ? 'burn_invasive' : 'burn';
  if (/abscess|severe cellulitis/.test(t)) return 'ssti_iv';
  if (/cellulitis|wound infection|infected|ssi\b|surgical site infection/.test(t)) return 'ssti_oral';
  return 'prophylaxis';
}

// ── Analgesia (WHO ladder, multimodal) ──────────────────────────────────────
function analgesia(s: PackState): Draft[] {
  const elderly = (s.ageYears ?? 0) >= 70;
  const renal = has(s, 'renal');
  const iv = s.nilByMouth;
  const moderatePlus = s.pain !== 'mild';
  const out: Draft[] = [
    item({ key: 'paracetamol', name: 'Paracetamol', dosage: '1 g', route: iv ? 'IV' : 'oral', frequency: 'QDS (6-hourly)', duration: '5 days',
      notes: `Max 4 g/day; under 50 kg: 15 mg/kg per dose${has(s, 'liver') ? '; liver disease: max 2–3 g/day' : ''}`, suggested: true }),
    item({ key: 'diclofenac', name: 'Diclofenac', dosage: iv ? '75 mg' : '50 mg', route: iv ? 'IM' : 'oral', frequency: iv ? 'BD (12-hourly)' : 'TDS (8-hourly)',
      duration: iv ? '2 days, then oral' : '5 days', notes: 'With food. One NSAID only.', suggested: moderatePlus, group: 'nsaid' }),
    item({ key: 'ibuprofen', name: 'Ibuprofen', dosage: '400 mg', route: 'oral', frequency: 'TDS (8-hourly)', duration: '5 days',
      notes: 'With food. One NSAID only.', group: 'nsaid' }),
    item({ key: 'tramadol', name: 'Tramadol', dosage: elderly ? '50 mg' : '50–100 mg', route: iv ? 'IV' : 'oral',
      frequency: renal ? 'BD (12-hourly) PRN' : 'TDS (8-hourly) PRN', duration: '5 days',
      notes: `Max ${renal || elderly ? '200–300' : '400'} mg/day. One opioid only.`, suggested: s.pain === 'moderate', group: 'opioid' }),
    item({ key: 'pentazocine', name: 'Pentazocine', dosage: '30 mg', route: 'IM', frequency: '4-hourly PRN', duration: '48 hours',
      notes: 'Max 360 mg/day. One opioid only.', group: 'opioid' }),
    item({ key: 'morphine', name: 'Morphine', dosage: elderly || renal ? '2.5 mg' : '5 mg', route: 'IV', frequency: '4-hourly PRN', duration: '48 hours',
      notes: 'Titrate to pain; monitor sedation and respiratory rate. One opioid only.', suggested: s.pain === 'severe', group: 'opioid' }),
  ];
  if (moderatePlus) out.push(item({ key: 'pantoprazole', name: 'Pantoprazole', dosage: '40 mg', route: iv ? 'IV' : 'oral', frequency: 'OD (once daily)',
    duration: 'While on the NSAID', notes: 'Gastroprotection with an NSAID', suggested: (s.ageYears ?? 0) >= 65 || has(s, 'peptic_ulcer') }));
  if (s.pain === 'severe') out.push(item({ key: 'lactulose', name: 'Lactulose', dosage: '15 ml', route: 'oral', frequency: 'BD (twice daily)',
    duration: 'While on the opioid', notes: 'Prevents opioid constipation', suggested: true }));
  return out;
}

// ── Antibiotics (by indication) ────────────────────────────────────────────
// Regimens owner-confirmed 30 Dec 2026 (proposals P1–P17 of the antimicrobial audit):
// IDSA SSTI 2014, WSES/SIS-E 2018, IWGDF/IDSA 2023, BAPRAS/BOAST open fractures,
// NICE NG184 bites, BLS 2016 lymphoedema, SIS/IDSA intra-abdominal, ISBI 2018, WHO AWaRe 2023.
function antibiotics(s: PackState): Draft[] {
  const pen = has(s, 'penicillin_allergy');
  const coAmox = (suggested: boolean) => item({ key: 'coamox', name: 'Amoxicillin-clavulanate (co-amoxiclav)', dosage: '625 mg', route: 'oral', frequency: 'TDS (8-hourly)', duration: '5–7 days', suggested });
  const coAmoxIv = (suggested: boolean, duration: string, notes: string, group?: string) => item({ key: 'coamox_iv', name: 'Amoxicillin-clavulanate (co-amoxiclav)', dosage: '1.2 g', route: 'IV', frequency: 'TDS (8-hourly)', duration, notes, suggested, group });
  const metroIv = (suggested: boolean, duration = '5–7 days') => item({ key: 'metronidazole_iv', name: 'Metronidazole', dosage: '500 mg', route: 'IV', frequency: 'TDS (8-hourly)', duration, notes: 'Anaerobic cover', suggested });
  const pipTaz = (suggested: boolean, frequency: string, duration: string, notes: string, group?: string) => item({ key: 'piptaz', name: 'Piperacillin-tazobactam', dosage: '4.5 g', route: 'IV', frequency, duration, notes, suggested, group });
  const vanco = (notes: string) => item({ key: 'vancomycin', name: 'Vancomycin', dosage: '15–20 mg/kg (loading 25–30 mg/kg in severe sepsis)', route: 'IV', frequency: 'BD (12-hourly)', duration: 'Review with culture', notes: `${notes}; infuse slowly; dose to AUC 400–600 (or trough levels) and kidney function` });
  const tetanus = (notes = 'If not up to date') => item({ key: 'tetanus', name: 'Tetanus toxoid', dosage: '0.5 ml', route: 'IM', frequency: 'Once', duration: 'Single dose', notes, suggested: true });
  switch (s.infection) {
    case 'prophylaxis': return [
      item({ key: 'cefuroxime_pro', name: 'Cefuroxime', dosage: '1.5 g', route: 'IV', frequency: 'Single dose at induction', duration: 'Single dose (repeat if surgery > 4 h)', suggested: !pen, group: 'prophylaxis' }),
      item({ key: 'ceftriaxone_pro', name: 'Ceftriaxone', dosage: '1 g', route: 'IV', frequency: 'Single dose at induction', duration: 'Single dose', group: 'prophylaxis' }),
      item({ key: 'clindamycin_pro', name: 'Clindamycin', dosage: '600 mg', route: 'IV', frequency: 'Single dose at induction', duration: 'Single dose (repeat if surgery > 6 h)', notes: 'For penicillin allergy', suggested: pen, group: 'prophylaxis' }),
    ];
    // Owner decision 30 Dec 2026: cloxacillin first; co-amoxiclav for the face, bites or a high-risk patient.
    case 'ssti_oral': return [
      item({ key: 'cloxacillin_po', name: 'Cloxacillin', dosage: '500 mg', route: 'oral', frequency: 'QDS (6-hourly)', duration: '5–7 days', notes: 'On an empty stomach', suggested: !pen }),
      { ...coAmox(false), notes: 'For the face, bites or a high-risk patient (diabetes, immunosuppression)' },
      item({ key: 'clindamycin_po', name: 'Clindamycin', dosage: '300 mg', route: 'oral', frequency: 'QDS (6-hourly)', duration: '5–7 days', notes: 'For penicillin allergy', suggested: pen }),
    ];
    // P2: cloxacillin first; ceftriaxone only for a mild penicillin allergy; clindamycin for a severe one.
    case 'ssti_iv': return [
      item({ key: 'cloxacillin_iv', name: 'Cloxacillin', dosage: '2 g', route: 'IV', frequency: 'QDS (6-hourly)', duration: '5–7 days; step down to oral when improving', suggested: !pen, group: 'iv_skin' }),
      coAmoxIv(false, '5–7 days; step down to oral when improving', 'For the face, bites or a high-risk patient (diabetes, immunosuppression)', 'iv_skin'),
      item({ key: 'ceftriaxone', name: 'Ceftriaxone', dosage: '2 g', route: 'IV', frequency: 'OD (once daily)', duration: '5–7 days; step down to oral when improving', notes: 'Only for a mild penicillin allergy (rash only)', suggested: pen && !!s.mildPenicillinAllergy, group: 'iv_skin' }),
      item({ key: 'clindamycin_iv', name: 'Clindamycin', dosage: '600 mg', route: 'IV', frequency: 'TDS (8-hourly)', duration: '5–7 days', notes: 'For a severe penicillin allergy (anaphylaxis, angioedema, severe skin reaction)', suggested: pen && !s.mildPenicillinAllergy, group: 'iv_skin' }),
    ];
    // P1 + P17: ceftriaxone + metronidazole + clindamycin; pip-taz or meropenem + clindamycin when resistant organisms are likely.
    case 'necrotising': return [
      item({ key: 'ceftriaxone', name: 'Ceftriaxone', dosage: '2 g', route: 'IV', frequency: 'OD (once daily)', duration: 'Until no further debridement is needed, clinically better and afebrile 48–72 h; review with culture', suggested: true, group: 'broad' }),
      pipTaz(false, 'QDS (6-hourly)', 'Review with culture at 48–72 h', 'Instead of ceftriaxone + metronidazole if hospital-acquired, catheterised, recent antibiotics or immunocompromised', 'broad'),
      item({ key: 'meropenem', name: 'Meropenem', dosage: '1 g', route: 'IV', frequency: 'TDS (8-hourly)', duration: 'Review with culture at 48–72 h', notes: 'Instead of ceftriaxone + metronidazole when resistant (ESBL) organisms are likely', group: 'broad' }),
      { ...metroIv(true, 'With ceftriaxone'), notes: 'Anaerobic cover with ceftriaxone — not with piperacillin-tazobactam or meropenem (they already cover anaerobes)' },
      item({ key: 'clindamycin_iv', name: 'Clindamycin', dosage: '600–900 mg', route: 'IV', frequency: 'TDS (8-hourly)', duration: 'With the beta-lactam', notes: 'Suppresses toxin production', suggested: true }),
      vanco('If MRSA is suspected'),
    ];
    // P5: gut-related sepsis (abdominal wound, peritonitis) and pelvic collections (pyocolpos).
    case 'intra_abdominal': return [
      item({ key: 'ceftriaxone', name: 'Ceftriaxone', dosage: '2 g', route: 'IV', frequency: 'OD (once daily)', duration: 'Review with culture at 48–72 h; usually 4–7 days after source control', suggested: true, group: 'abdo' }),
      { ...metroIv(true, 'With ceftriaxone'), notes: 'Anaerobic cover with ceftriaxone — not with piperacillin-tazobactam' },
      pipTaz(false, 'TDS (8-hourly)', 'Review with culture at 48–72 h', 'Instead of ceftriaxone + metronidazole if hospital-acquired or in septic shock', 'abdo'),
    ];
    // P7: moderate infection; severe (SIRS) has its own pack below.
    case 'diabetic_foot': return [
      item({ key: 'ceftriaxone', name: 'Ceftriaxone', dosage: '2 g', route: 'IV', frequency: 'OD (once daily)', duration: '1–2 weeks (6 weeks if osteomyelitis)', notes: 'Moderate / severe infection', suggested: !pen }),
      metroIv(!pen, 'With ceftriaxone'),
      coAmox(false),
      pipTaz(false, 'TDS (8-hourly)', '1–2 weeks; review with culture', 'Pseudomonas cultured before, or a severe infection (tropical climate) — instead of ceftriaxone + metronidazole'),
      item({ key: 'ciprofloxacin', name: 'Ciprofloxacin', dosage: '500 mg', route: 'oral', frequency: 'BD (12-hourly)', duration: '1–2 weeks', notes: 'For penicillin allergy, with clindamycin; 750 mg BD for Pseudomonas or bone infection', suggested: pen }),
      item({ key: 'clindamycin_po', name: 'Clindamycin', dosage: '300 mg', route: 'oral', frequency: 'QDS (6-hourly)', duration: '1–2 weeks', notes: 'For penicillin allergy, with ciprofloxacin', suggested: pen }),
    ];
    case 'diabetic_foot_severe': return [
      item({ key: 'ceftriaxone', name: 'Ceftriaxone', dosage: '2 g', route: 'IV', frequency: 'OD (once daily)', duration: '2–3 weeks (6 weeks if osteomyelitis); IV until stable, then oral', notes: 'Severe infection', suggested: !pen }),
      metroIv(!pen, 'With ceftriaxone'),
      pipTaz(false, 'TDS (8-hourly)', '2–3 weeks; review with culture', 'Pseudomonas cultured before, or a severe infection (tropical climate) — instead of ceftriaxone + metronidazole'),
      item({ key: 'clindamycin_iv', name: 'Clindamycin', dosage: '600 mg', route: 'IV', frequency: 'TDS (8-hourly)', duration: 'IV until stable, then oral', notes: 'For penicillin allergy, with IV ciprofloxacin', suggested: pen }),
      item({ key: 'ciprofloxacin_iv', name: 'Ciprofloxacin', dosage: '400 mg', route: 'IV', frequency: 'BD (12-hourly)', duration: 'IV until stable, then 750 mg BD oral for Pseudomonas or bone', notes: 'For penicillin allergy, with IV clindamycin', suggested: pen }),
      vanco('If MRSA is suspected'),
    ];
    // P4: BAPRAS / BOAST open fractures.
    case 'open_fracture': return [
      item({ key: 'cefuroxime', name: 'Cefuroxime', dosage: '1.5 g', route: 'IV', frequency: 'TDS (8-hourly)', duration: 'Until soft-tissue closure, at most 72 hours from injury', suggested: !pen, group: 'open_fx' }),
      coAmoxIv(false, 'Until soft-tissue closure, at most 72 hours from injury', 'Alternative to cefuroxime', 'open_fx'),
      item({ key: 'clindamycin_iv', name: 'Clindamycin', dosage: '600 mg', route: 'IV', frequency: 'TDS (8-hourly)', duration: 'Until soft-tissue closure, at most 72 hours from injury', notes: 'For penicillin allergy', suggested: pen, group: 'open_fx' }),
      { ...metroIv(false, 'Until soft-tissue closure, at most 72 hours'), notes: 'With cefuroxime for heavy soil / farmyard contamination — not with co-amoxiclav' },
      item({ key: 'gentamicin', name: 'Gentamicin', dosage: '1.5 mg/kg', route: 'IV', frequency: 'Single dose at first debridement (Gustilo III); again at definitive fixation / closure', duration: 'Single doses only', notes: 'At definitive fixation / soft-tissue closure (all open fractures) with vancomycin' }),
      item({ key: 'vancomycin', name: 'Vancomycin', dosage: '1 g', route: 'IV', frequency: 'Single dose at definitive fixation / soft-tissue closure', duration: 'Single dose', notes: 'With gentamicin 1.5 mg/kg, all open fractures (or teicoplanin 800 mg); infuse over at least 60 minutes' }),
      tetanus('Plus tetanus immunoglobulin if not immunised and the wound is tetanus-prone'),
    ];
    // P3: NICE NG184 — co-amoxiclav; penicillin allergy doxycycline + metronidazole.
    case 'bite': return [
      coAmox(!pen),
      item({ key: 'doxycycline', name: 'Doxycycline', dosage: '100 mg', route: 'oral', frequency: 'BD (12-hourly)', duration: '5 days', notes: 'For penicillin allergy, with metronidazole (not in pregnancy or under 12 years)', suggested: pen }),
      item({ key: 'metronidazole_po', name: 'Metronidazole', dosage: '400 mg', route: 'oral', frequency: 'TDS (8-hourly)', duration: '5 days', notes: 'For penicillin allergy, with doxycycline', suggested: pen }),
      tetanus(),
    ];
    // P6: BLS 2016 — acute attack of cellulitis in lymphoedema.
    case 'lymphoedema_attack': return [
      item({ key: 'amoxicillin', name: 'Amoxicillin', dosage: '500 mg', route: 'oral', frequency: 'TDS (8-hourly)', duration: 'At least 14 days, and until the attack has settled', suggested: !pen, group: 'lymph' }),
      item({ key: 'flucloxacillin', name: 'Flucloxacillin', dosage: '500 mg–1 g', route: 'oral', frequency: 'QDS (6-hourly)', duration: 'At least 14 days, and until the attack has settled', notes: 'If Staph. aureus is evident (pus, crusting, folliculitis); on an empty stomach', group: 'lymph' }),
      item({ key: 'clindamycin_po', name: 'Clindamycin', dosage: '300 mg', route: 'oral', frequency: 'QDS (6-hourly)', duration: 'At least 14 days, and until the attack has settled', notes: 'For penicillin allergy', suggested: pen, group: 'lymph' }),
    ];
    case 'burn': return [tetanus()];
    // P9: invasive burn wound infection — by the burns-unit antibiogram.
    case 'burn_invasive': return [
      pipTaz(true, 'QDS (6-hourly)', 'Review with culture at 48–72 h', 'Covers Staphylococcus (MSSA) and Pseudomonas — follow the burns-unit antibiogram and narrow by culture'),
      vanco('Add if MRSA is suspected or cultured'),
      tetanus(),
    ];
    // P8: SJS / TEN with infection — by culture; anti-pseudomonal after day 7, never a beta-lactam if one was the culprit.
    case 'sjs_sepsis': return [
      pipTaz(true, 'QDS (6-hourly)', 'Review with culture at 48–72 h', 'By culture (skin and blood); Pseudomonas is common after day 7 — not if the culprit was a beta-lactam (choose with microbiology)'),
      vanco('Add if MRSA is suspected or cultured'),
    ];
  }
}

// ── VTE prophylaxis (by Caprini band) ──────────────────────────────────────
function vte(s: PackState): Draft[] {
  const renal = has(s, 'renal');
  const pharmacological = (s.vte === 'high' || s.vte === 'highest') && !s.bleedingRisk;
  const duration = s.cancerSurgery || s.vte === 'highest' ? '28 days (extended)' : 'Until fully mobile (usually 7–10 days)';
  const out: Draft[] = [
    item({ key: 'mobilise', name: 'Early mobilisation and leg exercises', dosage: '—', route: 'other', frequency: 'Every 2–4 hours while awake', duration: 'Until fully mobile', suggested: true }),
  ];
  if (s.vte !== 'low') out.push(item({ key: 'stockings', name: 'Graduated compression stockings (or intermittent pneumatic compression)', dosage: 'Thigh- or knee-length, measured', route: 'other', frequency: 'Day and night', duration: 'Until fully mobile',
    notes: 'Not on an ischaemic limb (absent pulses, ABPI < 0.8), a leg with a graft or flap, or severe leg oedema', suggested: true }));
  if (s.vte !== 'low') {
    out.push(item({ key: 'enoxaparin', name: 'Enoxaparin', dosage: renal ? '20 mg' : '40 mg', route: 'SC', frequency: 'OD (once daily)', duration,
      notes: `First dose 6–12 h after surgery. ${renal ? 'Reduced for kidney impairment (eGFR < 30). ' : ''}Under 50 kg: 20 mg; over 100 kg: 40 mg BD. Platelets before and on day 5–7.`,
      suggested: pharmacological && !renal, group: 'anticoagulant' }));
    out.push(item({ key: 'heparin', name: 'Unfractionated heparin', dosage: '5,000 units', route: 'SC', frequency: renal ? 'BD (12-hourly)' : 'TDS (8-hourly)', duration,
      notes: 'Preferred when eGFR < 30 or rapid reversal may be needed', suggested: pharmacological && renal, group: 'anticoagulant' }));
  }
  return out;
}

const NOTES: Record<PackKind, (s: PackState) => string[]> = {
  analgesia: (s) => [
    'Regular paracetamol, add an NSAID if safe, then an opioid for moderate–severe pain (WHO ladder).',
    ...(s.nilByMouth ? ['Nil by mouth: parenteral routes chosen; change to oral when eating.'] : []),
  ],
  antibiotics: (s) => [
    s.infection === 'burn' || s.infection === 'burn_invasive'
      ? 'Systemic prophylactic antibiotics are not recommended for burns: treat proven infection (send swabs; choose by culture and the burns-unit antibiogram).'
      : 'Send cultures before the first dose when infection is established; review the choice at 48–72 h.',
    ...(s.infection === 'necrotising' ? ['Necrotising infection is a surgical emergency: antibiotics do not replace urgent debridement.'] : []),
  ],
  vte: (s) => [
    `Caprini risk: ${s.vte}. ${s.vte === 'low' ? 'Early mobilisation only.' : s.vte === 'moderate' ? 'Mechanical prophylaxis; an anticoagulant only if the risk rises.' : 'Anticoagulant plus mechanical prophylaxis.'}`,
    ...(s.bleedingRisk ? ['Bleeding risk recorded: mechanical prophylaxis only until it settles.'] : []),
  ],
};

const TITLE: Record<PackKind, string> = { analgesia: 'Analgesics', antibiotics: 'Antibiotics', vte: 'DVT prophylaxis' };

export function buildPack(kind: PackKind, s: PackState): Pack {
  const drafts = kind === 'analgesia' ? analgesia(s) : kind === 'antibiotics' ? antibiotics(s) : vte(s);
  const items = drafts.map<PackItem>((d) => {
    const findings = d.route === 'other' ? [] : checkMedications([d.name], s.screen);
    const avoid = findings.find((f) => f.level === 'avoid');
    const cautions = findings.filter((f) => f.level === 'caution').map((f) => `${f.conditionLabel}: ${f.reason}${f.advice ? ` — ${f.advice}` : ''}`);
    // Age rules for antimicrobials (fluoroquinolone under 18, tetracycline under 12): a caution, never an exclusion.
    if (kind === 'antibiotics') for (const w of checkAntimicrobialCombinations([d.name], { ageYears: s.ageYears })) cautions.push(`${w.reason} — ${w.advice}`);
    let excluded = avoid ? `${avoid.conditionLabel}: ${avoid.reason}` : undefined;
    // Pharmacological prophylaxis is withheld for a bleeding risk (the general rule only cautions).
    if (!excluded && kind === 'vte' && d.group === 'anticoagulant' && s.bleedingRisk) excluded = 'Bleeding risk: use mechanical prophylaxis';
    return { ...d, suggested: d.suggested && !excluded, excluded, cautions };
  });
  // If the preferred member of a group is excluded, suggest the first safe alternative.
  const groups = new Set(items.map((i) => i.group).filter(Boolean));
  for (const g of groups) {
    const members = items.filter((i) => i.group === g);
    const wanted = drafts.some((d) => d.group === g && d.suggested);
    if (wanted && !members.some((m) => m.suggested)) {
      const alt = members.find((m) => !m.excluded);
      if (alt) alt.suggested = true;
    }
  }
  // A beta-lactam that already covers anaerobes makes metronidazole redundant (e.g. the fallback when ceftriaxone is excluded).
  if (items.some((i) => i.suggested && ['piptaz', 'meropenem', 'coamox', 'coamox_iv'].includes(i.key))) {
    for (const i of items) if (i.key.startsWith('metronidazole') && i.suggested) i.suggested = false;
  }
  return { kind, title: TITLE[kind], items, notes: NOTES[kind](s) };
}
