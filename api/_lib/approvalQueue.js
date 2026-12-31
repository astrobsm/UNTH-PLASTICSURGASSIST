// ============================================================================
// Approval queue helpers shared by the Approvals page (owner, 30 Dec 2026):
//
//   approvalCounts(user)        how many items wait for this user — the badge on
//                               the "Approvals" menu item. The same queues, and
//                               the same "who sees which queue" rules, as the
//                               page (src/services/approvalsService.ts), counted
//                               in SQL so the badge never loads the lists.
//   approvalTurnaround(days)    read-only report: how long items waited from
//                               submission to approval, median and longest, by
//                               type and by approver.
//   notifyDischargeDecision()   a discharge summary approved or sent back: push
//                               to the doctor who prepared it; "sent back" also
//                               lands in their "For your action" inbox.
//   notifyNutritionReturn()     a nutrition assessment / meal plan sent back for
//                               changes: routed comment + push to its author.
//
// Every query is read-only except the routed comment; a failure in one queue
// never hides the others, and a notification failure never fails the approval.
// ============================================================================

import { canApprove as canApproveNutrition } from './nutrition.js';
import { insertRoutedComment, ensureCommentTable } from './commentRouting.js';

/** Who may approve scribe treatment plans (api/scribe-plans.js APPROVER_ROLES). */
export const SCRIBE_APPROVER_ROLES = ['consultant', 'admin', 'super_admin'];
/** Who sees pending discharge summaries on /approvals (consultants approve; admins oversee). */
export const DISCHARGE_QUEUE_ROLES = ['consultant', 'super_admin', 'admin'];
/** Who may read the turnaround report. */
export const TURNAROUND_ROLES = ['admin', 'super_admin', 'consultant'];

const ADMIN = ['admin', 'super_admin'];

async function countOf(query, sql) {
  try {
    const r = await query(sql);
    return Number(r.rows[0]?.n) || 0;
  } catch {
    return null; // the queue could not be read (table missing, offline DB) — not "zero"
  }
}

/**
 * Items waiting for this user, per queue (null = not this user's queue, or it
 * could not be read) and the total. `canSignReviews` comes from the
 * governance-aware canSign() in clinicalEncounters.js.
 */
export async function approvalCounts(query, user, { canSignReviews = false } = {}) {
  const role = String(user?.role || '');
  const [review, nutrition, scribe_plan, discharge_summary] = await Promise.all([
    canSignReviews
      ? countOf(query, `SELECT COUNT(*)::int AS n FROM clinical_encounters WHERE status = 'pending_review'`)
      : null,
    canApproveNutrition(user) || ADMIN.includes(role)
      ? countOf(query, `SELECT (SELECT COUNT(*) FROM nutrition_assessments WHERE status = 'pending_review')
                             + (SELECT COUNT(*) FROM nutrition_meal_plans WHERE status = 'pending_review') AS n`)
      : null,
    SCRIBE_APPROVER_ROLES.includes(role)
      ? countOf(query, `SELECT COUNT(*)::int AS n FROM scribe_treatment_plans WHERE status = 'pending_approval'`)
      : null,
    DISCHARGE_QUEUE_ROLES.includes(role)
      ? countOf(query, `SELECT COUNT(*)::int AS n FROM discharge_summaries WHERE status = 'pending_approval'`)
      : null,
  ]);
  const counts = { review, nutrition, scribe_plan, discharge_summary };
  const total = Object.values(counts).reduce((a, n) => a + (n || 0), 0);
  return { counts, total };
}

// ── Turnaround report ───────────────────────────────────────────────────────
// Each source is used only when its table and columns exist (older databases
// lack some approval columns on discharge_summaries). Items approved by the
// person who wrote them (a consultant saving and approving at once) never
// waited, so they are left out — they would pull every median to zero.
//
//   review             clinical_encounters  submitted_at → signed_at
//   discharge_summary  discharge_summaries  created_at   → approved_at   (no submit time is kept)
//   nutrition          nutrition_*          created_at   → approved_at   (no submit time is kept)
//   scribe_plan        scribe_treatment_plans generated_at → reviewed_at (approved only)

export const TURNAROUND_SOURCES = [
  {
    kind: 'review', table: 'clinical_encounters',
    columns: ['submitted_at', 'signed_at', 'signed_by', 'signed_by_name', 'created_by'],
    sql: `SELECT 'review' AS kind, signed_by::text AS approver_id, signed_by_name AS approver_name,
                 EXTRACT(EPOCH FROM (signed_at - submitted_at)) AS secs
            FROM clinical_encounters
           WHERE status = 'signed' AND submitted_at IS NOT NULL AND signed_at IS NOT NULL
             AND signed_at >= NOW() - ($1::int * INTERVAL '1 day')
             AND signed_by IS DISTINCT FROM created_by`,
  },
  {
    kind: 'discharge_summary', table: 'discharge_summaries',
    columns: ['approved_at', 'approved_by', 'prepared_by', 'created_at'],
    sql: `SELECT 'discharge_summary' AS kind, ds.approved_by::text AS approver_id, u.full_name AS approver_name,
                 EXTRACT(EPOCH FROM (ds.approved_at - ds.created_at)) AS secs
            FROM discharge_summaries ds
            LEFT JOIN users u ON u.id::text = ds.approved_by::text
           WHERE ds.approved_at IS NOT NULL AND ds.created_at IS NOT NULL
             AND ds.approved_at >= NOW() - ($1::int * INTERVAL '1 day')
             AND ds.approved_by::text IS DISTINCT FROM ds.prepared_by::text`,
  },
  {
    kind: 'nutrition_assessment', table: 'nutrition_assessments',
    columns: ['approved_at', 'approved_by', 'approved_by_name', 'created_by', 'created_at'],
    sql: `SELECT 'nutrition_assessment' AS kind, approved_by::text AS approver_id, approved_by_name AS approver_name,
                 EXTRACT(EPOCH FROM (approved_at - created_at)) AS secs
            FROM nutrition_assessments
           WHERE approved_at IS NOT NULL AND approved_at >= NOW() - ($1::int * INTERVAL '1 day')
             AND approved_by IS DISTINCT FROM created_by`,
  },
  {
    kind: 'meal_plan', table: 'nutrition_meal_plans',
    columns: ['approved_at', 'approved_by', 'approved_by_name', 'created_by', 'created_at'],
    sql: `SELECT 'meal_plan' AS kind, approved_by::text AS approver_id, approved_by_name AS approver_name,
                 EXTRACT(EPOCH FROM (approved_at - created_at)) AS secs
            FROM nutrition_meal_plans
           WHERE approved_at IS NOT NULL AND approved_at >= NOW() - ($1::int * INTERVAL '1 day')
             AND approved_by IS DISTINCT FROM created_by`,
  },
  {
    kind: 'scribe_plan', table: 'scribe_treatment_plans',
    columns: ['generated_at', 'reviewed_at', 'reviewed_by', 'reviewed_by_name', 'approved_plan', 'generated_by'],
    sql: `SELECT 'scribe_plan' AS kind, reviewed_by::text AS approver_id, reviewed_by_name AS approver_name,
                 EXTRACT(EPOCH FROM (reviewed_at - generated_at)) AS secs
            FROM scribe_treatment_plans
           WHERE approved_plan IS NOT NULL AND reviewed_at IS NOT NULL
             AND reviewed_at >= NOW() - ($1::int * INTERVAL '1 day')
             AND reviewed_by IS DISTINCT FROM generated_by`,
  },
];

export const clampDays = (d) => {
  const n = Math.round(Number(d));
  return Number.isFinite(n) && n >= 1 ? Math.min(365, n) : 30;
};

/** The sources whose table and columns all exist. */
export async function availableTurnaroundSources(query) {
  const tables = TURNAROUND_SOURCES.map(s => s.table);
  const r = await query(
    `SELECT table_name, column_name FROM information_schema.columns
      WHERE table_schema = ANY(current_schemas(false)) AND table_name = ANY($1::text[])`, [tables]);
  const have = new Set(r.rows.map(x => `${x.table_name}.${x.column_name}`));
  return TURNAROUND_SOURCES.filter(s => s.columns.every(c => have.has(`${s.table}.${c}`)));
}

/** Build the one aggregating query over the given sources (exported for tests). */
export function turnaroundSql(sources) {
  const union = sources.map(s => `(${s.sql})`).join('\n UNION ALL \n');
  return `WITH items AS (${union}),
    keyed AS (SELECT kind, COALESCE(NULLIF(approver_id, ''), approver_name, 'unknown') AS approver_key, approver_name, secs
                FROM items WHERE secs IS NOT NULL AND secs >= 0)
    SELECT CASE WHEN GROUPING(kind) = 0 THEN 'type' WHEN GROUPING(approver_key) = 0 THEN 'approver' ELSE 'all' END AS grp,
           kind, approver_key, MAX(approver_name) AS approver_name,
           COUNT(*)::int AS n,
           ROUND(percentile_cont(0.5) WITHIN GROUP (ORDER BY secs))::bigint AS median_secs,
           ROUND(MAX(secs))::bigint AS max_secs
      FROM keyed
     GROUP BY GROUPING SETS ((kind), (approver_key), ())
     ORDER BY grp, median_secs DESC NULLS LAST`;
}

/**
 * { days, sources: [kinds included], all: {n, median_secs, max_secs} | null,
 *   by_type: [{kind, n, median_secs, max_secs}], by_approver: [{approver_id, approver_name, n, median_secs, max_secs}] }
 */
export async function approvalTurnaround(query, days) {
  const d = clampDays(days);
  const sources = await availableTurnaroundSources(query);
  const empty = { days: d, sources: sources.map(s => s.kind), all: null, by_type: [], by_approver: [] };
  if (!sources.length) return empty;
  const r = await query(turnaroundSql(sources), [d]);
  const num = (v) => (v == null ? null : Number(v));
  const row = (x) => ({ n: Number(x.n) || 0, median_secs: num(x.median_secs), max_secs: num(x.max_secs) });
  const out = { ...empty };
  for (const x of r.rows) {
    if (x.grp === 'type') out.by_type.push({ kind: x.kind, ...row(x) });
    else if (x.grp === 'approver') out.by_approver.push({ approver_id: x.approver_key, approver_name: x.approver_name || 'Unknown', ...row(x) });
    else if (Number(x.n) > 0) out.all = row(x);
  }
  return out;
}

// ── Nutrition record sent back → its author ─────────────────────────────────

const NUTRITION_LABEL = { assessment: 'Nutrition assessment', plan: 'Meal plan' };

/**
 * Tell the author their nutrition assessment / meal plan was sent back for
 * changes: a routed comment (their "For your action" card) and a push. Never
 * throws: the return already happened.
 */
export async function notifyNutritionReturn(query, notify, { kind, record, user, reason }) {
  const out = { pushed: false, comment_id: null };
  try {
    if (!record) return out;
    const label = NUTRITION_LABEL[kind] || 'Nutrition record';
    const author = record.created_by != null && String(record.created_by).trim() ? String(record.created_by) : null;
    if (author && String(user?.id ?? '') === author) return out; // sent back their own record: nobody to tell
    let patient = { name: null, hospital_number: null };
    try {
      const p = (await query(`SELECT first_name, last_name, hospital_number FROM patients WHERE id::text = $1`, [String(record.patient_id)])).rows[0];
      if (p) patient = { name: [p.first_name, p.last_name].filter(Boolean).join(' ') || null, hospital_number: p.hospital_number || null };
    } catch { /* the push still goes, without the name */ }
    const text = String(reason || '').trim();
    const by = user?.full_name || user?.name || 'An approver';
    const who = patient.name ? ` for ${patient.name}` : '';
    const url = `/patients/${encodeURIComponent(String(record.patient_id))}?section=nutrition`;
    let recipients = author ? [author] : [];
    try {
      await ensureCommentTable(query);
      const c = await insertRoutedComment(query, {
        entity_type: kind === 'plan' ? 'meal_plan' : 'nutrition_assessment', entity_id: String(record.id),
        comment: `${label} sent back for changes: ${text}`,
        patient_id: String(record.patient_id), patient_name: patient.name, hospital_number: patient.hospital_number,
        submitter_id: author, submitter_name: record.created_by_name || null,
        item_label: label,
        item_snapshot: {
          kind: label,
          at: record.created_at ? new Date(record.created_at).toISOString() : null,
          by: record.created_by_name || null,
          text: `Sent back for changes: ${text}`,
        },
      }, user);
      out.comment_id = c.row.id;
      if (c.route.recipients.length) recipients = c.route.recipients;
    } catch (e) {
      console.error('nutrition return comment not recorded:', e);
    }
    if (!recipients.length) return out;
    const r = await notify(recipients, {
      title: `${label} sent back${who}`,
      body: `${by}: ${text.slice(0, 160)}`,
      url, tag: `nutrition-returned-${kind}-${record.id}`,
    });
    out.pushed = (r?.sent || 0) > 0;
    return out;
  } catch (e) {
    console.error('nutrition return notification failed:', e);
    return out;
  }
}

// ── Discharge summary decision → the doctor who prepared it ─────────────────

/**
 * Tell the preparer their discharge summary was approved or sent back.
 * outcome 'approved' → push; 'returned' → routed comment (their "For your
 * action" card) + push. Never throws: the approval already happened.
 */
export async function notifyDischargeDecision(query, notify, { summary, user, outcome, reason }) {
  const out = { pushed: false, comment_id: null };
  try {
    if (!summary) return out;
    const by = user?.full_name || user?.name || 'A consultant';
    const preparer = summary.prepared_by != null && String(summary.prepared_by).trim() ? String(summary.prepared_by) : null;
    if (preparer && String(user?.id ?? '') === preparer) return out; // approving their own summary: nobody to tell
    const who = summary.patient_name ? ` for ${summary.patient_name}` : '';
    const url = summary.patient_id ? `/patients/${encodeURIComponent(String(summary.patient_id))}?section=discharge` : '/';
    let recipients = preparer ? [preparer] : [];

    if (outcome === 'returned') {
      const text = String(reason || '').trim();
      try {
        await ensureCommentTable(query);
        const c = await insertRoutedComment(query, {
          entity_type: 'discharge', entity_id: String(summary.id),
          comment: `Discharge summary sent back for changes: ${text}`,
          patient_id: summary.patient_id, patient_name: summary.patient_name || null, hospital_number: summary.hospital_number || null,
          submitter_id: preparer, submitter_name: summary.prepared_by_name || null,
          item_label: 'Discharge summary',
          item_snapshot: {
            kind: 'Discharge summary',
            at: summary.created_at ? new Date(summary.created_at).toISOString() : null,
            by: summary.prepared_by_name || null,
            text: `Sent back for changes: ${text}${summary.primary_diagnosis ? `\nDiagnosis: ${summary.primary_diagnosis}` : ''}`,
          },
        }, user);
        out.comment_id = c.row.id;
        if (c.route.recipients.length) recipients = c.route.recipients;
      } catch (e) {
        console.error('discharge return comment not recorded:', e);
      }
      if (!recipients.length) return out;
      const r = await notify(recipients, {
        title: `Discharge summary sent back${who}`,
        body: `${by}: ${text.slice(0, 160)}`,
        url, tag: `discharge-returned-${summary.id}`,
      });
      out.pushed = (r?.sent || 0) > 0;
      return out;
    }

    if (!recipients.length) return out;
    const r = await notify(recipients, {
      title: `Discharge summary approved${who}`,
      body: `${by} approved it${summary.primary_diagnosis ? ` (${String(summary.primary_diagnosis).slice(0, 80)})` : ''}.`,
      url, tag: `discharge-approved-${summary.id}`,
    });
    out.pushed = (r?.sent || 0) > 0;
    return out;
  } catch (e) {
    console.error('discharge decision notification failed:', e);
    return out;
  }
}
