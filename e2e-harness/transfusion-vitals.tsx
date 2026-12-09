/** Test-only page: the patient record's transfusion tab, for the manual vitals entry. */
import React from 'react';
import { createRoot } from 'react-dom/client';
import { MemoryRouter } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import '../src/index.css';
import BloodTransfusionTab from '../src/components/BloodTransfusionTab';

localStorage.setItem('auth_token', 'test-token');

createRoot(document.getElementById('harness')!).render(
  <MemoryRouter>
    <Toaster />
    <div className="max-w-4xl mx-auto p-4">
      <BloodTransfusionTab patientId={7} hospitalNumber="TST/0001" patientName="Test Patient" userName="Dr Test" />
    </div>
  </MemoryRouter>,
);
