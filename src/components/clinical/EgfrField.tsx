/**
 * Creatinine + eGFR, calculated as the clinician types (ported from
 * CAREBRIDGE #264; owner decision 26 Dec 2026, confirmed for CAREBRIDGE).
 *
 * One box for creatinine (µmol/L or mg/dL) and one for eGFR. The eGFR fills in
 * from creatinine, age, sex (and height under 18) and is labelled "calculated";
 * typing the lab's own eGFR wins and is labelled "from lab", with a button back
 * to the calculated value. Age, sex and height come from the patient record
 * (props); when one is missing a small box asks for it here. A missing input
 * gives no figure: nothing is assumed.
 *
 * The maths is clinical/renal/egfr.ts, the app's one implementation.
 * Creatinine clearance (Cockcroft-Gault) for drug dosing is not this figure.
 */
import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  CREATININE_UMOL_PER_MGDL, egfrMissingText, egfrSex, resolveEgfr, type EgfrMethod, type EgfrSource,
} from '../../clinical/renal/egfr';

export type CreatinineStoredUnit = 'µmol/L' | 'mg/dL';

export interface EgfrFieldValue {
  /** Creatinine in `creatinineStoredUnit`. */
  creatinine?: number;
  /** The lab-reported eGFR the clinician typed (wins over the calculated one). */
  labEgfr?: number;
  /** The eGFR to use: the lab value, else the calculated one, else undefined. */
  egfr?: number;
  egfrSource?: EgfrSource;
  method?: EgfrMethod;
}

interface Props {
  creatinine: number | null | undefined;
  /** The unit the caller stores creatinine in (default µmol/L). Never reinterpreted. */
  creatinineStoredUnit?: CreatinineStoredUnit;
  labEgfr: number | null | undefined;
  /** From the patient record; a missing one is asked for here. */
  ageYears?: number | null;
  sex?: unknown;
  heightCm?: number | null;
  onChange: (next: EgfrFieldValue) => void;
  /** Two columns on wide screens (default) or stacked. */
  layout?: 'grid' | 'stack';
  inputClassName?: string;
  disabled?: boolean;
}

const BOX = 'w-full min-w-0 px-3 py-2 border border-gray-300 rounded-lg text-sm';
const r = (n: number, dp: number) => Math.round(n * 10 ** dp) / 10 ** dp;

export default function EgfrField({
  creatinine, creatinineStoredUnit = 'µmol/L', labEgfr, ageYears, sex, heightCm, onChange,
  layout = 'grid', inputClassName, disabled,
}: Props) {
  // Asked here only when the record has none.
  const [ageHere, setAgeHere] = useState('');
  const [sexHere, setSexHere] = useState('');
  const [heightHere, setHeightHere] = useState('');
  // The unit the creatinine is typed in (stored value is always converted back to the caller's unit).
  const [typedUnit, setTypedUnit] = useState<CreatinineStoredUnit>(creatinineStoredUnit);
  const recAge = typeof ageYears === 'number' && Number.isFinite(ageYears) ? ageYears : null;
  const recSex = egfrSex(sex);
  const recHeight = typeof heightCm === 'number' && heightCm > 0 ? heightCm : null;
  const age = recAge ?? (ageHere.trim() === '' ? null : Number(ageHere));
  const sx = recSex ?? (sexHere || null);
  const height = recHeight ?? (heightHere.trim() === '' ? null : Number(heightHere));

  const inputs = useMemo(() => ({
    creatinine: creatinine ?? null, creatinineUnit: creatinineStoredUnit === 'µmol/L' ? 'umol/L' : 'mg/dL',
    ageYears: age, sex: sx, heightCm: height,
  }), [creatinine, creatinineStoredUnit, age, sx, height]);
  const resolved = useMemo(() => resolveEgfr(labEgfr ?? null, inputs), [labEgfr, inputs]);
  const calcOnly = useMemo(() => resolveEgfr(null, inputs).value, [inputs]);

  const emit = (next: { creatinine?: number | null; labEgfr?: number | null }) => {
    const cr = 'creatinine' in next ? next.creatinine : creatinine;
    const lab = 'labEgfr' in next ? next.labEgfr : labEgfr;
    const res = resolveEgfr(lab ?? null, { ...inputs, creatinine: cr ?? null });
    onChange({
      creatinine: cr ?? undefined, labEgfr: lab ?? undefined,
      egfr: res.value ?? undefined, egfrSource: res.source ?? undefined, method: res.method ?? undefined,
    });
  };
  // Tell the caller when the calculated figure changes because age / sex / height typed here changed.
  const lastCalc = useRef(resolved.value);
  useEffect(() => {
    if (resolved.source === 'lab' || lastCalc.current === resolved.value) return;
    lastCalc.current = resolved.value;
    emit({});
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [resolved.value, resolved.source]);

  // Creatinine shown in the typed unit; stored in the caller's unit.
  const toTyped = (v: number | null | undefined) => {
    if (v == null || !Number.isFinite(v)) return '';
    if (typedUnit === creatinineStoredUnit) return String(v);
    return String(typedUnit === 'mg/dL' ? r(v / CREATININE_UMOL_PER_MGDL, 2) : r(v * CREATININE_UMOL_PER_MGDL, 0));
  };
  const fromTyped = (t: string): number | null => {
    if (t.trim() === '') return null;
    const n = Number(t);
    if (!Number.isFinite(n)) return null;
    if (typedUnit === creatinineStoredUnit) return n;
    return creatinineStoredUnit === 'µmol/L' ? r(n * CREATININE_UMOL_PER_MGDL, 1) : r(n / CREATININE_UMOL_PER_MGDL, 3);
  };

  const missing = resolved.source === 'lab' ? [] : resolved.missing;
  const needAge = recAge == null;
  const needSex = recSex == null && (age == null || age >= 18);
  const needHeight = recHeight == null && age != null && age < 18;
  const box = inputClassName ?? BOX;

  return (
    <div className={layout === 'grid' ? 'grid grid-cols-1 sm:grid-cols-2 gap-3' : 'space-y-3'} data-testid="egfr-field">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Creatinine</label>
        <div className="flex gap-1">
          <input type="number" inputMode="decimal" step="any" disabled={disabled} className={box} aria-label="Creatinine"
            data-testid="egfr-creatinine" value={toTyped(creatinine)} onChange={e => emit({ creatinine: fromTyped(e.target.value) })} />
          <select aria-label="Creatinine unit" value={typedUnit} disabled={disabled}
            onChange={e => setTypedUnit(e.target.value as CreatinineStoredUnit)}
            className="px-1 py-2 border border-gray-300 rounded-lg text-xs bg-white shrink-0">
            <option value="µmol/L">µmol/L</option>
            <option value="mg/dL">mg/dL</option>
          </select>
        </div>
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          eGFR <span className="font-normal text-gray-500">(mL/min/1.73m²)</span>
        </label>
        <input
          type="number" inputMode="decimal" step="any" disabled={disabled} className={box}
          aria-label="eGFR" data-testid="egfr-value"
          value={resolved.value ?? ''}
          placeholder={missing.length ? egfrMissingText(missing) : ''}
          onChange={e => {
            const t = e.target.value;
            emit({ labEgfr: t === '' ? null : Number(t) });
          }}
        />
        <div className="mt-1 flex flex-wrap items-center gap-2 text-xs" data-testid="egfr-source">
          {resolved.source === 'lab' && (
            <>
              <span className="rounded-full bg-blue-50 text-blue-700 px-2 py-0.5">From lab</span>
              {calcOnly != null && (
                <button type="button" className="text-blue-600 underline" onClick={() => emit({ labEgfr: null })}>
                  Use calculated ({calcOnly})
                </button>
              )}
            </>
          )}
          {resolved.source === 'calculated' && (
            <span className="rounded-full bg-gray-100 text-gray-700 px-2 py-0.5">Calculated ({resolved.method})</span>
          )}
          {resolved.source == null && missing.length > 0 && (
            <span className="text-gray-500">{egfrMissingText(missing)} to calculate, or type the lab&apos;s eGFR.</span>
          )}
        </div>
      </div>
      {(needAge || needSex || needHeight) && resolved.source !== 'lab' && (
        <div className="sm:col-span-2 flex flex-wrap gap-2 items-end text-xs" data-testid="egfr-params">
          {needAge && (
            <label className="flex flex-col">
              <span className="text-gray-600">Age (years)</span>
              <input type="number" min={0} className="w-24 px-2 py-1 border border-gray-300 rounded" value={ageHere}
                onChange={e => setAgeHere(e.target.value)} aria-label="Age for eGFR" />
            </label>
          )}
          {needSex && (
            <label className="flex flex-col">
              <span className="text-gray-600">Sex</span>
              <select className="px-2 py-1 border border-gray-300 rounded bg-white" value={sexHere}
                onChange={e => setSexHere(e.target.value)} aria-label="Sex for eGFR">
                <option value="">Not recorded</option>
                <option value="female">Female</option>
                <option value="male">Male</option>
              </select>
            </label>
          )}
          {needHeight && (
            <label className="flex flex-col">
              <span className="text-gray-600">Height (cm), needed under 18</span>
              <input type="number" min={0} className="w-24 px-2 py-1 border border-gray-300 rounded" value={heightHere}
                onChange={e => setHeightHere(e.target.value)} aria-label="Height for eGFR" />
            </label>
          )}
        </div>
      )}
    </div>
  );
}

export { EgfrField };
