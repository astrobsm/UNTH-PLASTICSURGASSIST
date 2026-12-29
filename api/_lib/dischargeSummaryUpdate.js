/**
 * Editing a discharge summary (PUT /discharge-summaries?action=update).
 *
 * The table carries two generations of column names: the first setup made
 * `procedures` and `condition_on_discharge`; a later migration added
 * `procedures_performed` and `condition_at_discharge`, which is what saving
 * (INSERT) and every reader use. The old update wrote to the first pair, so a
 * corrected procedure list or condition was stored where nothing reads it.
 *
 * Each field is accepted in camelCase (the original API) or snake_case (the
 * shape the app saves and the device sync sends). Only fields present (and
 * not null) in the body are changed; everything else is kept.
 */

const JSON_FIELDS = new Set(['secondary_diagnoses', 'comorbidities', 'procedures_performed', 'investigations', 'discharge_medications', 'referrals', 'warning_symptoms']);

/** column → names accepted in the body (first one present wins). */
export const UPDATE_FIELDS = {
  primary_diagnosis: ['primaryDiagnosis', 'primary_diagnosis'],
  secondary_diagnoses: ['secondaryDiagnoses', 'secondary_diagnoses'],
  comorbidities: ['comorbidities'],
  hospital_course: ['hospitalCourse', 'hospital_course'],
  procedures_performed: ['procedures', 'proceduresPerformed', 'procedures_performed'],
  investigations: ['investigations'],
  discharge_medications: ['dischargeMedications', 'discharge_medications'],
  follow_up_instructions: ['followUpInstructions', 'follow_up_instructions'],
  follow_up_date: ['followUpDate', 'follow_up_date'],
  follow_up_clinic: ['followUpClinic', 'follow_up_clinic'],
  dietary_advice: ['dietaryAdvice', 'dietary_advice'],
  activity_restrictions: ['activityRestrictions', 'activity_restrictions'],
  wound_care_instructions: ['woundCareInstructions', 'wound_care_instructions'],
  warning_symptoms: ['warningSymptoms', 'warning_symptoms'],
  referrals: ['referrals'],
  condition_at_discharge: ['conditionOnDischarge', 'conditionAtDischarge', 'condition_at_discharge', 'condition_on_discharge'],
  discharge_type: ['dischargeType', 'discharge_type'],
  discharging_doctor: ['dischargingDoctor', 'discharging_doctor'],
  discharging_consultant: ['dischargingConsultant', 'discharging_consultant'],
  notes: ['notes'],
};

// Missing or null leaves the stored value as it is (as the old COALESCE update did).
const has = (o, k) => Object.prototype.hasOwnProperty.call(o, k) && o[k] != null;

/** The UPDATE for the fields present in `body`, or null when there is nothing to change. */
export function buildSummaryUpdate(summaryId, body) {
  const sets = [];
  const params = [];
  for (const [column, names] of Object.entries(UPDATE_FIELDS)) {
    const name = names.find((n) => has(body || {}, n));
    if (!name) continue;
    let v = body[name];
    if (JSON_FIELDS.has(column)) v = typeof v === 'string' ? v : JSON.stringify(v);
    else if (column === 'follow_up_date') v = v ? String(v).slice(0, 10) : null;
    else if (v != null && typeof v === 'object') {
      const text = (x) => (x && typeof x === 'object' ? Object.values(x).filter((y) => y != null && y !== '').join(' · ') : String(x ?? ''));
      v = Array.isArray(v) ? v.map(text).filter(Boolean).join('; ') : text(v);
    }
    params.push(v);
    sets.push(`${column} = $${params.length}`);
  }
  if (!sets.length) return null;
  params.push(summaryId);
  return {
    sql: `UPDATE discharge_summaries SET ${sets.join(', ')}, updated_at = CURRENT_TIMESTAMP WHERE id = $${params.length} RETURNING *`,
    params,
  };
}
