/**
 * Classify a wound: acute or chronic first, then the type — and the list of
 * types follows the first choice. The one picker every wound module uses.
 *
 * The stored value is just the type (e.g. "Crush injury", "Sickle cell ulcer");
 * acute/chronic is read back from it with chronicityOf(). A type typed under
 * "Other" is stored as "Acute wound — …" / "Chronic wound — …" so it can still
 * be counted. Legacy names ("Pressure Ulcer", "surgical") open on their new
 * equivalent.
 */
import React from 'react';
import { TaxonomySelect } from './TaxonomySelect';
import {
  CHRONICITY_HINT, CHRONICITY_LABEL, WOUND_TYPES_BY_CHRONICITY,
  canonicalWoundType, chronicityOf, encodeOtherWoundType, isListed, otherWoundTypeText,
  type WoundChronicity,
} from '../../data/woundTaxonomy';

interface Props {
  value: string;
  onChange: (value: string, chronicity: WoundChronicity | null) => void;
  required?: boolean;
  /** Which list to open on when the value does not say (e.g. a form's own acute/chronic field). */
  defaultChronicity?: WoundChronicity | null;
  /** Used to label the controls; defaults to "Wound". */
  idPrefix?: string;
  className?: string;
}

export function WoundClassificationSelect({ value, onChange, required, defaultChronicity, idPrefix = 'wound', className = '' }: Props) {
  const derived = chronicityOf(value);
  const [chronicity, setChronicity] = React.useState<WoundChronicity | null>(derived ?? defaultChronicity ?? null);

  // A different record loaded: follow its class.
  React.useEffect(() => {
    if (derived) setChronicity(derived);
  }, [derived]);

  const groups = chronicity ? WOUND_TYPES_BY_CHRONICITY[chronicity] : [];
  const canonical = canonicalWoundType(value);
  const shown = chronicity && isListed(groups, canonical) ? canonical : otherWoundTypeText(value);

  const choose = (c: WoundChronicity) => {
    if (c === chronicity) return;
    setChronicity(c);
    // Always report the class, so fields that follow it (the cause list) can
    // change before a type is picked. A type from the other class is cleared.
    onChange(value && chronicityOf(value) === c ? value : '', c);
  };

  return (
    <div className={className}>
      <div role="radiogroup" aria-label="Acute or chronic" className="grid grid-cols-2 gap-2">
        {(['acute', 'chronic'] as const).map((c) => {
          const on = chronicity === c;
          return (
            <button
              key={c}
              type="button"
              role="radio"
              aria-checked={on}
              onClick={() => choose(c)}
              className={`rounded-lg border px-3 py-2 text-sm font-medium transition-colors ${
                on
                  ? c === 'acute'
                    ? 'border-sky-600 bg-sky-50 text-sky-800 ring-1 ring-sky-600'
                    : 'border-amber-600 bg-amber-50 text-amber-800 ring-1 ring-amber-600'
                  : 'border-gray-300 bg-white text-gray-700 hover:bg-gray-50'
              }`}
            >
              {CHRONICITY_LABEL[c]} wound
            </button>
          );
        })}
      </div>
      {chronicity ? (
        <>
          <p className="mt-1.5 text-xs text-gray-500">{CHRONICITY_HINT[chronicity]}</p>
          <TaxonomySelect
            key={chronicity}
            id={`${idPrefix}-type`}
            className="mt-2"
            groups={groups}
            value={shown}
            required={required}
            onChange={(v) => {
              const listed = isListed(groups, v);
              onChange(listed ? v : encodeOtherWoundType(chronicity, v), chronicity);
            }}
            placeholder={chronicity === 'acute' ? 'Select the acute wound type…' : 'Select the chronic wound type…'}
            otherPlaceholder="Describe the wound type"
          />
        </>
      ) : (
        <p className="mt-1.5 text-xs text-gray-500">Choose acute or chronic first; the wound types follow from it.</p>
      )}
    </div>
  );
}

export default WoundClassificationSelect;
