/**
 * Research & Analytics — the consult register as research data.
 *
 *   Consult review  the analyses a supervisor would run first, ready-made
 *   Analyse         choose variables and a test (or let the app choose), SPSS-style output
 *   Data            variable view, data view, de-identified CSV
 *   Topics          research topics the data can answer (from the data; more from Claude)
 *   Paper           a full article — IMRaD, tables from the analyses, real PubMed
 *                   references — exported to Word and PDF
 *
 * The data are de-identified on the server. Only aggregate results and the
 * chosen references are sent to Claude, and only when the unit allows it.
 */
import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  FlaskConical, BarChart3, Table2, Lightbulb, FileText, Play, Download, Search, Loader2, Trash2, ArrowUp, ArrowDown,
  AlertTriangle, ShieldCheck, Sparkles, RefreshCw,
} from 'lucide-react';
import toast from 'react-hot-toast';
import { researchService, type Dataset } from '../services/researchService';
import { runAnalysis, TEST_LABEL, levels, type AnalysisResult, type AnalysisSpec, type TestId, type Variable } from '../research/analysis';
import { runReview, headline, suggestTopics, dataProfile, type TopicSuggestion } from '../research/consultReview';
import {
  emptyPaper, resultsDigest, statisticalMethods, paperToDocx, paperToPdf, outputToDocx, outputToPdf, download, toCsv, vancouver,
  SECTION_ORDER, SECTION_LABEL, type Paper, type Reference, type SectionKey,
} from '../research/paper';
import { ResultView } from '../components/research/ResultView';

type Tab = 'review' | 'analyse' | 'data' | 'topics' | 'paper';
const PAPER_KEY = 'research_paper_draft_v1';
const slug = (s: string) => (s || 'paper').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60) || 'paper';

export default function ResearchAnalyticsPage() {
  const [tab, setTab] = useState<Tab>('review');
  const [data, setData] = useState<Dataset | null>(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const [paper, setPaper] = useState<Paper>(() => {
    try { return { ...emptyPaper(), ...JSON.parse(localStorage.getItem(PAPER_KEY) || '{}') }; } catch { return emptyPaper(); }
  });
  useEffect(() => { localStorage.setItem(PAPER_KEY, JSON.stringify(paper)); }, [paper]);

  const load = useCallback(async () => {
    setLoading(true); setError('');
    try { setData(await researchService.dataset()); }
    catch (e: any) { setError(e?.message || 'Could not load the research data.'); }
    finally { setLoading(false); }
  }, []);
  useEffect(() => { load(); }, [load]);

  const variables = data?.variables || [];
  const rows = data?.rows || [];
  const addToPaper = (r: AnalysisResult) => setPaper((p) => (p.analyses.some((a) => a.id === r.id) ? p : { ...p, analyses: [...p.analyses, r] }));
  const inPaper = (r: AnalysisResult) => paper.analyses.some((a) => a.id === r.id);

  const TABS: [Tab, string, typeof FlaskConical][] = [
    ['review', 'Consult review', BarChart3], ['analyse', 'Analyse', FlaskConical], ['data', 'Data', Table2],
    ['topics', 'Suggested topics', Lightbulb], ['paper', `Paper${paper.analyses.length ? ` (${paper.analyses.length})` : ''}`, FileText],
  ];

  return (
    <div className="mx-auto max-w-6xl space-y-4 p-4 sm:p-6">
      <header className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="page-title flex items-center gap-2"><FlaskConical className="h-7 w-7 text-indigo-700" /> Research &amp; Analytics</h1>
          <p className="text-sm text-gray-600">
            The consult register as research data{data ? ` — ${data.meta.n} consults${data.meta.from ? `, ${data.meta.from} to ${data.meta.to}` : ''}` : ''}.
          </p>
        </div>
        <button type="button" onClick={load} className="inline-flex items-center gap-1.5 rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-700">
          <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} /> Refresh data
        </button>
      </header>

      {data && (
        <p className="flex items-start gap-2 rounded-lg border border-green-200 bg-green-50 p-2 text-xs text-green-900">
          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0" />
          De-identified: no names, phone numbers or hospital numbers; each consult has a study number. Your access is recorded.
          {data.meta.ethics_reference ? ` Ethics approval: ${data.meta.ethics_reference}.` : ' No ethics approval reference is recorded yet (Clinical Governance, D7) — obtain approval before publishing.'}
        </p>
      )}

      <nav className="flex flex-wrap gap-1 border-b">
        {TABS.map(([k, label, Icon]) => (
          <button key={k} type="button" onClick={() => setTab(k)}
            className={`-mb-px inline-flex items-center gap-1.5 border-b-2 px-3 py-2 text-sm font-medium ${tab === k ? 'border-indigo-600 text-indigo-700' : 'border-transparent text-gray-600 hover:text-gray-900'}`}>
            <Icon className="h-4 w-4" /> {label}
          </button>
        ))}
      </nav>

      {error && <p className="rounded bg-red-50 p-3 text-sm text-red-700">{error}</p>}
      {loading && !data && <p className="flex items-center gap-2 text-sm text-gray-500"><Loader2 className="h-4 w-4 animate-spin" /> Loading the consult register…</p>}

      {data && tab === 'review' && <ReviewTab rows={rows} variables={variables} onAdd={addToPaper} inPaper={inPaper} />}
      {data && tab === 'analyse' && <AnalyseTab rows={rows} variables={variables} onAdd={addToPaper} inPaper={inPaper} />}
      {data && tab === 'data' && <DataTab data={data} />}
      {data && tab === 'topics' && <TopicsTab rows={rows} variables={variables} onUse={(t) => {
        const specs: AnalysisSpec[] = [{ test: 'frequencies', outcome: t.outcome, title: undefined }, ...t.explanatory.filter((x) => x !== t.outcome).map((x) => ({ test: 'auto' as TestId, outcome: t.outcome, factors: [x] }))];
        const ok: AnalysisResult[] = [];
        for (const s of specs) { try { ok.push(runAnalysis(s, rows, variables)); } catch { /* skipped */ } }
        setPaper((p) => ({ ...p, title: t.title, aim: t.question, design: t.design, analyses: [...p.analyses, ...ok.filter((r) => !p.analyses.some((a) => a.title === r.title))] }));
        toast.success(`Topic set; ${ok.length} analyses added to the paper`);
        setTab('paper');
      }} />}
      {data && tab === 'paper' && <PaperTab paper={paper} setPaper={setPaper} data={data} />}
    </div>
  );
}

// ── Consult review ──────────────────────────────────────────────────────────
function ReviewTab({ rows, variables, onAdd, inPaper }: { rows: any[]; variables: Variable[]; onAdd: (r: AnalysisResult) => void; inPaper: (r: AnalysisResult) => boolean }) {
  const review = useMemo(() => runReview(rows, variables), [rows, variables]);
  const h = useMemo(() => headline(rows), [rows]);
  const [open, setOpen] = useState<string | null>(null);
  const all = review.flatMap((s) => s.outcomes.map((o) => o.result).filter(Boolean)) as AnalysisResult[];
  const tile = (label: string, value: string) => (
    <div className="rounded-lg border bg-white p-3"><p className="text-xs text-gray-500">{label}</p><p className="text-lg font-semibold text-gray-900">{value}</p></div>
  );
  if (!rows.length) return <p className="rounded-lg border bg-white p-4 text-sm text-gray-600">No consults recorded yet.</p>;
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {tile('Consults', String(h.n))}
        {tile('Median hours to review', h.medianHoursToReview == null ? '—' : h.medianHoursToReview.toFixed(1))}
        {tile('Reviewed within 24 h', h.reviewedWithin24h == null ? '—' : `${h.reviewedWithin24h}%`)}
        {tile('Out of hours', h.outOfHours == null ? '—' : `${h.outOfHours}%`)}
        {tile('Led to surgery', h.surgery == null ? '—' : `${h.surgery}%`)}
        {tile('Commonest condition', h.topCategory ? `${h.topCategory[0]} (${h.topCategory[1]})` : '—')}
        {tile('Commonest referrer', h.topDepartment ? `${h.topDepartment[0]} (${h.topDepartment[1]})` : '—')}
      </div>
      <div className="flex flex-wrap gap-2">
        <button type="button" onClick={async () => download(await outputToDocx(all, 'Consult review — statistical output'), 'consult-review.docx')} className="btn btn-secondary inline-flex items-center gap-1.5 text-sm"><Download className="h-4 w-4" /> Word</button>
        <button type="button" onClick={async () => download(await outputToPdf(all, 'Consult review — statistical output'), 'consult-review.pdf')} className="btn btn-secondary inline-flex items-center gap-1.5 text-sm"><Download className="h-4 w-4" /> PDF</button>
      </div>
      {review.map((sec) => (
        <section key={sec.title} className="space-y-2">
          <h2 className="font-semibold text-gray-900">{sec.title}</h2>
          {sec.outcomes.map((o) => (
            <div key={o.question} className="rounded-lg border bg-white">
              <button type="button" onClick={() => setOpen(open === o.question ? null : o.question)} className="flex w-full items-start justify-between gap-2 p-3 text-left">
                <span>
                  <span className="block text-sm font-medium text-gray-900">{o.question}</span>
                  <span className="block text-xs text-gray-600">{o.result ? o.result.text : o.error}</span>
                </span>
                <span className="shrink-0 text-xs text-indigo-700">{o.result ? (open === o.question ? 'Hide' : 'Tables') : ''}</span>
              </button>
              {open === o.question && o.result && <div className="border-t p-3"><ResultView result={o.result} onAdd={() => onAdd(o.result!)} added={inPaper(o.result)} /></div>}
            </div>
          ))}
        </section>
      ))}
    </div>
  );
}

// ── Analyse ─────────────────────────────────────────────────────────────────
const MULTI: TestId[] = ['linear_regression', 'logistic_regression'];
function VarSelect({ label, value, onChange, variables, types, allowNone }: { label: string; value: string; onChange: (v: string) => void; variables: Variable[]; types?: string[]; allowNone?: boolean }) {
  const vs = variables.filter((v) => !['id', 'text', 'date'].includes(v.type) && (!types || types.includes(v.type)));
  const groups = [...new Set(vs.map((v) => v.group))];
  return (
    <label className="block text-sm">
      <span className="mb-1 block text-xs font-medium text-gray-700">{label}</span>
      <select className="input w-full" value={value} onChange={(e) => onChange(e.target.value)} aria-label={label}>
        {allowNone && <option value="">— none —</option>}
        {groups.map((g) => <optgroup key={g} label={g}>{vs.filter((v) => v.group === g).map((v) => <option key={v.key} value={v.key}>{v.label}</option>)}</optgroup>)}
      </select>
    </label>
  );
}

function AnalyseTab({ rows, variables, onAdd, inPaper }: { rows: any[]; variables: Variable[]; onAdd: (r: AnalysisResult) => void; inPaper: (r: AnalysisResult) => boolean }) {
  const [test, setTest] = useState<TestId>('auto');
  const [outcome, setOutcome] = useState('category_label');
  const [factor, setFactor] = useState('');
  const [factors, setFactors] = useState<string[]>([]);
  const [event, setEvent] = useState('');
  const [fKey, setFKey] = useState('');
  const [fVals, setFVals] = useState<string[]>([]);
  const [results, setResults] = useState<AnalysisResult[]>([]);
  const [err, setErr] = useState('');
  const multi = MULTI.includes(test);
  const fVar = variables.find((v) => v.key === fKey);
  const fLevels = useMemo(() => (fVar && fVar.type !== 'continuous' ? levels(rows, fVar) : []), [rows, fVar]);

  const run = () => {
    setErr('');
    const spec: AnalysisSpec = {
      test, outcome,
      factors: multi ? factors : factor ? [factor] : [],
      event: test === 'kaplan_meier' ? event : undefined,
      filters: fKey && fVals.length ? [{ key: fKey, values: fVals }] : [],
    };
    try { setResults((rs) => [runAnalysis(spec, rows, variables), ...rs]); }
    catch (e: any) { setErr(e?.message || 'Could not run this analysis.'); }
  };

  return (
    <div className="grid gap-4 lg:grid-cols-[320px_1fr]">
      <div className="space-y-3 rounded-lg border bg-white p-3 lg:self-start">
        <label className="block text-sm">
          <span className="mb-1 block text-xs font-medium text-gray-700">Test</span>
          <select className="input w-full" value={test} onChange={(e) => setTest(e.target.value as TestId)} aria-label="Test">
            {(Object.keys(TEST_LABEL) as TestId[]).map((t) => <option key={t} value={t}>{TEST_LABEL[t]}</option>)}
          </select>
        </label>
        <VarSelect label={test === 'kaplan_meier' ? 'Time variable' : multi ? 'Outcome (dependent)' : 'Variable / outcome'} value={outcome} onChange={setOutcome} variables={variables}
          types={test === 'logistic_regression' ? ['binary'] : ['linear_regression', 'kaplan_meier', 'independent_t', 'mann_whitney', 'anova', 'kruskal', 'pearson', 'spearman', 'descriptives'].includes(test) ? ['continuous'] : undefined} />
        {test === 'kaplan_meier' && <VarSelect label="Event (yes/no)" value={event} onChange={setEvent} variables={variables} types={['binary']} allowNone />}
        {!multi && !['descriptives', 'frequencies'].includes(test) && (
          <VarSelect label={['pearson', 'spearman'].includes(test) ? 'Second variable' : 'Grouping variable (optional for auto)'} value={factor} onChange={setFactor} variables={variables.filter((v) => v.key !== outcome)} allowNone />
        )}
        {multi && (
          <fieldset className="text-sm">
            <legend className="mb-1 text-xs font-medium text-gray-700">Explanatory variables</legend>
            <div className="max-h-56 space-y-0.5 overflow-y-auto rounded border p-2">
              {variables.filter((v) => ['continuous', 'categorical', 'binary'].includes(v.type) && v.key !== outcome && !['month', 'quarter', 'referral_date', 'status', 'outcome', 'procedure_type'].includes(v.key)).map((v) => (
                <label key={v.key} className="flex items-center gap-2 text-xs">
                  <input type="checkbox" checked={factors.includes(v.key)} onChange={(e) => setFactors((fs) => (e.target.checked ? [...fs, v.key] : fs.filter((x) => x !== v.key)))} /> {v.label}
                </label>
              ))}
            </div>
          </fieldset>
        )}
        <details className="text-sm">
          <summary className="cursor-pointer text-xs font-medium text-gray-700">Select cases (filter)</summary>
          <div className="mt-2 space-y-2">
            <VarSelect label="Only where" value={fKey} onChange={(v) => { setFKey(v); setFVals([]); }} variables={variables.filter((v) => v.type !== 'continuous')} allowNone />
            {fLevels.length > 0 && (
              <div className="max-h-40 space-y-0.5 overflow-y-auto rounded border p-2">
                {fLevels.map((l) => (
                  <label key={l} className="flex items-center gap-2 text-xs">
                    <input type="checkbox" checked={fVals.includes(l)} onChange={(e) => setFVals((vs) => (e.target.checked ? [...vs, l] : vs.filter((x) => x !== l)))} /> {l}
                  </label>
                ))}
              </div>
            )}
          </div>
        </details>
        <button type="button" onClick={run} className="btn btn-primary inline-flex w-full items-center justify-center gap-1.5"><Play className="h-4 w-4" /> Run analysis</button>
        {err && <p className="text-xs text-red-700">{err}</p>}
      </div>

      <div className="space-y-3">
        {results.length > 0 && (
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={async () => download(await outputToDocx(results, 'Statistical output'), 'statistical-output.docx')} className="btn btn-secondary inline-flex items-center gap-1.5 text-sm"><Download className="h-4 w-4" /> Output as Word</button>
            <button type="button" onClick={async () => download(await outputToPdf(results, 'Statistical output'), 'statistical-output.pdf')} className="btn btn-secondary inline-flex items-center gap-1.5 text-sm"><Download className="h-4 w-4" /> Output as PDF</button>
          </div>
        )}
        {!results.length && <p className="rounded-lg border bg-white p-4 text-sm text-gray-600">Choose a variable (and a grouping variable to compare groups), then Run. "Choose the test for me" checks the data — normality, group sizes, expected counts — and picks the right test.</p>}
        {results.map((r) => <div key={r.id} className="rounded-lg border bg-white p-3"><ResultView result={r} onAdd={() => onAdd(r)} added={inPaper(r)} /></div>)}
      </div>
    </div>
  );
}

// ── Data ────────────────────────────────────────────────────────────────────
function DataTab({ data }: { data: Dataset }) {
  const [view, setView] = useState<'variables' | 'data'>('variables');
  const [page, setPage] = useState(0);
  const cols = data.variables.filter((v) => v.type !== 'text');
  const PAGE = 50;
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-2">
        {(['variables', 'data'] as const).map((v) => (
          <button key={v} type="button" onClick={() => setView(v)} className={`rounded-lg px-3 py-1.5 text-sm ${view === v ? 'bg-indigo-600 text-white' : 'border bg-white text-gray-700'}`}>{v === 'variables' ? 'Variable view' : 'Data view'}</button>
        ))}
        <button type="button" onClick={() => download(new Blob([toCsv(data.rows, data.variables.map((v) => v.key))], { type: 'text/csv' }), 'consults-deidentified.csv')} className="btn btn-secondary ml-auto inline-flex items-center gap-1.5 text-sm">
          <Download className="h-4 w-4" /> De-identified CSV (for SPSS / Excel)
        </button>
      </div>
      {view === 'variables' ? (
        <div className="overflow-x-auto rounded-lg border bg-white">
          <table className="min-w-full text-xs">
            <thead className="bg-gray-50"><tr>{['Variable', 'Label', 'Type', 'Group', 'Recorded', 'Missing'].map((h) => <th key={h} className="px-2 py-1.5 text-left">{h}</th>)}</tr></thead>
            <tbody className="divide-y">
              {data.variables.map((v) => {
                const rec = data.rows.filter((r) => r[v.key] != null && r[v.key] !== '').length;
                return <tr key={v.key}><td className="px-2 py-1 font-mono">{v.key}</td><td className="px-2 py-1">{v.label}</td><td className="px-2 py-1">{v.type}</td><td className="px-2 py-1">{v.group}</td><td className="px-2 py-1">{rec}</td><td className="px-2 py-1">{data.rows.length ? `${(((data.rows.length - rec) / data.rows.length) * 100).toFixed(0)}%` : '—'}</td></tr>;
              })}
            </tbody>
          </table>
        </div>
      ) : (
        <>
          <div className="overflow-x-auto rounded-lg border bg-white">
            <table className="min-w-full text-xs">
              <thead className="bg-gray-50"><tr>{cols.map((v) => <th key={v.key} className="whitespace-nowrap px-2 py-1.5 text-left" title={v.label}>{v.key}</th>)}</tr></thead>
              <tbody className="divide-y">
                {data.rows.slice(page * PAGE, page * PAGE + PAGE).map((r) => (
                  <tr key={r.study_id}>{cols.map((v) => <td key={v.key} className="whitespace-nowrap px-2 py-0.5">{r[v.key] == null ? '' : typeof r[v.key] === 'boolean' ? (r[v.key] ? 'Yes' : 'No') : String(r[v.key])}</td>)}</tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <button type="button" disabled={page === 0} onClick={() => setPage((p) => p - 1)} className="btn btn-secondary btn-sm">Previous</button>
            <span>Rows {page * PAGE + 1}–{Math.min(data.rows.length, (page + 1) * PAGE)} of {data.rows.length}</span>
            <button type="button" disabled={(page + 1) * PAGE >= data.rows.length} onClick={() => setPage((p) => p + 1)} className="btn btn-secondary btn-sm">Next</button>
          </div>
        </>
      )}
    </div>
  );
}

// ── Topics ──────────────────────────────────────────────────────────────────
function TopicsTab({ rows, variables, onUse }: { rows: any[]; variables: Variable[]; onUse: (t: TopicSuggestion) => void }) {
  const fromData = useMemo(() => suggestTopics(rows, variables), [rows, variables]);
  const [more, setMore] = useState<TopicSuggestion[]>([]);
  const [busy, setBusy] = useState(false);
  const ask = async () => {
    setBusy(true);
    try {
      const r = await researchService.topics({ ...dataProfile(rows, variables), app_suggestions: fromData.map((t) => t.title) });
      setMore((r.topics || []).map((t: any) => ({ ...t, explanatory: Array.isArray(t.explanatory) ? t.explanatory : [], n: rows.length, source: 'claude' as const })));
    } catch (e: any) { toast.error(e?.message || 'Could not get more topics'); } finally { setBusy(false); }
  };
  const Card = ({ t }: { t: TopicSuggestion }) => (
    <li className="rounded-lg border bg-white p-3" data-testid="topic">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <p className="font-medium text-gray-900">{t.title}</p>
        <span className={`rounded-full px-2 py-0.5 text-xs ${t.feasibility === 'high' ? 'bg-green-100 text-green-800' : t.feasibility === 'moderate' ? 'bg-amber-100 text-amber-800' : 'bg-gray-200 text-gray-700'}`}>
          {t.feasibility} feasibility{t.source === 'data' ? ` · n = ${t.n}` : ''}
        </span>
      </div>
      <p className="mt-1 text-xs text-gray-700"><strong>Design:</strong> {t.design}. <strong>Question:</strong> {t.question}</p>
      <p className="text-xs text-gray-700"><strong>Analysis:</strong> {t.analysis}</p>
      <p className="text-xs text-gray-600"><strong>Why it matters:</strong> {t.rationale} <strong>Target journal:</strong> {t.journal}</p>
      <button type="button" onClick={() => onUse(t)} className="mt-2 text-xs font-medium text-indigo-700 hover:underline">Use this topic for the paper →</button>
    </li>
  );
  return (
    <div className="space-y-4">
      <p className="text-sm text-gray-600">Topics this register can answer now, worked out from the data (record counts shown). "Use this topic" sets the paper's title and aim and runs its analyses.</p>
      <ul className="space-y-2">{fromData.map((t) => <Card key={t.title} t={t} />)}</ul>
      <button type="button" onClick={ask} disabled={busy} className="btn btn-primary inline-flex items-center gap-1.5">
        {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />} Suggest more topics with Claude
      </button>
      {more.length > 0 && <ul className="space-y-2">{more.map((t) => <Card key={t.title} t={t} />)}</ul>}
    </div>
  );
}

// ── Paper ───────────────────────────────────────────────────────────────────
function PaperTab({ paper, setPaper, data }: { paper: Paper; setPaper: React.Dispatch<React.SetStateAction<Paper>>; data: Dataset }) {
  const [q, setQ] = useState('');
  const [found, setFound] = useState<Reference[]>([]);
  const [searching, setSearching] = useState(false);
  const [writing, setWriting] = useState<string | null>(null);
  const [flags, setFlags] = useState<Partial<Record<SectionKey, string[]>>>({});
  const set = (p: Partial<Paper>) => setPaper((x) => ({ ...x, ...p }));
  const period = data.meta.from ? `${data.meta.from} to ${data.meta.to}` : '';
  useEffect(() => {
    if (!paper.ethics && data.meta.ethics_reference) set({ ethics: `The study was approved by the Health Research Ethics Committee of the University of Nigeria Teaching Hospital (${data.meta.ethics_reference}). Data were de-identified before analysis.` });
    if (!paper.period && period) set({ period });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const search = async () => {
    const term = q.trim() || `${paper.title || 'plastic surgery consultation'} Nigeria`;
    setSearching(true);
    try { const r = await researchService.references(term, 20); setFound(r.references || []); if (!r.references?.length) toast('No PubMed results — try fewer words'); }
    catch (e: any) { toast.error(e?.message || 'PubMed search failed'); } finally { setSearching(false); }
  };
  const hasRef = (r: Reference) => paper.references.some((x) => (x.pmid && x.pmid === r.pmid) || x.title === r.title);
  const move = (i: number, d: number) => setPaper((p) => { const a = [...p.analyses]; const j = i + d; if (j < 0 || j >= a.length) return p; [a[i], a[j]] = [a[j], a[i]]; return { ...p, analyses: a }; });

  const context = (sections = paper.sections) => ({
    title: paper.title, aim: paper.aim, design: paper.design || undefined, period: paper.period || period,
    ethics: paper.ethics || (data.meta.ethics_reference ? `Approved, reference ${data.meta.ethics_reference}` : ''),
    statMethods: statisticalMethods(paper.analyses),
    results: resultsDigest(paper.analyses, data.meta),
    references: paper.references.map(({ abstract, ...r }) => ({ ...r, abstract: abstract?.slice(0, 700) })),
    sections,
  });

  const writeSection = async (key: SectionKey | 'title', sections = paper.sections): Promise<Partial<Record<SectionKey, string>>> => {
    setWriting(key);
    try {
      const r = await researchService.write(key, context(sections));
      if (key === 'title') {
        setPaper((p) => ({ ...p, title: r.title || p.title, runningTitle: r.running_title || p.runningTitle, keywords: r.keywords?.length ? r.keywords : p.keywords }));
        return sections;
      }
      const next = { ...sections, [key]: r.text || '' };
      setPaper((p) => ({ ...p, sections: { ...p.sections, [key]: r.text || '' } }));
      setFlags((f) => ({ ...f, [key]: r.unsupported || [] }));
      return next;
    } finally { setWriting(null); }
  };
  const writeAll = async () => {
    if (!paper.analyses.length) { toast.error('Add analyses to the paper first (Consult review, Analyse or Topics).'); return; }
    let s = paper.sections;
    try {
      for (const k of SECTION_ORDER) s = await writeSection(k, s);
      await writeSection('title', s);
      toast.success('Draft written — read and edit every section before submitting');
    } catch (e: any) { toast.error(e?.message || 'Writing stopped'); }
  };

  const field = (label: string, key: keyof Paper, placeholder = '', area = false) => (
    <label className="block text-sm">
      <span className="mb-1 block text-xs font-medium text-gray-700">{label}</span>
      {area
        ? <textarea className="input w-full" rows={2} value={String(paper[key] ?? '')} placeholder={placeholder} onChange={(e) => set({ [key]: e.target.value } as any)} />
        : <input className="input w-full" value={String(paper[key] ?? '')} placeholder={placeholder} onChange={(e) => set({ [key]: e.target.value } as any)} />}
    </label>
  );

  return (
    <div className="space-y-5">
      <section className="grid gap-3 rounded-lg border bg-white p-3 sm:grid-cols-2">
        <div className="sm:col-span-2">{field('Title', 'title', 'Write one, use a suggested topic, or let the writer propose one')}</div>
        {field('Aim / research question', 'aim', 'e.g. To describe the pattern and outcome of consults…', true)}
        {field('Study design', 'design', 'Retrospective cross-sectional study')}
        {field('Authors', 'authors', 'e.g. Okafor AB, Eze CN, …')}
        {field('Corresponding author (email)', 'correspondence')}
        {field('Study period', 'period', period)}
        {field('Ethical approval statement', 'ethics', 'Approved by the UNTH HREC (reference …)', true)}
      </section>

      <section className="space-y-2">
        <h2 className="font-semibold text-gray-900">Results in the paper ({paper.analyses.length})</h2>
        {!paper.analyses.length && <p className="text-sm text-gray-600">Add analyses with "Add to paper" in Consult review or Analyse, or pick a suggested topic.</p>}
        <ol className="space-y-1">
          {paper.analyses.map((a, i) => (
            <li key={a.id} className="flex items-center gap-2 rounded border bg-white px-2 py-1.5 text-sm">
              <span className="w-16 shrink-0 text-xs font-semibold text-gray-500">Table {i + 1}</span>
              <span className="flex-1">{a.title} <span className="text-xs text-gray-500">— {a.testLabel}, n = {a.n}</span></span>
              <button type="button" aria-label="Move up" onClick={() => move(i, -1)}><ArrowUp className="h-4 w-4 text-gray-500" /></button>
              <button type="button" aria-label="Move down" onClick={() => move(i, 1)}><ArrowDown className="h-4 w-4 text-gray-500" /></button>
              <button type="button" aria-label="Remove" onClick={() => setPaper((p) => ({ ...p, analyses: p.analyses.filter((x) => x.id !== a.id) }))}><Trash2 className="h-4 w-4 text-red-600" /></button>
            </li>
          ))}
        </ol>
      </section>

      <section className="space-y-2">
        <h2 className="font-semibold text-gray-900">References ({paper.references.length})</h2>
        <p className="text-xs text-gray-600">From PubMed only — real, checkable articles. The writer may cite only these, by number, in the order listed here.</p>
        <div className="flex gap-2">
          <input className="input flex-1" value={q} onChange={(e) => setQ(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter') search(); }}
            placeholder='Search PubMed, e.g. "plastic surgery consultations Nigeria" or "burns epidemiology Enugu"' aria-label="Search PubMed" />
          <button type="button" onClick={search} disabled={searching} className="btn btn-primary inline-flex items-center gap-1.5">{searching ? <Loader2 className="h-4 w-4 animate-spin" /> : <Search className="h-4 w-4" />} Search</button>
        </div>
        {found.length > 0 && (
          <ul className="max-h-80 space-y-1 overflow-y-auto rounded border bg-white p-2">
            {found.map((r) => (
              <li key={r.pmid || r.title} className="flex items-start gap-2 text-xs">
                <input type="checkbox" className="mt-0.5" checked={hasRef(r)} aria-label={`Cite ${r.title}`}
                  onChange={(e) => setPaper((p) => ({ ...p, references: e.target.checked ? [...p.references, r] : p.references.filter((x) => !((x.pmid && x.pmid === r.pmid) || x.title === r.title)) }))} />
                <span>{vancouver(r)} {r.pmid && <a className="text-indigo-700 hover:underline" href={`https://pubmed.ncbi.nlm.nih.gov/${r.pmid}/`} target="_blank" rel="noopener noreferrer">PMID {r.pmid}</a>}</span>
              </li>
            ))}
          </ul>
        )}
        <ol className="list-decimal space-y-0.5 pl-6 text-xs text-gray-800">
          {paper.references.map((r) => (
            <li key={r.pmid || r.title}>{vancouver(r)} <button type="button" className="text-red-600" onClick={() => setPaper((p) => ({ ...p, references: p.references.filter((x) => x !== r) }))}>remove</button></li>
          ))}
        </ol>
      </section>

      <section className="space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <h2 className="mr-auto font-semibold text-gray-900">Manuscript</h2>
          <button type="button" onClick={writeAll} disabled={!!writing} className="btn btn-primary inline-flex items-center gap-1.5">
            {writing ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />} {writing ? `Writing ${writing === 'title' ? 'title' : SECTION_LABEL[writing as SectionKey]}…` : 'Write the full draft'}
          </button>
          <button type="button" onClick={async () => download(await paperToDocx(paper), `${slug(paper.title)}.docx`)} className="btn btn-secondary inline-flex items-center gap-1.5"><Download className="h-4 w-4" /> Word</button>
          <button type="button" onClick={async () => download(await paperToPdf(paper), `${slug(paper.title)}.pdf`)} className="btn btn-secondary inline-flex items-center gap-1.5"><Download className="h-4 w-4" /> PDF</button>
        </div>
        <p className="flex items-start gap-1.5 text-xs text-amber-800">
          <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
          A draft for the authors to verify and own: every number comes from the tables, but read each section, check each citation against its source, and have it reviewed before submission. Journals require AI-assisted writing to be declared.
        </p>
        {paper.keywords.length > 0 && <p className="text-xs text-gray-700"><strong>Keywords:</strong> {paper.keywords.join('; ')}{paper.runningTitle ? ` · Running title: ${paper.runningTitle}` : ''}</p>}
        {(['abstract', 'introduction', 'methods', 'results', 'discussion', 'conclusion'] as SectionKey[]).map((k) => (
          <div key={k} className="rounded-lg border bg-white p-3">
            <div className="mb-1 flex items-center justify-between">
              <h3 className="text-sm font-semibold text-gray-900">{SECTION_LABEL[k]}</h3>
              <button type="button" disabled={!!writing} onClick={() => writeSection(k).catch((e) => toast.error(e?.message || 'Could not write'))} className="text-xs font-medium text-indigo-700 hover:underline">
                {writing === k ? 'Writing…' : paper.sections[k] ? 'Rewrite' : 'Write'}
              </button>
            </div>
            <textarea className="input w-full font-serif text-sm" rows={paper.sections[k] ? 10 : 3} value={paper.sections[k] || ''} aria-label={SECTION_LABEL[k]}
              onChange={(e) => setPaper((p) => ({ ...p, sections: { ...p.sections, [k]: e.target.value } }))} />
            {(flags[k]?.length ?? 0) > 0 && (
              <p className="mt-1 text-xs text-amber-800">Check these numbers — they are not in the results tables: {flags[k]!.join(', ')}</p>
            )}
            {k === 'results' && paper.analyses.length > 0 && <p className="mt-1 text-xs text-gray-500">Tables 1–{paper.analyses.length} are added from the analyses when you export.</p>}
          </div>
        ))}
        <div className="grid gap-3 sm:grid-cols-3">
          {field('Acknowledgements', 'acknowledgements', '', true)}
          {field('Conflicts of interest', 'conflicts', '', true)}
          {field('Funding', 'funding', '', true)}
        </div>
        <button type="button" onClick={() => { if (confirm('Clear the whole paper draft?')) setPaper(emptyPaper()); }} className="text-xs text-red-700 hover:underline">Start a new paper</button>
      </section>
    </div>
  );
}
