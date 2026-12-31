/**
 * Warning on a burn chart saved while the old photo "AI Burn Expert" could put
 * RANDOM regions on the TBSA map (see src/utils/burnChartReview.ts). Hidden once
 * a consultant marks the chart "Checked — chart correct".
 */
import React, { useEffect, useState } from 'react';
import { AlertTriangle } from 'lucide-react';
import { apiClient } from '../../services/apiClient';
import { BurnReview, DeviceBurnRecord, chartRisk } from '../../utils/burnChartReview';

export const BurnChartRandomBanner: React.FC<{ record: DeviceBurnRecord }> = ({ record }) => {
  const risk = chartRisk(record);
  const [review, setReview] = useState<BurnReview | null>(null);
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    if (!risk.atRisk) return;
    let live = true;
    apiClient.get<{ marks: Record<string, BurnReview> }>(
      `/burn-chart-review?action=status&key=${encodeURIComponent(risk.key)}`, { freshRead: true },
    ).then((r) => { if (live) { setReview(r?.marks?.[risk.key] || null); setChecked(true); } })
      .catch(() => { if (live) setChecked(false); });
    return () => { live = false; };
  }, [risk.atRisk, risk.key]);

  if (!risk.atRisk || review?.mark === 'checked_correct') return null;

  const recharting = review?.mark === 'needs_recharting';
  return (
    <div role="alert" className={`border-l-4 rounded p-3 my-3 text-sm ${recharting || risk.likely ? 'bg-red-50 border-red-600 text-red-900' : 'bg-yellow-50 border-yellow-500 text-yellow-900'}`}>
      <div className="flex items-start gap-2">
        <AlertTriangle className="h-5 w-5 flex-shrink-0 mt-0.5" />
        <div>
          {recharting ? (
            <p className="font-semibold">A consultant marked this burn chart &quot;Needs re-charting&quot;{review?.by ? ` (${review.by})` : ''}. Do not use its TBSA, scores or fluid plan.</p>
          ) : risk.likely ? (
            <p className="font-semibold">This burn chart almost certainly holds RANDOM regions from the old photo estimate ({risk.decimalRegionCount} region{risk.decimalRegionCount === 1 ? '' : 's'} with decimal %). Re-chart the TBSA before using it.</p>
          ) : (
            <p className="font-semibold">This burn chart was saved while the old photo &quot;AI&quot; could fill the TBSA map with RANDOM regions. Check the TBSA against the patient before relying on it.</p>
          )}
          <p className="mt-1">
            The TBSA, Baux/ABSI scores and fluid plan shown here were worked out from the saved map.
            {review?.note ? ` Note: ${review.note}.` : ''}
            {!checked ? ' (Review status could not be checked — offline?)' : ' A consultant can mark it in Burn Care → Charts to re-check.'}
          </p>
        </div>
      </div>
    </div>
  );
};

export default BurnChartRandomBanner;
