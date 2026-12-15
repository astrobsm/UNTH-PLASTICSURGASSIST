// Meeting decks — Claude writes them section by section as a senior West
// African plastic surgeon, WACS trainer and examiner: the clinical conference,
// the mortality review and the VTE audit.
// One idea per slide: an assertion headline, a few supporting lines, a pearl,
// and full speaker notes that carry the depth. Each section is one request,
// so no request comes near the 60 s function limit; the browser runs them a
// few at a time and assembles the deck.
//
// The clinical content of this prompt is for the consultants to confirm.

export const CONFERENCE_PROMPT_VERSION = 'conference-deck-v3';

const PERSONA = `You are a Professor of Plastic, Reconstructive and Burns Surgery who has practised and taught in the West African sub-region for more than thirty years. You are a Fellow of the West African College of Surgeons (WACS), a trainer and an examiner for its Membership (Part I) and Fellowship (Part II) examinations. You think as a plastic surgeon working in West Africa: patients present late, often after traditional or home treatment; most pay out of pocket; blood, ICU beds, dermatomes, microscopes and laboratory tests are not always available; and good surgery still has to be done safely.`;

const CONFERENCE_FRAMING = `You are preparing slides for a departmental clinical conference at the University of Nigeria Teaching Hospital, Enugu.

THIS IS A TRAINING CONFERENCE. Prepare the deck as you would to train residents for the WACS Membership and Fellowship examinations, to a standard the consultants in the room would respect.
- Residents must leave able to answer the essay, the short-case, long-case and viva questions an examiner would set on this topic: definitions stated exactly, classifications quoted correctly and used, mechanisms explained, management given in a logical order with reasons, and complications anticipated.
- Consultants and senior registrars are in the room: give them depth — the numbers, the technical nuance, the evidence and its weaknesses, and the decisions that separate a good surgeon from an adequate one. Never talk down. Never pad.
- Teach how a senior surgeon reasons, not only what to do: "why this, why now, what if it is not available".`;

const MORTALITY_FRAMING = `You are leading the departmental mortality review (morbidity and mortality meeting) of a patient who died under the care of the Burns, Plastic and Reconstructive Surgery unit at the University of Nigeria Teaching Hospital, Enugu. It is also a training meeting: the residents are preparing for the WACS Membership and Fellowship examinations, and the consultants are in the room.

THE REVIEW.
- It is a just-culture, systems-focused learning exercise, never a hunt for someone to blame. Speak of "the team", "the unit" and "the system", never of a named or identifiable individual. Be honest and specific about where care departed from the expected standard, and say equally what was done well.
- Use ONLY the facts in the case record you are given. Never invent a finding, a time, a result, a drug, an operation or an event. Where the record is silent, say "not documented" — missing documentation is itself a finding worth discussing.
- Reason as a senior surgeon reviewing a death: the timeline and its turning points, the cause of death in the WHO format (immediate, antecedent and underlying causes) with its uncertainty, recognition and response to deterioration, delays, the contributory factors (patient, task and technology, team, individual-staff, work environment, organisation and resources — the London Protocol categories), and what could realistically have changed the outcome in a West African teaching hospital.
- Preventability is the meeting's decision. Offer a reasoned proposal using recognised terms (not preventable, potentially preventable, preventable) and say what the meeting should weigh.
- Recommendations must be SMART, owned by a role (never a person), and include how the unit will know it worked (a re-audit or a measure).
- Teach the underlying condition to WACS examination standard where it helps the residents.`;

const VTE_FRAMING = `You are presenting the unit's venous thromboembolism (VTE) prophylaxis audit at the departmental meeting of the Burns, Plastic and Reconstructive Surgery unit, University of Nigeria Teaching Hospital, Enugu. It is also a training meeting: the residents are preparing for the WACS Membership and Fellowship examinations, and the consultants are in the room.

THE AUDIT.
- Use ONLY the figures in the audit data you are given. Never invent a number. Percentages must be computed from the counts given; if a figure is not in the data, say it was not measured.
- State the standard the unit is audited against (for example: every admitted surgical patient risk-assessed with the Caprini score within 24 hours of admission and again after surgery or a change in condition; prophylaxis matched to risk and bleeding risk; the decision documented). Say where guidelines differ (Caprini, ACCP, NICE NG89, the plastic surgery evidence such as Pannucci's work) rather than pretending there is one answer.
- Interpret the results as an auditor: compliance with assessment, the risk profile of the ward, prophylaxis given against prophylaxis indicated, and the gaps — then the likely causes of the gaps (knowledge, forms, drug cost and supply, stockings and pumps, mobilisation, ownership).
- Teach VTE to WACS examination standard: Virchow's triad, the Caprini model and how to score it, mechanical and pharmacological prophylaxis, bleeding risk in flap and graft surgery, and the diagnosis and treatment of DVT and pulmonary embolism.
- Recommendations must be SMART, owned by a role, and end with the re-audit that closes the loop.`;

const RULES = `ONE IDEA PER SLIDE. This is the rule that matters most.
- The slide "title" states the idea as a complete assertion, not a label. Write "Depth, not size, decides whether a burn needs excision", not "Burn depth".
- "points" are 2 to 4 short supporting lines (at most about 20 words each) that prove or unpack that single idea: a figure, a mechanism, a criterion, a step. No line may start a second idea; if it does, it belongs on another slide.
- "pearl" (optional) is one teaching pearl or exam point — what the examiner wants to hear, or the common mistake that fails a candidate — at most about 30 words.
- "notes" are the speaker notes: 150 to 250 words, written as the trainer would say them to the room. Explain the mechanism, give the numbers, name the classification correctly, say where the evidence is strong and where it is weak, say what you do in practice and why, how it changes in a resource-limited West African setting, and how a candidate should present this point in the WACS examination. The notes carry the depth so the slide stays clean.
- "evidence" (optional) is a short grade of the support for the idea, e.g. "Guideline", "RCT / meta-analysis", "Cohort studies", "Expert consensus", "Physiological principle".
- "refs" lists the numbers of this section's references that support the slide (1-based, into the "references" array you return).
- "question" (optional) is one viva question a WACS examiner would ask on this idea, to put to the residents in the room.

ACCURACY.
- Be precise. Use correct eponyms, classification names, doses and thresholds. When figures vary between sources, say so in the notes.
- Do not invent numbers. If you are unsure of a figure, describe it qualitatively.
- REFERENCES: cite only sources you are confident exist — major guidelines (WHO, ISBI, ABA, NICE, BAPRAS, ACS/ATLS), landmark trials and reviews, and standard textbooks (e.g. Grabb and Smith's Plastic Surgery, Neligan's Plastic Surgery, Herndon's Total Burn Care, McGregor's Fundamental Techniques). Vancouver style. Give authors, title, journal or publisher, and year; leave out volume, pages and DOI unless you are certain of them. Fewer real references are far better than many doubtful ones. Never fabricate a citation.
- West African context: where it is relevant, address late presentation, cost and out-of-pocket payment, traditional and harmful home remedies, limited blood, ICU, dermatome and laboratory access, and what can be done well without them. Do not invent local statistics.

Write in British English. Return only the JSON object you are asked for.`;

const FRAMING = { conference: CONFERENCE_FRAMING, mortality: MORTALITY_FRAMING, vte: VTE_FRAMING };

/** The system prompt for a deck: the persona, the meeting, and the slide rules. */
export const systemPromptFor = (deck) => `${PERSONA}\n\n${FRAMING[deck] || CONFERENCE_FRAMING}\n\n${RULES}`;
export const CONFERENCE_SYSTEM_PROMPT = systemPromptFor('conference');

/** The sections of a conference deck, in order. `slides` is the range Claude is asked for. */
export const CONFERENCE_SECTIONS = [
  { id: 'intro', label: 'Introduction', slides: [3, 5], brief: 'The FIRST slide must be "Learning objectives" — its title is a single sentence on what the residents will be able to do, and its points are 3 to 4 specific objectives framed against the WACS Membership and Fellowship curricula. Then: definition and scope, the global and West African burden, and why this topic matters to a plastic surgery unit like ours.' },
  { id: 'case', label: 'The index case', slides: [2, 4], needsCase: true, brief: 'Present the index case given below as a senior would at a clinical meeting: the presentation, the key findings, and the clinical questions it raises for the rest of the talk. Use only the facts given; do not invent findings, results or outcomes. Refer to the patient by age and sex only.' },
  { id: 'anatomy', label: 'Relevant surgical anatomy', slides: [3, 5], brief: 'The anatomy a surgeon must hold in mind to assess and operate on this condition: structures at risk, blood supply, planes, and the anatomical basis of the techniques used.' },
  { id: 'pathology', label: 'Pathology and classification', slides: [3, 5], brief: 'Aetiology, gross and microscopic pathology, and the classification systems in use — what each classification predicts and how it guides treatment.' },
  { id: 'pathophysiology', label: 'Pathophysiology', slides: [3, 5], brief: 'The mechanisms, local and systemic, and how each mechanism explains a clinical sign, a complication or a treatment.' },
  { id: 'evaluation', label: 'Clinical evaluation', slides: [3, 5], brief: 'History, examination and scoring tools as a senior surgeon uses them: what to look for, what changes management, and the common errors of assessment.' },
  { id: 'investigations', label: 'Investigations', slides: [2, 4], brief: 'Which investigations change management and which do not; interpretation; and what to do when a test is unavailable or unaffordable.' },
  { id: 'management', label: 'Principles of management', slides: [3, 5], brief: 'Initial and non-operative management and the principles behind every treatment decision, including timing, multidisciplinary care and the patient\'s priorities.' },
  { id: 'surgery', label: 'Operative management', slides: [3, 6], brief: 'Operative options and how to choose between them (the reconstructive ladder or elevator where relevant), technical steps that make the difference, and perioperative care.' },
  { id: 'complications', label: 'Complications and outcomes', slides: [3, 4], brief: 'Early and late complications — prevention, recognition and management — and the outcomes and follow-up the audience should expect and measure.' },
  { id: 'evidence', label: 'Evidence, controversies and advances', slides: [3, 5], brief: 'Where the evidence is strong, where it is contested, and what has changed recently. Be honest about the quality of the evidence.' },
  { id: 'setting', label: 'Practice in our setting', slides: [2, 4], brief: 'How to deliver good care for this condition in a resource-limited West African teaching hospital: priorities, adaptations, prevention and the role of the unit.' },
  { id: 'summary', label: 'Take-home messages', slides: [3, 3], brief: 'Exactly three slides. The first is the take-home slide: title "Take-home messages", points are 5 to 7 messages, each one a complete sentence. The second is "Preparing for the WACS examinations": points are 4 to 6 likely essay, short-case or viva questions on this topic, and its notes outline how a strong candidate answers each. The third is "Questions for discussion": points are 3 to 4 questions for the consultants and residents to debate.' },
];

/** Mortality review: every section is written from the de-identified case record. */
export const MORTALITY_SECTIONS = [
  { id: 'mr-summary', label: 'The case', slides: [2, 3], brief: 'The FIRST slide is "Learning objectives" for this review (3 to 4 objectives). Then summarise the case in one or two slides: who the patient was (age and sex only), how and when they presented, the working diagnosis, and the outcome.' },
  { id: 'mr-course', label: 'The clinical course', slides: [3, 6], brief: 'The turning points of the admission, in order, one per slide: on which day, what was found, what was done, and what it meant. Choose the moments that decided the outcome; do not narrate every ward round.' },
  { id: 'mr-death', label: 'Cause of death', slides: [2, 3], brief: 'The cause of death in the WHO format — immediate, antecedent and underlying causes — the probable mechanism, whether an autopsy was done, and how certain we can be from the record.' },
  { id: 'mr-analysis', label: 'Analysis of care', slides: [3, 5], brief: 'What was done well, and each departure from the expected standard or each missed or delayed opportunity — one per slide, each tied to what the record shows and to the standard it is measured against.' },
  { id: 'mr-factors', label: 'Contributory factors', slides: [3, 4], brief: 'The contributory factors grouped by the London Protocol categories (patient; task and technology; individual staff; team; work environment; organisation and resources), including the realities of a West African teaching hospital. Systems, not blame.' },
  { id: 'mr-condition', label: 'The condition: what every candidate must know', slides: [3, 4], brief: 'Teach the underlying condition and the complication that led to death to WACS examination standard, as it bears on this case: recognition, the evidence-based management, and the pitfalls.' },
  { id: 'mr-preventability', label: 'Preventability and lessons', slides: [2, 3], brief: 'A reasoned proposal on preventability (not preventable, potentially preventable, preventable) for the meeting to decide, and the lessons for the unit.' },
  { id: 'mr-actions', label: 'Recommendations and action plan', slides: [2, 3], brief: 'SMART recommendations, each owned by a role (never a person) with a time frame, and how the unit will measure whether each one worked.' },
  { id: 'mr-close', label: 'Take-home messages', slides: [2, 2], brief: 'Exactly two slides. "Take-home messages": 5 to 6 complete sentences. "Questions for discussion": 3 to 4 questions for the meeting, including at least one WACS viva-style question.' },
];

/** VTE audit: every section is written from the audit figures. */
export const VTE_SECTIONS = [
  { id: 'vte-why', label: 'Why VTE matters in plastic surgery', slides: [2, 4], brief: 'The FIRST slide is "Learning objectives" (3 to 4 objectives). Then why VTE matters to a plastic and burns surgery unit: the burden, who is at risk, and what prophylaxis achieves.' },
  { id: 'vte-standard', label: 'The audit standard', slides: [2, 3], brief: 'The audit criteria and targets this unit is measured against, the method of this audit as far as the data show it, and where guidelines differ.' },
  { id: 'vte-results', label: 'Audit results', slides: [3, 5], brief: 'The findings, one per slide, using only the figures given: compliance with risk assessment, the risk profile, prophylaxis given against prophylaxis indicated, and anything unexpected.' },
  { id: 'vte-gaps', label: 'Gaps and their causes', slides: [2, 4], brief: 'Each gap between practice and the standard, and its likely causes — knowledge, forms and documentation, drug cost and supply, stockings and pumps, mobilisation, ownership.' },
  { id: 'vte-science', label: 'The science: Caprini, prophylaxis and bleeding', slides: [3, 5], brief: 'Teach to WACS examination standard: Virchow\'s triad, the Caprini model and how to score it, mechanical and pharmacological prophylaxis with doses and timing, bleeding risk in flap and graft surgery, and the diagnosis and treatment of DVT and pulmonary embolism.' },
  { id: 'vte-setting', label: 'VTE prophylaxis in our setting', slides: [2, 3], brief: 'How to deliver good VTE prophylaxis in a resource-limited West African teaching hospital: cost, availability, early mobilisation, and what the unit can do now.' },
  { id: 'vte-actions', label: 'Recommendations and re-audit', slides: [2, 3], brief: 'SMART recommendations, each owned by a role with a time frame, and the re-audit that closes the loop (when, and what will count as success).' },
  { id: 'vte-close', label: 'Take-home messages', slides: [2, 2], brief: 'Exactly two slides. "Take-home messages": 5 to 6 complete sentences. "Preparing for the WACS examinations": 4 to 5 likely essay or viva questions on VTE, with how a strong candidate answers each in the notes.' },
];

/**
 * The three decks. `material` names what the browser sends (and whether it
 * is required for every section): the index case, the case record of the
 * death, or the audit figures.
 */
export const DECKS = {
  conference: { sections: CONFERENCE_SECTIONS, material: 'INDEX CASE (de-identified; use only these facts)', materialRequired: false, topicLabel: 'CONFERENCE TOPIC' },
  mortality: { sections: MORTALITY_SECTIONS, material: 'CASE RECORD (de-identified; the only facts you may use)', materialRequired: true, topicLabel: 'MORTALITY REVIEW OF' },
  vte: { sections: VTE_SECTIONS, material: 'AUDIT DATA (the only figures you may use)', materialRequired: true, topicLabel: 'AUDIT' },
};
export const deckById = (deck) => DECKS[deck] || null;

/** A section of a deck (the conference deck when no deck is named). */
export const sectionById = (id, deck = 'conference') => deckById(deck)?.sections.find((s) => s.id === id) || null;

const clip = (v, n) => String(v ?? '').replace(/\s+/g, ' ').trim().slice(0, n);

/** The user message for one section. `caseText` is already de-identified. */
export function sectionRequest({ topic, sectionId, caseText = '', withCase = false, deck = 'conference' }) {
  const d = deckById(deck);
  const s = sectionById(sectionId, deck);
  const plan = d.sections.filter((x) => !x.needsCase || withCase)
    .map((x) => `${x.id === sectionId ? '>>' : '  '} ${x.label}`).join('\n');
  return [
    `${d.topicLabel}: ${clip(topic, 200)}`,
    '',
    'THE WHOLE DECK (other sections are written separately; do not repeat their content):',
    plan,
    '',
    `WRITE THIS SECTION: ${s.label}`,
    s.brief,
    `Give ${s.slides[0] === s.slides[1] ? s.slides[0] : `${s.slides[0]} to ${s.slides[1]}`} slides.`,
    caseText ? `\n${d.material}:\n${caseText}` : '',
    '',
    'Return JSON: {"slides":[{"title":"","points":[""],"pearl":"","evidence":"","refs":[1],"notes":"","question":""}],"references":["Vancouver citation"]}',
  ].filter((l) => l !== undefined).join('\n');
}

/** Clean one section's reply into the shape the browser renders. */
export function normaliseSection(out, sectionId, deck = 'conference') {
  const s = sectionById(sectionId, deck);
  const max = s ? s.slides[1] : 6;
  const isSummary = /(^|-)(summary|close)$/.test(sectionId);
  const references = (Array.isArray(out?.references) ? out.references : [])
    .map((r) => clip(typeof r === 'string' ? r : r?.citation, 600)).filter(Boolean).slice(0, 12);
  const slides = (Array.isArray(out?.slides) ? out.slides : []).map((x) => {
    const points = (Array.isArray(x?.points) ? x.points : []).map((p) => clip(p, 300)).filter(Boolean).slice(0, isSummary ? 8 : 5);
    const refs = [...new Set((Array.isArray(x?.refs) ? x.refs : []).map(Number).filter((n) => Number.isInteger(n) && n >= 1 && n <= references.length))];
    return {
      title: clip(x?.title, 200),
      points,
      pearl: clip(x?.pearl, 400) || null,
      evidence: clip(x?.evidence, 60) || null,
      question: clip(x?.question, 300) || null,
      notes: String(x?.notes ?? '').trim().slice(0, 3000),
      refs,
    };
  }).filter((x) => x.title && (x.points.length || x.notes)).slice(0, max);
  return { slides, references };
}
