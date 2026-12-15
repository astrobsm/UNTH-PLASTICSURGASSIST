// Meeting decks — Claude writes one section of a professor-level deck.
//
//   POST ?action=section {deck?, topic, section, patient_id?, case_text?}
//        deck: 'conference' (default) | 'mortality' | 'vte'
//        case_text: the index case, the record of the death, or the audit figures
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
import { CONFERENCE_PROMPT_VERSION, deckById, systemPromptFor, sectionById, sectionRequest, normaliseSection } from './_lib/conferenceDeck.js';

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

  const deckId = String(body.deck || 'conference');
  const deck = deckById(deckId);
  if (!deck) return res.status(400).json({ error: 'Unknown deck' });
  const topic = String(body.topic || '').trim();
  const section = sectionById(String(body.section || ''), deckId);
  if (!topic) return res.status(400).json({ error: 'Give the topic' });
  if (!section) return res.status(400).json({ error: 'Unknown section' });

  try {
    if (!(await externalAiAllowed())) {
      return res.status(403).json({ error: 'External AI is switched off by the unit (Clinical Governance, D5).', code: 'AI_DISABLED' });
    }
    if (!getAIKey()) return res.status(503).json({ error: 'AI is not configured on the server.', code: 'AI_NOT_CONFIGURED' });

    const ids = await identifiersForPatient(body.patient_id);
    let caseText = String(body.case_text || '').slice(0, deckId === 'conference' ? 6000 : 24000);
    if (caseText) caseText = deidentifyText(caseText, ids);
    const safeTopic = deidentifyText(topic, ids);
    if ((section.needsCase || deck.materialRequired) && !caseText) {
      return res.status(400).json({ error: deckId === 'vte' ? 'The audit figures are needed' : deckId === 'mortality' ? 'The case record is needed' : 'The index case section needs a patient' });
    }

    const out = await chatJSON({
      temperature: 0.3,
      max_tokens: /(^|-)(summary|close)$/.test(section.id) ? 2000 : 3800,
      messages: [
        { role: 'system', content: systemPromptFor(deckId) },
        { role: 'user', content: `${sectionRequest({ topic: safeTopic, sectionId: section.id, caseText, withCase: !!caseText, deck: deckId })}\n\nReturn the JSON object only.` },
      ],
    }, { timeoutMs: 55000, retries: 0 });

    const result = normaliseSection(out, section.id, deckId);
    await auditClinical(user, {
      action: 'conference_deck_section', entity: 'clinical_conference', patientId: caseText ? body.patient_id ?? null : null,
      detail: { deck: deckId, topic: topic.slice(0, 200), section: section.id, slides: result.slides.length, model: AI_MODEL, prompt_version: CONFERENCE_PROMPT_VERSION },
    });
    if (!result.slides.length) return res.status(502).json({ error: 'Claude returned no usable slides for this section — try again.' });
    return res.status(200).json({ ...result, model: AI_MODEL, prompt_version: CONFERENCE_PROMPT_VERSION });
  } catch (e) {
    if (e instanceof AIError) {
      const status = e.status === 429 ? 429 : e.status === 504 ? 504 : 502;
      return res.status(status).json({ error: e.status === 429 ? 'Claude is busy — this section will be retried.' : `Claude could not write this section: ${e.message}` });
    }
    console.error('clinical-conference:', deckId, e);
    return res.status(500).json({ error: e.message || 'Clinical conference error' });
  }
}
