/**
 * The app's own critical analysis — rule-based, on the device, works offline.
 *
 * Built on the engines the app already has, not beside them:
 *   signs & symptoms   clerking catalogue + differential rules (rankDifferentials,
 *                      redFlags) and the scribe's bedside sign patterns
 *   vital signs        NEWS2 (calculators.news2) and trends (trendAnalytics)
 *   physiology, labs,  the critical-care analyser (analyseCritical), which
 *   medicines          itself runs the laboratory engine, renal and acid–base
 *                      modules, scores and the medication review
 *   lab interpretation the laboratory interpreter's findings on the record
 *
 * Pure: the record and the narrative in, a ScribeReport out.
 */
import { analyseCriticalWithEngine } from '../critical/analyse';
import { emptyClerking, rankDifferentials, redFlags } from '../clerking/engine';
import type { ClerkingData, ComplaintEntry } from '../clerking/types';
import type { CcPatient } from '../critical/types';
import { news2 } from '../../services/clinicianAssistant/calculators';
import { analyzeAllVitalTrends, type VitalTrendPoint } from '../../services/trendAnalytics';
import type { Severity } from '../../services/clinicianAssistant/engine/types';
import { matchComplaints, matchSigns, SIGN_PATTERNS } from './narrative';
import { normaliseTerm } from '../clerking/complaints';
import {
  SCRIBE_DISCLAIMER, URGENCY_LABEL, maxUrgency,
  type ScribeDifferential, type ScribeFinding, type ScribeNarrative, type ScribeRecord, type ScribeReport,
  type ScribeVitalTrend, type Urgency,
} from './types';

const uniq = (xs: Array<string | null | undefined>): string[] => {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const x of xs) {
    const t = (x || '').trim();
    if (!t) continue;
    const k = t.toLowerCase();
    if (seen.has(k)) continue;
    seen.add(k);
    out.push(t);
  }
  return out;
};

/** Lower-case the first letter unless the word is an acronym (BP, SpO₂, CRP). */
export const lcFirst = (s: string) => {
  const first = s.split(/[\s(]/)[0];
  return /^[A-Z][a-z]/.test(s) && !/[A-Z]/.test(first.slice(1)) ? s[0].toLowerCase() + s.slice(1) : s;
};

/** The lab engine's impression, without its standing caveats (they belong in the disclaimer). */
const BOILERPLATE = /^(All values|This report|No cross-modality|Clinical context taken)/;
const labImpression = (lines: string[]) => lines.filter((l) => !BOILERPLATE.test(l));

/** "Leucocytosis (total white cell count 19.8 ×10⁹/L is raised)" */
function shortFinding(title: string, interpretation: string): string {
  const first = interpretation.split(/(?<=\.)\s/)[0].replace(/\.$/, '');
  return /\d/.test(first) && first.length <= 70 ? `${title} (${lcFirst(first)})` : title;
}

/** "a, b and c" */
export const listText = (xs: string[]) => (xs.length <= 1 ? xs.join('') : `${xs.slice(0, -1).join(', ')} and ${xs[xs.length - 1]}`);

const fromSeverity = (s: Severity): Urgency =>
  s === 'life-threatening' ? 'emergency' : s === 'critical' ? 'urgent' : s === 'significant' || s === 'moderate' ? 'soon' : 'routine';

const PARAM_LABEL: Record<string, string> = {
  temperature: 'Temperature', pulse: 'Pulse', bp_systolic: 'Systolic BP', bp_diastolic: 'Diastolic BP',
  respiratory_rate: 'Respiratory rate', spo2: 'SpO₂', weight: 'Weight', pain_score: 'Pain score',
};
const PARAM_UNIT: Record<string, string> = {
  temperature: '°C', pulse: '/min', bp_systolic: 'mmHg', bp_diastolic: 'mmHg', respiratory_rate: '/min', spo2: '%', weight: 'kg', pain_score: '/10',
};

export function latestVitals(vitals: VitalTrendPoint[]): VitalTrendPoint | null {
  return vitals.length ? vitals[vitals.length - 1] : null;
}

/** Vital-sign trends in words, worsening first. */
export function vitalTrends(vitals: VitalTrendPoint[]): ScribeVitalTrend[] {
  if (vitals.length < 2) return [];
  const order = { worsening: 0, fluctuating: 1, improving: 2, stable: 3, insufficient_data: 4 } as const;
  return analyzeAllVitalTrends(vitals)
    .filter((t) => t.dataPoints >= 2)
    .map((t) => {
      const label = PARAM_LABEL[t.parameter] || t.parameter;
      const unit = PARAM_UNIT[t.parameter] || '';
      const range = `${t.min}–${t.max} ${unit}`.trim();
      const text = t.direction === 'insufficient_data'
        ? `${label}: too few readings to call a trend.`
        : `${label} ${t.direction} — latest ${t.latest} ${unit} (range ${range} over ${t.dataPoints} readings${Number.isFinite(t.changePct) && t.changePct !== 0 ? `, ${t.changePct > 0 ? '+' : ''}${Math.round(t.changePct)}%` : ''}).`;
      return { parameter: label, direction: t.direction, latest: Number.isFinite(t.latest) ? t.latest : null, text };
    })
    .sort((a, b) => order[a.direction] - order[b.direction]);
}

/**
 * What the trends mean together. A single worsening value is a number; a
 * rising pulse with a falling pressure is a patient deteriorating.
 */
export function vitalPatterns(v: VitalTrendPoint | null, trends: ScribeVitalTrend[]): { patterns: string[]; shockIndex: number | null } {
  const worse = new Set(trends.filter((t) => t.direction === 'worsening').map((t) => t.parameter));
  const patterns: string[] = [];
  const si = v?.pulse && v?.bp_systolic ? Math.round((v.pulse / v.bp_systolic) * 100) / 100 : null;
  if (worse.has('Pulse') && worse.has('Systolic BP')) patterns.push('Rising pulse with falling systolic pressure — haemodynamic deterioration; look for bleeding, sepsis or fluid loss.');
  if (si != null && si >= 1) patterns.push(`Shock index ${si.toFixed(2)} (pulse ÷ systolic BP; ≥ 1.0 indicates significant circulatory compromise).`);
  if (worse.has('Temperature') && worse.has('Pulse') && worse.has('Respiratory rate')) patterns.push('Fever with rising pulse and respiratory rate — a systemic inflammatory response; with an infective source, evolving sepsis.');
  if (worse.has('SpO₂') && worse.has('Respiratory rate')) patterns.push('Falling saturation with rising respiratory rate — respiratory compromise (pneumonia, pulmonary embolism, fluid overload, sepsis).');
  return { patterns, shockIndex: si };
}

/** The structured clerking, with the narrative's complaints and the latest vitals added. */
export function clerkingFor(record: ScribeRecord, complaintIds: Array<{ complaintId: string; label: string }>): ClerkingData {
  const base: ClerkingData = record.clerking ? JSON.parse(JSON.stringify(record.clerking)) : emptyClerking();
  const have = new Set(base.complaints.map((c) => c.complaintId));
  for (const c of complaintIds) {
    if (have.has(c.complaintId)) continue;
    const entry: ComplaintEntry = { uid: `scribe-${c.complaintId}`, complaintId: c.complaintId, label: c.label, answers: {} };
    base.complaints.push(entry);
  }
  const v = latestVitals(record.vitals);
  if (v) {
    const put = (k: string, x: number | undefined) => { if (x != null && Number.isFinite(x) && base.vitals[k] == null) base.vitals[k] = x; };
    put('temperature', v.temperature); put('pulse', v.pulse); put('bp_systolic', v.bp_systolic);
    put('bp_diastolic', v.bp_diastolic); put('respiratory_rate', v.respiratory_rate); put('spo2', v.spo2);
    put('glucose', v.blood_sugar);
  }
  if (!base.allergies.length && record.patient.allergies.length) {
    base.allergies = record.patient.allergies.map((a) => ({ substance: a }));
  }
  return base;
}

export function analyseScribe(record: ScribeRecord, narrative: ScribeNarrative): ScribeReport {
  const text = narrative.text || '';
  const symptomsAll = matchComplaints(text);
  const signs = matchSigns(text);
  const present = symptomsAll.filter((s) => s.present);

  // ── Vital signs ──
  const v = latestVitals(record.vitals);
  const altered = narrative.alteredConsciousness ?? (signs.some((s) => s.sign === 'Altered consciousness') ? true : null);
  const n2 = news2({
    respiratoryRate: v?.respiratory_rate ?? null, spo2: v?.spo2 ?? null, onOxygen: narrative.onOxygen ?? null,
    systolicBP: v?.bp_systolic ?? null, heartRate: v?.pulse ?? null, temperature: v?.temperature ?? null,
    alteredConsciousness: altered,
  });
  const trends = vitalTrends(record.vitals);
  const { patterns, shockIndex } = vitalPatterns(v, trends);
  const news2Urgency: Urgency = n2.risk === 'high' ? 'emergency' : n2.risk === 'medium' || n2.risk === 'low-medium' ? 'urgent' : n2.total ? 'soon' : 'routine';

  // ── Differentials from the clerking rules ──
  const ctx = { ageYears: record.patient.ageYears, sex: record.patient.sex };
  const clerking = clerkingFor(record, present);
  const ranked = rankDifferentials(clerking, ctx).slice(0, 6);
  const flags = redFlags(clerking, ctx);

  // ── Physiology, labs and medicines: the critical-care analyser ──
  // Demographics from the patient record fill whatever the critical-care input lacks.
  const sexLc = record.patient.sex.toLowerCase();
  const ccPatient: CcPatient = {
    ...(record.ccInput.patient || {}),
    age_years: record.ccInput.patient?.age_years ?? record.patient.ageYears,
    sex: record.ccInput.patient?.sex || (sexLc.startsWith('m') ? 'male' as const : sexLc.startsWith('f') ? 'female' as const : ''),
    location: record.ccInput.patient?.location || record.patient.ward,
  };
  const { report: cc, engine } = analyseCriticalWithEngine({
    ...record.ccInput,
    patient: ccPatient,
    presenting_complaint: record.ccInput.presenting_complaint || record.patient.diagnosis,
    symptoms: present.map((s) => ({ category: 'Reported', item: s.label })),
    signs: signs.map((s) => ({ category: 'Bedside', item: s.sign })),
    clinician_question: narrative.question || '',
    allergies: record.ccInput.allergies?.length ? record.ccInput.allergies : record.patient.allergies.map((a) => ({ agent: a })),
    comorbidities: record.ccInput.comorbidities?.length ? record.ccInput.comorbidities : record.patient.comorbidities,
  });

  // ── Laboratory interpretation ──
  const labFindings: ScribeFinding[] = [];
  const derived: string[] = [];
  // The record's interpreted investigations, and the same engine run over the
  // labs the critical-care input carries (lab-order results included).
  const seenLab = new Set<string>();
  for (const m of [...(record.labAnalysis?.modules || []), ...engine.modules]) {
    for (const f of m.findings) {
      if (f.severity === 'normal' || f.severity === 'minor') continue;
      const k = f.title.toLowerCase();
      if (seenLab.has(k)) continue;
      seenLab.add(k);
      labFindings.push({ text: `${f.title} — ${f.interpretation}`, short: shortFinding(f.title, f.interpretation), source: 'Laboratory', urgency: fromSeverity(f.severity), action: f.investigations[0] || f.monitoring[0] });
    }
    // Derived values only from modules that had data, and only real values.
    if (!m.present) continue;
    for (const d of Object.values(m.derived || {})) {
      if (/^(none|not stated|no |n\/a)/i.test(String(d.value).trim()) || /analysis scope/i.test(d.label)) continue;
      derived.push(`${d.label}: ${d.value}${d.note ? ` (${d.note})` : ''}`);
    }
  }
  const labHeadline = labImpression(record.labAnalysis?.impression?.length ? record.labAnalysis.impression : engine.impression);
  const rankU = { emergency: 3, urgent: 2, soon: 1, routine: 0 } as const;
  labFindings.sort((a, b) => rankU[b.urgency] - rankU[a.urgency]);

  // ── Critical findings, most urgent first ──
  const critical: ScribeFinding[] = [];
  for (const a of cc.critical_alerts) {
    critical.push({ text: a.finding, source: 'Critical-care analysis', urgency: a.severity === 'critical' ? 'emergency' : 'urgent', action: a.action, timeframe: a.timeframe });
  }
  for (const s of signs.filter((x) => x.urgency === 'emergency' || x.urgency === 'urgent')) {
    critical.push({ text: `${s.sign}: ${s.interpretation}`, source: 'Signs & symptoms', urgency: s.urgency, action: s.action });
  }
  if (n2.risk && n2.risk !== 'low') {
    critical.push({ text: `NEWS2 ${n2.total} (${n2.risk} risk)${n2.complete ? '' : ' — incomplete, may underestimate'}`, source: 'Vital signs', urgency: news2Urgency, action: n2.response });
  }
  if (shockIndex != null && shockIndex >= 1) {
    critical.push({ text: `Shock index ${shockIndex.toFixed(2)} — circulatory compromise`, source: 'Vital signs', urgency: 'urgent', action: 'Assess perfusion and fluid status now; two large-bore cannulae; lactate; fluid bolus if hypovolaemic; find the cause.' });
  }
  for (const f of labFindings.filter((x) => x.urgency === 'emergency' || x.urgency === 'urgent')) critical.push(f);
  for (const fl of flags) critical.push({ text: `${fl.text} (${fl.where})`, source: 'Clerking red flag', urgency: 'urgent' });
  const seen = new Set<string>();
  const criticalFindings = critical
    .filter((f) => { const k = f.text.toLowerCase().slice(0, 60); if (seen.has(k)) return false; seen.add(k); return true; })
    .sort((a, b) => rankU[b.urgency] - rankU[a.urgency]);

  // ── Differentials: clerking rules and the critical-care analyser, merged ──
  const diffs = new Map<string, ScribeDifferential>();
  for (const r of ranked) {
    diffs.set(r.rule.label.toLowerCase(), {
      diagnosis: r.rule.label,
      likelihood: r.score >= 6 ? 'high' : r.score >= 3 ? 'moderate' : 'low',
      cantMiss: !!r.rule.dangerous,
      supporting: [...r.reasons, ...(r.forComplaints.length ? [`Fits the presenting complaint: ${r.forComplaints.join(', ')}`] : [])],
      against: r.against,
      nextStep: r.rule.investigations[0],
    });
  }
  for (const d of cc.differential_diagnosis) {
    const k = d.diagnosis.toLowerCase();
    const prev = diffs.get(k);
    if (prev) {
      prev.supporting = uniq([...prev.supporting, ...d.supporting]);
      prev.against = uniq([...prev.against, ...d.against]);
      prev.cantMiss = prev.cantMiss || d.cant_miss;
      if (d.likelihood === 'high') prev.likelihood = 'high';
    } else {
      diffs.set(k, { diagnosis: d.diagnosis, likelihood: d.likelihood, cantMiss: d.cant_miss, supporting: d.supporting, against: d.against, nextStep: d.next_test });
    }
  }
  // Bedside signs the clinician reported raise (or add) the diagnoses they
  // point to: the clerking rules read only structured answers.
  const step = { low: 'moderate', moderate: 'high', high: 'high' } as const;
  // The first diagnosis a sign suggests is its main meaning; an emergency sign
  // makes it high. The others it raises one step.
  for (const s of signs) {
    const pattern = SIGN_PATTERNS.find((x) => x.sign === s.sign);
    (pattern?.suggests || []).forEach((sug, i) => {
      const primary = i === 0 && s.urgency === 'emergency';
      const hit = [...diffs.values()].find((d) => sug.match.test(d.diagnosis));
      const reason = `Reported sign: ${lcFirst(s.sign)}`;
      if (hit) {
        if (!hit.supporting.includes(reason)) hit.supporting.unshift(reason);
        hit.likelihood = primary ? 'high' : step[hit.likelihood];
        hit.cantMiss = hit.cantMiss || s.urgency === 'emergency';
      } else {
        diffs.set(sug.label.toLowerCase(), {
          diagnosis: sug.label, likelihood: primary ? 'high' : 'moderate',
          cantMiss: s.urgency === 'emergency' || s.urgency === 'urgent', supporting: [reason], against: [],
        });
      }
    });
  }
  const lik = { high: 0, moderate: 1, low: 2 } as const;
  const differentials = [...diffs.values()]
    .sort((a, b) => lik[a.likelihood] - lik[b.likelihood] || Number(b.cantMiss) - Number(a.cantMiss))
    .slice(0, 8);

  // ── Recommendations ──
  const p = cc.plan;
  const recommendations = {
    immediate: uniq([
      ...criticalFindings.filter((f) => f.urgency === 'emergency').map((f) => f.action),
      ...p.immediate,
      ...criticalFindings.filter((f) => f.urgency === 'urgent').map((f) => f.action),
    ]),
    investigations: uniq([
      ...p.investigations.map((i) => `${i.test}${i.rationale ? ` — ${i.rationale}` : ''}${i.priority === 'urgent' ? ' (urgent)' : ''}`),
      ...(record.labAnalysis?.nextSteps || []),
      ...differentials.filter((d) => d.cantMiss && d.nextStep).map((d) => `${d.nextStep} — to confirm or exclude ${d.diagnosis}`),
    ]),
    treatment: uniq([
      ...p.medications.map((m) => `${m.action[0].toUpperCase()}${m.action.slice(1)} ${m.drug}${m.dose ? ` ${m.dose}` : ''}${m.route ? ` ${m.route}` : ''}${m.frequency ? ` ${m.frequency}` : ''}${m.rationale ? ` — ${m.rationale}` : ''}`),
      ...p.electrolyte_corrections.map((e) => `${e.abnormality}${e.current_value ? ` (${e.current_value})` : ''} — see the correction protocol`),
      ...(p.fluids.prescription ? [`Fluids: ${p.fluids.prescription}`] : []),
      ...cc.medication_review.filter((m) => m.recommendation !== 'continue').map((m) => `${m.drug}: ${m.recommendation}${m.details ? ` — ${m.details}` : ''}`),
      ...cc.missing_indicated_therapy.map((t) => `Consider ${lcFirst(t.therapy)} — ${t.reason}`),
    ]),
    monitoring: uniq([
      ...(n2.risk ? [`Observations: ${n2.response}`] : []),
      ...p.monitoring.map((m) => `${m.parameter}${m.frequency ? ` ${m.frequency}` : ''}${m.target ? ` (target ${m.target})` : ''}`),
    ]),
    escalation: uniq(p.escalation),
    toDocument: uniq([
      ...(n2.missing.length && n2.total != null ? [`Complete NEWS2: record ${n2.missing.join(', ')}`] : []),
      ...(v ? [] : ['Chart a full set of vital signs']),
      ...ranked.slice(0, 3).flatMap((r) => r.undocumented.filter((u) => !alreadySaid(u, text)).slice(0, 2).map((u) => `${u} (for ${r.rule.label})`)),
    ]).slice(0, 10),
  };

  // ── Problems, data gaps, urgency ──
  const problems = uniq([
    record.patient.diagnosis,
    ...signs.filter((s) => s.urgency !== 'routine').map((s) => s.sign),
    ...cc.organ_systems.filter((o) => o.status !== 'stable').map((o) => `${o.system}: ${o.status}${o.findings[0] ? ` — ${o.findings[0]}` : ''}`),
    ...labFindings.slice(0, 4).map((f) => f.text.split(' — ')[0]),
  ]);
  const dataGaps = uniq([
    ...(text.trim() ? [] : ['No signs or symptoms were entered — the analysis rests on the charted record alone.']),
    ...cc.data_quality.missing_essential,
    ...cc.data_quality.implausible_values.map((x) => `Implausible value: ${x}`),
    ...record.unmappedLabs.slice(0, 6).map((x) => `Result not interpreted (unrecognised test): ${x}`),
    ...(record.vitals.length < 2 ? ['Fewer than two vital-sign sets — no trend can be judged.'] : []),
  ]);
  const urgency = maxUrgency(
    'routine',
    ...criticalFindings.map((f) => f.urgency),
    ...labFindings.map((f) => f.urgency),
    ...signs.map((s) => s.urgency),
    news2Urgency,
  );

  const vitalsSummary = v
    ? `Latest observations (${v.date}${v.time ? ` ${v.time}` : ''}): T ${v.temperature ?? '—'} °C, P ${v.pulse ?? '—'}/min, BP ${v.bp_systolic ?? '—'}/${v.bp_diastolic ?? '—'} mmHg, RR ${v.respiratory_rate ?? '—'}/min, SpO₂ ${v.spo2 ?? '—'}%. NEWS2 ${n2.total ?? 'not calculable'}${n2.risk ? ` (${n2.risk} risk)` : ''}.`
    : 'No vital signs are charted.';

  const headline = criticalFindings[0]
    ? `${URGENCY_LABEL[criticalFindings[0].urgency]}: ${criticalFindings[0].text.split(':')[0]}${criticalFindings[0].action ? ` — ${criticalFindings[0].action.split(';')[0]}` : ''}`
    : `${URGENCY_LABEL[urgency]}: no finding needing immediate action on the data available${dataGaps.length ? ' (see data gaps)' : ''}.`;

  const analysis = composeAnalysis(record, { present, signs, n2, trends, patterns, labFindings, differentials, criticalFindings, urgency, labHeadline, dataGaps });

  return {
    engine: 'app',
    generatedAt: new Date().toISOString(),
    urgency,
    headline,
    analysis,
    criticalFindings,
    symptoms: symptomsAll.map(({ complaintId: _c, ...s }) => s),
    signs,
    vitals: { latest: v, news2: { total: n2.total, risk: n2.risk, response: n2.response, missing: n2.missing }, trends, patterns, summary: vitalsSummary },
    labs: { headline: labHeadline, findings: labFindings, derived: uniq(derived).slice(0, 12) },
    problems,
    differentials,
    recommendations,
    dataGaps,
    protocols: p.electrolyte_corrections.map((e) => ({
      title: `${e.abnormality}${e.current_value ? ` (${e.current_value})` : ''}`,
      steps: uniq([...String(e.prescription || '').split(/\s+\|\s+/), e.max_safe_rate && `Maximum safe rate: ${e.max_safe_rate}`, e.recheck && `Recheck: ${e.recheck}`, e.stop_when && `Stop when: ${e.stop_when}`]),
    })),
    disclaimer: SCRIBE_DISCLAIMER,
    cc,
  };
}

/** The critical analysis in prose: what is happening, how sure we are, and what would change it. */
function composeAnalysis(
  record: ScribeRecord,
  a: {
    present: Array<{ label: string }>; signs: ReturnType<typeof matchSigns>; n2: ReturnType<typeof news2>;
    trends: ScribeVitalTrend[]; patterns: string[]; labFindings: ScribeFinding[]; differentials: ScribeDifferential[];
    criticalFindings: ScribeFinding[]; urgency: Urgency; labHeadline: string[]; dataGaps: string[];
  },
): string {
  const pt = record.patient;
  const sex = pt.sex.toLowerCase();
  const who = [pt.ageYears != null ? `${pt.ageYears}-year-old` : '', /^(male|female)$/.test(sex) ? sex : 'patient'].filter(Boolean).join(' ');
  const paras: string[] = [];

  paras.push(`${who[0].toUpperCase()}${who.slice(1)}${pt.diagnosis ? ` with ${lcFirst(pt.diagnosis)}` : ''}${pt.ward ? `, on ${pt.ward}` : ''}.${a.present.length ? ` Reported: ${a.present.map((s) => lcFirst(s.label)).join('; ')}.` : ''}`);

  const worsening = a.trends.filter((t) => t.direction === 'worsening');
  const phys: string[] = [];
  if (a.n2.total != null) phys.push(`NEWS2 is ${a.n2.total} (${a.n2.risk} risk)${a.n2.complete ? '' : `, calculated without ${a.n2.missing.join(', ')}, so it may underestimate the risk`}.`);
  if (worsening.length) phys.push(`Worsening over the charted readings: ${listText(worsening.map((t) => lcFirst(t.parameter)))}.`);
  else if (a.trends.length) phys.push('No charted vital sign is worsening.');
  phys.push(...a.patterns);
  if (phys.length) paras.push(phys.join(' '));

  if (a.signs.length) {
    paras.push(`Bedside signs of concern: ${a.signs.map((s) => `${lcFirst(s.sign)} (${lcFirst(s.interpretation.replace(/\.$/, ''))})`).join('; ')}.`);
  }

  if (a.labFindings.length) {
    paras.push(`Laboratory: ${a.labFindings.slice(0, 6).map((f) => lcFirst(f.short || f.text.split(' — ')[0])).join('; ')}.`);
  } else if (a.labHeadline.length) {
    paras.push(`Laboratory: ${a.labHeadline.slice(0, 2).join(' ')}`);
  }

  if (a.differentials.length) {
    const top = a.differentials.slice(0, 3);
    const cm = a.differentials.filter((d) => d.cantMiss && !top.includes(d));
    paras.push(`Leading considerations: ${top.map((d) => `${d.diagnosis} (${d.likelihood}${d.cantMiss ? ', must not be missed' : ''})`).join('; ')}.${cm.length ? ` Also exclude: ${cm.map((d) => d.diagnosis).join(', ')}.` : ''}`);
  }

  const verdict = a.criticalFindings.length
    ? `Overall: ${URGENCY_LABEL[a.urgency].toLowerCase()}. The priority is ${lcFirst(a.criticalFindings[0].text.split(':')[0])}${a.criticalFindings[0].action ? ` — ${lcFirst(a.criticalFindings[0].action)}` : '.'}`
    : `Overall: ${URGENCY_LABEL[a.urgency].toLowerCase()}. Nothing on the available data needs action within the hour.`;
  paras.push(`${verdict}${a.dataGaps.length ? ` This judgement is limited by: ${a.dataGaps.slice(0, 3).map((g) => g.replace(/\.$/, '').toLowerCase()).join('; ')}.` : ''}`);
  return paras.join('\n\n');
}

/**
 * Whether a feature the rules call "undocumented" is in fact in what the
 * clinician wrote (most of its words present), so the scribe does not ask for
 * what it has just been told.
 */
export function alreadySaid(feature: string, narrative: string): boolean {
  const said = ` ${normaliseTerm(narrative).replace(/\bredness\b/g, 'redness erythema')} `;
  const words = normaliseTerm(feature).split(' ').filter((w) => w.length >= 4 && !['with', 'from', 'than', 'that', 'typical', 'sites'].includes(w));
  if (!words.length) return false;
  const hits = words.filter((w) => said.includes(` ${w} `)).length;
  return hits / words.length >= 0.66 || (hits >= 2 && hits / words.length >= 0.5);
}
