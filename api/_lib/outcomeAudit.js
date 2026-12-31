// Outcome audit (unit request 31 Dec 2026): monthly activity, wound outcomes and
// complications, built only from records the app already keeps. Pure: the
// endpoint (api/trackers.js ?view=audit) fetches the rows and calls
// buildOutcomeAudit(); the tests call it with synthetic rows.
//
// PRIVACY: the report carries HOSPITAL NUMBERS ONLY. Every output field is
// picked explicitly below — never spread a source row into the output — so a
// name, phone or address on an input row cannot reach the report, its PDF or
// its spreadsheet. src/test/outcomeAudit.test.ts feeds rows that carry names
// and asserts none appear.
//
// Definitions (DRAFT, awaiting UNTH confirmation) are returned with the report
// so the PDF prints exactly what was counted.

const DAY = 86_400_000;
const WAT_MS = 3_600_000; // Nigeria is UTC+1 all year.

export const AUDIT_DEFINITIONS = {
  admissions: 'Admissions with an admission date in the month.',
  operations: 'Theatre bookings dated in the month and not cancelled, rescheduled or postponed, plus operations documented on the Procedures page that have no booking.',
  reviews: 'Structured reviews and clerkings (signed or awaiting approval) dated in the month.',
  ssi: 'Surgical site infection recorded: a post-op review with "Surgical site infection (CDC)" other than No, a follow-up review listing "Wound infection", or an operation complication mentioning infection / SSI.',
  returnToTheatre: 'Return to theatre recorded: post-op review disposition "Return to theatre", a follow-up review listing it, or an operation complication mentioning return to theatre / re-exploration.',
  graftLoss: 'Graft or flap loss recorded: a follow-up review listing "Partial flap / graft loss", an operation complication mentioning graft / flap loss, failure or necrosis, or a graft site whose latest analysed take is under 50%.',
  amputation: 'Operations whose name mentions amputation or disarticulation.',
  readmission30d: 'An admission within 30 days of the same patient\'s previous discharge.',
  deaths: 'Admissions closed as deceased, or discharge summaries with discharge type "deceased", dated in the month.',
  woundOutcomes: 'Wound Progress Monitor: wounds opened in the month, wounds marked healed in the month, and wounds still open at the end of the period (with those open more than 12 weeks).',
};

export const GRAFT_LOSS_TAKE_PCT = 50;

const toDate = (v) => {
  if (v == null || v === '') return null;
  const d = v instanceof Date ? v : new Date(v);
  return Number.isNaN(d.getTime()) ? null : d;
};

/** yyyy-MM in Nigerian time. */
export function monthKey(v) {
  if (typeof v === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(v)) return v.slice(0, 7);
  const d = toDate(v);
  return d ? new Date(d.getTime() + WAT_MS).toISOString().slice(0, 7) : null;
}

/** The months from `from` to `to` inclusive (yyyy-MM). */
export function monthsBetween(from, to) {
  const out = [];
  let [y, m] = from.split('-').map(Number);
  const [ty, tm] = to.split('-').map(Number);
  while (y < ty || (y === ty && m <= tm)) {
    out.push(`${y}-${String(m).padStart(2, '0')}`);
    m += 1; if (m > 12) { m = 1; y += 1; }
    if (out.length > 60) break;
  }
  return out;
}

/** Only a hospital number leaves this module: trimmed text, or "(no hospital number)". */
const hn = (v) => (typeof v === 'string' && v.trim() ? v.trim() : v != null && String(v).trim() ? String(v).trim() : '(no hospital number)');
const str = (v) => (v == null ? '' : String(v));
const list = (v) => {
  if (Array.isArray(v)) return v.map(String);
  if (typeof v === 'string' && v.trim().startsWith('[')) { try { const a = JSON.parse(v); return Array.isArray(a) ? a.map(String) : []; } catch { return []; } }
  return typeof v === 'string' && v ? [v] : [];
};

const AMPUTATION_RE = /amputat|disarticulat/i;
const SSI_TEXT_RE = /\b(ssi|surgical site infection|wound infection|infected wound|infection)\b/i;
const RTT_TEXT_RE = /return(ed)? to theatre|re-?exploration|re-?operation|take[- ]?back/i;
const GRAFT_TEXT_RE = /(graft|flap)\s+(loss|lost|failure|failed|necrosis|necrotic)|(loss|failure|necrosis) of (the )?(graft|flap)/i;
const NEG_RE = /^\s*(nil|none|no|n\/a|na|-|no complications?)\s*\.?\s*$/i;

/**
 * @param {object} input
 * @param {string} input.from yyyy-MM
 * @param {string} input.to   yyyy-MM
 * @param {Array} input.admissions  {id, patient_id, hospital_number, admission_date, discharge_date, status}
 * @param {Array} input.operations  {id, patient_id, hospital_number, date, procedure_name, complications, is_emergency, counted?}
 * @param {Array} input.reviews     {id, patient_id, hospital_number, kind, at, ssi, disposition, complications}
 * @param {Array} input.discharges  {id, patient_id, hospital_number, discharge_date, discharge_type}
 * @param {Array} input.wounds      {id, patient_id, hospital_number, status, created_at, healed_at, first_assessed_at}
 * @param {Array} input.grafts      {site_id, patient_id, hospital_number, assessed_at, take_pct}
 * @param {string[]} [input.unavailable] sources that could not be read
 * @param {Date} [input.now]
 */
export function buildOutcomeAudit(input) {
  const months = monthsBetween(input.from, input.to);
  const inRange = (v) => { const k = monthKey(v); return k != null && months.includes(k) ? k : null; };
  const blank = () => ({ admissions: 0, operations: 0, emergencyOperations: 0, reviews: 0, newWounds: 0, healedWounds: 0, ssi: 0, returnToTheatre: 0, graftLoss: 0, amputation: 0, readmission30d: 0, deaths: 0 });
  const byMonth = Object.fromEntries(months.map(m => [m, blank()]));
  const events = { ssi: [], returnToTheatre: [], graftLoss: [], amputation: [], readmission30d: [], deaths: [] };
  const seen = new Set();
  /** One event per patient, kind and day: the same SSI in a review and an op note counts once. */
  const record = (kind, month, row, date, source) => {
    const day = (toDate(date) ? new Date(toDate(date).getTime() + WAT_MS).toISOString().slice(0, 10) : month);
    const key = `${kind}|${str(row.patient_id) || hn(row.hospital_number)}|${day}`;
    if (seen.has(key)) return;
    seen.add(key);
    byMonth[month][kind] += 1;
    events[kind].push({ month, date: day, hospitalNumber: hn(row.hospital_number), source });
  };

  // Activity
  for (const a of input.admissions || []) {
    const m = inRange(a.admission_date);
    if (m) byMonth[m].admissions += 1;
  }
  for (const o of input.operations || []) {
    const m = inRange(o.date);
    if (!m) continue;
    // counted === false: an operation note for a booking already counted; read for complications only.
    if (o.counted !== false) {
      byMonth[m].operations += 1;
      if (o.is_emergency === true || o.is_emergency === 'true') byMonth[m].emergencyOperations += 1;
    }
    if (AMPUTATION_RE.test(str(o.procedure_name))) record('amputation', m, o, o.date, 'Operation');
    const comp = str(o.complications);
    if (comp && !NEG_RE.test(comp)) {
      if (SSI_TEXT_RE.test(comp)) record('ssi', m, o, o.date, 'Operation complications');
      if (RTT_TEXT_RE.test(comp)) record('returnToTheatre', m, o, o.date, 'Operation complications');
      if (GRAFT_TEXT_RE.test(comp)) record('graftLoss', m, o, o.date, 'Operation complications');
    }
  }
  for (const r of input.reviews || []) {
    const m = inRange(r.at);
    if (!m) continue;
    byMonth[m].reviews += 1;
    const ssi = str(r.ssi);
    if (r.kind === 'postop_review' && ssi && !/^no$/i.test(ssi)) record('ssi', m, r, r.at, 'Post-op review');
    if (r.kind === 'postop_review' && /return to theatre/i.test(str(r.disposition))) record('returnToTheatre', m, r, r.at, 'Post-op review');
    const comps = list(r.complications);
    if (comps.some(c => /wound infection/i.test(c))) record('ssi', m, r, r.at, 'Follow-up review');
    if (comps.some(c => /return to theatre/i.test(c))) record('returnToTheatre', m, r, r.at, 'Follow-up review');
    if (comps.some(c => /graft loss|flap .*loss/i.test(c))) record('graftLoss', m, r, r.at, 'Follow-up review');
  }

  // Graft sites: the latest analysed take of each site.
  const latestTake = new Map();
  for (const g of input.grafts || []) {
    const t = toDate(g.assessed_at)?.getTime();
    const take = g.take_pct == null || g.take_pct === '' ? NaN : Number(g.take_pct);
    if (t == null || !Number.isFinite(take)) continue;
    const cur = latestTake.get(str(g.site_id));
    if (!cur || t > cur.t) latestTake.set(str(g.site_id), { t, take, row: g });
  }
  for (const { take, row } of latestTake.values()) {
    const m = inRange(row.assessed_at);
    if (m && take < GRAFT_LOSS_TAKE_PCT) record('graftLoss', m, row, row.assessed_at, `Graft site take ${Math.round(take)}%`);
  }

  // Deaths
  for (const a of input.admissions || []) {
    if (!/deceased|died|death/i.test(str(a.status))) continue;
    const when = a.discharge_date || a.admission_date;
    const m = inRange(when);
    if (m) record('deaths', m, a, when, 'Admission closed as deceased');
  }
  for (const d of input.discharges || []) {
    if (!/deceased|died|death/i.test(str(d.discharge_type))) continue;
    const m = inRange(d.discharge_date);
    if (m) record('deaths', m, d, d.discharge_date, 'Discharge summary');
  }

  // 30-day readmissions
  const byPatient = new Map();
  for (const a of input.admissions || []) {
    const k = str(a.patient_id) || hn(a.hospital_number);
    if (!byPatient.has(k)) byPatient.set(k, []);
    byPatient.get(k).push(a);
  }
  for (const rows of byPatient.values()) {
    const sorted = rows.map(a => ({ a, t: toDate(a.admission_date)?.getTime() })).filter(x => x.t != null).sort((x, y) => x.t - y.t);
    for (let i = 1; i < sorted.length; i++) {
      const prevOut = toDate(sorted[i - 1].a.discharge_date)?.getTime();
      if (prevOut == null) continue;
      const gap = sorted[i].t - prevOut;
      const m = inRange(sorted[i].a.admission_date);
      if (m && gap >= 0 && gap <= 30 * DAY) record('readmission30d', m, sorted[i].a, sorted[i].a.admission_date, `Readmitted ${Math.round(gap / DAY)} days after discharge`);
    }
  }

  // Wound outcomes
  const now = input.now || new Date();
  let open = 0, openOver12Weeks = 0;
  for (const w of input.wounds || []) {
    const mNew = inRange(w.created_at);
    if (mNew) byMonth[mNew].newWounds += 1;
    if (str(w.status) === 'healed') {
      const mH = inRange(w.healed_at);
      if (mH) byMonth[mH].healedWounds += 1;
    } else if (str(w.status) === 'active') {
      open += 1;
      const start = toDate(w.first_assessed_at || w.created_at)?.getTime();
      if (start != null && now.getTime() - start >= 84 * DAY) openOver12Weeks += 1;
    }
  }

  const rows = months.map(m => ({ month: m, ...byMonth[m] }));
  const totals = rows.reduce((t, r) => { for (const k of Object.keys(t)) t[k] += r[k]; return t; }, blank());
  return {
    period: { from: input.from, to: input.to },
    generatedAt: now.toISOString(),
    months: rows,
    totals,
    woundOutcomes: { newWounds: totals.newWounds, healedWounds: totals.healedWounds, openNow: open, openOver12Weeks },
    rates: {
      ssiPer100Operations: totals.operations ? Math.round((totals.ssi / totals.operations) * 1000) / 10 : null,
      returnToTheatrePer100Operations: totals.operations ? Math.round((totals.returnToTheatre / totals.operations) * 1000) / 10 : null,
      readmissionPer100Admissions: totals.admissions ? Math.round((totals.readmission30d / totals.admissions) * 1000) / 10 : null,
      deathsPer100Admissions: totals.admissions ? Math.round((totals.deaths / totals.admissions) * 1000) / 10 : null,
    },
    events: Object.fromEntries(Object.entries(events).map(([k, v]) => [k, v.sort((a, b) => a.date.localeCompare(b.date))])),
    definitions: AUDIT_DEFINITIONS,
    unavailable: Array.isArray(input.unavailable) ? input.unavailable.map(String) : [],
    draft: 'Definitions are a DRAFT awaiting UNTH confirmation. Counts are only as complete as the records kept in the app.',
  };
}

/** The spreadsheet rows (CSV / Excel): hospital numbers only. */
export function auditTables(report) {
  const activity = [
    ['Month', 'Admissions', 'Operations', 'Emergency operations', 'Reviews', 'New wounds', 'Wounds healed', 'SSI', 'Return to theatre', 'Graft / flap loss', 'Amputation', '30-day readmission', 'Deaths'],
    ...report.months.map(r => [r.month, r.admissions, r.operations, r.emergencyOperations, r.reviews, r.newWounds, r.healedWounds, r.ssi, r.returnToTheatre, r.graftLoss, r.amputation, r.readmission30d, r.deaths]),
    ['Total', report.totals.admissions, report.totals.operations, report.totals.emergencyOperations, report.totals.reviews, report.totals.newWounds, report.totals.healedWounds, report.totals.ssi, report.totals.returnToTheatre, report.totals.graftLoss, report.totals.amputation, report.totals.readmission30d, report.totals.deaths],
  ];
  const LABEL = { ssi: 'Surgical site infection', returnToTheatre: 'Return to theatre', graftLoss: 'Graft / flap loss', amputation: 'Amputation', readmission30d: '30-day readmission', deaths: 'Death' };
  const events = [['Complication', 'Month', 'Date', 'Hospital number', 'Recorded in']];
  for (const [k, list] of Object.entries(report.events)) for (const e of list) events.push([LABEL[k] || k, e.month, e.date, e.hospitalNumber, e.source]);
  return { activity, events };
}

/** RFC 4180 CSV; a leading = + - @ is neutralised so a spreadsheet does not run it as a formula. */
export function toCsv(rows) {
  const cell = (v) => {
    let s = v == null ? '' : String(v);
    if (/^[=+\-@]/.test(s) && !/^-?\d+(\.\d+)?$/.test(s)) s = `'${s}`;
    return /[",\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  };
  return rows.map(r => r.map(cell).join(',')).join('\r\n');
}
