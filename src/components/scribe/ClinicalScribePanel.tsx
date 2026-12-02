/**
 * Medical scribe: the patient's record plus the clinician's own words → a
 * critical analysis, a clinical summary and a medical report, by the app's
 * rule-based engines (offline) or by Claude (reconciled with the app).
 */
import React from 'react';
import toast from 'react-hot-toast';
import {
  AlertTriangle, Bot, ClipboardCopy, Cpu, FileDown, FileText, Mail, MessageCircle, RefreshCw, Save, Stethoscope, Trash2,
} from 'lucide-react';
import { SpeechToTextInput } from '../SpeechToTextInput';
import { normalizeForWhatsApp } from '../PhoneActions';
import { AsyncButton, SkeletonGroup, SkeletonText, TaskProgress, useActionStatus } from '../motion';
import { useAuthStore } from '../../store/authStore';
import {
  claudeLetter, forgetRecipient, gatherRecord, rememberRecipient, runAppAnalysis, runClaudeAnalysis, saveToRecord,
  savedRecipients,
} from '../../services/scribe/clinicalScribeService';
import { composeLetter, composeSummary, letterText, summaryText } from '../../clinical/scribe/documents';
import {
  downloadLetterPdf, downloadLetterWord, downloadSummaryPdf, downloadSummaryWord, mailtoLink,
} from '../../clinical/scribe/export';
import {
  REPORT_PURPOSE_LABEL, URGENCY_LABEL,
  type MedicalReport, type Recipient, type ReportAuthor, type ReportPurpose, type ScribeEngine,
  type ScribeNarrative, type ScribeRecord, type ScribeReport, type Urgency,
} from '../../clinical/scribe/types';

const ROLE_LABEL: Record<string, string> = {
  admin: 'Consultant Plastic Surgeon', super_admin: 'Consultant Plastic Surgeon', consultant: 'Consultant Plastic Surgeon',
  senior_registrar: 'Senior Registrar, Plastic Surgery', junior_registrar: 'Registrar, Plastic Surgery',
  registrar: 'Registrar, Plastic Surgery', house_officer: 'House Officer', nurse: 'Nursing Officer',
};

const URGENCY_STYLE: Record<Urgency, string> = {
  emergency: 'bg-red-600 text-white',
  urgent: 'bg-orange-500 text-white',
  soon: 'bg-amber-100 text-amber-900',
  routine: 'bg-emerald-100 text-emerald-900',
};
const CHIP: Record<Urgency, string> = {
  emergency: 'bg-red-100 text-red-800 border-red-200',
  urgent: 'bg-orange-100 text-orange-800 border-orange-200',
  soon: 'bg-amber-50 text-amber-800 border-amber-200',
  routine: 'bg-gray-50 text-gray-700 border-gray-200',
};

type View = 'analysis' | 'summary' | 'report';
const EMPTY_RECIPIENT: Recipient = { name: '', title: '', institution: '', address: '', email: '', phone: '' };

function copy(text: string, what: string) {
  navigator.clipboard?.writeText(text).then(() => toast.success(`${what} copied`), () => toast.error('Could not copy'));
}

function Tri({ label, value, onChange }: { label: string; value: boolean | null; onChange: (v: boolean | null) => void }) {
  const opts: Array<[boolean | null, string]> = [[true, 'Yes'], [false, 'No'], [null, 'Not recorded']];
  return (
    <div className="text-sm">
      <span className="block text-gray-700 mb-1">{label}</span>
      <div className="inline-flex rounded-lg border border-gray-300 overflow-hidden" role="radiogroup" aria-label={label}>
        {opts.map(([v, t]) => (
          <button key={t} type="button" role="radio" aria-checked={value === v} onClick={() => onChange(v)}
            className={`px-3 py-1.5 text-xs font-medium ${value === v ? 'bg-indigo-600 text-white' : 'bg-white text-gray-700 hover:bg-gray-50'}`}>
            {t}
          </button>
        ))}
      </div>
    </div>
  );
}

function List({ title, items, tone = 'gray' }: { title: string; items: string[]; tone?: 'gray' | 'red' }) {
  if (!items.length) return null;
  return (
    <div>
      <h4 className={`text-xs font-semibold uppercase tracking-wide mb-1.5 ${tone === 'red' ? 'text-red-700' : 'text-gray-500'}`}>{title}</h4>
      <ul className="space-y-1">
        {items.map((x, i) => <li key={i} className="text-sm text-gray-800 pl-4 relative before:content-['•'] before:absolute before:left-0 before:text-gray-400">{x}</li>)}
      </ul>
    </div>
  );
}

export function ClinicalScribePanel({ patient }: { patient: any }) {
  const user = useAuthStore((s) => s.user);
  const patientId = String(patient?.id ?? '');
  const author: ReportAuthor = React.useMemo(() => ({
    name: user?.full_name || user?.name || 'Clinician',
    role: ROLE_LABEL[user?.role || ''] || (user?.role || '').replace(/_/g, ' '),
    unit: 'Plastic and Reconstructive Surgery Unit',
    hospital: 'University of Nigeria Teaching Hospital, Ituku-Ozalla, Enugu',
  }), [user]);

  const [record, setRecord] = React.useState<ScribeRecord | null>(null);
  const [loadError, setLoadError] = React.useState('');
  const [engine, setEngine] = React.useState<ScribeEngine>(() => (localStorage.getItem('clinicalScribe.engine') as ScribeEngine) || 'app');
  const [narrative, setNarrative] = React.useState<ScribeNarrative>({ text: '', question: '', onOxygen: null, alteredConsciousness: null });
  const [report, setReport] = React.useState<ScribeReport | null>(null);
  const [busy, setBusy] = React.useState(false);
  const [aiNote, setAiNote] = React.useState('');
  const [view, setView] = React.useState<View>('analysis');
  const status = useActionStatus();
  const saveStatus = useActionStatus();
  const [saving, setSaving] = React.useState(false);

  const load = React.useCallback(async () => {
    setLoadError('');
    setRecord(null);
    try {
      setRecord(await gatherRecord(patient));
    } catch (e: any) {
      setLoadError(e?.message || 'Could not read the record.');
    }
  }, [patient]);
  React.useEffect(() => { if (patientId) void load(); }, [patientId, load]);
  React.useEffect(() => { localStorage.setItem('clinicalScribe.engine', engine); }, [engine]);

  const analyse = async () => {
    if (!record || busy) return;
    setBusy(true);
    setAiNote('');
    status.start();
    const app = runAppAnalysis(record, narrative);
    try {
      if (engine === 'claude') {
        try {
          setReport(await runClaudeAnalysis(patientId, record, narrative, app));
        } catch (e: any) {
          setReport(app);
          setAiNote(`${e?.message || 'Claude did not answer.'} Showing the app analysis instead.`);
          throw e;
        }
      } else {
        setReport(app);
      }
      setView('analysis');
      status.done();
    } catch {
      status.error();
    } finally {
      setBusy(false);
    }
  };

  const summary = React.useMemo(() => (record && report ? composeSummary(record, report, author) : null), [record, report, author]);

  const save = async () => {
    if (!record || !report || !summary || saving) return;
    setSaving(true);
    saveStatus.start();
    try {
      await saveToRecord(patientId, record, report, summary, author);
      saveStatus.done();
      toast.success('Saved to the record as a scribe note');
    } catch (e: any) {
      saveStatus.error();
      toast.error(e?.message || 'Could not save');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="rounded-xl border border-indigo-100 bg-gradient-to-br from-indigo-50 to-white p-4 sm:p-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0">
            <h2 className="flex items-center gap-2 text-lg font-semibold text-gray-900"><Stethoscope className="h-5 w-5 text-indigo-600" /> Medical scribe</h2>
            <p className="mt-1 text-sm text-gray-600 max-w-2xl">
              Interprets the signs and symptoms you give, the vital-sign trends and the laboratory results on the record, and writes a
              critical analysis with recommendations, a clinical summary and a medical report.
            </p>
          </div>
          <div role="radiogroup" aria-label="Analysis engine" className="inline-flex rounded-lg border border-gray-300 bg-white p-0.5">
            {([['app', 'App', Cpu, 'Rule-based, on this device, works offline'], ['claude', 'Claude', Bot, 'Claude AI, de-identified, reconciled with the app']] as const).map(([k, label, Icon, hint]) => (
              <button key={k} type="button" role="radio" aria-checked={engine === k} title={hint} onClick={() => setEngine(k)}
                className={`flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm font-medium ${engine === k ? 'bg-indigo-600 text-white' : 'text-gray-700 hover:bg-gray-50'}`}>
                <Icon className="h-4 w-4" /> {label}
              </button>
            ))}
          </div>
        </div>
        <p className="mt-2 text-xs text-gray-500">
          {engine === 'app'
            ? 'App: the clerking differential rules, NEWS2, vital-sign trends, the critical-care analyser and the laboratory interpreter. Works offline.'
            : 'Claude: reads the de-identified record and the app’s own analysis, and must say where it disagrees. Any app finding it leaves out stays on the list.'}
        </p>
      </div>

      {/* Record */}
      <div className="rounded-xl border bg-white p-4">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-sm font-semibold text-gray-800">From the record</h3>
          <button type="button" onClick={load} className="flex items-center gap-1 text-xs text-indigo-700 hover:underline"><RefreshCw className="h-3.5 w-3.5" /> Refresh</button>
        </div>
        {loadError ? (
          <p className="mt-2 text-sm text-red-600">{loadError}</p>
        ) : !record ? (
          <SkeletonGroup label="Reading the record…" className="mt-3"><SkeletonText lines={2} /></SkeletonGroup>
        ) : (
          <div className="mt-2 flex flex-wrap gap-1.5">
            {record.sources.length
              ? record.sources.map((s) => <span key={s} className="rounded-full bg-gray-100 px-2.5 py-1 text-xs text-gray-700">{s}</span>)
              : <span className="text-sm text-gray-500">Nothing charted yet — the analysis will rest on what you write below.</span>}
          </div>
        )}
      </div>

      {/* Narrative */}
      <div className="rounded-xl border bg-white p-4 space-y-3">
        <SpeechToTextInput
          id="scribe-narrative"
          label="Signs and symptoms, in your own words"
          value={narrative.text}
          onChange={(text) => setNarrative((n) => ({ ...n, text }))}
          rows={5}
          placeholder="e.g. Spreading redness up the left leg since yesterday, pain out of proportion to the skin changes. No crepitus. Rigors overnight. Denies chest pain."
          helperText="Type or dictate. Say what is absent as well — 'no crepitus', 'denies chest pain' — and it is read as a pertinent negative."
          context="clinical_notes"
        />
        <div className="grid gap-3 sm:grid-cols-2">
          <Tri label="On supplemental oxygen?" value={narrative.onOxygen ?? null} onChange={(v) => setNarrative((n) => ({ ...n, onOxygen: v }))} />
          <Tri label="New confusion or reduced consciousness?" value={narrative.alteredConsciousness ?? null} onChange={(v) => setNarrative((n) => ({ ...n, alteredConsciousness: v }))} />
        </div>
        <label className="block text-sm">
          <span className="text-gray-700">Question for the scribe (optional)</span>
          <input value={narrative.question || ''} onChange={(e) => setNarrative((n) => ({ ...n, question: e.target.value }))}
            placeholder="e.g. Is this necrotising fasciitis? Is the patient fit for debridement today?"
            className="mt-1 w-full rounded-lg border px-3 py-2 text-sm" />
        </label>
        <div className="flex flex-wrap items-center gap-3">
          <AsyncButton busy={busy} status={status.status} onClick={analyse} disabled={!record}
            workingLabel={engine === 'claude' ? 'Claude is analysing…' : 'Analysing…'} doneLabel="Done"
            className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-50">
            <Stethoscope className="h-4 w-4" /> Analyse {engine === 'claude' ? 'with Claude' : 'with the app'}
          </AsyncButton>
          {busy && engine === 'claude' && (
            <TaskProgress className="flex-1 min-w-[220px]" label="Claude is reading the record" expectation="This usually takes 10–25 seconds" />
          )}
        </div>
        {aiNote && <p className="rounded-lg bg-amber-50 px-3 py-2 text-sm text-amber-900">{aiNote}</p>}
      </div>

      {/* Results */}
      {report && record && summary && (
        <div className="rounded-xl border bg-white">
          <div className={`flex flex-wrap items-center gap-2 rounded-t-xl px-4 py-3 ${URGENCY_STYLE[report.urgency]}`}>
            <AlertTriangle className="h-5 w-5 shrink-0" />
            <span className="font-semibold">{URGENCY_LABEL[report.urgency]}</span>
            <span className="text-sm opacity-95">{report.headline.replace(/^[^:]+:\s*/, '')}</span>
          </div>
          <div className="flex border-b px-2" role="tablist">
            {([['analysis', 'Analysis'], ['summary', 'Clinical summary'], ['report', 'Medical report']] as const).map(([k, label]) => (
              <button key={k} role="tab" aria-selected={view === k} onClick={() => setView(k)}
                className={`px-3 py-2.5 text-sm font-medium border-b-2 -mb-px ${view === k ? 'border-indigo-600 text-indigo-700' : 'border-transparent text-gray-600 hover:text-gray-900'}`}>
                {label}
              </button>
            ))}
          </div>
          <div className="p-4">
            {view === 'analysis' && <AnalysisView report={report} />}
            {view === 'summary' && (
              <div className="space-y-4">
                <div className="flex flex-wrap gap-2">
                  <button type="button" onClick={() => downloadSummaryPdf(summary)} className="btn-scribe"><FileDown className="h-4 w-4" /> PDF</button>
                  <button type="button" onClick={() => downloadSummaryWord(summary)} className="btn-scribe"><FileText className="h-4 w-4" /> Word</button>
                  <button type="button" onClick={() => copy(summaryText(summary), 'Summary')} className="btn-scribe"><ClipboardCopy className="h-4 w-4" /> Copy</button>
                  <AsyncButton busy={saving} status={saveStatus.status} onClick={save} className="btn-scribe" workingLabel="Saving…" doneLabel="Saved">
                    <Save className="h-4 w-4" /> Save to record
                  </AsyncButton>
                </div>
                <DocumentView doc={summary} />
              </div>
            )}
            {view === 'report' && <ReportView record={record} report={report} summary={summary} author={author} engine={engine} patientId={patientId} />}
          </div>
          <p className="border-t px-4 py-2 text-xs text-gray-500">
            {report.engine === 'claude' && report.provenance ? `Claude (${report.provenance.model}), de-identified, prompt ${report.provenance.promptVersion}. ` : 'App analysis (rule-based). '}
            {report.disclaimer}
          </p>
        </div>
      )}
      <style>{`.btn-scribe{display:inline-flex;align-items:center;gap:.4rem;border:1px solid #d1d5db;background:#fff;border-radius:.5rem;padding:.45rem .8rem;font-size:.875rem;font-weight:500;color:#1f2937}.btn-scribe:hover{background:#f9fafb}`}</style>
    </div>
  );
}

function AnalysisView({ report }: { report: ScribeReport }) {
  const r = report.recommendations;
  return (
    <div className="space-y-5">
      {report.discrepancies && report.discrepancies.length > 0 && (
        <div className="rounded-lg border border-amber-200 bg-amber-50 p-3">
          <List title="Where Claude and the app disagree" items={report.discrepancies} />
        </div>
      )}
      {report.criticalFindings.length > 0 && (
        <div>
          <h4 className="text-xs font-semibold uppercase tracking-wide text-red-700 mb-2">Needs action</h4>
          <ul className="space-y-2">
            {report.criticalFindings.map((f, i) => (
              <li key={i} className={`rounded-lg border p-3 text-sm ${CHIP[f.urgency]}`}>
                <div className="font-medium">{f.text}</div>
                {f.action && <div className="mt-1">→ {f.action}{f.timeframe ? ` (${f.timeframe})` : ''}</div>}
                <div className="mt-1 text-xs opacity-75">{URGENCY_LABEL[f.urgency]} · {f.source}</div>
              </li>
            ))}
          </ul>
        </div>
      )}
      <div>
        <h4 className="text-xs font-semibold uppercase tracking-wide text-gray-500 mb-1.5">Critical analysis</h4>
        {report.analysis.split(/\n{2,}/).map((p, i) => <p key={i} className="text-sm text-gray-800 leading-relaxed mb-2">{p}</p>)}
      </div>
      <div className="grid gap-5 lg:grid-cols-2">
        <div className="space-y-2">
          <h4 className="text-xs font-semibold uppercase tracking-wide text-gray-500">Vital signs</h4>
          <p className="text-sm text-gray-800">{report.vitals.summary}</p>
          {report.vitals.patterns.map((p, i) => <p key={i} className="text-sm font-medium text-orange-800">{p}</p>)}
          <ul className="text-sm text-gray-700 space-y-0.5">{report.vitals.trends.map((t, i) => <li key={i}>{t.text}</li>)}</ul>
        </div>
        <div className="space-y-2">
          <h4 className="text-xs font-semibold uppercase tracking-wide text-gray-500">Laboratory</h4>
          {report.labs.findings.length
            ? <ul className="text-sm text-gray-800 space-y-1">{report.labs.findings.map((f, i) => <li key={i}><span className={`mr-1.5 rounded border px-1.5 text-[11px] ${CHIP[f.urgency]}`}>{URGENCY_LABEL[f.urgency]}</span>{f.text}</li>)}</ul>
            : <p className="text-sm text-gray-500">No interpretable results on the record.</p>}
          {report.labs.derived.length > 0 && <List title="Derived values" items={report.labs.derived} />}
        </div>
      </div>
      {(report.signs.length > 0 || report.symptoms.length > 0) && (
        <div>
          <h4 className="text-xs font-semibold uppercase tracking-wide text-gray-500 mb-1.5">Signs and symptoms</h4>
          <div className="flex flex-wrap gap-1.5 mb-2">
            {report.symptoms.map((s) => (
              <span key={s.label} className={`rounded-full px-2.5 py-1 text-xs ${s.present ? 'bg-indigo-50 text-indigo-800' : 'bg-gray-100 text-gray-500 line-through'}`} title={`From: “${s.matched}”`}>{s.label}</span>
            ))}
          </div>
          <ul className="space-y-1.5">
            {report.signs.map((s) => <li key={s.sign} className="text-sm"><span className="font-medium">{s.sign}</span> — {s.interpretation} <span className="text-gray-600">→ {s.action}</span></li>)}
          </ul>
        </div>
      )}
      {report.differentials.length > 0 && (
        <div className="overflow-x-auto">
          <h4 className="text-xs font-semibold uppercase tracking-wide text-gray-500 mb-1.5">Differential diagnosis</h4>
          <table className="min-w-full text-sm">
            <thead><tr className="text-left text-xs text-gray-500"><th className="py-1 pr-3">Diagnosis</th><th className="py-1 pr-3">Likelihood</th><th className="py-1 pr-3">For</th><th className="py-1">Next step</th></tr></thead>
            <tbody>
              {report.differentials.map((d) => (
                <tr key={d.diagnosis} className="border-t align-top">
                  <td className="py-1.5 pr-3 font-medium">{d.diagnosis}{d.cantMiss && <span className="ml-1.5 rounded bg-red-100 px-1.5 text-[11px] text-red-700">must not miss</span>}</td>
                  <td className="py-1.5 pr-3 capitalize">{d.likelihood}</td>
                  <td className="py-1.5 pr-3 text-gray-700">{d.supporting.slice(0, 3).join('; ')}{d.against.length ? <span className="text-gray-500"> · against: {d.against.slice(0, 2).join('; ')}</span> : null}</td>
                  <td className="py-1.5 text-gray-700">{d.nextStep}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <div className="grid gap-4 md:grid-cols-2">
        <List title="Immediate" items={r.immediate} tone="red" />
        <List title="Investigations" items={r.investigations} />
        <List title="Treatment" items={r.treatment} />
        <List title="Monitoring" items={r.monitoring} />
        <List title="Escalation" items={r.escalation} />
        <List title="To document" items={r.toDocument} />
      </div>
      {report.dataGaps.length > 0 && <List title="Limitations — what would change this analysis" items={report.dataGaps} />}
    </div>
  );
}

function DocumentView({ doc }: { doc: ReturnType<typeof composeSummary> }) {
  return (
    <article className="rounded-lg border bg-gray-50/50 p-4 sm:p-6 font-serif text-[15px] leading-relaxed text-gray-900">
      <h3 className="text-xl font-bold text-[#001f3f]">{doc.title}</h3>
      <p className="text-gray-700">{doc.subtitle}</p>
      <dl className="mt-3 grid grid-cols-1 gap-x-6 gap-y-0.5 text-sm sm:grid-cols-2">
        {doc.meta.map((m) => <div key={m.label} className="flex gap-2"><dt className="font-semibold">{m.label}:</dt><dd>{m.value}</dd></div>)}
      </dl>
      {doc.sections.map((s) => (
        <section key={s.heading} className="mt-5">
          <h4 className="border-b border-slate-300 pb-0.5 text-base font-bold text-[#001f3f]">{s.heading}</h4>
          {s.paragraphs?.map((p, i) => <p key={i} className="mt-1.5">{p}</p>)}
          {s.table && s.table.rows.length > 0 && (
            <div className="mt-2 overflow-x-auto">
              <table className="min-w-full border text-sm font-sans">
                <thead><tr>{s.table.columns.map((c) => <th key={c} className="border bg-[#001f3f] px-2 py-1 text-left text-white">{c}</th>)}</tr></thead>
                <tbody>{s.table.rows.map((row, i) => <tr key={i} className="odd:bg-white even:bg-slate-50">{row.map((c, j) => <td key={j} className="border px-2 py-1 align-top">{c}</td>)}</tr>)}</tbody>
              </table>
            </div>
          )}
          {s.bullets && s.bullets.length > 0 && <ul className="mt-1.5 list-disc pl-5">{s.bullets.map((b, i) => <li key={i}>{b}</li>)}</ul>}
        </section>
      ))}
      <p className="mt-6 text-xs italic text-gray-500">{doc.footer}</p>
    </article>
  );
}

function ReportView({ record, report, summary, author, engine, patientId }: {
  record: ScribeRecord; report: ScribeReport; summary: ReturnType<typeof composeSummary>; author: ReportAuthor; engine: ScribeEngine; patientId: string;
}) {
  const [recipients, setRecipients] = React.useState<Recipient[]>(() => savedRecipients());
  const [to, setTo] = React.useState<Recipient>(recipients[0] || EMPTY_RECIPIENT);
  const [purpose, setPurpose] = React.useState<ReportPurpose>('referral');
  const [request, setRequest] = React.useState('');
  const [letter, setLetter] = React.useState<MedicalReport | null>(null);
  const [body, setBody] = React.useState('');
  const [busy, setBusy] = React.useState(false);
  const status = useActionStatus();

  const set = (patch: Partial<Recipient>) => setTo((r) => ({ ...r, ...patch }));

  const write = async () => {
    if (busy) return;
    setBusy(true);
    status.start();
    try {
      let l: MedicalReport;
      if (engine === 'claude') {
        try {
          l = await claudeLetter(patientId, record, summary, to, purpose, author, request);
        } catch (e: any) {
          toast.error(`${e?.message || 'Claude did not answer.'} The app has written the letter instead.`);
          l = composeLetter(record, report, to, purpose, author, request);
        }
      } else {
        l = composeLetter(record, report, to, purpose, author, request);
      }
      setLetter(l);
      setBody(l.paragraphs.join('\n\n'));
      rememberRecipient(to);
      setRecipients(savedRecipients());
      status.done();
    } catch {
      status.error();
    } finally {
      setBusy(false);
    }
  };

  // The letter as edited on screen.
  const final: MedicalReport | null = letter ? { ...letter, recipient: to, paragraphs: body.split(/\n{2,}/).map((p) => p.trim()).filter(Boolean) } : null;
  const mail = final ? mailtoLink(final) : null;
  const waNumber = to.phone ? normalizeForWhatsApp(to.phone) : '';
  const wa = final && waNumber ? `https://wa.me/${waNumber}?text=${encodeURIComponent(letterText(final).slice(0, 3500))}` : null;

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        <div className="min-w-0 space-y-2">
          {recipients.length > 0 && (
            <label className="block text-sm">
              <span className="text-gray-700">Saved recipients</span>
              <div className="mt-1 flex gap-2">
                <select className="flex-1 min-w-0 rounded-lg border px-3 py-2 text-sm" value=""
                  onChange={(e) => { const r = recipients[Number(e.target.value)]; if (r) setTo(r); }}>
                  <option value="">Choose…</option>
                  {recipients.map((r, i) => <option key={i} value={i}>{[r.name, r.institution].filter(Boolean).join(' — ')}</option>)}
                </select>
                <button type="button" title="Forget this recipient" className="btn-scribe"
                  onClick={() => { forgetRecipient(to); setRecipients(savedRecipients()); }}><Trash2 className="h-4 w-4" /></button>
              </div>
            </label>
          )}
          <div className="grid grid-cols-3 gap-2">
            <input className="w-full min-w-0 rounded-lg border px-3 py-2 text-sm" placeholder="Title (Dr, Prof)" aria-label="Recipient title" value={to.title} onChange={(e) => set({ title: e.target.value })} />
            <input className="col-span-2 w-full min-w-0 rounded-lg border px-3 py-2 text-sm" placeholder="Recipient's name" aria-label="Recipient name" value={to.name} onChange={(e) => set({ name: e.target.value })} />
          </div>
          <input className="w-full rounded-lg border px-3 py-2 text-sm" placeholder="Department / institution" aria-label="Institution" value={to.institution} onChange={(e) => set({ institution: e.target.value })} />
          <textarea className="w-full rounded-lg border px-3 py-2 text-sm" rows={3} placeholder="Address (one line per line)" aria-label="Address" value={to.address} onChange={(e) => set({ address: e.target.value })} />
          <div className="grid grid-cols-2 gap-2">
            <input className="w-full min-w-0 rounded-lg border px-3 py-2 text-sm" type="email" placeholder="Email (optional)" aria-label="Email" value={to.email || ''} onChange={(e) => set({ email: e.target.value })} />
            <input className="w-full min-w-0 rounded-lg border px-3 py-2 text-sm" type="tel" placeholder="WhatsApp number (optional)" aria-label="WhatsApp number" value={to.phone || ''} onChange={(e) => set({ phone: e.target.value })} />
          </div>
        </div>
        <div className="min-w-0 space-y-2">
          <label className="block text-sm">
            <span className="text-gray-700">Purpose of the report</span>
            <select className="mt-1 w-full rounded-lg border px-3 py-2 text-sm" value={purpose} onChange={(e) => setPurpose(e.target.value as ReportPurpose)}>
              {Object.entries(REPORT_PURPOSE_LABEL).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
            </select>
          </label>
          <label className="block text-sm">
            <span className="text-gray-700">What you are asking for, or anything to add (optional)</span>
            <textarea className="mt-1 w-full rounded-lg border px-3 py-2 text-sm" rows={4} value={request} onChange={(e) => setRequest(e.target.value)}
              placeholder="e.g. Optimisation of glycaemic control before debridement." />
          </label>
          <AsyncButton busy={busy} status={status.status} onClick={write} workingLabel={engine === 'claude' ? 'Claude is writing…' : 'Writing…'} doneLabel="Written"
            className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700">
            <FileText className="h-4 w-4" /> Write the report {engine === 'claude' ? 'with Claude' : ''}
          </AsyncButton>
        </div>
      </div>

      {final && (
        <div className="space-y-3">
          <div className="flex flex-wrap gap-2">
            <button type="button" className="btn-scribe" onClick={() => downloadLetterPdf(final, record.patient.name)}><FileDown className="h-4 w-4" /> PDF</button>
            <button type="button" className="btn-scribe" onClick={() => downloadLetterWord(final, record.patient.name)}><FileText className="h-4 w-4" /> Word</button>
            <button type="button" className="btn-scribe" onClick={() => copy(letterText(final), 'Report')}><ClipboardCopy className="h-4 w-4" /> Copy</button>
            {mail && <a className="btn-scribe" href={mail}><Mail className="h-4 w-4" /> Email</a>}
            {wa && <a className="btn-scribe" href={wa} target="_blank" rel="noreferrer"><MessageCircle className="h-4 w-4" /> WhatsApp</a>}
          </div>
          <p className="text-xs text-gray-500">
            Nothing is sent by the app: Email and WhatsApp open with the report ready for you to check and send. Attach the PDF to the email.
          </p>
          <article className="rounded-lg border bg-white p-5 font-serif text-[15px] leading-relaxed">
            <p className="text-right text-sm text-gray-600">{new Date(final.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
            <p className="whitespace-pre-line">{[[to.title, to.name].filter(Boolean).join(' '), to.institution, to.address].filter(Boolean).join('\n')}</p>
            <p className="mt-3">{final.salutation}</p>
            <p className="mt-2 font-semibold">{final.subject}</p>
            <textarea aria-label="Letter body" className="mt-2 w-full rounded border border-dashed border-gray-300 p-2 font-serif text-[15px] leading-relaxed focus:border-indigo-400 focus:outline-none"
              rows={Math.min(30, body.split('\n').length + 6)} value={body} onChange={(e) => setBody(e.target.value)} />
            {final.lists.map((l) => <div key={l.heading} className="mt-2"><p className="font-semibold">{l.heading}</p><ul className="list-disc pl-5">{l.items.map((i) => <li key={i}>{i}</li>)}</ul></div>)}
            <p className="mt-4">{final.closing}</p>
            <p className="mt-8 font-semibold">{author.name}</p>
            <p className="text-sm">{author.role}, {author.unit}</p>
          </article>
        </div>
      )}
    </div>
  );
}

export default ClinicalScribePanel;
