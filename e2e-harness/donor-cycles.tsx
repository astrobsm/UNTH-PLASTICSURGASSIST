/**
 * Test-only page: a donor site that heals and breaks down (the brief's
 * series), built with the real engine, shown in the real GraftSitePanel.
 * Fictional data only.
 */
import React from 'react';
import { createRoot } from 'react-dom/client';
import '../src/index.css';
import { GraftSitePanel } from '../src/components/graft/GraftSitePanel';
import {
  donorSiteCycles, donorReviewSchedule, donorTimelineMarkers, classifyTrend, predictCompletion,
} from '../api/_lib/graftAnalysis.js';

localStorage.setItem('auth_token', 'test-token');
const OP = '2026-01-01';
const DAYS = [14, 21, 35, 49, 63, 84, 105, 126, 150, 175];
const PCTS = [60, 95, 100, 82, 98, 80, 97, 83, 96, 85];
const iso = (d: number) => new Date(Date.UTC(2026, 0, 1) + d * 86400000).toISOString();
const series = DAYS.map((day, i) => ({
  assessmentId: i + 1, analysisId: i + 1, capturedAt: iso(day), day, closurePct: PCTS[i], openAreaCm2: null,
  imageUrl: null, overlayUrl: null, imageQualityScore: 0.9, scaleReliable: true, calibrationType: 'ruler',
  confidence: null, modelName: null, modelVersion: null, tissueStatus: 'unavailable', tissueReason: null,
  viabilityPct: null, epithelializedPct: null, comparable: true, comparabilityReason: null, composition: null,
  tissueSource: 'none', exceededBaseline: false,
}));
// Two calibrated photographs of different sizes and scales, for side by side.
const pic = (w: number, h: number, colour: string) => {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const g = c.getContext('2d')!; g.fillStyle = '#e8c4a8'; g.fillRect(0, 0, w, h); g.fillStyle = colour; g.fillRect(w / 4, h / 4, w / 2, h / 2);
  return c.toDataURL('image/png');
};
Object.assign(series[0], { imageUrl: pic(400, 300, '#b91c1c'), pixelsPerCm: 20 });  // 20 cm wide
Object.assign(series[9], { imageUrl: pic(800, 600, '#9a3412'), pixelsPerCm: 80 });  // 10 cm wide
const pts = series.map((p) => ({ day: p.day, pct: p.closurePct }));
const cycles = donorSiteCycles(pts);
const site: any = {
  id: 5, episode_id: 1, wound_id: 9, site_role: 'donor', site_label: 'Left thigh donor site',
  baseline_locked: true, baseline_area_cm2: 120, series,
  rate: { ok: false, reason: 'cycling' },
  trend: classifyTrend(pts, { kind: 'donor' }),
  prediction: predictCompletion(pts, { kind: 'donor' }),
  overdue: null, recommendations: [],
  donorCycles: cycles,
  donorSchedule: donorReviewSchedule({ operationDate: OP, cycles, lastSeenAt: iso(175), now: iso(190) }),
  donorMarkers: donorTimelineMarkers({
    cycles,
    reviews: [{ day: 50, treatments: ['Silicone contact layer'] }, { day: 90, treatments: ['Silicone contact layer', 'Compression'] }],
    orders: [{ day: 127, kind: 'biopsy', test: 'Donor site biopsy — 3 specimens', resultDay: 140 }],
  }),
};

createRoot(document.getElementById('harness')!).render(
  <div className="p-3 max-w-3xl mx-auto">
    <GraftSitePanel site={site} episode={{ id: 1, patient_id: 7, operation_date: OP, status: 'active', patient_name: 'Test Patient Fictional', hospital_number: 'TEST-0001' }}
      openAlerts={['Second breakdown of the donor site (POD 84)']} />
  </div>,
);
