/**
 * Claude's review of wound photographs.
 *
 * Claude drafts the characteristics, a differential diagnosis and a holistic
 * treatment plan from one to three photographs (oldest first, so it can judge
 * progress). The draft is never the record: the clinician edits it, and it is
 * saved as a clinical encounter (type wound_ai_review) that a consultant /
 * signer approves, like every other review. The original AI text is kept
 * beside the edited version so the record shows what the clinician changed.
 *
 * Photographs are resized on the device and sent without the patient's name
 * or hospital number (the server adds only age and sex).
 */
import { apiClient } from './apiClient';
import { clinicalEncounterService, type ClinicalEncounter } from './clinicalEncounterService';
import { refFromStoredUrl } from '../components/wound/StoredWoundImage';
import { resolveWoundImageUrl } from './woundImageSync';

export const PLAN_DOMAINS = [
  'Surgical / wound management', 'Infection control and antimicrobials', 'Investigations', 'Comorbidity and metabolic optimisation',
  'Nutrition', 'VTE prophylaxis', 'Analgesia and comfort', 'Psychological and social care', 'Rehabilitation and function',
  'Counselling, education and consent', 'Follow-up and safety-netting',
] as const;
export const LIKELIHOODS = ['Most likely', 'Possible', 'Less likely', 'Must exclude'] as const;
export const MAX_REVIEW_PHOTOS = 3;

export interface WoundReviewDifferential { diagnosis: string; likelihood: string; for: string; against: string }
export interface WoundReviewPlanLine { domain: string; text: string }
export interface WoundAiReview {
  image_quality: { adequate: boolean; issues: string[] };
  summary: string;
  characteristics: {
    location: string; size: string; wound_bed: string;
    tissue: { granulation_pct: number | null; slough_pct: number | null; necrotic_pct: number | null; epithelial_pct: number | null; bone_pct?: number | null; foreign_body_pct?: number | null };
    /** Bone seen in the wound bed, or "None seen". Absent on reviews drafted before v3. */
    exposed_bone?: string;
    /** Foreign material seen in or on the wound, or "None seen". Absent on reviews drafted before v2. */
    foreign_body?: string;
    edges: string; exudate: string; periwound: string; infection_signs: string; other: string;
  };
  classification: string;
  progress: string | null;
  differential_diagnosis: WoundReviewDifferential[];
  red_flags: string[];
  cannot_assess: string[];
  investigations: string[];
  plan: WoundReviewPlanLine[];
  follow_up: string;
}

/** A photograph offered for review: a stored ref ("/wound-images?ref=…"), a blob:/data:/https URL. */
export interface ReviewPhoto { src: string; captured_at?: string | null; label?: string | null }

/** Clinical context shown to the clinician and sent with the photographs. No identifiers. */
export type WoundReviewContext = Record<string, string | number | null | undefined>;

export interface WoundAiResult { review: WoundAiReview; model: string; prompt_version: string; generated_at: string; age_years?: number | null }

export interface WoundAiReviewData {
  version: 1;
  photos: { src: string | null; captured_at: string | null; label: string | null; thumb: string | null }[];
  context: WoundReviewContext;
  ai: WoundAiResult | null;
  review: WoundAiReview | null;
  clinician_note: string;
}

// ── photographs ──────────────────────────────────────────────────────────

async function loadableUrl(src: string): Promise<string | null> {
  const ref = refFromStoredUrl(src);
  return ref ? resolveWoundImageUrl(ref) : src;
}

function loadImage(url: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('The photograph could not be loaded'));
    img.src = url;
  });
}

/** Any stored photograph → a JPEG data URL no larger than maxPx on its long side. */
export async function photoToDataUrl(src: string, maxPx = 1280, quality = 0.82): Promise<string> {
  const url = await loadableUrl(src);
  if (!url) throw new Error('The photograph is not on this device and could not be downloaded');
  // Fetch to a blob first so a server URL (with auth) or blob: both work and the canvas is not tainted.
  let objectUrl: string | null = null;
  let drawFrom = url;
  if (!url.startsWith('data:') && !url.startsWith('blob:')) {
    const r = await fetch(url, { credentials: 'include' });
    if (!r.ok) throw new Error('The photograph could not be downloaded');
    objectUrl = URL.createObjectURL(await r.blob());
    drawFrom = objectUrl;
  }
  try {
    const img = await loadImage(drawFrom);
    const scale = Math.min(1, maxPx / Math.max(img.naturalWidth || 1, img.naturalHeight || 1));
    const w = Math.max(1, Math.round((img.naturalWidth || 1) * scale));
    const h = Math.max(1, Math.round((img.naturalHeight || 1) * scale));
    const canvas = document.createElement('canvas');
    canvas.width = w; canvas.height = h;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('This device cannot prepare the photograph');
    ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, w, h);
    ctx.drawImage(img, 0, 0, w, h);
    return canvas.toDataURL('image/jpeg', quality);
  } finally {
    if (objectUrl) URL.revokeObjectURL(objectUrl);
  }
}

/** Oldest first; by default the earliest and the latest, so Claude can judge progress. */
export function orderPhotos(photos: ReviewPhoto[]): ReviewPhoto[] {
  return [...photos].sort((a, b) => String(a.captured_at || '').localeCompare(String(b.captured_at || '')));
}
export function defaultSelection(photos: ReviewPhoto[]): number[] {
  const n = photos.length;
  if (n <= 2) return photos.map((_, i) => i);
  return [0, n - 1];
}

/** Stored-ref sources are kept so the record can show the photograph again; device-only URLs are not. */
export const persistableSrc = (src: string) => (/^(blob:|data:)/.test(src) ? null : src);

// ── review text ──────────────────────────────────────────────────────────

const clean = (s?: string | null) => String(s ?? '').trim();

export function emptyReview(): WoundAiReview {
  return {
    image_quality: { adequate: true, issues: [] }, summary: '',
    characteristics: { location: '', size: '', wound_bed: '', tissue: { granulation_pct: null, slough_pct: null, necrotic_pct: null, epithelial_pct: null, bone_pct: null, foreign_body_pct: null }, exposed_bone: '', foreign_body: '', edges: '', exudate: '', periwound: '', infection_signs: '', other: '' },
    classification: '', progress: null, differential_diagnosis: [], red_flags: [], cannot_assess: [], investigations: [], plan: [], follow_up: '',
  };
}

/** Whether the clinician changed Claude's draft (recorded with the review). */
export function wasEdited(ai: WoundAiReview | null | undefined, edited: WoundAiReview | null | undefined): boolean {
  if (!ai || !edited) return false;
  return JSON.stringify(ai) !== JSON.stringify(edited);
}

const tissueLine = (t: WoundAiReview['characteristics']['tissue']) => [
  t.granulation_pct != null ? `granulation ${t.granulation_pct}%` : '', t.slough_pct != null ? `slough ${t.slough_pct}%` : '',
  t.necrotic_pct != null ? `necrotic ${t.necrotic_pct}%` : '', t.epithelial_pct != null ? `epithelial ${t.epithelial_pct}%` : '',
  t.bone_pct != null ? `exposed bone ${t.bone_pct}%` : '', t.foreign_body_pct != null ? `foreign body ${t.foreign_body_pct}%` : '',
].filter(Boolean).join(', ');

/** The note saved with the encounter. */
export function reviewNarrative(d: WoundAiReviewData, opts: { author: string; when?: Date }): string {
  const r = d.review || emptyReview();
  const c = r.characteristics;
  const L: string[] = [];
  L.push('WOUND REVIEW FROM PHOTOGRAPHS', `${(opts.when || new Date()).toLocaleString()} · ${opts.author}`);
  L.push(`Drafted by Claude (${d.ai?.model || 'AI'}, ${d.ai?.prompt_version || ''})${wasEdited(d.ai?.review, d.review) ? ', edited by the clinician' : ''}; not valid until approved.`, '');
  L.push(`Photographs reviewed: ${d.photos.map((p, i) => `${i + 1}${p.captured_at ? ` (${p.captured_at.slice(0, 10)})` : ''}`).join(', ')}`);
  if (!r.image_quality.adequate || r.image_quality.issues.length) L.push(`Image quality: ${r.image_quality.adequate ? 'adequate' : 'limited'}${r.image_quality.issues.length ? ` — ${r.image_quality.issues.join('; ')}` : ''}`);
  if (clean(r.summary)) L.push('', 'SUMMARY', `  ${r.summary}`);
  const chars = [
    ['Location', c.location], ['Size', c.size], ['Wound bed', c.wound_bed], ['Tissue', tissueLine(c.tissue)], ['Exposed bone', c.exposed_bone], ['Foreign body', c.foreign_body], ['Edges', c.edges],
    ['Exudate', c.exudate], ['Periwound skin', c.periwound], ['Signs of infection', c.infection_signs], ['Other', c.other], ['Classification', r.classification],
  ].filter(([, v]) => clean(v));
  if (chars.length) L.push('', 'CHARACTERISTICS', ...chars.map(([k, v]) => `  ${k}: ${v}`));
  if (clean(r.progress)) L.push('', 'PROGRESS', `  ${r.progress}`);
  if (r.differential_diagnosis.length) {
    L.push('', 'DIFFERENTIAL DIAGNOSIS');
    r.differential_diagnosis.forEach((x, i) => L.push(`  ${i + 1}. ${x.diagnosis} — ${x.likelihood}${clean(x.for) ? `. For: ${x.for}` : ''}${clean(x.against) ? `. Against: ${x.against}` : ''}`));
  }
  if (r.red_flags.length) L.push('', 'RED FLAGS', ...r.red_flags.map(x => `  ⚠ ${x}`));
  if (r.cannot_assess.length) L.push('', 'NOT ASSESSABLE FROM A PHOTOGRAPH — CHECK AT THE BEDSIDE', ...r.cannot_assess.map(x => `  • ${x}`));
  if (r.investigations.length) L.push('', 'INVESTIGATIONS', ...r.investigations.map(x => `  • ${x}`));
  if (r.plan.length) {
    L.push('', 'INTEGRATED TREATMENT PLAN');
    for (const dom of [...PLAN_DOMAINS, ...new Set(r.plan.map(p => p.domain).filter(x => !(PLAN_DOMAINS as readonly string[]).includes(x)))]) {
      const lines = r.plan.filter(p => p.domain === dom && clean(p.text));
      if (lines.length) L.push(`  ${dom}`, ...lines.map(p => `    • ${p.text}`));
    }
  }
  if (clean(r.follow_up)) L.push('', 'FOLLOW-UP', `  ${r.follow_up}`);
  if (clean(d.clinician_note)) L.push('', "CLINICIAN'S NOTE", `  ${d.clinician_note}`);
  return L.join('\n');
}

export function reviewSummary(d: WoundAiReviewData) {
  const r = d.review || emptyReview();
  return {
    title: 'Wound review from photographs (Claude)',
    diagnosis: r.differential_diagnosis[0]?.diagnosis || '',
    red_flags: r.red_flags,
    ai: true,
    edited: wasEdited(d.ai?.review, d.review),
    photos: d.photos.length,
  };
}

// ── server ───────────────────────────────────────────────────────────────

export const woundAiReviewService = {
  async review(patientId: string | number, images: { data_url: string; captured_at?: string | null; label?: string | null }[], context: WoundReviewContext): Promise<WoundAiResult> {
    // The server allows Claude 55 s (photographs take longer than text); wait a little longer than that.
    return apiClient.request<WoundAiResult>('/clinical-encounters?action=wound_ai_review', {
      method: 'POST', body: JSON.stringify({ patient_id: String(patientId), images, context }), timeout: 65000,
    } as any);
  },

  async save(patientId: string | number, data: WoundAiReviewData, author: string, existing?: { id: number; version: number } | null): Promise<ClinicalEncounter> {
    return clinicalEncounterService.save({
      ...(existing ? { id: existing.id, version: existing.version } : {}),
      patient_id: String(patientId), encounter_type: 'wound_ai_review', data, suggestions: [],
      summary: reviewSummary(data), narrative: reviewNarrative(data, { author }),
    });
  },

  /** Signers' submission signs it; anyone else's goes to the consultant for approval. */
  async submit(enc: ClinicalEncounter) {
    return clinicalEncounterService.submit(enc.id, enc.version, false);
  },
};
