// Burn charts that may hold RANDOM regions from the old photo "AI" (see
// ./_lib/burnChartReview.js for exactly what was saved and where).
//
//   GET  ?action=list                 -> every server burn admission saved in the window,
//                                        with the latest review mark (consultant / admin)
//   GET  ?action=status&key=bp:..     -> the latest mark for one or more charts (any staff;
//                                        the chart banner reads it). key may repeat.
//   POST ?action=mark {key, patient_id, mark, note?, tbsa?}
//                                     -> record "checked_correct" / "needs_recharting"
//                                        in clinical_audit_events (consultant / admin)
//
// The list is read-only. Nothing here changes a chart: re-charting is done by a
// clinician on the burn page. No schema change — marks go in the existing
// clinical audit trail.
import { query } from './_lib/db.js';
import { cors, authenticateRequest } from './_lib/auth.js';
import { auditClinical } from './_lib/clinicalRecords.js';
import {
  RANDOM_WINDOW_START, RANDOM_WINDOW_END, REVIEW_MARKS, REVIEW_ACTION, REVIEW_ENTITY, REVIEW_ROLES,
  chartKey, latestMarks,
} from './_lib/burnChartReview.js';

async function burnColumns() {
  const r = await query(
    "SELECT column_name FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'burn_patients'",
  );
  return new Set(r.rows.map((x) => x.column_name));
}

async function marksFor(keys) {
  try {
    const params = [REVIEW_ACTION, REVIEW_ENTITY];
    let sql = `SELECT entity_id, actor_name, actor_role, occurred_at, detail
                 FROM clinical_audit_events WHERE action = $1 AND entity = $2`;
    if (keys) {
      params.push(keys);
      sql += ' AND entity_id = ANY($3)';
    }
    sql += ' ORDER BY occurred_at ASC';
    const r = await query(sql, params);
    return latestMarks(r.rows);
  } catch (e) {
    // The audit table is created on its first write; before that there are no marks.
    if (!/does not exist/i.test(String(e?.message))) console.error('burn-chart-review marks:', e?.message);
    return {};
  }
}

async function listCharts() {
  const cols = await burnColumns();
  if (cols.size === 0) return { rows: [], regions_on_server: false };
  const has = (c) => cols.has(c);
  const savedExpr = has('created_at') && has('admission_date')
    ? 'COALESCE(b.created_at, b.admission_date)'
    : has('created_at') ? 'b.created_at' : 'b.admission_date';
  const pick = [
    'b.id', 'b.patient_id',
    has('admission_date') ? 'b.admission_date' : 'NULL AS admission_date',
    has('created_at') ? 'b.created_at' : 'NULL AS created_at',
    has('tbsa_percentage') ? 'b.tbsa_percentage' : 'NULL AS tbsa_percentage',
    has('baux_score') ? 'b.baux_score' : 'NULL AS baux_score',
    has('mechanism') ? 'b.mechanism' : (has('mechanism_of_injury') ? 'b.mechanism_of_injury AS mechanism' : 'NULL AS mechanism'),
    has('status') ? 'b.status' : 'NULL AS status',
    has('created_by') ? 'b.created_by::text AS created_by' : 'NULL AS created_by',
    // Only if a deployment ever added it: the regions themselves.
    has('tbsa_assessment') ? 'b.tbsa_assessment' : 'NULL AS tbsa_assessment',
    has('hospital_number') ? 'b.hospital_number AS saved_hospital_number' : 'NULL AS saved_hospital_number',
    // The burn form saved the HOSPITAL NUMBER as patient_id, and /sync/push
    // parseInt()s it for this integer column — so match by hospital number
    // first, and report an id-only match separately (it may be another patient).
    'ph.hospital_number AS hn_match_hospital_number', 'ph.full_name AS hn_match_name',
    'pi.hospital_number AS id_match_hospital_number', 'pi.full_name AS id_match_name',
  ];
  const r = await query(
    `SELECT ${pick.join(', ')}, ${savedExpr} AS saved_at
       FROM burn_patients b
       LEFT JOIN patients ph ON ph.hospital_number = b.patient_id::text
       LEFT JOIN patients pi ON pi.id::text = b.patient_id::text
      WHERE ${savedExpr} >= $1::date AND ${savedExpr} < $2::date
      ORDER BY ${savedExpr} DESC
      LIMIT 2000`,
    [RANDOM_WINDOW_START, RANDOM_WINDOW_END],
  );
  const rows = r.rows.map((row) => ({
    server_id: row.id,
    key: chartKey(row.patient_id, row.admission_date || row.saved_at),
    patient_id: row.patient_id,
    hospital_number: row.saved_hospital_number || row.hn_match_hospital_number || null,
    patient_name: row.hn_match_name || null,
    // Only an id match: the server row may be linked to a different patient.
    id_only_match: !row.saved_hospital_number && !row.hn_match_hospital_number && row.id_match_hospital_number
      ? { hospital_number: row.id_match_hospital_number, name: row.id_match_name || null }
      : null,
    admission_date: row.admission_date,
    saved_at: row.saved_at,
    saved_by: row.created_by || null,
    tbsa: row.tbsa_percentage == null ? null : Number(row.tbsa_percentage),
    baux_score: row.baux_score,
    mechanism: row.mechanism || null,
    status: row.status || null,
    regions: (() => {
      let t = row.tbsa_assessment;
      if (typeof t === 'string') { try { t = JSON.parse(t); } catch { t = null; } }
      return t && Array.isArray(t.regions) ? t.regions : null;
    })(),
  }));
  return { rows, regions_on_server: has('tbsa_assessment') };
}

export default async function handler(req, res) {
  if (cors(req, res)) return;
  const auth = authenticateRequest(req);
  if (!auth.authenticated) return res.status(auth.status || 401).json({ error: auth.error });
  const user = auth.user;
  const url = new URL(req.url, `http://${req.headers.host || 'x'}`);
  const action = url.searchParams.get('action') || 'list';
  let body = req.body;
  if (typeof body === 'string') { try { body = JSON.parse(body); } catch { body = {}; } }
  body = body || {};

  try {
    if (req.method === 'GET' && action === 'status') {
      const keys = url.searchParams.getAll('key').filter((k) => /^bp:/.test(k)).slice(0, 200);
      if (!keys.length) return res.status(400).json({ error: 'key is required' });
      return res.status(200).json({ marks: await marksFor(keys) });
    }

    if (!REVIEW_ROLES.includes(user.role)) {
      return res.status(403).json({ error: 'Only consultants and administrators can review burn charts' });
    }

    if (req.method === 'GET' && action === 'list') {
      const { rows, regions_on_server } = await listCharts();
      const marks = await marksFor(null);
      return res.status(200).json({
        window: { from: RANDOM_WINDOW_START, before: RANDOM_WINDOW_END },
        regions_on_server,
        charts: rows.map((r) => ({ ...r, review: marks[r.key] || null })),
        marks,
      });
    }

    if (req.method === 'POST' && action === 'mark') {
      const key = String(body.key || '');
      if (!/^bp:[^:]+:\d{4}-\d{2}-\d{2}$/.test(key)) return res.status(400).json({ error: 'A chart key is required' });
      if (!REVIEW_MARKS.includes(body.mark)) return res.status(400).json({ error: `mark must be one of ${REVIEW_MARKS.join(', ')}` });
      const note = body.note == null ? null : String(body.note).slice(0, 1000);
      const tbsa = body.tbsa == null || body.tbsa === '' ? null : Number(body.tbsa);
      await auditClinical(user, {
        action: REVIEW_ACTION,
        entity: REVIEW_ENTITY,
        entityId: key,
        patientId: body.patient_id ?? null,
        detail: { mark: body.mark, note, tbsa: Number.isFinite(tbsa) ? tbsa : null },
      });
      const marks = await marksFor([key]);
      if (!marks[key] || marks[key].mark !== body.mark) {
        // auditClinical never throws; say so plainly instead of claiming it saved.
        return res.status(500).json({ error: 'The mark could not be recorded. Try again.' });
      }
      return res.status(201).json({ review: marks[key] });
    }

    return res.status(400).json({ error: 'Unknown action' });
  } catch (e) {
    console.error('burn-chart-review error:', e?.message);
    return res.status(500).json({ error: 'Internal server error', detail: e?.message });
  }
}
