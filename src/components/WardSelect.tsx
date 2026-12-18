/**
 * Choose a ward from the hospital's list (config/wards.ts). Every ward field
 * uses this, so a ward is never typed two ways.
 *
 * A value saved before the list existed that is not on it is still shown (so
 * the record is not silently blanked), marked for the user to correct.
 */
import React from 'react';
import { WARD_NAMES, canonicalWard } from '../config/wards';

interface Props {
  value?: string | null;
  onChange: (ward: string) => void;
  id?: string;
  name?: string;
  className?: string;
  required?: boolean;
  disabled?: boolean;
  placeholder?: string;
  'aria-label'?: string;
  'data-testid'?: string;
}

export default function WardSelect({
  value, onChange, id, name, className, required, disabled, placeholder = 'Select ward…', ...rest
}: Props) {
  const raw = (value || '').trim();
  const canon = canonicalWard(raw);
  const shown = canon ?? raw;
  const unlisted = !!raw && !canon;
  return (
    <select
      id={id}
      name={name}
      value={shown}
      onChange={(e) => onChange(e.target.value)}
      required={required}
      disabled={disabled}
      className={className ?? 'w-full px-3 py-2 border border-gray-300 rounded-md text-sm bg-white'}
      aria-label={rest['aria-label'] ?? 'Ward'}
      data-testid={rest['data-testid']}
    >
      <option value="">{placeholder}</option>
      {unlisted && <option value={raw}>{raw} (as recorded; choose from the list)</option>}
      {WARD_NAMES.map((w) => <option key={w} value={w}>{w}</option>)}
    </select>
  );
}
