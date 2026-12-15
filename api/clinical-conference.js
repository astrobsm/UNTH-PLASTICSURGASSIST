// Clinical Conference — Claude writes one section of a professor-level deck.
//
//   POST ?action=section {topic, section, patient_id?, case_text?}
//        -> { slides: [{title, points, pearl, evidence, question, notes, refs}], references, model }
//
// Anyone signed in may prepare a conference. Claude is used only when the unit
// allows external AI (Clinical Governance, D5). The index case goes out with
// names, hospital numbers and phone numbers removed, and by age and sex only.
// Every request is audited.
import { cors, authenticateRequest } from './_lib/auth.js';
import { auditClinical } from './_lib/clinicalRecords.js';
import { externalAiAllowed } from './_lib/governance.js';
import { chatJSON, getAIKey, AIError, AI_MODEL } from './_lib/claude.js';
import { deidentifyText, identifiersForPatient } from './_lib/deidentify.js';
import { CONFERENCE_PROMPT_VERSION, CONFERENCE_SYSTEM_PROMPT, sectionById, sectionRequest, normaliseSection } from './_lib/conferenceDeck.js';

export default async function handler(req, res) {
  if (cors(req, res)) return;
  const auth = authenticateRequest(req);
  if (!auth.authenticated) return res.status(401).json({ error: auth.error });
  const user = auth.user;
  const url = new URL(req.url, `http://${req.headers.host}`);
  const action = url.searchParams.get('action') || '';
  let body = req.body;
  if (typeof body === 'string') { try { body = JSON.parse(body); } catch { body = {}; } }
  body = body || {};

  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  if (action !== 'section') return res.status(400).json({ error: 'Unknown action' });

  const topic = String(body.topic || '').trim();
  const section = sectionById(String(body.section || ''));
  if (!topic) return res.status(400).json({ error: 'Give the conference topic' });
  if (!section) return res.status(400).json({ error: 'Unknown section' });

  try {
    if (!(await externalAiAllowed())) {
      return res.status(403).json({ error: 'External AI is switched off by the unit (Clinical Governance, D5).', code: 'AI_DISABLED' });
    }
    if (!getAIKey()) return res.status(503).json({ error: 'AI is not configured on the server.', code: 'AI_NOT_CONFIGURED' });

    let caseText = String(body.case_text || '').slice(0, 6000);
    if (caseText) caseText = deidentifyText(caseText, await identifiersForPatient(body.patient_id));
    if (section.needsCase && !caseText) return res.status(400).json({ error: 'The index case section needs a patient' });

    const out = await chatJSON({
      temperature: 0.3,
      max_tokens: section.id === 'summary' ? 2000 : 3800,
      messages: [
        { role: 'system', content: CONFERENCE_SYSTEM_PROMPT },
        { role: 'user', content: `${sectionRequest({ topic, sectionId: section.id, caseText, withCase: !!caseText })}\n\nReturn the JSON object only.` },
      ],
    }, { timeoutMs: 55000, retries: 0 });

    const result = normaliseSection(out, section.id);
    await auditClinical(user, {
      action: 'conference_deck_section', entity: 'clinical_conference', patientId: caseText ? body.patient_id ?? null : null,
      detail: { topic: topic.slice(0, 200), section: section.id, slides: result.slides.length, model: AI_MODEL, prompt_version: CONFERENCE_PROMPT_VERSION },
    });
    if (!result.slides.length) return res.status(502).json({ error: 'Claude returned no usable slides for this section — try again.' });
    return res.status(200).json({ ...result, model: AI_MODEL, prompt_version: CONFERENCE_PROMPT_VERSION });
  } catch (e) {
    if (e instanceof AIError) {
      const status = e.status === 429 ? 429 : e.status === 504 ? 504 : 502;
      return res.status(status).json({ error: e.status === 429 ? 'Claude is busy — this section will be retried.' : `Claude could not write this section: ${e.message}` });
    }
    console.error('clinical-conference:', e);
    return res.status(500).json({ error: e.message || 'Clinical conference error' });
  }
}
