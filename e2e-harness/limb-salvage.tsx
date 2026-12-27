/**
 * Test-only page: the Limb Salvage assessment for a synthetic patient, so the
 * lab unit dropdowns and "Fill from lab results" can be exercised.
 */
import React from 'react';
import { createRoot } from 'react-dom/client';
import '../src/index.css';
import { DiabeticFootAssessmentForm } from '../src/components/limbSalvage/DiabeticFootAssessmentForm';
import { patientService } from '../src/services/patientService';
import { useAuthStore } from '../src/store/authStore';

localStorage.setItem('auth_token', 'test-token');
try { (useAuthStore as any).setState({ user: { id: 1, name: 'Dr Test Registrar', role: 'registrar' } }); } catch { /* store shape */ }
(patientService as any).getAllPatients = async () => [
  { id: 'p9', first_name: 'TEST', last_name: 'PATIENT NINE', full_name: 'TEST PATIENT NINE', hospital_number: 'PT-000009', gender: 'male', date_of_birth: '1966-03-01' },
];

createRoot(document.getElementById('root')!).render(
  <DiabeticFootAssessmentForm patientId="p9" onSave={() => {}} onCancel={() => {}} />,
);
