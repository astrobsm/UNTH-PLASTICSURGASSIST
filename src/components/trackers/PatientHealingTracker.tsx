/**
 * The wound healing tracker for one patient (patient page, above the
 * WoundProgress Monitor): each of the patient's wounds with its area chart and
 * flags. Same rules as /wound-tracker.
 */
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { loadWoundTracker, type TrackedWound } from '../../services/trackersService';
import { cm2, rowLevel } from '../../clinical/trackers/healingTracker';
import { AreaSparkline, FlagBadges } from './TrackerBits';
import { THRESHOLD_STATUS } from '../../clinical/trackers/healingTracker';

export default function PatientHealingTracker({ patientId }: { patientId: string | number | undefined | null }) {
  const [rows, setRows] = useState<TrackedWound[] | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (patientId == null || !/^\d+$/.test(String(patientId))) { setRows([]); return; }
    let live = true;
    loadWoundTracker(patientId).then(r => { if (live) setRows(r.rows); }).catch(() => { if (live) setFailed(true); });
    return () => { live = false; };
  }, [patientId]);

  if (failed || !rows || rows.length === 0) return null;
  return (
    <div className="mb-3 rounded border bg-white p-3" data-testid="patient-healing-tracker">
      <div className="flex items-center justify-between gap-2 mb-2">
        <h4 className="text-sm font-semibold">Healing tracker</h4>
        <Link to="/wound-tracker" className="text-xs text-blue-700 hover:underline">All wounds</Link>
      </div>
      <div className="space-y-2">
        {rows.map(r => (
          <div key={r.woundId} className={`grid gap-2 sm:grid-cols-[1fr_170px] text-sm border-l-4 pl-2 ${rowLevel(r) === 'red' ? 'border-red-400' : rowLevel(r) === 'amber' ? 'border-amber-400' : 'border-green-400'}`}>
            <div>
              <div className="font-medium">{r.label}{r.site ? ` — ${r.site}` : ''}{r.healed ? ' (healed)' : ''}</div>
              <div className="text-xs text-gray-600">
                {r.baselineArea != null ? `Start ${cm2(r.baselineArea)}` : 'Not measured'}
                {r.latestArea != null && r.points.length > 1 ? ` → ${cm2(r.latestArea)}` : ''}
                {r.pctSmaller != null ? ` (${r.pctSmaller >= 0 ? `${Math.round(r.pctSmaller)}% smaller` : `${Math.round(-r.pctSmaller)}% bigger`})` : ''}
                {r.daysInCare != null ? ` · week ${Math.floor(r.daysInCare / 7)}` : ''}
              </div>
              {!r.healed && <div className="mt-1"><FlagBadges flags={r.flags} /></div>}
            </div>
            <AreaSparkline points={r.points} width={160} height={36} />
          </div>
        ))}
      </div>
      <p className="text-[11px] text-gray-500 mt-2">{THRESHOLD_STATUS}.</p>
    </div>
  );
}
