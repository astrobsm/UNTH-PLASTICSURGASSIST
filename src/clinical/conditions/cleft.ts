/**
 * Cleft lip and / or palate review (clinic or ward, any stage of the pathway).
 *
 * Built first from the app's cleft lip and cleft palate procedure modules
 * (procedures.ts: rule of 10s, Pierre Robin, URTI postponement, MDT pathway —
 * palate repair 9–12 months, speech therapy, audiology, alveolar bone graft
 * at 8–11 years), then completed from the ACPA Parameters (2018), the
 * Craniofacial Society of GB & I / CRANE standards and Smile Train safety
 * protocols. Content confirmed by the owner 30 Dec 2026.
 */
import { ans, has, multi, n, note, num, sel, text } from '../templates/common';
import type { AgeProfile } from '../templates/paediatric';
import type { Answers, FlagRule, PlanRule, ScoreDef, TemplateSection } from '../templates/types';
import type { InfectionKind, PainSeverity } from '../prescribing/quickPacks';
import type { ConditionHandout, ConditionReviewDef, HandoutLang } from './types';
import { finishHandout, handoutT, HANDOUT_LANGS } from './handoutLanguages';
import { refer, UNIT } from './referralUnits';

export const CLEFT_ID = 'cleft';
const RED = 'cl_red', CLEFT = 'cl_cleft', CHILD = 'cl_child', PLAN = 'cl_plan';

const CL_EMERGENCY = [
  'Noisy breathing / stridor', 'Obstructive apnoea, desaturation or retractions (? Pierre Robin)', 'Choking / coughing with feeds (? aspiration)',
  'Dehydration', 'Chest infection now',
];
export const LIP = ['No cleft lip', 'Unilateral incomplete', 'Unilateral complete', 'Bilateral incomplete', 'Bilateral complete', 'Repaired'];
export const PALATE = ['Intact', 'Submucous cleft (bifid uvula, notch, zona pellucida)', 'Soft palate only', 'Hard and soft palate — unilateral', 'Hard and soft palate — bilateral', 'Repaired', 'Repaired — fistula present'];
const ASSOC = ['Pierre Robin sequence (small jaw, tongue falls back)', 'Heart murmur / known cardiac anomaly', 'Lower-lip pits (Van der Woude)', '22q11 features (hypocalcaemia, cardiac, immune, typical face)', 'Eye problems / high myopia (? Stickler)', 'Other syndromic features'];

const list = (a: Answers, s: string, q: string): string[] => (Array.isArray(ans(a, s, q)) ? ans(a, s, q) : []).filter((x: string) => x !== 'None' && x !== 'None known');
const emergency = (a: Answers) => list(a, RED, 'emergency');
const assoc = (a: Answers) => list(a, CHILD, 'assoc');
const months = (a: Answers, age: AgeProfile) => n(a, RED, 'age_mo') ?? (age.ageYears !== null ? age.ageYears * 12 : null);
const lip = (a: Answers): string => String(ans(a, CLEFT, 'lip') || '');
const palate = (a: Answers): string => String(ans(a, CLEFT, 'palate') || '');
const lipOpen = (a: Answers) => !!lip(a) && lip(a) !== 'No cleft lip' && lip(a) !== 'Repaired';
const palateOpen = (a: Answers) => !!palate(a) && !['Intact', 'Repaired', 'Repaired — fistula present'].includes(palate(a));
const robin = (a: Answers) => assoc(a).some(x => x.startsWith('Pierre Robin')) || emergency(a).some(e => /Pierre Robin/.test(e));
const airway = (a: Answers) => emergency(a).some(e => /stridor|apnoea/.test(e));
const urti = (a: Answers) => has(a, CHILD, 'urti', 'Yes — in the last 2 weeks') || emergency(a).includes('Chest infection now');
const faltering = (a: Answers) => has(a, RED, 'growth', 'Faltering — weight falling across centiles or below the 3rd');

/** Rule of 10s for lip repair: ≥ 10 weeks, ≥ 10 lb (4.5 kg), Hb ≥ 10 g/dL. Missing items are listed. */
export function ruleOfTens(a: Answers, age: AgeProfile): { met: boolean; missing: string[] } {
  const m = months(a, age), w = n(a, RED, 'weight'), hb = n(a, CHILD, 'hb');
  const missing: string[] = [];
  if (m === null || m * 4.35 < 10) missing.push(m === null ? 'age' : 'age under 10 weeks');
  if (w === null || w < 4.5) missing.push(w === null ? 'weight' : 'weight under 4.5 kg');
  if (hb === null || hb < 10) missing.push(hb === null ? 'Hb' : 'Hb under 10 g/dL');
  return { met: missing.length === 0, missing };
}

/** What is due now on the cleft pathway, by age. */
export function cleftNextStage(a: Answers, age: AgeProfile): string | null {
  const m = months(a, age);
  if (m === null) return null;
  if (lipOpen(a)) return m < 3 ? 'Lip repair at 3–6 months (rule of 10s); feeding, weight gain and taping / NAM now' : 'Lip repair now (from 3 months, once the rule of 10s is met)';
  if (palateOpen(a)) return m < 9 ? 'Palate repair at 9–12 months (before speech develops)' : m <= 18 ? 'Palate repair now (target 9–12 months)' : 'Palate repair OVERDUE — book urgently; speech is already developing';
  if (has(a, CLEFT, 'palate', 'Repaired — fistula present')) return 'Fistula repair if symptomatic (nasal regurgitation, speech) — often with the alveolar bone graft';
  if (m >= 36 && m < 96) return 'Speech assessment for velopharyngeal insufficiency (3–5 years); VPI surgery if indicated';
  if (m >= 96 && m <= 132 && has(a, CLEFT, 'alveolus', 'Cleft alveolus — not grafted')) return 'Alveolar bone graft at 8–11 years (before the canine erupts), with orthodontic preparation';
  return 'Review: speech, hearing, dental / orthodontic, psychosocial; lip / nose revision or orthognathic surgery at the end of growth if needed';
}

// ── sections ────────────────────────────────────────────────────────────

const sections = (age: AgeProfile): TemplateSection[] => [
  {
    id: RED, title: 'Airway, feeding and growth — check first',
    subtitle: 'A child who cannot breathe or feed safely comes before any plan for surgery.',
    questions: [
      num('age_mo', 'Age', 'months', { required: true }),
      num('weight', 'Weight', 'kg', { required: true }),
      sel('growth', 'Growth', ['On centile / gaining', 'Faltering — weight falling across centiles or below the 3rd'], { required: true, redFlags: ['Faltering — weight falling across centiles or below the 3rd'] }),
      num('spo2', 'Oxygen saturation (air)', '%'),
      multi('emergency', 'Danger signs', ['None', ...CL_EMERGENCY], { required: true, redFlags: CL_EMERGENCY }),
      sel('feeding', 'Feeding', ['Breastfeeding well', 'Special bottle / squeeze bottle', 'Cup and spoon', 'Nasogastric tube', 'Eating normal diet', 'Struggling'], { required: true, redFlags: ['Struggling'] }),
    ],
  },
  {
    id: CLEFT, title: 'The cleft',
    subtitle: 'Feel the palate and look at the uvula in every child — submucous clefts are easily missed.',
    questions: [
      sel('lip', 'Lip', LIP, { required: true }),
      sel('side', 'Side', ['Left', 'Right', 'Bilateral', 'Not applicable']),
      sel('alveolus', 'Alveolus', ['Intact', 'Cleft alveolus — not grafted', 'Grafted']),
      sel('palate', 'Palate', PALATE, { required: true }),
      sel('nose', 'Nasal deformity', ['None / minimal', 'Moderate', 'Severe']),
      multi('previous', 'Operations already done', ['None', 'Lip repair', 'Palate repair', 'Fistula repair', 'Alveolar bone graft', 'Lip / nose revision', 'Pharyngoplasty / VPI surgery', 'Grommets']),
    ],
  },
  {
    id: CHILD, title: 'The whole child',
    subtitle: age.ageYears !== null && age.ageYears >= 1 ? 'Speech, hearing, teeth and how the child and family are coping.' : 'Associated anomalies, hearing and fitness for anaesthesia.',
    questions: [
      multi('assoc', 'Associated anomalies / syndrome', ['None known', ...ASSOC], { required: true }),
      sel('family', 'Family history of cleft', ['No', 'Yes']),
      num('hb', 'Haemoglobin', 'g/dL'),
      sel('urti', 'Respiratory infection', ['No', 'Yes — in the last 2 weeks'], { required: true, redFlags: ['Yes — in the last 2 weeks'] }),
      sel('hearing', 'Hearing', ['Normal (newborn screen / audiology)', 'Glue ear / hearing loss', 'Not yet assessed'], { required: true }),
      sel('speech', 'Speech', ['Not yet relevant (under 18 months)', 'Normal for age', 'Hypernasal / nasal emission (? VPI)', 'Delayed', 'Not yet assessed'], { required: true }),
      sel('dental', 'Teeth', ['Not yet relevant', 'Healthy', 'Caries / malposition', 'Not yet assessed']),
      sel('coping', 'Family coping', ['Coping well', 'Struggling — needs support', 'Teasing / low mood (older child)']),
      text('allergies', 'Allergies', { required: true }),
    ],
  },
  {
    id: PLAN, title: 'Plan',
    questions: [
      sel('next', 'Next step', [
        'Feeding and weight gain first', 'Taping / NAM (pre-surgical orthopaedics)', 'Lip repair', 'Palate repair', 'Fistula repair', 'Speech assessment / VPI surgery',
        'Alveolar bone graft', 'Lip / nose revision', 'Orthognathic surgery (after growth)', 'Review only',
      ], { required: true }),
      note('notes', 'Other plan'),
    ],
  },
];

// ── scores ───────────────────────────────────────────────────────────────

const scores = (age: AgeProfile): ScoreDef[] => [
  { id: 'rule10', label: 'Rule of 10s (lip repair)', reference: 'Wilhelmsen & Musgrave 1966: ≥ 10 weeks, ≥ 10 lb, Hb ≥ 10 g/dL',
    compute: (a) => { if (!lipOpen(a)) return null; const r = ruleOfTens(a, age); return { value: r.met ? 'Met' : 'Not met', band: r.met ? 'fit for lip repair on these criteria' : `missing: ${r.missing.join(', ')}`, tone: r.met ? 'ok' : 'warn' }; } },
  { id: 'cleft_stage', label: 'Due now', reference: 'ACPA 2018; CFSGBI standards',
    compute: (a) => { const s = cleftNextStage(a, age); return s === null ? null : { value: s.split(' (')[0].split(' —')[0], band: s, tone: /OVERDUE/.test(s) ? 'danger' : 'info' }; } },
];

// ── alerts ───────────────────────────────────────────────────────────────

const flags = (age: AgeProfile): FlagRule[] => [
  { severity: 'urgent', text: 'Airway obstruction — prone / side positioning, oxygen, nasopharyngeal airway; overnight oximetry or sleep study; consider tongue–lip adhesion or mandibular distraction (Pierre Robin)', when: airway },
  { severity: 'warning', text: 'Pierre Robin sequence — feeding and airway plan before discharge; overnight oximetry; avoid sedatives; anaesthetist aware of a difficult airway', when: (a) => robin(a) && !airway(a) },
  { severity: 'urgent', text: 'Choking with feeds — stop oral feeds, assess for aspiration; nasogastric feeding while a feeding specialist reviews', when: (a) => emergency(a).some(e => e.startsWith('Choking')) },
  { severity: 'warning', text: 'Faltering growth or struggling to feed — specialist cleft feeding support (squeeze bottle, upright feeds); weekly weights; surgery waits for weight gain', when: (a) => faltering(a) || has(a, RED, 'feeding', 'Struggling') },
  { severity: 'warning', text: 'Respiratory infection in the last 2 weeks — postpone elective surgery for 2–4 weeks', when: urti },
  { severity: 'warning', text: 'Heart murmur / cardiac anomaly — echocardiogram and cardiology clearance before anaesthesia', when: (a) => assoc(a).some(x => x.startsWith('Heart murmur')) },
  { severity: 'warning', text: '22q11 features — calcium, FBC with lymphocytes, echocardiogram, genetics; high risk of VPI — avoid adenoidectomy without cleft team advice', when: (a) => assoc(a).some(x => x.startsWith('22q11')) },
  { severity: 'warning', text: 'Possible Stickler syndrome — ophthalmology (retinal detachment risk) and hearing', when: (a) => assoc(a).some(x => x.startsWith('Eye problems')) },
  { severity: 'urgent', text: 'Palate still open after 18 months — book palate repair urgently (speech outcome worsens with delay)', when: (a) => palateOpen(a) && (months(a, age) ?? 0) > 18 },
  { severity: 'warning', text: 'Hb under 10 g/dL — treat anaemia before elective surgery', when: (a) => n(a, CHILD, 'hb') !== null && n(a, CHILD, 'hb')! < 10 },
  { severity: 'warning', text: 'Hearing not yet assessed — audiology (glue ear affects most children with cleft palate)', when: (a) => has(a, CHILD, 'hearing', 'Not yet assessed') && (palateOpen(a) || palate(a).startsWith('Repaired') || palate(a).startsWith('Submucous')) },
  { severity: 'warning', text: 'Hypernasal speech — speech and language therapy assessment and nasendoscopy / videofluoroscopy for VPI', when: (a) => has(a, CHILD, 'speech', 'Hypernasal / nasal emission (? VPI)') },
];

// ── plan ─────────────────────────────────────────────────────────────────

const plan = (age: AgeProfile): PlanRule[] => [
  { domain: 'Surgical / wound management', text: (a) => `Cleft pathway — now: ${cleftNextStage(a, age) ?? 'enter the age'}`, why: 'ACPA 2018; CFSGBI', when: (a) => cleftNextStage(a, age) !== null },
  { domain: 'Surgical / wound management', text: 'Lip repair: arm splints after surgery, cup / spoon or bottle feeding, clean the suture line; nasoalveolar moulding or lip taping before repair for a wide cleft', when: (a) => lipOpen(a) },
  { domain: 'Surgical / wound management', text: 'Palate repair: watch the airway the first night (tongue stitch / nasopharyngeal airway if needed), soft diet 2–3 weeks, no hard objects in the mouth', when: palateOpen },
  { domain: 'Nutrition', text: 'Feeding: upright feeds, special squeeze bottle / teat, burp often, 30 minutes per feed at most; mother supported to express breast milk; weekly weights until gaining', why: 'Smile Train feeding protocol', when: (a) => !has(a, RED, 'feeding', 'Eating normal diet') && (months(a, age) ?? 0) < 24 },
  { domain: 'Investigations', kind: 'investigation', text: 'Full blood count (Hb) before surgery', when: (a) => n(a, CHILD, 'hb') === null && (lipOpen(a) || palateOpen(a)) },
  { domain: 'Investigations', kind: 'investigation', text: 'Echocardiogram (murmur / syndrome)', when: (a) => assoc(a).some(x => /Heart murmur|22q11|Other syndromic/.test(x)) },
  { domain: 'Investigations', kind: 'investigation', text: 'Overnight pulse oximetry / sleep study', when: (a) => robin(a) || airway(a) },
  { referrals: refer(UNIT.audiology, UNIT.ent), domain: 'Rehabilitation and function', text: 'Audiology now and yearly; ENT for glue ear (grommets if persistent hearing loss)', when: (a) => !lip(a).startsWith('No cleft') || palate(a) !== 'Intact' },
  { referrals: refer(UNIT.speech), domain: 'Rehabilitation and function', text: 'Speech and language therapy: assessment at 18 months, 3 and 5 years; therapy for articulation errors; nasendoscopy for VPI', when: (a) => palate(a) !== 'Intact' },
  { referrals: refer(UNIT.orthodontics), domain: 'Rehabilitation and function', text: 'Dental care from the first tooth (fluoride, cleaning); orthodontic assessment from 6–8 years', when: (a) => (months(a, age) ?? 0) >= 6 },
  { domain: 'Psychological and social care', text: 'Family support: explain the pathway and timing, link with a cleft support group / Smile Train partner; screen the older child for teasing and low mood', when: () => true },
  { referrals: refer(UNIT.genetics), domain: 'Counselling, education and consent', text: 'Genetic counselling: recurrence risk for siblings and the child\'s own children (higher with Van der Woude or other syndromes)', when: (a) => has(a, CHILD, 'family', 'Yes') || assoc(a).length > 0 },
  { domain: 'Follow-up and safety-netting', text: 'Return early for noisy breathing, pauses in breathing, choking or poor weight gain', when: () => (age.ageYears ?? 0) < 2 },
];

// ── patient handout (plain words; English, Igbo, Pidgin) ───────────────────────────────

/** For the parents (always, unless the patient is known to be 16 or older). */
export function cleftHandout(a: Answers, age: AgeProfile, lang: HandoutLang = 'en'): ConditionHandout | null {
  const l = lip(a), p = palate(a);
  if (!l && !p) return null;
  const T = handoutT(lang);
  const m = months(a, age);
  const adult = m !== null && m >= 192;
  const who = adult ? 'you' : m !== null && m < 24 ? 'baby' : 'child';
  /** One whole sentence per reader: the patient (16+), a baby (under 2) or a child. */
  const pick = (you: string, baby: string, kid: string, vars?: Record<string, string>) => T(who === 'you' ? you : who === 'baby' ? baby : kid, vars);
  const sections: ConditionHandout['sections'] = [];

  const parts: string[] = [];
  if (l && l !== 'No cleft lip') parts.push(l === 'Repaired' ? 'a cleft lip that has been repaired' : l.startsWith('Bilateral') ? 'a cleft (gap) in the lip on both sides' : 'a cleft (gap) in the lip');
  if (has(a, CLEFT, 'alveolus', 'Cleft alveolus — not grafted')) parts.push('a gap in the gum');
  if (p && p !== 'Intact') parts.push(p.startsWith('Repaired') ? (p.includes('fistula') ? 'a cleft palate that has been repaired, with a small hole left in the roof of the mouth' : 'a cleft palate that has been repaired') : p.startsWith('Submucous') ? 'a hidden cleft of the palate (roof of the mouth) under the lining' : 'a cleft (gap) in the palate — the roof of the mouth');
  // English keeps its original wording; translations join the translated parts.
  const tp = parts.map(x => T(x));
  const partsText = lang === 'en' ? parts.join(', ').replace(/, ([^,]*)$/, ' and $1')
    : tp.length > 1 ? T('{list} and {last}', { list: tp.slice(0, -1).join(', '), last: tp[tp.length - 1] }) : tp.join('');
  sections.push({ title: T('About the cleft'), lines: [
    parts.length ? pick('You have {parts}.', 'Your baby has {parts}.', 'Your child has {parts}.', { parts: partsText })
      : pick('You have been checked for a cleft.', 'Your baby has been checked for a cleft.', 'Your child has been checked for a cleft.'),
    ...(adult ? [] : [T('It is nobody\'s fault — it is not caused by anything the parents did.')]),
    T('A cleft team (surgeons, speech, hearing and dental staff) will look after the treatment as the child grows.'),
  ] });

  if (!has(a, RED, 'feeding', 'Eating normal diet') && (m ?? 0) < 24 && !adult) sections.push({ title: T('Feeding'), lines: (has(a, RED, 'feeding', 'Nasogastric tube') ? [
    'For now your baby is fed through a tube. The nurses will show you how.',
    'Weigh your baby every week.',
  ] : [
    'Feed your baby sitting upright, not lying flat.',
    'Use the special squeeze bottle or teat we gave you.',
    'Burp your baby often during the feed.',
    'Each feed should take no more than 30 minutes.',
    'Mothers: you can express breast milk and give it in the bottle.',
    'Weigh your baby every week until the weight is going up well.',
  ]).map(x => T(x)) });

  const next: string[] = [];
  if (lipOpen(a)) next.push(m !== null && m < 3 ? T('Lip operation: at about 3 to 6 months, once your baby is at least 10 weeks old, weighs at least 4.5 kg and has a good blood level (Hb 10 or more).')
    : pick('Lip operation: now, once you are well enough (at least 4.5 kg, with a good blood level of Hb 10 or more).', 'Lip operation: now, once your baby is well enough (at least 4.5 kg, with a good blood level of Hb 10 or more).', 'Lip operation: now, once your child is well enough (at least 4.5 kg, with a good blood level of Hb 10 or more).'));
  if (palateOpen(a)) next.push((m ?? 0) > 18 ? T('Palate operation: this is overdue — it should be done as soon as possible, because speech is already developing.')
    : pick('Palate (roof of the mouth) operation: at 9 to 12 months, before you starts to talk.', 'Palate (roof of the mouth) operation: at 9 to 12 months, before your baby starts to talk.', 'Palate (roof of the mouth) operation: at 9 to 12 months, before your child starts to talk.'));
  if (has(a, CLEFT, 'palate', 'Repaired — fistula present')) next.push(T('The small hole in the palate is closed if it causes problems (food or drink coming out of the nose, or speech) — often with the gum bone graft.'));
  if (has(a, CLEFT, 'alveolus', 'Cleft alveolus — not grafted')) next.push(T('Bone graft to fill the gap in the gum: at 8 to 11 years, before the canine (eye) teeth come through.'));
  if (palate(a) !== 'Intact') next.push(T('Speech check for air escaping through the nose at 3 to 5 years; another operation is sometimes needed.'));
  if (has(a, PLAN, 'next', 'Feeding and weight gain first') || faltering(a)) next.push(pick('First, you needs to gain weight. The operation waits until then.', 'First, your baby needs to gain weight. The operation waits until then.', 'First, your child needs to gain weight. The operation waits until then.'));
  if (urti(a)) next.push(T('A cough, cold or chest infection means the operation is put off for 2 to 4 weeks. Tell us if your child is unwell before the operation.'));
  if (next.length) sections.push({ title: T('What happens next'), lines: next });

  if (lipOpen(a)) sections.push({ title: T('After the lip operation'), lines: [
    'Arm splints stop your baby rubbing the lip — keep them on as the nurses say.',
    'Feed with a cup and spoon or the bottle, as the team advises.',
    'Keep the stitch line clean, as the nurses show you.',
  ].map(x => T(x)) });
  if (palateOpen(a)) sections.push({ title: T('After the palate operation'), lines: [
    'The first night, the nurses watch the breathing closely.',
    'Soft food only for 2 to 3 weeks.',
    'Nothing hard in the mouth — no hard toys, spoons or sticks — while it heals.',
  ].map(x => T(x)) });

  const hsd: string[] = [];
  if (!lip(a).startsWith('No cleft') || palate(a) !== 'Intact') hsd.push('Hearing test now and every year. Many children with a cleft get "glue ear"; small tubes (grommets) may help.');
  if (palate(a) !== 'Intact') hsd.push('Speech checks at 18 months, 3 years and 5 years, with speech therapy if needed.');
  if ((m ?? 0) >= 6) hsd.push('Clean the teeth from the first tooth, with fluoride toothpaste. A brace check (orthodontist) from 6 to 8 years.');
  if (hsd.length) sections.push({ title: T('Hearing, speech and teeth'), lines: hsd.map(x => T(x)) });

  sections.push({ title: T('Support'), lines: [
    'Ask us about a cleft support group or Smile Train partner near you.',
    ...(has(a, CHILD, 'family', 'Yes') || assoc(a).length > 0 ? ['A genetics talk can explain the chance of a cleft in brothers and sisters, or in the child\'s own children later.'] : []),
    ...((m ?? 0) >= 60 ? ['Tell us if your child is teased at school or seems sad.'] : []),
  ].map(x => T(x)) });

  sections.push({ title: T('Come back the same day if'), lines: [
    T('Noisy breathing, or pauses in breathing.'),
    T('Choking or coughing with feeds.'),
    pick('You are not feeding, or passing much less urine (fewer wet nappies).', 'Your baby is not feeding, or passing much less urine (fewer wet nappies).', 'Your child is not feeding, or passing much less urine (fewer wet nappies).'),
    T('Fever with fast breathing (a chest infection).'),
    ...((m ?? 99) < 24 ? [T('Your baby is not gaining weight.')] : []),
  ] });
  return finishHandout({ title: pick('Your cleft lip and palate care', 'Caring for your baby with a cleft', 'Caring for your child with a cleft'), sections }, lang);
}

const REFS = [
  'American Cleft Palate–Craniofacial Association. Parameters for evaluation and treatment of patients with cleft lip/palate or other craniofacial differences (2018)',
  'Craniofacial Society of Great Britain and Ireland / CRANE database standards',
  'Smile Train safety and quality protocols; Smile Train feeding guidance',
  'Wilhelmsen HR, Musgrave RH. Complications of cleft lip surgery (rule of 10s). Cleft Palate J 1966',
  'Cleft lip and cleft palate procedure modules in this app',
];

export const CLEFT_DEF: ConditionReviewDef = {
  id: CLEFT_ID,
  title: 'Cleft lip and palate review',
  short: 'Cleft lip / palate',
  icon: '👶',
  subtitle: 'ACPA 2018 · rule of 10s · airway and feeding · speech, hearing, teeth',
  description: 'Airway, feeding and growth first; the cleft (lip, alveolus, palate, submucous), associated anomalies and syndromes, hearing, speech, teeth and family coping — then what is due now on the cleft pathway.',
  sections,
  scores,
  flags,
  plan,
  confirmed: 'Content confirmed by the owner (30 Dec 2026). Suggestions only: the clinician examines, decides and signs.',
  references: REFS,
  counselling: ['What the cleft is and why it happened (not the parents\' fault)', 'Feeding and weight gain', 'The pathway and timing of each operation', 'Speech, hearing and teeth', 'Recurrence risk', 'Support groups'],
  diagnosis: (a) => {
    const l = lip(a), p = palate(a);
    if (!l && !p) return null;
    const side = String(ans(a, CLEFT, 'side') || '');
    const parts: string[] = [];
    if (l && l !== 'No cleft lip') parts.push(`${l.toLowerCase()} cleft lip${side && !['Bilateral', 'Not applicable'].includes(side) && !l.startsWith('Bilateral') ? ` (${side.toLowerCase()})` : ''}`);
    if (has(a, CLEFT, 'alveolus', 'Cleft alveolus — not grafted')) parts.push('cleft alveolus');
    if (p && p !== 'Intact') parts.push(p.startsWith('Repaired') ? `palate ${p.toLowerCase()}` : `cleft palate — ${p.toLowerCase()}`);
    const s = assoc(a).map(x => x.split(' (')[0]);
    let dx = parts.length ? parts.join('; ') : 'No cleft found';
    dx = dx.charAt(0).toUpperCase() + dx.slice(1);
    return s.length ? `${dx}; with ${s.join(', ').toLowerCase()}` : dx;
  },
  infection: (): InfectionKind | null => null,
  pain: (): PainSeverity | null => null,
  allergies: (a) => String(ans(a, CHILD, 'allergies') || ''),
  comorbidityText: (a) => assoc(a).map(x => x.split(' (')[0]).join(' ').toLowerCase(),
  nutrition: (a) => ({
    ...(n(a, RED, 'weight') !== null ? { weightKg: n(a, RED, 'weight') } : {}),
    ...(n(a, RED, 'age_mo') !== null ? { ageMonths: n(a, RED, 'age_mo') } : {}),
    breastfed: has(a, RED, 'feeding', 'Breastfeeding well'),
    stress: 'none',
  }),
  nilByMouth: (a) => has(a, RED, 'feeding', 'Nasogastric tube') || has(a, 'nutrition', 'intake', 'Nil by mouth / tube fed'),
  bleedingRisk: () => false,
  handout: (a, age, lang) => cleftHandout(a, age, lang),
  handoutLangs: HANDOUT_LANGS,
  differentials: () => [
    { id: 'submucous', label: 'Submucous cleft palate', clue: 'bifid uvula, notch at the back of the hard palate, blue midline line, nasal regurgitation or hypernasal speech', test: 'Palpate the palate and look at the uvula; nasendoscopy for speech problems', mustExclude: true },
    { id: 'robin', label: 'Pierre Robin sequence (airway risk)', clue: 'small jaw, U-shaped palate cleft, noisy breathing, desaturation when supine', test: 'Overnight oximetry; airway assessment', mustExclude: true },
    { id: '22q11', label: '22q11.2 deletion', clue: 'cardiac anomaly, low calcium, infections, hypernasal speech, learning difficulty', test: 'Calcium, FBC / lymphocytes, echo; FISH / microarray where available' },
    { referrals: refer(UNIT.genetics), id: 'vdw', label: 'Van der Woude syndrome', clue: 'pits in the lower lip, family history', test: 'Lip examination; genetics' },
    { referrals: refer(UNIT.ophthalmology), id: 'stickler', label: 'Stickler syndrome', clue: 'Robin sequence, high myopia, joint laxity, hearing loss', test: 'Ophthalmology review' },
    { id: 'atypical', label: 'Atypical / facial (Tessier) cleft or median cleft (holoprosencephaly)', clue: 'cleft away from the philtral column, eye or brain anomalies', test: 'Craniofacial assessment; imaging' },
  ],
  bundle: (age) => [
    { id: 'palpate', label: 'Palate palpated and uvula seen' },
    { id: 'growth', label: 'Weight plotted on a growth chart' },
    { id: 'feeding', label: 'Feeding method taught and watched', when: () => (age.ageYears ?? 0) < 2 },
    { id: 'heart', label: 'Heart examined (echo if a murmur or syndrome)' },
    { id: 'hearing', label: 'Hearing screened / audiology booked' },
    { id: 'slt', label: 'Speech and language therapy referral', when: (a) => palate(a) !== 'Intact' && (months(a, age) ?? 0) >= 12 },
    { id: 'photos', label: 'Standard clinical photographs (consent)' },
    { id: 'family', label: 'Pathway explained to the family; support group contact given' },
  ],
};
