/**
 * Sickle cell ulcer → "Draft with Claude".
 *
 * Sends the latest sickle cell ulcer review (its answers, the earlier visits
 * and the app's own calculations) with one task command to the server, which
 * uses the unit's protocol document verbatim as Claude's instructions. The
 * reply is a DRAFT for the clinician: shown beside the app's rule-based plan,
 * never applied to the record, and saved only when the clinician saves it.
 */
import { useState } from 'react';
import toast from 'react-hot-toast';
import { Loader2, Save, Sparkles, Copy } from 'lucide-react';
import { sickleCellUlcerService, type ScdDraftResponse, type ScdDraftTask } from '../../services/sickleCellUlcerService';
import { Blocks, parseBlocks } from '../training/slides/markdown';

export const DRAFT_TASKS: { task: ScdDraftTask; label: string; hint: string }[] = [
  { task: 'NEW', label: 'First assessment', hint: 'Red flags, problem list, likely causes, missing information, tests ranked today / 2 weeks / if available' },
  { task: 'PLAN', label: 'Treatment plan', hint: 'Problem, action, who, when and evidence label for every heading' },
  { task: 'REVIEW', label: 'Follow-up and progress', hint: 'Trend table, Green / Amber / Red, reasons and changes' },
  { task: 'MEALS', label: 'Meal plan', hint: '7-day Nigerian meal plan with targets, shopping list and swaps (the longest — up to 2 minutes)' },
  { task: 'FLUIDS', label: 'Hydration plan', hint: 'Target, timed cup schedule, tick chart and stop-and-call signs' },
  { task: 'PREVENT', label: 'Plan after healing', hint: 'Prevention of relapse' },
  { task: 'HANDOUT', label: 'Patient handout', hint: 'One page at a reading age of about 11, in the language chosen' },
];
export const DRAFT_LANGUAGES = ['English', 'Nigerian Pidgin', 'Igbo', 'Yoruba', 'Hausa'];

export function ScdClaudeDraft({ patientId, ageYears, sex, answers, app, trend, hasReview, onSaved }: {
  patientId: string;
  ageYears: number | null;
  sex: string | null;
  answers: Record<string, any> | null;
  app: Record<string, any> | null;
  trend: any[];
  hasReview: boolean;
  onSaved?: () => void;
}) {
  const [task, setTask] = useState<ScdDraftTask>(hasReview ? 'PLAN' : 'NEW');
  const [language, setLanguage] = useState('English');
  const [note, setNote] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<(ScdDraftResponse & { language: string | null; note: string | null }) | null>(null);
  const [saving, setSaving] = useState(false);

  const run = async () => {
    if (!navigator.onLine) { setError('Claude needs a connection. The app\'s own plan above works offline.'); return; }
    setBusy(true); setError(null); setResult(null);
    try {
      const r = await sickleCellUlcerService.draftWithClaude({
        patient_id: patientId, task, language: task === 'HANDOUT' ? language : undefined,
        age_years: ageYears, sex, answers: answers || {}, app: app || undefined, trend, note: note.trim() || undefined,
      });
      setResult({ ...r, language: task === 'HANDOUT' ? language : null, note: note.trim() || null });
    } catch (e: any) {
      setError(String(e?.message || 'The draft failed').replace(/^\[HTTP \d+\]\s*/, ''));
    } finally { setBusy(false); }
  };

  const save = async () => {
    if (!result) return;
    setSaving(true);
    try {
      await sickleCellUlcerService.saveAssessment({
        patient_id: patientId, scores: {}, total_score: 0, max_score: 0, readiness: 'Claude draft',
        notes: result.draft,
        clinical: { task: result.task, language: result.language, model: result.model, prompt_version: result.prompt_version, deidentified: result.deidentified, clinician_note: result.note },
      } as any);
      toast.success('Draft saved to this patient\'s sickle cell ulcer records');
      onSaved?.();
    } catch (e: any) { toast.error(e.message || 'Save failed'); } finally { setSaving(false); }
  };

  const hint = DRAFT_TASKS.find(t => t.task === task)?.hint;

  return (
    <div className="bg-white border border-violet-200 rounded-lg p-4 space-y-3" data-testid="scd-claude-draft">
      <h2 className="font-semibold text-gray-800 flex items-center gap-2"><Sparkles className="h-4 w-4 text-violet-600" /> Draft with Claude</h2>
      <p className="text-xs text-gray-500">
        Claude follows the unit's sickle cell leg ulcer protocol word for word, using {hasReview ? 'the latest sickle cell ulcer review' : 'only what you type below — complete a review first for a useful draft'} and the app's own calculations.
        Names, hospital numbers and phone numbers are removed before sending. The draft is for the clinician to check; it changes nothing in the record.
      </p>
      <div className="grid sm:grid-cols-3 gap-3">
        <label className="text-xs text-gray-600">Task
          <select value={task} onChange={e => setTask(e.target.value as ScdDraftTask)} className="mt-1 w-full rounded-md border border-gray-300 px-2 py-2 text-sm">
            {DRAFT_TASKS.map(t => <option key={t.task} value={t.task}>{t.label} ({t.task})</option>)}
          </select>
        </label>
        {task === 'HANDOUT' && (
          <label className="text-xs text-gray-600">Language
            <select value={language} onChange={e => setLanguage(e.target.value)} className="mt-1 w-full rounded-md border border-gray-300 px-2 py-2 text-sm">
              {DRAFT_LANGUAGES.map(l => <option key={l}>{l}</option>)}
            </select>
          </label>
        )}
        <label className={`text-xs text-gray-600 ${task === 'HANDOUT' ? '' : 'sm:col-span-2'}`}>Anything to add (optional — no names)
          <input value={note} onChange={e => setNote(e.target.value)} placeholder="e.g. budget ₦2,000 a day; Muslim, no pork; works as a trader standing all day"
            className="mt-1 w-full rounded-md border border-gray-300 px-2 py-2 text-sm" />
        </label>
      </div>
      {hint && <p className="text-[11px] text-gray-500">{hint}</p>}
      {task === 'HANDOUT' && language !== 'English' && <p className="text-[11px] text-amber-800">A fluent {language} speaker must check the translation before it is given to the patient.</p>}
      <button onClick={run} disabled={busy} data-testid="scd-claude-run"
        className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-violet-600 text-white text-sm font-semibold hover:bg-violet-700 disabled:opacity-50">
        {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />} {busy ? 'Claude is drafting… (up to 2 minutes)' : 'Draft with Claude'}
      </button>
      {error && <p className="text-sm text-red-700" role="alert">{error}</p>}
      {result && (
        <div className="rounded-lg border border-violet-200 bg-violet-50/40 p-3 space-y-2" data-testid="scd-claude-result">
          <p className="text-xs font-semibold text-violet-900">DRAFT for clinician review — check every number against the app's calculations above. Claude can be wrong.</p>
          <div className="prose-sm text-sm text-gray-800 max-w-none overflow-x-auto"><Blocks blocks={parseBlocks(result.draft)} /></div>
          <p className="text-[11px] text-gray-500">{result.model} · protocol {result.prompt_version} · identifiers removed before sending</p>
          <div className="flex flex-wrap gap-2">
            <button onClick={save} disabled={saving} className="inline-flex items-center gap-1.5 px-3 py-1.5 text-sm rounded-lg bg-primary-600 text-white disabled:opacity-50">
              {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />} Save draft to the record
            </button>
            <button onClick={() => { navigator.clipboard?.writeText(result.draft); toast.success('Copied'); }} className="inline-flex items-center gap-1.5 px-3 py-1.5 text-sm rounded-lg border">
              <Copy className="h-4 w-4" /> Copy
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default ScdClaudeDraft;
