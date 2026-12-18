import React, { useEffect, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import { FileDown, Loader2, Share2 } from 'lucide-react';
import { Sheet } from './motion';
import { listReceived, URGENCY_META, STATUS_META, type ReceivedConsult, type Urgency } from '../services/consultsModuleService';
import {
  buildConsultListPdf, consultantOf, consultantOptions, exportFileName, filterConsults, unitOf, unitOptions,
  inDateRange, presetRange, dateRangeLabel, NO_TEAM, type ExportFilter, type RangePreset,
} from '../services/consultExportPdf';
import { useAuthStore } from '../store/authStore';

const URGENCIES: Urgency[] = ['emergency', 'urgent', 'routine'];

/** Every received consult (open ones, or all), fetched page by page. */
async function fetchAll(openOnly: boolean): Promise<ReceivedConsult[]> {
  const out: ReceivedConsult[] = [];
  for (let page = 1; page <= 30; page++) {
    const r = await listReceived({ open: openOnly, page, per_page: 100 });
    out.push(...r.consults);
    if (!r.consults.length || out.length >= r.total) break;
  }
  return out;
}

/**
 * Choose consults by unit and responsible consultant, tick the ones wanted,
 * and make a PDF of the patients' consult details to hand to the doctors who
 * will review them. Download or the phone's share sheet; nothing is sent by the app.
 */
const ConsultExportModal: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const user = useAuthStore(s => s.user);
  const [all, setAll] = useState<ReceivedConsult[] | null>(null);
  const [error, setError] = useState('');
  const [filter, setFilter] = useState<ExportFilter>({ unit: '', consultant: '', urgencies: [...URGENCIES], openOnly: true, from: '', to: '' });
  const [picked, setPicked] = useState<Set<number>>(new Set());
  const [busy, setBusy] = useState<'' | 'download' | 'share'>('');

  useEffect(() => {
    let live = true;
    setAll(null); setError('');
    fetchAll(filter.openOnly).then(r => { if (live) setAll(r); })
      .catch(e => { if (live) setError(e?.message || 'Could not load the consults.'); });
    return () => { live = false; };
  }, [filter.openOnly]);

  // Unit and consultant counts follow the chosen dates.
  const inRange = useMemo(() => (all || []).filter(c => inDateRange(c, filter.from, filter.to)), [all, filter.from, filter.to]);
  const units = useMemo(() => unitOptions(inRange), [inRange]);
  const consultants = useMemo(() => consultantOptions(inRange, filter.unit), [inRange, filter.unit]);
  const shown = useMemo(() => filterConsults(all || [], filter), [all, filter]);
  // A new choice of unit / consultant / urgency ticks everything it shows.
  useEffect(() => { setPicked(new Set(shown.map(c => c.id))); }, [shown]);

  const chosen = shown.filter(c => picked.has(c.id));
  const unitLabel = filter.unit === NO_TEAM ? 'No unit recorded' : filter.unit || 'All units';
  const consLabel = consultants.find(o => o.value === filter.consultant)?.label || 'all consultants';
  const filterLabel = `${unitLabel} - ${consLabel} - ${filter.urgencies.length === 3 ? 'all urgencies' : filter.urgencies.map(u => URGENCY_META[u].label).join(', ')}`
    + ` - ${filter.openOnly ? 'open consults' : 'all consults'}`
    + (dateRangeLabel(filter.from, filter.to) ? ` - ${dateRangeLabel(filter.from, filter.to)}` : '');
  const rangeWrong = !!(filter.from && filter.to && filter.from > filter.to);
  const preset = (p: RangePreset) => setFilter(f => ({ ...f, ...presetRange(p) }));

  const make = async (how: 'download' | 'share') => {
    if (!chosen.length) return;
    setBusy(how);
    try {
      const blob = await buildConsultListPdf(chosen, { filterLabel, preparedBy: user?.full_name || user?.name });
      const name = exportFileName(`${unitLabel} ${filter.consultant ? consLabel : ''} ${filter.from || ''} ${filter.to && filter.to !== filter.from ? filter.to : ''}`);
      const file = new File([blob], name, { type: 'application/pdf' });
      const nav = navigator as any;
      if (how === 'share' && nav.canShare?.({ files: [file] })) {
        try { await nav.share({ files: [file], title: 'Consults for review' }); return; }
        catch (e: any) { if (e?.name === 'AbortError') return; }
      }
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a'); a.href = url; a.download = name; document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 30000);
      if (how === 'share') toast('Sharing is not available on this device — the PDF was downloaded instead.');
    } catch (e: any) {
      toast.error(e?.message || 'Could not make the PDF.');
    } finally { setBusy(''); }
  };

  const toggle = (id: number) => setPicked(p => { const n = new Set(p); if (n.has(id)) n.delete(id); else n.add(id); return n; });

  return (
    <Sheet open onClose={onClose} size="3xl" scroll={false}
      title={<span className="flex items-center gap-2"><FileDown className="w-5 h-5 text-sky-700" /> Export consults for review</span>}>
      <div className="flex flex-col min-h-0 max-h-[80vh]" data-testid="consult-export">
        <div className="p-4 space-y-3 border-b border-gray-200">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <label className="text-sm">
              <span className="block text-xs font-medium text-gray-600 mb-1">Unit</span>
              <select aria-label="Unit" value={filter.unit} onChange={e => setFilter(f => ({ ...f, unit: e.target.value, consultant: '' }))}
                className="w-full px-2 py-2 border border-gray-300 rounded bg-white">
                <option value="">All units</option>
                {units.map(u => <option key={u.value} value={u.value}>{u.label} ({u.count})</option>)}
              </select>
            </label>
            <label className="text-sm">
              <span className="block text-xs font-medium text-gray-600 mb-1">Consultant</span>
              <select aria-label="Consultant" value={filter.consultant} onChange={e => setFilter(f => ({ ...f, consultant: e.target.value }))}
                className="w-full px-2 py-2 border border-gray-300 rounded bg-white">
                <option value="">All consultants{filter.unit ? ' in this unit' : ''}</option>
                {consultants.map(o => <option key={o.value} value={o.value}>{o.label} ({o.count})</option>)}
              </select>
            </label>
          </div>
          <div className="flex flex-wrap items-end gap-2 text-sm">
            <label>
              <span className="block text-xs font-medium text-gray-600 mb-1">Received from</span>
              <input type="date" aria-label="Received from" value={filter.from || ''} max={filter.to || undefined}
                onChange={e => setFilter(f => ({ ...f, from: e.target.value }))} className="px-2 py-1.5 border border-gray-300 rounded bg-white" />
            </label>
            <label>
              <span className="block text-xs font-medium text-gray-600 mb-1">to</span>
              <input type="date" aria-label="Received to" value={filter.to || ''} min={filter.from || undefined}
                onChange={e => setFilter(f => ({ ...f, to: e.target.value }))} className="px-2 py-1.5 border border-gray-300 rounded bg-white" />
            </label>
            <div className="flex flex-wrap gap-1 pb-0.5">
              {([['today', 'Today'], ['week', 'Last 7 days'], ['month', 'Last 30 days']] as [RangePreset, string][]).map(([p, label]) => (
                <button key={p} type="button" onClick={() => preset(p)} className="px-2 py-1 text-xs rounded border border-gray-300 hover:bg-gray-50">{label}</button>
              ))}
              {(filter.from || filter.to) && (
                <button type="button" onClick={() => setFilter(f => ({ ...f, from: '', to: '' }))} className="px-2 py-1 text-xs rounded text-gray-600 hover:underline">Any date</button>
              )}
            </div>
          </div>
          {rangeWrong && <p className="text-xs text-red-700">The start date is after the end date.</p>}
          <div className="flex flex-wrap items-center gap-3 text-sm">
            {URGENCIES.map(u => (
              <label key={u} className="flex items-center gap-1">
                <input type="checkbox" checked={filter.urgencies.includes(u)}
                  onChange={e => setFilter(f => ({ ...f, urgencies: e.target.checked ? [...f.urgencies, u] : f.urgencies.filter(x => x !== u) }))} />
                {URGENCY_META[u].label}
              </label>
            ))}
            <label className="flex items-center gap-1 ml-auto">
              <input type="checkbox" checked={filter.openOnly} onChange={e => setFilter(f => ({ ...f, openOnly: e.target.checked }))} />
              Open consults only
            </label>
          </div>
        </div>

        <div className="flex-1 min-h-0 overflow-auto p-4">
          {error && <div className="bg-red-50 text-red-700 px-3 py-2 rounded text-sm">{error}</div>}
          {!all && !error && <div className="py-8 text-center"><Loader2 className="w-6 h-6 animate-spin mx-auto text-gray-400" /></div>}
          {all && shown.length === 0 && <p className="text-sm text-gray-500 py-6 text-center">No consults match.</p>}
          {all && shown.length > 0 && (
            <>
              <div className="flex items-center gap-3 text-xs mb-2">
                <span className="text-gray-600">{chosen.length} of {shown.length} selected</span>
                <button className="text-sky-700 hover:underline" onClick={() => setPicked(new Set(shown.map(c => c.id)))}>Select all</button>
                <button className="text-sky-700 hover:underline" onClick={() => setPicked(new Set())}>Select none</button>
              </div>
              <ul className="divide-y divide-gray-100">
                {shown.map(c => (
                  <li key={c.id}>
                    <label className="flex items-start gap-2 py-2 cursor-pointer">
                      <input type="checkbox" className="mt-1" checked={picked.has(c.id)} onChange={() => toggle(c.id)} aria-label={`Include ${c.patient_name}`} />
                      <span className="flex-1 min-w-0">
                        <span className="flex flex-wrap items-center gap-2">
                          <span className="font-medium text-gray-900">{c.patient_name}</span>
                          <span className={`px-1.5 py-0.5 rounded-full text-[11px] border ${URGENCY_META[c.urgency]?.color}`}>{URGENCY_META[c.urgency]?.label}</span>
                          <span className="text-[11px] text-gray-500">{STATUS_META[c.status]?.label}</span>
                        </span>
                        <span className="block text-xs text-gray-500 truncate">
                          {c.referring_unit}{c.ward ? ` · ${c.ward}` : ''} · {new Date(c.created_at).toLocaleDateString()} · {consultantOf(c).name}{unitOf(c) ? ` (${unitOf(c)})` : ''}
                        </span>
                      </span>
                    </label>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>

        <div className="p-4 border-t border-gray-200 flex flex-wrap gap-2 justify-end">
          <button onClick={() => make('share')} disabled={!chosen.length || !!busy}
            className="px-3 py-2 rounded text-sm border border-sky-600 text-sky-700 hover:bg-sky-50 disabled:opacity-50 flex items-center gap-1">
            {busy === 'share' ? <Loader2 className="w-4 h-4 animate-spin" /> : <Share2 className="w-4 h-4" />} Share PDF
          </button>
          <button onClick={() => make('download')} disabled={!chosen.length || !!busy}
            className="px-3 py-2 rounded text-sm bg-sky-700 text-white hover:bg-sky-800 disabled:opacity-50 flex items-center gap-1">
            {busy === 'download' ? <Loader2 className="w-4 h-4 animate-spin" /> : <FileDown className="w-4 h-4" />} Download PDF ({chosen.length})
          </button>
        </div>
      </div>
    </Sheet>
  );
};

export default ConsultExportModal;
