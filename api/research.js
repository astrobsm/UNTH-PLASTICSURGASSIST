// Research & Analytics — the consult register as de-identified research data.
//
//   GET  ?action=dataset                   -> { variables, rows, meta }
//   GET  ?action=references&q=…&max=n      -> { references }   (PubMed)
//   POST ?action=write  {section, context} -> { text | title, running_title, keywords, unsupported[] }
//   POST ?action=topics {profile}          -> { topics }
//
// Who: consultants, senior registrars, registrars, administrators, and anyone
// the unit names as a research approver (Clinical Governance, D7). Rows carry
// no names, phone numbers or hospital numbers. Every dataset read and every
// writing request is audited. Writing goes to Claude only when the unit allows
// external AI (D5), and only aggregate results and the chosen references are
// sent — never a patient row.
import { cors, authenticateRequest } from './_lib/auth.js';
import { query } from './_lib/db.js';
import { getGovernance, externalAiAllowed } from './_lib/governance.js';
import { auditClinical } from './_lib/clinicalRecords.js';
import { chatJSON, getAIKey, AIError, AI_MODEL } from './_lib/claude.js';
import { consultToRow, VARIABLES } from './_lib/consultResearch.js';
import { searchPubMed, PAPER_SYSTEM_PROMPT, PAPER_PROMPT_VERSION, TOPICS_PROMPT, SECTIONS, sectionRequest, unsupportedNumbers } from './_lib/researchPaper.js';

export const RESEARCH_ROLES = ['consultant', 'senior_registrar', 'registrar', 'junior_registrar', 'admin', 'super_admin'];
const MAX_CONTEXT = 90000;

async function mayResearch(user) {
  if (RESEARCH_ROLES.includes(user?.role)) return true;
  try { return (await getGovernance()).d7_research_approver_ids.map(String).includes(String(user?.id)); } catch { return false; }
}

/** Optional linked tables: a missing table or column must not break the dataset. */
async function safeRows(sql, args = []) {
  try { return (await query(sql, args)).rows; } catch (e) { console.warn('research: linked data skipped:', e.message); return []; }
}

export async function buildDataset() {
  const consults = (await query(
    `SELECT * FROM received_consults ORDER BY created_at ASC, id ASC`,
  )).rows;
  // The admission each consult opened ("Auto-admitted from consult CR-…").
  const adms = await safeRows(
    `SELECT id, patient_id, admission_date, discharge_date, status, notes FROM admissions WHERE notes LIKE 'Auto-admitted from consult %'`,
  );
  const admByRef = new Map();
  for (const a of adms) {
    const ref = /Auto-admitted from consult (\S+)/.exec(a.notes || '')?.[1];
    if (ref && !admByRef.has(ref)) admByRef.set(ref, a);
  }
  const pids = [...new Set(adms.map((a) => a.patient_id).filter((x) => x != null))];
  const surgeries = pids.length ? await safeRows(
    `SELECT patient_id, scheduled_date, status, to_jsonb(s)->>'procedure_type' AS procedure_type FROM surgeries s WHERE patient_id = ANY($1::int[])`, [pids]) : [];
  const discharges = pids.length ? await safeRows(
    `SELECT patient_id::text AS patient_id, discharge_date, to_jsonb(d)->>'discharge_type' AS discharge_type FROM discharge_summaries d WHERE patient_id::text = ANY($1::text[]) ORDER BY discharge_date DESC NULLS LAST`,
    [pids.map(String)]) : [];
  const surgBy = new Map(); for (const s of surgeries) { const k = String(s.patient_id); surgBy.set(k, [...(surgBy.get(k) || []), s]); }
  const dsBy = new Map(); for (const d of discharges) if (!dsBy.has(String(d.patient_id))) dsBy.set(String(d.patient_id), d);

  const rows = consults.map((c, i) => {
    const adm = admByRef.get(c.consult_ref) || null;
    const pid = adm?.patient_id != null ? String(adm.patient_id) : null;
    // Only surgery on or after the consult belongs to it.
    const since = new Date(c.created_at).getTime() - 86_400_000;
    const surg = pid ? (surgBy.get(pid) || []).filter((s) => new Date(s.scheduled_date).getTime() >= since) : [];
    return consultToRow(c, { admission: adm, discharge: pid ? dsBy.get(pid) : null, surgeries: surg }, i);
  });
  const dates = rows.map((r) => r.referral_date).filter(Boolean).sort();
  return { variables: VARIABLES, rows, meta: { n: rows.length, from: dates[0] || null, to: dates[dates.length - 1] || null } };
}

export default async function handler(req, res) {
  if (cors(req, res)) return;
  const auth = authenticateRequest(req);
  if (!auth.authenticated) return res.status(401).json({ error: auth.error });
  const user = auth.user;
  if (!(await mayResearch(user))) {
    return res.status(403).json({ error: 'Research data is open to consultants, registrars, administrators and the unit\'s research approvers.' });
  }
  const url = new URL(req.url, `http://${req.headers.host}`);
  const action = url.searchParams.get('action') || 'dataset';
  let body = req.body;
  if (typeof body === 'string') { try { body = JSON.parse(body); } catch { body = {}; } }
  body = body || {};

  try {
    if (req.method === 'GET' && action === 'dataset') {
      const data = await buildDataset();
      let gov = {}; try { gov = await getGovernance(); } catch { /* defaults */ }
      await auditClinical(user, { action: 'research_dataset_read', entity: 'received_consults', detail: { rows: data.rows.length } });
      return res.status(200).json({
        ...data,
        meta: { ...data.meta, ethics_reference: gov.d7_ethics_reference || '', generated_at: new Date().toISOString(), deidentified: true },
      });
    }

    if (req.method === 'GET' && action === 'references') {
      const q = url.searchParams.get('q') || '';
      if (!q.trim()) return res.status(400).json({ error: 'Give search terms' });
      try {
        const references = await searchPubMed(q, Number(url.searchParams.get('max')) || 15);
        return res.status(200).json({ references, source: 'PubMed (NCBI)' });
      } catch (e) {
        return res.status(502).json({ error: `PubMed could not be reached: ${e.message}` });
      }
    }

    if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

    if (action === 'write' || action === 'topics') {
      if (!(await externalAiAllowed())) return res.status(403).json({ error: 'External AI is switched off by the unit (Clinical Governance, D5). The analyses and tables are still available.', code: 'AI_DISABLED' });
      if (!getAIKey()) return res.status(503).json({ error: 'Claude is not configured on the server.', code: 'AI_NOT_CONFIGURED' });
    }

    if (action === 'write') {
      const section = String(body.section || '');
      if (!SECTIONS[section]) return res.status(400).json({ error: 'Unknown section' });
      const ctx = body.context || {};
      const msg = sectionRequest(section, ctx);
      if (msg.length > MAX_CONTEXT) return res.status(413).json({ error: 'Too much material for one section — remove some analyses or references.' });
      const out = await chatJSON({
        temperature: 0.3, max_tokens: section === 'discussion' ? 3200 : 2200,
        messages: [{ role: 'system', content: PAPER_SYSTEM_PROMPT }, { role: 'user', content: `${msg}\n\nReturn the JSON object only.` }],
      }, { timeoutMs: 52000, retries: 0 });
      await auditClinical(user, { action: 'research_paper_section', entity: 'research', detail: { section, model: AI_MODEL, prompt_version: PAPER_PROMPT_VERSION, references: (ctx.references || []).length } });
      if (section === 'title') {
        return res.status(200).json({
          title: String(out.title || '').trim(), running_title: String(out.running_title || '').trim(),
          keywords: Array.isArray(out.keywords) ? out.keywords.map(String).slice(0, 8) : [], model: AI_MODEL,
        });
      }
      const text = String(out.text || '').trim();
      return res.status(200).json({ text, unsupported: unsupportedNumbers(text, ctx.results), model: AI_MODEL, prompt_version: PAPER_PROMPT_VERSION });
    }

    if (action === 'topics') {
      const profile = JSON.stringify(body.profile || {}).slice(0, 40000);
      const out = await chatJSON({
        temperature: 0.4, max_tokens: 3500,
        messages: [{ role: 'system', content: TOPICS_PROMPT }, { role: 'user', content: `${profile}\n\nReturn the JSON object only.` }],
      }, { timeoutMs: 52000, retries: 0 });
      await auditClinical(user, { action: 'research_topics', entity: 'research', detail: { model: AI_MODEL } });
      return res.status(200).json({ topics: Array.isArray(out.topics) ? out.topics.slice(0, 12) : [], model: AI_MODEL });
    }

    return res.status(400).json({ error: 'Unknown action' });
  } catch (e) {
    if (e instanceof AIError) return res.status(e.status && e.status >= 400 ? e.status : 502).json({ error: `Claude could not write this: ${e.message}` });
    console.error('research:', e);
    return res.status(500).json({ error: e.message || 'Research module error' });
  }
}
