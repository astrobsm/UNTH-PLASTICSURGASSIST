import React from 'react';
import { useScanJobs } from '../../hooks/useScanJobs';
import { patientKeyOf, type ScanJob } from '../../services/scanQueue';

/**
 * In a form: scans of this kind for this patient that were read in the
 * background and are waiting to be confirmed, and any still waiting for the
 * network. Renders nothing when there are none.
 */
const ReadyScansBanner: React.FC<{
  target: string;
  patient: { name?: string; hospitalNumber?: string };
  onReview: (job: ScanJob) => void;
}> = ({ target, patient, onReview }) => {
  const jobs = useScanJobs({ target, patientKey: patientKeyOf(patient), statuses: ['queued', 'reading', 'ready', 'failed'] });
  if (jobs.length === 0) return null;
  const ready = jobs.filter((j) => j.status === 'ready');
  const waiting = jobs.filter((j) => j.status === 'queued' || j.status === 'reading').length;
  const failed = jobs.filter((j) => j.status === 'failed').length;
  return (
    <div className="rounded-lg border border-amber-300 bg-amber-50 px-3 py-2 text-sm flex flex-wrap items-center gap-2" data-testid={`ready-scans-${target}`}>
      {ready.length > 0 && (
        <>
          <span className="font-medium text-amber-900">{ready.length} scan{ready.length === 1 ? '' : 's'} read and ready to confirm</span>
          {ready.map((j) => (
            <button key={j.id} type="button" onClick={() => onReview(j)}
              className="px-2.5 py-1 rounded bg-amber-500 text-white text-xs font-medium hover:bg-amber-600">
              Review {new Date(j.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </button>
          ))}
        </>
      )}
      {waiting > 0 && <span className="text-amber-900">{waiting} saved, waiting for the network to be read</span>}
      {failed > 0 && <span className="text-red-700">{failed} could not be read — see the scans tray at the top</span>}
    </div>
  );
};

export default ReadyScansBanner;
