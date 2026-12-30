/**
 * The medicines a review builds — for EVERY templated review, not only the
 * condition reviews.
 *
 * The list lives in TemplateData.medications. Lines come from three places:
 *   - the quick packs (antibiotics, analgesia, DVT prophylaxis) the clinician
 *     ticks;
 *   - the unit's diabetic wound-healing pack, added automatically when the
 *     review records diabetes (owner's directive, 27 Dec 2026 — doses as the
 *     owner gave them);
 *   - medicines the reviewer types in.
 * Every field of every line is editable, and nothing is prescribed until the
 * reviewer sends the ticked lines to the prescription builder and saves.
 */
import { CONDITION_BY_ID } from '../conditions';
import { DFU_ID } from '../conditions/dfu';
import { packStateFor } from '../conditions/carePlan';
import { isMildPenicillinAllergy, mergeScreen, vteBandFromCaprini, type PackState } from '../prescribing/quickPacks';
import { SCD_ULCER_ID } from './scdUlcerReview';
import { ans, capriniOf } from './common';
import { healingFactors } from './holistic';
import type { Answers, ClinicalTemplate, ReviewMedication } from './types';

/** What the review records that changes the medicines. */
export interface ReviewFacts {
  diabetic: boolean;
  sickleCell: boolean;
  pregnant: boolean;
  /** Active bleeding or a bleeding risk recorded in the review. */
  bleeding: boolean;
  allergies: string;
  comorbidityText: string;
}

type Tpl = Pick<ClinicalTemplate, 'kind' | 'procedureId'>;

const asList = (v: unknown): string[] => (Array.isArray(v) ? v.map(String) : v == null || v === '' ? [] : [String(v)]);

export function reviewFacts(t: Tpl, a: Answers): ReviewFacts {
  const def = t.kind === 'condition_review' && t.procedureId ? CONDITION_BY_ID[t.procedureId] : undefined;
  const factors = healingFactors(a);
  const condText = def ? safe(() => def.comorbidityText(a), '') : '';
  const caprini = asList(ans(a, 'vte', 'caprini'));
  const preg = String(ans(a, 'patient', 'pregnancy') || '');
  const diabetic = /diabet/i.test(condText)
    || factors.some(f => /^Diabetes mellitus$|^Poor glycaemic control$/.test(f))
    || ans(a, 'wound_hx', 'aetiology') === 'Diabetic foot ulcer'
    || def?.id === DFU_ID;
  const sickleCell = t.procedureId === SCD_ULCER_ID || /sickle/i.test(condText) || factors.includes('Sickle cell disease');
  const pregnant = caprini.some(c => /^Pregnant/.test(c)) || preg === 'Pregnant';
  const bleeding = (def ? safe(() => def.bleedingRisk(a), false) : false) || ans(a, 'vte', 'bleeding_risk') === 'Yes — mechanical only';
  const allergies = def ? safe(() => def.allergies(a), '') : [...asList(ans(a, 'fitness', 'allergy')), String(ans(a, 'patient', 'allergies') || '')].filter(x => x && x !== 'None known').join(', ');
  const comorbidityText = [condText, diabetic ? 'diabetes' : '', sickleCell ? 'sickle cell' : '',
    factors.includes('Chronic kidney disease') ? 'CKD' : '', factors.includes('Liver disease') ? 'liver disease' : ''].filter(Boolean).join(' ');
  return { diabetic, sickleCell, pregnant, bleeding, allergies, comorbidityText };
}

function safe<T>(f: () => T, fallback: T): T { try { return f(); } catch { return fallback; } }

/** The quick packs' clinical state for any review (the condition's own when it is a condition review). */
export function packStateForReview(t: Tpl, a: Answers, ageYears: number | null): PackState {
  const def = t.kind === 'condition_review' && t.procedureId ? CONDITION_BY_ID[t.procedureId] : undefined;
  if (def) return packStateFor(def, a, ageYears);
  const f = reviewFacts(t, a);
  return {
    ageYears,
    screen: mergeScreen(null, f.allergies, f.comorbidityText),
    pain: 'mild',
    nilByMouth: false,
    infection: 'prophylaxis',
    vte: vteBandFromCaprini(capriniOf(a) ?? 0),
    bleedingRisk: f.bleeding,
    cancerSurgery: false,
    mildPenicillinAllergy: isMildPenicillinAllergy(f.allergies),
  };
}

// ── The unit's diabetic wound-healing pack ─────────────────────────────────

/** Owner's directive, 27 Dec 2026: every diabetic patient. Doses exactly as given. */
export const DIABETIC_PACK: (Omit<ReviewMedication, 'pack'> & { key: string; holdWhen?: (f: ReviewFacts) => string | null })[] = [
  { key: 'vit-a', name: 'Vitamin A', dosage: '10,000 IU (1 capsule)', route: 'oral', frequency: 'Daily', duration: '3 weeks', notes: 'Diabetic wound-healing pack',
    holdWhen: f => (f.pregnant ? 'Pregnancy: high-dose vitamin A is teratogenic — prescriber to decide' : null) },
  { key: 'vit-c', name: 'Vitamin C', dosage: '500 mg (1 tablet)', route: 'oral', frequency: 'Daily', duration: '3 weeks', notes: 'Diabetic wound-healing pack' },
  { key: 'astyfer', name: 'Astyfer', dosage: '1 capsule', route: 'oral', frequency: 'Daily', duration: '4 weeks', notes: 'Diabetic wound-healing pack',
    holdWhen: f => (f.sickleCell ? 'Sickle cell disease: Astyfer contains iron — not for SCD patients (unit note)' : null) },
  { key: 'pentoxifylline', name: 'Pentoxifylline', dosage: '400 mg (1 tablet)', route: 'oral', frequency: 'TDS', duration: '3 weeks', notes: 'Diabetic wound-healing pack',
    holdWhen: f => (f.bleeding ? 'Active bleeding / bleeding risk recorded: pentoxifylline is contraindicated in haemorrhage' : null) },
  { key: 'neurovite', name: 'Neurovite Forte', dosage: '1 tablet', route: 'oral', frequency: 'BD', duration: '3 weeks', notes: 'Diabetic wound-healing pack' },
];

const packId = (key: string) => `diabetic:${key}`;

/**
 * The medicine list with the diabetic pack kept in step with the answers:
 * added when diabetes is recorded (a line with a reason to hold it starts
 * unticked, with the reason shown), removed again if diabetes is taken off —
 * unless the reviewer has changed the line, which is then theirs. Returns the
 * same array when nothing changes.
 */
export function syncDiabeticPack(meds: ReviewMedication[], facts: ReviewFacts): ReviewMedication[] {
  let changed = false;
  const out = meds.slice();
  for (const p of DIABETIC_PACK) {
    const id = packId(p.key);
    const i = out.findIndex(m => m.id === id);
    const hold = p.holdWhen?.(facts) ?? null;
    if (!facts.diabetic) {
      if (i >= 0 && !out[i].edited) { out.splice(i, 1); changed = true; }
      continue;
    }
    const { key: _k, holdWhen: _h, ...line } = p;
    if (i < 0) {
      out.push({ ...line, id, pack: 'diabetic', include: !hold, ...(hold ? { hold } : {}) });
      changed = true;
    } else if (!out[i].edited && (out[i].hold ?? null) !== hold) {
      const { hold: _old, ...rest } = out[i];
      out[i] = { ...rest, include: !hold, ...(hold ? { hold } : {}) };
      changed = true;
    }
  }
  return changed ? out : meds;
}

/** Lines that will be prescribed: ticked ones (a line without the flag is ticked). */
export const includedMeds = (meds: ReviewMedication[] | undefined) => (meds || []).filter(m => m.include !== false);

export const medText = (m: Pick<ReviewMedication, 'name' | 'dosage' | 'route' | 'frequency' | 'duration'>) =>
  m.route === 'other' ? `${m.name} (${m.frequency.toLowerCase()})` : [m.name, m.dosage, m.route, m.frequency, m.duration && `for ${m.duration}`].filter(Boolean).join(' ').replace(/\s+/g, ' ');
