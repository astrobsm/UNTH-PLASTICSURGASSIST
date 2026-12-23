/**
 * Test-only page: what someone holding a team link sees. The spec fakes the
 * server with page.route; ?refresh=ms shortens the "newer copy?" check.
 */
import React from 'react';
import { createRoot } from 'react-dom/client';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import '../src/index.css';
import TeamBriefingPage from '../src/pages/TeamBriefingPage';

const refresh = Number(new URLSearchParams(window.location.search).get('refresh')) || 60_000;

createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <MemoryRouter initialEntries={['/team-briefing/harnessTokenAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA']}>
      <Routes><Route path="/team-briefing/:token" element={<TeamBriefingPage refreshMs={refresh} />} /></Routes>
    </MemoryRouter>
  </React.StrictMode>,
);
