/**
 * STOP-BANG, airway, frailty, falls and Waterlow for one patient.
 *
 * Each score is a card: the last saved result at the top (who, when, band),
 * and the questions underneath, opened already filled with the last answers so
 * a reassessment on the ward is a change of one or two ticks. Saving appends
 * a new row (risk_assessments keeps every score, so the trend is there).
 *
 * The scoring is in services/clinicalScores; this file only asks and shows.
 */
import { useEffect, useMemo, useState } from 'react';
import { ChevronDown, ChevronRight, Save, Loader2, AlertTriangle, CheckCircle2 } from 'lucide-react';
import toast from 'react-hot-toast';
import { apiClient } from '../../services/apiClient';
import {
  ScoreType, ScoreResult, Band, SCORE_TITLES,
  STOP_BANG_ITEMS, scoreStopBang, StopBangAnswers,
  AIRWAY_FLAGS, AIRWAY_NOTES, scoreAirway, AirwayAnswers,
  CFS_LEVELS, scoreFrailty,
  MORSE_AID, MORSE_GAIT, scoreMorse, MorseAnswers,
  WATERLOW_BUILD, WATERLOW_SKIN, WATERLOW_WEIGHT_LOSS, WATERLOW_CONTINENCE, WATERLOW_MOBILITY,
  WATERLOW_TISSUE, WATERLOW_SURGERY, scoreWaterlow, WaterlowAnswers, waterlowAgePoints,
  ageFrom, sexOf,
} from '../../services/clinicalScores';

export const BAND_STYLE: Record<Band, string> = {
  low: 'bg-green-50 text-green-800 border-green-200',
  moderate: 'bg-amber-50 text-amber-800 border-amber-200',
  high: 'bg-red-50 text-red-800 border-red-200',
  very_high: 'bg-red-100 text-red-900 border-red-300',
};

interface Saved {
  id: number;
  assessment_type: ScoreType;
  assessment_data: any;
  total_score: number | null;
  risk_level: Band | null;
  assessed_by?: string;
  assessed_at?: string;
  created_at?: string;
}

interface Props {
  patient: any;
  types: ScoreType[];
  /** Open every card on load (a dedicated page); embedded uses start closed. */
  startOpen?: boolean;
}

function compute(type: ScoreType, a: any, age: number | null): ScoreResult {
  switch (type) {
    case 'stop_bang': return scoreStopBang(a);
    case 'airway': return scoreAirway(a);
    case 'frailty_cfs': return scoreFrailty(a.level, age);
    case 'morse_falls': return scoreMorse(a);
    case 'waterlow': return scoreWaterlow({ ...a, ageYears: age });
  }
}

/** What can be filled in from the record before anyone asks. */
function startingAnswers(type: ScoreType, patient: any, age: number | null): any {
  const sex = sexOf(patient);
  if (type === 'stop_bang') return { male: sex === 'male', ageOver50: age != null && age > 50 };
  if (type === 'waterlow') return { sex };
  return {};
}

export default function RiskScoresPanel({ patient, types, startOpen = false }: Props) {
  const patientId = patient?.id != null ? String(patient.id) : '';
  const age = useMemo(() => ageFrom(patient?.dob || patient?.date_of_birth), [patient]);
  const [saved, setSaved] = useState<Partial<Record<ScoreType, Saved>>>({});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!patientId) return;
    let live = true;
    setLoading(true);
    apiClient.getRiskAssessments(patientId)
      .then((rows: Saved[]) => {
        if (!live) return;
        // Newest first from the server: keep the first of each type.
        const latest: Partial<Record<ScoreType, Saved>> = {};
        for (const r of rows || []) if (types.includes(r.assessment_type) && !latest[r.assessment_type]) latest[r.assessment_type] = r;
        setSaved(latest);
      })
      .catch(() => { /* offline: the cards still open, empty */ })
      .finally(() => { if (live) setLoading(false); });
    return () => { live = false; };
  }, [patientId, types.join(',')]);

  if (!patientId) return null;
  return (
    <div className="space-y-3" data-testid="risk-scores-panel">
      {loading && <p className="text-xs text-gray-500 flex items-center gap-1"><Loader2 className="h-3 w-3 animate-spin" /> Loading the last scores…</p>}
      {types.map(t => (
        <ScoreCard
          key={t}
          type={t}
          patientId={patientId}
          age={age}
          last={saved[t]}
          initial={saved[t]?.assessment_data || startingAnswers(t, patient, age)}
          startOpen={startOpen}
          onSaved={(row) => setSaved(s => ({ ...s, [t]: row }))}
        />
      ))}
      <p className="text-[11px] text-gray-500">Bands and suggested actions follow the published tools and are for the consultant to confirm against unit policy.</p>
    </div>
  );
}

function ScoreCard({ type, patientId, age, last, initial, startOpen, onSaved }: {
  type: ScoreType; patientId: string; age: number | null; last?: Saved; initial: any; startOpen: boolean;
  onSaved: (row: Saved) => void;
}) {
  const [open, setOpen] = useState(startOpen);
  const [answers, setAnswers] = useState<any>(initial);
  const [saving, setSaving] = useState(false);
  // When the last score arrives after the card mounted, start from it.
  useEffect(() => { setAnswers(initial); }, [last?.id]);
  const result = compute(type, answers, age);
  const set = (patch: any) => setAnswers((a: any) => ({ ...a, ...patch }));

  const save = async () => {
    setSaving(true);
    try {
      const row = await apiClient.createRiskAssessment({
        patient_id: patientId,
        assessment_type: type,
        assessment_data: answers,
        total_score: result.score,
        risk_level: result.band,
        recommendations: [result.label, ...result.actions].join('\n'),
      });
      if (row && row.id) {
        onSaved(row);
        toast.success(`${SCORE_TITLES[type]} saved`);
      } else {
        toast.success('Saved on this device; it will send when the connection is back');
      }
      setOpen(false);
    } catch (e: any) {
      toast.error(e?.message || 'Could not save the score');
    } finally {
      setSaving(false);
    }
  };

  const when = last ? new Date(last.assessed_at || last.created_at || '') : null;
  return (
    <div className="border border-gray-200 rounded-lg bg-white" data-testid={`score-${type}`}>
      <button type="button" onClick={() => setOpen(o => !o)} className="w-full flex items-center gap-2 p-3 text-left">
        {open ? <ChevronDown className="h-4 w-4 text-gray-500" /> : <ChevronRight className="h-4 w-4 text-gray-500" />}
        <span className="font-semibold text-gray-900 flex-1">{SCORE_TITLES[type]}</span>
        {last && last.risk_level ? (
          <span className={`text-xs px-2 py-0.5 rounded-full border ${BAND_STYLE[last.risk_level] || BAND_STYLE.low}`}>
            {last.total_score ?? '–'} · {when && !isNaN(when.getTime()) ? when.toLocaleDateString() : ''}
          </span>
        ) : (
          <span className="text-xs px-2 py-0.5 rounded-full border border-gray-300 text-gray-600">Not done</span>
        )}
      </button>
      {open && (
        <div className="px-3 pb-3 space-y-3">
          {last && <p className="text-xs text-gray-500">Opened with the last answers{last.assessed_by ? ` (${last.assessed_by})` : ''}. Change what is different today.</p>}
          {type === 'stop_bang' && <StopBangForm a={answers} set={set} />}
          {type === 'airway' && <AirwayForm a={answers} set={set} />}
          {type === 'frailty_cfs' && <FrailtyForm a={answers} set={set} />}
          {type === 'morse_falls' && <MorseForm a={answers} set={set} />}
          {type === 'waterlow' && <WaterlowForm a={answers} set={set} age={age} />}
          <ResultBox r={result} />
          <button type="button" onClick={save} disabled={saving} className="btn btn-primary flex items-center gap-2">
            {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />} Save score
          </button>
        </div>
      )}
    </div>
  );
}

export function ResultBox({ r }: { r: ScoreResult & { flags?: string[] } }) {
  return (
    <div className={`border rounded-lg p-3 ${BAND_STYLE[r.band]}`} data-testid="score-result">
      <div className="flex items-center gap-2 font-semibold">
        {r.band === 'low' ? <CheckCircle2 className="h-4 w-4" /> : <AlertTriangle className="h-4 w-4" />}
        <span>{r.label}{r.score != null ? ` — ${r.score}` : ''}</span>
      </div>
      {r.flags && r.flags.length > 0 && <p className="text-sm mt-1">Red flags: {r.flags.join('; ')}</p>}
      {r.actions.length > 0 && (
        <ul className="list-disc ml-5 mt-1 text-sm space-y-0.5">{r.actions.map(x => <li key={x}>{x}</li>)}</ul>
      )}
    </div>
  );
}

const Check = ({ checked, onChange, label, hint }: { checked: boolean; onChange: (v: boolean) => void; label: string; hint?: string }) => (
  <label className="flex items-start gap-2 py-1 cursor-pointer">
    <input type="checkbox" className="mt-1" checked={checked} onChange={e => onChange(e.target.checked)} />
    <span className="text-sm"><span className="font-medium text-gray-900">{label}</span>{hint ? <span className="block text-xs text-gray-500">{hint}</span> : null}</span>
  </label>
);

function Choice<T extends string>({ label, value, options, onChange }: {
  label: string; value?: T; options: readonly { value: T; label: string; points: number }[]; onChange: (v: T) => void;
}) {
  return (
    <div>
      <p className="text-sm font-medium text-gray-900 mb-1">{label}</p>
      <div className="flex flex-wrap gap-1.5">
        {options.map(o => (
          <button
            type="button"
            key={o.value}
            onClick={() => onChange(o.value)}
            className={`text-xs px-2.5 py-1.5 rounded-full border ${value === o.value ? 'bg-blue-600 text-white border-blue-600' : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'}`}
          >
            {o.label} <span className="opacity-70">({o.points})</span>
          </button>
        ))}
      </div>
    </div>
  );
}

function StopBangForm({ a, set }: { a: StopBangAnswers; set: (p: any) => void }) {
  return (
    <div className="grid sm:grid-cols-2 gap-x-4">
      {STOP_BANG_ITEMS.map(i => <Check key={i.key} label={i.label} hint={i.hint} checked={!!a[i.key]} onChange={v => set({ [i.key]: v })} />)}
    </div>
  );
}

function AirwayForm({ a, set }: { a: AirwayAnswers; set: (p: any) => void }) {
  const opts = [1, 2, 3, 4].map(n => ({ value: String(n), label: ['I', 'II', 'III', 'IV'][n - 1], points: n }));
  return (
    <div className="space-y-2">
      <Choice label="Mallampati class" value={a.mallampati ? String(a.mallampati) : undefined} options={opts} onChange={v => set({ mallampati: Number(v) })} />
      <div className="grid sm:grid-cols-2 gap-x-4">
        {AIRWAY_FLAGS.map(i => <Check key={i.key} label={i.label} checked={!!a[i.key]} onChange={v => set({ [i.key]: v })} />)}
        {AIRWAY_NOTES.map(i => <Check key={i.key} label={i.label} hint="Harder mask ventilation" checked={!!a[i.key]} onChange={v => set({ [i.key]: v })} />)}
      </div>
    </div>
  );
}

function FrailtyForm({ a, set }: { a: { level?: number }; set: (p: any) => void }) {
  return (
    <div className="space-y-1">
      <p className="text-xs text-gray-500">Score how they were two weeks before this illness, not how they are on the ward today.</p>
      {CFS_LEVELS.map(l => (
        <label key={l.level} className={`flex items-start gap-2 p-2 rounded border cursor-pointer ${a.level === l.level ? 'border-blue-500 bg-blue-50' : 'border-gray-200'}`}>
          <input type="radio" name="cfs" className="mt-1" checked={a.level === l.level} onChange={() => set({ level: l.level })} />
          <span className="text-sm"><span className="font-medium">{l.level}. {l.name}</span><span className="block text-xs text-gray-600">{l.description}</span></span>
        </label>
      ))}
    </div>
  );
}

function MorseForm({ a, set }: { a: MorseAnswers; set: (p: any) => void }) {
  return (
    <div className="space-y-2">
      <div className="grid sm:grid-cols-2 gap-x-4">
        <Check label="Fallen in the last 3 months, or on this admission (25)" checked={!!a.historyOfFalling} onChange={v => set({ historyOfFalling: v })} />
        <Check label="More than one diagnosis (15)" checked={!!a.secondaryDiagnosis} onChange={v => set({ secondaryDiagnosis: v })} />
        <Check label="IV line or heparin lock (20)" checked={!!a.ivAccess} onChange={v => set({ ivAccess: v })} />
        <Check label="Overestimates or forgets their limits (15)" checked={!!a.forgetsLimitations} onChange={v => set({ forgetsLimitations: v })} />
      </div>
      <Choice label="Walking aid" value={a.ambulatoryAid} options={MORSE_AID} onChange={v => set({ ambulatoryAid: v })} />
      <Choice label="Gait" value={a.gait} options={MORSE_GAIT} onChange={v => set({ gait: v })} />
    </div>
  );
}

function WaterlowForm({ a, set, age }: { a: WaterlowAnswers; set: (p: any) => void; age: number | null }) {
  const toggle = (key: 'skin' | 'tissueMalnutrition', v: string) => {
    const cur: string[] = (a as any)[key] || [];
    set({ [key]: cur.includes(v) ? cur.filter(x => x !== v) : [...cur, v] });
  };
  return (
    <div className="space-y-3">
      <Choice label="Build for height" value={a.build} options={WATERLOW_BUILD} onChange={v => set({ build: v })} />
      <div>
        <p className="text-sm font-medium text-gray-900 mb-1">Skin in risk areas (tick all that apply)</p>
        <div className="flex flex-wrap gap-1.5">
          {WATERLOW_SKIN.map(o => (
            <button type="button" key={o.value} onClick={() => toggle('skin', o.value)}
              className={`text-xs px-2.5 py-1.5 rounded-full border ${(a.skin || []).includes(o.value) ? 'bg-blue-600 text-white border-blue-600' : 'bg-white text-gray-700 border-gray-300'}`}>
              {o.label} <span className="opacity-70">({o.points})</span>
            </button>
          ))}
        </div>
      </div>
      <Choice label="Sex" value={a.sex} options={[{ value: 'male', label: 'Male', points: 1 }, { value: 'female', label: 'Female', points: 2 }] as const} onChange={v => set({ sex: v })} />
      <p className="text-xs text-gray-600">Age: {age != null ? `${age} years (${waterlowAgePoints(age)})` : 'no date of birth on the record (0)'}</p>
      <Choice label="Recent weight loss" value={a.weightLoss} options={WATERLOW_WEIGHT_LOSS} onChange={v => set({ weightLoss: v })} />
      <Check label="Eating poorly or poor appetite (1)" checked={!!a.eatingPoorly} onChange={v => set({ eatingPoorly: v })} />
      <Choice label="Continence" value={a.continence} options={WATERLOW_CONTINENCE} onChange={v => set({ continence: v })} />
      <Choice label="Mobility" value={a.mobility} options={WATERLOW_MOBILITY} onChange={v => set({ mobility: v })} />
      <div>
        <p className="text-sm font-medium text-gray-900 mb-1">Special risks: tissue malnutrition (tick all that apply)</p>
        <div className="flex flex-wrap gap-1.5">
          {WATERLOW_TISSUE.map(o => (
            <button type="button" key={o.value} onClick={() => toggle('tissueMalnutrition', o.value)}
              className={`text-xs px-2.5 py-1.5 rounded-full border ${(a.tissueMalnutrition || []).includes(o.value) ? 'bg-blue-600 text-white border-blue-600' : 'bg-white text-gray-700 border-gray-300'}`}>
              {o.label} <span className="opacity-70">({o.points})</span>
            </button>
          ))}
        </div>
      </div>
      <Choice
        label="Neurological deficit (diabetes, MS, stroke, motor or sensory loss, paraplegia)"
        value={String(a.neuroDeficit || 0) as any}
        options={[{ value: '0', label: 'None', points: 0 }, { value: '4', label: 'Mild', points: 4 }, { value: '5', label: 'Moderate', points: 5 }, { value: '6', label: 'Severe', points: 6 }] as const}
        onChange={v => set({ neuroDeficit: Number(v) })}
      />
      <Choice label="Major surgery or trauma" value={a.surgery} options={WATERLOW_SURGERY} onChange={v => set({ surgery: v })} />
      <Check label="Cytotoxics, long-term or high-dose steroids, or anti-inflammatories (4)" checked={!!a.highRiskMedication} onChange={v => set({ highRiskMedication: v })} />
    </div>
  );
}
