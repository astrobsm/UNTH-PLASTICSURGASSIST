/** Test-only page: the real Clinic Duties page. The spec plays the server. */
import React from 'react';
import { createRoot } from 'react-dom/client';
import { MemoryRouter } from 'react-router-dom';
import '../src/index.css';
import ClinicDutiesPage from '../src/pages/ClinicDutiesPage';

localStorage.setItem('auth_token', 'test-token');
createRoot(document.getElementById('root')!).render(
  <MemoryRouter><ClinicDutiesPage /></MemoryRouter>,
);
