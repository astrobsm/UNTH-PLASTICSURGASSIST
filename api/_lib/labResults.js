// Lab results live on their order (lab_orders.results). That column used to
// hold ONE result, and each new result for the same order replaced the last:
// an FBC and an E/U/Cr entered against one request kept only the second.
// It now holds a list. Rows written before this still hold a single object
// (or null); every reader goes through toResultList, so both shapes read the
// same.

/** The results stored on an order, as a list, whatever shape they were saved in. */
export function toResultList(value) {
  let v = value;
  if (typeof v === 'string') {
    try { v = JSON.parse(v); } catch { return v.trim() ? [{ result_value: v }] : []; }
  }
  if (v == null) return [];
  const list = Array.isArray(v) ? v : [v];
  return list.filter((r) => r && typeof r === 'object' && Object.keys(r).length > 0);
}

/**
 * SQL that adds `incomingParam` (a JSON array) to the order's results in one
 * statement, so two results saved at the same moment cannot overwrite each
 * other. A result already there with the same id is replaced, not doubled
 * (the offline queue may send the same result twice). Older single-object
 * values are kept as the first element.
 */
export function appendResultsSql(incomingParam, idsParam) {
  return `results = (
    SELECT COALESCE(jsonb_agg(x.e ORDER BY x.grp, x.ord), '[]'::jsonb) FROM (
      SELECT t.e, 0 AS grp, t.o AS ord FROM jsonb_array_elements(
        CASE
          WHEN lab_orders.results IS NULL OR jsonb_typeof(lab_orders.results) = 'null' THEN '[]'::jsonb
          WHEN jsonb_typeof(lab_orders.results) = 'array' THEN lab_orders.results
          ELSE jsonb_build_array(lab_orders.results)
        END) WITH ORDINALITY AS t(e, o)
      WHERE t.e <> '{}'::jsonb
        AND NOT (jsonb_typeof(t.e) = 'object' AND t.e->>'id' IS NOT NULL AND t.e->>'id' = ANY(${idsParam}::text[]))
      UNION ALL
      SELECT t2.e, 1 AS grp, t2.o AS ord FROM jsonb_array_elements(${incomingParam}::jsonb) WITH ORDINALITY AS t2(e, o)
    ) x
  )`;
}

/** Each result on an order, as the screens read a result. */
export function flattenOrderResults(order) {
  return toResultList(order.results).map((r, i) => ({
    ...r,
    id: r.id != null ? String(r.id) : `order_${order.id}_${i}`,
    investigation_id: String(order.id),
    patient_id: String(order.patient_id ?? r.patient_id ?? ''),
    test_name: r.test_name || r.test_id || order.test_name || order.test_type || '',
    test_id: r.test_id || r.test_name || order.test_name || '',
    result_date: r.result_date || order.completed_at || order.updated_at || order.created_at,
    status: 'completed',
    hospital_number: order.hospital_number,
  }));
}
