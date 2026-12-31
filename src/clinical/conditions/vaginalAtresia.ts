/**
 * Vaginal atresia / stenosis review — congenital (MRKH, distal vaginal
 * atresia, transverse septum, imperforate hymen) and acquired (obstetric
 * injury and fistula, female genital cutting, caustic or herbal pessaries,
 * radiation, lichen sclerosus, surgery).
 *
 * The app holds no structured content for this, so it is drafted from ACOG
 * Committee Opinion 728 (Müllerian agenesis, 2018), the ESHRE/ESGE
 * classification of female genital anomalies (2013), the BritSPAG / RCOG
 * guidance on vaginal dilator therapy and WHO guidance on female genital
 * mutilation (2016) and obstetric fistula. Content confirmed by the owner 30 Dec 2026.
 */
import { ans, has, multi, n, note, num, sel, text } from '../templates/common';
import type { AgeProfile } from '../templates/paediatric';
import type { Answers, FlagRule, PlanRule, ScoreDef, TemplateSection } from '../templates/types';
import type { InfectionKind, PainSeverity } from '../prescribing/quickPacks';
import type { ConditionHandout, ConditionReviewDef, HandoutLang } from './types';
import { finishHandout, handoutT, HANDOUT_LANGS } from './handoutLanguages';
import { refer, UNIT } from './referralUnits';

export const VA_ID = 'vaginal_atresia';
const RED = 'va_red', HX = 'va_hx', EX = 'va_ex', INV = 'va_inv', PLAN = 'va_plan';

const VA_EMERGENCY = [
  'Acute urinary retention', 'Severe cyclical pelvic pain with a mass (? haematocolpos / haematometra)',
  'Fever with a pelvic mass (? pyocolpos / pyometra)', 'Urine or faeces leaking from the vagina (fistula)', 'Sexual assault / recent injury',
];
export const VA_CAUSES = [
  'Congenital — MRKH (vaginal and uterine agenesis)', 'Congenital — distal vaginal atresia (uterus present)', 'Congenital — transverse vaginal septum',
  'Congenital — imperforate hymen', 'Congenital — DSD / urogenital sinus / cloaca', 'Acquired — obstructed labour / obstetric injury',
  'Acquired — female genital cutting (type III / scarring)', 'Acquired — caustic / herbal pessary', 'Acquired — radiation', 'Acquired — lichen sclerosus / planus',
  'Acquired — after surgery', 'Acquired — infection / trauma', 'Not yet clear',
];

const list = (a: Answers, s: string, q: string): string[] => (Array.isArray(ans(a, s, q)) ? ans(a, s, q) : []).filter((x: string) => x !== 'None');
const emergency = (a: Answers) => list(a, RED, 'emergency');
const em = (a: Answers, p: string) => emergency(a).some(e => e.startsWith(p));
const cause = (a: Answers): string => String(ans(a, HX, 'cause') || '');
const congenital = (a: Answers) => cause(a).startsWith('Congenital');
const acquired = (a: Answers) => cause(a).startsWith('Acquired');
const mrkh = (a: Answers) => cause(a).includes('MRKH') || has(a, INV, 'uterus', 'Absent');
const obstructed = (a: Answers) => em(a, 'Severe cyclical') || has(a, INV, 'uterus', 'Present — distended with blood (haematometra / haematocolpos)') || has(a, EX, 'bulge', 'Yes — bluish bulging membrane');
const fistula = (a: Answers) => em(a, 'Urine or faeces') || list(a, EX, 'fistula').length > 0;
const scantHair = (a: Answers) => has(a, EX, 'pubic_hair', 'Absent or scant');

// ── sections ────────────────────────────────────────────────────────────

const sections = (age: AgeProfile): TemplateSection[] => [
  {
    id: RED, title: 'Danger signs — check first',
    subtitle: age.minor ? 'A chaperone is present; the parent / guardian and the young person both consent to examination.' : 'A chaperone is present; explain each step and stop if she asks.',
    questions: [
      num('temp', 'Temperature', '°C', { required: true }),
      num('hr', 'Heart rate', '/min'),
      multi('emergency', 'Danger signs', ['None', ...VA_EMERGENCY], { required: true, redFlags: VA_EMERGENCY }),
      sel('chaperone', 'Chaperone present and consent for examination', ['Yes', 'Examination deferred / under anaesthesia'], { required: true }),
    ],
  },
  {
    id: HX, title: 'History',
    questions: [
      sel('cause', 'Likely cause', VA_CAUSES, { required: true }),
      multi('presentation', 'Presentation', ['None', 'Primary amenorrhoea', 'Cyclical pelvic pain', 'Cannot have intercourse / pain with intercourse', 'Infertility', 'Leaking urine or faeces', 'Abnormal discharge / bleeding', 'Found at birth / in childhood']),
      sel('menses', 'Periods', ['Not started', 'Regular', 'Stopped after the injury / operation', 'Not applicable (child)'], { required: true }),
      sel('sexual', 'Sexually active / wants to be', ['Yes', 'Not now', 'Not asked (child)']),
      multi('previous', 'Previous operations', ['None', 'Hymenotomy / drainage', 'Vaginoplasty', 'Fistula repair', 'Deinfibulation', 'Other gynaecological surgery']),
      num('parity', 'Pregnancies / deliveries', 'n'),
      sel('mood', 'How she feels about it', ['Coping', 'Distressed / low mood', 'Relationship difficulties']),
      text('allergies', 'Allergies', { required: true }),
    ],
  },
  {
    id: EX, title: 'Examination',
    questions: [
      sel('breasts', 'Breast development (Tanner)', ['Normal for age', 'Absent / delayed', 'Not applicable (child)']),
      sel('pubic_hair', 'Pubic hair', ['Normal', 'Absent or scant', 'Not applicable (child)']),
      sel('external', 'External genitalia', ['Normal female', 'Clitoromegaly / ambiguous', 'Scarred (cutting)', 'Lichen sclerosus changes'], { required: true }),
      sel('bulge', 'Bulging membrane at the introitus', ['No', 'Yes — bluish bulging membrane']),
      num('length', 'Vaginal length (gentle probe)', 'cm', { required: true }),
      sel('level', 'Narrowing / obstruction level', ['Introitus', 'Lower third', 'Middle third', 'Upper third / cervix not felt', 'Whole length', 'None'], { required: true }),
      sel('calibre', 'Calibre', ['Admits two fingers', 'Admits one finger', 'Pin-hole / none']),
      multi('fistula', 'Fistula', ['None', 'Vesicovaginal', 'Urethrovaginal', 'Rectovaginal']),
      sel('pr', 'Rectal examination', ['Normal', 'Pelvic mass', 'Not done']),
    ],
  },
  {
    id: INV, title: 'Investigations',
    questions: [
      sel('uterus', 'Pelvic ultrasound / MRI — uterus', ['Present — normal', 'Present — distended with blood (haematometra / haematocolpos)', 'Absent', 'Rudimentary horns', 'Not done'], { required: true, redFlags: ['Present — distended with blood (haematometra / haematocolpos)'] }),
      sel('ovaries', 'Ovaries', ['Seen', 'Not seen', 'Not done']),
      sel('kidneys', 'Renal ultrasound', ['Normal', 'Single / ectopic kidney', 'Not done']),
      sel('karyotype', 'Karyotype', ['46,XX', '46,XY', 'Not done', 'Not needed']),
      sel('hormones', 'Hormones (FSH, LH, oestradiol, testosterone)', ['Normal female', 'Abnormal', 'Not done']),
    ],
  },
  {
    id: PLAN, title: 'Plan',
    questions: [
      sel('next', 'Next step', ['Drainage / excision of the obstruction', 'Dilator therapy', 'Vaginoplasty', 'Release of stenosis with flaps / graft', 'Fistula repair (refer to a fistula centre)', 'Deinfibulation', 'Investigations first', 'Counselling and review'], { required: true }),
      note('notes', 'Other plan'),
    ],
  },
];

// ── scores ───────────────────────────────────────────────────────────────

const scores = (): ScoreDef[] => [
  { id: 'va_length', label: 'Vaginal length', reference: 'Adult normal about 7–10 cm; functional length about 6 cm or more',
    compute: (a) => { const l = n(a, EX, 'length'); return l === null ? null : { value: `${l} cm`, band: l >= 6 ? 'functional length' : l >= 3 ? 'short' : 'very short / blind', tone: l >= 6 ? 'ok' : 'warn' }; } },
];

// ── alerts ───────────────────────────────────────────────────────────────

const flags = (): FlagRule[] => [
  { severity: 'urgent', text: 'Acute urinary retention — catheterise, then drain the obstruction (usually haematocolpos)', when: (a) => em(a, 'Acute urinary retention') },
  { severity: 'urgent', text: 'Obstructed menstrual flow (haematocolpos / haematometra) — planned surgical drainage with definitive opening in theatre; never needle aspiration alone (infection)', when: obstructed },
  { severity: 'urgent', text: 'Fever with a pelvic mass — pyocolpos / pyometra: cultures, IV antibiotics and drainage', when: (a) => em(a, 'Fever with a pelvic mass') },
  { severity: 'warning', text: 'Fistula — refer to a fistula centre; continuous bladder drainage for a fresh fistula; skin care and pads meanwhile', when: fistula },
  { severity: 'urgent', text: 'Sexual assault or recent injury — safeguarding / police per protocol, emergency contraception, HIV PEP and STI care, forensic documentation', when: (a) => em(a, 'Sexual assault') },
  { severity: 'warning', text: 'No uterus with absent or scant pubic hair — karyotype for androgen insensitivity (46,XY): gonads need specialist management', when: (a) => mrkh(a) && scantHair(a) },
  { severity: 'warning', text: 'Absent breast development — this is not MRKH (ovarian function is normal in MRKH): hormones and karyotype', when: (a) => has(a, EX, 'breasts', 'Absent / delayed') },
  { severity: 'warning', text: 'Ambiguous genitalia — DSD team before any surgery', when: (a) => has(a, EX, 'external', 'Clitoromegaly / ambiguous') || cause(a).includes('DSD') },
  { severity: 'warning', text: 'MRKH — renal ultrasound (kidney anomalies in about a third) and spine X-ray', when: (a) => mrkh(a) && !has(a, INV, 'kidneys', 'Normal') && !has(a, INV, 'kidneys', 'Single / ectopic kidney') },
  { severity: 'warning', text: 'Distress or relationship difficulty — offer psychological / psychosexual support before and alongside treatment', when: (a) => !has(a, HX, 'mood', 'Coping') && !!ans(a, HX, 'mood') },
];

// ── plan ─────────────────────────────────────────────────────────────────

const plan = (age: AgeProfile): PlanRule[] => [
  { domain: 'Surgical / wound management', text: 'Imperforate hymen / low transverse septum: cruciate or elliptical excision in theatre with drainage; septum excision with mucosal re-approximation (dilators afterwards to prevent restenosis)', why: 'ACOG; NASPAG', when: (a) => cause(a).includes('imperforate') || cause(a).includes('septum') },
  { domain: 'Surgical / wound management', text: 'MRKH: vaginal dilator therapy is first line (success about 90% with support) once she is motivated, usually after 16; surgery (Vecchietti, McIndoe skin-graft or peritoneal / bowel vaginoplasty) only if dilation fails or is declined — in a specialist centre', why: 'ACOG CO 728 (2018)', when: mrkh },
  { domain: 'Surgical / wound management', text: 'Distal vaginal atresia with a functioning uterus: drainage and pull-through vaginoplasty in a specialist centre (timed with menstruation to identify the upper vagina)', when: (a) => cause(a).includes('distal vaginal atresia') },
  { domain: 'Surgical / wound management', text: 'Acquired stenosis: treat the cause first (lichen sclerosus — potent topical steroid; stop caustic pessaries); release of the scar with local flaps (e.g. pudendal thigh / Singapore, V-Y, Z-plasty) or graft, then dilators or intercourse to keep it open', when: acquired },
  { domain: 'Surgical / wound management', text: 'Female genital cutting type III: anterior deinfibulation (ideally before pregnancy or in the second trimester; or in labour); explain the law and that reinfibulation is not done', why: 'WHO 2016', when: (a) => cause(a).includes('cutting') },
  { referrals: refer(UNIT.urogynaecology), domain: 'Surgical / wound management', text: 'Fistula: refer to a national obstetric fistula centre; catheter drainage for 4–6 weeks for a fresh small vesicovaginal fistula; repair after 3 months when tissues are healthy', why: 'FIGO / WHO fistula guidance', when: fistula },
  { domain: 'Investigations', kind: 'investigation', text: 'Pelvic ultrasound (MRI if unclear) for uterus, cervix, ovaries and any collection', when: (a) => has(a, INV, 'uterus', 'Not done') || !ans(a, INV, 'uterus') },
  { domain: 'Investigations', kind: 'investigation', text: 'Renal ultrasound', when: (a) => congenital(a) && !has(a, INV, 'kidneys', 'Normal') },
  { domain: 'Investigations', kind: 'investigation', text: 'Karyotype and hormones (FSH, LH, oestradiol, testosterone)', when: (a) => (mrkh(a) && scantHair(a)) || has(a, EX, 'breasts', 'Absent / delayed') || has(a, EX, 'external', 'Clitoromegaly / ambiguous') },
  { domain: 'Investigations', kind: 'investigation', text: 'Dye test / cystoscopy to map the fistula', when: fistula },
  { domain: 'Investigations', kind: 'investigation', text: 'Biopsy of suspicious scarring (lichen sclerosus, malignancy after radiation)', when: (a) => cause(a).includes('lichen') || cause(a).includes('radiation') },
  { referrals: refer(UNIT.psychology), domain: 'Psychological and social care', text: 'Psychological and psychosexual support for her (and partner); peer support for MRKH; privacy and confidentiality', when: () => !age.under13 },
  { domain: 'Counselling, education and consent', text: 'MRKH: explain that ovaries work normally (normal puberty and hormones), periods and pregnancy are not possible without a uterus, but genetic children are possible through surrogacy; uterine transplant is experimental', when: mrkh },
  { domain: 'Counselling, education and consent', text: 'Dilator teaching: size, angle, pressure, 15–30 minutes once or twice daily; written instructions; review every 1–3 months', when: (a) => mrkh(a) || has(a, PLAN, 'next', 'Dilator therapy') || has(a, PLAN, 'next', 'Release of stenosis with flaps / graft') },
  { domain: 'Follow-up and safety-netting', text: 'Return early for fever, worsening pain, retention or leaking urine', when: () => true },
];

// ── patient handout (plain words; English, Igbo, Pidgin) ───────────────────────────────

const VA_WORDS: [string, string][] = [
  ['MRKH', 'the vagina and womb did not form fully before birth (MRKH)'],
  ['distal vaginal atresia', 'the lower part of the vagina did not form, so period blood cannot come out'],
  ['transverse vaginal septum', 'a wall of tissue blocks the vagina'],
  ['imperforate hymen', 'the thin skin at the opening of the vagina has no opening, so period blood cannot come out'],
  ['DSD', 'the private parts formed differently before birth'],
  ['obstetric injury', 'scarring has narrowed the vagina after a difficult labour'],
  ['cutting', 'scarring has narrowed the opening after female genital cutting'],
  ['caustic', 'scarring has narrowed the vagina after something harsh (a chemical or herbal pessary) was put inside'],
  ['radiation', 'scarring has narrowed the vagina after radiotherapy'],
  ['lichen', 'a skin condition (lichen) has scarred and narrowed the vagina'],
  ['after surgery', 'scarring has narrowed the vagina after an operation'],
  ['infection / trauma', 'scarring has narrowed the vagina after an infection or injury'],
];

export function vaginalAtresiaHandout(a: Answers, age: AgeProfile, lang: HandoutLang = 'en'): ConditionHandout | null {
  const c = cause(a);
  if (!c) return null;
  const T = handoutT(lang);
  const kid = age.under16;
  /** Whole sentences for the daughter (under 16, told to a parent) or the woman herself. */
  const pick = (girl: string, woman: string) => T(kid ? girl : woman);
  const what = T(VA_WORDS.find(([k]) => c.includes(k))?.[1] ?? 'the vagina is blocked or narrow — the cause is still being worked out');
  const next = String(ans(a, PLAN, 'next') || '');
  const dilators = mrkh(a) || next === 'Dilator therapy' || next === 'Release of stenosis with flaps / graft';
  const sections: ConditionHandout['sections'] = [];

  sections.push({ title: T('About the condition'), lines: [
    T(kid ? 'Your daughter has a condition where {what}.' : 'You have a condition where {what}.', { what }),
    T('Everything you tell us is private and confidential.'),
    ...(mrkh(a) ? [
      T('The ovaries work normally, so puberty and hormones are normal.'),
      pick('Without a womb there are no periods and pregnancy is not possible. But having a genetic child of her own is possible through a surrogate mother.', 'Without a womb there are no periods and pregnancy is not possible. But having a genetic child of your own is possible through a surrogate mother.'),
    ] : []),
  ] });

  const tx: string[] = [];
  if (c.includes('imperforate') || c.includes('septum')) tx.push(T('A small operation in theatre opens the blockage and lets the blood out.'), ...(c.includes('septum') ? [T('Dilators are used afterwards so it does not narrow again.')] : []));
  if (mrkh(a)) tx.push(
    pick('Dilators are tried first — they work for about 9 in 10 women with support. They are usually started after 16, when she feels ready.', 'Dilators are tried first — they work for about 9 in 10 women with support. They are usually started after 16, when you feel ready.'),
    pick('An operation to make a vagina is only done if dilators do not work or she does not want them — in a specialist centre.', 'An operation to make a vagina is only done if dilators do not work or you do not want them — in a specialist centre.'),
  );
  if (c.includes('distal vaginal atresia')) tx.push(T('An operation in a specialist centre lets the blood out and joins the upper vagina to the opening.'));
  if (acquired(a)) tx.push(
    ...(c.includes('caustic') ? [T('Never put herbs, chemicals or anything harsh inside the vagina again.')] : []),
    ...(c.includes('lichen') ? [T('The skin condition is treated with a strong steroid ointment, as prescribed.')] : []),
    pick('The scar can be released with an operation, then kept open with dilators.', 'The scar can be released with an operation, then kept open with dilators (or with sex, if you are sexually active).'),
  );
  if (c.includes('cutting')) tx.push(T('Opening the scar (deinfibulation) is best done before pregnancy, or in mid-pregnancy. It is not closed again afterwards.'));
  if (fistula(a)) tx.push(...['Leaking of urine or stool is treated at a fistula centre — you will be referred.', 'A fresh, small leak from the bladder may heal with a catheter left in for 4 to 6 weeks. Otherwise the repair is done after about 3 months.', 'Meanwhile, use pads and keep the skin clean and dry.'].map(x => T(x)));
  if (next === 'Investigations first') tx.push(T('Some scans and tests are needed first.'));
  if (tx.length) sections.push({ title: T('Treatment'), lines: tx });

  if (dilators && !kid) sections.push({ title: T('Using your dilator'), lines: [
    'Use it once or twice a day, for 15 to 30 minutes each time.',
    'Use the size, angle and gentle pressure the nurse taught you — follow the written instructions.',
    'Clinic review every 1 to 3 months.',
  ].map(x => T(x)) });
  else if (dilators) sections.push({ title: T('Dilators'), lines: [T('If dilators are needed, the nurse will teach your daughter how to use them when she is ready, with written instructions.')] });

  if (!age.under13) sections.push({ title: T('Support'), lines: [
    'Feelings of worry or sadness are common. Talking to a counsellor can help — ask us.',
    ...(!kid ? ['Your partner is welcome to come to the clinic with you.'] : []),
    ...(mrkh(a) ? ['Ask us about a support group for women with MRKH.'] : []),
  ].map(x => T(x)) });

  sections.push({ title: T('Come back the same day if'), lines: [
    T('Fever.'),
    T('Pain getting worse.'),
    pick('Your daughter cannot pass urine.', 'You cannot pass urine.'),
    T('Urine or stool leaking from the vagina.'),
  ] });
  return finishHandout({ title: pick('Your daughter\'s condition: vaginal blockage or narrowing', 'Your condition: vaginal blockage or narrowing'), sections }, lang);
}

const REFS = [
  'ACOG Committee Opinion 728: Müllerian agenesis — diagnosis, management and treatment (2018)',
  'Grimbizis GF et al. ESHRE/ESGE classification of female genital tract congenital anomalies (2013)',
  'NASPAG / BritSPAG guidance on obstructive genital anomalies and vaginal dilator therapy',
  'WHO guidelines on the management of health complications from female genital mutilation (2016)',
  'FIGO / WHO obstetric fistula training and management guidance',
];

export const VA_DEF: ConditionReviewDef = {
  id: VA_ID,
  title: 'Vaginal atresia / stenosis review',
  short: 'Vaginal atresia',
  icon: '🌸',
  subtitle: 'Congenital (MRKH, septum, hymen) and acquired (obstetric, cutting, caustic, radiation) · ACOG 2018',
  description: 'Danger signs (retention, haematocolpos, pyocolpos, fistula, assault), the cause, periods and sexual function, examination with vaginal length and level, uterus, kidneys, karyotype — then drainage, dilators, vaginoplasty, release with flaps, deinfibulation or fistula referral, with psychological support.',
  sections,
  scores: () => scores(),
  flags: () => flags(),
  plan,
  confirmed: 'Content confirmed by the owner (30 Dec 2026). Suggestions only: the clinician examines, decides and signs.',
  references: REFS,
  counselling: ['What the condition is', 'Periods, sex and fertility', 'Dilators or surgery, and what each involves', 'Psychological support', 'Privacy and confidentiality'],
  diagnosis: (a) => {
    const c = cause(a);
    if (!c) return null;
    const what = c.replace(/^(Congenital|Acquired) — /, '');
    const lvl = String(ans(a, EX, 'level') || ''), len = n(a, EX, 'length');
    const parts = [congenital(a) || acquired(a) ? `${what} (${congenital(a) ? 'congenital' : 'acquired'})` : 'Vaginal obstruction (cause not yet clear)'];
    if (lvl && lvl !== 'None') parts.push(`${lvl.toLowerCase()} level`);
    if (len !== null) parts.push(`vaginal length ${len} cm`);
    if (obstructed(a)) parts.push('obstructed menstrual flow');
    const f = list(a, EX, 'fistula'); if (f.length) parts.push(`${f.join(', ').toLowerCase()} fistula`);
    return parts.join('; ');
  },
  infection: (a): InfectionKind | null => (em(a, 'Fever with a pelvic mass') ? 'intra_abdominal' : null),
  pain: (a): PainSeverity | null => (obstructed(a) ? 'moderate' : null),
  allergies: (a) => String(ans(a, HX, 'allergies') || ''),
  comorbidityText: () => '',
  nutrition: (a) => ({ stress: em(a, 'Fever with a pelvic mass') ? 'infection' : 'none' }),
  nilByMouth: (a) => has(a, 'nutrition', 'intake', 'Nil by mouth / tube fed'),
  bleedingRisk: () => false,
  handout: (a, age, lang) => vaginalAtresiaHandout(a, age, lang),
  handoutLangs: HANDOUT_LANGS,
  differentials: () => [
    { id: 'ais', label: 'Androgen insensitivity (46,XY) rather than MRKH', clue: 'no uterus, scant pubic and axillary hair, normal breasts, inguinal swellings', test: 'Karyotype; testosterone', mustExclude: true },
    { id: 'septum', label: 'Transverse septum or distal atresia with a functioning uterus (not MRKH)', clue: 'cyclical pain, pelvic mass, cervix above the blockage', test: 'Pelvic ultrasound / MRI', mustExclude: true },
    { id: 'ohvira', label: 'Obstructed hemivagina with ipsilateral renal agenesis (OHVIRA)', clue: 'periods present but cyclical pain worsening, paravaginal mass, one kidney', test: 'MRI and renal ultrasound' },
    { id: 'labial', label: 'Labial adhesions (child) rather than atresia', clue: 'thin translucent midline line, young girl', test: 'Examination; topical oestrogen trial' },
    { id: 'malignancy', label: 'Malignancy / recurrence in acquired stenosis', clue: 'previous cancer, radiation, bleeding, mass', test: 'Examination under anaesthesia and biopsy', mustExclude: true },
    { id: 'pregnancy', label: 'Pregnancy (amenorrhoea with a pelvic mass)', clue: 'sexually active, uterus present', test: 'Pregnancy test' },
  ],
  bundle: () => [
    { id: 'chaperone', label: 'Chaperone and consent documented' },
    { id: 'us', label: 'Pelvic ultrasound done / requested' },
    { id: 'renal', label: 'Renal ultrasound', when: congenital },
    { id: 'preg', label: 'Pregnancy test (uterus present, sexually active)', when: (a) => !mrkh(a) && has(a, HX, 'sexual', 'Yes') },
    { id: 'psych', label: 'Psychological support offered' },
    { id: 'photos', label: 'Clinical photographs only with explicit consent', urgent: false },
  ],
};
