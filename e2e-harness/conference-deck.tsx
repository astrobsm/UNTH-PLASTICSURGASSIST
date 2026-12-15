/**
 * Test-only page: the Clinical Conference builder. The spec plays the server
 * (Claude's sections) and checks the deck, image editing and export.
 */
import React from 'react';
import { createRoot } from 'react-dom/client';
import { MemoryRouter } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import '../src/index.css';
import ClinicalConference from '../src/components/meetings/ClinicalConference';

localStorage.setItem('auth_token', 'test-token');
createRoot(document.getElementById('root')!).render(
  <MemoryRouter>
    <Toaster />
    <div className="mx-auto max-w-6xl p-4"><ClinicalConference /></div>
  </MemoryRouter>,
);
