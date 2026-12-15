// @vitest-environment node
/**
 * Clinical Conference deck: Claude writes one section per request, as a senior
 * professor, one idea per slide; the index case leaves de-identified.
 */
import { describe, it, expect, vi, beforeEach } from 'vitest';

const sent: any[] = [];
let reply: any = {};
let aiAllowed = true;
vi.mock('../../api/_lib/auth.js', () => ({
  cors: () => false,
  authenticateRequest: (req: any) => (req.headers.role ? { authenticated: true, user: { id: 7, role: req.headers.role } } : { authenticated: false, error: 'no' }),
}));
vi.mock('../../api/_lib/governance.js', () => ({ externalAiAllowed: async () => aiAllowed }));
vi.mock('../../api/_lib/clinicalRecords.js', () => ({ auditClinical: vi.fn(async () => {}) }));
vi.mock('../../api/_lib/deidentify.js', async () => {
  const real: any = await vi.importActual('../../api/_lib/deidentify.js');
  return { ...real, identifiersForPatient: async () => ['Testperson', 'Adaeze', 'PS-2024-9999'] };
});
vi.mock('../../api/_lib/claude.js', () => ({
  AI_MODEL: 'claude-test',
  getAIKey: () => 'k',
  AIError: class AIError extends Error { status = 0; },
  chatJSON: vi.fn(async (params: any) => { sent.push(params); return reply; }),
}));

import handler from '../../api/clinical-conference.js';
import { CONFERENCE_SECTIONS as SERVER, CONFERENCE_SYSTEM_PROMPT, MORTALITY_SECTIONS as SERVER_MR, VTE_SECTIONS as SERVER_VTE, normaliseSection, sectionRequest, systemPromptFor } from '../../api/_lib/conferenceDeck.js';
import { CONFERENCE_SECTIONS as CLIENT, MORTALITY_SECTIONS as CLIENT_MR, VTE_SECTIONS as CLIENT_VTE } from '../utils/conferenceDeck';
import { auditClinical } from '../../api/_lib/clinicalRecords.js';

const res = () => ({ statusCode: 200, body: null as any, status(c: number) { this.statusCode = c; return this; }, json(b: any) { this.body = b; return this; } }) as any;
const req = (body: any, role: string | null = 'house_officer', method = 'POST') => ({ method, url: '/api/clinical-conference?action=section', headers: { host: 'x', ...(role ? { role } : {}) }, body });

const GOOD = {
  slides: [
    { title: 'Depth, not size, decides whether a burn needs excision', points: ['Deep dermal burns rarely heal within 3 weeks', 'Healing beyond 3 weeks predicts hypertrophic scarring'], pearl: 'Reassess at 48-72 h', evidence: 'Cohort studies', refs: [1, 2, 9], notes: 'Long explanation for the room.', question: 'When do you excise?' },
    { title: '', points: ['no title — dropped'], notes: 'x', refs: [] },
  ],
  references: ['Herndon DN. Total Burn Care. 5th ed. Elsevier; 2018.', 'Jackson DM. The diagnosis of the depth of burning. Br J Surg. 1953.'],
};

beforeEach(() => { sent.length = 0; reply = GOOD; aiAllowed = true; vi.mocked(auditClinical).mockClear(); });

describe('the prompt', () => {
  it('casts Claude as a senior West African professor and WACS trainer, one idea per slide, no invented citations', () => {
    expect(CONFERENCE_SYSTEM_PROMPT).toMatch(/Professor of Plastic, Reconstructive and Burns Surgery/);
    expect(CONFERENCE_SYSTEM_PROMPT).toMatch(/consultants/);
    expect(CONFERENCE_SYSTEM_PROMPT).toMatch(/ONE IDEA PER SLIDE/);
    expect(CONFERENCE_SYSTEM_PROMPT).toMatch(/Never fabricate a citation/);
    expect(CONFERENCE_SYSTEM_PROMPT).toMatch(/West African/);
    // a training conference: residents preparing for the WACS Membership and Fellowship
    expect(CONFERENCE_SYSTEM_PROMPT).toMatch(/West African College of Surgeons/);
    expect(CONFERENCE_SYSTEM_PROMPT).toMatch(/Membership \(Part I\) and Fellowship \(Part II\)/);
    expect(CONFERENCE_SYSTEM_PROMPT).toMatch(/viva question a WACS examiner would ask/);
  });
  it('the browser and the server list the same sections', () => {
    expect(CLIENT.map((s) => [s.id, s.label, !!s.needsCase])).toEqual(SERVER.map((s: any) => [s.id, s.label, !!s.needsCase]));
  });
  it('each request names the whole deck and marks its own section', () => {
    const m = sectionRequest({ topic: 'Burns in children', sectionId: 'pathophysiology' });
    expect(m).toContain('CONFERENCE TOPIC: Burns in children');
    expect(m).toContain('>> Pathophysiology');
    expect(m).not.toContain('The index case'); // no case, no case section in the plan
    expect(m).toContain('Give 3 to 5 slides');
  });
});

describe('the endpoint', () => {
  it('needs a signed-in user, a topic and a known section', async () => {
    let r = res(); await handler(req({ topic: 'x', section: 'intro' }, null), r); expect(r.statusCode).toBe(401);
    r = res(); await handler(req({ section: 'intro' }), r); expect(r.statusCode).toBe(400);
    r = res(); await handler(req({ topic: 'x', section: 'nope' }), r); expect(r.statusCode).toBe(400);
    r = res(); await handler(req({ topic: 'x', section: 'intro' }, 'house_officer', 'GET'), r); expect(r.statusCode).toBe(405);
    expect(sent).toHaveLength(0);
  });

  it('honours the unit switch for external AI', async () => {
    aiAllowed = false;
    const r = res(); await handler(req({ topic: 'Burns', section: 'intro' }), r);
    expect(r.statusCode).toBe(403);
    expect(r.body.code).toBe('AI_DISABLED');
    expect(sent).toHaveLength(0);
  });

  it('writes a section, drops unusable slides, keeps only real reference numbers, and audits', async () => {
    const r = res(); await handler(req({ topic: 'Burns in children', section: 'evaluation' }), r);
    expect(r.statusCode).toBe(200);
    expect(r.body.slides).toHaveLength(1);
    expect(r.body.slides[0]).toMatchObject({ title: 'Depth, not size, decides whether a burn needs excision', refs: [1, 2], pearl: 'Reassess at 48-72 h', question: 'When do you excise?' });
    expect(r.body.references).toHaveLength(2);
    expect(sent[0].messages[0].content).toBe(CONFERENCE_SYSTEM_PROMPT);
    expect(auditClinical).toHaveBeenCalledWith(expect.anything(), expect.objectContaining({ action: 'conference_deck_section', detail: expect.objectContaining({ section: 'evaluation', slides: 1 }) }));
  });

  it('the index case goes out without the name or hospital number', async () => {
    const r = res();
    await handler(req({ topic: 'Burns', section: 'case', patient_id: '5', case_text: 'Age: 4 years; sex: female\nPresenting complaint: Adaeze Testperson (PS-2024-9999) scalded with hot water, call 08031234567' }), r);
    expect(r.statusCode).toBe(200);
    const user = sent[0].messages[1].content as string;
    expect(user).toContain('INDEX CASE');
    expect(user).toContain('scalded with hot water');
    expect(user).not.toMatch(/Adaeze|Testperson|PS-2024-9999|08031234567/);
  });

  it('the case section without a case is refused', async () => {
    const r = res(); await handler(req({ topic: 'Burns', section: 'case' }), r);
    expect(r.statusCode).toBe(400);
  });

  it('an empty reply is an error, not an empty section', async () => {
    reply = { slides: [] };
    const r = res(); await handler(req({ topic: 'Burns', section: 'anatomy' }), r);
    expect(r.statusCode).toBe(502);
  });
});

describe('normaliseSection', () => {
  it('caps the slide count at the section maximum', () => {
    const many = { slides: Array.from({ length: 9 }, (_, i) => ({ title: `Idea ${i}`, points: ['a'], notes: 'n', refs: [] })), references: [] };
    expect(normaliseSection(many, 'investigations').slides).toHaveLength(4);
    expect(normaliseSection(many, 'summary').slides).toHaveLength(3);
  });
});

describe('mortality review and VTE audit decks', () => {
  it('the browser and the server list the same sections for both', () => {
    expect(CLIENT_MR.map((x) => [x.id, x.label])).toEqual(SERVER_MR.map((x: any) => [x.id, x.label]));
    expect(CLIENT_VTE.map((x) => [x.id, x.label])).toEqual(SERVER_VTE.map((x: any) => [x.id, x.label]));
  });

  it('same persona and slide rules, each with its own meeting', () => {
    const mr = systemPromptFor('mortality'); const vte = systemPromptFor('vte');
    for (const p of [mr, vte]) {
      expect(p).toMatch(/West African College of Surgeons/);
      expect(p).toMatch(/ONE IDEA PER SLIDE/);
      expect(p).toMatch(/Never fabricate a citation/);
      expect(p).not.toMatch(/THIS IS A TRAINING CONFERENCE/);
    }
    expect(mr).toMatch(/just-culture, systems-focused/);
    expect(mr).toMatch(/Use ONLY the facts in the case record/);
    expect(mr).toMatch(/London Protocol/);
    expect(mr).toMatch(/immediate, antecedent and underlying causes/);
    expect(vte).toMatch(/Use ONLY the figures in the audit data/);
    expect(vte).toMatch(/Caprini/);
    expect(vte).toMatch(/re-audit/);
  });

  it('a mortality section needs the record, and its topic and record leave de-identified', async () => {
    let r = res(); await handler(req({ deck: 'mortality', topic: 'Death after burns', section: 'mr-course' }), r);
    expect(r.statusCode).toBe(400);
    r = res();
    await handler(req({ deck: 'mortality', topic: 'Death of Adaeze Testperson', section: 'mr-course', patient_id: '5', case_text: 'Age: 30 years; sex: female\nDay 2: complaint: Adaeze Testperson breathless' }), r);
    expect(r.statusCode).toBe(200);
    const [system, user] = sent[0].messages;
    expect(system.content).toBe(systemPromptFor('mortality'));
    expect(user.content).toContain('MORTALITY REVIEW OF');
    expect(user.content).toContain('CASE RECORD (de-identified; the only facts you may use)');
    expect(user.content).toContain('>> The clinical course');
    expect(user.content).not.toMatch(/Adaeze|Testperson/);
    expect(auditClinical).toHaveBeenCalledWith(expect.anything(), expect.objectContaining({ detail: expect.objectContaining({ deck: 'mortality', section: 'mr-course' }) }));
  });

  it('a VTE section needs the audit figures; an unknown deck or a section from another deck is refused', async () => {
    let r = res(); await handler(req({ deck: 'vte', topic: 'VTE audit', section: 'vte-results' }), r);
    expect(r.statusCode).toBe(400);
    r = res(); await handler(req({ deck: 'vte', topic: 'VTE audit', section: 'vte-results', case_text: 'Risk-assessed: 3 of 4' }), r);
    expect(r.statusCode).toBe(200);
    expect(sent[0].messages[1].content).toContain('AUDIT DATA (the only figures you may use)');
    r = res(); await handler(req({ deck: 'nope', topic: 'x', section: 'intro' }), r);
    expect(r.statusCode).toBe(400);
    r = res(); await handler(req({ deck: 'vte', topic: 'x', section: 'intro', case_text: 'x' }), r);
    expect(r.statusCode).toBe(400);
  });

  it('closing sections are capped and allow longer lists', () => {
    const many = { slides: Array.from({ length: 5 }, (_, i) => ({ title: `T${i}`, points: Array.from({ length: 8 }, (_, j) => `p${j}`), notes: 'n', refs: [] })), references: [] };
    const out = normaliseSection(many, 'mr-close', 'mortality');
    expect(out.slides).toHaveLength(2);
    expect(out.slides[0].points).toHaveLength(8);
    expect(normaliseSection(many, 'vte-results', 'vte').slides[0].points).toHaveLength(5);
  });

  it('the plan given to Claude is the deck being written', () => {
    expect(sectionRequest({ topic: 'x', sectionId: 'vte-gaps', deck: 'vte', caseText: 'n' })).toContain('>> Gaps and their causes');
    expect(sectionRequest({ topic: 'x', sectionId: 'vte-gaps', deck: 'vte', caseText: 'n' })).not.toContain('Pathophysiology');
  });
});
