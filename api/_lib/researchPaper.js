// Research paper writing — references from PubMed and the instructions Claude
// writes each section under.
//
// The references are real: they come from PubMed (NCBI E-utilities), and the
// writer may cite only those, by number. Claude never supplies a reference of
// its own, and every number in the text must come from the analyses the app
// computed — the prompts forbid anything else and the client checks it.

const EUTILS = 'https://eutils.ncbi.nlm.nih.gov/entrez/eutils';
const TOOL = 'unth-plastic-surgery-research';

const decode = (s) => String(s || '')
  .replace(/<[^>]+>/g, '')
  .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'")
  .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
  .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)))
  .replace(/&amp;/g, '&')
  .replace(/\s+/g, ' ').trim();
const first = (xml, tag) => { const m = new RegExp(`<${tag}\\b[^>]*>([\\s\\S]*?)</${tag}>`).exec(xml); return m ? decode(m[1]) : ''; };
const all = (xml, tag) => [...xml.matchAll(new RegExp(`<${tag}\\b[^>]*>([\\s\\S]*?)</${tag}>`, 'g'))].map((m) => m[1]);

/** PubMed efetch XML → references. */
export function parsePubMedXml(xml) {
  return all(xml, 'PubmedArticle').map((a) => {
    const art = all(a, 'Article')[0] || '';
    const journal = all(art, 'Journal')[0] || '';
    const issue = all(journal, 'JournalIssue')[0] || '';
    const pub = all(issue, 'PubDate')[0] || '';
    const year = first(pub, 'Year') || (first(pub, 'MedlineDate').match(/\d{4}/) || [''])[0];
    const authors = all(art, 'Author').map((au) => {
      const last = first(au, 'LastName'); const ini = first(au, 'Initials'); const coll = first(au, 'CollectiveName');
      return coll || [last, ini].filter(Boolean).join(' ');
    }).filter(Boolean);
    const doiM = /<ArticleId IdType="doi">([^<]+)<\/ArticleId>/.exec(a) || /<ELocationID EIdType="doi"[^>]*>([^<]+)<\/ELocationID>/.exec(a);
    return {
      pmid: first(a, 'PMID'),
      title: first(art, 'ArticleTitle').replace(/\.$/, ''),
      authors,
      journal: first(journal, 'ISOAbbreviation') || first(journal, 'Title'),
      year,
      volume: first(issue, 'Volume'),
      issue: first(issue, 'Issue'),
      pages: first(art, 'MedlinePgn'),
      doi: doiM ? decode(doiM[1]) : '',
      abstract: all(art, 'AbstractText').map(decode).join(' ').slice(0, 1500),
    };
  }).filter((r) => r.pmid && r.title);
}

/** Vancouver style, as most surgical journals (and the WACS journal) ask. */
export function vancouver(r) {
  const au = r.authors || [];
  const names = au.length > 6 ? `${au.slice(0, 6).join(', ')}, et al` : au.join(', ');
  const vol = r.volume ? `;${r.volume}${r.issue ? `(${r.issue})` : ''}` : '';
  const pages = r.pages ? `:${r.pages}` : '';
  const doi = r.doi ? ` doi:${r.doi}` : '';
  return `${names ? `${names}. ` : ''}${r.title}. ${r.journal}. ${r.year}${vol}${pages}.${doi}`.replace(/\.\./g, '.');
}

const STOP = new Set(['a', 'an', 'and', 'the', 'of', 'in', 'on', 'for', 'to', 'with', 'at', 'by', 'from', 'among', 'its', 'their']);
/**
 * Plain words → every word in the title or abstract. Plain words alone match
 * anywhere (author affiliations, the country lists of global-burden papers),
 * which buried the relevant articles. PubMed syntax typed by the user is kept.
 */
export function pubmedQuery(term) {
  const t = String(term || '').trim();
  if (/\[|\]|\b(AND|OR|NOT)\b|"/.test(t)) return t;
  const words = t.split(/\s+/).map((w) => w.replace(/[^\p{L}\p{N}'*-]/gu, '')).filter((w) => w && !STOP.has(w.toLowerCase()));
  // [tiab] does no stemming: "consultations" would miss "consultation", so
  // longer words are searched as stem + wildcard.
  const stem = (w) => (w.length > 5 && !w.endsWith('*') ? `${w.replace(/(ies|es|s)$/i, (m) => (m.toLowerCase() === 'ies' ? 'y' : ''))}*` : w);
  return words.map((w) => `${stem(w)}[tiab]`).join(' AND ');
}

async function esearch(q, n, fetchImpl) {
  const s = await fetchImpl(`${EUTILS}/esearch.fcgi?db=pubmed&retmode=json&sort=relevance&retmax=${n}&tool=${TOOL}&term=${encodeURIComponent(q)}`);
  if (!s.ok) throw new Error(`PubMed search failed (${s.status})`);
  return (await s.json())?.esearchresult?.idlist || [];
}

/** Search PubMed and return full references (title, authors, journal, abstract). */
export async function searchPubMed(term, max = 15, fetchImpl = fetch) {
  const q = pubmedQuery(term).slice(0, 400);
  if (!q) return [];
  const n = Math.min(30, Math.max(1, Number(max) || 15));
  let ids = await esearch(q, n, fetchImpl);
  // Too strict? Drop one word at a time (still title/abstract), keeping the
  // full match first. A loose free-text search is not used: it lets in the
  // global-burden papers whose country lists mention every country.
  const parts = q.split(' AND ');
  if (ids.length < 3 && parts.length > 2) {
    // From the front: the last words are usually the place and the population.
    for (let drop = 0; drop < parts.length && ids.length < n; drop++) {
      const more = await esearch(parts.filter((_, i) => i !== drop).join(' AND '), n, fetchImpl);
      ids = [...ids, ...more.filter((id) => !ids.includes(id))].slice(0, n);
      if (ids.length >= Math.min(n, 8)) break;
    }
  }
  if (!ids.length) return [];
  const f = await fetchImpl(`${EUTILS}/efetch.fcgi?db=pubmed&retmode=xml&tool=${TOOL}&id=${ids.join(',')}`);
  if (!f.ok) throw new Error(`PubMed fetch failed (${f.status})`);
  const refs = parsePubMedXml(await f.text());
  const order = new Map(ids.map((id, i) => [id, i]));
  return refs.sort((a, b) => (order.get(a.pmid) ?? 99) - (order.get(b.pmid) ?? 99));
}

// ── Writing ─────────────────────────────────────────────────────────────────
export const PAPER_PROMPT_VERSION = 'research-paper-2026-12-07';

export const SECTIONS = {
  introduction: { label: 'Introduction', words: '450–650', cites: true },
  methods: { label: 'Patients and methods', words: '450–700', cites: false },
  results: { label: 'Results', words: '450–800', cites: false },
  discussion: { label: 'Discussion', words: '900–1300', cites: true },
  conclusion: { label: 'Conclusion', words: '100–180', cites: false },
  abstract: { label: 'Abstract', words: '250–300 in total', cites: false },
  title: { label: 'Title and keywords', words: '', cites: false },
};

export const PAPER_SYSTEM_PROMPT = `You are a senior academic plastic surgeon and clinical epidemiologist in West Africa, writing an original research article for a peer-reviewed surgical journal (for example the Nigerian Journal of Plastic Surgery, the West African Journal of Medicine, the Nigerian Journal of Clinical Practice, Burns, or the Journal of Plastic, Reconstructive & Aesthetic Surgery). You write one section at a time.

Absolute rules:
1. Every number you state must appear in the RESULTS DATA supplied. Never invent, round differently, extrapolate or "estimate" a figure. Quote statistics as given (test, statistic, degrees of freedom, p value, effect size, 95% CI). If something was not analysed, do not report it.
2. Cite only the numbered REFERENCES supplied, in square brackets, e.g. [3] or [2,5]. Never cite anything else, never invent authors, studies, journals or years, and never attribute a finding to a reference unless its title or abstract supports it. If no supplied reference supports a statement, write it without a citation or leave it out.
3. Distinguish association from causation. This is an observational study of consult records; say so where it matters.
4. Set the work in its context: a tertiary plastic surgery service in south-east Nigeria (the University of Nigeria Teaching Hospital, Ituku-Ozalla, Enugu) serving the West African sub-region — late presentation, out-of-pocket payment, resource constraints, and the local spectrum of disease (burns, chronic wounds, trauma, infections, Buruli ulcer and noma where relevant).
5. Write formal academic British English, past tense for methods and results, in continuous prose with no bullet points. Do not use headings inside the section except where asked. Do not mention artificial intelligence or this app.
6. Patients are never identified; refer to them only in aggregate.

Return JSON only: {"text": "<the section>"} — paragraphs separated by a blank line. For the abstract return {"text": "Background: …\\n\\nMethods: …\\n\\nResults: …\\n\\nConclusion: …"}. For the title return {"title": "…", "running_title": "… (≤ 50 characters)", "keywords": ["5–7 MeSH-style keywords"]}.`;

/** The message that asks for one section. */
export function sectionRequest(section, ctx) {
  const s = SECTIONS[section];
  if (!s) throw new Error('Unknown section');
  const refs = (ctx.references || []).map((r, i) =>
    `[${i + 1}] ${vancouver(r)}${r.abstract ? `\n    Abstract: ${String(r.abstract).slice(0, 700)}` : ''}`).join('\n');
  const parts = [
    `SECTION TO WRITE: ${s.label}${s.words ? ` (${s.words} words)` : ''}.`,
    `WORKING TITLE: ${ctx.title || '(not yet set)'}`,
    `RESEARCH QUESTION / AIM: ${ctx.aim || '(not stated)'}`,
    `STUDY DESIGN: ${ctx.design || 'Retrospective cross-sectional review of inter-departmental consultations received by the Plastic Surgery unit, recorded prospectively in the unit\'s electronic consult register.'}`,
    `SETTING AND PERIOD: ${ctx.setting || 'Plastic Surgery unit, University of Nigeria Teaching Hospital, Ituku-Ozalla, Enugu, Nigeria'}; ${ctx.period || ''}`,
    `ETHICS: ${ctx.ethics || 'Ethics approval reference not yet recorded — write "[ethics committee approval reference]" as a placeholder.'}`,
    `STATISTICAL METHODS USED: ${ctx.statMethods || 'Descriptive statistics.'}`,
    '',
    'RESULTS DATA (the only numbers you may use):',
    ctx.results || '(none)',
  ];
  if (s.cites) parts.push('', 'REFERENCES (the only sources you may cite):', refs || '(none — write without citations)');
  if (['abstract', 'title', 'conclusion', 'discussion'].includes(section) && ctx.sections) {
    parts.push('', 'SECTIONS ALREADY WRITTEN (stay consistent with them):');
    for (const [k, v] of Object.entries(ctx.sections)) if (v && k !== section) parts.push(`--- ${SECTIONS[k]?.label || k} ---\n${String(v).slice(0, 3500)}`);
  }
  if (section === 'methods') parts.push('', 'Describe: design, setting, study population and inclusion/exclusion, the variables and how the diagnostic category was assigned (keyword classification of the referral text, checked by the authors), outcome definitions, statistical analysis (name each test used, the significance level of 0.05, two-sided), and ethics. Do not report results.');
  if (section === 'results') parts.push('', 'Report the findings in a logical order (participants, then the main analyses), referring to the tables as Table 1, Table 2… in the order the results data list them. No interpretation, no citations.');
  if (section === 'discussion') parts.push('', 'Structure: principal findings; comparison with the supplied literature (agreement and disagreement, with reasons in the sub-regional context); implications for practice and service planning; strengths and limitations (retrospective design, single centre, classification from referral text, missing data); future research. No new results.');
  return parts.join('\n');
}

/** Numbers in the text that are not in the results data — for the author to check. */
export function unsupportedNumbers(text, results) {
  const allowed = new Set((String(results || '').match(/\d+(?:\.\d+)?/g) || []).map((n) => String(Number(n))));
  const found = String(text || '').match(/(?<![\[\d,])\d+(?:\.\d+)?(?![\d\]])/g) || [];
  // Years, small counting words written as digits (1–10) and citation numbers are not flagged.
  return [...new Set(found.filter((n) => {
    const v = Number(n);
    if (allowed.has(String(v))) return false;
    if (Number.isInteger(v) && v >= 1900 && v <= 2100) return false;
    if (Number.isInteger(v) && v <= 10) return false;
    return true;
  }))];
}

export const TOPICS_PROMPT = `You are a senior academic plastic surgeon and research supervisor in West Africa, helping residents choose publishable research from their unit's consult register. You are given a profile of the de-identified dataset (variables, counts, completeness) and the app's own candidate analyses.

Suggest 10 research topics that this dataset can actually answer (do not suggest anything needing data it does not contain). For each give: a publishable title; the study type; the research question; the primary outcome variable and the explanatory variables, by their exact variable keys; the statistical analysis; why it matters in the West African sub-region; a target journal; and feasibility (high / moderate / low) given the numbers. Prefer topics suited to a WACS/NPMCN dissertation or a journal article.

Return JSON only: {"topics": [{"title": "", "design": "", "question": "", "outcome": "", "explanatory": [""], "analysis": "", "rationale": "", "journal": "", "feasibility": "high|moderate|low"}]}`;
