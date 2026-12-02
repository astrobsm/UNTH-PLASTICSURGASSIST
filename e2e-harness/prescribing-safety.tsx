/** Test-only page: the real prescription builder for patient 7. The spec plays the server. */
import React from 'react';
import { createRoot } from 'react-dom/client';
import '../src/index.css';
import { MotionProvider } from '../src/components/motion';
import { PrescriptionBuilder } from '../src/components/prescriptions/PrescriptionBuilder';

declare global { interface Window { __saved?: { items: any[]; notes: string } } }

createRoot(document.getElementById('root')!).render(
  <MotionProvider>
    <div className="p-4 max-w-4xl mx-auto">
      <PrescriptionBuilder
        patient={{ id: 7, name: 'Onovo Ugwu', hospitalNumber: 'PT-23456', allergies: 'Septrin' }}
        prescriber={{ name: 'Dr Douglas', role: 'Consultant' }}
        onSave={(items, notes) => { window.__saved = { items, notes }; }}
      />
    </div>
  </MotionProvider>,
);
