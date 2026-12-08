/** Test-only page: the real app header (Layout) over stand-in pages. */
import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import '../src/index.css';
import Layout from '../src/components/Layout';
import { useAuthStore } from '../src/store/authStore';

localStorage.setItem('auth_token', 'test-token');
useAuthStore.setState({ user: { id: '1', name: 'Dr Test User', email: 'x', role: 'consultant', privileges: [] } as any, token: 't' } as any);

const Page = ({ name, next }: { name: string; next?: string }) => (
  <div>
    <h1 data-testid="page">{name}</h1>
    {next && <Link to={next}>Open {next}</Link>}
  </div>
);

// Not #root: Layout -> SWUpdateBanner imports main.tsx, which mounts the whole app into #root.
createRoot(document.getElementById('harness')!).render(
  <BrowserRouter>
    <Layout>
      <Routes>
        <Route path="/" element={<Page name="Dashboard" next="/patients" />} />
        <Route path="/patients" element={<Page name="Patients" next="/patients/7" />} />
        <Route path="/patients/7" element={<Page name="Patient 7" />} />
        <Route path="*" element={<Page name="Other" next="/patients" />} />
      </Routes>
    </Layout>
  </BrowserRouter>,
);
