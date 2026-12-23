/**
 * Builds the patient briefing deck from the record. PURE: no database, no
 * network, no clock (`now` is passed in). The same record always gives the
 * same slides.
 *
 * Every clinical sentence on a slide is quoted from the record (doctors' notes
 * are quoted, never reworded) or comes from the app's drug database. The only
 * words written here are slide titles, table headings and presenter notes;
 * the notes say what to check with the team and never give clinical advice.
 * No AI writes any part of the deck.
 *
 * The "Course" slides are the resident's walk-through: every dated entry in
 * the record (admission, notes, ward rounds, plans, prescriptions, labs,
 * operations, wound assessments, photographs, MDT entries...) oldest first,
 * one day at a time.
 */
import type {
  BriefingData, BPrescription, BWoundAssessment, BVital, BLabResult, BTreatmentPlan, BWardRound,
} from './data';
import type { Briefing, ChartSeries, Slide, SlideBlock } from './types';
import { briefingKind } from './types';
import {
  DAY, PER_SLIDE, ROWS_PER_SLIDE, ageText, clean, fmtDate, fmtDateTime, paged, pagedRows, quoteChunks, series, titleCase, toDate, uniq,
} from './paging';

/** A clinic briefing shows the doctors' reviews of the last 90 days. */
export const OUTPATIENT_REVIEW_DAYS = 90;
/** Lab trend window. */
export const LAB_TREND_DAYS = 90;
/** At most this many analytes get a trend chart. */
export const MAX_LAB_CHARTS = 8;
/** Recent reviews shown in full (the Course slides hold every one). */
export const RECENT_REVIEWS = 5;
/** Clinical photographs on the photo slide. */
export const RECENT_PHOTOS = 6;

const CLOSED = /^(discontinued|stopped|completed|cancelled|canceled|withdrawn|resolved|entered_in_error|inactive|expired)$/i;
const DONE_SURGERY = /^(completed|done)$/i;

const num = (v: unknown): number | null => {
  if (v == null || v === '') return null;
  const n = typeof v === 'number' ? v : parseFloat(String(v));
  return Number.isFinite(n) ? n : null;
};
const list = (v: unknown): string[] => {
  if (v == null) return [];
  if (Array.isArray(v)) return uniq(v.map((x) => (typeof x === 'string' ? x : x && typeof x === 'object' ? textOf(x) : String(x))));
  if (typeof v === 'string') {
    const t = v.trim();
    if (t.startsWith('[')) { try { return list(JSON.parse(t)); } catch { /* plain text */ } }
    return uniq(t.split(/\s*[,;\n]\s*/));
  }
  return [];
};
/** The words of a structured entry (objective, review, procedure) without inventing any. */
function textOf(o: any): string {
  if (!o || typeof o !== 'object') return clean(o);
  const main = clean(o.text ?? o.title ?? o.name ?? o.description ?? o.objective ?? o.procedure ?? o.test ?? o.label ?? o.note ?? o.notes);
  const when = fmtDate(o.date ?? o.due_date ?? o.scheduled_date ?? o.review_date);
  const status = clean(o.status);
  return [main, when && `(${when})`, status && !main.toLowerCase().includes(status.toLowerCase()) ? `— ${titleCase(status)}` : ''].filter(Boolean).join(' ');
}
const quote = (s: unknown) => { const t = clean(s); return t ? `“${t}”` : ''; };
const by = (name: unknown, role?: unknown) => {
  const n = clean(name); const r = clean(role);
  return n ? (r ? `${n} (${titleCase(r)})` : n) : '';
};
const t = (v: unknown) => toDate(v)?.getTime() ?? NaN;

function patientName(d: BriefingData) {
  const p = d.patient;
  return clean(p.full_name) || clean(`${clean(p.first_name)} ${clean(p.last_name)}`) || `Patient ${p.hospital_number || p.id}`;
}

/** One row per medicine (batch rows are spread out). */
export function medicineRows(rx: BPrescription[]): { name: string; dose: string; route: string; freq: string; start: string; by: string; status: string; at: number }[] {
  const out: ReturnType<typeof medicineRows> = [];
  for (const r of rx) {
    const base = { start: fmtDate(r.prescribed_at), by: clean(r.prescribed_by), status: clean(r.status), at: t(r.prescribed_at) };
    if (Array.isArray(r.prescriptions) && r.prescriptions.length) {
      for (const m of r.prescriptions) {
        const name = clean(m.medication_name ?? m.medication ?? m.name);
        if (name) out.push({ ...base, name, dose: clean(m.dosage ?? m.dose), route: clean(m.route), freq: clean(m.frequency) });
      }
    } else if (clean(r.medication_name)) {
      out.push({ ...base, name: clean(r.medication_name), dose: clean(r.dosage), route: clean(r.route), freq: clean(r.frequency) });
    }
  }
  return out;
}

const isAbnormal = (flag: unknown) => { const f = clean(flag).toLowerCase(); return !!f && f !== 'normal'; };
const flagLabel = (flag: unknown) => {
  const f = clean(flag).toLowerCase();
  if (!f || f === 'normal') return '';
  if (f.startsWith('critical')) return `⚠ ${titleCase(f)}`;
  return titleCase(f);
};

/** The words of a ward round, field by field, as written. */
function roundLines(r: BWardRound): [string, string][] {
  let findings: Record<string, unknown> = {};
  if (r.findings && typeof r.findings === 'object') findings = r.findings as Record<string, unknown>;
  else if (typeof r.findings === 'string') { try { const o = JSON.parse(r.findings); if (o && typeof o === 'object') findings = o; } catch { findings = { notes: r.findings }; } }
  const pick = (k: keyof BWardRound) => clean(r[k] as unknown) || clean(findings[k as string]);
  const rows: [string, string][] = [
    ['Complaint', pick('chief_complaint')],
    ['Notes', pick('clinical_notes')],
    ['Examination', pick('examination_findings')],
    ['Wound', pick('wound_notes')],
    ['Assessment', pick('assessment_notes') || pick('clinical_impression')],
    ['Progress', pick('progress_status')],
    ['Complications', pick('complications')],
    ['Labs', pick('lab_notes')],
    ['Medicine changes', pick('medication_changes')],
    ['New orders', pick('new_orders')],
    ['Investigations ordered', pick('investigations_ordered')],
    ['Procedures planned', pick('procedures_planned')],
    ['Plan', pick('follow_up_plan') || clean(r.plan)],
    ['Consultant', clean(r.consultant_feedback)],
    ['Nursing', clean(r.nursing_notes)],
    ['Next review', fmtDate(r.next_review_date)],
  ];
  return rows.filter(([, v]) => v);
}

/** Splits key-value rows over slides by text length so nothing overflows. */
function kvSlides(base: Omit<Slide, 'blocks'>, rows: [string, string][], maxChars = 900): Slide[] {
  const pieces: [string, string][] = [];
  for (const [k, v] of rows) quoteChunks(v, 450).forEach((c, i) => pieces.push([i ? `${k} (cont.)` : k, c]));
  const pages: [string, string][][] = [];
  let cur: [string, string][] = []; let len = 0;
  for (const r of pieces) {
    if (cur.length && (len + r[1].length > maxChars || cur.length >= ROWS_PER_SLIDE)) { pages.push(cur); cur = []; len = 0; }
    cur.push(r); len += r[1].length;
  }
  if (cur.length) pages.push(cur);
  return pages.map((rowsOnPage, i) => ({
    ...base, id: i ? `${base.id}-${i + 1}` : base.id,
    title: pages.length > 1 ? `${base.title} (${i + 1} of ${pages.length})` : base.title,
    blocks: [{ kind: 'kv', rows: rowsOnPage }], notes: i ? [] : base.notes,
  }));
}

/** Bullet slides where each bullet is at most ~450 characters (long quotes continue on the next bullet). */
function quoteSlides(base: Omit<Slide, 'blocks'>, items: string[], heading?: string, maxChars = 1100): Slide[] {
  const pieces = items.flatMap((x) => quoteChunks(x, 450));
  const pages: string[][] = [];
  let cur: string[] = []; let len = 0;
  for (const x of pieces) {
    if (cur.length && (len + x.length > maxChars || cur.length >= PER_SLIDE)) { pages.push(cur); cur = []; len = 0; }
    cur.push(x); len += x.length;
  }
  if (cur.length) pages.push(cur);
  return pages.map((part, i) => ({
    ...base, id: i ? `${base.id}-${i + 1}` : base.id,
    title: pages.length > 1 ? `${base.title} (${i + 1} of ${pages.length})` : base.title,
    blocks: [{ kind: 'bullets', heading: i ? undefined : heading, items: part }], notes: i ? [] : base.notes,
  }));
}

// ── Course (chronological) ────────────────────────────────────────────────
export interface CourseEntry { at: number; kind: string; who: string; text: string }

/** Every dated entry in the record, oldest first. */
export function courseEntries(d: BriefingData): CourseEntry[] {
  const out: CourseEntry[] = [];
  const add = (when: unknown, kind: string, who: unknown, ...parts: unknown[]) => {
    const at = t(when);
    const text = parts.map(clean).filter(Boolean).join(' · ');
    if (Number.isFinite(at) && text) out.push({ at, kind, who: clean(who), text });
  };
  const a = d.admission;
  if (a) {
    add(a.admission_date && a.admission_time ? `${String(a.admission_date).slice(0, 10)}T${a.admission_time}` : a.admission_date ?? a.created_at,
      'Admitted', a.admitting_doctor,
      [clean(a.ward_location), clean(a.bed_number) && `bed ${clean(a.bed_number)}`].filter(Boolean).join(', '),
      a.reasons_for_admission && `Reason: ${quote(a.reasons_for_admission)}`,
      a.presenting_complaint && `Complaint: ${quote(a.presenting_complaint)}`,
      a.provisional_diagnosis && `Provisional diagnosis: ${quote(a.provisional_diagnosis)}`,
      a.examination_findings && `Examination: ${quote(a.examination_findings)}`,
      a.initial_management_plan && `Plan: ${quote(a.initial_management_plan)}`);
  }
  for (const n of d.progressNotes ?? []) {
    const s = n.soap ?? {};
    add(n.date ?? n.created_at, titleCase(clean(n.type) || 'Progress note'), by(n.author, n.author_role),
      s.subjective && `S: ${quote(s.subjective)}`, s.objective && `O: ${quote(s.objective)}`,
      s.assessment && `A: ${quote(s.assessment)}`, s.plan && `P: ${quote(s.plan)}`, s.note && quote(s.note));
  }
  for (const r of d.wardRounds ?? []) {
    const when = r.round_date && r.round_time ? `${String(r.round_date).slice(0, 10)}T${r.round_time}` : r.round_date;
    add(when, titleCase(clean(r.round_type) || 'Ward round'), by(r.reviewing_doctor, r.doctor_role),
      ...roundLines(r).map(([k, v]) => `${k}: ${k === 'Next review' ? v : quote(v)}`));
  }
  for (const e of d.encounters ?? []) {
    add(e.created_at, titleCase(clean(e.encounter_type) || 'Encounter'), by(e.created_by_name, e.created_by_role),
      quote(e.narrative || e.summary), e.signed_by_name && `Signed by ${clean(e.signed_by_name)}`);
  }
  for (const p of d.treatmentPlans ?? []) {
    add(p.created_at, 'Treatment plan', p.created_by_name ?? p.created_by, clean(p.title) || clean(p.diagnosis), p.description && quote(p.description));
  }
  for (const s of d.scribePlans ?? []) {
    if (/approved|signed/i.test(clean(s.status)) && clean(s.approved_plan || s.plan)) add(s.reviewed_at, 'Plan approved', s.reviewed_by_name, quote(s.approved_plan || s.plan));
  }
  for (const m of medicineRows(d.prescriptions ?? [])) {
    add(Number.isFinite(m.at) ? new Date(m.at) : null, 'Prescribed', m.by, [m.name, m.dose, m.route, m.freq].filter(Boolean).join(' '));
  }
  for (const o of d.labOrders ?? []) add(o.ordered_at, 'Lab request', o.ordered_by_name, clean(o.test_name) || clean(o.test_type), o.priority && titleCase(clean(o.priority)), o.clinical_notes && quote(o.clinical_notes));
  for (const r of d.labResults ?? []) {
    add(r.result_date, 'Lab result', r.verified_by, `${clean(r.test_name)}: ${clean(r.result_value)} ${clean(r.unit)}`.trim(), r.reference_range && `range ${clean(r.reference_range)}`, flagLabel(r.abnormal_flag), r.comments && quote(r.comments));
  }
  for (const u of d.uploads ?? []) add(u.created_at, u.upload_type === 'form' ? 'Request form uploaded' : 'Result uploaded', u.uploaded_by, clean(u.test_name) || clean(u.file_name), u.results && quote(u.results));
  for (const s of d.surgeries ?? []) {
    add(s.scheduled_date, DONE_SURGERY.test(clean(s.status)) ? 'Operation' : 'Operation booked', s.primary_surgeon,
      clean(s.procedure_name), s.is_emergency ? 'Emergency' : '', s.anesthesia_type && `Anaesthesia: ${clean(s.anesthesia_type)}`,
      s.status && titleCase(clean(s.status)), s.pre_op_notes && `Pre-op: ${quote(s.pre_op_notes)}`, s.post_op_notes && `Post-op: ${quote(s.post_op_notes)}`);
  }
  for (const g of d.grafts ?? []) add(g.operation_date, 'Skin graft', '', clean(g.graft_type), g.status && titleCase(clean(g.status)), g.notes && quote(g.notes));
  for (const x of d.transfusions ?? []) add(x.transfusion_date, 'Blood transfusion', x.administered_by, x.total_units != null && `${clean(x.total_units)} unit(s)`, x.indication && `Indication: ${quote(x.indication)}`, x.complications && `Complications: ${quote(x.complications)}`);
  const woundName = new Map((d.wounds ?? []).map((w) => [String(w.id), woundLabel(w)]));
  for (const w of d.woundAssessments ?? []) {
    const area = num(w.area_cm2);
    add(w.assessed_at, 'Wound assessment', w.assessed_by, woundName.get(String(w.wound_id)) ?? 'Wound',
      area != null && `area ${area.toFixed(1)} cm²`, tissueText(w), w.clinical_description && quote(w.clinical_description),
      w.dressing_type && `Dressing: ${clean(w.dressing_type)}${w.dressing_frequency ? `, ${clean(w.dressing_frequency)}` : ''}`, w.notes && quote(w.notes));
  }
  for (const p of d.photos ?? []) add(p.capturedAt, 'Clinical photograph', p.takenBy, clean(p.caption) || 'Photograph');
  for (const m of d.mdtDocs ?? []) add(m.created_at, `MDT: ${clean(m.team_name) || 'team'}`, by(m.documenter_name, m.documenter_role), m.documentation_type && titleCase(clean(m.documentation_type)), quote(m.content));
  for (const r of d.risks ?? []) add(r.assessed_at ?? r.created_at, 'Risk score', r.assessed_by, riskLabel(r.assessment_type), r.total_score != null && `score ${clean(r.total_score)}`, r.risk_level && titleCase(clean(r.risk_level)));
  for (const x of d.transfers ?? []) add(x.transfer_date ?? x.created_at, 'Ward move', x.authorized_by, `${clean(x.from_ward) || '?'} → ${clean(x.to_ward)}${x.to_bed ? `, bed ${clean(x.to_bed)}` : ''}`, x.reason && quote(x.reason));
  for (const x of d.discharges ?? []) add(x.discharge_date, 'Discharged', x.discharging_doctor, x.discharge_type && titleCase(clean(x.discharge_type)), (x.final_diagnosis || x.primary_diagnosis) && `Diagnosis: ${quote(x.final_diagnosis || x.primary_diagnosis)}`, x.hospital_course && quote(x.hospital_course), x.notes && quote(x.notes));
  for (const k of ['assessments', 'meal_plans'] as const) {
    for (const n of d.nutrition?.[k] ?? []) add(n.created_at, k === 'meal_plans' ? 'Nutrition plan' : 'Nutrition assessment', n.created_by_name, n.summary && quote(n.summary), n.status && titleCase(clean(n.status)));
  }
  return out.sort((x, y) => x.at - y.at || x.kind.localeCompare(y.kind));
}

const dayKey = (ms: number) => { const d = new Date(ms); return `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}`; };
const hhmm = (ms: number) => new Date(ms).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });

function courseSlides(d: BriefingData, now: Date): Slide[] {
  // Planned future events are on their own slides (procedures, review dates).
  const entries = courseEntries(d).filter((e) => e.at <= now.getTime());
  if (!entries.length) return [];
  const admitted = toDate(d.admission?.admission_date);
  const startOfDay = (ms: number) => { const x = new Date(ms); x.setHours(0, 0, 0, 0); return x.getTime(); };
  const byDay = new Map<string, CourseEntry[]>();
  for (const e of entries) { const k = dayKey(e.at); (byDay.get(k) ?? byDay.set(k, []).get(k)!).push(e); }
  const out: Slide[] = [];
  for (const [key, day] of byDay) {
    const first = day[0].at;
    const dayNo = admitted ? Math.round((startOfDay(first) - startOfDay(admitted.getTime())) / DAY) : null;
    const label = dayNo == null ? fmtDate(first) : dayNo < 0 ? `${fmtDate(first)} (before admission)` : `Day ${dayNo} · ${fmtDate(first)}`;
    const items = day.map((e) => {
      const time = new Date(e.at).getHours() || new Date(e.at).getMinutes() ? `${hhmm(e.at)} · ` : '';
      return `${time}${e.kind}${e.who ? ` (${e.who})` : ''}: ${e.text}`;
    });
    out.push(...quoteSlides({ id: `course-${key}`, section: 'course', title: 'Course', subtitle: label, notes: [] }, items).map((s) => ({ ...s, subtitle: label })));
  }
  if (out[0]) out[0].notes = ['Walk the team through the course day by day; every line is quoted from the record.', 'Ask whether anything that happened is missing from the record.'];
  return out;
}

// ── Wounds ────────────────────────────────────────────────────────────────
function woundLabel(w: { label?: unknown; anatomical_location?: unknown; body_side?: unknown; wound_type?: unknown }) {
  const site = [clean(w.body_side), clean(w.anatomical_location)].filter(Boolean).join(' ');
  return clean(w.label) || site || titleCase(clean(w.wound_type)) || 'Wound';
}
function tissueText(w: BWoundAssessment) {
  const parts = ([['granulation', w.granulation_pct], ['slough', w.slough_pct], ['necrotic', w.necrotic_pct], ['epithelial', w.epithelial_pct]] as const)
    .map(([k, v]) => (num(v) != null && num(v)! > 0 ? `${num(v)}% ${k}` : '')).filter(Boolean);
  return parts.join(', ');
}
const HEALING_LABEL: Record<string, string> = { improving: 'Improving', stagnant: 'Stalled', worsening: 'Worsening', healed: 'Healed', insufficient_data: 'Too few measurements' };

const RISK_NAMES: Record<string, string> = {
  dvt: 'DVT risk (Caprini)', pressure_sore: 'Pressure sore risk (Braden)', nutritional: 'Nutrition risk', stop_bang: 'STOP-BANG',
  airway: 'Airway red flags', frailty_cfs: 'Clinical Frailty Scale', morse_falls: 'Falls risk (Morse)', waterlow: 'Waterlow',
};
const riskLabel = (type: unknown) => RISK_NAMES[clean(type)] ?? titleCase(clean(type) || 'Risk score');
const HIGH_RISK = /high|severe|very|positive|red/i;

// ── The deck ──────────────────────────────────────────────────────────────
export function buildBriefing(d: BriefingData, now: Date): Briefing {
  const p = d.patient;
  const a = d.admission ?? null;
  const outpatient = !a;
  const name = patientName(d);
  const where = a ? [clean(a.ward_location) || 'Ward not recorded', clean(a.bed_number) && `bed ${clean(a.bed_number)}`].filter(Boolean).join(', ') : 'Clinic';
  const admittedAt = toDate(a?.admission_date);
  const since = outpatient ? now.getTime() - OUTPATIENT_REVIEW_DAYS * DAY : admittedAt?.getTime() ?? -Infinity;
  const slides: Slide[] = [];
  const kind = briefingKind({ outpatient });

  // 1 Title
  slides.push({
    id: 'title', section: 'title', title: name, subtitle: kind,
    blocks: [{ kind: 'kv', rows: ([
      ['Where', where],
      ['Hospital number', clean(p.hospital_number)],
      ['Unit', d.hospitalName || 'Burns, Plastic and Reconstructive Surgery, UNTH'],
      ['Built', fmtDateTime(now)],
    ] as [string, string][]).filter(([, v]) => v) }],
    notes: ['Introduce the patient and who is presenting.'],
  });

  // 2 At a glance
  const consultant = clean(a?.team_consultant_name) || clean(a?.admitting_consultant) || clean(p.consultant_in_charge);
  const mainDx = clean(a?.provisional_diagnosis) || clean(p.primary_diagnosis);
  const doneOps = (d.surgeries ?? []).filter((s) => DONE_SURGERY.test(clean(s.status)) && toDate(s.actual_end_time ?? s.scheduled_date))
    .sort((x, y) => t(y.actual_end_time ?? y.scheduled_date) - t(x.actual_end_time ?? x.scheduled_date));
  const lastOp = doneOps[0];
  const pod = lastOp ? Math.floor((now.getTime() - t(lastOp.actual_end_time ?? lastOp.scheduled_date)) / DAY) : null;
  const glance: [string, string][] = ([
    ['Age', ageText(p.dob ?? p.date_of_birth, now)],
    ['Sex', titleCase(clean(p.gender ?? p.sex))],
    ['Hospital number', clean(p.hospital_number)],
    ['Blood group / genotype', [clean(p.blood_group), clean(p.genotype)].filter(Boolean).join(' / ')],
    ['Admitted', admittedAt ? `${fmtDate(admittedAt)} (day ${Math.max(0, Math.floor((now.getTime() - admittedAt.getTime()) / DAY))})` : ''],
    ['Ward / bed', a ? where : ''],
    ['Route of admission', titleCase(clean(a?.route_of_admission))],
    ['Main diagnosis', mainDx],
    ['Consultant', consultant],
    ['Firm', clean(a?.assigned_unit)],
    ['Managing unit', clean(d.mdt?.consulting_unit)],
    ['Co-managing', (d.mdt?.specialties ?? []).join(', ')],
    ['Last operation', lastOp ? `${clean(lastOp.procedure_name)} (${fmtDate(lastOp.actual_end_time ?? lastOp.scheduled_date)}${pod != null && pod >= 0 ? `, post-op day ${pod}` : ''})` : ''],
  ] as [string, string][]).filter(([, v]) => v);
  slides.push(...kvSlides({ id: 'glance', section: 'glance', title: 'At a glance', notes: ['Confirm the details match the patient in front of the team.'] }, glance));

  // 3 Safety
  const safety: SlideBlock[] = [];
  const allergies = list(p.allergies).filter((x) => !/^(nil|none|nkda|no known.*)$/i.test(x));
  if (allergies.length) safety.push({ kind: 'callout', tone: 'danger', text: `Allergies: ${allergies.join(', ')}` });
  const latestRisk = new Map<string, NonNullable<BriefingData['risks']>[number]>();
  for (const r of [...(d.risks ?? [])].sort((x, y) => t(y.assessed_at ?? y.created_at) - t(x.assessed_at ?? x.created_at))) {
    const k = clean(r.assessment_type); if (k && !latestRisk.has(k)) latestRisk.set(k, r);
  }
  for (const r of latestRisk.values()) {
    if (HIGH_RISK.test(clean(r.risk_level))) safety.push({ kind: 'callout', tone: 'warn', text: `${riskLabel(r.assessment_type)}: ${clean(r.total_score)} — ${titleCase(clean(r.risk_level))} (${fmtDate(r.assessed_at ?? r.created_at)})` });
  }
  const latestByWound = latestAssessments(d.woundAssessments ?? []);
  for (const [wid, w] of latestByWound) {
    const signs = (w.signs_of_infection ?? []).map(clean).filter((x) => x && !/^none$/i.test(x));
    if (signs.length) {
      const wound = (d.wounds ?? []).find((x) => String(x.id) === wid);
      safety.push({ kind: 'callout', tone: 'warn', text: `${wound ? woundLabel(wound) : 'Wound'}: signs of infection recorded ${fmtDate(w.assessed_at)}: ${signs.join(', ')}` });
    }
  }
  for (const pr of d.problems ?? []) if (pr.dangerous && !CLOSED.test(clean(pr.status))) safety.push({ kind: 'callout', tone: 'danger', text: `Dangerous problem: ${clean(pr.label)}` });
  if (safety.length) {
    for (let i = 0; i < safety.length; i += 5) {
      slides.push({ id: i ? `safety-${i / 5 + 1}` : 'safety', section: 'safety', title: safety.length > 5 ? `Safety alerts (${i / 5 + 1} of ${Math.ceil(safety.length / 5)})` : 'Safety alerts', blocks: safety.slice(i, i + 5), notes: i ? [] : ['Check the allergy band and the risk-score actions are in place.'] });
    }
  } else {
    slides.push({ id: 'safety', section: 'safety', title: 'Safety alerts', blocks: [{ kind: 'callout', tone: 'info', text: 'No allergies, high risk scores or infection signs are recorded.' }], notes: ['Confirm with the patient that there are truly no allergies.'] });
  }

  // 4 Diagnosis
  const dx = uniq([
    a?.provisional_diagnosis && `Provisional (admission): ${clean(a.provisional_diagnosis)}`,
    p.primary_diagnosis && `Primary: ${clean(p.primary_diagnosis)}`,
    ...list(p.secondary_diagnoses).map((x) => `Secondary: ${x}`),
    ...list(p.comorbidities).map((x) => `Comorbidity: ${x}`),
    ...(d.discharges ?? []).map((x) => (x.final_diagnosis || x.primary_diagnosis) && `At discharge ${fmtDate(x.discharge_date)}: ${clean(x.final_diagnosis || x.primary_diagnosis)}`),
  ]);
  slides.push(...paged({ id: 'diagnosis', section: 'diagnosis', title: 'Diagnosis', notes: ['Agree the working diagnosis for today.'] }, dx, (items) => [{ kind: 'bullets', items }]));

  // 5 Problems
  const problems = (d.problems ?? []).filter((x) => !/^withdrawn$/i.test(clean(x.status)));
  const problemLines = problems.map((pr) => {
    const r = pr.last_review;
    const review = r && (clean(r.note) || clean(r.status)) ? ` Latest review${r.at ? ` ${fmtDate(r.at)}` : ''}${r.by ? ` by ${clean(r.by)}` : ''}: ${r.note ? quote(r.note) : titleCase(clean(r.status))}` : '';
    return `${pr.dangerous ? '⚠ ' : ''}${clean(pr.label)} — ${titleCase(clean(pr.status) || 'active')}.${review}`;
  });
  slides.push(...quoteSlides({ id: 'problems', section: 'problems', title: 'Problems', notes: ['Go through each problem: is it better, the same or worse today?'] }, problemLines));

  // 6 Aims of treatment (treatment plans, open plan items, approved plans)
  const plans = [...(d.treatmentPlans ?? [])].sort((x, y) => Number(CLOSED.test(clean(x.status))) - Number(CLOSED.test(clean(y.status))) || t(y.created_at) - t(x.created_at));
  for (const pl of plans) slides.push(...planSlides(pl));
  const openItems = (d.planItems ?? []).filter((x) => !CLOSED.test(clean(x.status)) && !/^done$/i.test(clean(x.status)));
  slides.push(...quoteSlides({ id: 'plan-items', section: 'aims', title: 'Open plan items', notes: ['Who is doing each item, and by when?'] },
    openItems.map((x) => `${titleCase(clean(x.kind) || 'Item')}: ${clean(x.text)}${x.priority ? ` (${clean(x.priority)})` : ''}${x.reason ? ` — ${quote(x.reason)}` : ''}`)));
  const approved = (d.scribePlans ?? []).filter((s) => /approved|signed/i.test(clean(s.status)) && clean(s.approved_plan || s.plan))
    .sort((x, y) => t(y.reviewed_at) - t(x.reviewed_at)).slice(0, 1);
  for (const s of approved) {
    slides.push(...quoteSlides({ id: `scribe-plan-${s.id}`, section: 'aims', title: 'Approved plan', subtitle: [fmtDate(s.reviewed_at), clean(s.reviewed_by_name)].filter(Boolean).join(' · '), notes: [] }, [quote(s.approved_plan || s.plan)]));
  }

  // 7 Team
  const team = (d.team ?? []).filter((m) => clean(m.name));
  slides.push(...pagedRows({ id: 'team', section: 'team', title: 'The team', notes: ['Confirm who is on call for this patient today.'] },
    ['Name', 'Role'], team.map((m) => [clean(m.name), clean(m.roleLabel) || titleCase(clean(m.role))])));

  // 8 Medicines
  const meds = medicineRows(d.prescriptions ?? []);
  const active = meds.filter((m) => !CLOSED.test(m.status));
  slides.push(...pagedRows({ id: 'medicines', section: 'medicines', title: 'Medicines', notes: ['Check each medicine on the chart against this list.', 'Confirm the doses due today were given.'] },
    ['Medicine', 'Dose', 'Route', 'Frequency', 'Started', 'Prescribed by'], active.map((m) => [m.name, m.dose, m.route, m.freq, m.start, m.by])));
  const stopped = meds.filter((m) => CLOSED.test(m.status));
  slides.push(...pagedRows({ id: 'medicines-stopped', section: 'medicines', title: 'Medicines stopped or completed', notes: [] },
    ['Medicine', 'Dose', 'Started', 'Status'], stopped.map((m) => [m.name, m.dose, m.start, titleCase(m.status)])));

  // 9 Drug information (from the app's drug database only)
  if (d.drugFacts) {
    const facts = uniq(active.map((m) => m.name)).map((n) => d.drugFacts!(n)).filter((x): x is NonNullable<typeof x> => !!x);
    const seen = new Set<string>();
    const unique = facts.filter((f) => (seen.has(f.name) ? false : (seen.add(f.name), true)));
    for (let i = 0; i < unique.length; i += 2) {
      const pair = unique.slice(i, i + 2);
      slides.push({
        id: `drug-info-${pair.map((f) => f.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')).join('-')}`, section: 'drug_info', title: 'Drug information',
        blocks: pair.map((f): SlideBlock => ({ kind: 'kv', heading: f.name, rows: ([
          ['Class', clean(f.category)],
          ['Cautions', f.cautions.slice(0, 3).join('; ')],
          ['Common side effects', f.commonSideEffects.slice(0, 5).join(', ')],
          ['Monitoring', f.monitoring.slice(0, 3).join('; ')],
        ] as [string, string][]).filter(([, v]) => v) })),
        notes: i ? [] : ['From the app’s drug database. Check the patient for these side effects.'],
      });
    }
  }

  // 10 Investigations
  const pending = (d.labOrders ?? []).filter((o) => !/^(completed|resulted|cancelled|canceled)$/i.test(clean(o.status)));
  slides.push(...pagedRows({ id: 'investigations', section: 'investigations', title: 'Investigations awaited', notes: ['Who is chasing each result?'] },
    ['Test', 'Priority', 'Requested', 'By', 'Status'],
    pending.sort((x, y) => t(x.ordered_at) - t(y.ordered_at)).map((o) => [clean(o.test_name) || clean(o.test_type), titleCase(clean(o.priority)), fmtDate(o.ordered_at), clean(o.ordered_by_name), titleCase(clean(o.status))])));
  const uploads = [...(d.uploads ?? [])].sort((x, y) => t(y.created_at) - t(x.created_at));
  slides.push(...pagedRows({ id: 'uploads', section: 'investigations', title: 'Uploaded results and forms', notes: [] },
    ['Date', 'Test / file', 'Type', 'By'], uploads.map((u) => [fmtDate(u.created_at), clean(u.test_name) || clean(u.file_name), u.upload_type === 'form' ? 'Request form' : 'Result', clean(u.uploaded_by)])));

  // 11 Laboratory results
  slides.push(...labSlides(d.labResults ?? [], now));

  // 12 Vital signs
  slides.push(...vitalSlides(d.vitals ?? [], since, outpatient));
  const glucose = (d.glucose ?? []).filter((g) => t(g.reading_date) >= (Number.isFinite(since) ? since : -Infinity));
  const gPts = (k: 'fbg_mmol' | 'rbg_mmol') => glucose.map((g) => ({ t: t(g.reading_time ? `${String(g.reading_date).slice(0, 10)}T${g.reading_time}` : g.reading_date), v: num(g[k]) ?? NaN })).filter((x) => Number.isFinite(x.t) && Number.isFinite(x.v));
  const gSeries = [series('Fasting', gPts('fbg_mmol')), series('Random', gPts('rbg_mmol'))].filter((s) => s.points.length);
  if (gSeries.length) slides.push({ id: 'glucose', section: 'vitals', title: 'Blood glucose', blocks: [{ kind: 'chart', unit: 'mmol/L', series: gSeries, band: { low: 4, high: 10 } }], notes: ['Is the glucose within the target the team set?'] });
  const fluidDays = new Map<string, { in: number; out: number }>();
  for (const f of d.fluids ?? []) {
    const k = clean(f.chart_date).slice(0, 10); const v = num(f.volume_ml); if (!k || v == null) continue;
    const cur = fluidDays.get(k) ?? { in: 0, out: 0 };
    if (/out/i.test(clean(f.entry_type))) cur.out += v; else cur.in += v;
    fluidDays.set(k, cur);
  }
  const fluidRows = [...fluidDays.entries()].sort((x, y) => y[0].localeCompare(x[0])).slice(0, ROWS_PER_SLIDE)
    .map(([k, v]) => [fmtDate(k), `${v.in} mL`, `${v.out} mL`, `${v.in - v.out > 0 ? '+' : ''}${v.in - v.out} mL`]);
  slides.push(...pagedRows({ id: 'fluids', section: 'vitals', title: 'Fluid balance (daily totals)', notes: ['Check the chart is complete for each day.'] }, ['Day', 'In', 'Out', 'Balance'], fluidRows));

  // 13 Monitoring and review
  const riskRows = [...latestRisk.values()].map((r) => [riskLabel(r.assessment_type), clean(r.total_score), titleCase(clean(r.risk_level)), fmtDate(r.assessed_at ?? r.created_at), clean(r.assessed_by)]);
  slides.push(...pagedRows({ id: 'risk-scores', section: 'monitoring', title: 'Risk scores (latest of each)', notes: ['Are any scores due to be repeated?'] }, ['Score', 'Value', 'Level', 'Date', 'By'], riskRows));
  const reviewDates = uniq([
    ...(d.wardRounds ?? []).filter((r) => toDate(r.next_review_date) && t(r.next_review_date) >= now.getTime() - DAY).map((r) => `Next ward review: ${fmtDate(r.next_review_date)} (set by ${clean(r.reviewing_doctor) || 'the team'})`),
    ...(d.discharges ?? []).filter((x) => toDate(x.follow_up_date)).map((x) => `Follow-up after discharge: ${fmtDate(x.follow_up_date)}`),
  ]);
  slides.push(...paged({ id: 'review-dates', section: 'monitoring', title: 'Review dates', notes: [] }, reviewDates, (items) => [{ kind: 'bullets', items }]));

  // 14 + 15 Wounds
  slides.push(...woundSlides(d, latestByWound));

  // 16 Clinical photographs (staff only)
  const photos = [...(d.photos ?? [])].filter((x) => x.src).sort((x, y) => t(y.capturedAt) - t(x.capturedAt)).slice(0, RECENT_PHOTOS);
  if (photos.length) {
    slides.push({ id: 'photos', section: 'photos', title: 'Clinical photographs', subtitle: 'Most recent first',
      blocks: [{ kind: 'photos', photos: photos.map((x) => ({ src: x.src, caption: [fmtDate(x.capturedAt), clean(x.caption), clean(x.takenBy)].filter(Boolean).join(' · ') })) }],
      notes: ['Compare with how the wound or site looks today.'] });
  }

  // 17 Feeding and nutrition
  const nut = d.nutrition;
  const newest = <T extends { created_at?: unknown }>(xs?: T[]) => [...(xs ?? [])].sort((x, y) => t(y.created_at) - t(x.created_at))[0];
  const nutRows: [string, string][] = ([
    ['Latest assessment', (() => { const x = newest(nut?.assessments); return x ? `${fmtDate(x.created_at)}: ${clean(x.summary)}` : ''; })()],
    ['Latest measurements', (() => { const x = newest(nut?.measurements); return x ? `${fmtDate(x.created_at)}: ${clean(x.summary)}` : ''; })()],
    ['Meal plan', (() => { const x = newest(nut?.meal_plans); return x ? `${fmtDate(x.created_at)} (${titleCase(clean(x.status))}${x.approved_by_name ? `, approved by ${clean(x.approved_by_name)}` : ''}): ${clean(x.summary)}` : ''; })()],
  ] as [string, string][]).filter(([, v]) => v && !/:\s*$/.test(v));
  slides.push(...kvSlides({ id: 'nutrition', section: 'feeding', title: 'Feeding and nutrition', notes: ['Is the patient eating the plan? Check the intake chart.'] }, nutRows));

  // 20 Procedures
  const ops = [...(d.surgeries ?? [])].sort((x, y) => t(x.scheduled_date) - t(y.scheduled_date));
  const upcoming = ops.filter((s) => !DONE_SURGERY.test(clean(s.status)) && !CLOSED.test(clean(s.status)) && t(s.scheduled_date) >= now.getTime() - DAY);
  slides.push(...pagedRows({ id: 'procedures-planned', section: 'procedures', title: 'Planned procedures', notes: ['Check fasting, consent and blood are arranged.'] },
    ['Date', 'Procedure', 'Surgeon', 'Anaesthesia', 'Status'], upcoming.map((s) => [fmtDate(s.scheduled_date), clean(s.procedure_name), clean(s.primary_surgeon), clean(s.anesthesia_type), titleCase(clean(s.status))])));
  const past = ops.filter((s) => DONE_SURGERY.test(clean(s.status)));
  slides.push(...pagedRows({ id: 'procedures-done', section: 'procedures', title: 'Operations done', notes: [] },
    ['Date', 'Procedure', 'Surgeon', 'Post-op note'], past.map((s) => [fmtDate(s.actual_end_time ?? s.scheduled_date), clean(s.procedure_name), clean(s.primary_surgeon), clean(s.post_op_notes).slice(0, 160)])));
  slides.push(...pagedRows({ id: 'grafts', section: 'procedures', title: 'Skin grafts', notes: [] },
    ['Date', 'Graft', 'Status', 'Open alerts'], (d.grafts ?? []).map((g) => [fmtDate(g.operation_date), clean(g.graft_type), titleCase(clean(g.status)), clean(g.open_alerts)])));
  slides.push(...pagedRows({ id: 'transfusions', section: 'procedures', title: 'Blood transfusions', notes: ['Check the post-transfusion Hb was done.'] },
    ['Date', 'Units', 'Hb before', 'Hb after', 'Complications'], [...(d.transfusions ?? [])].sort((x, y) => t(y.transfusion_date) - t(x.transfusion_date)).map((x) => [fmtDate(x.transfusion_date), clean(x.total_units), clean(x.baseline_hb), clean(x.post_transfusion_hb), clean(x.complications) || 'None recorded'])));

  // 21 Doctors' reviews (most recent in full; every one is also in the Course)
  const rounds = [...(d.wardRounds ?? [])].filter((r) => t(r.round_date) >= since || !Number.isFinite(since)).sort((x, y) => t(y.round_date) - t(x.round_date)).slice(0, RECENT_REVIEWS);
  for (const r of rounds) {
    slides.push(...kvSlides({ id: `ward-round-${r.id}`, section: 'reviews', title: titleCase(clean(r.round_type) || 'Ward round'),
      subtitle: [fmtDate(r.round_date), by(r.reviewing_doctor, r.doctor_role)].filter(Boolean).join(' · '), notes: ['Has every order from this round been done?'] }, roundLines(r).map(([k, v]) => [k, k === 'Next review' ? v : quote(v)])));
  }
  const encs = [...(d.encounters ?? [])].filter((e) => clean(e.narrative || e.summary) && t(e.created_at) >= (outpatient ? since : -Infinity)).sort((x, y) => t(y.created_at) - t(x.created_at)).slice(0, RECENT_REVIEWS);
  for (const e of encs) {
    slides.push(...quoteSlides({ id: `encounter-${e.id}`, section: 'reviews', title: titleCase(clean(e.encounter_type) || 'Encounter'),
      subtitle: [fmtDate(e.created_at), by(e.created_by_name, e.created_by_role), e.signed_by_name ? `signed by ${clean(e.signed_by_name)}` : 'not yet signed'].filter(Boolean).join(' · '), notes: [] }, [quote(e.narrative || e.summary)]));
  }
  const mdt = [...(d.mdtDocs ?? [])].sort((x, y) => t(y.created_at) - t(x.created_at)).slice(0, RECENT_REVIEWS);
  for (const m of mdt) {
    slides.push(...quoteSlides({ id: `mdt-${m.id}`, section: 'reviews', title: `MDT: ${clean(m.team_name) || 'Team'} review`,
      subtitle: [fmtDate(m.created_at), by(m.documenter_name, m.documenter_role), titleCase(clean(m.documentation_type))].filter(Boolean).join(' · '),
      notes: ['Has this team’s advice been actioned?'] }, [quote(m.content)]));
  }

  // Course: everything, day by day
  slides.push(...courseSlides(d, now));

  // 23 Summary — lines taken from the slides above, no new text
  const summary = uniq([
    mainDx && `Diagnosis: ${mainDx}`,
    admittedAt && `Admitted ${fmtDate(admittedAt)} to ${where}`,
    allergies.length ? `Allergies: ${allergies.join(', ')}` : '',
    problems.filter((x) => !CLOSED.test(clean(x.status))).length ? `Active problems: ${problems.filter((x) => !CLOSED.test(clean(x.status))).map((x) => clean(x.label)).join('; ')}` : '',
    ...[...latestByWound.entries()].map(([wid, w]) => {
      const wound = (d.wounds ?? []).find((x) => String(x.id) === wid);
      const h = d.woundHealing?.((d.woundAssessments ?? []).filter((x) => String(x.wound_id) === wid));
      return `${wound ? woundLabel(wound) : 'Wound'}: ${h ? HEALING_LABEL[h.status] ?? titleCase(h.status) : 'assessed'} (last ${fmtDate(w.assessed_at)})`;
    }),
    lastOp && `Last operation: ${clean(lastOp.procedure_name)}${pod != null && pod >= 0 ? `, post-op day ${pod}` : ''}`,
    upcoming[0] && `Next procedure: ${clean(upcoming[0].procedure_name)} on ${fmtDate(upcoming[0].scheduled_date)}`,
    pending.length ? `${pending.length} investigation${pending.length === 1 ? '' : 's'} awaited` : '',
    active.length ? `${active.length} active medicine${active.length === 1 ? '' : 's'}` : '',
  ]);
  slides.push(...paged({ id: 'summary', section: 'summary', title: 'Summary', notes: ['Ask for questions; note anything that must go into the record.'] }, summary, (items) => [{ kind: 'bullets', items }]));

  return { setting: 'ward', ...(outpatient ? { outpatient: true } : {}), patientName: name, ref: clean(d.patient.hospital_number) || String(d.patient.id), where, builtAt: now, slides };
}

function planSlides(pl: BTreatmentPlan): Slide[] {
  const objectives = list(pl.objectives);
  const procs = list(pl.planned_procedures ?? pl.procedures);
  const invs = list(pl.planned_investigations ?? pl.investigations);
  const reviews = list(pl.planned_reviews ?? pl.reviews ?? pl.follow_up_schedule);
  const items = [
    ...objectives.map((x) => `Aim: ${x}`),
    ...procs.map((x) => `Procedure: ${x}`),
    ...invs.map((x) => `Investigation: ${x}`),
    ...reviews.map((x) => `Review: ${x}`),
    ...(clean(pl.description) ? [`Plan: ${quote(pl.description)}`] : []),
    ...(clean(pl.notes) ? [`Notes: ${quote(pl.notes)}`] : []),
  ];
  if (!items.length) return [];
  const title = clean(pl.title) || clean(pl.diagnosis) || 'Treatment plan';
  return quoteSlides({
    id: `plan-${pl.id}`, section: 'aims', title: `Aims of treatment: ${title}`,
    subtitle: [titleCase(clean(pl.status)), fmtDate(pl.created_at), clean(pl.created_by_name ?? pl.created_by)].filter(Boolean).join(' · '),
    notes: ['Which aims are met, and which steps are next?'],
  }, items);
}

function latestAssessments(xs: BWoundAssessment[]) {
  const m = new Map<string, BWoundAssessment>();
  for (const w of [...xs].sort((x, y) => t(y.assessed_at) - t(x.assessed_at))) if (!m.has(String(w.wound_id))) m.set(String(w.wound_id), w);
  return m;
}

function woundSlides(d: BriefingData, latest: Map<string, BWoundAssessment>): Slide[] {
  const out: Slide[] = [];
  const wounds = d.wounds ?? [];
  // 14 Wound care: one slide per wound
  for (const w of wounds) {
    const last = latest.get(String(w.id));
    const rows: [string, string][] = ([
      ['Site', [clean(w.body_side), clean(w.anatomical_location)].filter(Boolean).join(' ')],
      ['Type', titleCase(clean(w.wound_type))],
      ['Cause', clean(w.etiology)],
      ['Stage', clean(w.stage)],
      ['Status', titleCase(clean(w.status))],
      ['First seen', fmtDate(w.date_first_seen)],
      ['Dressing', last ? [clean(last.dressing_type), clean(last.dressing_frequency)].filter(Boolean).join(', ') : ''],
    ] as [string, string][]).filter(([, v]) => v);
    if (rows.length) out.push({ id: `wound-${w.id}`, section: 'wounds', title: `Wound care: ${woundLabel(w)}`, blocks: [{ kind: 'kv', rows }], notes: ['Check the dressings for this plan are in stock.'] });
  }
  // 15 Wound monitoring
  for (const w of wounds) {
    const as = (d.woundAssessments ?? []).filter((x) => String(x.wound_id) === String(w.id));
    if (!as.length) continue;
    const asc = [...as].sort((x, y) => t(x.assessed_at) - t(y.assessed_at));
    const pts = asc.map((x) => ({ t: t(x.assessed_at), v: num(x.area_cm2) ?? NaN })).filter((x) => Number.isFinite(x.t) && Number.isFinite(x.v));
    const h = d.woundHealing?.(as) ?? null;
    const blocks: SlideBlock[] = [];
    if (h) {
      blocks.push({ kind: 'kv', rows: ([
        ['Healing', HEALING_LABEL[h.status] ?? titleCase(h.status)],
        ['Area change', h.percentAreaReduction != null ? `${h.percentAreaReduction > 0 ? '−' : '+'}${Math.abs(h.percentAreaReduction).toFixed(0)}% since first measured` : ''],
        ['Area change per week', h.velocityCm2PerWeek != null ? `${h.velocityCm2PerWeek > 0 ? '+' : ''}${h.velocityCm2PerWeek.toFixed(1)} cm²` : ''],
        ['Projected closure', h.projectedDaysToClosure != null ? `about ${Math.round(h.projectedDaysToClosure)} days` : ''],
      ] as [string, string][]).filter(([, v]) => v) });
    }
    if (pts.length >= 2) blocks.push({ kind: 'chart', heading: 'Wound area', unit: 'cm²', series: [series('Area', pts)] });
    if (blocks.length) out.push({ id: `wound-monitor-${w.id}`, section: 'wound_monitor', title: `Wound monitoring: ${woundLabel(w)}`, blocks, notes: ['Is the wound following the expected course?'] });
    const recent = [...as].sort((x, y) => t(y.assessed_at) - t(x.assessed_at)).slice(0, 5);
    out.push(...pagedRows({ id: `wound-assessments-${w.id}`, section: 'wound_monitor', title: `Recent assessments: ${woundLabel(w)}`, notes: [] },
      ['Date', 'Area', 'Tissue', 'Exudate', 'By'],
      recent.map((x) => [fmtDate(x.assessed_at), num(x.area_cm2) != null ? `${num(x.area_cm2)!.toFixed(1)} cm²${x.scale_reliable === false ? ' (scale unsure)' : ''}` : '', tissueText(x), [clean(x.exudate_amount), clean(x.exudate_type)].filter(Boolean).join(' '), clean(x.assessed_by)])));
    const withPhoto = asc.filter((x) => x.photoSrc);
    if (withPhoto.length) {
      const pair = withPhoto.length > 1 ? [withPhoto[0], withPhoto[withPhoto.length - 1]] : [withPhoto[0]];
      out.push({ id: `wound-photos-${w.id}`, section: 'wound_monitor', title: `First and latest photographs: ${woundLabel(w)}`,
        blocks: [{ kind: 'photos', photos: pair.map((x, i) => ({ src: x.photoSrc!, caption: `${pair.length > 1 ? (i ? 'Latest' : 'First') : 'Photograph'} · ${fmtDate(x.assessed_at)}${num(x.area_cm2) != null ? ` · ${num(x.area_cm2)!.toFixed(1)} cm²` : ''}` })) }],
        notes: [] });
    }
  }
  return out;
}

const VITAL_BANDS = {
  temperature: { name: 'Temperature', unit: '°C', band: { low: 36, high: 37.5 } },
  pulse: { name: 'Pulse', unit: 'beats/min', band: { low: 60, high: 100 } },
  respiratory_rate: { name: 'Respiratory rate', unit: 'breaths/min', band: { low: 12, high: 20 } },
  spo2: { name: 'SpO₂', unit: '%', band: { low: 94, high: 100 } },
} as const;

function vitalSlides(vitals: BVital[], since: number, outpatient: boolean): Slide[] {
  const rows = vitals.map((v) => ({ v, at: t(v.date ?? v.created_at) })).filter((x) => Number.isFinite(x.at) && (outpatient || !Number.isFinite(since) || x.at >= since - DAY))
    .sort((x, y) => x.at - y.at);
  if (!rows.length) return [];
  const pts = (k: keyof BVital) => rows.map((x) => ({ t: x.at, v: num(x.v[k]) ?? NaN })).filter((x) => Number.isFinite(x.v));
  const charts: SlideBlock[] = [];
  for (const [k, meta] of Object.entries(VITAL_BANDS) as [keyof typeof VITAL_BANDS, (typeof VITAL_BANDS)[keyof typeof VITAL_BANDS]][]) {
    const p = pts(k);
    if (p.length >= 2) charts.push({ kind: 'chart', heading: meta.name, unit: meta.unit, series: [series(meta.name, p)], band: meta.band });
  }
  const bp: ChartSeries[] = [series('Systolic', pts('bp_systolic')), series('Diastolic', pts('bp_diastolic'))].filter((s) => s.points.length >= 2);
  if (bp.length) charts.push({ kind: 'chart', heading: 'Blood pressure', unit: 'mmHg', series: bp, band: { low: 90, high: 140 } });
  const out: Slide[] = [];
  for (let i = 0; i < charts.length; i += 2) {
    out.push({ id: i ? `vitals-${i / 2 + 1}` : 'vitals', section: 'vitals', title: charts.length > 2 ? `Vital signs (${i / 2 + 1} of ${Math.ceil(charts.length / 2)})` : 'Vital signs',
      subtitle: outpatient ? 'All recorded readings' : 'Since admission', blocks: charts.slice(i, i + 2), notes: i ? [] : ['Look for a trend, not just today’s reading.'] });
  }
  const latest = [...rows].reverse().slice(0, ROWS_PER_SLIDE).map(({ v, at }) => [
    fmtDateTime(new Date(at)), clean(v.temperature), clean(v.pulse), v.bp_systolic != null || v.bp_diastolic != null ? `${clean(v.bp_systolic)}/${clean(v.bp_diastolic)}` : '',
    clean(v.respiratory_rate), clean(v.spo2), clean(v.recorded_by),
  ]);
  out.push(...pagedRows({ id: 'vitals-latest', section: 'vitals', title: 'Latest vital signs', notes: [] }, ['When', 'Temp', 'Pulse', 'BP', 'RR', 'SpO₂', 'By'], latest));
  return out;
}

function labSlides(results: BLabResult[], now: Date): Slide[] {
  const out: Slide[] = [];
  const latest = new Map<string, BLabResult>();
  for (const r of [...results].sort((x, y) => t(y.result_date) - t(x.result_date))) {
    const k = clean(r.test_name).toLowerCase(); if (k && !latest.has(k)) latest.set(k, r);
  }
  const rows = [...latest.values()].sort((x, y) => Number(isAbnormal(y.abnormal_flag)) - Number(isAbnormal(x.abnormal_flag)) || clean(x.test_name).localeCompare(clean(y.test_name)))
    .map((r) => [clean(r.test_name), `${clean(r.result_value)} ${clean(r.unit)}`.trim(), clean(r.reference_range), flagLabel(r.abnormal_flag), fmtDate(r.result_date)]);
  out.push(...pagedRows({ id: 'labs', section: 'labs', title: 'Laboratory results (latest of each)', notes: ['Abnormal results are listed first. Has each one been acted on?'] },
    ['Test', 'Result', 'Range', 'Flag', 'Date'], rows));
  const from = now.getTime() - LAB_TREND_DAYS * DAY;
  const groups = new Map<string, { name: string; unit: string; pts: { t: number; v: number }[] }>();
  for (const r of results) {
    const v = num(r.result_value); const at = t(r.result_date);
    if (v == null || !Number.isFinite(at) || at < from) continue;
    const k = clean(r.test_name).toLowerCase(); if (!k) continue;
    const g = groups.get(k) ?? { name: clean(r.test_name), unit: clean(r.unit), pts: [] };
    g.pts.push({ t: at, v }); groups.set(k, g);
  }
  const trend = [...groups.values()].filter((g) => g.pts.length >= 2).sort((x, y) => y.pts.length - x.pts.length || x.name.localeCompare(y.name)).slice(0, MAX_LAB_CHARTS);
  for (let i = 0; i < trend.length; i += 2) {
    const pair = trend.slice(i, i + 2);
    out.push({ id: `lab-trends-${pair.map((g) => g.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')).join('-')}`, section: 'labs', title: 'Laboratory trends', subtitle: `Last ${LAB_TREND_DAYS} days`,
      blocks: pair.map((g): SlideBlock => ({ kind: 'chart', heading: g.name, unit: g.unit, series: [series(g.name, g.pts)] })), notes: [] });
  }
  return out;
}
