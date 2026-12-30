/**
 * Builds the whole discharge plan from what is already on the record: the
 * latest saved reviews (their diagnosis, medicines, plan and dressing
 * protocol), active prescriptions, operations done this admission, the
 * approved ward-round plan, pending results and the last vital signs.
 *
 * Nothing here is final. Every line is a suggestion the reviewer edits
 * before saving and approving. Facts (diagnoses, drugs, operations, dates)
 * are copied from the record in the record's own words; the advice lines
 * (activity restrictions, warning signs) were drafted from the
 * condition rules below and confirmed by the owner (30 Dec 2026).
 */
import { dressingPlanText } from '../wound/phaseProtocol';
import { clinicDayAt, ymd } from '../../utils/unitWeek';

/** Advice wording below: drafted from standard post-discharge guidance, confirmed by the owner 30 Dec 2026. */
export const DISCHARGE_ADVICE_DRAFT = false;

export interface DraftMedication {
  name: string;
  dosage: string;
  route: string;
  frequency: string;
  duration: string;
  instructions: string;
  /** Ticked lines go on the discharge prescription. */
  include: boolean;
  /** Why the line starts unticked. */
  hold?: string;
  /** Where it came from ("Prescription 27 Dec", "Pressure sore review"). */
  source: string;
}

export interface DraftFollowUp { clinic: string; date: string; doctor: string; instructions: string }

export interface DischargeDraft {
  final_diagnosis: string[];
  procedures_performed: string[];
  discharge_summary: string;
  hospital_course: string;
  /** At most 100 characters (the summaries table column). */
  condition_on_discharge: string;
  medications: DraftMedication[];
  follow_up: DraftFollowUp[];
  activity_restrictions: string[];
  warning_signs: string[];
  wound_care_instructions: string;
  dietary_advice: string;
  /** What the draft was built from, for the reviewer. */
  sources: string[];
}

export interface DischargeSources {
  patient: any;
  admission: any | null;
  encounters: any[];
  problems: any[];
  planItems: any[];
  prescriptions: any[];
  surgeries: any[];
  /** Scribe plans (status + approved_plan object). */
  scribePlans: any[];
  labOrders: any[];
  vitals: any[];
  today: Date;
}

// ── helpers ────────────────────────────────────────────────────────────────

const clean = (v: unknown) => (v == null ? '' : String(v).replace(/\s+/g, ' ').trim());
const toDate = (v: unknown): Date | null => {
  if (!v) return null;
  const d = v instanceof Date ? v : typeof v === 'number' ? new Date(v) : new Date(String(v));
  return Number.isNaN(d.getTime()) ? null : d;
};
const ms = (v: unknown) => toDate(v)?.getTime() ?? 0;
const fmtDate = (v: unknown) => { const d = toDate(v); return d ? d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) : ''; };
const parseObj = (v: unknown): any => {
  if (typeof v === 'string') { try { return JSON.parse(v); } catch { return null; } }
  return v && typeof v === 'object' ? v : null;
};
/** Case- and punctuation-insensitive de-duplication, first wording kept. */
export function uniqueLines(xs: string[]): string[] {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const x of xs) {
    const t = clean(x);
    const k = t.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
    if (!t || seen.has(k)) continue;
    seen.add(k);
    out.push(t);
  }
  return out;
}
const textList = (v: unknown): string[] => {
  if (v == null) return [];
  if (Array.isArray(v)) return v.map((x) => (typeof x === 'string' ? x : clean(x?.text ?? x?.label ?? x?.name))).filter(Boolean);
  const s = clean(v);
  if (s.startsWith('[')) { try { return textList(JSON.parse(s)); } catch { /* text */ } }
  return s ? [s] : [];
};

const INACTIVE_RX = /discontinu|stop|cancel|complete|withheld|withdrawn|expired|error/i;
const DONE_SURGERY = /^(completed|done|performed)$/i;
const RESOLVED = /resolved|closed|inactive|ruled|error|excluded/i;
const INJECTABLE = /\b(iv|im|sc|s\/c|subcut|subcutaneous|intravenous|intramuscular|infusion|injection|inj)\b/i;
const VTE_DRUG = /enoxaparin|clexane|heparin|fondaparinux|dalteparin|tinzaparin/i;
const ANTICOAG = /enoxaparin|clexane|heparin|fondaparinux|dalteparin|tinzaparin|warfarin|rivaroxaban|apixaban|dabigatran/i;

/** First word of a drug name, lower case — enough to match "Paracetamol 1 g" with "Tabs Paracetamol". */
export function drugKey(name: string): string {
  const words = clean(name).toLowerCase().replace(/[^a-z0-9 ]+/g, ' ').split(' ')
    .filter((w) => w && !/^(tab|tabs|tablet|tablets|cap|caps|capsule|capsules|inj|injection|syrup|susp|suspension|iv|im|po|sc)$/.test(w));
  return words[0] || '';
}

/** Since the admission (all of it when there is no admission). */
const inAdmission = (at: unknown, since: number) => !since || ms(at) >= since - 24 * 3600 * 1000;

// ── encounters ─────────────────────────────────────────────────────────────

interface ReviewInfo {
  title: string;
  key: string;
  at: number;
  status: string;
  diagnosis: string;
  impression: string;
  conditionId: string;
  data: any;
}

/** The latest saved review of each kind in this admission (signed preferred when equally recent). */
export function latestReviews(encounters: any[], since: number): ReviewInfo[] {
  const byKey = new Map<string, ReviewInfo>();
  for (const e of encounters || []) {
    if (!e || e.status === 'entered_in_error') continue;
    const at = ms(e.signed_at || e.submitted_at || e.updated_at || e.created_at);
    if (!inAdmission(at, since)) continue;
    const summary = parseObj(e.summary) || {};
    const data = parseObj(e.data) || {};
    const conditionId = e.encounter_type === 'condition_review' ? clean(data.procedureId) : '';
    const key = clean(summary.template) || `${e.encounter_type}:${clean(data.procedureId)}`;
    const info: ReviewInfo = {
      title: clean(summary.title) || clean(e.encounter_type).replace(/_/g, ' '),
      key, at, status: clean(e.status), conditionId, data,
      diagnosis: clean(summary.diagnosis) || clean(data.answers?.diagnosis?.working) || '',
      impression: clean(summary.impression || data.impression),
    };
    const prev = byKey.get(key);
    if (!prev || at > prev.at) byKey.set(key, info);
  }
  return [...byKey.values()].sort((a, b) => b.at - a.at);
}

// ── advice rules (owner-confirmed wording) ───────────────────────────────────────────

interface AdviceRule {
  id: string;
  /** Matched against diagnoses, operations, review titles and condition ids. */
  test: RegExp;
  restrictions: string[];
  warnings: string[];
  followUp?: string[];
  diet?: string[];
}

export const GENERAL_WARNINGS = [
  'Fever of 38 °C or higher, or shivering',
  'The wound becoming more painful, red, swollen or hot, or leaking pus or a bad smell',
  'Bleeding that soaks through the dressing',
  'Calf pain or swelling, chest pain or sudden breathlessness — go to the Emergency department at once',
];

export const ADVICE_RULES: AdviceRule[] = [
  {
    id: 'graft', test: /graft|stsg|ftsg|split.?skin|full.?thickness skin/i,
    restrictions: [
      'Keep the graft dressing dry and in place until the clinic review; do not remove it at home',
      'If the graft is on a leg or foot: keep the leg raised when sitting and walk only short distances until the graft is checked',
      'Leave the donor-site dressing alone; do not peel off crusts as it heals',
    ],
    warnings: ['Fluid, pus or a bad smell coming from under the graft dressing'],
    followUp: ['Graft and donor-site check'],
  },
  {
    id: 'flap', test: /\bflap\b/i,
    restrictions: [
      'No pressure on the flap: do not lie on it, and avoid tight clothing or straps over it',
      'No smoking or other nicotine products — they starve the flap of blood',
    ],
    warnings: ['The flap turning pale, blue, dark or cold, or swelling quickly — come to the Emergency department at once'],
    followUp: ['Flap check'],
  },
  {
    id: 'hand', test: /tendon|hand|finger|thumb|wrist|flexor|extensor|congenital_hand|hand_infection|syndactyl|polydactyl/i,
    restrictions: [
      'Wear the splint at all times as shown; take it off only for the exercises you were taught',
      'No lifting, gripping or driving with the operated hand until cleared in clinic',
      'Keep the hand raised above the level of the heart for the first week',
    ],
    warnings: [
      'Numbness, worsening pain, or fingers turning pale or blue',
      'Suddenly being unable to bend or straighten a finger (possible tendon rupture)',
    ],
    followUp: ['Hand therapy (physiotherapy) review'],
  },
  {
    id: 'diabetic_foot', test: /diabetic foot|\bdfu\b|foot ulcer|charcot|amputation/i,
    restrictions: [
      'Keep weight off the affected foot: use the offloading shoe, cast or crutches as instructed',
      'Check both feet every day and never walk barefoot',
    ],
    warnings: ['A new blister, sore, colour change or swelling on either foot'],
    followUp: ['Diabetic foot review'],
  },
  {
    id: 'diabetes', test: /diabet|\bdm\b|t2dm|t1dm/i,
    restrictions: ['Take the diabetes medicines as prescribed and check blood glucose as advised'],
    warnings: ['Blood glucose repeatedly above 15 mmol/L or below 4 mmol/L, or feeling faint, sweaty or confused'],
    diet: ['Diabetic diet: regular meals, limit sugar and sweet drinks, enough protein for wound healing'],
  },
  {
    id: 'pressure', test: /pressure (sore|injury|ulcer)|pressure_injury|bed ?sore|decubitus|sacral/i,
    restrictions: [
      'Change position at least every 2 hours, day and night; do not lie directly on the wound',
      'Use the pressure-relieving mattress or cushion; keep the skin clean and dry',
    ],
    warnings: ['New redness that does not fade when pressed, or new broken skin over a bony area'],
    diet: ['High-protein diet (eggs, beans, fish, meat, milk) with enough fluids to support healing'],
  },
  {
    id: 'abdomen', test: /abdom|laparotom|burst|dehiscence|hernia|abdominal_wound|fistula/i,
    restrictions: [
      'No lifting heavier than about 5 kg and no straining for 6 weeks',
      'Support the wound with a pillow or binder when coughing or sneezing',
    ],
    warnings: [
      'The wound opening, or fluid or bowel content leaking from it',
      'Vomiting, a swollen tummy, or not passing stool or wind',
    ],
  },
  {
    id: 'burns', test: /burn|scald|contracture/i,
    restrictions: [
      'Moisturise healed skin 2–3 times a day and keep it out of direct sun',
      'Wear pressure garments as fitted, and do the stretching exercises every day',
    ],
    warnings: ['Blisters or breakdown on healed skin, or tight bands forming across a joint'],
    followUp: ['Scar and contracture review (pressure garments, physiotherapy)'],
    diet: ['High-protein, high-energy diet until the wounds have healed'],
  },
  {
    id: 'fournier', test: /fournier|perine|scrot|genital/i,
    restrictions: ['Keep the perineum clean: wash and pat dry after every stool'],
    warnings: ['Spreading redness, darkening skin or severe pain in the groin or perineum', 'Difficulty passing urine'],
  },
  {
    id: 'fracture', test: /fracture|external fix|ex.?fix|open_fracture|k.?wire/i,
    restrictions: [
      'Do not put weight on the limb until cleared in clinic',
      'Clean the pin sites daily as taught',
    ],
    warnings: ['Pin-site redness, pus or loosening', 'Increasing pain, numbness, or a cold or pale hand or foot'],
    followUp: ['Orthopaedic review and X-ray if planned'],
  },
  {
    id: 'sjs', test: /stevens|johnson|\bsjs\b|\bten\b|epidermal necrolysis|drug reaction|dress\b|sjs_ten|drug_reaction/i,
    restrictions: [
      'Never take the drug that caused the reaction again (or related drugs); show the allergy note to every health worker and pharmacist',
      'Use the eye drops and mouth care as prescribed',
    ],
    warnings: ['A new rash, blisters, or sores in the mouth or eyes after any new medicine'],
    followUp: ['Eye (ophthalmology) review'],
  },
  {
    id: 'cleft', test: /cleft|palate|cheilo|palato/i,
    restrictions: [
      'Feed with the cup, spoon or special bottle as taught; keep fingers, toys and teats out of the mouth until reviewed',
      'Use the arm splints if given',
    ],
    warnings: ['Poor feeding, noisy or difficult breathing, or bleeding from the mouth or nose'],
    followUp: ['Speech and feeding review'],
  },
  {
    id: 'spina_bifida', test: /spina bifida|myelomening|spina_bifida|neural tube/i,
    restrictions: ['Nurse the baby on the side or front; keep pressure off the back wound'],
    warnings: [
      'Bulging soft spot, vomiting, unusual sleepiness or a fast-growing head',
      'Clear fluid leaking from the back wound',
    ],
    followUp: ['Neurosurgery and urology review'],
  },
  {
    id: 'vaginal', test: /vagin|atresia|neovagin|mould|dilat/i,
    restrictions: ['Use the vaginal mould or dilator exactly as instructed'],
    warnings: ['Heavy bleeding, offensive discharge, or difficulty passing urine'],
  },
  {
    id: 'skin_cancer', test: /carcinoma|melanoma|\bscc\b|\bbcc\b|tumou?r|malignan|cancer|albin|scalp_tumour|albinism_skin_cancer/i,
    restrictions: ['Sun protection every day: broad-brimmed hat, long sleeves, and sunscreen SPF 30+ reapplied every 2 hours outdoors'],
    warnings: ['A new lump, a sore that does not heal, or a spot that bleeds'],
    followUp: ['Histology result and further treatment plan'],
  },
  {
    id: 'hidradenitis', test: /hidradenitis|\bhs\b|acne inversa/i,
    restrictions: ['Wear loose cotton clothing; avoid shaving or friction over the affected areas'],
    warnings: ['A new painful lump, or a boil that spreads quickly with fever'],
  },
  {
    id: 'scd', test: /sickle|\bscd\b|hbss/i,
    restrictions: ['Drink plenty of fluids and keep warm'],
    warnings: ['Severe bone, chest or tummy pain, or breathlessness (possible crisis)'],
  },
];

// ── medicines ──────────────────────────────────────────────────────────────

function holdFor(name: string, route: string): string | undefined {
  if (VTE_DRUG.test(name)) return 'In-hospital DVT prophylaxis — continue at home only if the consultant decides';
  if (INJECTABLE.test(route) || INJECTABLE.test(name)) return 'Given by injection — change to a tablet form or stop before discharge';
  return undefined;
}

export function draftMedications(s: Pick<DischargeSources, 'prescriptions'>, reviews: ReviewInfo[]): DraftMedication[] {
  const out: DraftMedication[] = [];
  const have = new Set<string>();
  const push = (m: Omit<DraftMedication, 'include' | 'hold'>) => {
    const key = drugKey(m.name);
    if (!key || have.has(key)) return;
    have.add(key);
    const hold = holdFor(m.name, m.route);
    out.push({ ...m, include: !hold, ...(hold ? { hold } : {}) });
  };
  const rx = [...(s.prescriptions || [])].sort((a, b) => ms(b.prescribed_at || b.created_at) - ms(a.prescribed_at || a.created_at));
  for (const r of rx) {
    if (INACTIVE_RX.test(clean(r.status))) continue;
    const src = `Prescription ${fmtDate(r.prescribed_at || r.created_at)}`.trim();
    const items = Array.isArray(r.prescriptions) && r.prescriptions.length ? r.prescriptions : [r];
    for (const m of items) {
      if (INACTIVE_RX.test(clean(m.status))) continue;
      const name = clean(m.medication_name ?? m.medication ?? m.name);
      if (!name) continue;
      push({
        name, dosage: clean(m.dosage ?? m.dose), route: clean(m.route), frequency: clean(m.frequency),
        duration: clean(m.duration), instructions: clean(m.instructions ?? m.notes), source: src,
      });
    }
  }
  for (const rv of reviews) {
    for (const m of (Array.isArray(rv.data?.medications) ? rv.data.medications : [])) {
      if (m?.include === false) continue;
      const name = clean(m?.name);
      if (!name) continue;
      push({
        name, dosage: clean(m.dosage), route: clean(m.route), frequency: clean(m.frequency),
        duration: clean(m.duration), instructions: clean(m.notes), source: rv.title,
      });
    }
  }
  return out;
}

// ── builder ────────────────────────────────────────────────────────────────

const vitalLine = (v: any) => {
  if (!v) return '';
  const bp = v.bp_systolic && v.bp_diastolic ? `BP ${clean(v.bp_systolic)}/${clean(v.bp_diastolic)}` : clean(v.blood_pressure) ? `BP ${clean(v.blood_pressure)}` : '';
  return [
    v.temperature != null && v.temperature !== '' ? `T ${clean(v.temperature)} °C` : '',
    v.pulse != null && v.pulse !== '' ? `P ${clean(v.pulse)}` : '',
    bp,
    v.spo2 != null && v.spo2 !== '' ? `SpO₂ ${clean(v.spo2)}%` : (v.oxygen_saturation ? `SpO₂ ${clean(v.oxygen_saturation)}%` : ''),
  ].filter(Boolean).join(', ');
};

/** The first clinic day at least `days` days after `from`. */
export function nextClinicDate(from: Date, days = 7): string {
  const d = new Date(from);
  d.setDate(d.getDate() + days);
  return ymd(clinicDayAt(0, d));
}

export function buildDischargeDraft(s: DischargeSources): DischargeDraft {
  const p = s.patient || {};
  const a = s.admission || null;
  const since = a ? ms(a.admission_date || a.created_at) : 0;
  const reviews = latestReviews(s.encounters, since);
  const sources: string[] = [];

  // Diagnoses: the latest reviews' diagnoses first, then active problems, then the admission's.
  const final_diagnosis = uniqueLines([
    ...reviews.map((r) => r.diagnosis),
    ...(s.problems || []).filter((x) => !RESOLVED.test(clean(x.status))).map((x) => clean(x.label)),
    clean(a?.provisional_diagnosis),
    clean(p.primary_diagnosis),
  ]);

  // Operations done this admission.
  const ops = (s.surgeries || [])
    .filter((x) => DONE_SURGERY.test(clean(x.status)) && inAdmission(x.actual_end_time || x.scheduled_date, since))
    .sort((x, y) => ms(x.actual_end_time || x.scheduled_date) - ms(y.actual_end_time || y.scheduled_date));
  const procedures_performed = uniqueLines(ops.map((x) => {
    const when = fmtDate(x.actual_end_time || x.scheduled_date);
    return `${clean(x.procedure_name) || 'Operation'}${when ? ` (${when})` : ''}`;
  }));

  const medications = draftMedications(s, reviews);

  // Vitals: the latest reading.
  const lastVital = [...(s.vitals || [])].sort((x, y) => ms(y.recorded_at || y.date || y.created_at) - ms(x.recorded_at || x.date || x.created_at))[0];
  const vitals = vitalLine(lastVital);
  let condition_on_discharge = vitals ? `Stable — ${vitals}` : 'Stable, fit for discharge';
  if (condition_on_discharge.length > 100) condition_on_discharge = condition_on_discharge.slice(0, 100).replace(/,[^,]*$/, '');

  // Hospital course: the record's words, in order.
  const admitted = fmtDate(a?.admission_date || a?.created_at);
  const reason = clean(a?.reasons_for_admission) || clean(a?.presenting_complaint) || clean(a?.provisional_diagnosis);
  const losDays = a && since ? Math.max(0, Math.round((s.today.getTime() - since) / 86400000)) : null;
  const course: string[] = [];
  if (a) course.push(`Admitted on ${admitted}${clean(a.route_of_admission) ? ` via ${clean(a.route_of_admission)}` : ''}${reason ? ` with ${reason}` : ''}.`);
  if (final_diagnosis.length) course.push(`Diagnosis: ${final_diagnosis.join('; ')}.`);
  if (procedures_performed.length) course.push(`Operations: ${procedures_performed.join('; ')}.`);
  for (const r of [...reviews].reverse()) {
    const bits = [r.impression, r.diagnosis && !r.impression.includes(r.diagnosis) ? r.diagnosis : ''].filter(Boolean).join(' — ');
    course.push(`${r.title} (${fmtDate(r.at)}${r.status === 'signed' ? ', signed' : ''})${bits ? `: ${bits}` : ''}.`);
  }
  if (losDays != null) course.push(`Length of stay: ${losDays} day${losDays === 1 ? '' : 's'}.`);
  const hospital_course = course.join('\n');

  const name = clean(p.full_name) || [clean(p.first_name), clean(p.last_name)].filter(Boolean).join(' ') || 'The patient';
  const discharge_summary = [
    `${name} was admitted${admitted ? ` on ${admitted}` : ''}${final_diagnosis[0] ? ` with ${final_diagnosis[0]}` : ''}`,
    procedures_performed.length ? `, underwent ${procedures_performed.join(', ')}` : '',
    `, and is fit for discharge on ${fmtDate(s.today)}.`,
  ].join('');

  // Advice rules: matched on everything we know about this admission.
  const haystack = [
    ...final_diagnosis, ...procedures_performed, ...reviews.map((r) => `${r.title} ${r.conditionId} ${r.key}`),
    clean(p.comorbidities), clean(p.chronic_conditions), clean(p.secondary_diagnoses),
  ].join(' \n ');
  const rules = ADVICE_RULES.filter((r) => r.test.test(haystack));
  const activity_restrictions = uniqueLines([
    ...rules.flatMap((r) => r.restrictions),
    ...(procedures_performed.length ? ['Rest at home for the first few days; increase walking gradually'] : []),
  ]);
  const warning_signs = uniqueLines([
    ...GENERAL_WARNINGS,
    ...rules.flatMap((r) => r.warnings),
    ...(medications.some((m) => m.include && ANTICOAG.test(m.name)) ? ['Unusual bleeding or bruising, black stools or blood in the urine (blood thinner)'] : []),
  ]);
  const dietary_advice = uniqueLines(rules.flatMap((r) => r.diet || [])).join('\n');

  // Wound care: the latest review's dressing protocol (approved first).
  const dressed = reviews.filter((r) => r.data?.dressing);
  const dressing = dressed.find((r) => r.data.dressing.approvedAt) || dressed[0];
  let wound_care_instructions = '';
  if (dressing) {
    try { wound_care_instructions = dressingPlanText(dressing.data.dressing).join('\n'); } catch { wound_care_instructions = ''; }
    if (wound_care_instructions && !dressing.data.dressing.approvedAt) wound_care_instructions = `(From ${dressing.title} — protocol not yet approved)\n${wound_care_instructions}`;
  }

  // Next visit.
  const approved = (s.scribePlans || []).filter((x) => clean(x.status) === 'approved').map((x) => parseObj(x.approved_plan)).filter(Boolean);
  const scribeFollowUp = approved.flatMap((x: any) => textList(x.followUp));
  const pendingResults = uniqueLines((s.labOrders || [])
    .filter((o) => !/complete|result|cancel|reject/i.test(clean(o.status)) && inAdmission(o.ordered_at || o.created_at, since))
    .map((o) => clean(o.test_name) || clean(o.test_type)));
  const openInvestigations = uniqueLines((s.planItems || [])
    .filter((x) => clean(x.kind) === 'investigation' && !/done|complete|cancel|declin/i.test(clean(x.status)))
    .map((x) => clean(x.text)));
  const visitFor = uniqueLines([
    'Wound review',
    ...rules.flatMap((r) => r.followUp || []),
    ...scribeFollowUp,
    ...(pendingResults.length ? [`Results to review: ${pendingResults.join(', ')}`] : []),
    ...(openInvestigations.length ? [`Outstanding: ${openInvestigations.join('; ')}`] : []),
  ]);
  const consultant = clean(a?.team_consultant_name) || clean(a?.admitting_consultant) || clean(p.consultant_in_charge);
  const unit = clean(a?.assigned_unit);
  const follow_up: DraftFollowUp[] = s.admission || procedures_performed.length || reviews.length ? [{
    clinic: `Plastic Surgery clinic${unit ? ` (${unit})` : ''}`,
    date: nextClinicDate(s.today, 7),
    doctor: consultant,
    instructions: visitFor.join('; '),
  }] : [];

  if (a) sources.push(`Admission ${admitted}`);
  if (reviews.length) sources.push(`${reviews.length} latest review${reviews.length === 1 ? '' : 's'} (${reviews.slice(0, 3).map((r) => `${r.title} ${fmtDate(r.at)}`).join('; ')}${reviews.length > 3 ? '…' : ''})`);
  const rxCount = medications.filter((m) => m.source.startsWith('Prescription')).length;
  if (rxCount) sources.push(`${rxCount} active prescription line${rxCount === 1 ? '' : 's'}`);
  if (ops.length) sources.push(`${ops.length} operation${ops.length === 1 ? '' : 's'}`);
  if (approved.length) sources.push('approved ward-round plan');
  if (lastVital) sources.push(`vital signs ${fmtDate(lastVital.recorded_at || lastVital.date || lastVital.created_at)}`);
  if (pendingResults.length) sources.push(`${pendingResults.length} pending result${pendingResults.length === 1 ? '' : 's'}`);

  return {
    final_diagnosis, procedures_performed, discharge_summary, hospital_course, condition_on_discharge,
    medications, follow_up, activity_restrictions, warning_signs, wound_care_instructions, dietary_advice, sources,
  };
}
