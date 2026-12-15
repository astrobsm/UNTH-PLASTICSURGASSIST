/**
 * Test-only page: the mortality review (?kind=mortality) or the VTE audit
 * (?kind=vte). The spec plays the server, including Claude's sections.
 */
import React from 'react';
import { createRoot } from 'react-dom/client';
import { MemoryRouter } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import '../src/index.css';
import MortalityReview from '../src/components/meetings/MortalityReview';
import VTEAudit from '../src/components/meetings/VTEAudit';

localStorage.setItem('auth_token', 'test-token');
const kind = new URLSearchParams(location.search).get('kind');
createRoot(document.getElementById('root')!).render(
  <MemoryRouter>
    <Toaster />
    <div className="mx-auto max-w-6xl p-4">{kind === 'vte' ? <VTEAudit /> : <MortalityReview />}</div>
  </MemoryRouter>,
);
