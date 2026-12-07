/**
 * Test-only page: the real Medical Scribe panel. Its API calls are answered by
 * the spec (page.route), so the whole flow runs without a server or a login.
 */
import React from 'react';
import { createRoot } from 'react-dom/client';
import '../src/index.css';
import '../src/components/motion/motion.css';
import { MotionProvider } from '../src/components/motion';
import { ClinicalScribePanel } from '../src/components/scribe/ClinicalScribePanel';
import { useAuthStore } from '../src/store/authStore';
import { loadPdfLibrary } from '../src/utils/pdfUtils';

// The app fetches the PDF library in the background after start-up (main.tsx).
void loadPdfLibrary();

useAuthStore.setState({ user: { id: '1', name: 'Dr Douglas', email: 'x', role: 'consultant', privileges: [] } as any, token: 't' } as any);

const patient = { id: 7, first_name: 'Onovo', last_name: 'Ugwu', hospital_number: 'PT-23456', date_of_birth: '1992-12-09', sex: 'Male', allergies: ['Penicillin'] };

createRoot(document.getElementById('root')!).render(
  <MotionProvider>
    <div className="p-3 sm:p-6 max-w-5xl mx-auto"><ClinicalScribePanel patient={patient} /></div>
  </MotionProvider>,
);
