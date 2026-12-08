import React, { useEffect, useMemo, useState } from 'react';
import { AlertTriangle, Ban, Check, X } from 'lucide-react';
import {
  buildPack, INFECTION_LABEL,
  type InfectionKind, type PackItem, type PackKind, type PackState, type PainSeverity, type VteBand,
} from '../../clinical/prescribing/quickPacks';

export interface QuickPackMedication {
  name: string; dosage: string; route: string; frequency: string; duration: string; notes: string;
}

interface Props {
  kind: PackKind;
  /** Clinical state worked out from the plan; every part can be changed here. */
  initial: Omit<PackState, never>;
  onAdd: (meds: QuickPackMedication[]) => void;
  onClose: () => void;
}

type Edit = Pick<PackItem, 'dosage' | 'route' | 'frequency' | 'duration'>;

/**
 * One quick pack: the clinical state at the top, then the regimens that fit it.
 * Nothing is ticked until the clinician ticks it; dose, route, frequency and
 * duration can be changed before the ticked items are added.
 */
const QuickPackPanel: React.FC<Props> = ({ kind, initial, onAdd, onClose }) => {
  const [state, setState] = useState<PackState>(initial);
  useEffect(() => setState(initial), [initial]);
  const pack = useMemo(() => buildPack(kind, state), [kind, state]);

  const [ticked, setTicked] = useState<Set<string>>(new Set());
  const [edits, setEdits] = useState<Record<string, Partial<Edit>>>({});
  // A different state may drop an item; drop its tick with it.
  useEffect(() => {
    setTicked((prev) => new Set([...prev].filter((k) => pack.items.some((i) => i.key === k && !i.excluded))));
  }, [pack]);

  const toggle = (it: PackItem) => {
    if (it.excluded) return;
    setTicked((prev) => {
      const next = new Set(prev);
      if (next.has(it.key)) { next.delete(it.key); return next; }
      // Alternatives in a group: one at a time.
      if (it.group) pack.items.filter((o) => o.group === it.group).forEach((o) => next.delete(o.key));
      next.add(it.key);
      return next;
    });
  };
  const value = (it: PackItem, f: keyof Edit) => edits[it.key]?.[f] ?? it[f];
  const patch = (key: string, f: keyof Edit, v: string) => setEdits((p) => ({ ...p, [key]: { ...p[key], [f]: v } }));

  const add = () => {
    const meds = pack.items.filter((i) => ticked.has(i.key)).map((i) => ({
      name: i.name,
      dosage: value(i, 'dosage'),
      route: value(i, 'route'),
      frequency: value(i, 'frequency'),
      duration: value(i, 'duration'),
      notes: [i.notes, ...i.cautions.map((c) => `⚠ ${c}`)].filter(Boolean).join(' | '),
    }));
    onAdd(meds);
  };

  const set = <K extends keyof PackState>(k: K, v: PackState[K]) => setState((s) => ({ ...s, [k]: v }));
  const chip = (on: boolean) => `px-2.5 py-1 rounded-full text-xs border ${on ? 'bg-purple-600 text-white border-purple-600' : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'}`;

  return (
    <div data-testid={`quick-pack-${kind}`} className="mt-3 border border-purple-200 rounded-xl bg-purple-50/40">
      <div className="flex items-center justify-between px-3 py-2 border-b border-purple-100">
        <h3 className="text-sm font-semibold text-purple-900">{pack.title}</h3>
        <button type="button" onClick={onClose} className="text-gray-500 hover:text-gray-700" aria-label="Close pack"><X className="w-4 h-4" /></button>
      </div>

      {/* Clinical state */}
      <div className="px-3 py-2 space-y-2 text-xs">
        {kind === 'analgesia' && (
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-gray-600 mr-1">Pain:</span>
            {(['mild', 'moderate', 'severe'] as PainSeverity[]).map((p) => (
              <button key={p} type="button" className={chip(state.pain === p)} onClick={() => set('pain', p)}>{p}</button>
            ))}
            <label className="ml-3 inline-flex items-center gap-1"><input type="checkbox" checked={state.nilByMouth} onChange={(e) => set('nilByMouth', e.target.checked)} /> Nil by mouth</label>
          </div>
        )}
        {kind === 'antibiotics' && (
          <label className="flex flex-wrap items-center gap-2">
            <span className="text-gray-600">Indication:</span>
            <select value={state.infection} onChange={(e) => set('infection', e.target.value as InfectionKind)}
              className="px-2 py-1 border rounded text-xs" aria-label="Indication">
              {Object.entries(INFECTION_LABEL).map(([k, l]) => <option key={k} value={k}>{l}</option>)}
            </select>
          </label>
        )}
        {kind === 'vte' && (
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-gray-600 mr-1">Caprini risk:</span>
            {(['low', 'moderate', 'high', 'highest'] as VteBand[]).map((b) => (
              <button key={b} type="button" className={chip(state.vte === b)} onClick={() => set('vte', b)}>{b}</button>
            ))}
            <label className="ml-3 inline-flex items-center gap-1"><input type="checkbox" checked={state.bleedingRisk} onChange={(e) => set('bleedingRisk', e.target.checked)} /> Bleeding risk</label>
            <label className="ml-3 inline-flex items-center gap-1"><input type="checkbox" checked={state.cancerSurgery} onChange={(e) => set('cancerSurgery', e.target.checked)} /> Major cancer surgery</label>
          </div>
        )}
        {state.screen.conditions.length > 0 && (
          <p className="text-gray-600">Checked against: {state.screen.conditions.map((c) => c.replace(/_/g, ' ')).join(', ')}{state.screen.otherAllergies ? `; allergy to ${state.screen.otherAllergies}` : ''}</p>
        )}
        {pack.notes.map((n) => <p key={n} className="text-purple-900">{n}</p>)}
      </div>

      {/* Regimens */}
      <ul className="divide-y divide-purple-100 bg-white">
        {pack.items.map((it) => {
          const on = ticked.has(it.key);
          return (
            <li key={it.key} data-testid={`pack-item-${it.key}`} className={`px-3 py-2 ${it.excluded ? 'opacity-60' : ''}`}>
              <label className="flex items-start gap-2 cursor-pointer">
                <input type="checkbox" checked={on} disabled={!!it.excluded} onChange={() => toggle(it)} className="mt-0.5" aria-label={`Select ${it.name}`} />
                <span className="flex-1 min-w-0">
                  <span className="text-sm font-medium text-gray-900">{it.name}</span>
                  {it.suggested && <span className="ml-2 px-1.5 py-0.5 rounded bg-green-100 text-green-800 text-[10px] font-semibold uppercase">Suggested</span>}
                  {!on && <span className="block text-xs text-gray-600">{value(it, 'dosage')} · {value(it, 'route')} · {value(it, 'frequency')} · {value(it, 'duration')}</span>}
                  {it.notes && <span className="block text-[11px] text-gray-500">{it.notes}</span>}
                  {it.excluded && <span className="flex items-center gap-1 text-[11px] text-red-700"><Ban className="w-3 h-3" /> Avoid — {it.excluded}</span>}
                  {it.cautions.map((c) => <span key={c} className="flex items-start gap-1 text-[11px] text-amber-700"><AlertTriangle className="w-3 h-3 mt-0.5 shrink-0" /> {c}</span>)}
                </span>
              </label>
              {on && (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 mt-1.5 ml-6">
                  {(['dosage', 'route', 'frequency', 'duration'] as (keyof Edit)[]).map((f) => (
                    <input key={f} value={value(it, f)} onChange={(e) => patch(it.key, f, e.target.value)}
                      aria-label={`${it.name} ${f}`} className="px-2 py-1 border rounded text-xs" />
                  ))}
                </div>
              )}
            </li>
          );
        })}
      </ul>

      <div className="flex items-center justify-between gap-2 px-3 py-2">
        <span className="text-xs text-gray-600">Suggestions to confirm against the patient. Adult doses.</span>
        <button type="button" onClick={add} disabled={ticked.size === 0}
          className="px-3 py-1.5 bg-purple-600 text-white rounded-lg text-sm font-medium disabled:opacity-50 flex items-center gap-1">
          <Check className="w-4 h-4" /> Add {ticked.size || ''} selected
        </button>
      </div>
    </div>
  );
};

export default QuickPackPanel;
