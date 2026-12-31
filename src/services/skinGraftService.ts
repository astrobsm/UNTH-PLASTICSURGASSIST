/**
 * The client half of photographic graft monitoring.
 *
 * A graft site is a wound, so nothing here captures or measures a photograph —
 * that goes through the existing wound pipeline. This asks the server what a
 * measured photograph means for a graft, and reads back the series.
 */

import { apiClient } from './apiClient';

export type SiteRole = 'recipient' | 'donor';

export interface GraftEpisode {
  id: number;
  patient_id: number;
  surgery_id?: number | null;
  episode_label?: string | null;
  graft_type?: string | null;
  graft_thickness_mm?: number | null;
  mesh_ratio?: string | null;
  operation_date?: string | null;
  status: string;
  notes?: string | null;
  site_count?: number;
  open_alerts?: number;
  patient_name?: string;
  hospital_number?: string;
}

export interface SeriesPoint {
  assessmentId: number;
  /** Scale of the stored photograph (pixels per cm), when it was calibrated. */
  pixelsPerCm?: number | null;
  analysisId?: number | null;
  capturedAt: string;
  day: number | null;
  openAreaCm2: number | null;
  closurePct: number | null;
  /** Traced surface composition, null when the clinician did not trace one. */
  composition: {
    granulation: number | null; slough: number | null;
    necrotic: number | null; epithelial: number | null;
  } | null;
  tissueSource?: 'none' | 'clinician' | 'model';
  exceededBaseline?: boolean;
  imageUrl?: string | null;
  overlayUrl?: string | null;
  imageQualityScore: number | null;
  scaleReliable: boolean;
  calibrationType?: string | null;
  confidence: number | null;
  modelName?: string | null;
  modelVersion?: string | null;
  tissueStatus: 'unavailable' | 'model' | 'clinician';
  tissueReason?: string | null;
  viabilityPct: number | null;
  epithelializedPct: number | null;
  comparable: boolean | null;
  comparabilityReason?: string | null;
}

export interface Trend {
  trend: 'improving' | 'stable' | 'deteriorating' | 'expected' | 'accelerated' | 'delayed' | 'uncertain' | 'cycling' | 'closed';
  reason: string;
}

export interface Prediction {
  ok: boolean;
  method: string;
  isValidatedModel?: boolean;
  reason?: string;
  alreadyComplete?: boolean;
  /** Donor site closed on the latest photograph; durability not yet confirmed. */
  closedUnconfirmed?: boolean;
  /** Donor site breaking down and re-closing: no projection is made. */
  cycling?: boolean;
  currentDay?: number;
  currentPct?: number;
  predictedDay?: number;
  predictedRange?: [number, number] | null;
  intervalBasis?: string;
  ratePctPerDay?: number;
  r2?: number | null;
  basis?: string;
}

export interface Recommendation {
  priority: 'urgent' | 'high' | 'routine' | 'information';
  code: string;
  text: string;
  basis: string;
}

export interface GeneralMeasure { area: string; text: string }

export interface GraftSite {
  id: number;
  episode_id: number;
  wound_id: number;
  site_role: SiteRole;
  site_label?: string | null;
  anatomical_location?: string | null;
  defect_area_cm2?: number | null;
  baseline_area_cm2?: number | null;
  baseline_assessment_id?: number | null;
  baseline_captured_at?: string | null;
  baseline_locked: boolean;
  planned_coverage_cm2?: number | null;
  planned_harvest_cm2?: number | null;
  series: SeriesPoint[];
  rate: { ok: boolean; pctPerDay?: number; cm2PerDay?: number | null; r2?: number | null; basis?: string; reason?: string };
  trend: Trend;
  prediction: Prediction | null;
  overdue: { severity: string; message: string; days: number } | null;
  recommendations: Recommendation[];
  /** Donor sites only: heal-peel-heal cycles (api/_lib/graftAnalysis.js donorSiteCycles). */
  donorCycles?: DonorCycles | null;
  /** Donor sites only: when the next review is due (draft schedule). */
  donorSchedule?: DonorSchedule | null;
  /** Donor sites only: breakdowns, treatment changes, swabs, biopsies, results. */
  donorMarkers?: DonorMarker[];
  /** Donor sites only: the latest signed donor site review linked to this site. */
  donorLatestReview?: DonorReviewEvent | null;
}

export interface DonorReviewEvent {
  reviewId: number;
  date: string | null;
  day: number | null;
  redFlags: string[];
  treatments: string[];
  steroidStop: string;
  biopsyTaken: boolean;
  histology?: string;
  dif?: string;
  patch?: string;
  recordedBy: string | null;
}

export interface DonorSchedule {
  phase: 'open' | 'closed_fortnightly' | 'closed_monthly' | 'closed_final' | 'complete';
  label: string;
  nextDue: string | null;
  overdue: boolean;
  daysOverdue: number;
  plan: string[];
  draft: boolean;
}

export interface DonorMarker {
  day: number;
  kind: 'breakdown' | 'treatment' | 'swab' | 'biopsy' | 'result';
  /** B1, B2… / T / S / Bx / R — printed on the curve, so colour is never the only cue. */
  code: string;
  label: string;
}

export interface DonorCycles {
  state: 'no_data' | 'expected' | 'delayed' | 'non_healing' | 'closed_unconfirmed' | 'durably_healed' | 'breakdown' | 'cycling';
  closedNow: boolean;
  durable: boolean;
  breakdownCount: number;
  breakdowns: { day: number; openPct: number | null; clinicianRecorded: boolean; source?: 'clinician' | 'measured' }[];
  cycles: { cycle: number; startDay: number; closedDay: number | null; closedSource?: 'clinician' | 'measured'; brokeDownDay: number | null; daysClosed: number | null; peakOpenPct: number | null }[];
  longestClosedDays: number | null;
  totalDaysOpen: number;
  closedIntervalTrend: 'lengthening' | 'shortening' | 'unchanged' | null;
  /** Closed spells for shading the curve; ongoing = still closed now. */
  closedPeriods?: { cycle: number; fromDay: number; toDay: number | null; ongoing: boolean }[];
  /** Photographs whose area was not used because the scale was unreliable. */
  ignoredForScale?: number;
  draft: boolean;
}

export interface GraftAlert {
  id: number;
  episode_id: number;
  site_id?: number | null;
  severity: 'info' | 'warning' | 'urgent';
  code: string;
  message: string;
  acknowledged_at?: string | null;
  created_at: string;
}

export interface GraftPlan {
  ok: true;
  defectAreaCm2: number;
  coverageMarginPct: number;
  meshRatio: string;
  expansionFactor: number;
  plannedCoverageCm2: number;
  plannedHarvestCm2: number;
  isEstimate: true;
}

export const skinGraftService = {
  episodesFor(patientId: number | string): Promise<{ episodes: GraftEpisode[] }> {
    return apiClient.get(`/skin-grafts?patientId=${encodeURIComponent(String(patientId))}`);
  },

  episode(id: number | string): Promise<{
    episode: GraftEpisode; sites: GraftSite[]; alerts: GraftAlert[];
    generalMeasures?: GeneralMeasure[];
  }> {
    return apiClient.get(`/skin-grafts/episode/${encodeURIComponent(String(id))}`);
  },

  dashboard(): Promise<{ episodes: GraftEpisode[] }> {
    return apiClient.get('/skin-grafts/dashboard');
  },

  createEpisode(body: {
    patientId: number | string; surgeryId?: number | null; episodeLabel?: string;
    graftType?: string; graftThicknessMm?: number; meshRatio?: string;
    operationDate?: string; notes?: string;
  }): Promise<{ episode: GraftEpisode }> {
    return apiClient.post('/skin-grafts', body);
  },

  addSite(body: {
    episodeId: number; woundId: number; siteRole: SiteRole;
    siteLabel?: string; anatomicalLocation?: string; bodySide?: string; defectAreaCm2?: number;
  }): Promise<{ site: GraftSite }> {
    return apiClient.post('/skin-grafts/site', body);
  },

  /**
   * Fixes the denominator graft take is measured against.
   *
   * Rejects with 409 if a baseline is already locked; pass `force` only when
   * the original was genuinely wrong, because re-locking rewrites every
   * percentage in the series.
   */
  lockBaseline(body: { siteId: number; assessmentId: number; force?: boolean }): Promise<{ site: GraftSite }> {
    return apiClient.post('/skin-grafts/baseline', body);
  },

  /** Derives the graft numbers for a photograph the wound pipeline has saved. */
  analyse(body: {
    siteId: number; assessmentId: number;
    pixelsPerCm?: number; previousPixelsPerCm?: number;
    tissueStatus?: string; tissueReason?: string;
    /**
     * A clinician's tracing of the whole site and the raw area within it.
     * When present the server derives the proportion from these two areas
     * rather than from the locked baseline, because both come from the same
     * photograph.
     */
    tracedTotalAreaCm2?: number; tracedRawAreaCm2?: number; tracedHealedPct?: number;
  }): Promise<{
    analysis: any; closure: any; comparability: { comparable: boolean; reason: string };
    trend: Trend; prediction: Prediction | null; alerts: GraftAlert[]; day: number | null;
    baselineLocked: boolean;
  }> {
    return apiClient.post('/skin-grafts/analyse', body);
  },

  plan(body: {
    defectAreaCm2: number; coverageMarginPct?: number; meshRatio?: string; siteId?: number;
  }): Promise<{ plan: GraftPlan }> {
    return apiClient.post('/skin-grafts/plan', body);
  },

  acknowledgeAlert(alertId: number): Promise<{ alert: GraftAlert }> {
    return apiClient.put('/skin-grafts/alert', { alertId });
  },
};

export default skinGraftService;
