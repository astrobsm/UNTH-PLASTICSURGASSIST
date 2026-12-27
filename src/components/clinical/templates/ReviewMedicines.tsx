/**
 * The review's medicines — every templated review.
 *
 * Lines come from the quick packs, the diabetic wound-healing pack (added
 * when the review records diabetes) and the reviewer's own entries. Every
 * field is editable; ticked lines go to the prescription builder, and nothing
 * is prescribed until it is saved there.
 */
import React, { useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import type { ClinicalTemplate, ReviewMedication, TemplateData } from '../../../clinical/templates/types';
import { includedMeds, packStateForReview, reviewFacts } from '../../../clinical/templates/reviewMedicines';
import { CONDITION_BY_ID } from '../../../clinical/conditions';
import { INFECTION_LABEL, type PackKind } from '../../../clinical/prescribing/quickPacks';
import { catalogueDrugIdFor, savePrescriptionItems } from '../../../services/prescriptionSaveService';
import type { PrescriptionItem } from '../../../services/prescriptionPrintService';
import QuickPackPanel, { type QuickPackMedication } from '../../prescribing/QuickPackPanel';
import { PrescriptionBuilder } from '../../prescriptions/PrescriptionBuilder';
import { useAuthStore } from '../../../store/authStore';

const PACK_LABEL: Record<ReviewMedication['pack'], string> = {
  antibiotics: 'Antibiotic', analgesia: 'Analgesia', vte: 'DVT prophylaxis', diabetic: 'Diabetic pack', added: 'Added',
};
const ROUTES = ['oral', 'IV', 'IM', 'SC', 'topical', 'PR', 'sublingual', 'inhaled', 'NG', 'other'];
const FREQS = ['Daily', 'BD', 'TDS', 'QDS', '6 hourly', '8 hourly', '12 hourly', 'Nocte', 'Stat', 'PRN', 'Weekly'];

/** A review medicine as a prescription line; the catalogue drug when there is one, for its "how to take it". */
export function toPrescriptionItem(m: ReviewMedication): PrescriptionItem {
  return {
    drugId: catalogueDrugIdFor(m.name) || `pack:${m.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
    name: m.name, dose: m.dosage, route: m.route, frequency: m.frequency, duration: m.duration, notes: m.notes || undefined,
  };
}

const keyOf = (m: ReviewMedication, i: number) => m.id || `${m.name}#${i}`;

interface Props {
  template: Pick<ClinicalTemplate, 'kind' | 'procedureId' | 'title'>;
  data: TemplateData;
  patientId: string;
  patientMeta: { patientName: string; hospitalNumber?: string };
  ctx: { ageYears?: number | null; sex?: string | null };
  userName: string;
  readOnly: boolean;
  onChange: (patch: Partial<TemplateData>) => void;
}

export const ReviewMedicines: React.FC<Props> = ({ template, data, patientId, patientMeta, ctx, userName, readOnly, onChange }) => {
  const userRole = useAuthStore(s => s.user?.role) as string | undefined;
  const meds = data.medications || [];
  const a = data.answers;
  const age = data.ageYears ?? null;
  const child = age !== null && age < 16;
  const key = JSON.stringify(a);
  const def = template.kind === 'condition_review' && template.procedureId ? CONDITION_BY_ID[template.procedureId] : undefined;
  const packState = useMemo(() => packStateForReview(template, a, age), [key, age, template.kind, template.procedureId]); // eslint-disable-line react-hooks/exhaustive-deps
  const infection = def ? def.infection(a) : null;
  // With no infection found, the antibiotic pack opens on prophylaxis (one stable object — the pack resets when it changes).
  const antibioticState = useMemo(() => (infection ? packState : { ...packState, infection: 'prophylaxis' as const }), [packState, infection]);
  const facts = useMemo(() => reviewFacts(template, a), [key, template.kind, template.procedureId]); // eslint-disable-line react-hooks/exhaustive-deps
  const [openPack, setOpenPack] = useState<PackKind | null>(null);
  const [prescribing, setPrescribing] = useState(false);
  const ticked = includedMeds(meds);

  const setMeds = (next: ReviewMedication[]) => onChange({ medications: next });
  const edit = (i: number, patch: Partial<ReviewMedication>) => setMeds(meds.map((m, j) => (j === i ? { ...m, ...patch, edited: true } : m)));
  const remove = (i: number) => setMeds(meds.filter((_, j) => j !== i));
  const addPack = (pack: PackKind, list: QuickPackMedication[]) => {
    const kept = meds.filter(m => !list.some(l => l.name === m.name));
    setMeds([...kept, ...list.map(l => ({ pack, ...l, id: `${pack}:${l.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`, include: true }))]);
    setOpenPack(null);
    if (list.length) toast.success(`${list.length} medicine(s) added — check them, then prescribe`);
  };
  const addBlank = () => setMeds([...meds, {
    pack: 'added', id: `added:${Date.now().toString(36)}`, include: true, edited: true,
    name: '', dosage: '', route: 'oral', frequency: 'Daily', duration: '', notes: '',
  }]);

  const cell = 'w-full rounded border border-gray-300 px-1.5 py-1 text-xs bg-white disabled:bg-gray-50';

  return (
    <div className="space-y-2" data-testid="review-medicines">
      {!readOnly && (
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs text-gray-600">Add from a pack:</span>
          {(['antibiotics', 'analgesia', 'vte'] as PackKind[]).map(k => (
            <button key={k} type="button" onClick={() => setOpenPack(openPack === k ? null : k)} data-testid={`med-pack-${k}`}
              className={`text-xs px-2.5 py-1.5 rounded-full border ${openPack === k ? 'bg-purple-600 text-white border-purple-600' : 'border-purple-300 text-purple-800 bg-white'}`}>
              {k === 'antibiotics' ? 'Antibiotics' : k === 'analgesia' ? 'Analgesia' : 'DVT prophylaxis'}
            </button>
          ))}
        </div>
      )}
      <p className="text-xs text-gray-600">
        {def ? (infection ? `Infection: ${INFECTION_LABEL[infection]}. ` : 'No antibiotic indicated by the findings so far. ') : ''}
        {facts.diabetic ? 'Diabetes recorded: the diabetic wound-healing pack is added below. ' : ''}
        {child ? 'Child: the packs hold adult doses — set weight-based doses here or in the builder.' : ''}
      </p>
      {openPack && !readOnly && (
        <QuickPackPanel key={openPack} kind={openPack} initial={openPack === 'antibiotics' ? antibioticState : packState}
          onAdd={list => addPack(openPack, list)} onClose={() => setOpenPack(null)} />
      )}

      {meds.length > 0 ? (
        <div className="overflow-x-auto rounded-lg border border-gray-200 bg-white">
          <table className="min-w-[820px] w-full text-xs">
            <thead className="bg-gray-50 text-gray-600 text-left">
              <tr>
                <th className="px-2 py-1.5 w-8" aria-label="Prescribe" />
                <th className="px-1 py-1.5">Medicine</th><th className="px-1 py-1.5 w-44">Dose</th><th className="px-1 py-1.5 w-20">Route</th>
                <th className="px-1 py-1.5 w-28">Frequency</th><th className="px-1 py-1.5 w-28">Duration</th><th className="px-1 py-1.5">Notes</th><th className="w-6" />
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {meds.map((m, i) => (
                <tr key={keyOf(m, i)} className={m.include === false ? 'bg-gray-50 text-gray-500' : ''} data-testid={`med-row-${m.id || i}`}>
                  <td className="px-2 py-1 align-top">
                    <input type="checkbox" className="mt-1.5" checked={m.include !== false} disabled={readOnly} aria-label={`Prescribe ${m.name || 'this medicine'}`}
                      onChange={e => edit(i, { include: e.target.checked })} />
                  </td>
                  <td className="px-1 py-1 align-top">
                    <span className="block text-[10px] uppercase tracking-wide text-purple-700">{PACK_LABEL[m.pack] || m.pack}</span>
                    <input value={m.name} disabled={readOnly} onChange={e => edit(i, { name: e.target.value })} placeholder="Medicine name" aria-label="Medicine" className={cell} />
                    {m.hold && <span className="block text-[11px] text-amber-800 mt-0.5" data-testid="med-hold">⚠ {m.hold}</span>}
                  </td>
                  <td className="px-1 py-1 align-top"><input value={m.dosage} disabled={readOnly} onChange={e => edit(i, { dosage: e.target.value })} aria-label={`${m.name} dose`} className={cell} /></td>
                  <td className="px-1 py-1 align-top">
                    <input list="review-med-routes" value={m.route} disabled={readOnly} onChange={e => edit(i, { route: e.target.value })} aria-label={`${m.name} route`} className={cell} />
                  </td>
                  <td className="px-1 py-1 align-top">
                    <input list="review-med-freqs" value={m.frequency} disabled={readOnly} onChange={e => edit(i, { frequency: e.target.value })} aria-label={`${m.name} frequency`} className={cell} />
                  </td>
                  <td className="px-1 py-1 align-top"><input value={m.duration} disabled={readOnly} onChange={e => edit(i, { duration: e.target.value })} aria-label={`${m.name} duration`} placeholder="e.g. 5 days" className={cell} /></td>
                  <td className="px-1 py-1 align-top"><input value={m.notes} disabled={readOnly} onChange={e => edit(i, { notes: e.target.value })} aria-label={`${m.name} notes`} className={cell} /></td>
                  <td className="px-1 py-1 align-top">
                    {/* Diabetic pack lines are unticked rather than deleted, so they do not come back on the next answer. */}
                    {!readOnly && m.pack !== 'diabetic' && <button type="button" aria-label={`Remove ${m.name || 'medicine'}`} onClick={() => remove(i)} className="text-red-600 mt-1">✕</button>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <datalist id="review-med-routes">{ROUTES.map(r => <option key={r} value={r} />)}</datalist>
          <datalist id="review-med-freqs">{FREQS.map(f => <option key={f} value={f} />)}</datalist>
        </div>
      ) : (
        <p className="text-xs text-gray-500">No medicines yet — add them from a pack or type your own.</p>
      )}

      {!readOnly && (
        <div className="flex flex-wrap items-center gap-2">
          <button type="button" onClick={addBlank} data-testid="med-add" className="px-3 py-1.5 text-xs rounded-lg border border-purple-300 text-purple-800 bg-white">+ Add a medicine</button>
          {ticked.length > 0 && (
            <button type="button" data-testid="prescribe-medicines" onClick={() => {
              const blank = ticked.find(m => !m.name.trim() || !m.dosage.trim());
              if (blank) { toast.error(`Complete the ${blank.name ? `dose of ${blank.name}` : 'medicine name'} or untick the line`); return; }
              setPrescribing(true);
            }} className="px-3 py-1.5 text-sm rounded-lg bg-purple-600 text-white">💊 {data.prescribedAt ? 'Prescribe again' : 'Prescribe'} {ticked.length} medicine{ticked.length === 1 ? '' : 's'}…</button>
          )}
        </div>
      )}
      {data.prescribedAt && <p className="text-xs text-green-800">✓ Prescribed {new Date(data.prescribedAt).toLocaleString()}</p>}

      {prescribing && (
        <div className="fixed inset-0 z-[60] bg-black/40 flex items-stretch sm:items-center justify-center sm:p-4" role="dialog" aria-modal="true" aria-label="Prescribe">
          <div className="bg-white w-full sm:max-w-4xl sm:rounded-2xl shadow-xl flex flex-col max-h-[100dvh] sm:max-h-[95vh]">
            <div className="px-4 py-3 border-b flex items-center justify-between">
              <h3 className="font-semibold">Prescribe — {def?.short || template.title}</h3>
              <button type="button" onClick={() => setPrescribing(false)} className="px-3 py-1.5 text-sm rounded-lg border">Close</button>
            </div>
            <div className="flex-1 min-h-0 overflow-y-auto p-4">
              <PrescriptionBuilder
                patient={{ id: patientId, name: patientMeta.patientName, hospitalNumber: patientMeta.hospitalNumber, age: ctx.ageYears ?? undefined, sex: ctx.sex || undefined, allergies: facts.allergies || undefined }}
                prescriber={{ name: userName, role: userRole?.replace(/_/g, ' ') }}
                initialItems={ticked.map(toPrescriptionItem)}
                onSave={async (items, notes) => {
                  try {
                    await savePrescriptionItems(patientId, items, notes, { name: userName, role: userRole });
                    onChange({ prescribedAt: new Date().toISOString() });
                    toast.success(`${items.length} medicine${items.length === 1 ? '' : 's'} prescribed`);
                    setPrescribing(false);
                  } catch (e) {
                    toast.error(e instanceof Error ? e.message : 'Could not save the prescription');
                    throw e;
                  }
                }}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ReviewMedicines;
