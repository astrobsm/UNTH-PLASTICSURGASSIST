/** Test-only page: the graft capture flow for a fictional donor site. */
import React from 'react';
import { createRoot } from 'react-dom/client';
import '../src/index.css';
import { GraftCaptureFlow } from '../src/components/graft/GraftCaptureFlow';

localStorage.setItem('auth_token', 'test-token');
const site: any = { id: 5, episode_id: 1, wound_id: 9, site_role: 'donor', site_label: 'Left thigh donor site', baseline_locked: false, series: [] };
createRoot(document.getElementById('harness')!).render(
  <GraftCaptureFlow site={site} patientId={7} onClose={() => {}} onSaved={() => {}} />,
);
