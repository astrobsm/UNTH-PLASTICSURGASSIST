/**
 * The booking register's ECG section used to have a "Run AI ECG Interpretation"
 * button that read nothing: it waited 1.5 s and wrote the same hard-coded
 * "normal" reading for every uploaded ECG image. That button is gone; the
 * clinician now types the reading. Records saved before the fix may still hold
 * the placeholder text, so every place that shows or exports an ECG reading
 * must check it with isPlaceholderEcgReading() and refuse to present it as real.
 */

export const PLACEHOLDER_ECG_INTERPRETATION =
  'Normal sinus rhythm. Rate: 72 bpm. PR interval: 0.16s. QRS duration: 0.08s. QTc: 420ms. No ST-T changes. No significant abnormality detected.';

export const PLACEHOLDER_ECG_RECOMMENDATION =
  'ECG within normal limits. No cardiac contraindication to surgery.';

export const PLACEHOLDER_ECG_WARNING =
  'This ECG reading was produced by a placeholder, not by anyone reading the ECG. Read the ECG and replace it before relying on it.';

const normalise = (s: string) => s.replace(/\s+/g, ' ').trim().toLowerCase();

const PLACEHOLDERS = [PLACEHOLDER_ECG_INTERPRETATION, PLACEHOLDER_ECG_RECOMMENDATION].map(normalise);

/** True when the text is exactly one of the old placeholder strings (whitespace and case ignored). */
export function isPlaceholderEcgReading(text: string | null | undefined): boolean {
  if (typeof text !== 'string') return false;
  const n = normalise(text);
  return n.length > 0 && PLACEHOLDERS.includes(n);
}

/** True when either the saved interpretation or the saved recommendation is placeholder text. */
export function hasPlaceholderEcg(record: {
  ecg_interpretation?: string | null;
  ecg_recommendations?: string | null;
} | null | undefined): boolean {
  if (!record) return false;
  return isPlaceholderEcgReading(record.ecg_interpretation) || isPlaceholderEcgReading(record.ecg_recommendations);
}
