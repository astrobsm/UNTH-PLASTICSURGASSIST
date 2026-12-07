/**
 * Consults as research data: classification of the referral text, the derived
 * variables, de-identification, and the paper-writing helpers (PubMed parsing,
 * Vancouver references, the unsupported-number check). Synthetic consults.
 */
import { describe, it, expect } from 'vitest';
// @ts-ignore plain JS server modules
import { classifyConsult, normaliseDepartment, watParts, ageGroup, consultToRow, VARIABLES, CATEGORIES } from '../../api/_lib/consultResearch.js';
// @ts-ignore
import { parsePubMedXml, vancouver, unsupportedNumbers, sectionRequest, searchPubMed, pubmedQuery } from '../../api/_lib/researchPaper.js';

describe('classifying the referral', () => {
  const cases: Array<[string, string]> = [
    ['30% TBSA flame burns to trunk and limbs', 'burns'],
    ['Diabetic foot ulcer with wet gangrene of the right foot', 'diabetic_foot'],
    ['Fournier gangrene', 'necrotising_sti'],
    ['Necrotizing fasciitis of the left leg', 'necrotising_sti'],
    ['HbSS with chronic leg ulcer', 'sickle_cell_ulcer'],
    ['Sacral pressure sore grade 4 in a paraplegic', 'pressure_injury'],
    ['Post-injection gluteal abscess', 'extravasation'],
    ['Wound dehiscence after laparotomy', 'surgical_complication'],
    ['Flexor tendon injury, right index finger', 'hand'],
    ['Degloving injury of the leg from road traffic crash', 'trauma'],
    ['Cellulitis of the left forearm', 'infection'],
    ['Post-burn contracture of the neck', 'keloid_scar'],
    ['Recurrent ear lobe keloid', 'keloid_scar'],
    ['Fungating mass on the scalp, ?SCC', 'tumour'],
    ['Bilateral cleft lip', 'congenital'],
    ['Snake bite with necrosis of the foot', 'snakebite'],
    ['Buruli ulcer of the arm', 'buruli_noma'],
    ['Something unusual', 'other'],
  ];
  it.each(cases)('%s → %s', (text, key) => {
    expect(classifyConsult(text).primary).toBe(key);
  });
  it('keeps every category mentioned', () => {
    expect(classifyConsult('Burns to the hand with infected wound').all).toEqual(['burns', 'hand', 'infection']);
  });
  it('every category has a label and a pattern', () => {
    for (const c of CATEGORIES) expect(c.label && c.re instanceof RegExp, c.key).toBeTruthy();
  });
});

describe('referring department', () => {
  it.each([
    ['A&E', 'Accident & Emergency'], ['Orthopaedic surgery', 'Orthopaedics'], ['General Surgery', 'General surgery'],
    ['Internal Medicine (Endocrinology)', 'Internal medicine'], ['Family Medicine', 'Family medicine'], ['Paediatrics', 'Paediatrics'],
    ['O&G', 'Obstetrics & Gynaecology'], ['ICU', 'Intensive care'], ['', 'Not recorded'], ['Physiotherapy', 'Other'],
  ])('%s → %s', (t, d) => expect(normaliseDepartment(t)).toBe(d));
});

describe('time in West Africa Time', () => {
  it('23:30 UTC on Friday is Saturday 00:30 WAT — weekend, out of hours', () => {
    expect(watParts('2026-12-11T23:30:00Z')).toMatchObject({ weekday: 'Saturday', weekend: true, hour: 0, outOfHours: true, date: '2026-12-12' });
  });
  it('Tuesday 10:00 WAT is working hours', () => {
    expect(watParts('2026-12-08T09:00:00Z')).toMatchObject({ outOfHours: false, weekend: false, season: 'Dry (Nov–Mar)', quarter: '2026-Q4' });
  });
  it('age groups', () => {
    expect([0, 3, 12, 25, 45, 70, null].map(ageGroup)).toEqual(['<1', '1–4', '5–17', '18–39', '40–59', '60+', null]);
  });
});

describe('one consult as a research row', () => {
  const consult = {
    id: 1, consult_ref: 'CR-1', patient_name: 'Adaeze Okonkwo', hospital_number: 'UN/123', referring_phone: '08030000000',
    age: 52, sex: 'F', referring_department: 'Internal Medicine', referring_unit: 'Endocrinology', referring_hospital: 'UNTH',
    primary_diagnosis: 'Diabetic foot ulcer, Adaeze has wet gangrene', indication: 'Debridement', urgency: 'urgent', source: 'public_form',
    created_at: '2026-11-02T18:00:00Z', acknowledged_at: '2026-11-02T19:00:00Z', reviewed_at: '2026-11-03T06:00:00Z', status: 'closed', closed_at: '2026-11-10T18:00:00Z',
  };
  const row = consultToRow(consult, {
    admission: { admission_date: '2026-11-02T20:00:00Z', discharge_date: '2026-11-20T10:00:00Z', status: 'discharged' },
    discharge: { discharge_type: 'normal' },
    surgeries: [{ scheduled_date: '2026-11-05T08:00:00Z', status: 'completed', procedure_type: 'Debridement' }, { scheduled_date: '2026-11-09', status: 'cancelled' }],
  }, 4);

  it('carries no identifiers', () => {
    const flat = JSON.stringify(row);
    expect(flat).not.toMatch(/Okonkwo|UN\/123|0803/);
    expect(row.diagnosis_text).not.toMatch(/Adaeze/);
    expect(row.study_id).toBe('C0005');
  });
  it('derives the variables', () => {
    expect(row).toMatchObject({
      age: 52, age_group: '40–59', sex: 'Female', referring_department: 'Internal medicine', external_referral: false,
      urgency: 'urgent', category: 'diabetic_foot', out_of_hours: true, weekday: 'Monday',
      hours_to_acknowledge: 1, hours_to_review: 12, reviewed_within_24h: true, hours_to_close: 192, completed: true,
      admitted_under_unit: true, length_of_stay_days: 18, surgery_performed: true, procedures_count: 1, days_to_surgery: 3,
      outcome: 'Discharged home', died: false,
    });
  });
  it('a consult nobody has reviewed counts as not reviewed within 24 hours', () => {
    const r = consultToRow({ ...consult, reviewed_at: null, status: 'received' }, {}, 0);
    expect(r).toMatchObject({ reviewed: false, reviewed_within_24h: false, admitted_under_unit: false, outcome: null, died: null });
  });
  it('every variable listed exists on the row', () => {
    for (const v of VARIABLES) expect(row, v.key).toHaveProperty(v.key);
  });
});

const XML = `<?xml version="1.0"?><PubmedArticleSet><PubmedArticle><MedlineCitation><PMID Version="1">31234567</PMID><Article><Journal><JournalIssue><Volume>45</Volume><Issue>3</Issue><PubDate><Year>2019</Year></PubDate></JournalIssue><Title>Burns</Title><ISOAbbreviation>Burns</ISOAbbreviation></Journal><ArticleTitle>Pattern of burn injuries in Enugu &amp; its environs.</ArticleTitle><Pagination><MedlinePgn>612-618</MedlinePgn></Pagination><Abstract><AbstractText Label="BACKGROUND">Burns are common.</AbstractText><AbstractText>Flame was the leading cause.</AbstractText></Abstract><AuthorList><Author><LastName>Okoro</LastName><Initials>AB</Initials></Author><Author><LastName>Eze</LastName><Initials>C</Initials></Author></AuthorList></Article></MedlineCitation><PubmedData><ArticleIdList><ArticleId IdType="doi">10.1016/j.burns.2019.01.001</ArticleId></ArticleIdList></PubmedData></PubmedArticle></PubmedArticleSet>`;

describe('references', () => {
  const [r] = parsePubMedXml(XML);
  it('reads PubMed records', () => {
    expect(r).toMatchObject({ pmid: '31234567', title: 'Pattern of burn injuries in Enugu & its environs', journal: 'Burns', year: '2019', volume: '45', issue: '3', pages: '612-618', doi: '10.1016/j.burns.2019.01.001' });
    expect(r.authors).toEqual(['Okoro AB', 'Eze C']);
    expect(r.abstract).toBe('Burns are common. Flame was the leading cause.');
  });
  it('formats Vancouver references, with et al after six authors', () => {
    expect(vancouver(r)).toBe('Okoro AB, Eze C. Pattern of burn injuries in Enugu & its environs. Burns. 2019;45(3):612-618. doi:10.1016/j.burns.2019.01.001');
    const many = vancouver({ ...r, authors: ['A A', 'B B', 'C C', 'D D', 'E E', 'F F', 'G G'] });
    expect(many.startsWith('A A, B B, C C, D D, E E, F F, et al. ')).toBe(true);
  });
  it('plain words are searched in title and abstract; PubMed syntax is kept', () => {
    expect(pubmedQuery('burns in children of Nigeria')).toBe('burns[tiab] AND children*[tiab] AND Nigeria*[tiab]');
    expect(pubmedQuery('plastic surgery consultations')).toBe('plastic*[tiab] AND surgery*[tiab] AND consultation*[tiab]');
    expect(pubmedQuery('injuries')).toBe('injury*[tiab]');
    expect(pubmedQuery('"diabetic foot" AND Nigeria[ad]')).toBe('"diabetic foot" AND Nigeria[ad]');
  });
  it('searches then fetches, in relevance order', async () => {
    const urls: string[] = [];
    const fake = async (u: string) => {
      urls.push(u);
      if (u.includes('esearch.fcgi')) return { ok: true, json: async () => ({ esearchresult: { idlist: ['31234567'] } }) } as any;
      return { ok: true, text: async () => XML } as any;
    };
    const refs = await searchPubMed('burns Nigeria', 5, fake);
    expect(refs).toHaveLength(1);
    expect(decodeURIComponent(urls[0])).toContain('term=burns[tiab] AND Nigeria*[tiab]');
    expect(urls.find((u) => u.includes('efetch'))).toContain('id=31234567');
  });
});

describe('writing', () => {
  it('flags numbers that are not in the results', () => {
    const results = 'n = 214; burns 61 (28.5%); chi2(4) = 12.31, p = .015';
    expect(unsupportedNumbers('Of 214 consults, 61 (28.5%) were burns [3]; p = .015 in 2024.', results)).toEqual([]);
    expect(unsupportedNumbers('Of 220 consults, 45.2% were burns.', results)).toEqual(['220', '45.2']);
  });
  it('the discussion request carries the references and the earlier sections', () => {
    const msg = sectionRequest('discussion', { title: 'T', results: 'n = 10', references: [{ authors: ['Okoro AB'], title: 'X', journal: 'Burns', year: '2019' }], sections: { results: 'We found…' } });
    expect(msg).toContain('[1] Okoro AB. X. Burns. 2019.');
    expect(msg).toContain('We found…');
    expect(msg).toContain('RESULTS DATA (the only numbers you may use)');
  });
  it('the methods request does not send references', () => {
    expect(sectionRequest('methods', { references: [{ title: 'X', journal: 'J', year: '2020', authors: [] }] })).not.toContain('REFERENCES');
  });
});
