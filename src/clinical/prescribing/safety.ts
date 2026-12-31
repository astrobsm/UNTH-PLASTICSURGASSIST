/**
 * Prescribing safety screen: the conditions that change what may be given,
 * ticked for the patient before anything is prescribed, and every medicine
 * checked against them.
 *
 *   avoid     do not give; prescribing anyway needs a written reason
 *   caution   may be given with the stated precaution
 *
 * Medicines are matched by generic name, class and the brand names in common
 * use here (Septrin, Augmentin, Fansidar…). The BNF entries' own
 * contraindication text is a second net (bnfCrossCheck) for drugs not named
 * below.
 *
 * Decision support: the rules flag; the prescriber decides.
 */

export type ConditionId =
  | 'g6pd_deficient' | 'g6pd_unknown' | 'sulfa_allergy' | 'penicillin_allergy' | 'nsaid_allergy'
  | 'peptic_ulcer' | 'asthma' | 'renal' | 'liver' | 'pregnancy' | 'breastfeeding' | 'bleeding'
  | 'sickle_cell' | 'diabetes' | 'epilepsy' | 'heart_failure' | 'myasthenia' | 'long_qt';

export interface SafetyCondition {
  id: ConditionId;
  label: string;
  group: 'Enzymes & genotype' | 'Allergies' | 'Gut & bleeding' | 'Organs' | 'Pregnancy' | 'Other conditions';
  hint?: string;
}

export const SAFETY_CONDITIONS: SafetyCondition[] = [
  { id: 'g6pd_deficient', label: 'G6PD deficiency', group: 'Enzymes & genotype', hint: 'Oxidant drugs cause haemolysis' },
  { id: 'g6pd_unknown', label: 'G6PD status not known', group: 'Enzymes & genotype', hint: 'Common in Nigeria — check before oxidant drugs' },
  { id: 'sickle_cell', label: 'Sickle cell disease', group: 'Enzymes & genotype' },
  { id: 'sulfa_allergy', label: 'Sulfonamide (sulfa) allergy', group: 'Allergies', hint: 'Septrin, sulfadiazine, Fansidar…' },
  { id: 'penicillin_allergy', label: 'Penicillin allergy', group: 'Allergies' },
  { id: 'nsaid_allergy', label: 'NSAID / aspirin allergy or sensitivity', group: 'Allergies' },
  { id: 'peptic_ulcer', label: 'Peptic ulcer disease / previous GI bleed', group: 'Gut & bleeding' },
  { id: 'bleeding', label: 'Bleeding disorder or on an anticoagulant', group: 'Gut & bleeding' },
  { id: 'renal', label: 'Kidney impairment (CKD / AKI)', group: 'Organs' },
  { id: 'liver', label: 'Liver disease', group: 'Organs' },
  { id: 'heart_failure', label: 'Heart failure', group: 'Organs' },
  { id: 'asthma', label: 'Asthma / COPD', group: 'Organs' },
  { id: 'pregnancy', label: 'Pregnant (or could be)', group: 'Pregnancy' },
  { id: 'breastfeeding', label: 'Breastfeeding', group: 'Pregnancy' },
  { id: 'diabetes', label: 'Diabetes mellitus', group: 'Other conditions' },
  { id: 'epilepsy', label: 'Epilepsy / seizures', group: 'Other conditions' },
  { id: 'myasthenia', label: 'Myasthenia gravis', group: 'Other conditions' },
  { id: 'long_qt', label: 'Long QT / arrhythmia', group: 'Other conditions' },
];

export const CONDITION_LABEL = Object.fromEntries(SAFETY_CONDITIONS.map((c) => [c.id, c.label])) as Record<ConditionId, string>;

export interface PrescribingScreen {
  conditions: ConditionId[];
  /** Other drug allergies, free text, comma-separated (e.g. "metronidazole, tramadol"). */
  otherAllergies: string;
  notes?: string;
  screenedBy?: string;
  screenedAt?: string;
}

export type Level = 'avoid' | 'caution';

interface Rule {
  condition: ConditionId;
  level: Level;
  /** Matched against the medicine's name, brand and class words. */
  drugs: RegExp;
  reason: string;
  advice?: string;
}

// ── Drug groups ────────────────────────────────────────────────────────────
const W = (s: string) => new RegExp(`\\b(${s})`, 'i');

const SULFONAMIDE_ANTIBACTERIALS = 'sulfamethoxazole|sulphamethoxazole|co-?trimoxazole|septrin|bactrim|sulfadiazine|sulphadiazine|silver sulfadiazine|flamazine|sulfasalazine|sulphasalazine|sulfacetamide|sulfadoxine|fansidar|sulfonamide|sulphonamide';
const NON_ANTIBIOTIC_SULFONAMIDES = 'furosemide|frusemide|lasix|hydrochlorothiazide|bendroflumethiazide|chlorthalidone|indapamide|acetazolamide|celecoxib|glibenclamide|gliclazide|glimepiride|glipizide|daonil|probenecid';
const PENICILLINS = 'amoxicillin|amoxycillin|ampicillin|co-?amoxiclav|augmentin|flucloxacillin|cloxacillin|ampiclox|benzylpenicillin|penicillin|phenoxymethylpenicillin|piperacillin|tazocin|benzathine|procaine penicillin';
const CEPHALOSPORINS_CARBAPENEMS = 'cef\\w*|ceph\\w*|rocephin|zinnat|meropenem|imipenem|ertapenem';
export const NSAIDS_NONSELECTIVE = 'ibuprofen|brufen|diclofenac|voltaren|cataflam|naproxen|ketorolac|piroxicam|feldene|meloxicam|indomethacin|indometacin|ketoprofen|mefenamic|ponstan|aceclofenac|nabumetone|aspirin|acetylsalicylic|nsaid';
export const COXIBS = 'celecoxib|celebrex|etoricoxib|arcoxia|parecoxib';
export const STEROIDS = 'prednisolone|prednisone|dexamethasone|hydrocortisone|methylprednisolone|triamcinolone|betamethasone';
const ANTICOAGULANTS = 'warfarin|heparin|enoxaparin|clexane|dalteparin|tinzaparin|rivaroxaban|apixaban|dabigatran|clopidogrel|ticagrelor';
const SSRIS = 'fluoxetine|sertraline|citalopram|escitalopram|paroxetine';
export const QUINOLONES = 'ciprofloxacin|levofloxacin|moxifloxacin|ofloxacin|norfloxacin|nalidixic';
export const AMINOGLYCOSIDES = 'gentamicin|amikacin|streptomycin|tobramycin|neomycin';
export const MACROLIDES = 'azithromycin|clarithromycin|erythromycin';
export const ACE_ARB = 'lisinopril|enalapril|captopril|ramipril|perindopril|losartan|valsartan|candesartan|irbesartan|telmisartan';
const NONSELECTIVE_BB = 'propranolol|timolol|labetalol|carvedilol|sotalol|nadolol';
const SELECTIVE_BB = 'atenolol|bisoprolol|metoprolol|nebivolol';
export const OPIOIDS = 'morphine|codeine|tramadol|pethidine|meperidine|oxycodone|dihydrocodeine|fentanyl|pentazocine';
/** Drugs that prolong the QT interval (the long-QT rule and the results-aware low-potassium rule). */
export const QT_DRUGS = 'ondansetron|haloperidol|chlorpromazine|amiodarone|methadone|quinine|chloroquine|domperidone|artemether|lumefantrine|coartem';

const RULES: Rule[] = [
  // G6PD
  { condition: 'g6pd_deficient', level: 'avoid', drugs: W(`dapsone|primaquine|tafenoquine|nitrofurantoin|rasburicase|methylene blue|methylthioninium|phenazopyridine|${SULFONAMIDE_ANTIBACTERIALS}|${QUINOLONES}`), reason: 'Oxidant drug — causes haemolysis in G6PD deficiency', advice: 'Choose a non-oxidant alternative; if unavoidable, monitor Hb, reticulocytes and urine colour.' },
  { condition: 'g6pd_deficient', level: 'caution', drugs: W('chloramphenicol|chloroquine|quinine|aspirin|acetylsalicylic|ascorbic acid|vitamin c|menadione|vitamin k3|sulfonylurea|glibenclamide'), reason: 'Possible haemolysis in G6PD deficiency (dose-related)', advice: 'Use the lowest effective dose; watch for dark urine, jaundice, falling Hb.' },
  { condition: 'g6pd_unknown', level: 'caution', drugs: W(`dapsone|primaquine|tafenoquine|nitrofurantoin|rasburicase|methylene blue|methylthioninium|${SULFONAMIDE_ANTIBACTERIALS}|${QUINOLONES}`), reason: 'Oxidant drug and G6PD status not known — G6PD deficiency is common in Nigeria', advice: 'Send a G6PD screen before starting, or choose an alternative.' },
  // Sulfonamide allergy
  { condition: 'sulfa_allergy', level: 'avoid', drugs: W(`${SULFONAMIDE_ANTIBACTERIALS}|dapsone`), reason: 'Sulfonamide antibacterial in a patient with sulfonamide allergy', advice: 'Choose a non-sulfonamide alternative. For burns, avoid silver sulfadiazine (use e.g. honey, povidone-iodine or a silver dressing).' },
  { condition: 'sulfa_allergy', level: 'caution', drugs: W(NON_ANTIBIOTIC_SULFONAMIDES), reason: 'Non-antibiotic sulfonamide — cross-reactivity is uncommon but reported', advice: 'Give if needed with observation for rash; avoid if the previous reaction was severe (SJS/TEN, anaphylaxis).' },
  // Penicillin allergy
  { condition: 'penicillin_allergy', level: 'avoid', drugs: W(PENICILLINS), reason: 'Penicillin in a patient with penicillin allergy', advice: 'Use a non-beta-lactam (e.g. clindamycin, a macrolide) according to the indication.' },
  { condition: 'penicillin_allergy', level: 'caution', drugs: W(CEPHALOSPORINS_CARBAPENEMS), reason: 'Beta-lactam with low cross-reactivity to penicillin', advice: 'Avoid if the penicillin reaction was immediate/anaphylactic or a severe skin reaction (SJS/TEN, DRESS); otherwise give with observation.' },
  // NSAID allergy
  { condition: 'nsaid_allergy', level: 'avoid', drugs: W(NSAIDS_NONSELECTIVE), reason: 'NSAID/aspirin in a patient with NSAID or aspirin sensitivity' },
  { condition: 'nsaid_allergy', level: 'caution', drugs: W(COXIBS), reason: 'COX-2 inhibitor — usually tolerated in NSAID sensitivity, but not always', advice: 'First dose under observation.' },
  // Peptic ulcer
  { condition: 'peptic_ulcer', level: 'avoid', drugs: W(NSAIDS_NONSELECTIVE), reason: 'NSAID/aspirin in peptic ulcer disease — risk of bleeding or perforation', advice: 'Use paracetamol or an opioid; if an NSAID is essential, add a PPI (omeprazole 20 mg daily) and use the shortest course.' },
  { condition: 'peptic_ulcer', level: 'caution', drugs: W(`${COXIBS}|${STEROIDS}|${ANTICOAGULANTS}|${SSRIS}|alendronate|risedronate|potassium chloride|slow-k|doxycycline`), reason: 'Raises GI bleeding or mucosal injury risk in peptic ulcer disease', advice: 'Add gastroprotection (PPI) and review the need.' },
  // Bleeding
  { condition: 'bleeding', level: 'avoid', drugs: W(NSAIDS_NONSELECTIVE), reason: 'NSAID/aspirin with a bleeding disorder or anticoagulation' },
  { condition: 'bleeding', level: 'caution', drugs: W(`${ANTICOAGULANTS}|${SSRIS}|${COXIBS}`), reason: 'Adds to bleeding risk', advice: 'Check clotting/platelets; avoid IM injections.' },
  // Kidney
  { condition: 'renal', level: 'avoid', drugs: W(`${NSAIDS_NONSELECTIVE}|${COXIBS}|pethidine|meperidine`), reason: 'Nephrotoxic / accumulates in kidney impairment' },
  { condition: 'renal', level: 'caution', drugs: W(`${AMINOGLYCOSIDES}|vancomycin|metformin|enoxaparin|clexane|nitrofurantoin|morphine|codeine|tramadol|aciclovir|acyclovir|lithium|digoxin|gabapentin|pregabalin|spironolactone|potassium chloride|${ACE_ARB}|cefuroxime|ceftazidime|levofloxacin|ciprofloxacin|co-?trimoxazole|septrin`), reason: 'Renally cleared — dose or interval needs adjusting to the eGFR', advice: 'Adjust to the eGFR/CrCl; monitor levels and renal function.' },
  // Liver
  { condition: 'liver', level: 'caution', drugs: W(`paracetamol|acetaminophen|methotrexate|ketoconazole|isoniazid|rifampicin|valproate|statin|atorvastatin|simvastatin|${NSAIDS_NONSELECTIVE}|${OPIOIDS}|diazepam|lorazepam|midazolam|metronidazole|flagyl|tetracycline|co-?amoxiclav|augmentin|flucloxacillin`), reason: 'Hepatically cleared or hepatotoxic', advice: 'Reduce the dose (paracetamol max 2–3 g/day); avoid sedatives in encephalopathy; monitor LFTs.' },
  // Heart failure
  { condition: 'heart_failure', level: 'avoid', drugs: W(`${NSAIDS_NONSELECTIVE}|${COXIBS}|pioglitazone|verapamil|diltiazem`), reason: 'Worsens heart failure (fluid retention or negative inotropy)' },
  { condition: 'heart_failure', level: 'caution', drugs: W(`${STEROIDS}|itraconazole|carbamazepine`), reason: 'Fluid retention or cardiac effects', advice: 'Weigh daily; watch for oedema and breathlessness.' },
  // Asthma
  { condition: 'asthma', level: 'avoid', drugs: W(NONSELECTIVE_BB), reason: 'Non-selective beta-blocker can provoke severe bronchospasm' },
  { condition: 'asthma', level: 'caution', drugs: W(`${SELECTIVE_BB}|${NSAIDS_NONSELECTIVE}`), reason: 'Bronchospasm risk (beta-blockade; aspirin-exacerbated asthma)', advice: 'Ask about previous NSAID-triggered wheeze; give the first dose with observation.' },
  // Pregnancy and breastfeeding
  { condition: 'pregnancy', level: 'avoid', drugs: W(`warfarin|${ACE_ARB}|statin|atorvastatin|simvastatin|isotretinoin|methotrexate|misoprostol|cytotec|tetracycline|oxytetracycline|doxycycline|minocycline|lymecycline|tigecycline|valproate|finasteride|thalidomide|${NSAIDS_NONSELECTIVE}`), reason: 'Teratogenic or harmful to the fetus (NSAIDs: avoid, especially from 20 weeks)', advice: 'Use a pregnancy-safe alternative; seek obstetric advice.' },
  { condition: 'pregnancy', level: 'caution', drugs: W(`${QUINOLONES}|${AMINOGLYCOSIDES}|co-?trimoxazole|septrin|phenytoin|carbamazepine|codeine|tramadol|metronidazole|flagyl|fluconazole`), reason: 'Use in pregnancy only if the benefit outweighs the risk', advice: 'Check the trimester-specific advice; consider an alternative.' },
  { condition: 'breastfeeding', level: 'avoid', drugs: W('codeine|amiodarone|lithium|methotrexate|aspirin|acetylsalicylic|isotretinoin'), reason: 'Passes into breast milk with risk to the infant (codeine: opioid toxicity; aspirin: Reye’s syndrome)' },
  { condition: 'breastfeeding', level: 'caution', drugs: W(`tramadol|${QUINOLONES}|tetracycline|doxycycline|metronidazole|flagyl|carbamazepine|fluconazole`), reason: 'Present in breast milk — usually short courses are acceptable', advice: 'Watch the infant for drowsiness, poor feeding or diarrhoea.' },
  // Sickle cell
  { condition: 'sickle_cell', level: 'avoid', drugs: W('pethidine|meperidine'), reason: 'Pethidine accumulates (norpethidine) and causes seizures; avoid in sickle cell crises', advice: 'Use morphine for crisis analgesia.' },
  { condition: 'sickle_cell', level: 'caution', drugs: W(`furosemide|frusemide|lasix|hydrochlorothiazide|bendroflumethiazide|${NSAIDS_NONSELECTIVE}`), reason: 'Dehydration or renal papillary injury can precipitate crisis', advice: 'Keep well hydrated; check renal function.' },
  // Diabetes
  { condition: 'diabetes', level: 'caution', drugs: W(`${STEROIDS}|${QUINOLONES}|hydrochlorothiazide|bendroflumethiazide`), reason: 'Disturbs glucose control', advice: 'Monitor capillary glucose more often; adjust diabetes treatment.' },
  // Epilepsy
  { condition: 'epilepsy', level: 'caution', drugs: W(`tramadol|pethidine|meperidine|bupropion|${QUINOLONES}|imipenem|theophylline|aminophylline|chlorpromazine`), reason: 'Lowers the seizure threshold', advice: 'Prefer an alternative; if needed, use the lowest dose.' },
  // Myasthenia
  { condition: 'myasthenia', level: 'avoid', drugs: W(`${AMINOGLYCOSIDES}|${QUINOLONES}|magnesium sulfate|magnesium sulphate|telithromycin`), reason: 'Worsens neuromuscular transmission — can precipitate myasthenic crisis' },
  { condition: 'myasthenia', level: 'caution', drugs: W(`${MACROLIDES}|${NONSELECTIVE_BB}|${SELECTIVE_BB}|${OPIOIDS}`), reason: 'May worsen weakness', advice: 'Monitor respiratory function and bulbar weakness.' },
  // QT
  { condition: 'long_qt', level: 'caution', drugs: W(`${MACROLIDES}|${QUINOLONES}|${QT_DRUGS}`), reason: 'Prolongs the QT interval', advice: 'ECG before and during; correct potassium and magnesium.' },
];

/**
 * Drug-class words in the free-text allergy list, and the drugs each covers
 * (e.g. a cephalosporin culprit recorded by the drug-reaction / SJS review).
 */
const ALLERGY_CLASSES: [RegExp, RegExp][] = [
  [/beta-?lactam|β-?lactam/, W(`${PENICILLINS}|${CEPHALOSPORINS_CARBAPENEMS}`)],
  [/cephalosporin/, W('cef\\w*|ceph\\w*|rocephin|zinnat')],
  [/carbapenem/, W('meropenem|imipenem|ertapenem')],
  [/quinolone/, W(QUINOLONES)],
  [/macrolide/, W(MACROLIDES)],
  [/aminoglycoside/, W(AMINOGLYCOSIDES)],
  [/tetracycline/, W('tetracycline|oxytetracycline|doxycycline|minocycline|lymecycline|tigecycline')],
  [/glycopeptide/, W('vancomycin|teicoplanin')],
  [/lincosamide/, W('clindamycin|lincomycin|dalacin')],
  [/anti-?tb|anti-?tuberc/, W('rifampicin|rifampin|isoniazid|pyrazinamide|ethambutol|rhze|rifinah')],
];

export interface SafetyFinding {
  medication: string;
  condition: ConditionId | 'other_allergy';
  conditionLabel: string;
  level: Level;
  reason: string;
  advice?: string;
}

/** Each medicine checked against the screen, most serious first; one finding per medicine and condition. */
export function checkMedications(medications: string[], screen: PrescribingScreen | null): SafetyFinding[] {
  if (!screen) return [];
  const has = new Set(screen.conditions);
  const out: SafetyFinding[] = [];
  const others = screen.otherAllergies.split(/[,;\n]/).map((s) => s.trim().toLowerCase()).filter((s) => s.length >= 4);
  for (const med of medications.map((m) => m.trim()).filter(Boolean)) {
    const seen = new Set<string>();
    for (const r of RULES) {
      if (!has.has(r.condition) || !r.drugs.test(med)) continue;
      const k = r.condition;
      if (seen.has(k)) continue; // the avoid rule comes first and wins
      seen.add(k);
      out.push({ medication: med, condition: r.condition, conditionLabel: CONDITION_LABEL[r.condition], level: r.level, reason: r.reason, advice: r.advice });
    }
    const lower = med.toLowerCase();
    for (const a of others) {
      const head = lower.split(/[\s(]/)[0];
      // An allergy recorded by class ("cephalosporin", "quinolone"…) matches every drug in the class.
      const byClass = ALLERGY_CLASSES.some(([cls, drugs]) => cls.test(a) && drugs.test(med));
      if (byClass || lower.includes(a) || (head.length >= 4 && a.includes(head))) {
        out.push({ medication: med, condition: 'other_allergy', conditionLabel: `Allergy: ${a}`, level: 'avoid', reason: `Recorded allergy to ${a}` });
        break;
      }
    }
  }
  return out.sort((a, b) => (a.level === b.level ? 0 : a.level === 'avoid' ? -1 : 1));
}

/** Ticks suggested by the allergy text already on the record (the clinician confirms). */
export function screenFromRecord(allergyText: string, comorbidityText = ''): PrescribingScreen {
  const a = allergyText.toLowerCase();
  const c = comorbidityText.toLowerCase();
  const conditions = new Set<ConditionId>();
  if (/sulf|sulph|septrin|bactrim|co-?trimoxazole|fansidar/.test(a)) conditions.add('sulfa_allergy');
  if (/penicillin|amoxicillin|ampicillin|augmentin|ampiclox|cloxacillin/.test(a)) conditions.add('penicillin_allergy');
  if (/nsaid|aspirin|ibuprofen|diclofenac|brufen|voltaren/.test(a)) conditions.add('nsaid_allergy');
  if (/g6pd/.test(a + c)) conditions.add('g6pd_deficient');
  if (/peptic|ulcer disease|\bpud\b|gastric ulcer|duodenal ulcer|gi bleed/.test(c)) conditions.add('peptic_ulcer');
  if (/asthma|copd/.test(c)) conditions.add('asthma');
  if (/\bckd\b|kidney|renal/.test(c)) conditions.add('renal');
  if (/sickle|\bhbss\b|\bscd\b/.test(c)) conditions.add('sickle_cell');
  if (/diabet|\bdm\b/.test(c)) conditions.add('diabetes');
  if (/epilep|seizure/.test(c)) conditions.add('epilepsy');
  if (/heart failure|\bccf\b|\bhf\b/.test(c)) conditions.add('heart_failure');
  const matched = /sulf|sulph|septrin|bactrim|co-?trimoxazole|fansidar|penicillin|amoxicillin|ampicillin|augmentin|ampiclox|cloxacillin|nsaid|aspirin|ibuprofen|diclofenac|brufen|voltaren|g6pd/;
  const otherAllergies = allergyText
    .split(/[,;\n]/).map((s) => s.trim())
    .filter((s) => s && !matched.test(s.toLowerCase()) && !/^(nil|none|nkda|no known)/i.test(s))
    .join(', ');
  return { conditions: [...conditions], otherAllergies };
}

/** One line for a prescription's notes, recording the screen and any override. */
export function screenSummary(screen: PrescribingScreen, overrides: Record<string, string>): string {
  const conds = screen.conditions.map((c) => CONDITION_LABEL[c]).join(', ') || 'none of the listed conditions';
  const other = screen.otherAllergies ? `; other allergies: ${screen.otherAllergies}` : '';
  const ov = Object.entries(overrides).filter(([, r]) => r.trim()).map(([m, r]) => `${m} prescribed despite warning — ${r.trim()}`);
  return [`Safety screen: ${conds}${other}.`, ...ov].join(' ');
}
