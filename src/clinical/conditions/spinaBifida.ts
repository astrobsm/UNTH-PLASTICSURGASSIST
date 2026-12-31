/**
 * Open spina bifida (myelomeningocele) review — newborn closure and the child
 * after closure.
 *
 * The app holds only CME text on neural tube defects, so this is drafted from
 * the Spina Bifida Association Guidelines for the Care of People with Spina
 * Bifida (2018), the AANS/CNS neural tube defect guidance, and standard
 * plastic surgical closure practice for large defects. Awaiting consultant
 * sign-off.
 */
import { ans, has, multi, n, note, num, sel, text } from '../templates/common';
import type { AgeProfile } from '../templates/paediatric';
import type { Answers, FlagRule, PlanRule, ScoreDef, TemplateSection } from '../templates/types';
import type { InfectionKind, PainSeverity } from '../prescribing/quickPacks';
import type { ConditionHandout, ConditionReviewDef, HandoutLang } from './types';
import { finishHandout, handoutT, HANDOUT_LANGS } from './handoutLanguages';
import { refer, UNIT } from './referralUnits';

export const SB_ID = 'spina_bifida';
const RED = 'sb_red', LES = 'sb_lesion', NEURO = 'sb_neuro', CARE = 'sb_care';

const SB_EMERGENCY = [
  'Sac leaking CSF or ruptured', 'Fever, irritability or bulging fontanelle (? meningitis / ventriculitis)',
  'Head growing fast, sunset eyes or vomiting (? hydrocephalus)', 'Stridor, apnoea, weak cry or poor swallow (? Chiari II)',
  'Shunt problem (headache, vomiting, drowsiness, swelling along the shunt)',
];
export const SB_LEVELS = ['Thoracic', 'Upper lumbar (L1–L2)', 'Mid lumbar (L3)', 'Lower lumbar (L4–L5)', 'Sacral'];

const list = (a: Answers, s: string, q: string): string[] => (Array.isArray(ans(a, s, q)) ? ans(a, s, q) : []).filter((x: string) => x !== 'None');
const emergency = (a: Answers) => list(a, RED, 'emergency');
const em = (a: Answers, p: string) => emergency(a).some(e => e.startsWith(p));
const type = (a: Answers): string => String(ans(a, LES, 'type') || '');
const open = (a: Answers) => !!type(a) && !type(a).startsWith('Repaired') && !type(a).startsWith('Lipomyelomeningocele');
const leaking = (a: Answers) => em(a, 'Sac leaking') || ['Leaking CSF', 'Ruptured / infected'].includes(ans(a, LES, 'sac'));
const hours = (a: Answers) => n(a, LES, 'hours');
const hydro = (a: Answers) => em(a, 'Head growing') || has(a, NEURO, 'us_head', 'Ventriculomegaly') || has(a, NEURO, 'fontanelle', 'Tense / bulging');
const meningitis = (a: Answers) => em(a, 'Fever');
const chiari = (a: Answers) => em(a, 'Stridor');

/** Expected walking from the motor level (SBA 2018; Hoffer) — a guide for counselling, not a promise. */
export function ambulationOutlook(level: string): string | null {
  if (!level) return null;
  if (level.startsWith('Thoracic')) return 'usually wheelchair; standing with braces';
  if (level.startsWith('Upper lumbar')) return 'mostly wheelchair; household walking with long braces';
  if (level.startsWith('Mid lumbar')) return 'household to limited community walking with braces / crutches';
  if (level.startsWith('Lower lumbar')) return 'community walking with ankle–foot orthoses ± crutches';
  if (level.startsWith('Sacral')) return 'community walking, often without aids';
  return null;
}

// ── sections ────────────────────────────────────────────────────────────

const sections = (): TemplateSection[] => [
  {
    id: RED, title: 'Danger signs — check first',
    subtitle: 'Nurse prone. Cover the sac with warm saline-moistened non-adherent dressing and cling film. Latex-free from day one.',
    questions: [
      num('age_days', 'Age', 'days', { required: true }),
      num('weight', 'Weight', 'kg', { required: true }),
      num('temp', 'Temperature', '°C', { required: true }),
      num('hr', 'Heart rate', '/min'),
      multi('emergency', 'Danger signs', ['None', ...SB_EMERGENCY], { required: true, redFlags: SB_EMERGENCY }),
    ],
  },
  {
    id: LES, title: 'The lesion',
    questions: [
      sel('type', 'Type', ['Myelomeningocele (open, neural placode)', 'Myeloschisis (flat, no sac)', 'Meningocele (no neural tissue)', 'Lipomyelomeningocele (skin-covered)', 'Repaired'], { required: true }),
      sel('level', 'Level of the defect', SB_LEVELS, { required: true }),
      sel('sac', 'Sac', ['Intact', 'Leaking CSF', 'Ruptured / infected', 'Epithelialising', 'Not applicable (repaired)'], { required: true, redFlags: ['Leaking CSF', 'Ruptured / infected'] }),
      num('hours', 'Hours since birth (if not yet closed)', 'h'),
      num('length', 'Defect length', 'cm'),
      num('width', 'Defect width', 'cm'),
      sel('closure', 'Expected closure', ['Primary closure likely', 'Needs local flaps (large defect)', 'Already closed', 'Not yet assessed']),
      sel('kyphosis', 'Kyphosis at the defect', ['No', 'Yes']),
      sel('wound', 'Closure wound (if repaired)', ['Not applicable', 'Healed', 'Breakdown / CSF leak', 'Infected'], { redFlags: ['Breakdown / CSF leak', 'Infected'] }),
    ],
  },
  {
    id: NEURO, title: 'Brain, nerves, bladder and limbs',
    questions: [
      sel('motor', 'Lowest active movement', ['None in the legs', 'Hip flexion (L1–L2)', 'Knee extension (L3)', 'Ankle dorsiflexion (L4–L5)', 'Toe / ankle plantarflexion (S1)'], { required: true }),
      num('ofc', 'Head circumference', 'cm', { required: true }),
      sel('fontanelle', 'Fontanelle', ['Soft', 'Tense / bulging', 'Closed']),
      sel('us_head', 'Cranial ultrasound / CT', ['Normal ventricles', 'Ventriculomegaly', 'Not done'], { required: true }),
      sel('shunt', 'Hydrocephalus treatment', ['None needed', 'VP shunt', 'ETV ± choroid plexus cauterisation', 'Not yet decided']),
      sel('bladder', 'Bladder', ['Dribbling / leaking', 'Distended / retention', 'Voiding normally', 'On clean intermittent catheterisation'], { required: true }),
      sel('anal', 'Anal tone / wink', ['Present', 'Absent / patulous anus']),
      multi('ortho', 'Limbs and spine', ['None', 'Club foot', 'Hip dislocation', 'Scoliosis', 'Contractures']),
      sel('swallow', 'Feeding / swallow', ['Feeding well', 'Poor suck / choking', 'Tube fed']),
    ],
  },
  {
    id: CARE, title: 'Care and family',
    questions: [
      sel('latex', 'Latex precautions', ['In place', 'Not yet'], { required: true, redFlags: ['Not yet'] }),
      sel('folate', 'Mother took folic acid before / in early pregnancy', ['Yes', 'No', 'Not known']),
      sel('family', 'Family understanding', ['Understands the condition and plan', 'Needs more explanation / support']),
      text('allergies', 'Allergies', { required: true, placeholder: 'Latex? Drugs?' }),
      note('notes', 'Other plan'),
    ],
  },
];

// ── scores ───────────────────────────────────────────────────────────────

const scores = (): ScoreDef[] => [
  { id: 'sb_outlook', label: 'Walking outlook (by level)', reference: 'SBA guidelines 2018 — a guide for counselling, not a promise',
    compute: (a) => { const o = ambulationOutlook(String(ans(a, LES, 'level') || '')); return o === null ? null : { value: String(ans(a, LES, 'level')).split(' (')[0], band: o, tone: 'info' }; } },
  { id: 'sb_hours', label: 'Time to closure', reference: 'Close within 48–72 h of birth (infection risk rises after)',
    compute: (a) => { const h = hours(a); if (h === null || !open(a)) return null; return { value: `${h} h`, band: h > 72 ? 'past 72 h — close as soon as possible' : h > 48 ? 'close today' : 'within the window', tone: h > 48 ? 'danger' : 'ok' }; } },
];

// ── alerts ───────────────────────────────────────────────────────────────

const flags = (): FlagRule[] => [
  { severity: 'urgent', text: 'Leaking or ruptured sac — sterile moist cover, nurse prone, IV antibiotics, urgent closure (within 24 h)', when: leaking },
  { severity: 'urgent', text: 'Open defect more than 48 hours after birth — close as soon as possible (infection risk rises)', when: (a) => open(a) && (hours(a) ?? 0) > 48 },
  { severity: 'urgent', text: 'Possible meningitis / ventriculitis — blood culture, CSF via the neurosurgeon, IV antibiotics now', when: meningitis },
  { severity: 'urgent', text: 'Possible hydrocephalus — daily head circumference, cranial ultrasound; neurosurgery for shunt or ETV', when: hydro },
  { severity: 'urgent', text: 'Chiari II symptoms (stridor, apnoea, poor swallow) — urgent neurosurgical review; check the shunt first', when: chiari },
  { severity: 'urgent', text: 'Shunt problem — urgent neurosurgery (do not wait)', when: (a) => em(a, 'Shunt problem') },
  { severity: 'warning', text: 'Latex precautions not yet in place — latex-free gloves, catheters and equipment from birth', when: (a) => has(a, CARE, 'latex', 'Not yet') },
  { severity: 'warning', text: 'Urinary retention — clean intermittent catheterisation; renal ultrasound; urology', when: (a) => has(a, NEURO, 'bladder', 'Distended / retention') },
  { severity: 'warning', text: 'Closure wound breakdown or CSF leak — check for raised pressure (hydrocephalus) and infection; plastics / neurosurgery review', when: (a) => ['Breakdown / CSF leak', 'Infected'].includes(ans(a, LES, 'wound')) },
  { severity: 'warning', text: 'Poor suck or choking — swallow assessment; consider Chiari II; tube feed if unsafe', when: (a) => has(a, NEURO, 'swallow', 'Poor suck / choking') },
];

// ── plan ─────────────────────────────────────────────────────────────────

const plan = (): PlanRule[] => [
  { domain: 'Surgical / wound management', priority: 'urgent', text: 'Before closure: nurse prone, sac covered with warm saline-moistened non-adherent dressing and cling film (no pressure), keep warm, no rectal temperatures, IV fluids if not feeding', when: open },
  { referrals: refer(UNIT.neurosurgery, 'urgent'), domain: 'Surgical / wound management', text: 'Closure within 48–72 h of birth: neurosurgical repair of the placode and dura; plastic surgery for skin cover of large defects (bilateral rotation / bipedicled / V-Y or perforator flaps; avoid tension over the repair)', why: 'SBA 2018', when: open },
  { domain: 'Surgical / wound management', text: 'After closure: prone or side lying, keep the wound clean and free of urine and faeces (barrier dressing), check daily for CSF leak and wound tension', when: (a) => open(a) || has(a, LES, 'type', 'Repaired') },
  { domain: 'Infection control and antimicrobials', text: 'IV antibiotics per the neonatal guideline (open / leaking defect until closure; culture-guided for meningitis)', when: (a) => open(a) || meningitis(a) },
  { domain: 'Investigations', kind: 'investigation', text: 'Cranial ultrasound (or CT / MRI) and daily head circumference for at least 2 weeks after closure', when: (a) => !has(a, NEURO, 'us_head', 'Ventriculomegaly') || hydro(a) },
  { domain: 'Investigations', kind: 'investigation', text: 'Renal and bladder ultrasound; urine culture if febrile; urodynamics when available', when: () => true },
  { domain: 'Investigations', kind: 'investigation', text: 'Hip and spine X-rays / hip ultrasound', when: (a) => list(a, NEURO, 'ortho').length > 0 || has(a, LES, 'kyphosis', 'Yes') },
  { domain: 'Rehabilitation and function', text: 'Bladder: clean intermittent catheterisation from the newborn period if retention or high-pressure bladder; teach the parents. Bowel: regular toileting programme later', when: (a) => !has(a, NEURO, 'bladder', 'Voiding normally') },
  { referrals: refer(UNIT.physio, UNIT.orthopaedics, UNIT.orthotics), domain: 'Rehabilitation and function', text: 'Physiotherapy from birth (stretches, positioning); orthopaedics for club foot (Ponseti) and hips; orthoses as the child grows', when: () => true },
  { domain: 'Rehabilitation and function', text: 'Skin: check insensate skin daily for pressure sores and burns (no hot water bottles); pressure-relieving seating later', when: () => true },
  { domain: 'Counselling, education and consent', text: (a) => `Explain the condition, the operation and the expected function (${ambulationOutlook(String(ans(a, LES, 'level') || '')) ?? 'depends on the level'}); hydrocephalus and shunt warning signs; latex allergy`, when: () => true },
  { domain: 'Counselling, education and consent', text: 'Next pregnancy: folic acid 5 mg daily from at least 1 month (ideally 3 months) before conception to 12 weeks — recurrence risk is higher; early anomaly scan', why: 'WHO; NICE', when: () => true },
  { referrals: refer(UNIT.neurosurgery, UNIT.urology, UNIT.orthopaedics, UNIT.physio), domain: 'Psychological and social care', text: 'Family support: lifelong multidisciplinary follow-up (neurosurgery, urology, orthopaedics, physiotherapy, plastics); link with a spina bifida support group', when: () => true },
  { domain: 'Follow-up and safety-netting', text: 'Return at once for fever, vomiting, drowsiness, a bulging fontanelle, a fast-growing head, breathing or swallowing problems, or leaking from the back', when: () => true },
];

// ── patient handout (plain words; English, Igbo, Pidgin) ───────────────────────────────

/** Always for the parents. */
export function spinaBifidaHandout(a: Answers, age: AgeProfile, lang: HandoutLang = 'en'): ConditionHandout | null {
  const t = type(a);
  if (!t) return null;
  const T = handoutT(lang);
  const isBaby = age.ageYears === null || age.ageYears < 2;
  const Baby = T(isBaby ? 'Your baby' : 'Your child');
  const baby = T(isBaby ? 'your baby' : 'your child');
  const outlook = ambulationOutlook(String(ans(a, LES, 'level') || ''));
  const shunt = has(a, NEURO, 'shunt', 'VP shunt');
  const sections: ConditionHandout['sections'] = [];

  sections.push({ title: T('About spina bifida'), lines: [
    t.startsWith('Lipomyelomeningocele')
      ? T('{Baby} was born with a fatty lump over the lower spine joined to the spinal cord, under the skin.', { Baby })
      : t.startsWith('Repaired')
        ? T('{Baby} was born with spina bifida: the bones of the back did not close. The opening on the back has been closed with an operation.', { Baby })
        : t.startsWith('Meningocele')
          ? T('{Baby} was born with spina bifida: the bones of the back did not close, and the spinal cord covering pushes out on the back.', { Baby })
          : T('{Baby} was born with spina bifida: the bones of the back did not close, and the spinal cord is open on the back.', { Baby }),
    T('It can affect the legs, the bladder and the bowel, and fluid can build up in the head (hydrocephalus).'),
    ...(outlook ? [T('Walking: {outlook}. This is a guide, not a promise — every child is different.', { outlook: T(outlook) })] : []),
  ] });

  if (open(a)) sections.push({ title: T('Before the operation'), lines: [
    T('{Baby} lies on the tummy, with the back covered by a moist dressing and cling film.', { Baby }),
    T('Do not touch or press on the back, and keep the baby warm.'),
    T('The back is closed in an operation in the first 2 to 3 days of life. A large opening may need skin moved from nearby (flaps) to cover it.'),
  ] });

  if (open(a) || t.startsWith('Repaired')) sections.push({ title: T('The back wound'), lines: [
    T('Lay {baby} on the tummy or side, not on the back, until the wound heals.', { baby }),
    T('Keep the wound clean and away from urine and stool — the nurses will show you how to protect it.'),
    T('Look at the wound every day for leaking clear fluid, redness or the wound opening.'),
  ] });

  sections.push({ title: T('The head'), lines: [
    'The head is measured often, to look for fluid building up (hydrocephalus).',
    ...(shunt ? ['A shunt (a thin tube under the skin) drains the extra fluid. A blocked or infected shunt is an emergency — see the danger signs below.'] : []),
  ].map(x => T(x)) });

  sections.push({ title: T('Bladder and bowel'), lines: [
    ...(!has(a, NEURO, 'bladder', 'Voiding normally') ? ['The bladder may not empty by itself. The nurses will teach you to empty it with a thin tube (catheter).'] : []),
    'A kidney and bladder scan checks for problems.',
    'A regular toilet routine for the bowel comes later, as the child grows.',
  ].map(x => T(x)) });

  sections.push({ title: T('Legs and skin'), lines: [
    'Do the stretches and positions the physiotherapist teaches, every day.',
    'The legs may not feel pain. Check the skin every day for sores, redness or burns.',
    'Never use a hot water bottle on the legs.',
  ].map(x => T(x)) });

  sections.push({ title: T('Latex (rubber) allergy'), lines: [
    'Children with spina bifida easily become allergic to latex.',
    'Tell every doctor, nurse and dentist: latex-free gloves, catheters and equipment only.',
  ].map(x => T(x)) });

  sections.push({ title: T('The next pregnancy'), lines: [
    'Spina bifida is more likely to happen again in the next baby.',
    'Before the next pregnancy: take folic acid 5 mg every day from at least 1 month (ideally 3 months) before trying for a baby, until 12 weeks of pregnancy. See a doctor early for a scan.',
  ].map(x => T(x)) });

  sections.push({ title: T('Support'), lines: [
    T('{Baby} will be followed for life by a team: neurosurgery, urology, orthopaedics, physiotherapy and plastic surgery.', { Baby }),
    T('Ask us about a spina bifida support group.'),
  ] });

  sections.push({ title: T('Come back the same day if'), lines: [
    'Fever.',
    'Vomiting, or drowsy and hard to wake.',
    'The soft spot on the head bulges, or the head grows fast.',
    'Noisy breathing, pauses in breathing, or problems sucking or swallowing.',
    'Leaking from the back.',
    ...(shunt ? ['Headache, vomiting, drowsiness, or swelling along the shunt — go to the emergency department now.'] : []),
  ].map(x => T(x)) });
  return finishHandout({ title: T(isBaby ? 'Caring for your baby with spina bifida' : 'Caring for your child with spina bifida'), sections }, lang);
}

const REFS = [
  'Spina Bifida Association. Guidelines for the Care of People with Spina Bifida (2018)',
  'AANS/CNS — management of myelomeningocele (Congress of Neurological Surgeons guideline 2019)',
  'WHO — periconceptional folic acid supplementation; NICE PH11',
  'Plastic surgical closure of large myelomeningocele defects (local flap options)',
];

export const SB_DEF: ConditionReviewDef = {
  id: SB_ID,
  title: 'Open spina bifida review',
  short: 'Spina bifida',
  icon: '🧷',
  subtitle: 'SBA 2018 · closure within 48–72 h · hydrocephalus · Chiari II · bladder · latex',
  description: 'Danger signs first (leaking sac, meningitis, hydrocephalus, Chiari II, shunt problems), the lesion and time since birth, motor level, head, bladder, bowel and limbs, latex precautions — then closure and cover, and the lifelong team plan.',
  sections: () => sections(),
  scores: () => scores(),
  flags: () => flags(),
  plan: () => plan(),
  confirmed: 'Content confirmed by the owner (30 Dec 2026). Suggestions only: the clinician examines, decides and signs.',
  references: REFS,
  counselling: ['What spina bifida is', 'The operation and the skin cover', 'Hydrocephalus and shunt warning signs', 'Walking, bladder and bowel', 'Latex allergy', 'Folic acid before the next pregnancy', 'Lifelong team follow-up'],
  diagnosis: (a) => {
    const t = type(a);
    if (!t) return null;
    const lvl = String(ans(a, LES, 'level') || '');
    const parts = [`${t.split(' (')[0]}${lvl ? ` — ${lvl.split(' (')[0].toLowerCase()}` : ''}`];
    if (leaking(a)) parts.push('leaking / ruptured sac');
    const h = hours(a); if (open(a) && h !== null) parts.push(`${h} h since birth, not yet closed`);
    if (hydro(a)) parts.push('hydrocephalus');
    if (chiari(a)) parts.push('symptomatic Chiari II');
    return parts.join('; ');
  },
  infection: (a): InfectionKind | null => (meningitis(a) || leaking(a) ? 'ssti_iv' : null),
  pain: (): PainSeverity | null => null,
  allergies: (a) => String(ans(a, CARE, 'allergies') || ''),
  comorbidityText: (a) => [hydro(a) ? 'hydrocephalus' : '', chiari(a) ? 'Chiari II' : ''].filter(Boolean).join(' '),
  nutrition: (a) => ({
    ...(n(a, RED, 'weight') !== null ? { weightKg: n(a, RED, 'weight') } : {}),
    ...(n(a, RED, 'age_days') !== null ? { ageMonths: Math.round((n(a, RED, 'age_days')! / 30.4) * 10) / 10 } : {}),
    stress: meningitis(a) ? 'infection' : open(a) ? 'minor_surgery' : 'none',
    mobility: 'bedbound',
  }),
  nilByMouth: (a) => has(a, NEURO, 'swallow', 'Tube fed') || has(a, 'nutrition', 'intake', 'Nil by mouth / tube fed'),
  bleedingRisk: () => false,
  handout: (a, age, lang) => spinaBifidaHandout(a, age, lang),
  handoutLangs: HANDOUT_LANGS,
  differentials: () => [
    { id: 'closed', label: 'Closed (skin-covered) dysraphism rather than an open defect', clue: 'skin-covered lump, hairy patch, dimple, lipoma', test: 'Examination; spinal ultrasound / MRI' },
    { id: 'sct', label: 'Sacrococcygeal teratoma', clue: 'mass below the sacrum, displaced anus, normal legs', test: 'Ultrasound / MRI; AFP', mustExclude: true },
    { id: 'hydro', label: 'Hidden hydrocephalus', clue: 'often develops after closure; head growth, tense fontanelle', test: 'Serial head circumference and cranial ultrasound', mustExclude: true },
    { referrals: refer(UNIT.genetics), id: 'syndrome', label: 'Other anomalies / chromosomal syndrome', clue: 'dysmorphism, cardiac murmur, other anomalies', test: 'Full examination; echo; genetics where available' },
  ],
  bundle: () => [
    { id: 'prone', label: 'Nursed prone with a moist sterile cover on the sac', when: open, urgent: true },
    { id: 'latex', label: 'Latex-free sign on the cot / notes' },
    { id: 'ofc', label: 'Head circumference charted' },
    { id: 'bladder', label: 'Bladder emptying checked (catheterise if retention)' },
    { id: 'photos', label: 'Lesion photographed (consent)' },
    { id: 'neurosurg', label: 'Neurosurgery involved' },
    { id: 'ortho', label: 'Orthopaedics / physiotherapy referral' },
    { id: 'folate', label: 'Folic acid advice for the next pregnancy given' },
  ],
};
