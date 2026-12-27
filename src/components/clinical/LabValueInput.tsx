/**
 * A lab value input with the report's unit picked beside it, for forms that
 * keep their own state (the Limb Salvage assessment). The form keeps the value
 * in its field unit, as before; what was typed and in which unit travels in
 * `entry`, so the input can show the report's number.
 */
import React, { useState } from 'react';
import { fieldUnit, optionFor, toFieldValue, type LabFieldSpec, type LabEntry } from '../../clinical/labUnits';

interface Props {
  spec: LabFieldSpec;
  /** The stored value, in the field unit. */
  value: number | null | undefined;
  entry?: LabEntry;
  onChange: (fieldValue: number | null, entry: LabEntry | undefined) => void;
  label: string;
  className?: string;
  placeholder?: string;
}

export const LabValueInput: React.FC<Props> = ({ spec, value, entry, onChange, label, className, placeholder }) => {
  const fu = fieldUnit(spec);
  const [picked, setPicked] = useState<string>('');
  // The stored value is the truth: an entry that no longer converts to it is ignored.
  const opt = entry && optionFor(spec, entry.unit);
  const live = entry && opt && value != null && toFieldValue(spec, entry.entered, opt) === value ? entry : undefined;
  const unit = live?.unit || (value == null ? picked : '') || fu;
  const shown = live ? live.entered : value;

  const enter = (n: number | null, u: string, source?: string) => {
    setPicked(u);
    const o = optionFor(spec, u) || spec.options[0];
    if (n == null) { onChange(null, undefined); return; }
    const keep = source ?? (live && live.entered === n ? live.source : undefined);
    onChange(toFieldValue(spec, n, o), o.unit === fu && !keep ? undefined : { unit: o.unit, entered: n, ...(keep ? { source: keep } : {}) });
  };

  return (
    <>
      <div className="flex items-center gap-2">
        <input type="number" inputMode="decimal" step="any" aria-label={label} placeholder={placeholder}
          value={shown ?? ''}
          onChange={e => { const n = e.target.value === '' ? null : parseFloat(e.target.value); enter(Number.isFinite(n as number) ? n : null, unit); }}
          className={className || 'w-full border border-gray-300 rounded-lg px-3 py-2'} />
        {spec.options.length > 1 && (
          <select aria-label={`${label} unit`} value={unit} onChange={e => enter(shown ?? null, e.target.value)}
            className="border border-gray-300 rounded-lg px-1.5 py-2 text-xs bg-white shrink-0">
            {spec.options.map(o => <option key={o.unit} value={o.unit}>{o.unit}</option>)}
          </select>
        )}
      </div>
      {live && live.unit !== fu && value != null && <p className="text-[11px] text-blue-700 mt-0.5">= {value} {fu} used in the scores</p>}
      {live?.source && <p className="text-[11px] text-gray-500 mt-0.5">From {live.source}</p>}
    </>
  );
};

export default LabValueInput;
