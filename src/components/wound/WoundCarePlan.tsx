/**
 * The care plan for the latest assessment, on the monitor screen. Built by the
 * same rules as the Dressing protocol PDF (dressingProtocol), so the screen and
 * the PDF never disagree. Foreign body and exposed bone come first: they change
 * what happens beyond the dressing. Suggestions for the clinician to confirm.
 */
import React from 'react';
import { AlertTriangle, ClipboardList } from 'lucide-react';
import { dressingProtocol } from '../../services/woundDressingProtocol';
import type { WoundAssessment } from '../../services/woundMonitorService';

const List: React.FC<{ items: string[] }> = ({ items }) => (
  <ul className="list-disc pl-4 space-y-0.5">{items.map((t, i) => <li key={i}>{t}</li>)}</ul>
);

const Finding: React.FC<{ testId: string; title: string; tone: string; items: string[] }> = ({ testId, title, tone, items }) => (
  <div data-testid={testId} className={`rounded-lg border p-2 text-xs ${tone}`}>
    <div className="font-semibold flex items-center gap-1.5 mb-1"><AlertTriangle className="w-3.5 h-3.5" /> {title}</div>
    <List items={items} />
  </div>
);

export const WoundCarePlan: React.FC<{ latest: Partial<WoundAssessment> }> = ({ latest }) => {
  const p = dressingProtocol(latest);
  const pct = (v: number | null) => (v != null ? ` (${Math.round(v)}% of the wound bed)` : '');
  return (
    <div className="bg-white rounded-xl border p-4 space-y-3" data-testid="wound-care-plan">
      <h3 className="text-sm font-semibold text-gray-700 flex items-center gap-2">
        <ClipboardList className="w-4 h-4 text-teal-600" /> Care plan from the latest assessment
      </h3>
      {p.foreignBody.present && (
        <Finding testId="plan-foreign-body" tone="bg-violet-50 border-violet-200 text-violet-900"
          title={`Foreign body${pct(p.foreignBody.pct)}`}
          items={[...p.foreignBody.dressing, ...p.foreignBody.actions]} />
      )}
      {p.exposedBone.present && (
        <Finding testId="plan-exposed-bone" tone="bg-stone-50 border-stone-300 text-stone-900"
          title={`Exposed bone${pct(p.exposedBone.pct)}`}
          items={[...p.exposedBone.dressing, ...p.exposedBone.actions]} />
      )}
      {p.infection.suspected && (
        <Finding testId="plan-infection" tone="bg-red-50 border-red-200 text-red-900"
          title="Infection suspected" items={p.infection.actions} />
      )}
      <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-xs text-gray-700">
        <div><dt className="text-gray-500">Phase</dt><dd>{p.phaseLabel} — {p.aim}</dd></div>
        <div><dt className="text-gray-500">Frequency</dt><dd>{p.frequency}</dd></div>
        <div><dt className="text-gray-500">Cleansing</dt><dd>{p.cleansing}</dd></div>
        <div><dt className="text-gray-500">Secondary dressing</dt><dd>{p.secondary}</dd></div>
        <div className="sm:col-span-2"><dt className="text-gray-500">Primary dressing</dt><dd><List items={p.primary} /></dd></div>
        {p.odour.length > 0 && <div className="sm:col-span-2"><dt className="text-gray-500">Malodour</dt><dd><List items={p.odour} /></dd></div>}
        {p.cautions.length > 0 && <div className="sm:col-span-2"><dt className="text-gray-500">Cautions</dt><dd><List items={p.cautions} /></dd></div>}
      </dl>
      <p className="text-[11px] text-gray-400">Suggestions from the latest assessment, for the clinician to confirm against the patient. The Dressing protocol PDF has the same plan.</p>
    </div>
  );
};

export default WoundCarePlan;
