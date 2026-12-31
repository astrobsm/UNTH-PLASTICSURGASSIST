/**
 * Donor site review: the transparent differential (findings for, against,
 * missing, next test — no percentages, no single diagnosis), the tiered
 * investigations, the biopsy specimen checklist and the topical steroid
 * safety gate. Draft: awaiting consultant approval. Stacked cards, so it
 * reads at 360 px.
 */
import React from 'react';
import { donorTiers } from '../../../clinical/conditions/donorSite';
import { DONOR_BASIS_LEGEND, DONOR_DRAFT, LIMITS, SPECIMEN_CHECKLIST, STEROID_RISK, T } from '../../../clinical/donorSite/rules';

const List: React.FC<{ title: string; items: string[]; tone: string }> = ({ title, items, tone }) => items.length ? (
  <div><span className={`font-semibold ${tone}`}>{title}:</span> <span>{items.join('; ')}</span></div>
) : null;

export const DonorSitePanel: React.FC<{ answers: Record<string, Record<string, any>>; ageYears: number | null }> = ({ answers, ageYears }) => {
  const d = donorTiers(answers, ageYears);
  return (
    <div className="rounded-xl border border-indigo-200 bg-white p-3 space-y-3 text-xs text-gray-800 min-w-0" data-testid="donor-site-panel">
      <p className="text-[11px] text-amber-800 bg-amber-50 border border-amber-200 rounded px-2 py-1">{DONOR_DRAFT}. {DONOR_BASIS_LEGEND}.</p>

      {(d.urgent || d.biopsy.length > 0) && (
        <div className={`rounded-lg border p-2 space-y-1 ${d.urgent ? 'border-red-300 bg-red-50 text-red-900' : 'border-amber-300 bg-amber-50 text-amber-900'}`} data-testid="donor-biopsy-prompt">
          <p className="font-semibold">{d.urgent ? 'URGENT biopsy — exclude squamous cell carcinoma' : 'Biopsy due (tier 3)'}: {d.biopsy.join(', ')}</p>
          <ul className="list-disc pl-4 space-y-0.5">{SPECIMEN_CHECKLIST.map(s => <li key={s}>{s}</li>)}</ul>
          <p className="text-[11px]">Mark "Donor site biopsy" as Request in the last section to print the request form with this checklist.</p>
        </div>
      )}

      <div data-testid="donor-steroid-gate" className={`rounded-lg border p-2 ${!d.gate.indicated ? 'border-gray-200' : d.gate.allowed ? 'border-emerald-300 bg-emerald-50' : 'border-red-300 bg-red-50'}`}>
        <p className="font-semibold">Topical corticosteroid: {!d.gate.indicated ? 'not indicated by the pattern' : d.gate.allowed ? 'allowed — accept the line in the plan' : 'BLOCKED'}</p>
        {d.gate.indicated && !d.gate.allowed && <ul className="list-disc pl-4">{d.gate.blockers.map(b => <li key={b}>{b}</li>)}</ul>}
        {d.gate.indicated && <p className="text-[11px] text-gray-700">{STEROID_RISK}.</p>}
      </div>

      <div>
        <p className="font-semibold text-indigo-900 mb-1">Differential — findings for and against each cause (no percentages, no single diagnosis)</p>
        <div className="space-y-1.5" data-testid="donor-differential">
          {d.differential.map(r => (
            <div key={r.id} className={`rounded-lg border p-2 space-y-0.5 ${r.supporting.length ? 'border-indigo-300 bg-indigo-50/50' : 'border-gray-200'}`} data-testid={`donor-dd-${r.id}`}>
              <p className="font-semibold">{r.group} <span className="font-normal text-gray-500">{r.tag}</span></p>
              <p className="text-gray-600">{r.causes}</p>
              <List title="For" items={r.supporting} tone="text-indigo-800" />
              <List title="Against" items={r.against} tone="text-gray-700" />
              <List title="Missing" items={r.missing} tone="text-amber-800" />
              <p><span className="font-semibold">Next test:</span> {r.nextTest}</p>
              {r.caution && <p className="font-semibold text-red-700">{r.caution}</p>}
            </div>
          ))}
        </div>
      </div>

      <div data-testid="donor-tiers">
        <p className="font-semibold text-indigo-900">Investigations by tier [Judgement unless local policy says otherwise]</p>
        <p>Tier 1: {d.tier1.map(t => t.test).join('; ') || 'done'}</p>
        <p>Tier 2: {d.tier2.length ? d.tier2.map(t => t.test).join('; ') : `from day ${T.nonHealingDay.value} or any breakdown after closure`}</p>
        <p>Tier 3: {d.biopsy.length ? `biopsy now (${d.biopsy.join(', ')})` : `biopsy at ${T.biopsyOpenWeeks.value} weeks open, ${T.cyclingBreakdowns.value} breakdowns, or earlier for a blister, pustule, nodule or atypical edge`}</p>
      </div>

      {d.prevention.length > 0 && <p data-testid="donor-prevention"><span className="font-semibold">Flag for the next harvest:</span> {d.prevention.join(', ')} [Judgement]</p>}

      <div className="text-[11px] text-gray-600">
        <p className="font-semibold">Limits</p>
        <ul className="list-disc pl-4">{LIMITS.map(l => <li key={l}>{l}</li>)}</ul>
        <p>The treatment ladder lines in the plan start unticked: accept, edit or reject each one.</p>
      </div>
    </div>
  );
};

export default DonorSitePanel;
