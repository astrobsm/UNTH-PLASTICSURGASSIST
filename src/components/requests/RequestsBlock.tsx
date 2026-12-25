/**
 * The "Tests requested (N)" panel with its create-and-print logic, for forms
 * outside the templated reviews (critical care review, diabetic foot). Each
 * form keeps its own list of requested tests; this block turns them into lab
 * orders (one per test, queued when offline) and prints the request form.
 */
import React, { useState } from 'react';
import toast from 'react-hot-toast';
import type { RequestItem } from '../../clinical/templates/fieldRequests';
import { RequestedTestsPanel } from '../clinical/templates/RequestedTestsPanel';
import { createReviewRequests, printReviewRequestForm, type RequestFormPatient } from '../../services/reviewRequestService';
import { useAuthStore } from '../../store/authStore';

interface Props {
  patientId?: string | number | null;
  patient: RequestFormPatient;
  /** Names the form on each order's clinical note, e.g. "Critical care review". */
  source: string;
  items: RequestItem[];
  note: string;
  onNote: (note: string) => void;
  onPriority: (item: RequestItem, p: 'routine' | 'urgent') => void;
  onRemove: (item: RequestItem) => void;
  /** New orders made (test name → order id, or "queued"). */
  onOrders: (orders: Record<string, string | number>) => void;
}

export const RequestsBlock: React.FC<Props> = ({ patientId, patient, source, items, note, onNote, onPriority, onRemove, onOrders }) => {
  const { user } = useAuthStore();
  const [busy, setBusy] = useState(false);
  if (!items.length) return null;
  const requestedBy = user?.full_name || user?.name || '';
  const toReq = (xs: RequestItem[]) => xs.map(i => ({ test: i.test, category: i.category, type: i.type, priority: i.priority, fields: i.fields, orderId: i.orderId }));

  const print = async (xs: RequestItem[]) => {
    try { await printReviewRequestForm(patient, toReq(xs), { requestedBy, note }); }
    catch { toast.error('Could not make the request form PDF'); }
  };

  const createAndPrint = async () => {
    if (!patientId) { toast.error('Choose the patient first — requests are made on the patient\'s record'); return; }
    setBusy(true);
    try {
      const { orders, failed } = await createReviewRequests(String(patientId), toReq(items.filter(i => !i.orderId)), source, note);
      onOrders(orders);
      const made = Object.keys(orders).length;
      const queued = Object.values(orders).filter(o => o === 'queued').length;
      if (made) toast.success(queued ? `${made} request(s) saved — ${queued} will send when the network is back` : `${made} lab / imaging request(s) created`);
      if (failed.length) toast.error(`Not created: ${failed.map(f => `${f.test} (${f.error})`).join('; ')}`);
      await print(items.map(i => (orders[i.test] ? { ...i, orderId: orders[i.test] } : i)));
    } finally {
      setBusy(false);
    }
  };

  return (
    <RequestedTestsPanel items={items} note={note} readOnly={false} busy={busy}
      onRemove={onRemove} onPriority={onPriority} onNote={onNote}
      onCreateAndPrint={createAndPrint} onPrint={() => print(items)} />
  );
};
