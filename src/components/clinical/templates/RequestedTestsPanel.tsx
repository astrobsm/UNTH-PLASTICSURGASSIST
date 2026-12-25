/**
 * "Tests requested (N)" at the end of a templated review: every test asked for
 * with the Request chip, one line per test. The clinician unticks, marks
 * urgent, adds a note, then creates the lab orders and prints the request form
 * for the patient to take to the laboratory / radiology.
 */
import React from 'react';
import type { RequestItem } from '../../../clinical/templates/fieldRequests';

interface Props {
  items: RequestItem[];
  note: string;
  readOnly: boolean;
  busy: boolean;
  onRemove: (item: RequestItem) => void;
  onPriority: (item: RequestItem, p: 'routine' | 'urgent') => void;
  onNote: (note: string) => void;
  onCreateAndPrint: () => void;
  onPrint: () => void;
}

export const RequestedTestsPanel: React.FC<Props> = ({ items, note, readOnly, busy, onRemove, onPriority, onNote, onCreateAndPrint, onPrint }) => {
  const pending = items.filter(i => !i.orderId).length;
  return (
    <div className="rounded-xl border border-blue-300 bg-blue-50/60 p-3 space-y-2" data-testid="requested-tests">
      <div className="flex items-center justify-between gap-2">
        <h4 className="text-sm font-semibold text-blue-900">🧪 Tests requested ({items.length})</h4>
        <span className="text-[11px] text-blue-800">{pending ? `${pending} not yet sent` : 'All requests created ✓'}</span>
      </div>
      <ul className="divide-y divide-blue-100 rounded-lg border border-blue-200 bg-white">
        {items.map(i => (
          <li key={i.test} className="px-3 py-2 flex items-start gap-2">
            <input type="checkbox" className="mt-1" checked disabled={readOnly || !!i.orderId} aria-label={`Keep ${i.test}`}
              title={i.orderId ? 'Already requested — cancel it on the Labs page' : 'Untick to remove the request'} onChange={() => onRemove(i)} />
            <div className="flex-1 min-w-0">
              <p className="text-sm text-gray-900">{i.test} <span className="text-[11px] text-gray-500">{i.type === 'imaging' ? 'Imaging' : 'Lab'}</span></p>
              <p className="text-[11px] text-gray-500">
                For: {i.fields.join(', ')}
                {i.orderId && <span className="ml-1 text-green-700 font-medium">· {i.orderId === 'queued' ? 'request saved on this device — sends when online' : 'request created'}</span>}
              </p>
            </div>
            <button type="button" disabled={readOnly || !!i.orderId} onClick={() => onPriority(i, i.priority === 'urgent' ? 'routine' : 'urgent')}
              aria-pressed={i.priority === 'urgent'} title="Toggle urgent"
              className={`text-[11px] px-2 py-0.5 rounded border ${i.priority === 'urgent' ? 'bg-red-600 text-white border-red-600' : 'text-gray-600 border-gray-300'}`}>
              {i.priority === 'urgent' ? 'URGENT' : 'Routine'}
            </button>
          </li>
        ))}
      </ul>
      <textarea rows={1} disabled={readOnly} value={note} onChange={e => onNote(e.target.value)}
        placeholder="Clinical note for the laboratory (optional) — printed on the request form"
        className="w-full rounded-lg border border-gray-300 px-2.5 py-1.5 text-sm" />
      <div className="flex flex-wrap gap-2 justify-end">
        {pending > 0 && !readOnly ? (
          <button type="button" disabled={busy} onClick={onCreateAndPrint} data-testid="create-requests"
            className="px-3 py-1.5 text-sm rounded-lg bg-blue-600 text-white disabled:opacity-50">{busy ? 'Creating…' : `Create ${pending} request${pending > 1 ? 's' : ''} and print`}</button>
        ) : (
          <button type="button" onClick={onPrint} className="px-3 py-1.5 text-sm rounded-lg border border-blue-400 text-blue-800">⬇ Print request form</button>
        )}
      </div>
      <p className="text-[11px] text-gray-500">Each test becomes a lab request on the Labs page, where its result is entered. The patient takes the printed form to the laboratory or radiology.</p>
    </div>
  );
};
