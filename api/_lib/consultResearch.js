// Consults as research data — pure, so it is tested.
//
// Each received consult becomes one de-identified row of variables a
// researcher can analyse: who referred, what for (a diagnostic category read
// from the free text), how urgent, when it arrived (in or out of hours, West
// Africa Time), how long each step took, and what happened afterwards (the
// admission it opened, length of stay, surgery, discharge outcome).
//
// No names, phone numbers or hospital numbers leave this module; rows carry a
// study number (C0001…) in date order. The diagnosis text is kept only after
// the patient's own name has been removed from it.
import { deidentifyText } from './deidentify.js';

// ── Diagnostic categories ───────────────────────────────────────────────────
// The spectrum referred to a West African plastic surgery service. Order
// matters: the first category that matches is the primary one, so specific
// conditions come before the general ones that would also match them.
export const CATEGORIES = [
  { key: 'burns', label: 'Burns', re: /\bburns?\b|\bscalds?\b|flame injur|electrical injur|electrocution|chemical injur|acid (attack|injur|bath)|inhalation injur|\bTBSA\b/i },
  { key: 'diabetic_foot', label: 'Diabetic foot disease', re: /diabetic\s+(foot|ulcer|wound|gangrene)|\bDFU\b|\bDFI\b|diabetic septic foot|diabetes.{0,40}(foot|ulcer|gangrene)/i },
  { key: 'necrotising_sti', label: 'Necrotising soft tissue infection', re: /necroti[sz]ing\s+(fasciitis|soft tissue|infection)|\bNSTIs?\b|fournier|\bNF\b(?! ?\d)|synergistic gangrene/i },
  { key: 'sickle_cell_ulcer', label: 'Sickle cell leg ulcer', re: /sickle.{0,30}ulcer|\bSCD\b.{0,30}ulcer|\bHbSS\b.{0,30}ulcer|ulcer.{0,30}(sickle|\bSCD\b|\bHbSS\b)/i },
  { key: 'pressure_injury', label: 'Pressure injury', re: /pressure\s+(sore|ulcer|injur|area)|decubitus|bed\s?sores?/i },
  { key: 'buruli_noma', label: 'Buruli ulcer / noma', re: /buruli|mycobacterium ulcerans|\bnoma\b|cancrum oris/i },
  { key: 'snakebite', label: 'Snakebite', re: /snake\s?bite|envenomation|viper/i },
  { key: 'extravasation', label: 'Extravasation / injection injury', re: /extravasation|infiltration injur|drip site|cannula site|injection (site|abscess|injur)|intramuscular.{0,20}(abscess|injur)|post.?injection/i },
  { key: 'surgical_complication', label: 'Surgical wound complication', re: /dehiscen|burst abdomen|wound breakdown|surgical site infection|\bSSI\b|post.?op(erative)?\s+(wound|infection)|infected (surgical|laparotomy|caesarean|operation) wound|failed flap|flap (failure|necrosis)|enterocutaneous|incisional/i },
  { key: 'hand', label: 'Hand and upper limb', re: /\bhand\b|finger|thumb|digit|\bwrist\b|tendon|flexor|extensor|metacarp|phalan|carpal|nail bed|\bpalm(ar)?\b/i },
  { key: 'facial_trauma', label: 'Facial / maxillofacial injury', re: /(facial|face|lip|nose|nasal|ear|eyelid|scalp|cheek)\s+(laceration|injur|wound|avulsion|defect|trauma)|maxillofacial|mandib|zygom/i },
  { key: 'trauma', label: 'Trauma / acute soft tissue injury', re: /laceration|degloving|avulsion|crush|road traffic|\bRTA\b|\bRTC\b|motorcycle|okada|gunshot|\bGSW\b|machete|stab|cut injur|(dog|human|animal) bite|open fracture|gustilo|traumatic (wound|ulcer|amputation)|soft tissue (injur|defect|loss)|exposed (bone|tendon|plate|implant)|blast|fall from/i },
  { key: 'infection', label: 'Soft tissue infection', re: /cellulitis|abscess|pyomyositis|infected wound|wound infection|septic wound|carbuncle|necrotic wound|wet gangrene|osteomyelitis/i },
  { key: 'gangrene_vascular', label: 'Gangrene / vascular', re: /gangrene|ischaemi|ischemi|peripheral (arterial|vascular)|\bPAD\b|\bPVD\b|venous (ulcer|insufficien)|vasculitis|purpura fulminans/i },
  { key: 'chronic_wound', label: 'Chronic wound / ulcer (other)', re: /chronic (wound|ulcer)|non.?healing|leg ulcer|\bulcers?\b|marjolin/i },
  { key: 'keloid_scar', label: 'Keloid, scar and contracture', re: /keloid|hypertrophic scar|contracture|scar (revision|release)|post.?burn (scar|contracture|deformit)/i },
  { key: 'tumour', label: 'Tumours and masses', re: /tumou?r|mass\b|swelling|lump|lipoma|cancer|carcinoma|\bSCC\b|\bBCC\b|melanoma|sarcoma|kaposi|neurofibroma|malignan|neoplas|cyst\b|growth/i },
  { key: 'congenital', label: 'Congenital anomalies', re: /cleft|syndactyl|polydactyl|hypospadias|congenital|haemangioma|hemangioma|vascular malformation|lymphatic malformation|birth (defect|mark)|craniofacial|microtia|constriction band/i },
  { key: 'breast', label: 'Breast', re: /breast|gynaecomastia|gynecomastia|mammaplasty|mastectomy/i },
  { key: 'lymphoedema', label: 'Lymphoedema', re: /lymph(o)?edema|lymphoedema|elephantiasis|podoconiosis/i },
  { key: 'genital_perineal', label: 'Genital / perineal', re: /perineal|perineum|scrot|penile|vulva|genital/i },
];
const OTHER = { key: 'other', label: 'Other / unclassified' };
export const CATEGORY_LABEL = Object.fromEntries([...CATEGORIES, OTHER].map((c) => [c.key, c.label]));

/** Every category the text mentions, primary (first in CATEGORIES order) first. */
export function classifyConsult(text) {
  const t = String(text || '');
  const hits = CATEGORIES.filter((c) => c.re.test(t)).map((c) => c.key);
  // A burn's later scar or contracture is a reconstructive problem, not an acute burn.
  if (hits[0] === 'burns' && hits.includes('keloid_scar') && /contracture|post.?burn|scar/i.test(t) && !/acute|fresh|resuscitat|tbsa|\d+\s*%/i.test(t)) {
    hits.splice(hits.indexOf('keloid_scar'), 1); hits.unshift('keloid_scar');
  }
  return { primary: hits[0] || 'other', all: hits.length ? hits : ['other'] };
}

// ── Referring departments ───────────────────────────────────────────────────
export const DEPARTMENTS = [
  ['Accident & Emergency', /\bA\s?&\s?E\b|emergency|casualty|\bCHER\b|\bGOPD\b/i],
  ['Intensive care', /\bICU\b|intensive care|critical care|\bHDU\b/i],
  ['Orthopaedics', /ortho|trauma unit|fracture/i],
  ['Neurosurgery', /neuro\s?surg/i],
  ['Urology', /urolog/i],
  ['Paediatric surgery', /p(a)?ediatric surg|paed(s)?\s*surg/i],
  ['Cardiothoracic surgery', /cardio|thoracic|\bCTS\b/i],
  ['General surgery', /general surg|\bsurgery\b|\bGS\b|surgical (unit|ward)|colorectal|hepatobil|upper gi|endocrine surg|breast surg|oncology surg/i],
  ['Obstetrics & Gynaecology', /obstet|gyn(a)?ecol|\bO\s?&\s?G\b|labour ward|maternity|antenatal/i],
  ['Paediatrics', /p(a)?ediatric|\bpaeds?\b|neonat|\bSCBU\b|\bNICU\b|children/i],
  // The specific medical specialties before the catch-all "medicine".
  ['Family medicine', /family med|general practice|\bGP\b/i],
  ['Oncology / radiotherapy', /oncolog|radiotherap|radiation/i],
  ['Dermatology', /dermat|skin clinic/i],
  ['ENT / ophthalmology / dental', /\bENT\b|otolaryng|ophthalm|\beye\b|dental|maxillofacial|\bOMFS\b/i],
  ['Psychiatry', /psychiat/i],
  ['Internal medicine', /medicine|medical (ward|unit)|endocrin|diabet|nephro|cardiol|gastro|haemato|hematol|rheumat|pulmon|chest|infectious|neurology|geriatric/i],
  ['External hospital', /general hospital|teaching hospital|federal medical|\bFMC\b|private hospital|clinic\b|mission hospital|referred from/i],
];
export function normaliseDepartment(...texts) {
  const t = texts.filter(Boolean).join(' ');
  if (!t.trim()) return 'Not recorded';
  for (const [label, re] of DEPARTMENTS) if (re.test(t)) return label;
  return 'Other';
}

// ── Time ────────────────────────────────────────────────────────────────────
const WAT_MS = 60 * 60 * 1000;
const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const hoursBetween = (a, b) => (a && b ? Math.round(((new Date(b) - new Date(a)) / 3_600_000) * 100) / 100 : null);
const validDate = (d) => (d && !Number.isNaN(new Date(d).getTime()) ? new Date(d) : null);

/** Calendar facts of a moment, in West Africa Time. */
export function watParts(when) {
  const d = validDate(when);
  if (!d) return null;
  const w = new Date(d.getTime() + WAT_MS);
  const day = w.getUTCDay();
  const hour = w.getUTCHours();
  const weekend = day === 0 || day === 6;
  return {
    date: w.toISOString().slice(0, 10),
    month: w.toISOString().slice(0, 7),
    year: w.getUTCFullYear(),
    quarter: `${w.getUTCFullYear()}-Q${Math.floor(w.getUTCMonth() / 3) + 1}`,
    weekday: DAYS[day],
    weekend,
    hour,
    // Working hours: Monday–Friday 08:00–16:00.
    outOfHours: weekend || hour < 8 || hour >= 16,
    // Rainy season in south-east Nigeria: April–October.
    season: w.getUTCMonth() >= 3 && w.getUTCMonth() <= 9 ? 'Rainy (Apr–Oct)' : 'Dry (Nov–Mar)',
  };
}

export function ageGroup(age) {
  if (age == null || age === '' || Number.isNaN(Number(age))) return null;
  const a = Number(age);
  if (a < 1) return '<1';
  if (a < 5) return '1–4';
  if (a < 18) return '5–17';
  if (a < 40) return '18–39';
  if (a < 60) return '40–59';
  return '60+';
}

export function normaliseSex(s) {
  const t = String(s || '').trim().toLowerCase();
  if (/^m(ale)?$/.test(t)) return 'Male';
  if (/^f(emale)?$/.test(t)) return 'Female';
  return null;
}

const OUTCOME = (adm, ds) => {
  const t = String(ds?.discharge_type || adm?.status || '').toLowerCase();
  if (/deceas|death|died|dead/.test(t)) return 'Died';
  if (/against|dama|absconded|left/.test(t)) return 'Left against advice / absconded';
  if (/transfer/.test(t)) return 'Transferred';
  if (/discharg|normal|routine|home/.test(t)) return 'Discharged home';
  if (adm && /admitted|active/.test(String(adm.status || ''))) return 'Still admitted';
  return null;
};

/**
 * One consult → one research row.
 * @param c        a received_consults row
 * @param links    { admission?, discharge?, surgeries?: [] } for the patient the consult opened
 * @param index    position in date order (for the study number)
 */
export function consultToRow(c, links = {}, index = 0) {
  const text = [c.primary_diagnosis, c.indication, c.reason_for_referral, c.presenting_complaint, c.requested_input].filter(Boolean).join(' · ');
  const cls = classifyConsult(text);
  const arrived = c.referral_datetime || c.created_at;
  const when = watParts(c.created_at);
  const adm = links.admission || null;
  const ds = links.discharge || null;
  const surg = (links.surgeries || []).filter((s) => !/cancel/i.test(String(s.status || '')));
  const firstSurgery = surg.map((s) => validDate(s.scheduled_date)).filter(Boolean).sort((a, b) => a - b)[0] || null;
  const admitted = adm?.admission_date || null;
  const discharged = adm?.discharge_date || ds?.discharge_date || null;
  const names = [c.patient_name, ...(String(c.patient_name || '').split(/\s+/).filter((w) => w.length > 2))].filter(Boolean);
  const outcome = OUTCOME(adm, ds);
  const ttr = hoursBetween(c.created_at, c.reviewed_at);
  return {
    study_id: `C${String(index + 1).padStart(4, '0')}`,
    // Patient
    age: c.age == null ? null : Number(c.age),
    age_group: ageGroup(c.age),
    sex: normaliseSex(c.sex),
    // Referral
    referring_department: normaliseDepartment(c.referring_department, c.referring_unit, c.ward),
    external_referral: /hospital|clinic|external|private|general hospital|\bFMC\b/i.test(String(c.referring_hospital || '')) && !/unth|university of nigeria/i.test(String(c.referring_hospital || '')),
    source: c.source === 'public_form' ? 'Shared link (referring team)' : c.source === 'handwritten_scan' ? 'Scanned handwritten note' : 'Entered by our team',
    urgency: ['emergency', 'urgent', 'routine'].includes(String(c.urgency)) ? String(c.urgency) : null,
    category: cls.primary,
    category_label: CATEGORY_LABEL[cls.primary],
    categories: cls.all.join('; '),
    multiple_problems: cls.all.length > 1,
    diagnosis_text: deidentifyText(String(c.primary_diagnosis || c.indication || '').slice(0, 300), names) || null,
    // Timing (West Africa Time)
    referral_date: when?.date || null,
    month: when?.month || null,
    quarter: when?.quarter || null,
    year: when?.year ?? null,
    weekday: when?.weekday || null,
    weekend: when ? when.weekend : null,
    hour: when?.hour ?? null,
    out_of_hours: when ? when.outOfHours : null,
    season: when?.season || null,
    // Process times (hours from arrival)
    hours_to_acknowledge: hoursBetween(c.created_at, c.acknowledged_at),
    hours_to_review: ttr,
    hours_to_plan_approval: hoursBetween(c.created_at, c.plan_approved_at),
    hours_to_plan_implemented: hoursBetween(c.created_at, c.plan_implemented_at),
    hours_to_close: hoursBetween(c.created_at, c.closed_at),
    reviewed: !!c.reviewed_at,
    reviewed_within_24h: ttr == null ? (c.reviewed_at ? null : false) : ttr <= 24,
    referral_to_arrival_hours: hoursBetween(arrived, c.created_at),
    status: c.status || null,
    completed: ['plan_implemented', 'closed'].includes(String(c.status)),
    cancelled: String(c.status) === 'cancelled',
    // What happened afterwards
    admitted_under_unit: !!adm,
    length_of_stay_days: admitted && discharged ? Math.max(0, Math.round((new Date(discharged) - new Date(admitted)) / 86_400_000)) : null,
    surgery_performed: surg.length > 0,
    procedures_count: surg.length,
    procedure_type: surg[0]?.procedure_type || null,
    days_to_surgery: firstSurgery ? Math.max(0, Math.round((firstSurgery - new Date(c.created_at)) / 86_400_000)) : null,
    outcome,
    died: outcome == null ? null : outcome === 'Died',
  };
}

/** What each variable is, for the analysis screen. */
export const VARIABLES = [
  { key: 'study_id', label: 'Study number', type: 'id', group: 'Identifier' },
  { key: 'age', label: 'Age (years)', type: 'continuous', group: 'Patient' },
  { key: 'age_group', label: 'Age group', type: 'categorical', group: 'Patient', order: ['<1', '1–4', '5–17', '18–39', '40–59', '60+'] },
  { key: 'sex', label: 'Sex', type: 'categorical', group: 'Patient' },
  { key: 'referring_department', label: 'Referring department', type: 'categorical', group: 'Referral' },
  { key: 'external_referral', label: 'Referred from another hospital', type: 'binary', group: 'Referral' },
  { key: 'source', label: 'How the consult arrived', type: 'categorical', group: 'Referral' },
  { key: 'urgency', label: 'Urgency', type: 'categorical', group: 'Referral', order: ['emergency', 'urgent', 'routine'] },
  { key: 'category_label', label: 'Diagnostic category', type: 'categorical', group: 'Condition' },
  { key: 'multiple_problems', label: 'More than one problem category', type: 'binary', group: 'Condition' },
  { key: 'diagnosis_text', label: 'Diagnosis (text)', type: 'text', group: 'Condition' },
  { key: 'referral_date', label: 'Date of referral', type: 'date', group: 'Timing' },
  { key: 'month', label: 'Month', type: 'categorical', group: 'Timing', ordinal: true },
  { key: 'quarter', label: 'Quarter', type: 'categorical', group: 'Timing', ordinal: true },
  { key: 'year', label: 'Year', type: 'categorical', group: 'Timing', ordinal: true },
  { key: 'weekday', label: 'Day of the week', type: 'categorical', group: 'Timing', order: DAYS },
  { key: 'weekend', label: 'Weekend', type: 'binary', group: 'Timing' },
  { key: 'hour', label: 'Hour of arrival (WAT)', type: 'continuous', group: 'Timing' },
  { key: 'out_of_hours', label: 'Out of hours (before 08:00, after 16:00, weekends)', type: 'binary', group: 'Timing' },
  { key: 'season', label: 'Season', type: 'categorical', group: 'Timing' },
  { key: 'hours_to_acknowledge', label: 'Hours to acknowledgement', type: 'continuous', group: 'Process' },
  { key: 'hours_to_review', label: 'Hours to review', type: 'continuous', group: 'Process' },
  { key: 'hours_to_plan_approval', label: 'Hours to plan approval', type: 'continuous', group: 'Process' },
  { key: 'hours_to_plan_implemented', label: 'Hours to plan implemented', type: 'continuous', group: 'Process' },
  { key: 'hours_to_close', label: 'Hours to closure', type: 'continuous', group: 'Process' },
  { key: 'reviewed', label: 'Reviewed', type: 'binary', group: 'Process' },
  { key: 'reviewed_within_24h', label: 'Reviewed within 24 hours', type: 'binary', group: 'Process' },
  { key: 'status', label: 'Consult status', type: 'categorical', group: 'Process' },
  { key: 'completed', label: 'Plan implemented or closed', type: 'binary', group: 'Process' },
  { key: 'cancelled', label: 'Cancelled', type: 'binary', group: 'Process' },
  { key: 'admitted_under_unit', label: 'Admission opened under the unit', type: 'binary', group: 'Outcome' },
  { key: 'length_of_stay_days', label: 'Length of stay (days)', type: 'continuous', group: 'Outcome' },
  { key: 'surgery_performed', label: 'Surgery performed', type: 'binary', group: 'Outcome' },
  { key: 'procedures_count', label: 'Number of procedures', type: 'continuous', group: 'Outcome' },
  { key: 'procedure_type', label: 'Procedure type', type: 'categorical', group: 'Outcome' },
  { key: 'days_to_surgery', label: 'Days from consult to surgery', type: 'continuous', group: 'Outcome' },
  { key: 'outcome', label: 'Discharge outcome', type: 'categorical', group: 'Outcome' },
  { key: 'died', label: 'Died', type: 'binary', group: 'Outcome' },
];
