/**
 * The managing unit (specialty) chosen at admission, saved the same way the
 * patient profile's "Patient Classification & MDT Setup" saves it
 * (POST /mdt/set-patient-type), so the profile shows what was picked here.
 */
import { apiClient } from './apiClient';
import { canonicalSpecialty } from '../config/specialties';

export const HOME_UNIT = 'Burns, Plastic and Reconstructive Surgery';

export interface ManagingUnitsBody {
  patient_id: string | number;
  patient_type: 'consult';
  consulting_unit: string;
  referring_hospital?: string;
  specialties: string[];
  patient_name?: string;
  hospital_number?: string;
}

/**
 * What to send, or null when nothing beyond the default was chosen (our own
 * unit, no co-managing teams). Null leaves any classification the patient
 * already has untouched, so a readmission does not wipe an MDT setup.
 */
export function managingUnitsBody(
  patient: { id: string | number; name?: string; hospitalNumber?: string },
  primary: string,
  coManaging: string[],
  referringFrom?: string,
): ManagingUnitsBody | null {
  const main = canonicalSpecialty(primary) ?? primary.trim();
  const others = [...new Set(coManaging.map((u) => canonicalSpecialty(u) ?? u.trim()).filter((u) => u && u !== main))];
  if ((!main || main === HOME_UNIT) && others.length === 0) return null;
  return {
    patient_id: patient.id,
    patient_type: 'consult',
    consulting_unit: main || HOME_UNIT,
    ...(referringFrom ? { referring_hospital: referringFrom } : {}),
    specialties: others,
    patient_name: patient.name,
    hospital_number: patient.hospitalNumber,
  };
}

/** Saves (or queues when offline) the managing units. Returns false when there was nothing to save. */
export async function saveManagingUnits(body: ManagingUnitsBody | null): Promise<boolean> {
  if (!body) return false;
  await apiClient.saveOrQueue('/mdt/set-patient-type', body, 'POST');
  return true;
}
