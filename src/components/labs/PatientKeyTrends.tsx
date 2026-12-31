/**
 * The patient's key result trends with the repeat tests still waiting:
 * compact on the patient page, full in the Investigations trends view.
 * Loads the results once (patientResultsService) and the patient's lab
 * orders for the repeats; read-only.
 */
import React, { useEffect, useMemo, useState } from 'react';
import { apiClient } from '../../services/apiClient';
import { usePatientResults } from '../../services/patientResultsService';
import { pendingRepeats, pendingText } from '../../clinical/labs/repeatRequests';
import { KeyTrendCharts } from './KeyTrendCharts';

export const RepeatChips: React.FC<{ items: ReturnType<typeof pendingRepeats> }> = ({ items }) => (
  items.length ? (
    <div className="flex flex-wrap gap-1" data-testid="repeat-chips">
      {items.map(p => (
        <span key={p.orderId} title={p.reason}
          className={`rounded-full px-2 py-0.5 text-[11px] font-medium ${p.overdue ? 'bg-red-100 text-red-800 border border-red-300' : 'bg-amber-50 text-amber-900 border border-amber-200'}`}>
          {p.overdue ? '⚠ ' : '⏱ '}Repeat: {pendingText(p)}
        </span>
      ))}
    </div>
  ) : null
);

export const PatientKeyTrends: React.FC<{ patientId: string; compact?: boolean; title?: string }> = ({ patientId, compact, title }) => {
  const res = usePatientResults(patientId);
  const [orders, setOrders] = useState<any[]>([]);
  useEffect(() => {
    let live = true;
    apiClient.get<any>(`/lab-orders?patientId=${encodeURIComponent(patientId)}`)
      .then(d => { if (live) setOrders(d?.labOrders || []); }).catch(() => { /* repeats not shown offline without a cached copy */ });
    return () => { live = false; };
  }, [patientId]);
  const repeats = useMemo(() => pendingRepeats(orders, { [String(patientId)]: res.records }), [orders, res.records, patientId]);
  const patient = useMemo(() => ({ ageYears: res.patient?.ageYears ?? null, sex: res.patient?.sex ?? null, heightCm: res.patient?.heightCm ?? null }), [res.patient]);
  if (compact && !res.loading && !res.records.length && !repeats.length) return null;
  return (
    <section className={compact ? 'bg-white rounded-xl border border-gray-200 p-3 space-y-2' : 'space-y-3'} data-testid="patient-key-trends">
      {compact && <h3 className="text-sm font-semibold text-gray-800">{title || 'Key results'}</h3>}
      <RepeatChips items={repeats} />
      <KeyTrendCharts records={res.records} patient={patient} compact={compact} loading={res.loading} />
    </section>
  );
};

export default PatientKeyTrends;
