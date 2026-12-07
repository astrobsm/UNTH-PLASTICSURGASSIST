/**
 * Date of birth — or, when the patient does not know it, their age, from which
 * an estimated date of birth is recorded (and marked as estimated).
 */
import React from 'react';
import { ageFrom, ageLabel, estimatedDobFromAge } from '../utils/estimatedDob';

interface Props {
  dob: string;
  estimated: boolean;
  onChange: (dob: string, estimated: boolean) => void;
  required?: boolean;
  inputClassName?: string;
}

export function DobOrAgeInput({ dob, estimated, onChange, required, inputClassName = 'w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-green-500' }: Props) {
  const [mode, setMode] = React.useState<'dob' | 'age'>(estimated ? 'age' : 'dob');
  const start = estimated ? ageFrom(dob) : null;
  const [years, setYears] = React.useState<string>(start ? String(start.years) : '');
  const [months, setMonths] = React.useState<string>(start && start.months ? String(start.months) : '');

  React.useEffect(() => { if (estimated) setMode('age'); }, [estimated]);

  const fromAge = (y: string, m: string) => {
    setYears(y);
    setMonths(m);
    onChange(estimatedDobFromAge(y === '' ? null : Number(y), m === '' ? 0 : Number(m)) || '', true);
  };

  return (
    <div>
      <div role="radiogroup" aria-label="Date of birth or age" className="mb-2 inline-flex rounded-md border border-gray-300 overflow-hidden text-xs">
        {([['dob', 'Date of birth'], ['age', 'Age (date of birth not known)']] as const).map(([k, label]) => (
          <button key={k} type="button" role="radio" aria-checked={mode === k}
            onClick={() => {
              if (k === mode) return;
              setMode(k);
              if (k === 'dob') onChange('', false);
              else fromAge(years, months);
            }}
            className={`px-3 py-1.5 font-medium ${mode === k ? 'bg-green-600 text-white' : 'bg-white text-gray-700 hover:bg-gray-50'}`}>
            {label}
          </button>
        ))}
      </div>

      {mode === 'dob' ? (
        <input type="date" required={required} value={dob || ''} max={new Date().toISOString().slice(0, 10)}
          onChange={(e) => onChange(e.target.value, false)} className={inputClassName} aria-label="Date of birth" title="Patient date of birth" />
      ) : (
        <div className="flex gap-2">
          <label className="flex-1">
            <span className="sr-only">Age in years</span>
            <input type="number" inputMode="numeric" min={0} max={130} required={required && !months} value={years}
              onChange={(e) => fromAge(e.target.value, months)} placeholder="Years" aria-label="Age in years" className={inputClassName} />
          </label>
          <label className="w-28">
            <span className="sr-only">and months</span>
            <input type="number" inputMode="numeric" min={0} max={11} value={months}
              onChange={(e) => fromAge(years, e.target.value)} placeholder="Months" aria-label="Additional months" className={inputClassName} />
          </label>
        </div>
      )}

      {dob && (
        <p className="mt-1 text-sm text-green-700 font-medium">
          Age: {ageLabel(dob, estimated)}
          {estimated && <span className="ml-1 font-normal text-amber-700">· estimated date of birth {new Date(`${dob}T00:00:00`).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}</span>}
        </p>
      )}
    </div>
  );
}

export default DobOrAgeInput;
