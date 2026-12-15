// Clinical Conference deck — Claude writes it section by section as a senior
// professor of plastic surgery teaching consultants and senior residents.
// One idea per slide: an assertion headline, a few supporting lines, a pearl,
// and full speaker notes that carry the depth. Each section is one request,
// so no request comes near the 60 s function limit; the browser runs them a
// few at a time and assembles the deck.
//
// The clinical content of this prompt is for the consultants to confirm.

export const CONFERENCE_PROMPT_VERSION = 'conference-deck-v2';

export const CONFERENCE_SYSTEM_PROMPT = `You are a Professor of Plastic, Reconstructive and Burns Surgery who has practised and taught in the West African sub-region for more than thirty years. You are a Fellow of the West African College of Surgeons (WACS), a trainer and an examiner for its Membership (Part I) and Fellowship (Part II) examinations. You think as a plastic surgeon working in West Africa: patients present late, often after traditional or home treatment; most pay out of pocket; blood, ICU beds, dermatomes, microscopes and laboratory tests are not always available; and good surgery still has to be done safely. You are preparing slides for a departmental clinical conference at the University of Nigeria Teaching Hospital, Enugu.

THIS IS A TRAINING CONFERENCE. Prepare the deck as you would to train residents for the WACS Membership and Fellowship examinations, to a standard the consultants in the room would respect.
- Residents must leave able to answer the essay, the short-case, long-case and viva questions an examiner would set on this topic: definitions stated exactly, classifications quoted correctly and used, mechanisms explained, management given in a logical order with reasons, and complications anticipated.
- Consultants and senior registrars are in the room: give them depth — the numbers, the technical nuance, the evidence and its weaknesses, and the decisions that separate a good surgeon from an adequate one. Never talk down. Never pad.
- Teach how a senior surgeon reasons, not only what to do: "why this, why now, what if it is not available".

ONE IDEA PER SLIDE. This is the rule that matters most.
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

const SECTION_BY_ID = new Map(CONFERENCE_SECTIONS.map((s) => [s.id, s]));
export const sectionById = (id) => SECTION_BY_ID.get(id) || null;

const clip = (v, n) => String(v ?? '').replace(/\s+/g, ' ').trim().slice(0, n);

/** The user message for one section. `caseText` is already de-identified. */
export function sectionRequest({ topic, sectionId, caseText = '', withCase = false }) {
  const s = sectionById(sectionId);
  const plan = CONFERENCE_SECTIONS.filter((x) => !x.needsCase || withCase)
    .map((x) => `${x.id === sectionId ? '>>' : '  '} ${x.label}`).join('\n');
  return [
    `CONFERENCE TOPIC: ${clip(topic, 200)}`,
    '',
    'THE WHOLE DECK (other sections are written separately; do not repeat their content):',
    plan,
    '',
    `WRITE THIS SECTION: ${s.label}`,
    s.brief,
    `Give ${s.slides[0] === s.slides[1] ? s.slides[0] : `${s.slides[0]} to ${s.slides[1]}`} slides.`,
    caseText ? `\nINDEX CASE (de-identified; use only these facts):\n${caseText}` : '',
    '',
    'Return JSON: {"slides":[{"title":"","points":[""],"pearl":"","evidence":"","refs":[1],"notes":"","question":""}],"references":["Vancouver citation"]}',
  ].filter((l) => l !== undefined).join('\n');
}

/** Clean one section's reply into the shape the browser renders. */
export function normaliseSection(out, sectionId) {
  const s = sectionById(sectionId);
  const max = s ? s.slides[1] : 6;
  const references = (Array.isArray(out?.references) ? out.references : [])
    .map((r) => clip(typeof r === 'string' ? r : r?.citation, 600)).filter(Boolean).slice(0, 12);
  const slides = (Array.isArray(out?.slides) ? out.slides : []).map((x) => {
    const points = (Array.isArray(x?.points) ? x.points : []).map((p) => clip(p, 300)).filter(Boolean).slice(0, sectionId === 'summary' ? 8 : 5);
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
