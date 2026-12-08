/** Test-only page: the fluid chart with the background scan queue. */
import React, { useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { MemoryRouter } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import '../src/index.css';
import FluidBalanceChart from '../src/components/FluidBalanceChart';
import { startScanQueue } from '../src/services/scanQueue';

localStorage.setItem('auth_token', 'test-token');

const App = () => {
  useEffect(() => startScanQueue(), []);
  return (
    <MemoryRouter>
      <Toaster />
      <div className="max-w-3xl mx-auto p-4">
        <FluidBalanceChart patientId="7" hospitalNumber="TST/0002" userName="Dr Test" />
      </div>
    </MemoryRouter>
  );
};
createRoot(document.getElementById('harness')!).render(<App />);
