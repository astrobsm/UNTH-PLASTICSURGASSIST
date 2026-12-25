/** Test-only page: the sickle cell ulcer "Draft with Claude" panel with a synthetic case. */
import React from 'react';
import { createRoot } from 'react-dom/client';
import { Toaster } from 'react-hot-toast';
import '../src/index.css';
import { ScdClaudeDraft } from '../src/components/scdUlcer/ScdClaudeDraft';

localStorage.setItem('auth_token', 'test-token');
createRoot(document.getElementById('root')!).render(
  <>
    <Toaster />
    <ScdClaudeDraft patientId="p1" ageYears={30} sex="Female" hasReview
      answers={{ wound_hx: { site: 'Medial malleolus', side: 'Left' }, measure: { length: 4, width: 3 } }}
      app={{ area_cm2_length_x_width: 12 }} trend={[]} />
  </>,
);
