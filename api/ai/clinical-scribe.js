// Clinical scribe — the Claude option.
//
//   POST ?action=analyse {patient_id, record, narrative, app_report}
//        -> {review, urgency, discrepancies[], model, prompt_version, deidentified}
//   POST ?action=letter  {patient_id, purpose, recipient{title, institution}, author{role, unit},
//                          request?, summary_text}
//        -> {letter, model, prompt_version, deidentified}
//
// The app's rule-based analysis is computed on the device and always shown;
// this adds Claude's reading of the same data. Governed by the unit's external
// AI setting (D5), de-identified before it leaves, and audited. The function
// limit is 30 s (vercel.json), so each call is sized to finish in 26 s.
import { cors, authenticateRequest } from '../_lib/auth.js';
import { auditClinical } from '../_lib/clinicalRecords.js';
import { externalAiAllowed } from '../_lib/governance.js';
import { chatJSON, getAIKey, AIError, AI_MODEL } from '../_lib/claude.js';
import { deidentifyText, identifiersForPatient } from '../_lib/deidentify.js';
import {
  SCRIBE_ANALYSIS_PROMPT, SCRIBE_LETTER_PROMPT, SCRIBE_PROMPT_VERSION,
  maxUrgency, normaliseLetter, normaliseScribeAnalysis, reconcile, unaddressedFindings,
} from '../_lib/clinicalScribe.js';

const NO_ACCESS = ['student', 'lab'];
const MAX_INPUT = 60000;
const PURPOSES = ['referral', 'update', 'transfer', 'fitness', 'medico_legal', 'insurance', 'general'];

export default async function handler(req, res) {
  if (cors(req, res)) return;
  const auth = authenticateRequest(req);
  if (!auth.authenticated) return res.status(401).json({ error: auth.error });
  const user = auth.user;
  if (NO_ACCESS.includes(user?.role)) return res.status(403).json({ error: 'Your role has no access to the clinical scribe' });
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const url = new URL(req.url, `http://${req.headers.host}`);
  const action = url.searchParams.get('action') || '';
  if (!['analyse', 'letter'].includes(action)) return res.status(400).json({ error: 'Unknown action' });

  let body = req.body;
  if (typeof body === 'string') { try { body = JSON.parse(body); } catch { body = {}; } }
  body = body || {};

  if (!(await externalAiAllowed())) return res.status(403).json({ error: 'External AI is switched off by the unit (Clinical Governance, D5). The app analysis is still available.', code: 'AI_DISABLED' });
  if (!getAIKey()) return res.status(503).json({ error: 'Claude is not configured on the server. The app analysis is still available.', code: 'AI_NOT_CONFIGURED' });

  const ids = body.patient_id ? await identifiersForPatient(body.patient_id) : [];
  const patientId = body.patient_id || null;

  if (action === 'analyse') {
    if (!body.record || typeof body.record !== 'object') return res.status(400).json({ error: 'record is required' });
    let text = JSON.stringify({ record: body.record, narrative: body.narrative || {}, app_analysis: body.app_report || {} });
    if (text.length > MAX_INPUT) return res.status(413).json({ error: 'The record is too large for the Claude analysis — the app analysis is still shown.' });
    text = deidentifyText(text, ids);
    try {
      const raw = await chatJSON({
        temperature: 0.1, max_tokens: 2600,
        messages: [
          { role: 'system', content: SCRIBE_ANALYSIS_PROMPT },
          { role: 'user', content: `${text}\n\nReturn the JSON object only.` },
        ],
      }, { timeoutMs: 26000, retries: 0 });
      const review = normaliseScribeAnalysis(raw);
      const appUrgency = body.app_report?.urgency;
      const urgency = maxUrgency(review.urgency, ['routine', 'soon', 'urgent', 'emergency'].includes(appUrgency) ? appUrgency : 'routine');
      const discrepancies = reconcile(body.app_report, review);
      const unaddressed = unaddressedFindings(body.app_report, review);
      await auditClinical(user, { action: 'ai_request', entity: 'clinical_scribe', patientId, detail: { purpose: 'clinical_scribe_analysis', model: AI_MODEL, prompt: SCRIBE_PROMPT_VERSION, deidentified: true, ok: true, urgency, discrepancies: discrepancies.length } });
      return res.status(200).json({ review, urgency, discrepancies, unaddressed, model: AI_MODEL, prompt_version: SCRIBE_PROMPT_VERSION, deidentified: true });
    } catch (e) {
      return fail(res, user, patientId, 'clinical_scribe_analysis', e);
    }
  }

  // letter
  const purpose = PURPOSES.includes(body.purpose) ? body.purpose : 'general';
  const summary = typeof body.summary_text === 'string' ? body.summary_text : '';
  if (!summary.trim()) return res.status(400).json({ error: 'summary_text is required' });
  const brief = {
    purpose,
    recipient: { title: String(body.recipient?.title || '').slice(0, 120), institution: String(body.recipient?.institution || '').slice(0, 200) },
    author: { role: String(body.author?.role || '').slice(0, 80), unit: String(body.author?.unit || '').slice(0, 160) },
    request: String(body.request || '').slice(0, 2000),
    summary: summary.slice(0, 40000),
  };
  const text = deidentifyText(JSON.stringify(brief), ids);
  try {
    const raw = await chatJSON({
      temperature: 0.3, max_tokens: 1800,
      messages: [
        { role: 'system', content: SCRIBE_LETTER_PROMPT },
        { role: 'user', content: `${text}\n\nReturn the JSON object only.` },
      ],
    }, { timeoutMs: 26000, retries: 0 });
    const letter = normaliseLetter(raw);
    if (!letter.paragraphs.length) throw new AIError('Empty letter', 502);
    await auditClinical(user, { action: 'ai_request', entity: 'clinical_scribe', patientId, detail: { purpose: 'clinical_scribe_letter', letter_purpose: purpose, model: AI_MODEL, prompt: SCRIBE_PROMPT_VERSION, deidentified: true, ok: true } });
    return res.status(200).json({ letter, model: AI_MODEL, prompt_version: SCRIBE_PROMPT_VERSION, deidentified: true });
  } catch (e) {
    return fail(res, user, patientId, 'clinical_scribe_letter', e);
  }
}

async function fail(res, user, patientId, purpose, e) {
  await auditClinical(user, { action: 'ai_request', entity: 'clinical_scribe', patientId, detail: { purpose, ok: false, status: e?.status || null } });
  const status = e instanceof AIError && e.status === 429 ? 429 : 502;
  return res.status(status).json({
    error: status === 429
      ? 'Claude is busy — try again shortly. The app analysis is still available.'
      : 'Claude did not finish in time. The app analysis is still available.',
  });
}
