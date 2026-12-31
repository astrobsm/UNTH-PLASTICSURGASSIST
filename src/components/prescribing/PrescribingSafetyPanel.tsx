/**
 * The prescribing safety gate, used wherever medicines are prescribed or
 * planned. Nothing can be prescribed until the patient's screen — G6PD,
 * sulfonamide allergy, peptic ulcer disease and the rest — has been ticked and
 * saved; then every medicine is checked against it. An "avoid" needs a written
 * reason to proceed.
 */
import React from 'react';
import { AlertTriangle, CheckCircle2, ShieldAlert, ShieldCheck, Pencil } from 'lucide-react';
import {
  SAFETY_CONDITIONS, CONDITION_LABEL, checkMedications, screenFromRecord, screenSummary,
  type ConditionId, type PrescribingScreen, type SafetyFinding,
} from '../../clinical/prescribing/safety';
import { checkAntimicrobialCombinations, type AntimicrobialWarning } from '../../clinical/prescribing/antimicrobialCombos';
import { getScreen, saveScreen } from '../../services/prescribingScreenService';
import { MIN_REASON, needsReason, resultFacts, resultFlags, resultOverrideText } from '../../clinical/prescribing/resultRules';
import { usePatientResults } from '../../services/patientResultsService';
import { ResultRxWarnings } from './ResultRxWarnings';

export interface SafetyGateState {
  /** The screen is saved and every "avoid" has a reason: prescribing may go ahead. */
  ready: boolean;
  /** The screen and any overrides, to append to the prescription's notes. */
  summary: string;
  findings: SafetyFinding[];
  /** Per medicine: why it is prescribed despite an "avoid", for that medicine's own record. */
  overridesByMedication: Record<string, string>;
}

/** Add a medicine's override reason to its instructions. */
export function withOverride(instructions: string, medication: string, state: SafetyGateState): string {
  const o = state.overridesByMedication[medication];
  return o ? [instructions, `SAFETY OVERRIDE — ${o}`].filter(Boolean).join(' | ') : instructions;
}

interface Props {
  patientId?: string | number | null;
  /** The record's allergy and comorbidity text, used to suggest ticks. */
  allergyText?: string;
  comorbidityText?: string;
  /** The medicines being prescribed (names). */
  medications: string[];
  onChange: (state: SafetyGateState) => void;
  className?: string;
  /** Age in years, for the antimicrobial age rules (neonate, child); unknown → skipped. */
  ageYears?: number | null;
  /** Medicines the patient is already on (not being prescribed now), checked in combination. */
  otherMedications?: string[];
}

const GROUPS = [...new Set(SAFETY_CONDITIONS.map((c) => c.group))];

export function PrescribingSafetyPanel({ patientId, allergyText = '', comorbidityText = '', medications, onChange, className = '', ageYears = null, otherMedications = [] }: Props) {
  const [screen, setScreen] = React.useState<PrescribingScreen | null>(null);
  const [loading, setLoading] = React.useState(true);
  const [editing, setEditing] = React.useState(false);
  const [draft, setDraft] = React.useState<PrescribingScreen>({ conditions: [], otherAllergies: '' });
  const [confirmed, setConfirmed] = React.useState(false);
  const [saving, setSaving] = React.useState(false);
  const [error, setError] = React.useState('');
  const [overrides, setOverrides] = React.useState<Record<string, string>>({});

  React.useEffect(() => {
    let live = true;
    if (patientId == null || patientId === '') { setLoading(false); setScreen(null); return; }
    setLoading(true);
    getScreen(patientId).then((s) => {
      if (!live) return;
      setScreen(s);
      setEditing(!s);
      setDraft(s ?? screenFromRecord(allergyText, comorbidityText));
      setConfirmed(false);
      setLoading(false);
    });
    return () => { live = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [patientId]);

  const medsKey = medications.join('|');
  const findings = React.useMemo(() => checkMedications(medications, editing ? null : screen), [medsKey, screen, editing]); // eslint-disable-line react-hooks/exhaustive-deps
  const avoid = findings.filter((f) => f.level === 'avoid');
  // Antimicrobial combinations: warnings only, never part of "ready".
  const otherKey = otherMedications.join('|');
  const combos = React.useMemo<AntimicrobialWarning[]>(
    () => checkAntimicrobialCombinations([...medications, ...otherMedications], { ageYears }),
    [medsKey, otherKey, ageYears], // eslint-disable-line react-hooks/exhaustive-deps
  );
  const keyOf = (f: SafetyFinding) => `${f.medication} (${f.conditionLabel})`;
  // Results-aware prescribing: each medicine against the latest results (warn; continue with a reason).
  const res = usePatientResults(patientId);
  const [resultReasons, setResultReasons] = React.useState<Record<string, string>>({});
  const facts = React.useMemo(() => resultFacts(res.records, {
    ageYears: res.patient?.ageYears ?? ageYears, sex: res.patient?.sex ?? null, heightCm: res.patient?.heightCm ?? null, surgeries: res.patient?.surgeries ?? [],
  }), [res.records, res.patient, ageYears]);
  const rFlags = React.useMemo(() => resultFlags(medications, facts), [medsKey, facts]); // eslint-disable-line react-hooks/exhaustive-deps
  const resultsReady = rFlags.filter(needsReason).every((f) => (resultReasons[f.id] || '').trim().length >= MIN_REASON);
  const ready = !!screen && !editing && resultsReady && avoid.every((f) => (overrides[keyOf(f)] || '').trim().length >= 5);

  const onChangeRef = React.useRef(onChange);
  onChangeRef.current = onChange;
  React.useEffect(() => {
    const byMed: Record<string, string> = {};
    for (const f of avoid) {
      const why = (overrides[keyOf(f)] || '').trim();
      if (why) byMed[f.medication] = [byMed[f.medication], `prescribed despite ${f.conditionLabel}: ${why}`].filter(Boolean).join('; ');
    }
    const resultLines = resultOverrideText(rFlags, resultReasons);
    for (const [m, line] of Object.entries(resultLines)) byMed[m] = [byMed[m], line].filter(Boolean).join('; ');
    onChangeRef.current({
      ready,
      summary: screen ? [screenSummary(screen, Object.fromEntries(avoid.map((f) => [keyOf(f), overrides[keyOf(f)] || '']))), ...Object.values(resultLines)].join(' ') : '',
      findings,
      overridesByMedication: byMed,
    });
  }, [ready, screen, findings, overrides, rFlags, resultReasons]); // eslint-disable-line react-hooks/exhaustive-deps

  const toggle = (id: ConditionId) => setDraft((d) => {
    let next = d.conditions.includes(id) ? d.conditions.filter((c) => c !== id) : [...d.conditions, id];
    if (id === 'g6pd_deficient' && next.includes(id)) next = next.filter((c) => c !== 'g6pd_unknown');
    if (id === 'g6pd_unknown' && next.includes(id)) next = next.filter((c) => c !== 'g6pd_deficient');
    return { ...d, conditions: next };
  });

  const save = async () => {
    if (patientId == null || !confirmed || saving) return;
    setSaving(true);
    setError('');
    try {
      const saved = await saveScreen(patientId, draft);
      setScreen(saved);
      setEditing(false);
    } catch (e: any) {
      setError(e?.message || 'Could not save the screen');
    } finally {
      setSaving(false);
    }
  };

  if (patientId == null || patientId === '') {
    return <div className={`rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm text-amber-900 ${className}`}>Choose the patient first: the prescribing safety screen is the patient’s.</div>;
  }
  if (loading) return <div className={`h-16 rounded-lg bg-gray-100 animate-pulse ${className}`} aria-label="Loading the safety screen" />;

  if (editing) {
    return (
      <section className={`rounded-xl border-2 border-amber-300 bg-amber-50/60 p-4 ${className}`} aria-label="Prescribing safety screen">
        <h4 className="flex items-center gap-2 font-semibold text-amber-900"><ShieldAlert className="h-5 w-5" /> Prescribing safety screen — required before prescribing</h4>
        <p className="mt-1 text-xs text-amber-900/80">Tick every condition that applies to this patient. Ticks suggested from the recorded allergies are pre-filled — check them.</p>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          {GROUPS.map((g) => (
            <fieldset key={g} className="rounded-lg bg-white p-3 border border-amber-100">
              <legend className="px-1 text-xs font-semibold uppercase tracking-wide text-gray-500">{g}</legend>
              {SAFETY_CONDITIONS.filter((c) => c.group === g).map((c) => (
                <label key={c.id} className="flex items-start gap-2 py-1 text-sm">
                  <input type="checkbox" className="mt-0.5 h-4 w-4" checked={draft.conditions.includes(c.id)} onChange={() => toggle(c.id)} />
                  <span>{c.label}{c.hint && <span className="block text-xs text-gray-500">{c.hint}</span>}</span>
                </label>
              ))}
            </fieldset>
          ))}
        </div>
        <label className="mt-3 block text-sm">
          <span className="text-gray-700">Other drug allergies (comma-separated)</span>
          <input className="mt-1 w-full rounded-lg border px-3 py-2 text-sm" value={draft.otherAllergies}
            onChange={(e) => setDraft((d) => ({ ...d, otherAllergies: e.target.value }))} placeholder="e.g. metronidazole, tramadol" />
        </label>
        <label className="mt-3 flex items-start gap-2 text-sm font-medium text-gray-900">
          <input type="checkbox" className="mt-0.5 h-4 w-4" checked={confirmed} onChange={(e) => setConfirmed(e.target.checked)} />
          I have asked about each of these conditions and ticked every one that applies.
        </label>
        {error && <p className="mt-2 text-sm text-red-700">{error}</p>}
        <div className="mt-3 flex gap-2">
          <button type="button" onClick={save} disabled={!confirmed || saving}
            className="rounded-lg bg-amber-600 px-4 py-2 text-sm font-semibold text-white hover:bg-amber-700 disabled:opacity-50">
            {saving ? 'Saving…' : 'Save safety screen'}
          </button>
          {screen && <button type="button" onClick={() => { setEditing(false); setDraft(screen); }} className="rounded-lg border px-4 py-2 text-sm">Cancel</button>}
        </div>
      </section>
    );
  }

  return (
    <section className={`rounded-xl border p-3 ${avoid.length ? 'border-red-300 bg-red-50/50' : 'border-emerald-200 bg-emerald-50/50'} ${className}`} aria-label="Prescribing safety screen">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="min-w-0">
          <h4 className="flex items-center gap-1.5 text-sm font-semibold text-gray-900"><ShieldCheck className="h-4 w-4 text-emerald-700" /> Safety screen</h4>
          <div className="mt-1 flex flex-wrap gap-1">
            {screen!.conditions.length
              ? screen!.conditions.map((c) => <span key={c} className="rounded-full bg-amber-100 px-2 py-0.5 text-xs text-amber-900">{CONDITION_LABEL[c]}</span>)
              : <span className="text-xs text-gray-600">None of the listed conditions</span>}
            {screen!.otherAllergies && <span className="rounded-full bg-amber-100 px-2 py-0.5 text-xs text-amber-900">Allergies: {screen!.otherAllergies}</span>}
          </div>
          {screen!.screenedAt && <p className="mt-1 text-[11px] text-gray-500">Screened {screen!.screenedBy ? `by ${screen!.screenedBy} ` : ''}on {new Date(screen!.screenedAt).toLocaleDateString()}</p>}
        </div>
        <button type="button" onClick={() => { setDraft(screen!); setConfirmed(false); setEditing(true); }} className="flex items-center gap-1 text-xs text-indigo-700 hover:underline">
          <Pencil className="h-3.5 w-3.5" /> Update screen
        </button>
      </div>

      {findings.length > 0 ? (
        <ul className="mt-3 space-y-2">
          {findings.map((f) => (
            <li key={keyOf(f)} className={`rounded-lg border p-2.5 text-sm ${f.level === 'avoid' ? 'border-red-300 bg-white' : 'border-amber-200 bg-white'}`}>
              <div className="flex items-start gap-2">
                <AlertTriangle className={`mt-0.5 h-4 w-4 shrink-0 ${f.level === 'avoid' ? 'text-red-600' : 'text-amber-600'}`} />
                <div className="min-w-0">
                  <p className="font-medium">
                    <span className={`mr-1.5 rounded px-1.5 text-[11px] uppercase ${f.level === 'avoid' ? 'bg-red-600 text-white' : 'bg-amber-200 text-amber-900'}`}>{f.level}</span>
                    {f.medication} — {f.conditionLabel}
                  </p>
                  <p className="text-gray-700">{f.reason}.{f.advice ? ` ${f.advice}` : ''}</p>
                  {f.level === 'avoid' && (
                    <input className="mt-1.5 w-full rounded border px-2 py-1 text-sm" aria-label={`Reason to prescribe ${f.medication} despite ${f.conditionLabel}`}
                      placeholder="To prescribe anyway, give the reason (recorded on the prescription)"
                      value={overrides[keyOf(f)] || ''} onChange={(e) => setOverrides((o) => ({ ...o, [keyOf(f)]: e.target.value }))} />
                  )}
                </div>
              </div>
            </li>
          ))}
        </ul>
      ) : medications.length > 0 ? (
        <p className="mt-2 flex items-center gap-1.5 text-xs text-emerald-800"><CheckCircle2 className="h-4 w-4" /> No conflicts with the safety screen for the medicines listed.</p>
      ) : null}
      <ResultRxWarnings flags={rFlags} reasons={resultReasons} loading={res.loading && medications.length > 0}
        onReason={(id, why) => setResultReasons((r) => ({ ...r, [id]: why }))} />
      {combos.length > 0 && (
        <div className="mt-3" aria-label="Antimicrobial combination check">
          <p className="text-xs font-semibold uppercase tracking-wide text-amber-900">Antimicrobial check — warnings, you may proceed</p>
          <ul className="mt-1 space-y-2">
            {combos.map((w) => (
              <li key={`${w.drugs.join('+')}:${w.reason}`} className="rounded-lg border border-amber-200 bg-white p-2.5 text-sm">
                <div className="flex items-start gap-2">
                  <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                  <div className="min-w-0">
                    <p className="font-medium">
                      <span className="mr-1.5 rounded bg-amber-200 px-1.5 text-[11px] uppercase text-amber-900">{w.severity}</span>
                      {w.drugs.join(' + ')}
                    </p>
                    <p className="text-gray-700">{w.reason}. {w.advice}</p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}

export default PrescribingSafetyPanel;
