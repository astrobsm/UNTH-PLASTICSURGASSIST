/**
 * Weekly reviews of the units invited into the patient's MDT from a signed
 * condition review (owner, 30 Dec 2026): from the day the unit was added, an
 * entry every 7 days — overdue, due today or upcoming — that staff tick Done
 * (with a note) or Missed. It stops when the unit signs off (Close) or the
 * patient is discharged. Shown on the patient's timelines.
 */
import { useCallback, useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { reviewReferralsService, type UnitReview, type UnitReviewSlot } from '../../services/reviewReferralsService';

const TONE: Record<UnitReviewSlot['status'], string> = {
  overdue: 'bg-red-100 text-red-800 border-red-200',
  due: 'bg-amber-100 text-amber-800 border-amber-200',
  upcoming: 'bg-blue-50 text-blue-800 border-blue-200',
  done: 'bg-emerald-50 text-emerald-800 border-emerald-200',
  missed: 'bg-gray-100 text-gray-600 border-gray-200',
};
const fmt = (d: string) => new Date(`${d}T00:00:00`).toLocaleDateString(undefined, { day: '2-digit', month: 'short', year: 'numeric' });

export function UnitWeeklyReviews({ patientId, compact = false }: { patientId: string | number; compact?: boolean }) {
  const [reviews, setReviews] = useState<UnitReview[] | null>(null);
  const [busy, setBusy] = useState<string | null>(null);
  const load = useCallback(async () => {
    try { setReviews(await reviewReferralsService.unitReviews(String(patientId))); } catch { setReviews([]); }
  }, [patientId]);
  useEffect(() => { void load(); }, [load]);

  const mark = async (r: UnitReview, s: UnitReviewSlot, status: 'done' | 'missed') => {
    const note = status === 'done' ? window.prompt(`${r.unit} — week ${s.week} (${fmt(s.due_date)}): what did the unit advise?`, '') : '';
    if (status === 'done' && note === null) return;
    setBusy(`${r.id}:${s.due_date}`);
    try { await reviewReferralsService.markWeek(r.id, s.due_date, status, note || undefined); await load(); }
    catch (e: any) { toast.error(String(e?.message || 'Could not save').replace(/^\[HTTP \d+\]\s*/, '')); }
    finally { setBusy(null); }
  };
  const close = async (r: UnitReview) => {
    const reason = window.prompt(`Stop the weekly ${r.unit} review? Give the reason (e.g. signed off by the unit):`, 'Signed off by the unit');
    if (!reason) return;
    setBusy(`close:${r.id}`);
    try { await reviewReferralsService.close(r.id, reason); await load(); }
    catch (e: any) { toast.error(String(e?.message || 'Could not close').replace(/^\[HTTP \d+\]\s*/, '')); }
    finally { setBusy(null); }
  };

  if (!reviews || reviews.length === 0) return null;
  return (
    <div className="rounded-lg border border-indigo-200 bg-indigo-50/40 p-2 mb-3 text-xs" data-testid="unit-weekly-reviews">
      <p className="font-semibold text-indigo-900 mb-1">MDT units — weekly reviews</p>
      <ul className="space-y-2">
        {reviews.map(r => {
          const slots = compact ? r.slots.filter(s => s.status !== 'done' && s.status !== 'missed').slice(-3) : r.slots;
          return (
            <li key={r.id} className="bg-white border rounded p-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-medium text-sm">{r.unit} weekly review</span>
                <span className="text-gray-500">from {fmt(r.start_date)}</span>
                {r.status === 'closed' && <span className="px-1.5 py-0.5 rounded bg-gray-100 text-gray-700">closed{r.closed_reason ? `: ${r.closed_reason}` : ''}</span>}
                {r.discharged_on && <span className="px-1.5 py-0.5 rounded bg-gray-100 text-gray-700">stopped at discharge ({fmt(r.discharged_on)})</span>}
                {r.status === 'active' && !r.discharged_on && (
                  <button type="button" disabled={!!busy} onClick={() => close(r)} className="ml-auto px-2 py-0.5 rounded border border-gray-300 text-gray-700 disabled:opacity-50">Unit signed off — stop</button>
                )}
              </div>
              {slots.length === 0 ? <p className="text-gray-500 mt-1">First weekly review on {fmt(r.start_date)} + 7 days.</p> : (
                <ul className="mt-1 space-y-1">
                  {slots.map(s => (
                    <li key={s.due_date} className={`flex flex-wrap items-center gap-2 border rounded px-2 py-1 ${TONE[s.status]}`} data-testid="unit-review-slot">
                      <span className="font-medium">Week {s.week} · {fmt(s.due_date)}</span>
                      <span>{s.status}</span>
                      {s.note && <span className="text-gray-700">— {s.note}</span>}
                      {s.by && <span className="text-gray-500">({s.by})</span>}
                      {['overdue', 'due', 'upcoming'].includes(s.status) && r.status === 'active' && (
                        <span className="ml-auto flex gap-1">
                          <button type="button" disabled={!!busy} onClick={() => mark(r, s, 'done')} className="px-2 py-0.5 rounded border border-emerald-400 text-emerald-800 bg-white disabled:opacity-50">Done</button>
                          <button type="button" disabled={!!busy} onClick={() => mark(r, s, 'missed')} className="px-2 py-0.5 rounded border border-gray-300 text-gray-700 bg-white disabled:opacity-50">Missed</button>
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default UnitWeeklyReviews;
