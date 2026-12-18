/**
 * Pending results: every investigation still waiting for a result, for every
 * patient, oldest first — the list the team works through to plan
 * discharges. Overdue ones (longer than the expected turnaround for their
 * priority) come first. Each can be moved on: sample taken → at the lab →
 * result in. "Copy list" puts a plain-text list on the clipboard for the
 * team chat; the app never sends it. Entering the result (Labs → Upload)
 * completes the order, so it leaves this list by itself.
 */
import { useCallback, useEffect, useMemo, useState } from 'react';
import { Clock, AlertTriangle, Copy, RefreshCw, Loader2, BedDouble, CheckCircle2, TestTube } from 'lucide-react';
import toast from 'react-hot-toast';
import { apiClient } from '../../services/apiClient';
import { db } from '../../db/database';

/**
 * Hours a result is expected to take, by priority. Past this it is overdue.
 * For the consultant to confirm against the hospital laboratory's turnaround.
 */
export const EXPECTED_TURNAROUND_HOURS: Record<string, number> = { stat: 4, urgent: 24, routine: 72 };

export interface PendingItem {
  id: string;
  patientId: string;
  patientName: string;
  hospitalNumber: string;
  ward: string | null;
  bed: string | null;
  tests: string;
  priority: string;
  status: string;
  orderedAt: Date;
  orderedBy: string;
}

export function hoursWaiting(item: Pick<PendingItem, 'orderedAt'>, now = new Date()): number {
  return Math.max(0, (now.getTime() - item.orderedAt.getTime()) / 3_600_000);
}

export function isOverdue(item: Pick<PendingItem, 'orderedAt' | 'priority'>, now = new Date()): boolean {
  const limit = EXPECTED_TURNAROUND_HOURS[item.priority] ?? EXPECTED_TURNAROUND_HOURS.routine;
  return hoursWaiting(item, now) > limit;
}

export function waitingText(h: number): string {
  if (h < 1) return 'under an hour';
  if (h < 48) return `${Math.floor(h)} h`;
  return `${Math.floor(h / 24)} days`;
}

/** Overdue first; within each, the longest wait first. */
export function sortForChase(items: PendingItem[], now = new Date()): PendingItem[] {
  return [...items].sort((a, b) => {
    const oa = isOverdue(a, now) ? 0 : 1, ob = isOverdue(b, now) ? 0 : 1;
    if (oa !== ob) return oa - ob;
    return a.orderedAt.getTime() - b.orderedAt.getTime();
  });
}

export function fromServer(o: any): PendingItem {
  const tests = Array.isArray(o.tests) ? o.tests.map((t: any) => t.test_name || t).join(', ') : (o.test_name || o.test_type || 'Investigation');
  return {
    id: String(o.id),
    patientId: String(o.patient_id ?? ''),
    patientName: [o.first_name, o.last_name].filter(Boolean).join(' ') || o.patient_name || 'Unknown patient',
    hospitalNumber: o.hospital_number || '',
    ward: o.ward || null,
    bed: o.bed_number || null,
    tests,
    priority: String(o.priority || o.urgency || 'routine').toLowerCase(),
    status: o.status || 'pending',
    orderedAt: new Date(o.ordered_at || o.request_date || o.created_at || Date.now()),
    orderedBy: o.ordered_by_name || o.requested_by || '',
  };
}

export function chaseListText(items: PendingItem[], now = new Date()): string {
  const lines = sortForChase(items, now).map((i, n) => {
    const where = i.ward ? ` — ${i.ward}${i.bed ? ` bed ${i.bed}` : ''}` : '';
    const flag = isOverdue(i, now) ? 'OVERDUE ' : '';
    return `${n + 1}. ${flag}${i.patientName} (${i.hospitalNumber || 'no hosp. no.'})${where}: ${i.tests} [${i.priority}, ${i.status}, waiting ${waitingText(hoursWaiting(i, now))}]`;
  });
  return [`Pending results — ${now.toLocaleDateString()} ${now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`, ...lines].join('\n');
}

const STEPS: { status: string; label: string }[] = [
  { status: 'collected', label: 'Sample taken' },
  { status: 'processing', label: 'At the lab' },
  { status: 'completed', label: 'Result in' },
];

export default function PendingResultsChase({ onEnterResult }: { onEnterResult?: (orderId: string) => void }) {
  const [items, setItems] = useState<PendingItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [fromDevice, setFromDevice] = useState(false);
  const [admittedOnly, setAdmittedOnly] = useState(false);
  const [busy, setBusy] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res: any = await apiClient.request('/lab-orders?open=1');
      setItems((res?.labOrders || []).map(fromServer));
      setFromDevice(false);
    } catch {
      // Offline: what this device holds, marked as such.
      const local = await db.lab_investigations.toArray().catch(() => [] as any[]);
      setItems(local.filter((o: any) => !['completed', 'cancelled'].includes(o.status)).map((o: any) => fromServer({
        ...o, ordered_at: o.request_date, tests: o.tests, priority: o.urgency,
      })));
      setFromDevice(true);
    } finally {
      setLoading(false);
    }
  }, []);
  useEffect(() => { load(); }, [load]);

  const now = new Date();
  const shown = useMemo(() => sortForChase(admittedOnly ? items.filter(i => i.ward) : items, now),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [items, admittedOnly]);
  const overdue = shown.filter(i => isOverdue(i, now)).length;

  const move = async (item: PendingItem, status: string) => {
    setBusy(item.id);
    try {
      await apiClient.updateLabInvestigation(item.id, { status });
      await db.lab_investigations.update(Number(item.id) as any, { status, updated_at: new Date() } as any).catch(() => undefined);
      if (status === 'completed') {
        setItems(list => list.filter(i => i.id !== item.id));
        toast.success(`${item.tests}: marked result in`);
      } else {
        setItems(list => list.map(i => i.id === item.id ? { ...i, status } : i));
      }
    } catch (e: any) {
      toast.error(e?.message || 'Could not update');
    } finally {
      setBusy(null);
    }
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(chaseListText(shown, now));
      toast.success('List copied — paste it into the team chat');
    } catch {
      toast.error('Could not copy on this device');
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-4 sm:p-6" data-testid="pending-results">
      <div className="flex flex-wrap items-center gap-2 justify-between mb-3">
        <div>
          <h2 className="text-xl font-semibold text-gray-900">Pending results</h2>
          <p className="text-sm text-gray-600">
            {shown.length} waiting{overdue ? <span className="text-red-700 font-medium"> · {overdue} overdue</span> : ''}
            <span className="text-gray-400"> · expected: stat {EXPECTED_TURNAROUND_HOURS.stat} h, urgent {EXPECTED_TURNAROUND_HOURS.urgent} h, routine {EXPECTED_TURNAROUND_HOURS.routine / 24} days</span>
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <label className="flex items-center gap-1.5 text-sm text-gray-700">
            <input type="checkbox" checked={admittedOnly} onChange={e => setAdmittedOnly(e.target.checked)} /> Admitted patients only
          </label>
          <button type="button" onClick={copy} disabled={!shown.length} className="btn btn-secondary flex items-center gap-1.5 text-sm"><Copy className="h-4 w-4" /> Copy list</button>
          <button type="button" onClick={load} className="btn btn-secondary flex items-center gap-1.5 text-sm"><RefreshCw className="h-4 w-4" /> Refresh</button>
        </div>
      </div>
      {fromDevice && <p className="text-xs text-amber-700 bg-amber-50 border border-amber-200 rounded p-2 mb-3">Offline: showing only the requests saved on this device.</p>}
      {loading ? (
        <p className="text-sm text-gray-500 flex items-center gap-2"><Loader2 className="h-4 w-4 animate-spin" /> Loading…</p>
      ) : shown.length === 0 ? (
        <p className="text-sm text-gray-600 flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-green-600" /> Nothing waiting.</p>
      ) : (
        <ul className="space-y-2">
          {shown.map(i => {
            const late = isOverdue(i, now);
            return (
              <li key={i.id} className={`border rounded-lg p-3 ${late ? 'border-red-300 bg-red-50' : 'border-gray-200'}`} data-testid="pending-item">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="font-semibold text-gray-900">{i.patientName} <span className="text-gray-500 font-normal text-sm">{i.hospitalNumber}</span></p>
                    <p className="text-sm text-gray-800 flex items-center gap-1"><TestTube className="h-3.5 w-3.5" /> {i.tests}</p>
                    <p className="text-xs text-gray-600 mt-0.5 flex flex-wrap gap-x-3">
                      {i.ward && <span className="flex items-center gap-1"><BedDouble className="h-3 w-3" /> {i.ward}{i.bed ? ` · ${i.bed}` : ''}</span>}
                      <span>Requested {i.orderedAt.toLocaleDateString()}{i.orderedBy ? ` by ${i.orderedBy}` : ''}</span>
                    </p>
                  </div>
                  <div className="text-right">
                    <span className={`inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded-full ${late ? 'bg-red-600 text-white' : 'bg-gray-100 text-gray-700'}`}>
                      {late ? <AlertTriangle className="h-3 w-3" /> : <Clock className="h-3 w-3" />}
                      {late ? 'Overdue · ' : ''}{waitingText(hoursWaiting(i, now))}
                    </span>
                    <p className="text-xs text-gray-600 mt-1 uppercase">{i.priority} · {i.status}</p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {STEPS.map(s => (
                    <button key={s.status} type="button" disabled={busy === i.id || i.status === s.status}
                      onClick={() => move(i, s.status)}
                      className={`text-xs px-2.5 py-1 rounded-full border ${i.status === s.status ? 'bg-blue-600 text-white border-blue-600' : 'border-gray-300 text-gray-700 hover:bg-gray-50'}`}>
                      {s.label}
                    </button>
                  ))}
                  {onEnterResult && (
                    <button type="button" onClick={() => onEnterResult(i.id)} className="text-xs px-2.5 py-1 rounded-full border border-green-600 text-green-700 hover:bg-green-50">Enter the result</button>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
