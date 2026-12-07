/**
 * Test-only page: the academic meeting dashboard reminder (at the time given
 * in ?now=) above the real schedule page. The spec plays the server.
 */
import React from 'react';
import { createRoot } from 'react-dom/client';
import { MemoryRouter } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import '../src/index.css';
import AcademicMeetingReminder from '../src/components/AcademicMeetingReminder';
import AcademicMeetingsPage from '../src/pages/AcademicMeetingsPage';

localStorage.setItem('auth_token', 'test-token');
const q = new URLSearchParams(location.search);
const now = q.get('now') ? new Date(q.get('now')!) : undefined;
createRoot(document.getElementById('root')!).render(
  <MemoryRouter>
    <Toaster />
    <div className="p-4">
      <AcademicMeetingReminder now={now} />
      {q.get('page') !== '0' && <AcademicMeetingsPage />}
    </div>
  </MemoryRouter>,
);
