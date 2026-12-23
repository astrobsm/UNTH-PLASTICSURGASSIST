// ============================================================================
// Conditions a shared briefing must never mention.
//
// One list, used twice: the staff device filters its copy with it before the
// copy leaves (src/services/briefing/filters.ts), and the server refuses any
// copy that still mentions one (api/_lib/briefingLinks.js). Keeping it here
// means the two can never disagree.
//
// DRAFT: which conditions count is the consultant's decision. This is the
// sister app's list (HIV only) until they confirm or extend it.
// ============================================================================

/** DRAFT: awaiting the consultant's list of conditions this unit treats as sensitive. */
export const SENSITIVE_TERMS = [
  /\bhiv\b/i, /\baids\b/i, /\bretroviral\b/i, /\bretro-?viral\b/i, /\bart\b(?= regimen| therapy| clinic)/i,
  /\b(tenofovir|lamivudine|dolutegravir|efavirenz|zidovudine|nevirapine|lopinavir|atazanavir|abacavir|emtricitabine|tld)\b/i,
  /\bcd4\b/i, /\bviral load\b/i,
];

export const mentionsSensitive = (text, terms = SENSITIVE_TERMS) => terms.some((r) => r.test(String(text)));
