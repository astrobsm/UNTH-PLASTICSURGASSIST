/**
 * A discharge summary waiting for approval, on the patient's Discharge section
 * (where the /approvals "Open" link lands: /patients/:id?section=discharge) —
 * owner, 30 Dec 2026. Shows what was written so it can be read before acting;
 * consultants and super_admin get Approve / Request changes (the same
 * DischargeApprovalActions as /approvals, refused by the server for anyone
 * else and for a summary no longer pending). Others see that it is waiting.
 *
 *   GET /discharge-summaries?action=by-patient&patientId=   (every summary of the patient; pending ones shown)
 */
import React, { useCallback, useEffect, useState } from 'react';
import { Hourglass } from 'lucide-react';
import { apiClient } from '../services/apiClient';
import { waitingLabel } from '../services/approvalsService';
import DischargeApprovalActions from './DischargeApprovalActions';

export interface PendingDischargeSummary {
  id: number;
  patient_id: string;
  status: string;
  primary_diagnosis?: string | null;
  hospital_course?: string | null;
  follow_up_instructions?: string | null;
  condition_at_discharge?: string | null;
  discharge_date?: string | null;
  discharge_medications?: unknown;
  prepared_by_name?: string | null;
  discharging_doctor?: string | null;
  discharging_consultant?: string | null;
  created_at?: string | null;
  updated_at?: string | null;
}

const asList = (v: unknown): string[] => {
  let x: unknown = v;
  if (typeof x === 'string') { try { x = JSON.parse(x); } catch { return x ? [String(x)] : []; } }
  if (!Array.isArray(x)) return [];
  return x.map((m: any) => (typeof m === 'string' ? m : [m?.name || m?.drug, m?.dose, m?.frequency, m?.duration].filter(Boolean).join(' '))).filter(Boolean);
};
const day = (s?: string | null) => {
  const t = s ? Date.parse(s) : NaN;
  return Number.isFinite(t) ? new Date(t).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) : null;
};

export async function loadPendingDischargeSummaries(patientId: string): Promise<PendingDischargeSummary[]> {
  const r: any = await apiClient.get(`/discharge-summaries?action=by-patient&patientId=${encodeURIComponent(patientId)}`, { freshRead: true } as any);
  const rows: PendingDischargeSummary[] = Array.isArray(r?.summaries) ? r.summaries : [];
  return rows.filter(s => s?.status === 'pending_approval' && Number.isFinite(Number(s.id)));
}

const PendingDischargeApproval: React.FC<{ patientId: string; patientName?: string | null; canApprove: boolean }> = ({ patientId, patientName, canApprove }) => {
  const [items, setItems] = useState<PendingDischargeSummary[]>([]);
  const [open, setOpen] = useState<number | null>(null);

  const load = useCallback(async () => {
    try {
      setItems(await loadPendingDischargeSummaries(patientId));
    } catch {
      setItems([]); // offline: nothing to approve from here; /approvals says which queues failed
    }
  }, [patientId]);

  useEffect(() => { void load(); }, [load]);

  if (!items.length) return null;

  return (
    <div className="mb-4 space-y-3" data-testid="pending-discharge-approval">
      {items.map(s => {
        const by = s.prepared_by_name || s.discharging_doctor || null;
        const meds = asList(s.discharge_medications);
        const shown = open === s.id;
        return (
          <div key={s.id} className="rounded-lg border border-violet-200 bg-violet-50 p-3 sm:p-4" data-testid={`pending-discharge-${s.id}`}>
            <div className="flex items-start gap-2">
              <Hourglass className="w-5 h-5 text-violet-700 flex-shrink-0 mt-0.5" />
              <div className="flex-1 min-w-0">
                <p className="font-medium text-violet-900">Discharge summary waiting for consultant approval</p>
                <p className="text-sm text-gray-800">{s.primary_diagnosis || 'No diagnosis recorded'}</p>
                <p className="text-[11px] text-gray-600">
                  {by ? `By ${by} · ` : ''}{day(s.discharge_date) ? `discharge ${day(s.discharge_date)} · ` : ''}
                  waiting {waitingLabel(s.updated_at || s.created_at)}
                </p>
                <button type="button" onClick={() => setOpen(shown ? null : s.id)} className="mt-1 text-xs text-violet-800 underline" data-testid={`pending-discharge-read-${s.id}`}>
                  {shown ? 'Hide the summary' : 'Read the summary'}
                </button>
                {shown && (
                  <dl className="mt-2 space-y-1.5 text-sm text-gray-800 bg-white rounded border border-violet-100 p-2" data-testid={`pending-discharge-detail-${s.id}`}>
                    {s.hospital_course && <div><dt className="text-[11px] uppercase text-gray-500">Hospital course</dt><dd className="whitespace-pre-wrap">{s.hospital_course}</dd></div>}
                    {s.condition_at_discharge && <div><dt className="text-[11px] uppercase text-gray-500">Condition at discharge</dt><dd>{s.condition_at_discharge}</dd></div>}
                    {meds.length > 0 && <div><dt className="text-[11px] uppercase text-gray-500">Medicines</dt><dd><ul className="list-disc pl-5">{meds.map((m, i) => <li key={i}>{m}</li>)}</ul></dd></div>}
                    {s.follow_up_instructions && <div><dt className="text-[11px] uppercase text-gray-500">Follow-up</dt><dd className="whitespace-pre-wrap">{s.follow_up_instructions}</dd></div>}
                    {s.discharging_consultant && <div><dt className="text-[11px] uppercase text-gray-500">Consultant</dt><dd>{s.discharging_consultant}</dd></div>}
                  </dl>
                )}
                {canApprove ? (
                  <DischargeApprovalActions summaryId={Number(s.id)} preparedBy={by} opened
                    label={`Discharge summary — ${patientName || 'this patient'}${s.primary_diagnosis ? ` (${String(s.primary_diagnosis).slice(0, 60)})` : ''}`}
                    onDone={() => { setItems(xs => xs.filter(x => x.id !== s.id)); void load(); }} />
                ) : (
                  <p className="mt-1 text-[11px] text-gray-600">A consultant approves it from here or from Approvals.</p>
                )}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default PendingDischargeApproval;
