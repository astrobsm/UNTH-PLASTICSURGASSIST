/**
 * Entry point for /family-briefing/<token>: a separate, lightweight page. It
 * imports only the slideshow and the public link calls (publicLinks.ts) —
 * never the EMR (no App, API client, local database or service worker).
 * src/test/familyEntry.test.ts checks that stays true.
 */
import React from 'react';
import { createRoot } from 'react-dom/client';
import '../index.css';
import { FamilyBriefingApp, tokenFromLocation } from './FamilyBriefingApp';

createRoot(document.getElementById('root')!).render(
  <React.StrictMode><FamilyBriefingApp token={tokenFromLocation(window.location)} /></React.StrictMode>,
);
