/**
 * "Request repeat" beside a results-review line that asks for a repeat test
 * (ported from CAREBRIDGE #297). Opens a pre-filled request — the tests, the
 * due time from the line, the reason — that staff confirm; it then becomes
 * lab orders through the existing review-request path and the printed request
 * form. Nothing is sent to anyone: the order joins the lab's chase list and
 * the form is printed or saved.
 */
import React, { createContext, useContext, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import { RotateCcw } from 'lucide-react';
import { repeatFromLine, repeatRequests, type RepeatContext } from '../../clinical/labs/repeatRequests';
import { createReviewRequests, printReviewRequestForm, type RequestFormPatient } from '../../services/reviewRequestService';

export interface RepeatHost {
  patientId: string;
  patient: RequestFormPatient;
  requestedBy: string;
}

/** Given by the results review when it knows the patient; without it no button shows. */
export const RepeatHostContext = createContext<RepeatHost | null>(null);

const localInput = (d: Date) => {
  const p = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}T${p(d.getHours())}:${p(d.getMinutes())}`;
};

export const RepeatRequestButton: React.FC<{ line: string; ctx: RepeatContext }> = ({ line, ctx }) => {
  const host = useContext(RepeatHostContext);
  const suggestion = useMemo(() => (host ? repeatFromLine(line, ctx) : null), [host, line, ctx.title]); // eslint-disable-line react-hooks/exhaustive-deps
  const [open, setOpen] = useState(false);
  const [ticked, setTicked] = useState<Record<string, boolean>>({});
  const [due, setDue] = useState('');
  const [reason, setReason] = useState('');
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  if (!host || !suggestion) return null;

  const start = () => {
    setTicked(Object.fromEntries(suggestion.tests.map(t => [t.code, t.ticked])));
    setDue(localInput(suggestion.dueAt));
    setReason(`${suggestion.reason}: ${line}`.slice(0, 240));
    setOpen(true);
  };

  const submit = async () => {
    const tests = suggestion.tests.filter(t => ticked[t.code]);
    const dueAt = new Date(due);
    if (!tests.length || !Number.isFinite(dueAt.getTime())) return;
    setBusy(true);
    try {
      const { requests, source } = repeatRequests(tests, dueAt, reason.trim());
      const res = await createReviewRequests(host.patientId, requests, source);
      if (res.failed.length) toast.error(`Not created: ${res.failed.map(f => `${f.test} (${f.error})`).join('; ')}`);
      const made = requests.filter(r => res.orders[r.test]);
      if (made.length) {
        toast.success(`Repeat requested: ${made.map(r => r.test).join(', ')} — shows on the ward round until a newer result is saved`);
        try { await printReviewRequestForm(host.patient, made, { requestedBy: host.requestedBy, note: reason.trim() }); } catch { toast.error('The request form could not be printed — the requests are saved.'); }
        setDone(true);
        setOpen(false);
      }
    } finally {
      setBusy(false);
    }
  };

  if (done) return <span className="ml-1 text-[11px] text-green-700" data-testid="repeat-requested">✓ repeat requested</span>;
  return (
    <span className="inline">
      {!open && (
        <button type="button" onClick={start} data-testid="repeat-request-open"
          className="ml-1 inline-flex items-center gap-0.5 rounded-full border border-indigo-200 bg-indigo-50 px-1.5 py-0 text-[11px] text-indigo-800 hover:bg-indigo-100">
          <RotateCcw className="h-3 w-3" /> Request repeat
        </button>
      )}
      {open && (
        <span className="mt-1 block rounded-lg border border-indigo-200 bg-white p-2 text-xs text-gray-800" data-testid="repeat-request-sheet">
          <span className="block font-semibold">Request a repeat test</span>
          <span className="mt-1 flex flex-wrap gap-2">
            {suggestion.tests.map(t => (
              <label key={t.code} className="inline-flex items-center gap-1">
                <input type="checkbox" checked={!!ticked[t.code]} onChange={e => setTicked(x => ({ ...x, [t.code]: e.target.checked }))} /> {t.test}
              </label>
            ))}
          </span>
          <label className="mt-1 block">Due by{' '}
            <input type="datetime-local" className="rounded border px-1 py-0.5" value={due} onChange={e => setDue(e.target.value)} aria-label="Due by" />
            <span className="ml-1 text-gray-500">({suggestion.dueText})</span>
          </label>
          <label className="mt-1 block">Reason
            <input className="mt-0.5 w-full rounded border px-1.5 py-1" value={reason} maxLength={240} onChange={e => setReason(e.target.value)} aria-label="Reason for the repeat" />
          </label>
          <span className="mt-1.5 flex gap-2">
            <button type="button" disabled={busy || !Object.values(ticked).some(Boolean)} onClick={submit} data-testid="repeat-request-submit"
              className="rounded bg-indigo-600 px-2 py-1 font-medium text-white disabled:opacity-50">{busy ? 'Creating…' : 'Create request and print form'}</button>
            <button type="button" onClick={() => setOpen(false)} className="rounded border px-2 py-1">Cancel</button>
          </span>
        </span>
      )}
    </span>
  );
};

export default RepeatRequestButton;
