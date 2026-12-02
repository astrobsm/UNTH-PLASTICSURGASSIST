/** Test-only page: the real Clinical Photos section for patient 7. The spec plays the server. */
import React from 'react';
import { createRoot } from 'react-dom/client';
import '../src/index.css';
import { MotionProvider } from '../src/components/motion';
import { ClinicalPhotosTab } from '../src/components/ClinicalPhotosTab';

const name = new URLSearchParams(location.search).get('user') || 'Dr Douglas';
createRoot(document.getElementById('root')!).render(
  <MotionProvider>
    <div className="p-4 max-w-4xl mx-auto">
      <ClinicalPhotosTab patientId="7" hospitalNumber="PT-23456" patientName="Onovo Ugwu" userName={name} />
    </div>
  </MotionProvider>,
);
