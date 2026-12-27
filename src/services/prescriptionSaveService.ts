/**
 * Saving a written prescription — shared by the patient's Prescriptions
 * section and the condition reviews' Prescribe button, so both send the same
 * record.
 *
 * Sent as a batch, which the API already accepts, so a sheet of six medicines
 * is one record of one prescribing decision rather than six unrelated rows.
 * How to take it travels as the instruction, because that is the line the
 * pharmacy reads back to the patient.
 */
import { apiClient } from './apiClient';
import { PRESCRIBABLE_DRUGS, findDrug, howToTake } from '../data/prescribingCatalogue';
import type { PrescriptionItem } from './prescriptionPrintService';

export async function savePrescriptionItems(
  patientId: string | number,
  items: PrescriptionItem[],
  notes: string,
  prescriber: { name?: string; role?: string },
): Promise<void> {
  if (!items.length) return;
  await apiClient.post('/prescriptions', {
    patientId,
    prescriber: prescriber.name,
    prescriber_role: prescriber.role,
    prescriptions: items.map(i => {
      const drug = findDrug(i.drugId);
      return {
        medicationName: i.name,
        dosage: [i.dose, i.strength].filter(Boolean).join(' '),
        frequency: i.frequency,
        duration: i.duration || '',
        route: i.route,
        instructions: [drug ? howToTake(drug, i.frequency, i.route, i.duration) : '', i.notes, notes].filter(Boolean).join(' '),
      };
    }),
  });
}

/**
 * The catalogue drug a quick-pack medicine refers to, so the slip gets the
 * catalogue's "how to take it" line. Pack names are written for prescribers
 * ("Amoxicillin-clavulanate (co-amoxiclav)") and the catalogue's differ, so
 * the awkward ones are named here; the rest match on their first word.
 */
const PACK_TO_CATALOGUE: Record<string, RegExp> = {
  'amoxicillin-clavulanate': /co-?amoxiclav/i,
  'unfractionated heparin': /^unfractionated heparin/i,
  'enoxaparin': /^enoxaparin/i,
  'paracetamol': /^paracetamol/i,
  'tramadol': /^tramadol/i,
  'morphine': /^morphine/i,
};

export function catalogueDrugIdFor(packName: string): string | null {
  const name = packName.toLowerCase();
  const key = Object.keys(PACK_TO_CATALOGUE).find(k => name.startsWith(k));
  const first = name.split(/[\s(]/)[0];
  const hit = key
    ? PRESCRIBABLE_DRUGS.find(d => PACK_TO_CATALOGUE[key].test(d.genericName))
    : PRESCRIBABLE_DRUGS.find(d => d.genericName.toLowerCase().split(/[\s(/]/)[0] === first);
  return hit?.id ?? null;
}
