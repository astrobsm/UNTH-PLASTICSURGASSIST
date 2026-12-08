import { useEffect, useState } from 'react';
import { listScanJobs, onScanJobsChanged, type ScanJob, type ScanStatus } from '../services/scanQueue';

/** Scan jobs on this device, kept current as they are read, confirmed or discarded. */
export function useScanJobs(filter: { statuses?: ScanStatus[]; target?: string; patientKey?: string; returnPath?: string } = {}): ScanJob[] {
  const [jobs, setJobs] = useState<ScanJob[]>([]);
  const key = JSON.stringify(filter);
  useEffect(() => {
    let off = false;
    const load = () => { listScanJobs(filter).then((j) => { if (!off) setJobs(j); }).catch(() => {}); };
    load();
    const unsub = onScanJobsChanged(load);
    return () => { off = true; unsub(); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);
  return jobs;
}
