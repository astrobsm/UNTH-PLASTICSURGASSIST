/**
 * One condition review (diabetic foot ulcer, …) as a section of the patient's
 * encounter record: the reviews done so far, newest first, with the working
 * diagnosis and scores of each so the course reads down the list — and the
 * button to start the next one.
 *
 * The reviews are ordinary templated encounters (kind 'condition_review'), so
 * they also appear under Clinical Encounters, sign the same way and feed the
 * tracked plan.
 */
import { useCallback, useEffect, useRef, useState } from 'react';
import toast from 'react-hot-toast';
import type { PatientContext } from '../../clinical/clerking/engine';
import { CONDITION_BY_ID } from '../../clinical/conditions';
import { clinicalEncounterService, localDraft, type ClinicalEncounter } from '../../services/clinicalEncounterService';
import { useAuthStore } from '../../store/authStore';
import TemplatedReviewForm, { exportEncounterFullPdf, exportEncounterPdf } from '../clinical/templates/TemplatedReviewForm';

const STATUS: Record<string, string> = {
  draft: 'bg-gray-100 text-gray-700', pending_review: 'bg-amber-100 text-amber-800', signed: 'bg-green-100 text-green-800',
};
const when = (d?: string | null) => (d ? new Date(d).toLocaleString(undefined, { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }) : '');

export function ConditionReviewSection({ conditionId, patientId, patientLabel, ctx, userName, autoStart }: {
  /** Changes each time a Quick Action asks for this review: opens the draft, or a new review. */
  autoStart?: number;
  conditionId: string;
  patientId: string;
  patientLabel: string;
  ctx: PatientContext;
  userName: string;
}) {
  const def = CONDITION_BY_ID[conditionId];
  const { user } = useAuthStore();
  const [all, setAll] = useState<ClinicalEncounter[] | null>(null);
  const [canSign, setCanSign] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [open, setOpen] = useState<{ existing: ClinicalEncounter | null } | null>(null);
  const current = useRef(patientId);

  const load = useCallback(async () => {
    current.current = patientId;
    try {
      const r = await clinicalEncounterService.list(patientId);
      if (current.current !== patientId) return;
      setAll(r.encounters || []);
      setCanSign(!!r.can_sign);
      setError(null);
    } catch {
      if (current.current === patientId) setError(navigator.onLine ? 'Could not load the reviews' : 'Offline — the reviews load when you reconnect');
    }
  }, [patientId]);
  useEffect(() => { setAll(null); load(); }, [load]);
  // A Quick Action opened this section to start the review: once the list is
  // known, continue the clinician's own draft or open a new one.
  const started = useRef<number | undefined>(undefined);
  useEffect(() => {
    if (!autoStart || started.current === autoStart || all === null) return;
    started.current = autoStart;
    const draft = all.find(e => e.encounter_type === 'condition_review' && e.data?.procedureId === conditionId && e.status === 'draft' && String(e.created_by) === String(user?.id));
    setOpen({ existing: draft ?? null });
  }, [autoStart, all, conditionId, user?.id]);

  // Dashboard "Reviews awaiting approval": /patients/:id?section=condition:<id>&review=<encounter id> opens it.
  const linked = useRef<string | null>(null);
  useEffect(() => {
    const want = new URLSearchParams(window.location.search).get('review');
    if (!want || all === null || linked.current === want) return;
    const e = all.find(x => String(x.id) === want && x.encounter_type === 'condition_review' && x.data?.procedureId === conditionId);
    if (e) { linked.current = want; setOpen({ existing: e }); }
  }, [all, conditionId]);

  if (!def) return null;
  const reviews = (all || []).filter(e => e.encounter_type === 'condition_review' && e.data?.procedureId === conditionId && e.status !== 'entered_in_error');
  const myDraft = reviews.find(e => e.status === 'draft' && String(e.created_by) === String(user?.id));
  const deviceDraft = localDraft.load<any>(patientId, `template-condition_review-${conditionId}`);

  return (
    <div className="space-y-3" data-testid={`condition-section-${conditionId}`}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs text-gray-600 max-w-xl">{def.description}</p>
        {myDraft ? (
          <button type="button" onClick={() => setOpen({ existing: myDraft })} className="px-3 py-2 text-sm rounded-lg bg-emerald-700 text-white">Continue your draft</button>
        ) : (
          <button type="button" onClick={() => setOpen({ existing: null })} data-testid={`new-condition-review-${conditionId}`} className="px-3 py-2 text-sm rounded-lg bg-emerald-700 text-white">
            {deviceDraft ? 'Continue (saved on this device)' : `New ${def.short.toLowerCase()} review`}
          </button>
        )}
      </div>

      {error && <p className="text-xs text-amber-700">{error}</p>}
      {!all && !error && <p className="text-xs text-gray-500">Loading…</p>}
      {all && !reviews.length && <p className="text-sm text-gray-500">No {def.short.toLowerCase()} review yet.</p>}

      {reviews.length > 0 && (
        <ul className="divide-y border rounded-lg bg-white">
          {reviews.map(e => (
            <li key={e.id} className="px-3 py-2 flex flex-wrap items-start gap-2">
              <div className="flex-1 min-w-[12rem]">
                <p className="text-sm font-medium text-gray-900">
                  {when(e.created_at)} <span className={`ml-1 text-[11px] px-2 py-0.5 rounded-full capitalize ${STATUS[e.status] || 'bg-gray-100'}`}>{e.status.replace(/_/g, ' ')}</span>
                </p>
                {e.summary?.diagnosis && <p className="text-xs text-gray-700">{e.summary.diagnosis}</p>}
                {Array.isArray(e.summary?.scores) && e.summary.scores.length > 0 && (
                  <p className="text-[11px] text-gray-600">{e.summary.scores.map((s: any) => `${s.label} ${s.value}`).join(' · ')}</p>
                )}
                <p className="text-[11px] text-gray-500">{e.created_by_name || ''}{Array.isArray(e.summary?.plan) ? ` · ${e.summary.plan.length} plan items` : ''}{e.summary?.red_flags?.length ? <span className="text-red-700"> · ⚠ {e.summary.red_flags.length} alert(s)</span> : null}</p>
              </div>
              <div className="flex gap-1.5">
                <button type="button" onClick={() => setOpen({ existing: e })} className="px-2.5 py-1 text-xs rounded border">Open</button>
                <button type="button" onClick={() => { try { exportEncounterPdf(e, patientLabel, ctx); } catch { toast.error('Could not make the PDF'); } }} className="px-2.5 py-1 text-xs rounded border">⬇ PDF</button>
                <button type="button" onClick={() => { try { exportEncounterFullPdf(e, patientLabel, ctx); } catch { toast.error('Could not make the PDF'); } }} title="Every answer, score and guideline basis" className="px-2.5 py-1 text-xs rounded border text-gray-600">Full record</button>
              </div>
            </li>
          ))}
        </ul>
      )}

      {open && (
        <TemplatedReviewForm patientId={patientId} patientLabel={patientLabel} ctx={ctx} userName={userName} canSign={canSign}
          encounters={all || []} existing={open.existing} initialKind="condition_review" initialProcedureId={conditionId}
          onClose={() => setOpen(null)} onSaved={load} />
      )}
    </div>
  );
}

export default ConditionReviewSection;
