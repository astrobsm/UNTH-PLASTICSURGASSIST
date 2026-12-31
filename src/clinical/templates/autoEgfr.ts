/**
 * The eGFR box of a templated / condition review fills itself from the
 * creatinine box in the same section (ported from CAREBRIDGE #264): CKD-EPI
 * 2021 from 18, bedside Schwartz under 18 with a height, nothing without sex
 * (adults) or height (children). A lab eGFR typed over it wins and is kept.
 *
 * The figure the app last wrote is remembered per section in
 * TemplateData.egfrCalculated (inside the saved JSON, no new column), so a
 * typed lab eGFR can be told from a calculated one. Pure.
 */
import { autoEgfrAnswer, type EgfrPatient, type EgfrSource } from '../renal/egfr';
import type { TemplateData } from './types';

/** A height (cm) answered anywhere in the review (the nutrition section, usually). */
export function heightFromAnswers(answers: TemplateData['answers']): number | null {
  const pref = answers?.nutrition?.height;
  if (typeof pref === 'number' && pref > 0) return pref;
  for (const sa of Object.values(answers || {})) {
    const h = (sa as Record<string, unknown>)?.height;
    if (typeof h === 'number' && h > 0) return h;
  }
  return null;
}

/** The section's eGFR after a change to its creatinine or eGFR (unchanged when the section has no pair). */
export function applyAutoEgfr(data: TemplateData, sectionId: string, questionIds: string[], patient: EgfrPatient): TemplateData {
  if (!questionIds.includes('creat') || !questionIds.includes('egfr')) return data;
  const sa = data.answers[sectionId] || {};
  const last = data.egfrCalculated?.[sectionId] ?? null;
  const r = autoEgfrAnswer(sa.creat, sa.egfr, last, { ...patient, heightCm: patient.heightCm ?? heightFromAnswers(data.answers) });
  const calc = { ...(data.egfrCalculated || {}) };
  if (r.source === 'lab') return data;
  if (r.calculated == null) delete calc[sectionId]; else calc[sectionId] = r.calculated;
  const answers = { ...data.answers, [sectionId]: { ...sa, egfr: r.egfr } };
  return { ...data, answers, egfrCalculated: Object.keys(calc).length ? calc : undefined };
}

/** "Calculated" / "From lab" for the eGFR box, or null when it is empty. */
export function egfrSourceOf(data: TemplateData, sectionId: string): EgfrSource | null {
  const v = data.answers[sectionId]?.egfr;
  if (typeof v !== 'number' || !Number.isFinite(v)) return null;
  const last = data.egfrCalculated?.[sectionId];
  return last != null && last === v ? 'calculated' : 'lab';
}
