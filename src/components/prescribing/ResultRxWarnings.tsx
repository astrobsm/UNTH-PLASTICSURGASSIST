/**
 * Result warnings on the medicines being prescribed (results-aware
 * prescribing, ported from CAREBRIDGE #298): red or amber with the result,
 * its date and how old it is. The prescriber holds, changes the dose, or
 * continues with a one-line reason, which is saved with the prescription.
 * Information notes (no recent creatinine) need no reason. Never a refusal.
 */
import React from 'react';
import { FlaskConical } from 'lucide-react';
import { MIN_REASON, RESULTS_RULES_CONFIRMED_FROM_CAREBRIDGE, RESULTS_RULES_LABEL, flagAgeText, needsReason, type ResultFlag } from '../../clinical/prescribing/resultRules';

const tone = (f: ResultFlag) =>
  f.severity === 'info' ? 'border-gray-200 bg-gray-50 text-gray-700'
    : f.severity === 'caution' ? 'border-amber-300 bg-amber-50 text-amber-900' : 'border-red-300 bg-red-50 text-red-900';

interface Props {
  flags: ResultFlag[];
  reasons: Record<string, string>;
  onReason: (id: string, reason: string) => void;
  loading?: boolean;
}

export const ResultRxWarnings: React.FC<Props> = ({ flags, reasons, onReason, loading }) => {
  if (loading) return <p className="mt-2 text-[11px] text-gray-500" data-testid="rx-results-loading">Checking the latest results…</p>;
  if (!flags.length) return null;
  return (
    <div className="mt-3" aria-label="Results check" data-testid="rx-result-warnings">
      <p className="flex flex-wrap items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-gray-800">
        <FlaskConical className="h-3.5 w-3.5" /> Latest results — warnings, you may continue with a reason
      </p>
      {RESULTS_RULES_CONFIRMED_FROM_CAREBRIDGE && (
        <p className="mt-0.5 text-[10px] text-amber-800" data-testid="rx-results-rules-label">{RESULTS_RULES_LABEL}</p>
      )}
      <ul className="mt-1 space-y-2">
        {flags.map((f) => {
          const age = flagAgeText(f);
          const why = reasons[f.id] || '';
          return (
            <li key={f.id} className={`rounded-lg border p-2.5 text-sm ${tone(f)}`} data-testid={`rx-result-${f.severity}`}>
              <p>
                <span className="mr-1.5 rounded bg-white/70 px-1.5 text-[11px] uppercase">{f.severity === 'info' ? 'note' : f.severity === 'major' ? 'warning' : 'caution'}</span>
                {f.message}
                {age && <span className="ml-1 text-[11px] opacity-80">({age})</span>}
              </p>
              {f.action && <p className="mt-0.5 text-xs">{f.action}</p>}
              {needsReason(f) && (
                <input className="mt-1.5 w-full rounded border px-2 py-1 text-sm text-gray-900" maxLength={300}
                  aria-label={`Reason to continue ${f.medication}`} data-testid="rx-result-reason"
                  placeholder={`Hold it or change the dose — or give the reason to continue (at least ${MIN_REASON} characters; saved with the prescription)`}
                  value={why} onChange={(e) => onReason(f.id, e.target.value)} />
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default ResultRxWarnings;
