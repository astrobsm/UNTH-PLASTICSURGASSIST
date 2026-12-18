/**
 * Copies of the item a consultant comments on, kept with the comment so the
 * dashboard card can show what was submitted (the record itself may live in
 * another table, on another device, or change later).
 */
import type { CommentItemSnapshot } from './clinicalUtils';

const str = (v: unknown) => (v == null ? '' : String(v)).trim();
const when = (...vs: unknown[]) => vs.map(str).find(Boolean) || null;

const ENCOUNTER_KIND: Record<string, string> = {
  admission: 'Admission', ward_round: 'Ward round', consultation: 'Consultation', procedure_note: 'Procedure note',
  clinic_visit: 'Clinic visit', emergency: 'Emergency',
};

/** The text of an encounter as the encounters list shows it. */
export function encounterText(enc: any): string {
  let parsed: any = enc?.soap;
  for (let i = 0; i < 2 && typeof parsed === 'string'; i++) { try { parsed = JSON.parse(parsed); } catch { break; } }
  const txt = typeof parsed === 'string' ? parsed : (parsed?.note || parsed?.subjective || parsed?.assessment || '');
  return str(txt || enc?.content || enc?.presenting_complaint || enc?.reasons_for_admission || enc?.notes);
}

export function encounterSnapshot(enc: any): CommentItemSnapshot {
  return {
    kind: ENCOUNTER_KIND[enc?._type] || 'Progress note',
    at: when(enc?.created_at),
    by: str(enc?.author || enc?.created_by || enc?.admitting_doctor) || null,
    text: encounterText(enc) || null,
  };
}

/** Results come as an object, a list of tests, or text. */
function resultFields(results: unknown): [string, string][] {
  if (Array.isArray(results)) {
    return results.slice(0, 40).map((r: any, i) => {
      const name = str(r?.test_name || r?.name) || `Test ${i + 1}`;
      const value = [str(r?.result_value ?? r?.result ?? r?.value), str(r?.unit), r?.flag ? `(${str(r.flag)})` : '']
        .filter(Boolean).join(' ');
      return [name, value] as [string, string];
    });
  }
  if (results && typeof results === 'object') {
    return Object.entries(results as Record<string, unknown>)
      .filter(([k]) => !['confidence', 'document_type'].includes(k))
      .slice(0, 40)
      .map(([k, v]) => [k.replace(/_/g, ' '), typeof v === 'object' ? JSON.stringify(v) : str(v)] as [string, string]);
  }
  return [];
}

export function investigationSnapshot(inv: any): CommentItemSnapshot {
  const tests = str(inv?.test_name);
  const notes = str(inv?.clinical_notes || inv?.clinical_indication);
  const fields = resultFields(inv?.results);
  const textResult = typeof inv?.results === 'string' ? str(inv.results) : '';
  return {
    kind: inv?.completed_at || inv?.result_date || fields.length || textResult ? 'Investigation result' : 'Investigation request',
    at: when(inv?.completed_at, inv?.result_date, inv?.ordered_at, inv?.created_at),
    by: str(inv?.ordered_by_name || inv?.ordered_by_username || inv?.uploaded_by) || null,
    text: [tests && `Tests: ${tests}`, notes && notes !== tests && `Indication: ${notes}`, textResult, str(inv?.ocr_text).slice(0, 2000)]
      .filter(Boolean).join('\n') || null,
    fields,
  };
}

/** Who submitted an investigation: lab orders carry the user id, uploads only a name. */
export function investigationSubmitter(inv: any): { submitterId: string | null; submitterName: string | null } {
  const id = inv?._type === 'upload' ? null : inv?.ordered_by;
  return {
    submitterId: id != null && /^\d+$/.test(String(id)) ? String(id) : null,
    submitterName: str(inv?.ordered_by_name || inv?.ordered_by_username || inv?.uploaded_by) || null,
  };
}

export function photoSnapshot(photo: { ref: string; caption?: string | null; capturedAt?: string | null; takenBy?: string | null }): CommentItemSnapshot {
  return {
    kind: 'Clinical photograph',
    at: when(photo.capturedAt),
    by: str(photo.takenBy) || null,
    text: str(photo.caption) || null,
    photo_ref: photo.ref,
  };
}

const VITAL_LABELS: [string, string, string][] = [
  ['temperature', 'Temperature', '°C'], ['bp', 'Blood pressure', 'mmHg'], ['pulse', 'Pulse', '/min'],
  ['respiratory_rate', 'Respiratory rate', '/min'], ['spo2', 'SpO2', '%'], ['blood_sugar', 'Blood sugar', ''],
  ['urine_output', 'Urine output', 'ml'], ['pain_score', 'Pain score', '/10'],
];

export function vitalsSnapshot(latest: any): CommentItemSnapshot {
  const v = { ...(latest || {}) };
  if (v.bp_systolic || v.bp_diastolic) v.bp = `${str(v.bp_systolic) || '?'}/${str(v.bp_diastolic) || '?'}`;
  return {
    kind: 'Vital signs',
    at: when(v.date, v.recorded_at, v.created_at, v.timestamp),
    by: str(v.recorded_by || v.recorded_by_name || v.nurse_name) || null,
    fields: VITAL_LABELS.filter(([k]) => str(v[k])).map(([k, label, unit]) => [label, `${str(v[k])}${unit ? ` ${unit}` : ''}`]),
  };
}

/** The person who recorded the latest vitals ("Name (OCR)" -> "Name"). */
export function vitalsSubmitter(latest: any): string | null {
  return str(latest?.recorded_by).replace(/\s*\([^)]*\)\s*$/, '') || null;
}

/** Who wrote an encounter: a user id when the record holds one, else the written name. */
export function encounterSubmitter(enc: any): { submitterId: string | null; submitterName: string | null } {
  const ids = [enc?.user_id, enc?.created_by].map(str).filter((v) => /^\d+$/.test(v));
  const name = [enc?.author, enc?.created_by_name, enc?.created_by, enc?.admitting_doctor].map(str).find((v) => v && !/^\d+$/.test(v));
  return { submitterId: ids[0] || null, submitterName: name || null };
}
