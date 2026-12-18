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

/** A ward round as the ward rounds page shows it: the documentation as text, the vitals as fields. */
export function wardRoundSnapshot(round: any): CommentItemSnapshot {
  const r = round || {};
  const list = (v: unknown) => (Array.isArray(v) ? v.map((x: any) => (typeof x === 'object' ? [x?.name, x?.dose, x?.frequency].map(str).filter(Boolean).join(' ') : str(x))).filter(Boolean).join(', ') : str(v));
  const lines: [string, unknown][] = [
    ['Complaint', r.chief_complaint], ['Subjective', r.subjective_complaints], ['Notes', r.clinical_notes],
    ['Examination', r.examination_findings], ['Impression', r.clinical_impression],
    ['Assessment', r.assessment_notes !== r.clinical_notes ? r.assessment_notes : ''],
    ['Wound', [r.wound_status, r.wound_notes].map(str).filter(Boolean).join(' — ')], ['Drain output', r.drain_output],
    ['Complications', r.complications], ['Medication changes', r.medication_changes], ['New medications', list(r.new_medications)],
    ['Stopped', list(r.stop_medications)], ['Labs', r.lab_notes], ['Investigations ordered', list(r.investigations_ordered)],
    ['Follow-up', r.follow_up_plan], ['Plan changes', list(r.plan_changes)], ['Treatment plan', r.treatment_plan_changes],
    ['Discharge plan', r.discharge_planning],
  ];
  const vitals: [string, unknown][] = [
    ['Status', r.progress_status], ['Temperature', r.temperature && `${r.temperature} °C`], ['Pulse', r.pulse && `${r.pulse}/min`],
    ['Blood pressure', r.bp_systolic ? `${r.bp_systolic}/${str(r.bp_diastolic) || '?'} mmHg` : r.blood_pressure],
    ['Respiratory rate', r.respiratory_rate && `${r.respiratory_rate}/min`], ['SpO2', r.spo2 && `${r.spo2}%`],
    ['Pain', r.pain_score ? `${r.pain_score}/10` : ''],
  ];
  return {
    kind: 'Ward round',
    at: when(r.round_date instanceof Date ? r.round_date.toISOString() : r.round_date),
    by: str(r.reviewing_doctor || r.reviewed_by) || null,
    text: lines.map(([k, v]) => [k, str(v)]).filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`).join('\n') || null,
    fields: vitals.map(([k, v]) => [k, str(v)] as [string, string]).filter(([, v]) => v),
  };
}

/** Who documented a ward round: the account when the server row has it, else the reviewing doctor's name. */
export function wardRoundSubmitter(round: any): { submitterId: string | null; submitterName: string | null } {
  const id = str(round?.user_id);
  return { submitterId: /^\d+$/.test(id) ? id : null, submitterName: str(round?.reviewing_doctor || round?.reviewed_by) || null };
}

const day = (v: unknown) => {
  const d = v ? new Date(v as any) : null;
  return d && !Number.isNaN(d.getTime()) ? d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) : '';
};

/** A discharge: the summary and instructions as text, the key facts as fields. */
export function dischargeSnapshot(d: any): CommentItemSnapshot {
  const x = d || {};
  const meds = (Array.isArray(x.medications_on_discharge) && x.medications_on_discharge.length ? x.medications_on_discharge : x.medications) || [];
  const medText = Array.isArray(meds)
    ? meds.map((m: any) => [m?.medication || m?.name, m?.dosage || m?.dose, m?.frequency, m?.duration && `for ${m.duration}`].map(str).filter(Boolean).join(' ')).filter(Boolean).join('; ')
    : '';
  const lines: [string, unknown][] = [
    ['Admitting diagnosis', x.admitting_diagnosis], ['Final diagnosis', x.final_diagnosis], ['Discharge plan', x.discharge_plans],
    ['Medications', medText], ['Instructions', x.discharge_instructions || x.ai_generated_instructions],
    ['Wound care', x.wound_care_instructions], ['Activity', x.activity_restrictions], ['Diet', x.dietary_recommendations],
    ['Warning signs', x.warning_signs], ['Follow-up', [x.follow_up_clinic, x.follow_up_instructions].map(str).filter(Boolean).join(' — ')],
  ];
  const fields: [string, unknown][] = [
    ['Admitted', day(x.admission_date)], ['Discharged', [day(x.discharge_date), str(x.discharge_time)].filter(Boolean).join(' ')],
    ['Length of stay', x.length_of_stay_days != null && x.length_of_stay_days !== '' ? `${x.length_of_stay_days} days` : ''],
    ['Status', str(x.discharge_status).replace(/_/g, ' ')], ['Destination', str(x.discharge_destination).replace(/_/g, ' ')],
    ['Follow-up date', day(x.follow_up_date)], ['Consultant', x.discharging_consultant],
  ];
  return {
    kind: 'Discharge',
    at: when(x.discharge_date instanceof Date ? x.discharge_date.toISOString() : x.discharge_date, x.created_at),
    by: str(x.discharging_doctor || x.prepared_by_name || x.created_by) || null,
    text: lines.map(([k, v]) => [k, str(v)]).filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`).join('\n') || null,
    fields: fields.map(([k, v]) => [k, str(v)] as [string, string]).filter(([, v]) => v),
  };
}

/** Who prepared a discharge: the account on server rows, else the written name. */
export function dischargeSubmitter(d: any): { submitterId: string | null; submitterName: string | null } {
  const id = str(d?.prepared_by);
  const name = [d?.prepared_by_name, d?.discharging_doctor, d?.created_by].map(str).find((v) => v && !/^\d+$/.test(v));
  return { submitterId: /^\d+$/.test(id) ? id : null, submitterName: name || null };
}

const asList = (v: unknown): any[] => {
  if (Array.isArray(v)) return v;
  if (typeof v === 'string' && v.trim().startsWith('[')) { try { const x = JSON.parse(v); return Array.isArray(x) ? x : []; } catch { return []; } }
  return [];
};
const itemName = (x: any, keys: string[]) => (typeof x === 'string' ? x : str(keys.map((k) => x?.[k]).find((v) => str(v))));

/** A treatment plan as the plan tab shows it. */
export function treatmentPlanSnapshot(plan: any): CommentItemSnapshot {
  const p = plan || {};
  const objectives = asList(p.objectives).map((o) => itemName(o, ['description', 'objective'])).filter(Boolean);
  const procedures = asList(p.procedures).map((x) => [itemName(x, ['name', 'procedure_name', 'description']), str(x?.notes)].filter(Boolean).join(' — ')).filter(Boolean);
  const medications = asList(p.medications).map((m) => [itemName(m, ['name', 'medication_name', 'drug']), str(m?.dose || m?.dosage), str(m?.route), str(m?.frequency), m?.duration ? `for ${str(m.duration)}` : ''].filter(Boolean).join(' ')).filter(Boolean);
  const investigations = asList(p.investigations).map((x) => itemName(x, ['investigation_name', 'name', 'test'])).filter(Boolean);
  const followUp = asList(p.follow_up_schedule).map((f) => itemName(f, ['description', 'schedule'])).filter(Boolean);
  const lines: [string, string][] = [
    ['Diagnosis', str(p.diagnosis || p.title)], ['Description', str(p.description)], ['Objectives', objectives.join('; ')],
    ['Procedures', procedures.join('; ')], ['Medications', medications.join('; ')], ['Investigations', investigations.join(', ')],
    ['Follow-up', followUp.join('; ')], ['Notes', str(p.notes)],
  ];
  const fields: [string, string][] = [
    ['Status', str(p.status)], ['Type', str(p.treatment_type)], ['Target date', day(p.target_date)],
  ];
  return {
    kind: 'Treatment plan',
    at: when(p.created_at),
    by: str(p.created_by_name || (/^\d+$/.test(str(p.created_by)) ? '' : p.created_by)) || null,
    text: lines.filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`).join('\n') || null,
    fields: fields.filter(([, v]) => v),
  };
}

/** Who wrote a treatment plan: server rows hold the account id in created_by; local ones a name. */
export function treatmentPlanSubmitter(plan: any): { submitterId: string | null; submitterName: string | null } {
  const by = str(plan?.created_by);
  const isId = /^\d+$/.test(by);
  return { submitterId: isId ? by : null, submitterName: str(plan?.created_by_name) || (isId ? '' : by) || null };
}
