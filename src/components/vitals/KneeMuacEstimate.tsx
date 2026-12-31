/**
 * "Can't weigh? Estimate from knee height + MUAC" — for patients who cannot be
 * weighed or stood. The equations are the nutrition engine's
 * (clinical/nutrition/anthropometry: Ross knee height + MUAC weight, Chumlea
 * knee-height stature, US black adults, adults only — as confirmed for
 * CAREBRIDGE, 16 Dec 2026). A measured weight and height always come first;
 * the panel only fills the fields when asked, and the caller labels them "est.".
 */
import { useMemo, useState } from 'react';
import {
  estimateHeightFromKnee, estimateWeightFromKneeMuac, HEIGHT_ESTIMATE_LABEL, WEIGHT_ESTIMATE_LABEL,
} from '../../clinical/nutrition/anthropometry';

export interface KneeMuacResult {
  kneeHeightCm: number;
  muacCm: number | null;
  weightKg: number | null;
  heightCm: number | null;
  /** e.g. "(estimated from knee height 50 cm, MUAC 28 cm)" — for a notes field. */
  note: string;
}

const toSex = (s?: string | null): 'male' | 'female' | null =>
  (/^f/i.test(String(s || '')) ? 'female' : /^m/i.test(String(s || '')) ? 'male' : null);
const num = (s: string) => { const n = parseFloat(s); return Number.isFinite(n) && n > 0 ? n : null; };

export function estimateNote(kneeHeightCm: number, muacCm: number | null) {
  return `(estimated from knee height ${kneeHeightCm} cm${muacCm ? `, MUAC ${muacCm} cm` : ''})`;
}

export function KneeMuacEstimate({ ageYears, sex, wantHeight = true, initialKneeHeightCm, initialMuacCm, onUse, testId = 'knee-muac-estimate' }: {
  ageYears: number | null | undefined;
  sex: string | null | undefined;
  /** Also offer the height (Chumlea). */
  wantHeight?: boolean;
  initialKneeHeightCm?: number | null;
  initialMuacCm?: number | null;
  onUse: (r: KneeMuacResult) => void;
  testId?: string;
}) {
  const [open, setOpen] = useState(false);
  const [knee, setKnee] = useState(initialKneeHeightCm ? String(initialKneeHeightCm) : '');
  const [muac, setMuac] = useState(initialMuacCm ? String(initialMuacCm) : '');
  const input = { kneeHeightCm: num(knee), muacCm: num(muac), ageYears: ageYears ?? null, sex: toSex(sex) };
  const w = useMemo(() => estimateWeightFromKneeMuac(input), [input.kneeHeightCm, input.muacCm, input.ageYears, input.sex]); // eslint-disable-line react-hooks/exhaustive-deps
  const h = useMemo(() => estimateHeightFromKnee(input), [input.kneeHeightCm, input.ageYears, input.sex]); // eslint-disable-line react-hooks/exhaustive-deps
  const usable = w.value !== null || (wantHeight && h.value !== null);

  if (!open) {
    return (
      <button type="button" data-testid={`${testId}-open`} onClick={() => setOpen(true)} className="text-xs text-emerald-700 underline hover:text-emerald-900">
        Can't weigh? Estimate from knee height + MUAC
      </button>
    );
  }
  return (
    <div data-testid={testId} className="mt-1 rounded border border-amber-200 bg-amber-50 p-2 text-xs space-y-1.5">
      <p className="text-amber-900">Only when the patient cannot be weighed{wantHeight ? ' or stood' : ''} — a measured value is always better. Adults only. Not for drug dosing (about ±8 kg).</p>
      <div className="grid grid-cols-2 gap-2">
        <label><span className="text-gray-600">Knee height (cm)</span>
          <input type="number" step="0.1" value={knee} onChange={e => setKnee(e.target.value)} aria-label="Knee height (cm)" className="mt-0.5 w-full border rounded px-1.5 py-1 bg-white" /></label>
        <label><span className="text-gray-600">MUAC (cm)</span>
          <input type="number" step="0.1" value={muac} onChange={e => setMuac(e.target.value)} aria-label="MUAC (cm)" className="mt-0.5 w-full border rounded px-1.5 py-1 bg-white" /></label>
      </div>
      <p data-testid={`${testId}-weight`}>
        {w.value !== null
          ? <>Weight <strong>{w.value} kg</strong> <span className="text-gray-500">({WEIGHT_ESTIMATE_LABEL}; {w.equation})</span></>
          : <span className="text-gray-600">Weight: {w.reason}</span>}
      </p>
      {wantHeight && (
        <p data-testid={`${testId}-height`}>
          {h.value !== null
            ? <>Height <strong>{h.value} cm</strong> <span className="text-gray-500">({HEIGHT_ESTIMATE_LABEL}; {h.equation})</span></>
            : <span className="text-gray-600">Height: {h.reason}</span>}
        </p>
      )}
      <div className="flex gap-2">
        <button type="button" disabled={!usable} data-testid={`${testId}-use`}
          onClick={() => {
            const kh = input.kneeHeightCm!;
            onUse({ kneeHeightCm: kh, muacCm: input.muacCm, weightKg: w.value, heightCm: wantHeight ? h.value : null, note: estimateNote(kh, w.value !== null ? input.muacCm : null) });
            setOpen(false);
          }}
          className="px-2 py-1 rounded bg-emerald-600 text-white disabled:opacity-50">Use estimate</button>
        <button type="button" onClick={() => setOpen(false)} className="px-2 py-1 rounded border bg-white">Close</button>
      </div>
    </div>
  );
}
