/**
 * Pure adapters from the app's own reference data to the briefing builder:
 * drug facts come from the BNF drug database only, and wound healing figures
 * from the wound monitor's own calculation (no new clinical text).
 */
import { BNF_DRUG_DATABASE, type BNFDrug } from '../../data/bnfDrugDatabase';
import { computeHealingAnalytics, type WoundAssessment } from '../woundMonitorService';
import type { BDrugFacts, BWoundAssessment, BWoundHealing } from './data';

const norm = (s: string) => s.toLowerCase().replace(/\(.*?\)/g, ' ').replace(/[^a-z0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim();

/** The database entry a prescribed name refers to: generic name or brand, matched on whole words. */
export function findDrug(prescribed: string): BNFDrug | null {
  const p = norm(prescribed);
  if (!p) return null;
  const words = p.split(' ');
  let best: BNFDrug | null = null;
  let bestLen = 0;
  for (const d of BNF_DRUG_DATABASE) {
    for (const cand of [d.genericName, ...d.brandNames].map(norm)) {
      if (!cand) continue;
      const first = cand.split(' ')[0];
      // "Ceftriaxone 1g IV" matches "Ceftriaxone"; "Co-amoxiclav" matches its brand.
      const hit = p === cand || p.startsWith(`${cand} `) || (first.length >= 5 && words[0] === first);
      if (hit && cand.length > bestLen) { best = d; bestLen = cand.length; }
    }
  }
  return best;
}

export function drugFacts(prescribed: string): BDrugFacts | null {
  const d = findDrug(prescribed);
  if (!d) return null;
  return {
    name: d.genericName,
    category: [d.category, d.subcategory].filter(Boolean).join(' — '),
    cautions: [...d.precautions, ...d.contraindications.map((c) => `Avoid: ${c}`)],
    commonSideEffects: d.sideEffects.common,
    monitoring: d.monitoringRequired ?? [],
  };
}

export function woundHealing(assessments: BWoundAssessment[]): BWoundHealing | null {
  if (!assessments.length) return null;
  const a = computeHealingAnalytics(assessments.map((x) => ({
    ...x, area_cm2: x.area_cm2 == null || x.area_cm2 === '' ? null : Number(x.area_cm2),
  })) as unknown as WoundAssessment[]);
  return {
    status: a.status,
    percentAreaReduction: a.assessmentCount >= 2 && Number.isFinite(a.percentAreaReduction) ? a.percentAreaReduction : null,
    velocityCm2PerWeek: a.assessmentCount >= 2 && Number.isFinite(a.velocityCm2PerWeek) ? a.velocityCm2PerWeek : null,
    projectedDaysToClosure: a.projectedDaysToClosure,
  };
}
