/**
 * Test-only page: the Wound Monitor's New assessment window for a FICTIONAL
 * patient (id 7, wound 3). The spec fakes the photograph store with page.route.
 */
import React from 'react';
import { createRoot } from 'react-dom/client';
import { Toaster } from 'react-hot-toast';
import '../src/index.css';
import { CaptureAssessmentModal } from '../src/pages/WoundProgressMonitorPage';

localStorage.setItem('auth_token', 'harness-token');
const wound = { id: 3, patient_id: 7, label: 'Left leg ulcer', anatomical_location: 'leg', status: 'active' } as any;

createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <Toaster />
    <CaptureAssessmentModal wound={wound} measuredRefs={['already-used']}
      onClose={() => { document.body.dataset.closed = '1'; }}
      onSaved={() => { document.body.dataset.saved = '1'; }} />
  </React.StrictMode>,
);
