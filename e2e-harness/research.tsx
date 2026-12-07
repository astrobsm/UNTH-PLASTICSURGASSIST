/** Test-only page: the real Research & Analytics screen. The spec plays the server. */
import React from 'react';
import { createRoot } from 'react-dom/client';
import { Toaster } from 'react-hot-toast';
import '../src/index.css';
import ResearchAnalyticsPage from '../src/pages/ResearchAnalyticsPage';

localStorage.setItem('auth_token', 'test-token');
localStorage.removeItem('research_paper_draft_v1');
createRoot(document.getElementById('root')!).render(<><Toaster /><ResearchAnalyticsPage /></>);
