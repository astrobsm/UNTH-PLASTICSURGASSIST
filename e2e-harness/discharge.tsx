/** Test-only page: the real Discharge section, completing through dischargeCompletionService. The spec plays the server. */
import React from 'react';
import { createRoot } from 'react-dom/client';
import '../src/index.css';
import { DischargePlanning } from '../src/components/DischargePlanning';
import { completeDischarge } from '../src/services/dischargeCompletionService';

declare global { interface Window { __outcome?: any } }
localStorage.setItem('auth_token', 'test-token');
createRoot(document.getElementById('root')!).render(
  <div className="p-4 max-w-4xl mx-auto">
    <DischargePlanning patientId="7" onComplete={async (plan) => {
      window.__outcome = await completeDischarge({ patientId: '7', patient: { first_name: 'Onovo', last_name: 'Ugwu', hospital_number: 'PT-23456' }, plan, preparedBy: 'Dr Douglas' });
    }} />
  </div>,
);
