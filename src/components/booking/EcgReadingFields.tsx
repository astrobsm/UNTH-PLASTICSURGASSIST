/**
 * The clinician's own reading of the pre-op ECG. There is no automatic ECG
 * reader: a placeholder used to write the same "normal" text for every image,
 * so text saved by it is shown struck through under a red warning and is never
 * offered as a real reading. Typing in a box replaces the placeholder.
 */
import { AlertTriangle } from 'lucide-react';
import { isPlaceholderEcgReading, PLACEHOLDER_ECG_WARNING } from '../../utils/ecgPlaceholder';

interface Props {
  interpretation?: string;
  recommendations?: string;
  onChange: (partial: { ecg_interpretation?: string; ecg_recommendations?: string }) => void;
}

export default function EcgReadingFields({ interpretation, recommendations, onChange }: Props) {
  const fakeInterp = isPlaceholderEcgReading(interpretation);
  const fakeRec = isPlaceholderEcgReading(recommendations);
  const anyFake = fakeInterp || fakeRec;

  return (
    <div className="space-y-3">
      {anyFake && (
        <div role="alert" className="bg-red-50 border border-red-300 rounded-lg p-3 space-y-2">
          <p className="text-sm font-semibold text-red-800 flex items-start gap-2">
            <AlertTriangle size={16} className="mt-0.5 shrink-0" />
            {PLACEHOLDER_ECG_WARNING}
          </p>
          {fakeInterp && (
            <p className="text-xs text-red-700">
              Placeholder reading (not valid): <s data-testid="ecg-placeholder-interpretation">{interpretation}</s>
            </p>
          )}
          {fakeRec && (
            <p className="text-xs text-red-700">
              Placeholder recommendation (not valid): <s data-testid="ecg-placeholder-recommendation">{recommendations}</s>
            </p>
          )}
          <button
            type="button"
            onClick={() => onChange({
              ...(fakeInterp ? { ecg_interpretation: '' } : {}),
              ...(fakeRec ? { ecg_recommendations: '' } : {}),
            })}
            className="text-xs px-2 py-1 border border-red-400 text-red-700 rounded hover:bg-red-100"
          >
            Clear placeholder text
          </button>
        </div>
      )}

      <label className="block">
        <span className="text-sm font-medium text-gray-700">Your reading of the ECG (rate, rhythm, intervals, ST/T changes)</span>
        <textarea
          value={fakeInterp ? '' : (interpretation ?? '')}
          onChange={(e) => onChange({ ecg_interpretation: e.target.value })}
          rows={3}
          placeholder="e.g. rate, rhythm, axis, PR / QRS / QTc, ST/T changes, other findings"
          className="mt-1 w-full border rounded-lg px-3 py-2 text-sm"
        />
      </label>

      <label className="block">
        <span className="text-sm font-medium text-gray-700">Your recommendation (fitness for surgery, further cardiac work-up)</span>
        <textarea
          value={fakeRec ? '' : (recommendations ?? '')}
          onChange={(e) => onChange({ ecg_recommendations: e.target.value })}
          rows={2}
          className="mt-1 w-full border rounded-lg px-3 py-2 text-sm"
        />
      </label>
      <p className="text-xs text-gray-500">The app does not read ECGs. Record what you or the cardiologist read, then press Save.</p>
    </div>
  );
}
