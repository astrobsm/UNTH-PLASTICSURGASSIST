/** Test-only page: the real patient registration form. The spec plays the server. */
import React from 'react';
import { createRoot } from 'react-dom/client';
import '../src/index.css';
import { PatientRegistrationForm } from '../src/components/PatientRegistrationForm';

declare global { interface Window { __registered?: string } }
localStorage.setItem('auth_token', 'test-token');
createRoot(document.getElementById('root')!).render(
  <div className="p-4 max-w-4xl mx-auto">
    <PatientRegistrationForm onSuccess={(id) => { window.__registered = id; }} />
  </div>,
);
