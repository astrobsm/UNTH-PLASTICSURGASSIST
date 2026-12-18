/**
 * Choose a managing unit / specialty from the hospital's list
 * (config/specialties.ts), grouped by Surgery, Medicine, Paediatrics, O&G,
 * Anaesthesia and Critical Care, Dentistry, Laboratory and Imaging, and Allied
 * Health and Paramedical.
 *
 * A value saved before the list existed that is not on it is still shown (so
 * the record is not silently blanked), marked for the user to correct.
 */
import React from 'react';
import { SPECIALTY_GROUPS, canonicalSpecialty } from '../config/specialties';

interface Props {
  value?: string | null;
  onChange: (unit: string) => void;
  /** Units to leave out, e.g. ones already added. */
  exclude?: string[];
  /** Offer "Other" at the end. */
  includeOther?: boolean;
  id?: string;
  className?: string;
  required?: boolean;
  disabled?: boolean;
  placeholder?: string;
  'aria-label'?: string;
  'data-testid'?: string;
}

export default function UnitSelect({
  value, onChange, exclude = [], includeOther, id, className, required, disabled,
  placeholder = 'Select unit…', ...rest
}: Props) {
  const raw = (value || '').trim();
  const canon = canonicalSpecialty(raw);
  const isOther = includeOther && raw === 'Other';
  const shown = isOther ? 'Other' : (canon ?? raw);
  const unlisted = !!raw && !canon && !isOther;
  const skip = new Set(exclude.map((u) => canonicalSpecialty(u) ?? u));
  return (
    <select
      id={id}
      value={shown}
      onChange={(e) => onChange(e.target.value)}
      required={required}
      disabled={disabled}
      className={className ?? 'w-full px-3 py-2 border border-gray-300 rounded-md text-sm bg-white'}
      aria-label={rest['aria-label'] ?? 'Unit'}
      data-testid={rest['data-testid']}
    >
      <option value="">{placeholder}</option>
      {unlisted && <option value={raw}>{raw} (as recorded; choose from the list)</option>}
      {SPECIALTY_GROUPS.map((g) => {
        const units = g.units.filter((u) => u === shown || !skip.has(u));
        if (!units.length) return null;
        return (
          <optgroup key={g.group} label={g.group}>
            {units.map((u) => <option key={u} value={u}>{u}</option>)}
          </optgroup>
        );
      })}
      {includeOther && <option value="Other">Other</option>}
    </select>
  );
}
