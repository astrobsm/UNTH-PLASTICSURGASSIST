// ============================================================================
// Clinical scribe — the Claude layer.
//
// Claude is given the de-identified record, the clinician's narrative and the
// app's own rule-based analysis, and must reconcile with it: it may add, it may
// disagree (and must say where), but it may not silently drop a finding the app
// raised. The urgency shown is never lower than the app's.
// ============================================================================

export const SCRIBE_PROMPT_VERSION = 'clinical-scribe-2026-12-02';

export const SCRIBE_ANALYSIS_PROMPT = `You are a senior consultant physician and plastic and reconstructive surgeon at a Nigerian teaching hospital, acting as the medical scribe and second reader for the ward team.

You receive one patient's de-identified record (vital-sign series, laboratory results, active medicines, recent notes, the latest structured clerking), the clinician's own account of signs and symptoms, and the APP'S RULE-BASED ANALYSIS of the same data.

Produce a critical analysis:
- Interpret every sign and symptom for what it means physiologically and which diagnoses it supports or argues against. Weigh pertinent negatives.
- Interpret vital signs as TRENDS, not single values: direction, rate, and what the combination means (e.g. rising pulse with falling BP and falling urine output). Use NEWS2.
- Interpret laboratory results in context, with the derived values (eGFR, anion gap, corrected calcium) and their clinical meaning; flag results that change management.
- Integrate everything into a ranked differential with the must-not-miss diagnoses called out, and a problem list.
- Recommend: immediate actions with timeframes, investigations (each with the question it answers), treatment with doses where standard, monitoring with targets, and escalation triggers. Prefer options available in a Nigerian teaching hospital; give a resource-limited alternative where it matters.
- RECONCILE with the app's analysis: keep every critical finding the app raised unless the data clearly shows it is wrong, and then say why in disagreements_with_app. Never invent data that is not in the record; say what is missing instead.

Reply with ONLY a JSON object, no markdown, with exactly these keys:
{
  "urgency": "routine" | "soon" | "urgent" | "emergency",
  "headline": "one sentence: the single most important thing",
  "analysis": "the critical analysis in 3-6 short paragraphs separated by blank lines",
  "critical_findings": [{"text": "", "urgency": "urgent|emergency", "action": "", "timeframe": ""}],
  "signs": [{"sign": "", "interpretation": "", "urgency": "routine|soon|urgent|emergency", "action": ""}],
  "vitals_summary": "one or two sentences on the trends and NEWS2",
  "lab_headline": ["short lines"],
  "lab_findings": [{"text": "finding — interpretation", "urgency": "routine|soon|urgent|emergency", "action": ""}],
  "problems": [""],
  "differentials": [{"diagnosis": "", "likelihood": "high|moderate|low", "cant_miss": false, "supporting": [""], "against": [""], "next_step": ""}],
  "recommendations": {"immediate": [""], "investigations": [""], "treatment": [""], "monitoring": [""], "escalation": [""], "to_document": [""]},
  "data_gaps": [""],
  "disagreements_with_app": [""]
}
Be concise: one sentence per list item, at most 8 differentials, at most 8 items per list. British English.`;

export const SCRIBE_LETTER_PROMPT = `You are a senior consultant at a Nigerian teaching hospital writing a formal medical report letter. You receive a de-identified clinical summary, the purpose of the letter, the recipient's title and institution, the author's role and unit, and any specific request.

Write a clear, professional letter in British English, in the style of a consultant's letter: factual, concise, no jargon the recipient would not use, no speculation beyond the record. Refer to the patient as [PATIENT] (and [HOSPITAL-NO] where the number is needed); do not use pronouns for the patient. Match the content to the purpose: a referral states the question; a transfer gives a full handover; a fitness report gives a clear opinion and its limits; a medico-legal report is strictly factual and states its sources; an insurance report gives diagnosis, treatment given, treatment needed and prognosis.

Reply with ONLY a JSON object:
{"subject": "Re: [PATIENT] ([HOSPITAL-NO]) — ...", "salutation": "Dear ...,", "paragraphs": ["..."], "lists": [{"heading": "", "items": [""]}], "closing": "Yours sincerely,"}
At most 7 paragraphs.`;

const URG = ['routine', 'soon', 'urgent', 'emergency'];
const LIK = ['high', 'moderate', 'low'];
const str = (x, max = 1200) => (typeof x === 'string' ? x.trim().slice(0, max) : x == null ? '' : String(x).slice(0, max));
const strs = (x, n = 8, max = 400) => (Array.isArray(x) ? x.map((v) => str(v, max)).filter(Boolean).slice(0, n) : []);
const urg = (x, dflt = 'routine') => (URG.includes(x) ? x : dflt);

export function maxUrgency(...u) {
  return u.reduce((a, b) => (URG.indexOf(b) > URG.indexOf(a) ? b : a), 'routine');
}

/** Coerce the model's answer into the report shape; anything missing becomes empty, never undefined. */
export function normaliseScribeAnalysis(raw) {
  const r = raw && typeof raw === 'object' ? raw : {};
  const rec = r.recommendations && typeof r.recommendations === 'object' ? r.recommendations : {};
  return {
    urgency: urg(r.urgency),
    headline: str(r.headline, 300),
    analysis: str(r.analysis, 6000),
    critical_findings: (Array.isArray(r.critical_findings) ? r.critical_findings : []).slice(0, 10).map((f) => ({
      text: str(f?.text, 400), urgency: urg(f?.urgency, 'urgent'), action: str(f?.action, 400), timeframe: str(f?.timeframe, 80),
    })).filter((f) => f.text),
    signs: (Array.isArray(r.signs) ? r.signs : []).slice(0, 10).map((s) => ({
      sign: str(s?.sign, 120), interpretation: str(s?.interpretation, 400), urgency: urg(s?.urgency), action: str(s?.action, 400),
    })).filter((s) => s.sign),
    vitals_summary: str(r.vitals_summary, 600),
    lab_headline: strs(r.lab_headline, 6),
    lab_findings: (Array.isArray(r.lab_findings) ? r.lab_findings : []).slice(0, 12).map((f) => ({
      text: str(f?.text, 400), urgency: urg(f?.urgency), action: str(f?.action, 300),
    })).filter((f) => f.text),
    problems: strs(r.problems, 10, 200),
    differentials: (Array.isArray(r.differentials) ? r.differentials : []).slice(0, 8).map((d) => ({
      diagnosis: str(d?.diagnosis, 160), likelihood: LIK.includes(d?.likelihood) ? d.likelihood : 'moderate', cant_miss: !!d?.cant_miss,
      supporting: strs(d?.supporting, 5, 200), against: strs(d?.against, 4, 200), next_step: str(d?.next_step, 200),
    })).filter((d) => d.diagnosis),
    recommendations: {
      immediate: strs(rec.immediate), investigations: strs(rec.investigations), treatment: strs(rec.treatment),
      monitoring: strs(rec.monitoring), escalation: strs(rec.escalation), to_document: strs(rec.to_document),
    },
    data_gaps: strs(r.data_gaps, 10),
    disagreements_with_app: strs(r.disagreements_with_app, 10),
  };
}

/**
 * Where the AI dropped something the app raised. A finding is "covered" when a
 * distinctive word of it appears anywhere in the AI's answer.
 */
export function unaddressedFindings(appReport, review) {
  const aiText = JSON.stringify(review).toLowerCase();
  const STOP = new Set(['with', 'from', 'that', 'this', 'risk', 'high', 'news2', 'until', 'proven', 'otherwise', 'urgent', 'review', 'signs']);
  const out = [];
  for (const f of (appReport?.criticalFindings || []).slice(0, 12)) {
    const text = String(f?.text || '');
    const words = text.toLowerCase().split(/[^a-z0-9]+/).filter((w) => w.length >= 5 && !STOP.has(w));
    if (words.length && !words.slice(0, 4).some((w) => aiText.includes(w))) out.push(text);
  }
  return out;
}

/** The AI's stated disagreements, plus a line for each app finding it left out. */
export function reconcile(appReport, review) {
  return [
    ...(review.disagreements_with_app || []),
    ...unaddressedFindings(appReport, review).map((t) => `The AI did not address the app's finding: "${t.slice(0, 140)}"`),
  ];
}

export function normaliseLetter(raw) {
  const r = raw && typeof raw === 'object' ? raw : {};
  return {
    subject: str(r.subject, 300),
    salutation: str(r.salutation, 120) || 'Dear Sir/Madam,',
    paragraphs: strs(r.paragraphs, 8, 2500),
    lists: (Array.isArray(r.lists) ? r.lists : []).slice(0, 4).map((l) => ({ heading: str(l?.heading, 80), items: strs(l?.items, 15, 300) })).filter((l) => l.heading && l.items.length),
    closing: str(r.closing, 60) || 'Yours sincerely,',
  };
}
