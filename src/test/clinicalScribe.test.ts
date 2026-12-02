/**
 * The clinical scribe's app analysis, its documents, and the Claude layer's
 * normalisation and reconciliation.
 */
import { describe, it, expect } from 'vitest';
import { analyseScribe } from '../clinical/scribe/analyse';
import { matchComplaints, matchSigns, isNegated, clauses } from '../clinical/scribe/narrative';
import { composeLetter, composeSummary, letterText, salutationFor, summaryText } from '../clinical/scribe/documents';
import { summaryWordHtml, letterWordHtml, mailtoLink } from '../clinical/scribe/export';
import type { ScribeRecord } from '../clinical/scribe/types';
import { normaliseScribeAnalysis, reconcile, maxUrgency, normaliseLetter } from '../../api/_lib/clinicalScribe.js';

export function cellulitisRecord(): ScribeRecord {
  const v = (date: string, t: number, p: number, s: number, d: number, rr: number, o2: number) =>
    ({ date, time: '08:00', temperature: t, pulse: p, bp_systolic: s, bp_diastolic: d, respiratory_rate: rr, spo2: o2 });
  return {
    patient: {
      name: 'Onovo Ugwu', hospitalNumber: 'PT-23456', ageYears: 33, sex: 'Male', ward: 'Ward 2',
      admissionDate: '2026-11-28', diagnosis: 'Ascending cellulitis of the left leg', allergies: ['Penicillin'], comorbidities: ['Diabetes mellitus'],
    },
    vitals: [
      v('2026-11-29', 37.4, 92, 124, 78, 18, 98),
      v('2026-11-30', 38.1, 104, 112, 70, 20, 97),
      v('2026-12-01', 38.6, 112, 102, 64, 22, 95),
      v('2026-12-02', 38.9, 118, 95, 60, 24, 94),
    ],
    ccInput: {
      patient: { age_years: 33, sex: 'male', weight_kg: 78 },
      vitals: [{ hr: 118, sbp: 95, dbp: 60, rr: 24, temp_c: 38.9, spo2: 94 }],
      labs: [
        { test: 'WBC', value: 19.8, unit: '10^9/L' }, { test: 'Creatinine', value: 182, unit: 'umol/L' },
        { test: 'Sodium', value: 131, unit: 'mmol/L' }, { test: 'Potassium', value: 5.4, unit: 'mmol/L' },
        { test: 'CRP', value: 240, unit: 'mg/L' }, { test: 'Glucose', value: 16.2, unit: 'mmol/L' },
      ],
      medications: [{ name: 'Ceftriaxone', dose: 1, unit: 'g', route: 'IV', frequency: 'daily' }],
    },
    labAnalysis: null,
    unmappedLabs: [],
    clerking: null,
    recentNotes: [{ date: '2026-12-01', author: 'Dr A', text: 'Redness extending above the knee.' }],
    sources: ['test'],
  };
}

const NARRATIVE = 'Spreading redness up the left leg since yesterday, pain out of proportion to the skin changes. No crepitus. Had rigors overnight. Denies chest pain; no shortness of breath.';

describe('reading the narrative', () => {
  it('splits clauses so a negation does not run past a full stop or "but"', () => {
    expect(clauses('No fever. Cough present but no sputum')).toEqual(['no fever', 'cough present', 'no sputum']);
  });

  it('knows a denied finding from a present one', () => {
    const c = 'denies chest pain';
    expect(isNegated(c, c.indexOf('chest'))).toBe(true);
    const c2 = 'chest pain on exertion';
    expect(isNegated(c2, 0)).toBe(false);
  });

  it('matches complaints from the clerking catalogue, present and denied', () => {
    const m = matchComplaints(NARRATIVE);
    const cellulitis = m.find((x) => x.complaintId === 'cellulitis');
    expect(cellulitis?.present).toBe(true);
  });

  it('finds the dangerous signs and ignores the denied one', () => {
    const signs = matchSigns(NARRATIVE).map((s) => s.sign);
    expect(signs).toContain('Pain out of proportion to the visible signs');
    expect(signs).toContain('Rapidly spreading redness');
    expect(signs).toContain('Rigors');
    expect(signs).not.toContain('Crepitus / gas in the tissues');
    expect(signs).not.toContain('Chest pain or breathlessness');
    expect(matchSigns(NARRATIVE)[0].urgency).toBe('emergency');
  });

  it('does not raise an alarm on normal findings', () => {
    expect(matchSigns('GCS 15, alert. Capillary refill brisk. Peripheral pulses present. Wound clean, no pus.')).toEqual([]);
  });
});

describe('the app analysis', () => {
  const report = analyseScribe(cellulitisRecord(), { text: NARRATIVE });

  it('calls it an emergency, led by the most dangerous finding', () => {
    expect(report.urgency).toBe('emergency');
    expect(report.headline.startsWith('Emergency')).toBe(true);
    expect(report.criticalFindings[0].urgency).toBe('emergency');
  });

  it('scores NEWS2 from the latest observations and says what is missing', () => {
    expect(report.vitals.news2.total).toBe(8);
    expect(report.vitals.news2.risk).toBe('high');
    expect(report.vitals.news2.missing).toContain('supplemental oxygen');
  });

  it('reads the vital signs as trends', () => {
    const worsening = report.vitals.trends.filter((t) => t.direction === 'worsening').map((t) => t.parameter);
    expect(worsening).toEqual(expect.arrayContaining(['Pulse', 'Temperature']));
  });

  it('interprets the labs through the critical-care analyser', () => {
    expect(report.cc?.renal_function.creatinine_umol_l).toBe(182);
    expect(report.problems.join(' ').toLowerCase()).toContain('cellulitis');
  });

  it('ranks a differential with the must-not-miss diagnosis in it', () => {
    const names = report.differentials.map((d) => d.diagnosis.toLowerCase()).join(' | ');
    expect(names).toMatch(/necrotising fasciitis/);
    expect(report.differentials.some((d) => d.cantMiss)).toBe(true);
  });

  it('gives immediate actions and monitoring', () => {
    expect(report.recommendations.immediate.length).toBeGreaterThan(0);
    expect(report.recommendations.monitoring.join(' ')).toMatch(/Observations/);
  });

  it('writes the analysis as prose that names the priority', () => {
    expect(report.analysis).toMatch(/NEWS2 is 8/);
    expect(report.analysis).toMatch(/Overall: emergency/);
  });

  it('says when it has nothing to go on', () => {
    const r = analyseScribe({ ...cellulitisRecord(), vitals: [], ccInput: { patient: {} } }, { text: '' });
    expect(r.dataGaps.join(' ')).toMatch(/No signs or symptoms were entered/);
    expect(r.vitals.summary).toBe('No vital signs are charted.');
  });
});

describe('the documents', () => {
  const record = cellulitisRecord();
  const report = analyseScribe(record, { text: NARRATIVE });
  const author = { name: 'Dr Douglas', role: 'Consultant', unit: 'Plastic Surgery Unit', hospital: 'UNTH Enugu' };

  it('the summary carries every part of the analysis', () => {
    const doc = composeSummary(record, report, author);
    const heads = doc.sections.map((s) => s.heading);
    for (const h of ['Clinical status', 'Presenting problem and history', 'Vital signs and trends', 'Investigations', 'Current medication', 'Critical analysis', 'Differential diagnosis', 'Plan — immediate']) {
      expect(heads, h).toContain(h);
    }
    const text = summaryText(doc);
    expect(text).toContain('Onovo Ugwu');
    expect(text).toContain('Penicillin');
    expect(text).toMatch(/Pertinent negatives: no /);
  });

  it('the letter is addressed, purposeful and uses no pronoun for the patient', () => {
    const recipient = { name: 'Dr Ada Obi', title: 'Consultant Physician', institution: 'Department of Medicine, UNTH', address: 'Ituku-Ozalla\nEnugu', email: 'ada@example.com' };
    const l = composeLetter(record, report, recipient, 'referral', author, 'Optimisation of glycaemic control before debridement.');
    expect(l.salutation).toBe('Dear Dr Ada Obi,');
    expect(l.subject).toContain('Referral for specialist opinion');
    expect(l.paragraphs[0]).toMatch(/I would be grateful for your opinion on Onovo Ugwu/);
    expect(l.paragraphs.join(' ')).toMatch(/Specifically, I would value your advice on the following: Optimisation/);
    expect(l.paragraphs.join(' ')).not.toMatch(/\b(he|she|his|her|him)\b/i);
    expect(letterText(l)).toContain('Ituku-Ozalla');
    expect(mailtoLink(l)).toMatch(/^mailto:ada%40example\.com\?subject=/);
  });

  it('greets a recipient with no name formally', () => {
    expect(salutationFor({ name: '', title: '', institution: 'HMO', address: '' })).toBe('Dear Sir/Madam,');
    expect(salutationFor({ name: 'Okeke', title: 'Mr', institution: '', address: '' })).toBe('Dear Mr Okeke,');
  });

  it('exports to Word with the content escaped', () => {
    const doc = composeSummary(record, report, author);
    const html = summaryWordHtml(doc);
    expect(html).toContain('<h1>Clinical Summary</h1>');
    expect(html).not.toContain('<script');
    const l = composeLetter(record, report, { name: 'A <b>', title: '', institution: '', address: '' }, 'general', author);
    expect(letterWordHtml(l)).toContain('A &lt;b&gt;');
  });
});

describe('the Claude layer (server)', () => {
  it('normalises a partial answer without undefined fields', () => {
    const r = normaliseScribeAnalysis({ urgency: 'bogus', differentials: [{ diagnosis: 'Sepsis', likelihood: 'certain' }] });
    expect(r.urgency).toBe('routine');
    expect(r.differentials[0].likelihood).toBe('moderate');
    expect(r.recommendations.immediate).toEqual([]);
  });

  it('never lowers the urgency below the app', () => {
    expect(maxUrgency('soon', 'emergency')).toBe('emergency');
  });

  it('reports an app finding the AI did not address', () => {
    const app = { criticalFindings: [{ text: 'Crepitus / gas in the tissues: gas-forming infection' }] };
    const d = reconcile(app, normaliseScribeAnalysis({ analysis: 'Cellulitis improving.' }));
    expect(d[0]).toMatch(/did not address/);
    const ok = reconcile(app, normaliseScribeAnalysis({ analysis: 'Crepitus suggests gas gangrene.' }));
    expect(ok).toEqual([]);
  });

  it('normalises a letter', () => {
    const l = normaliseLetter({ paragraphs: ['One', '', 'Two'] });
    expect(l.paragraphs).toEqual(['One', 'Two']);
    expect(l.salutation).toBe('Dear Sir/Madam,');
  });
});
