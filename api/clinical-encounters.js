// Structured clinical encounters API — initial clerking, follow-up encounters
// and the problem list / plan they feed.
//
//   GET  ?patient_id=                 -> encounters, problems, plan items, can_sign
//   GET  ?id=                         -> one encounter
//   GET  ?pending=1                   -> reviews awaiting approval, all patients (signers only)
//   GET  ?approval_counts=1           -> {counts, total}: items waiting on /approvals for this user (menu badge)
//   GET  ?approval_turnaround=1&days= -> submission→approval wait, median + longest, by type and approver
//                                        (admin / super_admin / consultant; read-only)
//   POST ?action=save                 {id?, version?, patient_id, encounter_type, data, suggestions, summary, narrative}
//   POST ?action=submit&id=           {version}  -> signed (signer) or pending_review (house officer)
//   POST ?action=sign&id=             {version}  -> sign a pending encounter (D6 sign roles)
//   POST ?action=referrals&id=        signed condition review: (re)create its consult letters, MDT units,
//                                        weekly unit reviews and pending meal plan (idempotent; signers)
//   POST ?action=return&id=           {version, comment} -> pending_review back to draft for its author (signers);
//                                        the comment goes to the author's "For your action" inbox
//   GET  ?action=approval_reminder    Vercel Cron only (Authorization: Bearer CRON_SECRET; also reached as
//                                        /api/cron/approval-reminder) -> daily push to signers when reviews wait > 24 h
//   POST ?action=error&id=            {reason}   -> entered in error
//   POST ?action=problem&id=          {status, note}
//   POST ?action=plan_item&id=        {status, note}
//   POST ?action=suggest              {patient_id, payload}  -> de-identified AI suggestions (D5)
//   POST ?action=wound_ai_review      {patient_id, images[], context} -> Claude's DRAFT review of wound photographs (D5)
import { cors, authenticateRequest } from './_lib/auth.js';
import { auditClinical } from './_lib/clinicalRecords.js';
import { externalAiAllowed } from './_lib/governance.js';
import { chatJSON, getAIKey, AIError, AI_MODEL } from './_lib/claude.js';
import { deidentifyText, identifiersForPatient } from './_lib/deidentify.js';
import { query } from './_lib/db.js';
import { notifyUsers } from './_lib/notify.js';
import { ensureCommentTable, insertRoutedComment } from './_lib/commentRouting.js';
import { WOUND_AI_PROMPT_VERSION, WOUND_AI_SYSTEM_PROMPT, ageFrom, checkImages, contextText, normaliseWoundReview } from './_lib/woundAiReview.js';
import {
  ensureEncounterTables, listForPatient, getEncounter, saveEncounter, submitEncounter, markEncounterInError,
  updateTracked, canSign, AI_SYSTEM_PROMPT, normaliseAiSuggestions, listPendingReviews,
  notifyReviewSubmitted, sendApprovalReminder, cronAuthorised, returnEncounter, encounterTitle, reviewDeepLink,
} from './_lib/clinicalEncounters.js';
import { approvalCounts, approvalTurnaround, TURNAROUND_ROLES } from './_lib/approvalQueue.js';
import { onReviewSigned } from './_lib/reviewReferrals.js';
import { ensureNutritionTables } from './_lib/nutrition.js';

/** The sign hook (api/_lib/reviewReferrals.js): logged and audited, never thrown. */
async function signedReviewReferrals(enc, user) {
  if (enc?.status !== 'signed' || enc?.encounter_type !== 'condition_review') return null;
  try {
    const out = await onReviewSigned(enc, user, { notify: notifyUsers, ensureNutrition: ensureNutritionTables });
    if (out.errors.length) console.error('review referrals:', enc.id, out.errors);
    if (out.consults.length || out.meal_plan) {
      await auditClinical(user, { action: 'review_referrals', entity: 'clinical_encounters', entityId: enc.id, patientId: enc.patient_id,
        detail: { units: out.consults.map(c => c.unit), meal_plan: out.meal_plan?.id ?? null, errors: out.errors.length } });
    }
    return out;
  } catch (e) {
    console.error('review referrals failed:', enc.id, e);
    return { consults: [], mdt: [], meal_plan: null, notified: 0, errors: [String(e?.message || e)] };
  }
}

export default async function handler(req, res) {
  if (cors(req, res)) return;
  const url = new URL(req.url, `http://${req.headers.host}`);
  const action = url.searchParams.get('action') || '';

  // Vercel Cron (vercel.json "crons"): no user token, the CRON_SECRET bearer instead.
  if (action === 'approval_reminder' || url.pathname.endsWith('/cron/approval-reminder')) {
    if (!cronAuthorised(req)) return res.status(401).json({ error: 'Unauthorised' });
    try {
      return res.status(200).json(await sendApprovalReminder(notifyUsers));
    } catch (e) {
      console.error('approval reminder error:', e);
      return res.status(500).json({ error: 'Internal server error' });
    }
  }

  const auth = authenticateRequest(req);
  if (!auth.authenticated) return res.status(401).json({ error: auth.error });
  const user = auth.user;
  const id = url.searchParams.get('id');
  let body = req.body;
  if (typeof body === 'string') { try { body = JSON.parse(body); } catch { body = {}; } }
  body = body || {};

  try {
    await ensureEncounterTables();

    if (req.method === 'GET') {
      // The badge on the "Approvals" menu item: counts only, the same queues and rules as the page.
      if (url.searchParams.get('approval_counts')) {
        return res.status(200).json(await approvalCounts(query, user, { canSignReviews: await canSign(user) }));
      }
      if (url.searchParams.get('approval_turnaround')) {
        if (!TURNAROUND_ROLES.includes(user?.role)) return res.status(403).json({ error: 'Only consultants and administrators can see approval turnaround' });
        return res.status(200).json(await approvalTurnaround(query, url.searchParams.get('days')));
      }
      if (url.searchParams.get('pending')) {
        // Only those who can approve see the queue; everyone else gets an empty list.
        if (!(await canSign(user))) return res.status(200).json({ reviews: [], can_sign: false });
        return res.status(200).json({ reviews: await listPendingReviews(), can_sign: true });
      }
      if (id) {
        const enc = await getEncounter(id);
        return enc ? res.status(200).json({ encounter: enc }) : res.status(404).json({ error: 'Encounter not found' });
      }
      const patientId = url.searchParams.get('patient_id');
      if (!patientId) return res.status(400).json({ error: 'patient_id is required' });
      return res.status(200).json({ ...(await listForPatient(patientId)), can_sign: await canSign(user) });
    }

    if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

    if (action === 'save') {
      const r = await saveEncounter(body, user);
      if (r.error) return res.status(r.status).json({ error: r.error, current: r.current });
      if (r.status === 201) {
        await auditClinical(user, { action: 'create', entity: 'clinical_encounters', entityId: r.encounter.id, patientId: r.encounter.patient_id, detail: { type: r.encounter.encounter_type } });
      }
      return res.status(r.status).json({ encounter: r.encounter });
    }

    if (action === 'submit' || action === 'sign') {
      if (!id) return res.status(400).json({ error: 'id is required' });
      const r = await submitEncounter(id, body.version, user, { sign: action === 'sign' });
      if (r.error) return res.status(r.status).json({ error: r.error });
      await auditClinical(user, { action: r.encounter.status === 'signed' ? 'sign' : 'submit', entity: 'clinical_encounters', entityId: r.encounter.id, patientId: r.encounter.patient_id });
      // Waiting for approval: tell everyone who can approve it (never throws, never fails the submit).
      if (r.encounter.status === 'pending_review') await notifyReviewSubmitted(r.encounter, user, notifyUsers);
      // Signed condition review: its consult letters, MDT units, weekly reviews and meal plan (never fails the sign).
      const referrals = await signedReviewReferrals(r.encounter, user);
      return res.status(200).json({ encounter: r.encounter, ...(referrals ? { referrals } : {}), ...(await listForPatient(r.encounter.patient_id)) });
    }

    if (action === 'referrals') {
      if (!id) return res.status(400).json({ error: 'id is required' });
      if (!(await canSign(user))) return res.status(403).json({ error: 'Only those who can sign reviews can create the consult letters' });
      const enc = await getEncounter(id);
      if (!enc) return res.status(404).json({ error: 'Encounter not found' });
      if (enc.status !== 'signed' || enc.encounter_type !== 'condition_review') return res.status(409).json({ error: 'Only a signed condition review has consult letters to create' });
      return res.status(200).json({ referrals: await signedReviewReferrals(enc, user) });
    }

    if (action === 'return') {
      if (!id) return res.status(400).json({ error: 'id is required' });
      const r = await returnEncounter(id, body.version, user, body.comment);
      if (r.error) return res.status(r.status).json({ error: r.error });
      const enc = r.encounter;
      await auditClinical(user, { action: 'return', entity: 'clinical_encounters', entityId: enc.id, patientId: enc.patient_id, detail: { comment: r.comment.slice(0, 500) } });
      // The comment goes through the consultant-comment system, so it is in the author's
      // "For your action" inbox on their dashboard (routed to the submitter, else the patient's team).
      const title = encounterTitle(enc);
      let patientName = null, hospitalNumber = null;
      try {
        const p = await query('SELECT first_name, last_name, hospital_number FROM patients WHERE id::text = $1', [String(enc.patient_id)]);
        patientName = [p.rows[0]?.first_name, p.rows[0]?.last_name].filter(Boolean).join(' ') || null;
        hospitalNumber = p.rows[0]?.hospital_number || null;
      } catch { /* the comment is still routed to the submitter */ }
      let commentId = null, recipients = [];
      try {
        await ensureCommentTable(query);
        const c = await insertRoutedComment(query, {
          entity_type: 'encounter', entity_id: String(enc.id),
          comment: `Returned for changes: ${r.comment}`,
          patient_id: enc.patient_id, patient_name: patientName, hospital_number: hospitalNumber,
          submitter_id: enc.created_by != null ? String(enc.created_by) : null, submitter_name: enc.created_by_name,
          item_label: title,
          item_snapshot: { kind: title, at: enc.created_at ? new Date(enc.created_at).toISOString() : null, by: enc.created_by_name, text: `Returned for changes: ${r.comment}` },
        }, user);
        commentId = c.row.id; recipients = c.route.recipients;
      } catch (e) {
        console.error('return comment not recorded:', e);
      }
      const by = user?.full_name || user?.name || 'A consultant';
      await notifyUsers(recipients.length ? recipients : [enc.created_by], {
        title: `Review returned: ${title}${patientName ? ` for ${patientName}` : ''}`,
        body: `${by}: ${r.comment.slice(0, 160)}`,
        url: reviewDeepLink(enc),
        tag: `review-returned-${enc.id}`,
      });
      return res.status(200).json({ encounter: enc, comment_id: commentId });
    }

    if (action === 'error') {
      if (!id) return res.status(400).json({ error: 'id is required' });
      const r = await markEncounterInError(id, user, body.reason);
      if (r.error) return res.status(r.status).json({ error: r.error });
      await auditClinical(user, { action: 'entered_in_error', entity: 'clinical_encounters', entityId: id, patientId: r.encounter.patient_id, detail: { reason: String(body.reason).slice(0, 200) } });
      return res.status(200).json({ encounter: r.encounter });
    }

    if (action === 'problem' || action === 'plan_item') {
      if (!id) return res.status(400).json({ error: 'id is required' });
      const r = await updateTracked(action === 'problem' ? 'problem' : 'plan', id, body.status, body.note, user);
      if (r.error) return res.status(r.status).json({ error: r.error });
      await auditClinical(user, { action: 'status_change', entity: action === 'problem' ? 'clinical_problems' : 'clinical_plan_items', entityId: id, patientId: r.item.patient_id, detail: { status: body.status } });
      return res.status(200).json({ item: r.item });
    }

    if (action === 'suggest') {
      if (!(await externalAiAllowed())) {
        return res.status(403).json({ error: 'External AI is switched off by the unit (Clinical Governance, D5). Rule-based suggestions are still shown.', code: 'AI_DISABLED' });
      }
      if (!getAIKey()) return res.status(503).json({ error: 'AI is not configured on the server.', code: 'AI_NOT_CONFIGURED' });
      if (!body.payload || typeof body.payload !== 'object') return res.status(400).json({ error: 'payload is required' });
      const text = JSON.stringify(body.payload).slice(0, 40000);
      const clean = deidentifyText(text, await identifiersForPatient(body.patient_id));
      try {
        const raw = await chatJSON({
          model: AI_MODEL, temperature: 0.2, max_tokens: 2500,
          messages: [{ role: 'system', content: AI_SYSTEM_PROMPT }, { role: 'user', content: clean }],
        });
        const out = normaliseAiSuggestions(raw);
        await auditClinical(user, { action: 'ai_request', entity: 'clinical_encounters', patientId: body.patient_id || null, detail: { purpose: 'clerking_suggestions', model: AI_MODEL, deidentified: true, ok: true, count: out.suggestions.length } });
        return res.status(200).json({ ...out, model: AI_MODEL, deidentified: true });
      } catch (e) {
        await auditClinical(user, { action: 'ai_request', entity: 'clinical_encounters', patientId: body.patient_id || null, detail: { purpose: 'clerking_suggestions', ok: false, status: e?.status || null } });
        const status = e instanceof AIError && e.status === 429 ? 429 : 502;
        return res.status(status).json({ error: 'The AI service did not respond. Rule-based suggestions are still available.' });
      }
    }

    if (action === 'wound_ai_review') {
      if (!(await externalAiAllowed())) {
        return res.status(403).json({ error: 'External AI is switched off by the unit (Clinical Governance, D5).', code: 'AI_DISABLED' });
      }
      if (!getAIKey()) return res.status(503).json({ error: 'AI is not configured on the server.', code: 'AI_NOT_CONFIGURED' });
      if (!body.patient_id) return res.status(400).json({ error: 'patient_id is required' });
      const chk = checkImages(body.images);
      if (chk.error) return res.status(400).json({ error: chk.error });
      // Age and sex from the record; names and numbers never leave the server.
      let ageYears = null, sex = null;
      try {
        const p = await query('SELECT date_of_birth, gender FROM patients WHERE id::text = $1', [String(body.patient_id)]);
        ageYears = ageFrom(p.rows[0]?.date_of_birth);
        sex = p.rows[0]?.gender ? String(p.rows[0].gender) : null;
      } catch { /* the review still runs without them */ }
      const text = deidentifyText(contextText({ context: body.context, ageYears, sex, images: chk.images }), await identifiersForPatient(body.patient_id));
      try {
        const raw = await chatJSON({
          max_tokens: 3500,
          messages: [
            { role: 'system', content: WOUND_AI_SYSTEM_PROMPT },
            { role: 'user', content: [
              ...chk.images.map(im => ({ type: 'image_url', image_url: { url: im.url } })),
              { type: 'text', text: `${text}\n\nReturn the JSON object only. Keep every key. Be concise: one or two sentences per text field, at most 6 differentials, at most 20 plan lines.` },
            ] },
          ],
        }, { timeoutMs: 55000, retries: 0 });
        const review = normaliseWoundReview(raw);
        await auditClinical(user, { action: 'ai_request', entity: 'clinical_encounters', patientId: body.patient_id, detail: { purpose: 'wound_ai_review', model: AI_MODEL, prompt: WOUND_AI_PROMPT_VERSION, images: chk.images.length, deidentified: true, ok: true } });
        return res.status(200).json({ review, model: AI_MODEL, prompt_version: WOUND_AI_PROMPT_VERSION, generated_at: new Date().toISOString(), age_years: ageYears });
      } catch (e) {
        await auditClinical(user, { action: 'ai_request', entity: 'clinical_encounters', patientId: body.patient_id, detail: { purpose: 'wound_ai_review', ok: false, status: e?.status || null } });
        const status = e instanceof AIError && e.status === 429 ? 429 : e instanceof AIError && e.status === 422 ? 422 : 502;
        return res.status(status).json({ error: status === 429 ? 'The AI service is busy — try again shortly.' : status === 422 ? 'Claude declined to review these photographs.' : 'The review did not complete in time. Try again, or with fewer photographs.' });
      }
    }

    return res.status(400).json({ error: 'Unknown action' });
  } catch (e) {
    console.error('clinical-encounters error:', e);
    return res.status(500).json({ error: 'Internal server error' });
  }
}
