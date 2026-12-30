/**
 * Antimicrobial combination check for a patient's medicine list.
 *
 * Warnings only — never blocking: the prescriber can always proceed.
 *
 * Two sources, no duplicated rules:
 *   1. the app's pairwise class rules (critical/medications.ts
 *      pairInteractions), for every pair in which at least one drug is an
 *      antimicrobial: redundant anaerobic cover, two beta-lactams, two
 *      anti-MRSA agents, aminoglycoside + vancomycin / loop diuretic, QT
 *      stacking, linezolid + SSRI / SNRI / MAOI, metronidazole or
 *      co-trimoxazole + warfarin, rifampicin as an enzyme inducer…;
 *   2. rules that need the whole list or the patient's age, below:
 *      rifampicin as the only antibacterial, ceftriaxone with IV calcium in a
 *      neonate, a fluoroquinolone under 18 and a tetracycline under 12.
 *
 * Pregnancy is checked by the prescribing safety screen (safety.ts), not here.
 */
import { classesOf, pairInteractions } from '../critical/medications';
import type { CcInteraction } from '../critical/types';

export type AntimicrobialSeverity = CcInteraction['severity'];

export interface AntimicrobialWarning {
  /** The medicines involved, as written. */
  drugs: string[];
  severity: AntimicrobialSeverity;
  reason: string;
  advice: string;
}

export interface AntimicrobialContext {
  /** Age in years (fractions allowed); unknown → the age rules are skipped. */
  ageYears?: number | null;
}

const RANK: Record<AntimicrobialSeverity, number> = { contraindicated: 0, major: 1, moderate: 2, minor: 3 };
const NEONATE_YEARS = 28 / 365.25;

const cls = (name: string) => classesOf({ name, class: '' });
/** Antibacterials that make rifampicin part of a combination (anti-TB partners included). */
const isOtherAntibacterial = (name: string) => {
  const c = cls(name);
  if (c.has('rifampicin')) return /isoniazid|rifinah|rimstar|rhze|rhz|\bhrze\b/i.test(name); // fixed-dose TB combinations
  return c.has('antimicrobial') && !/fluconazole|itraconazole|voriconazole|ketoconazole|posaconazole|amphotericin|aciclovir|valaciclovir|artesunate|artemether|quinine/i.test(name)
    || /isoniazid|ethambutol|pyrazinamide|clofazimine|dapsone/i.test(name);
};
const sameDrug = (a: string, b: string) => a.trim().toLowerCase().split(/[\s(]/)[0] === b.trim().toLowerCase().split(/[\s(]/)[0];

export function checkAntimicrobialCombinations(medications: string[], ctx: AntimicrobialContext = {}): AntimicrobialWarning[] {
  const meds = [...new Set(medications.map((m) => String(m || '').trim()).filter(Boolean))];
  const out: AntimicrobialWarning[] = [];
  const amr = meds.filter((m) => cls(m).has('antimicrobial'));
  if (!amr.length) return out;

  // 1. Pairwise class rules, where an antimicrobial is involved.
  for (let i = 0; i < meds.length; i++) {
    for (let j = i + 1; j < meds.length; j++) {
      const a = meds[i], b = meds[j];
      if (sameDrug(a, b)) continue;
      if (!cls(a).has('antimicrobial') && !cls(b).has('antimicrobial')) continue;
      for (const h of pairInteractions({ name: a }, { name: b }, { reportDuplicate: false })) {
        if (h.source !== 'class rules') continue;
        out.push({ drugs: [a, b], severity: h.severity, reason: h.mechanism, advice: h.management });
      }
    }
  }

  // 2a. Rifampicin as the only antibacterial: resistance emerges within days.
  const rif = meds.filter((m) => cls(m).has('rifampicin'));
  if (rif.length && !meds.some((m) => !rif.includes(m) && isOtherAntibacterial(m)) && !rif.some(isOtherAntibacterial)) {
    out.push({ drugs: rif, severity: 'major', reason: 'Rifampicin is the only antibacterial — resistance emerges rapidly when it is used alone (Staph. aureus, TB)', advice: 'Always give rifampicin with another active antibacterial (e.g. clindamycin, a fluoroquinolone, or the TB regimen); check its many interactions (warfarin, hormonal contraception, antiretrovirals, azoles)' });
  }

  const age = ctx.ageYears;
  if (age != null && Number.isFinite(age) && age >= 0) {
    // 2b. Ceftriaxone + calcium-containing IV fluid in a neonate.
    // Ages are often stored as whole years: 0 means "under 1", which may be a neonate.
    const neonate = age > 0 && age < NEONATE_YEARS;
    if (neonate || age === 0) {
      const cef = meds.filter((m) => /ceftriaxone|rocephin/i.test(m));
      const ca = meds.filter((m) => cls(m).has('calcium_iv'));
      if (cef.length && ca.length) out.push({ drugs: [...cef, ...ca], severity: neonate ? 'contraindicated' : 'major', reason: `Ceftriaxone with calcium-containing IV fluid ${neonate ? 'in a neonate' : 'in an infant under 1 year (contraindicated if under 28 days old)'} — fatal ceftriaxone-calcium precipitates in the lungs and kidneys`, advice: 'Do not give ceftriaxone to a neonate who needs IV calcium (including Hartmann’s / Ringer’s lactate or parenteral nutrition), even through separate lines; use cefotaxime. Ceftriaxone is also contraindicated in jaundiced or premature neonates (BNFc)' });
    }
    // 2c. Fluoroquinolone under 18.
    if (age < 18) {
      const fq = meds.filter((m) => cls(m).has('fluoroquinolone'));
      if (fq.length) out.push({ drugs: fq, severity: 'moderate', reason: 'Fluoroquinolone in a child or adolescent — arthropathy and tendon damage', advice: 'BNFc: use only when the benefit outweighs the risk (e.g. Pseudomonas, no suitable alternative); weight-based dose' });
    }
    // 2d. Tetracycline under 12 (BNF / BNFc); under 8 the tooth risk is greatest.
    if (age < 12) {
      const tc = meds.filter((m) => cls(m).has('tetracycline'));
      if (tc.length) out.push({ drugs: tc, severity: age < 8 ? 'major' : 'moderate', reason: `Tetracycline in a child under ${age < 8 ? 8 : 12} — permanent tooth staining and enamel hypoplasia, deposition in growing bone`, advice: 'BNFc: not under 12 years; choose an alternative (short doxycycline courses only on specialist advice, e.g. rickettsial infection)' });
    }
  }

  const seen = new Set<string>();
  return out
    .filter((w) => { const k = `${[...w.drugs].sort().join('|')}::${w.reason}`; if (seen.has(k)) return false; seen.add(k); return true; })
    .sort((p, q) => RANK[p.severity] - RANK[q.severity]);
}
