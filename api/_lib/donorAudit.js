// Donor site unit audit (owner's brief, section 9, Phase 5): donor sites per
// month, % healed by day 21, % with a breakdown, and the final causes found.
// PURE: the caller loads the rows; nothing here reads or writes the database.
// No names: sites are counted, never listed.
import { donorSiteCycles, DONOR_SITE_THRESHOLDS } from './graftAnalysis.js';

const pct = (n, d) => (d > 0 ? Math.round((n / d) * 1000) / 10 : null);

/** The cause a signed review recorded, in plain words, or null when none was found yet. */
export function causeFromReview(r) {
  if (!r) return null;
  const histo = String(r.histology || '');
  if (histo && !/^(Not done|Awaiting)/.test(histo)) return `Histology: ${histo}`;
  if (/^Positive/.test(String(r.dif || ''))) return 'Immune blistering disease (immunofluorescence positive)';
  if (/^Positive/.test(String(r.patch || ''))) return 'Contact dermatitis (patch test positive)';
  return null;
}

/**
 * sites: [{ siteId, operationDate: 'YYYY-MM-DD', baselineAreaCm2, points: [...donorSiteCycles points] }]
 * reviews: [{ siteId, date, histology, dif, patch }] — signed donor site reviews
 * months: ['YYYY-MM', ...] in order
 */
export function buildDonorAudit({ sites = [], reviews = [], months = [] }) {
  const T = DONOR_SITE_THRESHOLDS;
  const day21 = T.expectedHealingDay.value;
  const row = () => ({ sites: 0, measured: 0, healedByDay21: 0, withBreakdown: 0, cycling: 0 });
  const byMonth = new Map(months.map((m) => [m, row()]));
  const total = row();
  const causes = new Map();

  const latestReview = new Map();
  for (const r of reviews) {
    const k = String(r.siteId);
    const prev = latestReview.get(k);
    if (!prev || String(r.date) >= String(prev.date)) latestReview.set(k, r);
  }

  for (const s of sites) {
    const month = String(s.operationDate || '').slice(0, 7);
    const m = byMonth.get(month);
    if (!m) continue;
    const c = donorSiteCycles(s.points || [], { baselineAreaCm2: s.baselineAreaCm2 ?? null });
    const measured = (c.points || []).some((p) => p.openPct != null || p.clinicianClosed || p.clinicianBreakdown);
    const first = c.cycles[0];
    const healed21 = !!(first && first.closedDay != null && first.closedDay <= day21);
    for (const r of [m, total]) {
      r.sites += 1;
      if (measured) r.measured += 1;
      if (healed21) r.healedByDay21 += 1;
      if (c.breakdownCount > 0) r.withBreakdown += 1;
      if (c.breakdownCount >= T.cyclingBreakdowns.value) r.cycling += 1;
    }
    // Causes: for the sites that did not heal as expected (broke down, or not closed by day 21).
    if (measured && (c.breakdownCount > 0 || !healed21)) {
      const cause = causeFromReview(latestReview.get(String(s.siteId))) || 'No cause recorded yet';
      causes.set(cause, (causes.get(cause) || 0) + 1);
    }
  }

  const withRates = (r) => ({
    ...r,
    healedByDay21Pct: pct(r.healedByDay21, r.measured),
    withBreakdownPct: pct(r.withBreakdown, r.measured),
  });
  return {
    months: months.map((month) => ({ month, ...withRates(byMonth.get(month)) })),
    totals: withRates(total),
    causes: [...causes.entries()].map(([cause, n]) => ({ cause, n })).sort((a, b) => b.n - a.n || a.cause.localeCompare(b.cause)),
    definitions: {
      month: 'Month of the graft operation (the harvest).',
      measured: 'Sites with at least one measured photograph or a signed review finding; the percentages use this denominator.',
      healedByDay21: `First closure on or before day ${day21} (closed = ${T.closedPct.value}% or more closed, or the clinician confirmed closed).`,
      withBreakdown: `At least one breakdown after closure (open area above ${T.breakdownOpenPct.value}% of baseline, or a peel/blister recorded by the clinician).`,
      cycling: `${T.cyclingBreakdowns.value} or more breakdowns.`,
      causes: 'For measured sites that broke down or were not closed by day 21: the latest signed donor site review\'s histology, immunofluorescence or patch test result.',
    },
    draft: 'Draft thresholds (DONOR_SITE_THRESHOLDS): awaiting consultant approval.',
  };
}
