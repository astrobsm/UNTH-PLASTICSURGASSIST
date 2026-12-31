/**
 * Abdominal wound breakdown review: superficial dehiscence, fascial
 * dehiscence / burst abdomen, and enterocutaneous fistula.
 *
 * Built first from what the app holds (the clerking's surgical-site-infection
 * and wound-dehiscence rules: assess depth — fascial dehiscence is an
 * emergency — treat infection, optimise nutrition, secondary closure / NPWT),
 * then completed from the WUWHS consensus on surgical wound dehiscence (2018,
 * Sandy grading), the SNAP approach to intestinal fistula (sepsis, nutrition,
 * anatomy, plan; ESCP / ASPEN–FELANPE guidance) and NICE NG125 (surgical site
 * infection). Content confirmed by the owner 30 Dec 2026.
 */
import { ans, has, multi, n, note, num, sel, text } from '../templates/common';
import type { Answers, FlagRule, PlanRule, ScoreDef, TemplateSection } from '../templates/types';
import type { InfectionKind, PainSeverity } from '../prescribing/quickPacks';
import type { ConditionHandout, ConditionReviewDef, HandoutLang } from './types';
import { finishHandout, handoutT, HANDOUT_LANGS } from './handoutLanguages';
import { refer, UNIT } from './referralUnits';

export const ABDO_ID = 'abdominal_wound';
const RED = 'aw_red', OP = 'aw_op', WOUND = 'aw_wound', PLAN = 'aw_plan';

const AW_EMERGENCY = [
  'Bowel or omentum visible / eviscerated (burst abdomen)', 'Enteric content, bile or faeces in the wound', 'Peritonitis (rigid abdomen, guarding)',
  'Tense abdomen with falling urine output (? abdominal compartment syndrome)', 'Active bleeding from the wound', 'Confused or drowsy',
];
export const DEPTHS = [
  'Skin only — superficial', 'Subcutaneous — fascia intact', 'Fascia open — bowel not visible (contained)', 'Fascia open — bowel / omentum visible or out (burst abdomen)',
];
const RISKS = [
  'Diabetes', 'Obesity (BMI 30+)', 'Malnutrition / low albumin', 'Steroids or immunosuppression', 'Smoking', 'Chronic cough / COPD', 'Ascites', 'Jaundice',
  'Anaemia', 'Cancer', 'HIV', 'Previous laparotomy', 'Emergency operation', 'Contaminated / dirty operation', 'Vomiting / distension after surgery',
];

const list = (a: Answers, s: string, q: string): string[] => (Array.isArray(ans(a, s, q)) ? ans(a, s, q) : []).filter((x: string) => x !== 'None');
const emergency = (a: Answers) => list(a, RED, 'emergency');
const risks = (a: Answers) => list(a, OP, 'risks');
const depth = (a: Answers): string => String(ans(a, WOUND, 'depth') || '');
export const burst = (a: Answers) => depth(a).startsWith('Fascia open — bowel') || emergency(a).some(e => e.startsWith('Bowel or omentum'));
const fascial = (a: Answers) => depth(a).startsWith('Fascia open') || has(a, WOUND, 'probe', 'Fascial defect felt');
const fistula = (a: Answers) => has(a, WOUND, 'fistula', 'Yes — enterocutaneous fistula') || emergency(a).some(e => e.startsWith('Enteric content'));
const output = (a: Answers) => n(a, WOUND, 'output');
const peritonitis = (a: Answers) => emergency(a).some(e => e.startsWith('Peritonitis'));
const sepsis = (a: Answers) => {
  const t = n(a, RED, 'temp'), hr = n(a, RED, 'hr'), sbp = n(a, RED, 'sbp'), rr = n(a, RED, 'rr');
  const sirs = [t !== null && (t >= 38 || t < 36), hr !== null && hr > 90, rr !== null && rr > 20, (n(a, RED, 'wbc') ?? 8) > 12 || (n(a, RED, 'wbc') ?? 8) < 4].filter(Boolean).length;
  return sirs >= 2 || (sbp !== null && sbp < 90) || emergency(a).includes('Confused or drowsy');
};
const infected = (a: Answers) => ['Spreading cellulitis', 'Pus / abscess'].includes(ans(a, WOUND, 'infection'));

/** Fistula output band (ESCP 2023): low < 200, moderate 200–500, high > 500 mL/24 h. */
export function fistulaBand(ml: number | null): 'low' | 'moderate' | 'high' | null {
  if (ml === null) return null;
  return ml < 200 ? 'low' : ml <= 500 ? 'moderate' : 'high';
}

// ── sections ────────────────────────────────────────────────────────────

const sections = (): TemplateSection[] => [
  {
    id: RED, title: 'Red flags — check first',
    subtitle: 'Burst abdomen: cover the bowel with warm saline-soaked sterile packs and call the team. Enteric content means a leak or fistula until proven otherwise.',
    questions: [
      num('temp', 'Temperature', '°C', { required: true }),
      num('hr', 'Heart rate', '/min', { required: true }),
      num('rr', 'Respiratory rate', '/min'),
      num('sbp', 'Systolic blood pressure', 'mmHg', { required: true }),
      num('uo', 'Urine output', 'mL/kg/h'),
      multi('emergency', 'Emergency findings', ['None', ...AW_EMERGENCY], { required: true, redFlags: AW_EMERGENCY }),
      num('wbc', 'White cell count', '× 10⁹/L'),
      num('crp', 'CRP', 'mg/L'),
      num('hb', 'Haemoglobin', 'g/dL'),
      num('albumin', 'Albumin', 'g/L'),
      num('rbs', 'Blood glucose', 'mmol/L'),
      num('creat', 'Creatinine', 'µmol/L'),
      num('k', 'Potassium', 'mmol/L'),
      num('na', 'Sodium', 'mmol/L'),
    ],
  },
  {
    id: OP, title: 'The operation and risk factors',
    questions: [
      text('operation', 'Operation', { required: true, placeholder: 'e.g. emergency laparotomy for perforated typhoid ileum' }),
      sel('op_type', 'Type', ['Emergency laparotomy', 'Elective laparotomy', 'Caesarean section / gynaecological', 'Hernia repair', 'Laparoscopic port site', 'Other'], { required: true }),
      num('pod', 'Day after the operation', 'day', { required: true }),
      sel('closure', 'Fascial closure', ['Continuous mass closure (small bites)', 'Interrupted / layered', 'Not known']),
      multi('risks', 'Risk factors', ['None', ...RISKS], { required: true }),
      text('allergies', 'Allergies', { required: true }),
    ],
  },
  {
    id: WOUND, title: 'The wound',
    subtitle: 'Probe gently with a gloved finger or swab to find the fascia — the depth decides everything.',
    questions: [
      sel('depth', 'How deep the breakdown goes', DEPTHS, { required: true, redFlags: [DEPTHS[3]] }),
      sel('probe', 'Fascia on probing', ['Fascia intact on probing', 'Fascial defect felt', 'Not probed'], { required: true, redFlags: ['Fascial defect felt'] }),
      num('length', 'Length', 'cm', { required: true }),
      num('width', 'Width', 'cm'),
      num('depth_cm', 'Wound depth', 'cm'),
      sel('infection', 'Infection', ['No signs', 'Local redness only', 'Spreading cellulitis', 'Pus / abscess'], { required: true }),
      multi('discharge', 'Discharge', ['None', 'Serous / serosanguinous (pink fluid — think fascial dehiscence)', 'Pus', 'Enteric / feculent', 'Bile', 'Urine']),
      sel('bed', 'Wound bed', ['Healthy granulation', 'Slough', 'Necrotic tissue / fascia', 'Exposed mesh', 'Exposed bowel']),
      sel('fistula', 'Enterocutaneous fistula', ['No', 'Yes — enterocutaneous fistula', 'Not sure'], { required: true }),
      num('output', 'Fistula output', 'mL / 24 h', { showIf: { q: 'fistula', in: ['Yes — enterocutaneous fistula', 'Not sure'] } }),
      sel('source', 'Likely source', ['Small bowel (proximal)', 'Small bowel (distal / ileum)', 'Colon', 'Not known'], { showIf: { q: 'fistula', in: ['Yes — enterocutaneous fistula', 'Not sure'] } }),
      sel('skin', 'Skin around', ['Healthy', 'Macerated / excoriated'], { required: true }),
      num('pain', 'Pain', '/10'),
    ],
  },
  {
    id: PLAN, title: 'Plan',
    questions: [
      sel('closure_plan', 'Wound plan', [
        'Return to theatre — fascial re-closure / temporary abdominal closure', 'Negative pressure wound therapy', 'Moist dressings — heal by secondary intention',
        'Delayed primary / secondary skin closure', 'Fistula — wound manager / stoma bag', 'Undecided — senior review',
      ], { required: true }),
      sel('binder', 'Abdominal binder', ['Yes', 'No', 'Not needed']),
      sel('feeding', 'Feeding', ['Eating', 'Oral nutritional supplements', 'Enteral tube feeding', 'Parenteral nutrition', 'Nil by mouth']),
      note('notes', 'Other plan'),
    ],
  },
];

// ── scores ───────────────────────────────────────────────────────────────

const scores = (): ScoreDef[] => [
  { id: 'aw_depth', label: 'Dehiscence', reference: 'WUWHS 2018 (Sandy grading): superficial vs fascial',
    compute: (a) => (depth(a) ? { value: burst(a) ? 'Burst abdomen' : fascial(a) ? 'Fascial' : 'Superficial', band: depth(a), tone: burst(a) || fascial(a) ? 'danger' : 'warn' } : null) },
  { id: 'aw_fistula', label: 'Fistula output', reference: 'Low < 200 · moderate 200–500 · high > 500 mL/24 h',
    compute: (a) => { const b = fistulaBand(output(a)); return b === null || !fistula(a) ? null : { value: `${output(a)} mL`, band: `${b} output`, tone: b === 'high' ? 'danger' : b === 'moderate' ? 'warn' : 'ok' }; } },
];

// ── alerts ───────────────────────────────────────────────────────────────

const flags = (): FlagRule[] => [
  { severity: 'urgent', text: 'Burst abdomen — cover the bowel with warm saline-soaked sterile packs, nil by mouth, NG tube, IV fluids and antibiotics, analgesia; emergency return to theatre', when: burst },
  { severity: 'urgent', text: 'Enteric content in the wound — anastomotic leak or fistula until proven otherwise: senior surgical review, CT with oral / IV contrast, sepsis control', when: (a) => emergency(a).some(e => e.startsWith('Enteric content')) },
  { severity: 'urgent', text: 'Peritonitis — emergency surgical review (relaparotomy is likely)', when: peritonitis },
  { severity: 'urgent', text: 'Possible abdominal compartment syndrome — measure bladder pressure; decompression if over 20 mmHg with organ failure', when: (a) => emergency(a).some(e => e.startsWith('Tense abdomen')) },
  { severity: 'urgent', text: 'Sepsis — cultures, IV antibiotics within 1 hour, fluids, and find the source (collection, leak, necrotic fascia)', when: sepsis },
  { severity: 'urgent', text: 'Fascial defect without visible bowel — senior review today; contained dehiscence can eviscerate on coughing', when: (a) => fascial(a) && !burst(a) },
  { severity: 'urgent', text: 'High-output fistula (over 500 mL/24 h) — strict fluid balance, replace losses, check sodium, potassium and magnesium daily; PPI, loperamide; parenteral nutrition usually needed', when: (a) => fistula(a) && fistulaBand(output(a)) === 'high' },
  { severity: 'warning', text: 'Pink serous discharge — the classic warning of fascial dehiscence: probe the wound', when: (a) => list(a, WOUND, 'discharge').some(d => d.startsWith('Serous')) && !fascial(a) && !has(a, WOUND, 'probe', 'Fascia intact on probing') },
  { severity: 'warning', text: 'Exposed mesh — infected mesh usually needs removal; senior review', when: (a) => has(a, WOUND, 'bed', 'Exposed mesh') },
  { severity: 'warning', text: 'Low albumin (under 30 g/L) — nutrition support and dietitian', when: (a) => (n(a, RED, 'albumin') ?? 99) < 30 },
  { severity: 'warning', text: 'Blood glucose over 10 mmol/L — control glucose (impairs healing)', when: (a) => (n(a, RED, 'rbs') ?? 0) > 10 },
  { severity: 'warning', text: 'Potassium out of range — correct before theatre', when: (a) => { const k = n(a, RED, 'k'); return k !== null && (k < 3.5 || k > 5.5); } },
];

// ── plan ─────────────────────────────────────────────────────────────────

const W = 'Surgical / wound management';
const plan = (): PlanRule[] => [
  { domain: W, priority: 'urgent', text: 'Burst abdomen: warm saline-soaked sterile packs over the bowel, patient supine with knees flexed, nil by mouth, NG tube, catheter; consent and emergency theatre for fascial re-closure (or temporary abdominal closure / NPWT with a visceral protective layer if closure is not safe)', why: 'WUWHS 2018', when: burst },
  { domain: W, text: 'Contained fascial dehiscence: senior decision — re-closure in theatre, or managed hernia with NPWT and later repair if the patient is too unwell', when: (a) => fascial(a) && !burst(a) },
  { domain: W, text: 'Superficial dehiscence: open the wound fully, drain any collection, debride slough / necrotic tissue, then moist dressings or NPWT; consider delayed secondary closure once clean and granulating', why: 'WUWHS 2018; NICE NG125', when: (a) => !fascial(a) && !!depth(a) },
  { domain: W, text: 'NPWT: never directly on exposed bowel — use a non-adherent visceral protective layer; low pressure (e.g. −75 to −125 mmHg); change every 48–72 h', when: (a) => has(a, PLAN, 'closure_plan', 'Negative pressure wound therapy') || burst(a) },
  { domain: W, text: 'Fistula (SNAP): Sepsis control first → Nutrition → Anatomy (fistulogram / CT) → Plan. Protect the skin (barrier paste, wound manager or stoma bag), measure output; most low-output fistulas close with conservative care in 4–6 weeks; definitive surgery after 3–6 months if they do not', why: 'ESCP; ASPEN–FELANPE', when: fistula },
  { domain: W, text: 'Macerated skin: barrier film / zinc paste, wound manager or stoma appliance to contain the effluent', when: (a) => has(a, WOUND, 'skin', 'Macerated / excoriated') },
  { domain: W, text: 'Abdominal binder for comfort and support; avoid straining; cough with a pillow pressed on the wound', when: (a) => !has(a, PLAN, 'binder', 'Not needed') },
  { domain: 'Infection control and antimicrobials', text: 'Antibiotics only for spreading cellulitis, sepsis or deep infection — after cultures; cover Gram-negatives and anaerobes for gut-related infection (ceftriaxone + metronidazole; piperacillin-tazobactam if hospital-acquired or in septic shock); review at 48–72 h', why: 'NICE NG125; SIS/IDSA intra-abdominal infection', when: (a) => infected(a) || sepsis(a) || peritonitis(a) },
  { domain: 'Infection control and antimicrobials', text: 'Wound swab / pus for culture before antibiotics', kind: 'investigation', when: (a) => infected(a) || list(a, WOUND, 'discharge').includes('Pus') },
  { domain: 'Investigations', kind: 'investigation', text: 'FBC, CRP, urea / creatinine / electrolytes (with magnesium if fistula), albumin, glucose', when: (a) => n(a, RED, 'albumin') === null || n(a, RED, 'crp') === null },
  { domain: 'Investigations', kind: 'investigation', text: 'Ultrasound or CT abdomen for a collection or leak', when: (a) => sepsis(a) || fistula(a) || peritonitis(a) || infected(a) },
  { domain: 'Investigations', kind: 'investigation', text: 'Fistulogram / CT with oral contrast to map the fistula (length, source, distal obstruction, abscess)', when: fistula },
  { domain: 'Comorbidity and metabolic optimisation', text: 'Fluid balance chart; replace fistula and NG losses mL for mL with balanced crystalloid; daily U&E and magnesium', when: (a) => fistula(a) || burst(a) },
  { domain: 'Comorbidity and metabolic optimisation', text: 'High output: PPI twice daily, loperamide (up to 16 mg/day, higher with specialist advice) ± codeine; restrict oral hypotonic fluids to 500 mL/day and give oral rehydration solution', when: (a) => fistula(a) && fistulaBand(output(a)) === 'high' },
  { domain: 'Comorbidity and metabolic optimisation', text: 'Glucose control (target 6–10 mmol/L); correct anaemia; stop smoking; review steroids', when: (a) => risks(a).some(r => ['Diabetes', 'Anaemia', 'Smoking', 'Steroids or immunosuppression'].includes(r)) || (n(a, RED, 'rbs') ?? 0) > 10 },
  { referrals: refer(UNIT.dietetics, 'urgent'), domain: 'Nutrition', text: 'Protein 1.5–2 g/kg/day; dietitian; enteral route if the gut works (distal fistula feeding or fistuloclysis possible); parenteral nutrition for high-output or proximal fistula', when: (a) => fistula(a) || fascial(a) || (n(a, RED, 'albumin') ?? 99) < 30 },
  { domain: 'Counselling, education and consent', text: 'Explain the wound plan and expected healing time; incisional hernia is common after fascial dehiscence — repair later once healed and nutrition restored', when: (a) => fascial(a) },
  { domain: 'Follow-up and safety-netting', text: 'Daily wound review while in hospital; return urgently for fever, pink or bowel-coloured fluid, a bulge, or vomiting', when: () => true },
];

// ── patient handout (plain words; English, Igbo, Pidgin) ───────────────────────────────

export function abdominalWoundHandout(a: Answers, lang: HandoutLang = 'en'): ConditionHandout | null {
  if (!depth(a) && !fistula(a)) return null;
  const T = handoutT(lang);
  const cp = String(ans(a, PLAN, 'closure_plan') || '');
  const sections: ConditionHandout['sections'] = [];
  const about: string[] = [];
  if (burst(a)) about.push('Your wound has opened right through the deep muscle layer. You need an operation to close it or cover it safely.');
  else if (fascial(a)) about.push('The deep muscle layer under your wound has opened. The surgeons will decide if you need another operation.');
  else if (depth(a)) about.push('The skin and fat over your wound have opened. The deep muscle layer is still closed.');
  if (fistula(a)) about.push('Fluid from the bowel is leaking through the wound (a fistula). Most small leaks close in 4 to 6 weeks with care. If it does not close, an operation is done after 3 to 6 months.');
  sections.push({ title: 'Your wound', lines: about });
  const care: string[] = [];
  if (cp === 'Negative pressure wound therapy') care.push('A vacuum dressing (a small pump) draws fluid out of the wound and helps it shrink.', 'The vacuum dressing is changed every 2 to 3 days. Keep the pump switched on, and tell the nurse if it alarms or the dressing comes loose.');
  if (cp === 'Moist dressings — heal by secondary intention') care.push('The wound heals from the bottom up, with dressings. This takes time.');
  if (cp === 'Delayed primary / secondary skin closure') care.push('Once the wound is clean and healthy, the skin may be stitched closed.');
  if (cp === 'Fistula — wound manager / stoma bag' || fistula(a)) care.push('A bag over the wound collects the bowel fluid and protects your skin. The nurses measure what comes out.');
  if (has(a, WOUND, 'skin', 'Macerated / excoriated')) care.push('The skin around the wound is sore from the fluid. Barrier cream or paste and a well-fitting bag protect it.');
  care.push('Keep the dressing or bag clean. Wash your hands before and after touching it.');
  sections.push({ title: 'Wound care', lines: care });
  const move: string[] = [];
  if (!has(a, PLAN, 'binder', 'Not needed')) move.push('Wear the abdominal binder (belt) for comfort and support.');
  move.push(
    'When you cough or sneeze, press a pillow firmly on the wound.',
    'Do not strain, and do not lift heavy things until the surgeons say it is safe.',
  );
  if (fascial(a)) move.push('A bulge in the scar (a hernia) is common after this. It can be repaired later, once you have healed and are eating well.');
  sections.push({ title: 'Coughing, lifting and moving', lines: move });
  const food: string[] = ['Eat a protein food at every meal: eggs, fish, beans, chicken, milk, groundnut. The wound needs it to heal.'];
  if (fistula(a) && fistulaBand(output(a)) === 'high') food.push('Drink no more than 500 mL a day of plain water, tea or soft drinks. Drink the oral rehydration solution (ORS) the team gives you instead.');
  if (has(a, PLAN, 'feeding', 'Oral nutritional supplements')) food.push('Drink the nutrition supplement drinks as prescribed.');
  if (risks(a).includes('Diabetes')) food.push('Keep your sugar under control — high sugar slows healing.');
  if (risks(a).includes('Smoking')) food.push('Stop smoking — it slows healing. Ask us for help.');
  sections.push({ title: 'Food and health', lines: food });
  sections.push({ title: 'Come back the same day if', lines: [
    'Fever or shivering.',
    'Pink fluid, or bowel-coloured (green, brown) fluid from the wound.',
    'A new bulge in or near the wound.',
    'Vomiting.',
  ] });
  // Every title and line goes through T (keyed by its exact English); lines built
  // from lists were translated above.
  return finishHandout({ title: T('Looking after your abdominal wound'), sections: sections.map(s => ({ title: T(s.title), lines: s.lines.map(l => T(l)) })) }, lang);
}

const REFS = [
  'World Union of Wound Healing Societies. Surgical wound dehiscence: improving prevention and outcomes (consensus, 2018) — Sandy grading',
  'NICE NG125 Surgical site infections: prevention and treatment (2019, updated 2020)',
  'Vogel JD et al. Clinical practice guidelines for the management of enterocutaneous fistula (ASCRS 2022); ESCP / ASPEN–FELANPE fistula guidance (SNAP)',
  'European Hernia Society guidelines on abdominal wall closure (2015) — small bites, 4:1',
  'Clerking rules for surgical site infection and wound dehiscence in this app',
];

export const ABDO_DEF: ConditionReviewDef = {
  id: ABDO_ID,
  title: 'Abdominal wound breakdown review',
  short: 'Abdominal wound',
  icon: '🩺',
  subtitle: 'WUWHS 2018 · burst abdomen · enterocutaneous fistula (SNAP) · NPWT',
  description: 'Emergencies first (burst abdomen, leak, peritonitis, compartment syndrome, sepsis), the operation and risk factors, wound depth on probing, infection, discharge and any fistula with its output, then the wound plan — with fluids, electrolytes, nutrition and DVT prophylaxis.',
  sections: () => sections(),
  scores: () => scores(),
  flags: () => flags(),
  plan: () => plan(),
  confirmed: 'Content confirmed by the owner (30 Dec 2026). Suggestions only: the clinician examines, decides and signs.',
  references: REFS,
  counselling: ['Why the wound opened', 'The wound plan and how long healing takes', 'Feeding and protein', 'Hernia risk and later repair', 'Coughing and lifting', 'When to come back urgently'],
  diagnosis: (a) => {
    const d = depth(a);
    if (!d && !fistula(a)) return null;
    const what = burst(a) ? 'Burst abdomen (fascial dehiscence with evisceration)' : fascial(a) ? 'Fascial dehiscence (contained)' : d ? 'Superficial abdominal wound dehiscence' : 'Abdominal wound breakdown';
    const parts = [what];
    const pod = n(a, OP, 'pod'); if (pod !== null) parts.push(`day ${pod} after ${String(ans(a, OP, 'operation') || ans(a, OP, 'op_type') || 'surgery').toLowerCase()}`);
    if (infected(a)) parts.push('infected');
    if (fistula(a)) { const b = fistulaBand(output(a)); parts.push(`enterocutaneous fistula${b ? ` (${b} output, ${output(a)} mL/24 h)` : ''}`); }
    if (sepsis(a)) parts.push('sepsis');
    return parts.join('; ');
  },
  infection: (a): InfectionKind | null => (sepsis(a) || peritonitis(a) ? 'intra_abdominal' : has(a, WOUND, 'infection', 'Spreading cellulitis') ? 'ssti_iv' : has(a, WOUND, 'infection', 'Pus / abscess') ? 'ssti_oral' : null),
  pain: (a): PainSeverity | null => { const p = n(a, WOUND, 'pain'); return p === null ? (burst(a) ? 'severe' : null) : p >= 7 ? 'severe' : p >= 4 ? 'moderate' : 'mild'; },
  allergies: (a) => String(ans(a, OP, 'allergies') || ''),
  comorbidityText: (a) => risks(a).filter(r => ['Diabetes', 'Cancer', 'HIV', 'Jaundice', 'Ascites'].includes(r)).join(' ').toLowerCase(),
  nutrition: (a) => ({
    diabetes: risks(a).includes('Diabetes'),
    sepsis: sepsis(a),
    stress: sepsis(a) ? 'sepsis' : fascial(a) || fistula(a) ? 'major_surgery' : 'infection',
    mobility: burst(a) ? 'bedbound' : 'ambulatory',
    exudate: fistula(a) ? 'high' : infected(a) ? 'moderate' : 'low',
    ...(n(a, WOUND, 'length') !== null && n(a, WOUND, 'width') !== null ? { woundAreaCm2: Math.round(n(a, WOUND, 'length')! * n(a, WOUND, 'width')! * 0.785 * 10) / 10 } : {}),
    giDysfunction: fistula(a) || burst(a),
    labs: {
      ...(n(a, RED, 'crp') !== null ? { crpMgL: n(a, RED, 'crp') } : {}),
      ...(n(a, RED, 'creat') !== null ? { creatinineUmolL: n(a, RED, 'creat') } : {}),
      ...(n(a, RED, 'rbs') !== null ? { glucoseMmolL: n(a, RED, 'rbs') } : {}),
      ...(n(a, RED, 'albumin') !== null ? { albuminGL: n(a, RED, 'albumin') } : {}),
      ...(n(a, RED, 'hb') !== null ? { hbGL: n(a, RED, 'hb')! * 10 } : {}),
    },
  }),
  nilByMouth: (a) => burst(a) || peritonitis(a) || has(a, PLAN, 'feeding', 'Nil by mouth') || has(a, 'nutrition', 'intake', 'Nil by mouth / tube fed'),
  bleedingRisk: (a) => emergency(a).includes('Active bleeding from the wound'),
  handout: (a, _age, lang) => abdominalWoundHandout(a, lang),
  handoutLangs: HANDOUT_LANGS,
  differentials: () => [
    { id: 'fascial', label: 'Fascial dehiscence under an apparently superficial wound', clue: 'pink serous discharge, day 5–10, coughing, vomiting', test: 'Probe the wound to the fascia', mustExclude: true },
    { id: 'leak', label: 'Anastomotic leak / intra-abdominal collection', clue: 'ileus, fever, tachycardia, rising CRP after day 3, enteric content', test: 'CT with contrast', mustExclude: true },
    { id: 'nsti', label: 'Necrotising infection of the abdominal wall', clue: 'pain out of proportion, grey necrotic fascia, crepitus, rapid spread', test: 'LRINEC, surgical exploration', mustExclude: true },
    { id: 'haematoma', label: 'Wound haematoma / seroma', clue: 'early swelling, anticoagulation, dark fluid', test: 'Ultrasound; drain' },
    { id: 'mesh', label: 'Infected mesh or suture sinus', clue: 'previous hernia repair, recurring discharging sinus', test: 'Ultrasound / CT; sinogram' },
    { id: 'tb', label: 'Abdominal TB or malignancy in the wound', clue: 'operation for TB or cancer, non-healing, nodular edge', test: 'Biopsy of the wound edge' },
  ],
  bundle: () => [
    { id: 'probe', label: 'Wound probed to the fascia', urgent: true },
    { id: 'measure', label: 'Wound measured and photographed' },
    { id: 'swab', label: 'Swab / pus sent before any antibiotic', when: (a) => infected(a) },
    { id: 'chart', label: 'Fluid balance chart (with fistula and NG output)', when: (a) => fistula(a) || burst(a) },
    { id: 'electrolytes', label: 'Electrolytes and magnesium checked today', when: (a) => fistula(a) },
    { id: 'dietitian', label: 'Dietitian review / nutrition plan' },
    { id: 'glucose', label: 'Glucose checked and controlled' },
    { id: 'senior', label: 'Senior surgeon informed', when: (a) => fascial(a) || fistula(a) || sepsis(a) },
  ],
};
