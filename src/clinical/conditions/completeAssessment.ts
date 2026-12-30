/**
 * "Nothing missed" — the part every condition review shares (owner, 28 Dec
 * 2026: total assessment relevant to the complaint, no missed diagnosis, no
 * missed treatment; easy and exhaustive but quick).
 *
 * Three parts, each fast to complete:
 *   1. Head-to-toe screen: general examination and systems review, where one
 *      tap records "all normal" and only abnormal findings need a tick.
 *   2. Differential diagnoses the condition can be confused with — each is
 *      marked excluded / still possible / confirmed, with the clue and the
 *      test that settles it beside it. Must-exclude items count as required.
 *   3. Treatment checklist — the things that are easily forgotten for this
 *      condition (e.g. tetanus in an open fracture): done / ordered / not
 *      needed / not yet.
 *
 * Anything still open becomes an alert and, for a differential, a plan line
 * with the test — so it reaches the summary, the PDF and the tracked plan.
 */
import { ans, multi, note, sel } from '../templates/common';
// The differential and checklist questions carry no redFlags: the alerts in
// completeFlags name the test and respect `when`; a generic "answer: value"
// alert would duplicate them.
import type { AgeProfile } from '../templates/paediatric';
import type { Answers, FlagRule, PlanRule, TemplateSection } from '../templates/types';
import type { BundleItem, ConditionReviewDef, Differential } from './types';

export const COMPLETE = 'complete';
export const BUNDLE = 'bundle';

export const GENERAL_ALL_NORMAL = 'None — general examination normal';
export const SYSTEMS_ALL_NORMAL = 'None — all systems normal';
export const GENERAL_FINDINGS = [
  'Pallor', 'Jaundice', 'Cyanosis', 'Finger clubbing', 'Dehydration', 'Oedema (pedal / sacral)', 'Lymphadenopathy',
  'Fever / looks toxic', 'Wasting / cachexia', 'Respiratory distress', 'Altered consciousness / confusion',
];
const CHILD_GENERAL = ['Not growing well (below the centile)', 'Developmental delay', 'Dysmorphic features (? syndrome)'];
export const SYSTEMS = [
  'Cardiovascular', 'Respiratory', 'Abdomen / gastrointestinal', 'Genitourinary / renal', 'Neurological', 'Musculoskeletal',
  'Skin elsewhere', 'Eyes / ENT / mouth', 'Endocrine / metabolic', 'Blood / bleeding / clotting', 'Mental health',
];
export const PMH = [
  'None', 'Hypertension', 'Diabetes', 'Sickle cell disease', 'HIV', 'Hepatitis B / C', 'Tuberculosis (current or past)', 'Asthma / COPD',
  'Heart disease', 'Kidney disease', 'Liver disease', 'Epilepsy', 'Cancer (past or current)', 'Previous surgery', 'Previous blood transfusion', 'Other',
];
export const DD_STATUS = ['Excluded', 'Still possible — work up', 'Confirmed', 'Not assessed'];
export const BUNDLE_STATUS = ['Done', 'Ordered / started today', 'Not needed', 'Not yet'];

const list = (a: Answers, s: string, q: string): string[] => (Array.isArray(ans(a, s, q)) ? ans(a, s, q) : []);
const abnormal = (xs: string[]) => xs.filter(x => !x.startsWith('None'));

export function completeSection(def: ConditionReviewDef, age: AgeProfile): TemplateSection {
  const dds = def.differentials?.(age) ?? [];
  return {
    id: COMPLETE, title: 'Complete assessment — nothing missed',
    subtitle: 'Tap "normal" first, then tick only what is abnormal. Mark each differential so none is missed.',
    questions: [
      multi('general', 'General examination — abnormal findings', [GENERAL_ALL_NORMAL, ...GENERAL_FINDINGS, ...(age.minor ? CHILD_GENERAL : [])],
        { required: true, redFlags: ['Fever / looks toxic', 'Respiratory distress', 'Altered consciousness / confusion', 'Cyanosis'] }),
      multi('systems', 'Systems review — any system with symptoms or signs', [SYSTEMS_ALL_NORMAL, ...SYSTEMS], { required: true }),
      note('systems_detail', 'Abnormal findings in those systems', { hint: 'What, since when, and what you found on examination.' }),
      multi('pmh', 'Past medical history', PMH, { required: true }),
      sel('previous', 'This problem before', ['First episode', 'Recurrence — treated before', 'Referred after treatment elsewhere', 'Long-standing — never treated'], { required: true }),
      note('previous_tx', 'Treatment so far (where, what, response — including traditional / herbal)'),
      ...dds.map(d => sel(`dd_${d.id}`, `Differential: ${d.label}`, DD_STATUS, {
        required: !!d.mustExclude,
        hint: `Think of it when: ${d.clue}. Settle it with: ${d.test}.`,
      })),
    ],
  };
}

export function bundleSection(def: ConditionReviewDef, age: AgeProfile): TemplateSection | null {
  const items = def.bundle?.(age) ?? [];
  if (!items.length) return null;
  return {
    id: BUNDLE, title: 'Treatment checklist — nothing missed',
    subtitle: 'The steps most often forgotten for this condition. Mark each one; "Not yet" stays as an alert.',
    questions: items.map(b => sel(b.id, b.label, BUNDLE_STATUS, { hint: b.why, required: true })),
  };
}

/** Differentials still open, or must-exclude ones not yet assessed. */
export function openDifferentials(def: ConditionReviewDef, age: AgeProfile, a: Answers): Differential[] {
  return (def.differentials?.(age) ?? []).filter(d => {
    const v = ans(a, COMPLETE, `dd_${d.id}`);
    return v === 'Still possible — work up' || (d.mustExclude && (!v || v === 'Not assessed'));
  });
}

/** Checklist items that apply to this patient and are not yet done. */
export function missedTreatments(def: ConditionReviewDef, age: AgeProfile, a: Answers): BundleItem[] {
  return (def.bundle?.(age) ?? []).filter(b => (b.when ? safe(() => b.when!(a)) : true) && [undefined, null, '', 'Not yet'].includes(ans(a, BUNDLE, b.id)));
}
const safe = (f: () => boolean) => { try { return f(); } catch { return false; } };

export function completeFlags(def: ConditionReviewDef, age: AgeProfile): FlagRule[] {
  const dds = def.differentials?.(age) ?? [];
  const items = def.bundle?.(age) ?? [];
  return [
    { severity: 'warning', text: 'General examination not documented — examine the whole patient, not only the lesion', when: (a) => !list(a, COMPLETE, 'general').length },
    { severity: 'warning', text: 'Abnormal systems review — examine those systems and document the findings (they may change the diagnosis or the plan)',
      when: (a) => abnormal(list(a, COMPLETE, 'systems')).length > 0 && !String(ans(a, COMPLETE, 'systems_detail') || '').trim() },
    ...dds.map((d): FlagRule => ({
      severity: d.mustExclude ? 'urgent' : 'warning',
      text: `Not yet excluded: ${d.label} — ${d.test}`,
      when: (a) => { const v = ans(a, COMPLETE, `dd_${d.id}`); return v === 'Still possible — work up' || (!!d.mustExclude && v === 'Not assessed'); },
    })),
    ...items.map((b): FlagRule => ({
      severity: b.urgent ? 'urgent' : 'warning',
      text: `Not yet done: ${b.label}${b.why ? ` (${b.why})` : ''}`,
      when: (a) => ans(a, BUNDLE, b.id) === 'Not yet' && (b.when ? safe(() => b.when!(a)) : true),
    })),
  ];
}

export function completePlan(def: ConditionReviewDef, age: AgeProfile): PlanRule[] {
  const dds = def.differentials?.(age) ?? [];
  return [
    ...dds.map((d): PlanRule => ({
      domain: 'Investigations', kind: 'investigation', priority: d.mustExclude ? 'urgent' : 'routine',
      text: `${d.test} — to exclude ${d.label.toLowerCase()}`, why: 'Differential still open',
      ...(d.referrals ? { referrals: d.referrals } : {}),
      when: (a) => ans(a, COMPLETE, `dd_${d.id}`) === 'Still possible — work up',
    })),
    { domain: 'Comorbidity and metabolic optimisation', text: (a) => `Abnormal systems (${abnormal(list(a, COMPLETE, 'systems')).join(', ').toLowerCase()}): examine, investigate and refer as needed`,
      when: (a) => abnormal(list(a, COMPLETE, 'systems')).length > 0 },
    { domain: 'Comorbidity and metabolic optimisation', text: (a) => `General examination findings to act on: ${abnormal(list(a, COMPLETE, 'general')).join(', ').toLowerCase()}`,
      when: (a) => abnormal(list(a, COMPLETE, 'general')).length > 0 },
  ];
}

/** One line for the summary: the screen, the differentials and the checklist. */
export function completeFindings(def: ConditionReviewDef, age: AgeProfile, a: Answers): string[] {
  const out: string[] = [];
  const g = abnormal(list(a, COMPLETE, 'general')), sys = abnormal(list(a, COMPLETE, 'systems'));
  if (list(a, COMPLETE, 'general').length) out.push(`General examination: ${g.length ? g.join(', ').toLowerCase() : 'normal'}`);
  if (list(a, COMPLETE, 'systems').length) out.push(`Systems review: ${sys.length ? sys.join(', ').toLowerCase() : 'no abnormality'}`);
  const pmh = list(a, COMPLETE, 'pmh').filter(x => x !== 'None');
  if (pmh.length) out.push(`Past history: ${pmh.join(', ')}`);
  const dds = def.differentials?.(age) ?? [];
  const by = (s: string) => dds.filter(d => ans(a, COMPLETE, `dd_${d.id}`) === s).map(d => d.label);
  if (by('Excluded').length) out.push(`Excluded: ${by('Excluded').join('; ')}`);
  if (by('Confirmed').length) out.push(`Also confirmed: ${by('Confirmed').join('; ')}`);
  return out;
}
