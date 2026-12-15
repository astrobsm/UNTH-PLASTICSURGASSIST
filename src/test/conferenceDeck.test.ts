/**
 * The professor-level deck, assembled in the browser: references merged across
 * sections, failed sections retried once, the case sent without identifiers.
 */
import { describe, it, expect } from 'vitest';
import { mergeReferences, runSections, caseTextFor, slideText, slideNotes, sectionsFor, mortalityRecordText, vteAuditText, normaliseRound, type AiSlide } from '../utils/conferenceDeck';
import { linesFromText, linesFromMarkup, bodySize, contain } from '../services/slideExport';

const slide = (refs: number[], extra: Partial<AiSlide> = {}): AiSlide => ({ title: 't', points: ['p'], pearl: null, evidence: null, question: null, notes: 'n', refs, ...extra });

describe('mergeReferences', () => {
  it('numbers the deck in order of first citation and merges duplicates', () => {
    const { sections, references } = mergeReferences([
      { id: 'a', section: { slides: [slide([1, 2])], references: ['Herndon DN. Total Burn Care. 2018.', 'Jackson DM. Burn depth. 1953.'] } },
      { id: 'b', section: { slides: [slide([2, 1])], references: ['WHO. Burns fact sheet. 2023.', 'Herndon DN.  Total burn care, 2018'] } },
    ]);
    expect(references).toEqual(['Herndon DN. Total Burn Care. 2018.', 'Jackson DM. Burn depth. 1953.', 'WHO. Burns fact sheet. 2023.']);
    expect(sections[0].section.slides[0].refs).toEqual([1, 2]);
    expect(sections[1].section.slides[0].refs).toEqual([1, 3]);
  });
});

describe('runSections', () => {
  it('retries a failed section once and reports what still failed', async () => {
    const tries: Record<string, number> = {};
    const seen: string[] = [];
    const r = await runSections(['a', 'b', 'c'], async (id) => {
      tries[id] = (tries[id] || 0) + 1;
      if (id === 'b' && tries[id] === 1) throw new Error('busy');
      if (id === 'c') throw new Error('down');
      return id.toUpperCase();
    }, { concurrency: 2, onDone: (id, ok) => seen.push(`${id}:${ok}`) });
    expect(r.done).toEqual({ a: 'A', b: 'B' });
    expect(r.failed).toEqual({ c: 'down' });
    expect(tries).toEqual({ a: 1, b: 2, c: 2 });
    expect(seen.sort()).toEqual(['a:true', 'b:true', 'c:false']); // one tick per section
  });
});

describe('caseTextFor', () => {
  it('sends age, sex and clinical facts — never the name or hospital number', () => {
    const t = caseTextFor(
      { full_name: 'Synthetic Child', first_name: 'Synthetic', hospital_number: 'PS-1', phone: '0803', gender: 'female', date_of_birth: new Date(Date.now() - 4.5 * 365.25 * 864e5).toISOString(), comorbidities: ['Sickle cell disease'] },
      [{ chief_complaint: 'Scald to chest', examination_findings: '12% TBSA mixed depth' }],
      [{ clinical_indication: 'FBC', status: 'completed' }],
    );
    expect(t).toContain('Age: 4 years; sex: female');
    expect(t).toContain('Comorbidities: Sickle cell disease');
    expect(t).toContain('Examination: 12% TBSA mixed depth');
    expect(t).toContain('FBC (completed)');
    expect(t).not.toMatch(/Synthetic|PS-1|0803/);
  });
  it('no patient, no case — and no case section in the deck', () => {
    expect(caseTextFor(null)).toBe('');
    expect(sectionsFor(false).map((s) => s.id)).not.toContain('case');
    expect(sectionsFor(true).map((s) => s.id)[1]).toBe('case');
  });
});

describe('slide text', () => {
  it('editor text and notes carry the pearl, evidence, references and the question', () => {
    const s = slide([2, 5], { points: ['One', 'Two'], pearl: 'Watch the airway', evidence: 'Guideline', question: 'Why?' });
    expect(slideText(s)).toBe('- One\n- Two\n\nPearl: Watch the airway\n\nGuideline  [2, 5]');
    expect(slideNotes(s)).toBe('n\n\nAsk the room: Why?');
    expect(linesFromText(slideText(s)).map((l) => l.kind)).toEqual(['bullet', 'bullet', 'para', 'para']);
  });
});

describe('export helpers', () => {
  it('reads bullets, numbers and paragraphs from slide markup', () => {
    const lines = linesFromMarkup('<ul><li>Alpha <b>bold</b></li></ul><ol><li>First</li></ol><p>Closing note</p><div><div>loose</div></div>');
    expect(lines).toEqual([
      { text: 'Alpha bold', kind: 'bullet' }, { text: 'First', kind: 'number' }, { text: 'Closing note', kind: 'para' },
    ]);
  });
  it('fits images and shrinks long text', () => {
    expect(contain(200, 100, { x: 0, y: 0, w: 100, h: 100 })).toEqual({ x: 0, y: 25, w: 100, h: 50 });
    expect(bodySize([{ text: 'x'.repeat(100), kind: 'para' }], false)).toBe(20);
    expect(bodySize([{ text: 'x'.repeat(1500), kind: 'para' }], false)).toBe(11);
  });
});

describe('mortality record for Claude', () => {
  const patient = { full_name: 'Synthetic Decedent', first_name: 'Synthetic', hospital_number: 'PS-77', phone: '08030000000', gender: 'male', date_of_birth: '1980-06-01', comorbidities: ['Diabetes'] };
  const adm = [{ admission_date: '2026-11-01T08:00:00Z', provisional_diagnosis: 'Flame burns 40% TBSA', route_of_admission: 'Emergency', presenting_complaint: 'Burns from a gas explosion' }];
  // As the ward-round service returns them: round_date, vitals as separate fields.
  const rounds = [
    { round_date: '2026-11-03T09:00:00Z', chief_complaint: 'Breathless', examination_findings: 'Crackles bilaterally', assessment_notes: 'Probable inhalation injury', pulse: 128, bp_systolic: 90, bp_diastolic: 50, spo2: 86, medication_changes: 'Start ceftriaxone' },
    { round_date: '2026-11-01T10:00:00Z', chief_complaint: 'Pain', patient_name: 'Synthetic Decedent' },
  ];
  it('runs by hospital day, carries the vitals, and never the name, number, phone or date', () => {
    const t = mortalityRecordText(patient, adm, rounds.map(normaliseRound), [{ created_at: '2026-11-02T12:00:00Z', clinical_indication: 'Electrolytes', status: 'completed', result: 'K 6.1' }]);
    expect(t).toMatch(/Age: \d+ years; sex: male/);
    expect(t).toContain('Diagnosis on admission: Flame burns 40% TBSA');
    expect(t.indexOf('Day 0: complaint: Pain')).toBeLessThan(t.indexOf('Day 2: complaint: Breathless'));
    expect(t).toContain('Vitals: BP 90/50, PR 128, SpO2 86%');
    expect(t).toContain('notes: Probable inhalation injury');
    expect(t).toContain('plan: Start ceftriaxone');
    expect(t).toContain('Day 1: Electrolytes — completed; result: K 6.1');
    expect(t).toContain('The patient died during this admission.');
    expect(t).not.toMatch(/Synthetic|PS-77|08030000000|2026-11/);
  });
  it('a long admission keeps the first days and the last days before death', () => {
    const many = Array.from({ length: 300 }, (_, i) => normaliseRound({ round_date: new Date(Date.parse('2026-11-01T09:00:00Z') + i * 864e5).toISOString(), chief_complaint: `Entry ${i} ${'x'.repeat(80)}` }));
    const t = mortalityRecordText(patient, adm, many, [], 8000);
    expect(t.length).toBeLessThanOrEqual(8000);
    expect(t).toContain('Day 0: complaint: Entry 0');
    expect(t).toContain('Day 299: complaint: Entry 299');
    expect(t).toMatch(/middle encounters omitted for length/);
  });
});

describe('VTE audit for Claude', () => {
  it('totals and one anonymous line per patient', () => {
    const t = vteAuditText([
      { diagnosis: 'Burns', daysAdmitted: 5, capriniScore: 6, riskLevel: 'High', assessed: true, prophylaxis: ['Pharmacological Prophylaxis'], ageYears: 50, sex: 'female' },
      { diagnosis: 'Hand injury', daysAdmitted: 2, capriniScore: 3, riskLevel: 'Moderate', assessed: true, prophylaxis: [], ageYears: 30, sex: 'male' },
      { diagnosis: 'Keloid', daysAdmitted: 1, capriniScore: 0, riskLevel: 'Not Assessed', assessed: false, prophylaxis: [] },
    ], '15 December 2026');
    expect(t).toContain('Risk-assessed with the Caprini score: 2 of 3 (67%). Not assessed: 1.');
    expect(t).toContain('high risk: 1; moderate: 1; low: 0; very low: 0');
    expect(t).toContain('high risk: 1 of 1; moderate: 0 of 1');
    expect(t).toContain('P2: 30 y male; day 2; Hand injury; Caprini 3 (Moderate); prophylaxis: none documented');
    expect(t).toContain('P3: age/sex not recorded; day 1; Keloid; not assessed');
  });
});
