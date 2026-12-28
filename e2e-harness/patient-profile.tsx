/** Test-only page: the real patient profile for a synthetic patient (seeded into the local database). */
import React from 'react';
import { createRoot } from 'react-dom/client';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import '../src/index.css';
import { db } from '../src/db/database';
import { useAuthStore } from '../src/store/authStore';
import { PatientProfile } from '../src/pages/PatientProfile';

class Boundary extends React.Component<{ children: React.ReactNode }, { error: Error | null }> {
  state = { error: null as Error | null };
  static getDerivedStateFromError(error: Error) { return { error }; }
  componentDidCatch(error: Error, info: React.ErrorInfo) { console.error('HARNESS CRASH', error?.message, error?.stack, info.componentStack); }
  render() { return this.state.error ? <pre data-testid="crash">{String(this.state.error?.stack || this.state.error)}</pre> : this.props.children; }
}

localStorage.setItem('auth_token', 'test-token');
useAuthStore.setState({ user: { id: 'u1', name: 'Dr Test', email: 't@example.com', role: 'consultant' } as any, token: 'test-token' } as any);

(async () => {
  await (db as any).patients.put({ id: 7, first_name: 'Test', last_name: 'Patient', hospital_number: 'PT-000007', dob: '1956-02-10', gender: 'Male', sex: 'Male', status: 'active' });
  createRoot(document.getElementById('root')!).render(
    <Boundary>
      <MemoryRouter initialEntries={['/patients/7']}>
        <Routes><Route path="/patients/:id" element={<PatientProfile />} /></Routes>
      </MemoryRouter>
    </Boundary>,
  );
})();
