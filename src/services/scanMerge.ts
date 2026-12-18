/**
 * Several scanned documents, each read into form fields, aligned into one set
 * of fields for a single review.
 *
 * - Text sections (subjective, plan, notes…) keep every distinct entry, in
 *   document order; an entry repeated on another page is kept once.
 * - Lists (medications, investigations, wounds, diagnoses…) are joined and
 *   exact repeats dropped.
 * - Vitals: the first document that gives a value is used. A document whose
 *   vitals differ is kept as its own reading in the vital signs series, so a
 *   disagreement is visible rather than silently overwritten.
 */

type Fields = Record<string, any>;

const isEmpty = (v: any) =>
  v == null || v === '' || (Array.isArray(v) && v.length === 0) || (typeof v === 'object' && !Array.isArray(v) && Object.keys(v).length === 0);

const norm = (s: string) => s.replace(/\s+/g, ' ').trim().toLowerCase();

const keyOf = (v: any) => (typeof v === 'string' ? norm(v) : JSON.stringify(v));

function joinText(values: string[]): string {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const v of values) {
    const t = String(v).trim();
    if (!t || seen.has(norm(t))) continue;
    seen.add(norm(t));
    out.push(t);
  }
  return out.join('\n');
}

function joinLists(lists: any[][]): any[] {
  const seen = new Set<string>();
  const out: any[] = [];
  for (const list of lists) for (const item of list) {
    if (isEmpty(item)) continue;
    const k = keyOf(item);
    if (seen.has(k)) continue;
    seen.add(k);
    out.push(item);
  }
  return out;
}

function mergeVitals(docs: Fields[], series: any[]): Fields | undefined {
  const merged: Fields = {};
  docs.forEach((d, i) => {
    const v = d.vitals;
    if (!v || typeof v !== 'object') return;
    let differs = false;
    for (const [k, val] of Object.entries(v)) {
      if (val == null || val === '') continue;
      if (merged[k] == null) merged[k] = val;
      else if (String(merged[k]) !== String(val)) differs = true;
    }
    if (differs) series.push({ ...v, notes: [v.notes, `Document ${i + 1}`].filter(Boolean).join(' — ') });
  });
  return Object.keys(merged).length ? merged : undefined;
}

/** Align the fields read from several documents (in order) into one set. */
export function mergeScannedFields(docs: (Fields | null | undefined)[]): Fields | null {
  const present = docs.filter((d): d is Fields => !!d && typeof d === 'object');
  if (present.length === 0) return null;
  if (present.length === 1) return present[0];

  const out: Fields = {};
  const extraSeries: any[] = [];
  const keys: string[] = [];
  for (const d of present) for (const k of Object.keys(d)) if (!keys.includes(k)) keys.push(k);

  for (const k of keys) {
    if (k === 'confidence' || k === 'vitals' || k === 'vital_signs_series') continue;
    const values = present.map((d) => d[k]).filter((v) => !isEmpty(v));
    if (values.length === 0) continue;
    if (values.some(Array.isArray)) {
      out[k] = joinLists(values.map((v) => (Array.isArray(v) ? v : [v])));
    } else if (values.every((v) => typeof v === 'object')) {
      // Nested object (e.g. fluid balance): first document's value wins per key.
      const o: Fields = {};
      for (const v of values) for (const [kk, vv] of Object.entries(v)) if (o[kk] == null && !isEmpty(vv)) o[kk] = vv;
      out[k] = o;
    } else if (values.every((v) => typeof v === 'number' || typeof v === 'boolean')) {
      out[k] = values[0];
    } else {
      out[k] = joinText(values.map((v) => (typeof v === 'object' ? JSON.stringify(v) : String(v))));
    }
  }

  const vitals = mergeVitals(present, extraSeries);
  if (vitals) out.vitals = vitals;
  const series = joinLists([
    ...present.map((d) => (Array.isArray(d.vital_signs_series) ? d.vital_signs_series : [])),
    extraSeries,
  ]);
  if (series.length) out.vital_signs_series = series;
  return out;
}
