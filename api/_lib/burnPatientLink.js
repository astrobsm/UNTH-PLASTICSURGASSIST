// Which patient a synced burn chart belongs to.
//
// The burn admission form used to put the HOSPITAL NUMBER in patient_id. Sync
// then ran parseInt over it, so "2024/015" became patient 2024 — a chart filed
// under the wrong person — and a number with letters first failed to save.
// The form now sends the patient's database id plus hospital_number; charts
// already queued on devices still carry the hospital number, so both are
// resolved here through the hospital number, never by guessing from digits.

const WHOLE_NUMBER = /^\d+$/;

/** A whole-number id, or null. parseInt would turn "2024/015" into 2024. */
export function strictIntId(value) {
  const s = String(value ?? '').trim();
  return WHOLE_NUMBER.test(s) ? Number(s) : null;
}

/**
 * @param {object} payload  snake_case burn_patients row from the device
 * @param {(hospitalNumber: string) => Promise<number[]>} findIds  patient ids with that hospital number
 * @returns {Promise<object>} the payload with patient_id set to a real patient id or null
 */
export async function resolveBurnPatientLink(payload, findIds) {
  const out = { ...payload };
  const given = String(out.hospital_number ?? '').trim();
  // New charts carry hospital_number; old ones carry it in patient_id.
  const hospitalNumber = given || String(out.patient_id ?? '').trim();
  const isLegacy = !given;
  if (!hospitalNumber) {
    out.patient_id = isLegacy ? null : strictIntId(out.patient_id);
    return out;
  }
  out.hospital_number = hospitalNumber;
  const ids = await findIds(hospitalNumber);
  if (ids.length === 1) {
    out.patient_id = ids[0];
  } else {
    // No match, or two patients share the number: keep the hospital number on
    // the chart and leave the link empty rather than pick one.
    out.patient_id = isLegacy ? null : (ids.length === 0 ? strictIntId(out.patient_id) : null);
  }
  return out;
}
