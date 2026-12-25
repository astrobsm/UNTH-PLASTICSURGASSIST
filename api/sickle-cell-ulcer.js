// Sickle Cell Ulcer Care API — Vercel serverless.
// Stores optimization assessments (hydration, nutrition, haematologic, wound bed,
// etc.) with a computed readiness score and a wound-care plan per patient.
//
// POST ?action=draft  {patient_id, task, language?, age_years?, sex?, answers?, app?, trend?, note?}
//   -> {draft, model, prompt_version, deidentified}
//   "Draft with Claude": the owner's protocol document verbatim as the system
//   prompt (./_lib/scdUlcerPrompt.js), the case as the user message. Governed
//   by the unit's external-AI switch, de-identified, audited. A draft only —
//   nothing is saved until the clinician saves it (POST, readiness 'Claude draft').
import crypto from 'crypto';
import { query } from './_lib/db.js';
import { cors, authenticateRequest } from './_lib/auth.js';
import { auditClinical } from './_lib/clinicalRecords.js';
import { externalAiAllowed } from './_lib/governance.js';
import { chatCompletion, getAIKey, AIError, AI_MODEL } from './_lib/claude.js';
import { deidentifyText, identifiersForPatient } from './_lib/deidentify.js';
import { SCD_ULCER_SYSTEM_PROMPT, SCD_PROMPT_VERSION } from './_lib/scdUlcerPrompt.js';

/** One task per request: FULL does not fit the function's time limit. */
export const SCD_TASKS = ['NEW', 'PLAN', 'REVIEW', 'MEALS', 'FLUIDS', 'PREVENT', 'HANDOUT'];
export const SCD_LANGUAGES = ['English', 'Nigerian Pidgin', 'Igbo', 'Yoruba', 'Hausa'];
const NO_DRAFT_ROLES = ['student', 'lab'];
const MAX_CASE = 40000;
// Long answers (a 7-day meal plan) need room; the rest are shorter.
const TOKENS = { MEALS: 7000, NEW: 4000, PLAN: 4500, REVIEW: 3500, FLUIDS: 2500, PREVENT: 2000, HANDOUT: 2500 };

/** A stable code for the patient: the protocol asks for a code, never a name or hospital number. */
export function patientCode(patientId) {
  return `SCD-${crypto.createHash('sha256').update(String(patientId)).digest('hex').slice(0, 6).toUpperCase()}`;
}

/** The user message: task, code, age/sex, the structured case and the app's own numbers. */
export function buildScdUserMessage(b) {
  const lines = [
    `Task: ${b.task}`,
    `Patient code: ${patientCode(b.patient_id)}`,
    `Age: ${b.age_years != null && b.age_years !== '' ? `${b.age_years} years` : 'not provided'}; sex: ${b.sex || 'not provided'}`,
  ];
  if (b.task === 'HANDOUT') lines.push(`Handout language: ${SCD_LANGUAGES.includes(b.language) ? b.language : 'English'}`);
  lines.push('',
    'The clinician\'s structured assessment from the app follows as JSON (section id → question → answer). A missing item was not recorded: treat it as "not provided".',
    JSON.stringify(b.answers || {}),
  );
  if (Array.isArray(b.trend) && b.trend.length) lines.push('', 'Earlier visits, oldest first (from saved reviews):', JSON.stringify(b.trend));
  if (b.app && typeof b.app === 'object') lines.push('', 'The app\'s own calculations — recompute them and say if you disagree:', JSON.stringify(b.app));
  if (b.note && String(b.note).trim()) lines.push('', `Clinician's note: ${String(b.note).trim()}`);
  return lines.join('\n');
}

async function draft(req, res, user) {
  if (NO_DRAFT_ROLES.includes(user?.role)) return res.status(403).json({ error: 'Your role cannot request a Claude draft' });
  let b = req.body;
  if (typeof b === 'string') { try { b = JSON.parse(b); } catch { b = {}; } }
  b = b || {};
  if (!b.patient_id) return res.status(400).json({ error: 'patient_id is required' });
  if (!SCD_TASKS.includes(b.task)) return res.status(400).json({ error: `task must be one of ${SCD_TASKS.join(', ')}` });
  if (!(await externalAiAllowed())) return res.status(403).json({ error: 'External AI is switched off by the unit (Clinical Governance). The app\'s own plan is still shown.', code: 'AI_DISABLED' });
  if (!getAIKey()) return res.status(503).json({ error: 'Claude is not configured on the server.', code: 'AI_NOT_CONFIGURED' });

  let text = buildScdUserMessage(b);
  if (text.length > MAX_CASE) return res.status(413).json({ error: 'The case is too large for a draft — shorten the notes' });
  text = deidentifyText(text, await identifiersForPatient(b.patient_id));
  const detail = { purpose: 'scd_ulcer_draft', task: b.task, model: AI_MODEL, prompt: SCD_PROMPT_VERSION, deidentified: true };
  try {
    const out = await chatCompletion({
      max_tokens: TOKENS[b.task] || 3000,
      messages: [{ role: 'system', content: SCD_ULCER_SYSTEM_PROMPT }, { role: 'user', content: text }],
    }, { timeoutMs: 110000, retries: 0 });
    await auditClinical(user, { action: 'ai_request', entity: 'scd_ulcer_draft', patientId: String(b.patient_id), detail: { ...detail, ok: true, chars: out.length } });
    return res.status(200).json({ draft: out, model: AI_MODEL, prompt_version: SCD_PROMPT_VERSION, deidentified: true, task: b.task });
  } catch (e) {
    await auditClinical(user, { action: 'ai_request', entity: 'scd_ulcer_draft', patientId: String(b.patient_id), detail: { ...detail, ok: false, status: e?.status || null } });
    const status = e instanceof AIError && e.status === 429 ? 429 : 502;
    return res.status(status).json({ error: status === 429 ? 'Claude is busy — try again shortly.' : e instanceof AIError && e.status === 422 ? 'Claude declined this request.' : 'The Claude draft did not complete in time. Try a shorter task.' });
  }
}

let tableEnsured = false;
async function ensureTable() {
  if (tableEnsured) return;
  try {
    await query(`
      CREATE TABLE IF NOT EXISTS sickle_cell_ulcer_assessments (
        id SERIAL PRIMARY KEY,
        patient_id VARCHAR(255) NOT NULL,
        patient_name VARCHAR(255),
        hospital_number VARCHAR(100),
        scores JSONB NOT NULL DEFAULT '{}',
        total_score INTEGER DEFAULT 0,
        max_score INTEGER DEFAULT 0,
        readiness VARCHAR(30),
        wound_bed VARCHAR(60),
        wound_agents JSONB DEFAULT '[]',
        recommendations JSONB DEFAULT '[]',
        notes TEXT,
        assessed_by VARCHAR(180),
        assessed_by_name VARCHAR(255),
        created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
      )
    `);
    await query(`CREATE INDEX IF NOT EXISTS idx_scu_patient ON sickle_cell_ulcer_assessments(patient_id, created_at DESC)`);
    // Extended clinical + nutrition fields (self-healing)
    const alters = [
      `ALTER TABLE sickle_cell_ulcer_assessments ADD COLUMN IF NOT EXISTS clinical JSONB DEFAULT '{}'`,
      `ALTER TABLE sickle_cell_ulcer_assessments ADD COLUMN IF NOT EXISTS nutrition_needs JSONB DEFAULT '{}'`,
      `ALTER TABLE sickle_cell_ulcer_assessments ADD COLUMN IF NOT EXISTS protocols JSONB DEFAULT '{}'`,
      `ALTER TABLE sickle_cell_ulcer_assessments ADD COLUMN IF NOT EXISTS meal_plan JSONB DEFAULT '[]'`,
      `ALTER TABLE sickle_cell_ulcer_assessments ADD COLUMN IF NOT EXISTS severity VARCHAR(30)`,
    ];
    for (const a of alters) { try { await query(a); } catch (e) { console.warn('scu alter:', e.message); } }
  } catch (e) { console.warn('ensureTable scu:', e.message); }
  tableEnsured = true;
}

export default async function handler(req, res) {
  if (cors(req, res)) return;
  const auth = authenticateRequest(req);
  if (!auth.authenticated) return res.status(401).json({ error: auth.error });

  const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
  if (req.method === 'POST' && url.searchParams.get('action') === 'draft') return draft(req, res, auth.user);

  await ensureTable();
  const patientId = url.searchParams.get('patientId');

  try {
    if (req.method === 'GET') {
      if (!patientId) return res.status(400).json({ error: 'patientId is required' });
      const r = await query(
        `SELECT * FROM sickle_cell_ulcer_assessments WHERE patient_id = $1 ORDER BY created_at DESC LIMIT 50`,
        [String(patientId)]
      );
      return res.status(200).json({ assessments: r.rows });
    }

    if (req.method === 'POST') {
      const b = req.body || {};
      if (!b.patient_id) return res.status(400).json({ error: 'patient_id is required' });
      const r = await query(
        `INSERT INTO sickle_cell_ulcer_assessments
           (patient_id, patient_name, hospital_number, scores, total_score, max_score,
            readiness, wound_bed, wound_agents, recommendations, notes, assessed_by, assessed_by_name,
            clinical, nutrition_needs, protocols, meal_plan, severity)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17,$18)
         RETURNING *`,
        [
          String(b.patient_id), b.patient_name || null, b.hospital_number || null,
          JSON.stringify(b.scores || {}), b.total_score || 0, b.max_score || 0,
          b.readiness || null, b.wound_bed || null,
          JSON.stringify(b.wound_agents || []), JSON.stringify(b.recommendations || []),
          b.notes || null,
          auth.user?.id != null ? String(auth.user.id) : null,
          auth.user?.fullName || auth.user?.email || null,
          JSON.stringify(b.clinical || {}), JSON.stringify(b.nutrition_needs || {}),
          JSON.stringify(b.protocols || {}), JSON.stringify(b.meal_plan || []),
          b.severity || null,
        ]
      );
      return res.status(201).json({ assessment: r.rows[0] });
    }

    if (req.method === 'DELETE') {
      const id = url.searchParams.get('id');
      if (!id) return res.status(400).json({ error: 'id is required' });
      await query(`DELETE FROM sickle_cell_ulcer_assessments WHERE id = $1`, [parseInt(id, 10)]);
      return res.status(200).json({ success: true });
    }

    return res.status(405).json({ error: 'Method not allowed' });
  } catch (error) {
    console.error('sickle-cell-ulcer error:', error);
    res.status(500).json({ error: 'Internal server error', message: error.message });
  }
}
