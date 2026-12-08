/** Test-only page: the real Patients page. The spec plays the server. */
import React from 'react';
import { createRoot } from 'react-dom/client';
import { MemoryRouter } from 'react-router-dom';
import '../src/index.css';
import Patients from '../src/pages/Patients';
import { useAuthStore } from '../src/store/authStore';

localStorage.setItem('auth_token', 'test-token');
useAuthStore.setState({ user: { id: '1', name: 'Dr Test User', email: 'x', role: 'consultant', privileges: [] } as any, token: 't' } as any);
// Not #root: Patients -> Layout -> SWUpdateBanner imports main.tsx, which
// mounts the whole app into #root.
createRoot(document.getElementById('harness')!).render(
  <MemoryRouter><Patients /></MemoryRouter>,
);
