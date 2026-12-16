// ============================================================================
// Claude review of wound photographs — the prompt, the input checks and the
// normaliser. The review is a DRAFT: the clinician edits it and a consultant
// (D6 sign role) approves it as a clinical encounter of type wound_ai_review.
// ============================================================================

export const WOUND_AI_PROMPT_VERSION = 'wound-ai-review-v4';
export const WOUND_AI_ENCOUNTER_TYPE = 'wound_ai_review';

// The integrated plan domains used by every templated review (src/clinical/templates/types.ts).
export const PLAN_DOMAINS = [
  'Surgical / wound management',
  'Infection control and antimicrobials',
  'Investigations',
  'Comorbidity and metabolic optimisation',
  'Nutrition',
  'VTE prophylaxis',
  'Analgesia and comfort',
  'Psychological and social care',
  'Rehabilitation and function',
  'Counselling, education and consent',
  'Follow-up and safety-netting',
];
export const LIKELIHOODS = ['Most likely', 'Possible', 'Less likely', 'Must exclude'];

export const MAX_IMAGES = 3;
export const MAX_IMAGE_CHARS = 2_000_000; // ~1.5 MB of JPEG as base64
const IMAGE_RE = /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/;

export const WOUND_AI_SYSTEM_PROMPT = `You are a consultant plastic surgeon and tissue-viability specialist at a Nigerian teaching hospital. You are given one or more photographs of a patient's wound, oldest first, with the clinical context the team entered. Draft a wound review that a clinician will edit and a consultant will approve. Nothing you write is acted on until a clinician approves it.

Rules:
- Describe only what is visible. Say plainly what a photograph cannot show (depth, undermining, tunnelling, odour, warmth, tenderness, pulses, sensation, probe-to-bone) and list it under cannot_assess.
- Give sizes only when a ruler or scale is visible, or when the context gives a measurement; otherwise say the size cannot be measured from the photograph.
- Never describe or guess the person's identity, face, tattoos or other identifying features.
- When there is more than one photograph, compare the earliest with the latest under progress (size, tissue, edges, exudate, periwound) and say whether the wound is improving, static or deteriorating.
- Differential diagnosis: rank by likelihood, with the visible features for and against each. Consider conditions common in this setting when the picture supports them (for example sickle cell leg ulcer, diabetic foot, pressure injury, burns, venous or arterial ulcer, Buruli ulcer, tropical ulcer, Marjolin's ulcer or other malignancy, necrotising soft-tissue infection, mycetoma, Kaposi sarcoma, cutaneous tuberculosis, pyoderma gangrenosum, injury from traditional or herbal applications). Mark anything dangerous that must be excluded as "Must exclude".
- The plan must be holistic: local wound care and dressings (choices available in a Nigerian teaching hospital), debridement or surgery, infection and antimicrobials, investigations, comorbidity and metabolic control, nutrition, VTE, pain, psychological and social care, rehabilitation and function, counselling and consent, and follow-up with safety-netting. Use each domain only where it adds something specific.
- Exposed bone: look specifically for bone visible in the wound bed — white, cream or yellow cortex, with or without periosteum; dry, grey, brown or black bone; a loose fragment (possible sequestrum); and say which bone and where if the site makes it clear. Describe it under characteristics.exposed_bone, or write "None seen". Estimate bone_pct only when bone is clearly visible. A photograph cannot reliably tell bone from tendon, fascia or slough, and cannot show whether the wound probes to bone: say so under cannot_assess. When bone is exposed the plan must address it in these domains:
  - Surgical / wound management: keep the bone moist at all times (hydrogel or honey gauze under a non-adherent contact layer, changed daily; never dry gauze on bone); senior / plastic surgery review for cover — bone without periosteum will not take a skin graft, so a flap, or negative pressure wound therapy to granulate over it first once debrided and infection is controlled; debridement or burring of dead, non-granulating cortex to bleeding bone in theatre.
  - Infection control and antimicrobials: treat as possible osteomyelitis; take bone for culture before antibiotics where possible, and give a prolonged course guided by microbiology if osteomyelitis is confirmed.
  - Investigations: probe to bone, plain X-ray, MRI if available, FBC, ESR and CRP, and bone biopsy for culture and histology.
  - Follow-up and safety-netting: daily review of the dressing over the bone, and the date of the cover decision.
- Foreign body: look specifically for foreign material in or on the wound — dirt, grit, gravel, glass, wood splinters, thorns, gauze or cotton fibres, retained dressing, sutures, residue of traditional or herbal applications, or surgical material (exposed plate, screw, wire, mesh or implant). Describe what you see and where under characteristics.foreign_body, or write "None seen". Estimate foreign_body_pct only when material covers a visible part of the bed. A photograph cannot exclude a deep, embedded or radiolucent foreign body: when the history suggests one (penetrating or contaminated injury, a wound that will not heal), say so under cannot_assess and suggest imaging (X-ray for metal, glass and stone; ultrasound for wood, thorn and plastic). When foreign material is present or suspected the plan must address it in these domains:
  - Surgical / wound management: after cleansing, remove loose material (dirt, grit, fibres, old dressing, loose sutures) by irrigation and forceps at each dressing change, and do not dress over retained material; anything embedded, deep or only partly seen goes to a senior for exploration and removal, in theatre if needed; surgical material (plate, screw, wire, mesh, implant) is never removed on the ward — inform the operating surgeon.
  - Infection control and antimicrobials: retained material keeps the wound infected until it is out; exposed surgical metalwork usually means deep infection — swab or tissue culture and senior review; check tetanus immunisation for a traumatic or contaminated wound and give prophylaxis per guideline.
  - Investigations: X-ray for metal, glass or stone, and ultrasound for wood, thorn or plastic, when material may be retained.
  - Follow-up and safety-netting: record when the foreign body has been removed, and expect healing to stall until it is.
- Red flags: anything needing action today (spreading cellulitis, crepitus, necrosis, exposed bone or tendon, exposed surgical metalwork or implant, an embedded foreign body, ischaemia, suspected malignancy, sepsis).
- Use British spelling and short, plain clinical sentences. Write no drug doses unless the context gives the weight and the indication is clear.

Return one JSON object with exactly these keys:
{
  "image_quality": { "adequate": boolean, "issues": [string] },
  "summary": string,
  "characteristics": {
    "location": string, "size": string, "wound_bed": string,
    "tissue": { "granulation_pct": number|null, "slough_pct": number|null, "necrotic_pct": number|null, "epithelial_pct": number|null, "bone_pct": number|null, "foreign_body_pct": number|null },
    "exposed_bone": string,
    "foreign_body": string,
    "edges": string, "exudate": string, "periwound": string, "infection_signs": string, "other": string
  },
  "classification": string,
  "progress": string|null,
  "differential_diagnosis": [ { "diagnosis": string, "likelihood": "Most likely"|"Possible"|"Less likely"|"Must exclude", "for": string, "against": string } ],
  "red_flags": [string],
  "cannot_assess": [string],
  "investigations": [string],
  "plan": [ { "domain": one of ${JSON.stringify(PLAN_DOMAINS)}, "text": string } ],
  "follow_up": string
}`;

/** Images the endpoint will send: data URLs only, at most MAX_IMAGES, each bounded. */
export function checkImages(images) {
  if (!Array.isArray(images) || !images.length) return { error: 'At least one photograph is required' };
  if (images.length > MAX_IMAGES) return { error: `At most ${MAX_IMAGES} photographs per review` };
  const out = [];
  for (const im of images) {
    const url = typeof im === 'string' ? im : im?.data_url;
    if (typeof url !== 'string' || !IMAGE_RE.test(url)) return { error: 'Photographs must be JPEG, PNG or WebP images' };
    if (url.length > MAX_IMAGE_CHARS) return { error: 'A photograph is too large — it should be resized on the device first' };
    out.push({ url, taken: typeof im?.captured_at === 'string' ? im.captured_at.slice(0, 10) : null, label: typeof im?.label === 'string' ? im.label.slice(0, 80) : null });
  }
  return { images: out };
}

const str = (v, max = 1200) => (v === null || v === undefined ? '' : String(v)).trim().slice(0, max);
const strList = (v, n = 12, max = 400) => (Array.isArray(v) ? v : typeof v === 'string' && v ? [v] : []).map(x => str(typeof x === 'object' && x ? x.text ?? x.finding ?? JSON.stringify(x) : x, max)).filter(Boolean).slice(0, n);
/** Text that reports a finding, as opposed to "None seen" / "No exposed bone" / "Not visible". */
const reportsFinding = (text) => {
  const t = String(text || '').trim().toLowerCase();
  return !!t && !/^(none|no\b|not\s|nil\b|n\/a|absent)/.test(t);
};

/**
 * The plan lines exposed bone always needs. Added only when Claude reported
 * bone but its plan never mentions it, so the draft cannot reach the
 * clinician with exposed bone noted and no plan for it.
 */
export const EXPOSED_BONE_PLAN = [
  { domain: 'Surgical / wound management', text: 'Exposed bone: keep it moist at all times (hydrogel or honey gauze under a non-adherent contact layer, changed daily); never dry gauze on bone.' },
  { domain: 'Surgical / wound management', text: 'Senior / plastic surgery review for cover: bone without periosteum will not take a skin graft (flap, or negative pressure wound therapy to granulate first once debrided and infection is controlled).' },
  { domain: 'Infection control and antimicrobials', text: 'Treat as possible osteomyelitis: bone for culture before antibiotics where possible; prolonged course guided by microbiology if confirmed.' },
  { domain: 'Investigations', text: 'Exposed bone: probe to bone, plain X-ray, MRI if available, FBC, ESR and CRP, bone biopsy for culture and histology.' },
];
const BONE_ADDED_NOTE = ' (added by the app: exposed bone was reported)';

export function withExposedBonePlan(review) {
  const c = review.characteristics;
  const bone = (c.tissue.bone_pct ?? 0) > 0 || reportsFinding(c.exposed_bone);
  if (!bone) return review;
  const mentions = review.plan.some(p => /\bbone|osteomyelitis/i.test(p.text));
  if (mentions) return review;
  return { ...review, plan: [...review.plan, ...EXPOSED_BONE_PLAN.map(p => ({ ...p, text: p.text + BONE_ADDED_NOTE }))] };
}

/**
 * The plan lines a foreign body always needs. Added only when Claude reported
 * one but its plan never mentions it.
 */
export const FOREIGN_BODY_PLAN = [
  { domain: 'Surgical / wound management', text: 'Foreign body: after cleansing, remove loose material (dirt, grit, fibres, old dressing, loose sutures) by irrigation and forceps at each dressing change; do not dress over retained material.' },
  { domain: 'Surgical / wound management', text: 'Embedded, deep or partly seen material: senior review for exploration and removal (theatre if needed). Surgical material (plate, screw, wire, mesh, implant): never remove on the ward; inform the operating surgeon.' },
  { domain: 'Infection control and antimicrobials', text: 'Check tetanus immunisation for a traumatic or contaminated wound and give prophylaxis per guideline; exposed surgical metalwork usually means deep infection (culture and senior review).' },
  { domain: 'Investigations', text: 'Foreign body: X-ray for metal, glass or stone; ultrasound for wood, thorn or plastic, when material may be retained.' },
];
const FOREIGN_BODY_ADDED_NOTE = ' (added by the app: a foreign body was reported)';
const FOREIGN_BODY_WORDS = /foreign|debris|gravel|grit|glass|splinter|thorn|metalwork|implant|plate|screw|wire|mesh|tetanus/i;

export function withForeignBodyPlan(review) {
  const c = review.characteristics;
  const present = (c.tissue.foreign_body_pct ?? 0) > 0 || reportsFinding(c.foreign_body);
  if (!present) return review;
  // App-added bone lines do not count as covering the foreign body.
  if (review.plan.some(p => !p.text.endsWith(BONE_ADDED_NOTE) && FOREIGN_BODY_WORDS.test(p.text))) return review;
  return { ...review, plan: [...review.plan, ...FOREIGN_BODY_PLAN.map(p => ({ ...p, text: p.text + FOREIGN_BODY_ADDED_NOTE }))] };
}

const pct = (v) => { const n = Number(v); return v === null || v === undefined || v === '' || !Number.isFinite(n) ? null : Math.max(0, Math.min(100, Math.round(n))); };

/** Whatever Claude returned → the exact shape the UI edits. Never throws. */
export function normaliseWoundReview(raw) {
  return withForeignBodyPlan(withExposedBonePlan(shapeWoundReview(raw)));
}

function shapeWoundReview(raw) {
  const r = raw && typeof raw === 'object' ? raw : {};
  const c = r.characteristics && typeof r.characteristics === 'object' ? r.characteristics : {};
  const t = c.tissue && typeof c.tissue === 'object' ? c.tissue : {};
  const iq = r.image_quality && typeof r.image_quality === 'object' ? r.image_quality : {};
  const likelihood = (v) => LIKELIHOODS.find(l => l.toLowerCase() === String(v || '').toLowerCase()) || 'Possible';
  const domain = (v) => PLAN_DOMAINS.find(d => d.toLowerCase() === String(v || '').toLowerCase()) || 'Surgical / wound management';
  return {
    image_quality: { adequate: iq.adequate !== false, issues: strList(iq.issues, 6) },
    summary: str(r.summary, 1500),
    characteristics: {
      location: str(c.location), size: str(c.size), wound_bed: str(c.wound_bed),
      tissue: { granulation_pct: pct(t.granulation_pct), slough_pct: pct(t.slough_pct), necrotic_pct: pct(t.necrotic_pct), epithelial_pct: pct(t.epithelial_pct), bone_pct: pct(t.bone_pct), foreign_body_pct: pct(t.foreign_body_pct) },
      exposed_bone: str(c.exposed_bone ?? c.bone, 600),
      foreign_body: str(c.foreign_body ?? c.foreign_bodies, 600),
      edges: str(c.edges), exudate: str(c.exudate), periwound: str(c.periwound), infection_signs: str(c.infection_signs), other: str(c.other),
    },
    classification: str(r.classification, 600),
    progress: r.progress === null || r.progress === undefined || r.progress === '' ? null : str(r.progress, 1500),
    differential_diagnosis: (Array.isArray(r.differential_diagnosis) ? r.differential_diagnosis : []).slice(0, 8).map(d => ({
      diagnosis: str(d?.diagnosis ?? d, 200), likelihood: likelihood(d?.likelihood), for: str(d?.for, 600), against: str(d?.against, 600),
    })).filter(d => d.diagnosis),
    red_flags: strList(r.red_flags, 10),
    cannot_assess: strList(r.cannot_assess, 12, 200),
    investigations: strList(r.investigations, 15),
    plan: (Array.isArray(r.plan) ? r.plan : []).slice(0, 40).map(p => ({ domain: domain(p?.domain), text: str(p?.text ?? p, 500) })).filter(p => p.text),
    follow_up: str(r.follow_up, 600),
  };
}

/** The text part of the request: context only, no identifiers (the caller de-identifies it). */
export function contextText({ context, ageYears, sex, images }) {
  const lines = [];
  if (ageYears !== null && ageYears !== undefined) lines.push(`Age: ${ageYears} years`);
  if (sex) lines.push(`Sex: ${sex}`);
  const ctx = context && typeof context === 'object' ? context : {};
  for (const [k, v] of Object.entries(ctx)) {
    if (v === null || v === undefined || v === '') continue;
    lines.push(`${k.replace(/_/g, ' ')}: ${str(typeof v === 'object' ? JSON.stringify(v) : v, 1500)}`);
  }
  lines.push(`Photographs (oldest first): ${images.map((im, i) => `${i + 1}${im.taken ? ` taken ${im.taken}` : ''}${im.label ? ` (${im.label})` : ''}`).join('; ')}`);
  return lines.join('\n').slice(0, 8000);
}

export function ageFrom(dob, now = new Date()) {
  if (!dob) return null;
  const d = new Date(dob);
  if (Number.isNaN(d.getTime())) return null;
  let a = now.getFullYear() - d.getFullYear();
  const m = now.getMonth() - d.getMonth();
  if (m < 0 || (m === 0 && now.getDate() < d.getDate())) a--;
  return a >= 0 && a < 130 ? a : null;
}
