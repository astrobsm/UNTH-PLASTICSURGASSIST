/**
 * Consumables and drugs cost (/consumables-cost): suggested bill lines for one
 * patient from the records already kept — shopping lists, the theatre booking's
 * equipment, implants, the post-op note's medicines and prescriptions
 * (src/clinical/trackers/consumablesBill).
 *
 * UNTH has no price list in the app, so every line starts "price missing".
 * Staff type the prices and correct quantities, then confirm. Nothing is saved
 * to the record: a confirmed bill can be downloaded (CSV) or printed.
 */
import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { CheckCircle2, Download, Loader2, Printer, Receipt } from 'lucide-react';
import { loadConsumablePatients, loadConsumables, type ConsumablesData } from '../services/trackersService';
import { buildBill, naira } from '../clinical/trackers/consumablesBill';
import { toCsv } from '../../api/_lib/outcomeAudit.js';

export default function ConsumablesCostPage() {
  const [params, setParams] = useSearchParams();
  const patientId = params.get('patientId');
  const [patients, setPatients] = useState<any[]>([]);
  const [data, setData] = useState<ConsumablesData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [overrides, setOverrides] = useState<Record<string, { quantity?: number; unitPrice?: number | null }>>({});
  const [removed, setRemoved] = useState<Set<string>>(new Set());
  const [confirmed, setConfirmed] = useState(false);

  useEffect(() => { loadConsumablePatients().then(setPatients).catch(() => setPatients([])); }, []);
  useEffect(() => {
    setData(null); setOverrides({}); setRemoved(new Set()); setConfirmed(false); setError(null);
    if (!patientId) return;
    setLoading(true);
    loadConsumables(patientId).then(setData).catch((e: any) => setError(e?.message || 'Could not load the records.')).finally(() => setLoading(false));
  }, [patientId]);

  const bill = useMemo(() => {
    if (!data) return null;
    const b = buildBill(data.items, data.prices, overrides);
    const lines = b.lines.filter(l => !removed.has(l.key));
    const priced = lines.filter(l => l.lineTotal != null);
    return { lines, total: Math.round(priced.reduce((s, l) => s + (l.lineTotal as number), 0) * 100) / 100, priceMissing: lines.filter(l => l.lineTotal == null).map(l => l.name) };
  }, [data, overrides, removed]);

  const edit = (key: string, patch: { quantity?: number; unitPrice?: number | null }) => {
    setConfirmed(false);
    setOverrides(o => ({ ...o, [key]: { ...o[key], ...patch } }));
  };

  const csv = () => {
    if (!bill || !data) return;
    const rows: (string | number)[][] = [
      ['Hospital number', data.patient?.hospital_number || ''],
      [],
      ['Item', 'Type', 'Quantity', 'Unit', 'Unit price (NGN)', 'Line total (NGN)', 'From'],
      ...bill.lines.map(l => [l.name, l.kind, l.quantity, l.unit, l.unitPrice ?? 'price missing', l.lineTotal ?? '', l.sources.join('; ')]),
      [],
      ['Total of priced lines (NGN)', '', '', '', '', bill.total],
      ['Lines with price missing', bill.priceMissing.length],
    ];
    const blob = new Blob(['﻿' + toCsv(rows)], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = `bill_${data.patient?.hospital_number || patientId}.csv`;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 5000);
  };

  return (
    <div className="max-w-5xl mx-auto p-4 space-y-4" data-testid="consumables-cost-page">
      <div>
        <h1 className="text-xl font-semibold text-clinical-dark flex items-center gap-2"><Receipt className="w-6 h-6 text-blue-600" /> Consumables and drugs cost</h1>
        <p className="text-xs text-gray-500">Suggested bill lines from the patient's shopping lists, theatre booking, operation record, post-op note and prescriptions (last 60 days). Check every line; nothing is saved.</p>
      </div>
      <p className="text-xs rounded border border-amber-300 bg-amber-50 text-amber-900 px-2 py-1">
        There is no price list in the app yet, so every item starts as "price missing". Type the current price for each line.
      </p>

      <label className="block text-sm">
        <span className="text-xs text-gray-600">Patient (recent theatre bookings and shopping lists)</span>
        <select value={patientId || ''} onChange={e => setParams(e.target.value ? { patientId: e.target.value } : {})}
          className="block w-full max-w-md border rounded px-2 py-1.5" aria-label="Patient">
          <option value="">Choose a patient…</option>
          {patientId && !patients.some(p => String(p.patient_id) === patientId) && <option value={patientId}>{data?.patient?.name || `Patient ${patientId}`}</option>}
          {patients.map(p => <option key={p.patient_id} value={String(p.patient_id)}>{[p.first_name, p.last_name].filter(Boolean).join(' ')} · {p.hospital_number}</option>)}
        </select>
      </label>

      {loading && <p className="text-sm text-gray-500 flex items-center gap-1"><Loader2 className="w-4 h-4 animate-spin" /> Loading…</p>}
      {error && <p className="text-sm text-red-700">{error}</p>}
      {data?.unavailable?.length ? <p className="text-xs text-gray-500">Could not read: {data.unavailable.join(', ')}.</p> : null}

      {data && bill && (
        <>
          {data.operations.length > 0 && (
            <p className="text-xs text-gray-600">Operations: {data.operations.map(o => `${o.name} (${String(o.date).slice(0, 10)})`).join('; ')}</p>
          )}
          {bill.lines.length === 0 ? <p className="text-sm text-gray-500">No consumables or drugs are recorded for this patient in the last 60 days.</p> : (
            <div className="overflow-x-auto bg-white rounded border">
              <table className="min-w-full text-sm" data-testid="bill-lines">
                <thead className="bg-gray-50 text-xs text-gray-600">
                  <tr><th className="px-2 py-1 text-left">Item</th><th className="px-2 py-1">Qty</th><th className="px-2 py-1">Unit price (₦)</th><th className="px-2 py-1 text-right">Line total</th><th className="px-2 py-1 text-left">From</th><th /></tr>
                </thead>
                <tbody>
                  {bill.lines.map(l => (
                    <tr key={l.key} className="border-t">
                      <td className="px-2 py-1">{l.name}<span className="text-xs text-gray-500"> · {l.kind}</span>{l.fromText && <span className="ml-1 text-xs text-amber-700">(from note text: check)</span>}</td>
                      <td className="px-2 py-1"><input type="number" min={1} step="any" value={l.quantity} aria-label={`Quantity of ${l.name}`}
                        onChange={e => edit(l.key, { quantity: Number(e.target.value) || 1 })} className="w-16 border rounded px-1" /> <span className="text-xs text-gray-500">{l.unit}</span></td>
                      <td className="px-2 py-1"><input type="number" min={0} step="any" value={l.unitPrice ?? ''} placeholder="price missing" aria-label={`Unit price of ${l.name}`}
                        onChange={e => edit(l.key, { unitPrice: e.target.value === '' ? null : Number(e.target.value) })}
                        className={`w-28 border rounded px-1 ${l.unitPrice == null ? 'border-amber-400 bg-amber-50' : ''}`} /></td>
                      <td className="px-2 py-1 text-right">{l.lineTotal == null ? <span className="text-amber-700 text-xs">price missing</span> : naira(l.lineTotal)}</td>
                      <td className="px-2 py-1 text-xs text-gray-600">{l.sources.join(', ')}</td>
                      <td className="px-2 py-1"><button type="button" className="text-xs text-red-700" onClick={() => { setConfirmed(false); setRemoved(r => new Set(r).add(l.key)); }}>Remove</button></td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr className="border-t font-semibold"><td className="px-2 py-1" colSpan={3}>Total of priced lines</td><td className="px-2 py-1 text-right">{naira(bill.total)}</td><td colSpan={2} /></tr>
                </tfoot>
              </table>
            </div>
          )}
          {bill.priceMissing.length > 0 && (
            <div className="rounded border border-amber-300 bg-amber-50 p-2 text-xs" data-testid="price-missing">
              <strong>Price missing ({bill.priceMissing.length}):</strong> {bill.priceMissing.join('; ')}
            </div>
          )}
          {bill.lines.length > 0 && (
            <div className="flex gap-2 flex-wrap items-center">
              <button type="button" onClick={() => setConfirmed(true)} disabled={confirmed}
                className="px-3 py-1.5 rounded bg-blue-600 text-white text-sm flex items-center gap-1 disabled:opacity-60">
                <CheckCircle2 className="w-4 h-4" /> {confirmed ? 'Checked' : 'I have checked every line'}</button>
              <button type="button" onClick={csv} disabled={!confirmed} className="px-3 py-1.5 rounded border text-sm flex items-center gap-1 disabled:opacity-50"><Download className="w-4 h-4" /> CSV</button>
              <button type="button" onClick={() => window.print()} disabled={!confirmed} className="px-3 py-1.5 rounded border text-sm flex items-center gap-1 disabled:opacity-50"><Printer className="w-4 h-4" /> Print</button>
              {!confirmed && <span className="text-xs text-gray-500">Check the lines first; then download or print.</span>}
            </div>
          )}
        </>
      )}
    </div>
  );
}
