/**
 * The bedside part of a wound assessment, shared by every capture mode:
 * tissue chips, exudate, malodour, pain, periwound, infection signs, dressing,
 * healing stage and description. Everything stays editable.
 */
import React from 'react';
import type { WoundAssessment } from '../../services/woundMonitorService';

export const TISSUE_CHIPS = ['epithelial', 'granulation', 'slough', 'necrotic', 'eschar', 'exposed bone', 'foreign body'] as const;
export const EXUDATE_AMOUNTS = ['none', 'light', 'moderate', 'heavy'] as const;
export const EXUDATE_TYPES = ['serous', 'sanguineous', 'serosanguineous', 'purulent'] as const;
export const INFECTION_SIGNS = [
  'Erythema', 'Warmth', 'Swelling', 'Purulent discharge', 'Malodour', 'Increasing pain', 'Delayed healing', 'Friable granulation',
] as const;
export const HEALING_STAGES = ['Haemostasis', 'Inflammatory', 'Proliferative', 'Remodelling', 'Healed'] as const;
export const DRESSING_FREQUENCIES = ['Daily', 'Twice daily', 'Alternate days', 'Twice weekly', 'Weekly', 'As required'] as const;

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

type Bedside = Pick<WoundAssessment,
  'tissue_types' | 'exudate_amount' | 'exudate_type' | 'malodour' | 'pain_score' | 'periwound_skin' |
  'signs_of_infection' | 'dressing_type' | 'dressing_frequency' | 'healing_stage' | 'clinical_description'>;

export const BedsideAssessmentFields: React.FC<{ value: Partial<WoundAssessment>; onChange: (patch: Partial<Bedside>) => void }> = ({ value, onChange }) => {
  const tissues = (value.tissue_types || []) as string[];
  const signs = (Array.isArray(value.signs_of_infection) ? value.signs_of_infection : []) as string[];
  const toggle = (list: string[], item: string) => (list.includes(item) ? list.filter(x => x !== item) : [...list, item]);
  const chip = (on: boolean) => `px-2.5 py-1 rounded-full border text-xs ${on ? 'bg-teal-600 text-white border-teal-600' : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'}`;
  const pain = value.pain_score == null ? null : Number(value.pain_score);

  return (
    <div className="space-y-3" data-testid="bedside-fields">
      <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Clinical assessment</div>

      <div>
        <div className="text-xs font-medium text-gray-600 mb-1">Tissue seen</div>
        <div className="flex flex-wrap gap-1.5">
          {TISSUE_CHIPS.map(t => (
            <button type="button" key={t} aria-pressed={tissues.includes(t)} className={chip(tissues.includes(t))}
              onClick={() => onChange({ tissue_types: toggle(tissues, t) as any })}>{cap(t)}</button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <label className="block">
          <span className="text-xs font-medium text-gray-600 mb-1 block">Exudate amount</span>
          <select value={value.exudate_amount || ''} onChange={e => onChange({ exudate_amount: e.target.value || undefined })}
            className="w-full border rounded-lg px-2 py-1.5 text-sm bg-white">
            <option value="">—</option>
            {EXUDATE_AMOUNTS.map(a => <option key={a} value={a}>{cap(a)}</option>)}
          </select>
        </label>
        <label className="block">
          <span className="text-xs font-medium text-gray-600 mb-1 block">Exudate type</span>
          <select value={value.exudate_type || ''} onChange={e => onChange({ exudate_type: e.target.value || undefined })}
            className="w-full border rounded-lg px-2 py-1.5 text-sm bg-white">
            <option value="">—</option>
            {EXUDATE_TYPES.map(a => <option key={a} value={a}>{cap(a)}</option>)}
          </select>
        </label>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-end">
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" checked={value.malodour === true} onChange={e => onChange({ malodour: e.target.checked })} />
          Malodour
        </label>
        <label className="block">
          <span className="text-xs font-medium text-gray-600 mb-1 block">Pain {pain == null ? '(not recorded)' : `${pain}/10`}</span>
          <input type="range" min={0} max={10} step={1} value={pain ?? 0} aria-label="Pain score 0 to 10"
            onChange={e => onChange({ pain_score: Number(e.target.value) })} className="w-full" />
        </label>
      </div>

      <label className="block">
        <span className="text-xs font-medium text-gray-600 mb-1 block">Periwound skin</span>
        <input value={value.periwound_skin || ''} onChange={e => onChange({ periwound_skin: e.target.value })}
          className="w-full border rounded-lg px-2 py-1.5 text-sm" placeholder="e.g. intact, macerated, erythematous, callus" />
      </label>

      <div>
        <div className="text-xs font-medium text-gray-600 mb-1">Signs of infection</div>
        <div className="flex flex-wrap gap-1.5">
          {INFECTION_SIGNS.map(s => (
            <button type="button" key={s} aria-pressed={signs.includes(s)} className={chip(signs.includes(s))}
              onClick={() => onChange({ signs_of_infection: toggle(signs, s) })}>{s}</button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <label className="block">
          <span className="text-xs font-medium text-gray-600 mb-1 block">Dressing</span>
          <input value={value.dressing_type || ''} onChange={e => onChange({ dressing_type: e.target.value })}
            className="w-full border rounded-lg px-2 py-1.5 text-sm" placeholder="e.g. Hera wound gel + honey gauze, Coban" />
        </label>
        <label className="block">
          <span className="text-xs font-medium text-gray-600 mb-1 block">Dressing frequency</span>
          <input list="dressing-frequency-options" value={value.dressing_frequency || ''} onChange={e => onChange({ dressing_frequency: e.target.value })}
            className="w-full border rounded-lg px-2 py-1.5 text-sm" />
          <datalist id="dressing-frequency-options">{DRESSING_FREQUENCIES.map(f => <option key={f} value={f} />)}</datalist>
        </label>
      </div>

      <label className="block">
        <span className="text-xs font-medium text-gray-600 mb-1 block">Healing stage</span>
        <select value={value.healing_stage || ''} onChange={e => onChange({ healing_stage: e.target.value || undefined })}
          className="w-full border rounded-lg px-2 py-1.5 text-sm bg-white">
          <option value="">—</option>
          {HEALING_STAGES.map(s => <option key={s} value={s}>{s}</option>)}
        </select>
      </label>

      <label className="block">
        <span className="text-xs font-medium text-gray-600 mb-1 block">Clinical description</span>
        <textarea value={value.clinical_description || ''} onChange={e => onChange({ clinical_description: e.target.value })}
          rows={2} className="w-full border rounded-lg px-3 py-2 text-sm" placeholder="Wound bed, edges, undermining, response to treatment…" />
      </label>
    </div>
  );
};

export default BedsideAssessmentFields;
