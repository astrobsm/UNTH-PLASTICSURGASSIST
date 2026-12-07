// Ward round list reconciliation — make the app's admitted patients match the
// ward round list the units keep.
//
//   POST ?action=preview {entries[]}
//        -> { entries: [{index, candidates[]}], admitted: [active admissions with flags], units }
//   POST ?action=apply   {cutoff, entries: [{index, action, patientId?, surname, firstName, title,
//                          ward, bed, unit, status, notes[]}], discharge: [admissionId]}
//        -> { report }
//
// Nothing is decided here: the preview only suggests; a consultant or
// administrator ticks every match and every discharge on the screen, and only
// then is anything written. Every write is audited.
import { cors, authenticateRequest } from './_lib/auth.js';
import { query } from './_lib/db.js';
import {
  UNIT_IDS, unitIndexFromId, currentUnitMembership, pickForUnit, assignFullTeam,
  applyUnitMembership, deactivateAssignmentsForPatients,
} from './_lib/teamAssignment.js';
import { candidatesFor, isConsultAdmission } from './_lib/wardListMatch.js';

const ALLOWED = ['admin', 'super_admin', 'consultant'];
const ON_ADMISSION = ['active', 'admitted'];
const nameOf = (u) => u?.full_name || u?.fullName || u?.name || u?.email || 'Unknown';

async function activeAdmissions() {
  const r = await query(
    `SELECT a.id, a.patient_id, a.ward, a.bed_number, a.assigned_unit, a.admission_date, a.created_at,
            to_jsonb(a)->>'notes' AS notes, to_jsonb(a)->>'route_of_admission' AS route_of_admission,
            COALESCE(p.hospital_number, a.hospital_number) AS hospital_number,
            COALESCE(NULLIF(TRIM(CONCAT_WS(' ', p.first_name, p.last_name)), ''), a.patient_name) AS patient_name
       FROM admissions a
       LEFT JOIN patients p ON p.id::text = a.patient_id::text
      WHERE a.status = ANY($1::text[])
      ORDER BY a.admission_date DESC NULLS LAST`,
    [ON_ADMISSION],
  );
  return r.rows;
}

async function allPatients() {
  const r = await query(
    `SELECT p.id, p.first_name, p.last_name, p.hospital_number,
            to_jsonb(p)->>'other_names' AS other_names, to_jsonb(p)->>'middle_name' AS middle_name
       FROM patients p
      WHERE (to_jsonb(p)->>'merged_into') IS NULL`,
  );
  return r.rows;
}

const unitNo = (assigned) => { const i = unitIndexFromId(assigned); return i === undefined ? null : i + 1; };

export async function preview(entries) {
  const [patients, admitted] = await Promise.all([allPatients(), activeAdmissions()]);
  const admissionByPatient = new Map();
  for (const a of admitted) if (!admissionByPatient.has(String(a.patient_id))) admissionByPatient.set(String(a.patient_id), a);
  for (const p of patients) p.admission = admissionByPatient.get(String(p.id)) || null;

  return {
    entries: (entries || []).map((e, i) => ({
      index: e.index ?? i,
      candidates: e.status === 'name_unknown' ? [] : candidatesFor(`${e.surname} ${e.firstName}`, patients).map(({ patient: p, score }) => ({
        patientId: p.id,
        name: [p.first_name, p.other_names || p.middle_name, p.last_name].filter(Boolean).join(' '),
        hospitalNumber: p.hospital_number,
        score,
        admitted: !!p.admission,
        admissionId: p.admission?.id ?? null,
        ward: p.admission?.ward || '',
        bed: p.admission?.bed_number || '',
        unit: p.admission ? unitNo(p.admission.assigned_unit) : null,
        admittedOn: p.admission?.admission_date || null,
      })),
    })),
    admitted: admitted.map((a) => ({
      admissionId: a.id,
      patientId: a.patient_id,
      name: a.patient_name || '',
      hospitalNumber: a.hospital_number || '',
      ward: a.ward || '',
      bed: a.bed_number || '',
      unit: unitNo(a.assigned_unit),
      admittedOn: a.admission_date || a.created_at,
      consult: isConsultAdmission(a),
    })),
  };
}

function genHospitalNumber(i) {
  return `PS${Date.now().toString().slice(-8)}${String(i).padStart(2, '0')}`;
}

async function dischargeAdmission(admissionId, disposition) {
  const r = await query(
    `UPDATE admissions SET status = 'discharged', discharge_date = CURRENT_DATE,
            discharge_disposition = $2, updated_at = NOW()
      WHERE id = $1 AND status = ANY($3::text[]) RETURNING id, patient_id`,
    [admissionId, disposition, ON_ADMISSION],
  );
  return r.rows[0] || null;
}

/** The patient's team in the unit: the unit's consultant if theirs is elsewhere, then juniors aligned. */
async function teamInUnit(patientId, hospitalNumber, ui, m) {
  if (m && ui !== null) {
    const cur = (await query(`SELECT consultant_id FROM patient_assignments WHERE patient_id = $1`, [String(patientId)])).rows[0];
    const curUnit = cur?.consultant_id ? m.unitOfConsultant.get(String(cur.consultant_id)) : undefined;
    if (cur && curUnit !== ui) {
      const pick = await pickForUnit('consultant', ui, m);
      if (pick) await query(`UPDATE patient_assignments SET consultant_id = $2, is_active = TRUE, updated_at = CURRENT_TIMESTAMP WHERE patient_id = $1`, [String(patientId), pick]);
    }
  }
  const team = await assignFullTeam(patientId, hospitalNumber, m);
  if (m) await applyUnitMembership(m, { patientIds: [String(patientId)] });
  return team;
}

export async function apply(body, user) {
  await query(`ALTER TABLE admissions ADD COLUMN IF NOT EXISTS discharge_disposition VARCHAR(120)`).catch(() => {});
  await query(`ALTER TABLE admissions ADD COLUMN IF NOT EXISTS assigned_unit VARCHAR(50)`).catch(() => {});
  const m = await currentUnitMembership().catch(() => null);
  const today = new Date().toISOString().slice(0, 10);
  const listNote = `On the plastic surgery ward round list of ${today}`;
  const report = { registered: 0, admitted: 0, updated: 0, discharged: 0, skipped: 0, rows: [], errors: [] };
  const dischargedPatients = [];

  let seq = 0;
  for (const e of body.entries || []) {
    const label = [e.surname, e.firstName].filter(Boolean).join(' ') || '(no name)';
    try {
      if (e.action === 'skip' || !e.action) { report.skipped++; report.rows.push({ index: e.index, name: label, result: 'skipped' }); continue; }

      // The list says this patient has left.
      if (e.status === 'discharged' || e.status === 'dama') {
        if (e.action !== 'match' || !e.patientId) { report.skipped++; report.rows.push({ index: e.index, name: label, result: 'not admitted — nothing to discharge' }); continue; }
        const open = (await query(`SELECT id FROM admissions WHERE patient_id::text = $1 AND status = ANY($2::text[])`, [String(e.patientId), ON_ADMISSION])).rows;
        for (const a of open) { if (await dischargeAdmission(a.id, e.status === 'dama' ? 'DAMA (ward round list)' : 'discharged (ward round list)')) report.discharged++; }
        dischargedPatients.push(String(e.patientId));
        report.rows.push({ index: e.index, name: label, result: open.length ? 'discharged' : 'already discharged' });
        continue;
      }

      const ui = e.unit === 1 || e.unit === 2 ? e.unit - 1 : null;
      const unitId = ui === null ? null : UNIT_IDS[ui];
      let patientId = e.patientId;
      let hospitalNumber = null;

      if (e.action === 'new') {
        if (!e.surname) throw new Error('A surname is needed to register');
        hospitalNumber = genHospitalNumber(seq++);
        const p = await query(
          `INSERT INTO patients (hospital_number, first_name, last_name, created_by) VALUES ($1, $2, $3, $4) RETURNING id`,
          // A single-word name is both: the record needs a first and a last name.
          [hospitalNumber, e.firstName || e.surname, e.surname, user?.id ?? null],
        );
        patientId = p.rows[0].id;
        report.registered++;
      } else {
        const p = (await query(`SELECT hospital_number FROM patients WHERE id::text = $1`, [String(patientId)])).rows[0];
        if (!p) throw new Error('The chosen patient no longer exists');
        hospitalNumber = p.hospital_number;
      }

      const open = (await query(
        `SELECT id FROM admissions WHERE patient_id::text = $1 AND status = ANY($2::text[]) ORDER BY admission_date DESC NULLS LAST LIMIT 1`,
        [String(patientId), ON_ADMISSION],
      )).rows[0];
      const notes = [listNote, e.title ? `Title: ${e.title}` : '', ...(e.notes || [])].filter(Boolean).join('. ');
      if (open) {
        await query(
          `UPDATE admissions SET ward = COALESCE(NULLIF($2, ''), ward), bed_number = COALESCE(NULLIF($3, ''), bed_number),
                  assigned_unit = COALESCE($4, assigned_unit), updated_at = NOW() WHERE id = $1`,
          [open.id, e.ward || '', e.bed || '', unitId],
        );
        report.updated++;
      } else {
        await query(
          `INSERT INTO admissions (patient_id, admission_date, ward, bed_number, status, notes, created_by, patient_name, hospital_number, assigned_unit)
           VALUES ($1, CURRENT_TIMESTAMP, $2, $3, 'active', $4, $5, $6, $7, $8)`,
          [patientId, e.ward || null, e.bed || null, notes, user?.id ?? null, label, hospitalNumber, unitId],
        );
        report.admitted++;
      }
      const team = await teamInUnit(patientId, hospitalNumber, ui, m);
      report.rows.push({ index: e.index, name: label, result: e.action === 'new' ? 'registered and admitted' : open ? 'kept on admission' : 'admitted', unit: e.unit, consultantId: team?.consultant || null, hospitalNumber });
    } catch (err) {
      report.errors.push({ index: e.index, name: label, error: err.message });
    }
  }

  for (const id of body.discharge || []) {
    try {
      const row = await dischargeAdmission(id, 'discharged (not on ward round list)');
      if (row) { report.discharged++; dischargedPatients.push(String(row.patient_id)); }
    } catch (err) {
      report.errors.push({ admissionId: id, error: err.message });
    }
  }
  if (dischargedPatients.length) {
    // Only patients with no admission left open lose their team.
    const still = new Set((await query(
      `SELECT DISTINCT patient_id::text AS pid FROM admissions WHERE patient_id::text = ANY($1::text[]) AND status = ANY($2::text[])`,
      [dischargedPatients, ON_ADMISSION],
    )).rows.map((r) => r.pid));
    await deactivateAssignmentsForPatients(dischargedPatients.filter((p) => !still.has(p))).catch(() => {});
  }

  try {
    await query(
      `INSERT INTO audit_logs (user_id, user_name, user_role, action, resource_type, resource_id, details)
       VALUES ($1, $2, $3, 'ward_round_list_reconcile', 'admission', $4, $5)`,
      [String(user?.id ?? ''), nameOf(user), user?.role || '', today,
        JSON.stringify({ cutoff: body.cutoff || null, registered: report.registered, admitted: report.admitted, updated: report.updated, discharged: report.discharged, skipped: report.skipped, errors: report.errors.length })],
    );
  } catch { /* audit is best-effort */ }
  return report;
}

export default async function handler(req, res) {
  if (cors(req, res)) return;
  const auth = authenticateRequest(req);
  if (!auth.authenticated) return res.status(401).json({ error: auth.error });
  if (!ALLOWED.includes(auth.user?.role)) return res.status(403).json({ error: 'Only a consultant or an administrator can reconcile the ward round list' });
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  const url = new URL(req.url, `http://${req.headers.host}`);
  const action = url.searchParams.get('action');
  let body = req.body;
  if (typeof body === 'string') { try { body = JSON.parse(body); } catch { body = {}; } }
  body = body || {};
  try {
    if (action === 'preview') return res.status(200).json(await preview(body.entries));
    if (action === 'apply') return res.status(200).json({ report: await apply(body, auth.user) });
    return res.status(400).json({ error: 'Unknown action' });
  } catch (e) {
    console.error('ward-list:', e);
    return res.status(500).json({ error: e.message || 'Ward list reconciliation failed' });
  }
}
