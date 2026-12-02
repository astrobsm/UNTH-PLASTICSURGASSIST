// Prescribing safety screen — the conditions that change what may be given to
// a patient (G6PD deficiency, sulfonamide allergy, peptic ulcer disease…),
// ticked once and seen by every device that prescribes.
//
//   GET  /api/prescribing-screen?patient_id=…   -> { screen | null, history[] }
//   POST /api/prescribing-screen  {patient_id, conditions[], other_allergies, notes}
//
// Each save is a new row (append-only), so the record shows who screened the
// patient, when, and what changed. The latest row is the screen in force.
import { cors, authenticateRequest } from './_lib/auth.js';
import { query } from './_lib/db.js';
import { auditClinical } from './_lib/clinicalRecords.js';

export const CONDITION_IDS = [
  'g6pd_deficient', 'g6pd_unknown', 'sulfa_allergy', 'penicillin_allergy', 'nsaid_allergy',
  'peptic_ulcer', 'asthma', 'renal', 'liver', 'pregnancy', 'breastfeeding', 'bleeding',
  'sickle_cell', 'diabetes', 'epilepsy', 'heart_failure', 'myasthenia', 'long_qt',
];

let ready = false;
async function ensureTable() {
  if (ready) return;
  await query(`
    CREATE TABLE IF NOT EXISTS prescribing_screens (
      id SERIAL PRIMARY KEY,
      patient_id INTEGER NOT NULL,
      conditions JSONB NOT NULL DEFAULT '[]',
      other_allergies TEXT,
      notes TEXT,
      screened_by INTEGER,
      screened_by_name VARCHAR(160),
      created_at TIMESTAMPTZ DEFAULT NOW()
    );
    CREATE INDEX IF NOT EXISTS idx_prescribing_screens_patient ON prescribing_screens(patient_id, created_at DESC);
  `);
  ready = true;
}

/** Keep only known condition ids, once each; G6PD cannot be both deficient and unknown. */
export function normaliseConditions(input) {
  const list = Array.isArray(input) ? input : [];
  const out = [...new Set(list.filter((c) => CONDITION_IDS.includes(c)))];
  return out.includes('g6pd_deficient') ? out.filter((c) => c !== 'g6pd_unknown') : out;
}

const toScreen = (r) => r && ({
  conditions: Array.isArray(r.conditions) ? r.conditions : (() => { try { return JSON.parse(r.conditions); } catch { return []; } })(),
  otherAllergies: r.other_allergies || '',
  notes: r.notes || '',
  screenedBy: r.screened_by_name || '',
  screenedAt: r.created_at,
});

export default async function handler(req, res) {
  if (cors(req, res)) return;
  const auth = authenticateRequest(req);
  if (!auth.authenticated) return res.status(401).json({ error: auth.error });
  const user = auth.user;

  try {
    await ensureTable();
    if (req.method === 'GET') {
      const url = new URL(req.url, `http://${req.headers.host}`);
      const pid = parseInt(url.searchParams.get('patient_id') || '', 10);
      if (!Number.isFinite(pid)) return res.status(400).json({ error: 'patient_id is required' });
      const r = await query(
        `SELECT * FROM prescribing_screens WHERE patient_id = $1 ORDER BY created_at DESC, id DESC LIMIT 10`,
        [pid],
      );
      return res.status(200).json({ screen: toScreen(r.rows[0]) || null, history: r.rows.map(toScreen) });
    }

    if (req.method === 'POST') {
      let b = req.body;
      if (typeof b === 'string') { try { b = JSON.parse(b); } catch { b = {}; } }
      b = b || {};
      const pid = parseInt(b.patient_id, 10);
      if (!Number.isFinite(pid)) return res.status(400).json({ error: 'patient_id is required' });
      const conditions = normaliseConditions(b.conditions);
      const r = await query(
        `INSERT INTO prescribing_screens (patient_id, conditions, other_allergies, notes, screened_by, screened_by_name)
         VALUES ($1, $2, $3, $4, $5, $6) RETURNING *`,
        [pid, JSON.stringify(conditions), String(b.other_allergies || '').slice(0, 1000), String(b.notes || '').slice(0, 2000),
          Number.isFinite(Number(user?.id)) ? Number(user.id) : null, String(user?.full_name || user?.fullName || user?.name || '').slice(0, 160)],
      );
      await auditClinical(user, { action: 'update', entity: 'prescribing_screen', entityId: r.rows[0].id, patientId: pid, detail: { conditions } });
      return res.status(201).json({ screen: toScreen(r.rows[0]) });
    }

    return res.status(405).json({ error: 'Method not allowed' });
  } catch (e) {
    console.error('prescribing-screen:', e);
    return res.status(500).json({ error: 'Could not read or save the prescribing safety screen' });
  }
}
