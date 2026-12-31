// Burn charts that may hold RANDOM regions — the rules, shared by the API and
// the app (src/utils/burnChartReview.ts mirrors these; a test keeps them equal).
//
// WHAT HAPPENED
// From 28 Dec 2025 (commit 7afd0ee) until 30 Dec 2026 (commit cb0003d) the burn
// admission form had a photo "AI Burn Expert". Its image step did not read the
// photo: burnExpertAIService.generateRegionEstimates() picked burned body
// regions with Math.random(), gave each a random % and a random depth, and
// "Apply to TBSA Map" replaced the clinician's Lund-Browder regions with them
// (setTbsaRegions). The form then saved them on the burn admission:
//
//   device  (Dexie burn_patients): tbsaAssessment.regions[], tbsaAssessment.totalTBSA,
//           tbsaAssessment.assessedBy, tbsaAssessment.assessmentDate, tbsa_percentage,
//           created_at — and the Baux / rBaux / ABSI scores and the fluid plan
//           computed from that TBSA.
//   server  (burn_patients, via /sync/push): only the columns the table has —
//           tbsa_percentage, baux_score, admission_date, created_at, patient_id,
//           mechanism, disposition, status. The regions themselves are NOT on the
//           server (there is no tbsa_assessment column in init-db.js).
//
// No marker was saved: nothing records that the photo step was used. So every
// burn admission saved in the window is a candidate. One fingerprint exists on
// the device copy: the photo step wrote region % with one decimal place
// (Math.round(x * 10) / 10) while the slider only gives whole numbers — a
// region with a decimal % almost certainly came from the photo step.
//
// Review marks ("Checked — chart correct" / "Needs re-charting") are written
// to clinical_audit_events (action burn_chart_review), which already exists —
// no schema change.

/** The photo tool shipped (7afd0ee). */
export const RANDOM_WINDOW_START = '2025-12-28';
/** Charts saved on or after this date cannot hold photo regions (removed cb0003d, 30 Dec 2026). */
export const RANDOM_WINDOW_END = '2026-12-31';

export const REVIEW_MARKS = ['checked_correct', 'needs_recharting'];
export const REVIEW_ACTION = 'burn_chart_review';
export const REVIEW_ENTITY = 'burn_patients';
/** Who may see the list and mark charts. */
export const REVIEW_ROLES = ['admin', 'super_admin', 'consultant'];

function toDate(v) {
  if (v == null || v === '') return null;
  const d = v instanceof Date ? v : new Date(v);
  return Number.isNaN(d.getTime()) ? null : d;
}

/** UTC calendar day (YYYY-MM-DD) — the server stores admission_date as a DATE. */
export function dayKey(v) {
  const d = toDate(v);
  return d ? d.toISOString().slice(0, 10) : '';
}

/**
 * One burn admission's identity on every device and on the server. The sync
 * push matches burn_patients rows by patient + admission date, so the same
 * pair names the same chart everywhere.
 */
export function chartKey(patientId, admissionDate) {
  return `bp:${patientId == null ? '' : String(patientId)}:${dayKey(admissionDate)}`;
}

/** Saved inside the window (start inclusive, end exclusive), judged by its save date. */
export function savedInRandomWindow(savedAt) {
  const day = dayKey(savedAt);
  if (!day) return false;
  return day >= RANDOM_WINDOW_START && day < RANDOM_WINDOW_END;
}

/** Regions with a decimal % — only the photo step produced those. */
export function decimalRegions(regions) {
  if (!Array.isArray(regions)) return [];
  return regions.filter((r) => {
    const p = Number(r && r.percentBurned);
    return Number.isFinite(p) && p > 0 && !Number.isInteger(p);
  });
}

/** Latest mark per chart key from clinical_audit_events rows (newest wins). */
export function latestMarks(rows) {
  const out = {};
  for (const row of rows || []) {
    const key = row.entity_id;
    if (!key) continue;
    let detail = row.detail;
    if (typeof detail === 'string') { try { detail = JSON.parse(detail); } catch { detail = {}; } }
    detail = detail || {};
    if (!REVIEW_MARKS.includes(detail.mark)) continue;
    const at = toDate(row.occurred_at);
    const prev = out[key];
    if (prev && prev.at && at && new Date(prev.at) >= at) continue;
    out[key] = {
      mark: detail.mark,
      note: detail.note || null,
      by: row.actor_name || null,
      role: row.actor_role || null,
      at: at ? at.toISOString() : null,
    };
  }
  return out;
}
