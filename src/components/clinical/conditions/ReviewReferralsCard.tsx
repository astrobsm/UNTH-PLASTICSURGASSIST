/**
 * "Referrals and MDT" — the consult letters a condition review proposes
 * (owner, 30 Dec 2026): the dietitian always, and every unit a plan line
 * refers the patient to. Each has a tick box (ticked by default), an urgency,
 * an editable reason and an editable letter.
 *
 * Nothing is sent from here. When a consultant signs the review the server
 * writes the ticked letters as delivered consults, adds the units to the
 * patient's MDT, starts each unit's weekly review on the timeline and saves the
 * meal plan for the dietitians to approve. After signing this card shows each
 * letter's status with Print and "Send on WhatsApp" (a wa.me link the doctor
 * taps — the app never sends anything by itself).
 */
import { useEffect, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import type { ConditionReviewDef } from '../../../clinical/conditions';
import { consultLetter, dietitianLetter, letterContext, proposedConsults, syncConsults, withDietitian, URGENCY_LABEL, type ProposedConsult } from '../../../clinical/conditions/referrals';
import { printLetter, whatsAppLetterLink } from './letterPrint';
import type { NutritionAssessment } from '../../../clinical/nutrition/assess';
import type { MealPlan } from '../../../clinical/nutrition/planner';
import { careSummary } from '../../../clinical/templates/careSummary';
import { conditionDiagnosis, templateForData } from '../../../clinical/templates/engine';
import type { ReferralUrgency, ReviewConsult, TemplateData } from '../../../clinical/templates/types';
import type { DeliveredConsult } from '../../../services/consultsModuleService';
import { reviewReferralsService } from '../../../services/reviewReferralsService';

interface Props {
  def: ConditionReviewDef;
  data: TemplateData;
  nut: NutritionAssessment;
  mealPlan: MealPlan | null;
  fluidMl: number | null;
  patientMeta: { patientName: string; hospitalNumber?: string; ageSex?: string };
  userName: string;
  readOnly: boolean;
  onChange: (patch: Partial<TemplateData>) => void;
  /** The saved review, when there is one: after signing the card shows what was created. */
  encounter?: { id: number; status: string } | null;
}

const STATUS_LABEL: Record<string, string> = { delivered: 'letter written', acknowledged: 'acknowledged', responded: 'responded', closed: 'closed (signed off)' };
const URGENCY_TONE: Record<ReferralUrgency, string> = { emergency: 'bg-red-100 text-red-800', urgent: 'bg-amber-100 text-amber-800', routine: 'bg-gray-100 text-gray-700' };

export function ReviewReferralsCard({ def, data, nut, mealPlan, fluidMl, patientMeta, userName, readOnly, onChange, encounter }: Props) {
  const signed = encounter?.status === 'signed';
  const key = JSON.stringify([data.answers, data.plan, data.medications, data.impression, data.ageYears]);
  const template = useMemo(() => templateForData(data), [data.procedureId, data.ageYears]); // eslint-disable-line react-hooks/exhaustive-deps

  const ctx = useMemo(() => {
    let findings: string[] = [];
    try { findings = careSummary(template, data).sections.find(s => s.id === 'findings')?.lines ?? []; } catch { /* letters print without findings */ }
    return letterContext({
      data, condition: def.title, diagnosis: conditionDiagnosis(template, data.answers), findings,
      patient: { name: patientMeta.patientName, hospitalNumber: patientMeta.hospitalNumber, ageSex: patientMeta.ageSex }, author: userName,
    });
  }, [key, template, userName, patientMeta.patientName]); // eslint-disable-line react-hooks/exhaustive-deps

  const proposed = useMemo<ProposedConsult[]>(() => withDietitian(proposedConsults(template, data), nut), [key, template, nut]); // eslint-disable-line react-hooks/exhaustive-deps
  const build = (c: { unit: string; urgency: ReferralUrgency; reason: string; dietitian?: boolean }) =>
    c.dietitian ? dietitianLetter(c, ctx, nut, { fluidMl, mealPlan }) : consultLetter(c, ctx);

  // Keep the saved drafts in step with the answers (unedited letters only). Never after signing.
  const mealKey = mealPlan ? `${mealPlan.weekly.avgKcal}:${mealPlan.weekly.avgProteinG}:${mealPlan.weekly.daysWithinTolerance}` : '';
  useEffect(() => {
    if (readOnly || signed) return;
    const next = syncConsults(data.referrals, proposed, build);
    if (JSON.stringify(next) !== JSON.stringify(data.referrals || [])) onChange({ referrals: next });
  }, [proposed, ctx, mealKey, fluidMl, readOnly, signed]); // eslint-disable-line react-hooks/exhaustive-deps

  const consults = data.referrals || [];
  const [open, setOpen] = useState<string | null>(null);
  const patch = (unit: string, p: Partial<ReviewConsult>) => onChange({ referrals: consults.map(c => (c.unit === unit ? { ...c, ...p } : c)) });
  const setReason = (c: ReviewConsult, reason: string) => patch(c.unit, { reason, edited: true, letter: build({ ...c, reason }) });
  const setUrgency = (c: ReviewConsult, urgency: ReferralUrgency) => patch(c.unit, { urgency, edited: true, letter: build({ ...c, urgency }) });
  const rebuild = (c: ReviewConsult) => {
    const p = proposed.find(x => x.unit === c.unit);
    if (!p) return;
    const reason = p.reasons.join('\n');
    patch(c.unit, { reason, urgency: p.urgency, edited: false, letter: build({ ...p, reason }) });
  };

  // After signing: what the server created.
  const [delivered, setDelivered] = useState<DeliveredConsult[] | null>(null);
  const [busy, setBusy] = useState(false);
  const load = async () => {
    if (!encounter?.id) return;
    try { setDelivered(await reviewReferralsService.forEncounter(encounter.id)); } catch { setDelivered([]); }
  };
  useEffect(() => { if (signed) void load(); }, [signed, encounter?.id]); // eslint-disable-line react-hooks/exhaustive-deps
  const createNow = async () => {
    if (!encounter?.id) return;
    setBusy(true);
    try {
      const r = await reviewReferralsService.createNow(encounter.id);
      const errs = r?.referrals?.errors || [];
      toast[errs.length ? 'error' : 'success'](errs.length ? `Some letters could not be created: ${errs[0]}` : 'Consult letters created');
      await load();
    } catch (e: any) {
      toast.error(String(e?.message || 'Could not create the letters').replace(/^\[HTTP \d+\]\s*/, ''));
    } finally { setBusy(false); }
  };

  if (signed) {
    return (
      <div className="space-y-2" data-testid="care-referrals-signed">
        {delivered === null ? <p className="text-xs text-gray-500">Loading the consult letters…</p> : delivered.length === 0 ? (
          <div className="space-y-1">
            <p className="text-xs text-amber-800">No consult letters were recorded for this signed review{consults.some(c => c.include !== false) ? '' : ' (none were ticked)'}.</p>
            {consults.some(c => c.include !== false) && (
              <button type="button" disabled={busy} onClick={createNow} className="text-xs px-2 py-1 rounded border border-emerald-300 text-emerald-800 disabled:opacity-50">Create the consult letters now</button>
            )}
          </div>
        ) : (
          <ul className="space-y-1.5">
            {delivered.map(d => {
              const urgency = (d.urgency || 'routine') as ReferralUrgency;
              const letter = d.letter_text || '';
              return (
                <li key={d.id} className="border rounded p-2 text-xs" data-testid="referral-delivered">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-medium text-sm">{d.receiving_unit}</span>
                    <span className={`px-1.5 py-0.5 rounded ${URGENCY_TONE[urgency]}`}>{urgency}</span>
                    <span className="px-1.5 py-0.5 rounded bg-blue-50 text-blue-800">{STATUS_LABEL[d.status] || d.status}</span>
                    <span className="text-gray-500 font-mono">{d.consult_ref}</span>
                  </div>
                  <p className="text-gray-600 mt-0.5">In the patient's MDT; weekly review on the timeline until the unit signs off.</p>
                  <div className="flex flex-wrap gap-2 mt-1">
                    <button type="button" onClick={() => printLetter(d.receiving_unit, letter, urgency, patientMeta, false)} className="px-2 py-1 rounded border border-emerald-300 text-emerald-800">Print</button>
                    <a href={whatsAppLetterLink(letter)} target="_blank" rel="noopener noreferrer" className="px-2 py-1 rounded border border-green-400 text-green-800">Send on WhatsApp</a>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
        <p className="text-[11px] text-gray-500">The app sends nothing by itself: print the letter or tap "Send on WhatsApp" and choose the unit's chat. Record the unit's reply in Consults → Delivered.</p>
      </div>
    );
  }

  return (
    <div className="space-y-2" data-testid="care-referrals">
      <p className="text-xs text-gray-600">Drafts — nothing is sent while you write. When a consultant signs this review, each ticked letter is recorded as a delivered consult, the unit joins the patient's MDT with a weekly review on the timeline, and the meal plan goes to the dietitians for approval.</p>
      {consults.length === 0 ? <p className="text-xs text-gray-500">No consults proposed yet.</p> : (
        <ul className="space-y-1.5">
          {consults.map(c => (
            <li key={c.unit} className="border rounded p-2" data-testid="referral-draft">
              <div className="flex flex-wrap items-center gap-2 text-sm">
                <label className="flex items-center gap-1.5 font-medium">
                  <input type="checkbox" checked={c.include !== false} disabled={readOnly} aria-label={`Send the letter to ${c.unit}`}
                    onChange={e => patch(c.unit, { include: e.target.checked })} />
                  {c.unit}{c.dietitian ? ' (dietitian letter)' : ''}
                </label>
                <select aria-label={`Urgency for ${c.unit}`} value={c.urgency} disabled={readOnly} onChange={e => setUrgency(c, e.target.value as ReferralUrgency)}
                  className={`text-xs border rounded px-1 py-0.5 ${URGENCY_TONE[c.urgency]}`}>
                  {(['emergency', 'urgent', 'routine'] as ReferralUrgency[]).map(u => <option key={u} value={u}>{u}</option>)}
                </select>
                {c.edited && <span className="text-[11px] text-amber-700">edited</span>}
              </div>
              <textarea aria-label={`Reason for ${c.unit}`} rows={2} value={c.reason} readOnly={readOnly} onChange={e => setReason(c, e.target.value)}
                className="mt-1 w-full text-xs border rounded px-2 py-1" />
              <p className="text-[11px] text-gray-500">{URGENCY_LABEL[c.urgency]}</p>
              <div className="flex flex-wrap gap-2 mt-1">
                <button type="button" onClick={() => setOpen(o => (o === c.unit ? null : c.unit))} className="text-xs px-2 py-1 rounded border border-emerald-300 text-emerald-800">
                  {open === c.unit ? 'Hide the letter' : 'Preview letter'}
                </button>
                <button type="button" onClick={() => printLetter(c.unit, c.letter, c.urgency, patientMeta, true)} className="text-xs px-2 py-1 rounded border border-gray-300 text-gray-700">Print draft</button>
                {c.edited && !readOnly && proposed.some(p => p.unit === c.unit) && (
                  <button type="button" onClick={() => rebuild(c)} className="text-xs px-2 py-1 rounded border border-gray-300 text-gray-700">Rebuild from the review</button>
                )}
              </div>
              {open === c.unit && (
                <textarea aria-label={`Letter to ${c.unit}`} rows={14} value={c.letter} readOnly={readOnly} data-testid="referral-letter"
                  onChange={e => patch(c.unit, { letter: e.target.value, edited: true })}
                  className="mt-1 w-full font-mono text-[11px] border rounded px-2 py-1" />
              )}
            </li>
          ))}
        </ul>
      )}
      <p className="text-[11px] text-gray-600">Letter wording and the proposed units were confirmed by the owner (30 Dec 2026). Check each letter before signing.</p>
    </div>
  );
}

export default ReviewReferralsCard;
