/**
 * The professor-level deck, assembled in the browser: references merged across
 * sections, failed sections retried once, the case sent without identifiers.
 */
import { describe, it, expect } from 'vitest';
import { mergeReferences, runSections, caseTextFor, slideText, slideNotes, sectionsFor, type AiSlide } from '../utils/conferenceDeck';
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
