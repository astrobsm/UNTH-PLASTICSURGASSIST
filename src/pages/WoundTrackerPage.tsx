/**
 * Wound healing tracker (/wound-tracker): every active wound across patients,
 * worst first — area over time (traced, else length x width), % smaller since
 * the first measurement and the four flags (src/clinical/trackers/healingTracker).
 * Read-only: measuring is done in the WoundProgress Monitor.
 */
import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Activity, Loader2, RefreshCw } from 'lucide-react';
import { loadWoundTracker, type TrackedWound } from '../services/trackersService';
import { HEALING_TRACKER_RULES as R, cm2, rowLevel } from '../clinical/trackers/healingTracker';
import { AreaSparkline, FlagBadges, ThresholdNotice } from '../components/trackers/TrackerBits';

type Filter = 'all' | 'red' | 'amber' | 'none';

export default function WoundTrackerPage() {
  const [rows, setRows] = useState<TrackedWound[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [unavailable, setUnavailable] = useState<string[]>([]);
  const [filter, setFilter] = useState<Filter>('all');
  const [search, setSearch] = useState('');

  const load = useCallback(async () => {
    setLoading(true); setError(null);
    try {
      const r = await loadWoundTracker();
      setRows(r.rows); setUnavailable(r.unavailable);
    } catch (e: any) {
      setError(e?.message || 'Could not load the wounds. Check the connection and try again.');
    } finally { setLoading(false); }
  }, []);
  useEffect(() => { void load(); }, [load]);

  const counts = useMemo(() => ({
    red: rows.filter(r => rowLevel(r) === 'red').length,
    amber: rows.filter(r => rowLevel(r) === 'amber').length,
    none: rows.filter(r => rowLevel(r) === 'none').length,
  }), [rows]);
  const q = search.trim().toLowerCase();
  const shown = rows.filter(r => (filter === 'all' || rowLevel(r) === filter)
    && (!q || `${r.patientName} ${r.hospitalNumber} ${r.label} ${r.site}`.toLowerCase().includes(q)));

  return (
    <div className="max-w-6xl mx-auto p-4 space-y-4" data-testid="wound-tracker-page">
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <div>
          <h1 className="text-xl font-semibold text-clinical-dark flex items-center gap-2"><Activity className="w-6 h-6 text-blue-600" /> Wound healing tracker</h1>
          <p className="text-xs text-gray-500">Every active wound in the WoundProgress Monitor, worst first. Measure and photograph in the monitor.</p>
        </div>
        <button type="button" onClick={() => void load()} disabled={loading} className="px-3 py-1.5 rounded border text-sm flex items-center gap-1 disabled:opacity-50">
          {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <RefreshCw className="w-4 h-4" />} Refresh
        </button>
      </div>

      <ThresholdNotice extra={`Amber: under ${R.reductionPctBy4Weeks}% smaller at about 4 weeks, or no measurement/photo for more than ${R.staleDays} days. Red: not healed at 12 weeks (consider biopsy), or ${R.growthPct}% or more bigger since the last measurement. Area = traced area, else length x width (hollow dots).`} />

      <div className="flex flex-wrap gap-2 items-center">
        {([['all', `All (${rows.length})`], ['red', `Red (${counts.red})`], ['amber', `Amber (${counts.amber})`], ['none', `No flags (${counts.none})`]] as [Filter, string][]).map(([k, label]) => (
          <button key={k} type="button" onClick={() => setFilter(k)}
            className={`px-3 py-1 rounded-full text-sm border ${filter === k ? 'bg-blue-600 text-white border-blue-600' : 'bg-white'}`}>{label}</button>
        ))}
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search name, hospital number, site"
          className="ml-auto border rounded px-2 py-1 text-sm w-64 max-w-full" aria-label="Search wounds" />
      </div>

      {error && <p className="text-sm text-red-700">{error}</p>}
      {unavailable.length > 0 && <p className="text-xs text-gray-500">Could not read: {unavailable.join(', ')}.</p>}
      {!loading && !error && shown.length === 0 && <p className="text-sm text-gray-500">No active wounds{filter !== 'all' ? ' with this flag' : ''}.</p>}

      <div className="space-y-2">
        {shown.map(r => (
          <div key={r.woundId} className={`bg-white rounded border p-3 grid gap-3 md:grid-cols-[1fr_180px_1.3fr] ${rowLevel(r) === 'red' ? 'border-red-300' : rowLevel(r) === 'amber' ? 'border-amber-300' : ''}`}>
            <div className="text-sm">
              <Link to={`/patients/${r.patientId}`} className="font-medium text-blue-700 hover:underline">{r.patientName || 'Patient'}</Link>
              <span className="text-gray-500"> · {r.hospitalNumber || 'no hospital number'}</span>
              <div className="text-gray-800">{r.label}{r.site ? ` — ${r.site}` : ''}</div>
              <div className="text-xs text-gray-600 mt-1">
                {r.baselineArea != null ? `Start ${cm2(r.baselineArea)}` : 'Not measured'}
                {r.latestArea != null && r.points.length > 1 ? ` → now ${cm2(r.latestArea)}` : ''}
                {r.pctSmaller != null ? ` (${r.pctSmaller >= 0 ? `${Math.round(r.pctSmaller)}% smaller` : `${Math.round(-r.pctSmaller)}% bigger`})` : ''}
                {r.daysInCare != null ? ` · week ${Math.floor(r.daysInCare / 7)} of care` : ''}
                {r.lastSeenAt ? ` · last seen ${new Date(r.lastSeenAt).toLocaleDateString()}` : ''}
                {r.mixedSources ? ' · some points length x width' : ''}
              </div>
            </div>
            <div><AreaSparkline points={r.points} /></div>
            <div><FlagBadges flags={r.flags} /></div>
          </div>
        ))}
      </div>
    </div>
  );
}
