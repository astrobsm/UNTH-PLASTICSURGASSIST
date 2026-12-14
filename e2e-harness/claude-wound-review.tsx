/** Test-only page: the "Claude review" button on two synthetic wound photographs. No real patient data. */
import React from 'react';
import { createRoot } from 'react-dom/client';
import { Toaster } from 'react-hot-toast';
import '../src/index.css';
import { ClaudeWoundReviewButton } from '../src/components/wound/ClaudeWoundReview';

localStorage.setItem('auth_token', 'test-token');

/** A drawn "wound": a red bed with a yellow slough patch, smaller in the later picture. */
function drawn(rx: number): string {
  const c = document.createElement('canvas');
  c.width = 480; c.height = 360;
  const g = c.getContext('2d')!;
  g.fillStyle = '#c99a7a'; g.fillRect(0, 0, 480, 360);
  g.fillStyle = '#b3262d'; g.beginPath(); g.ellipse(240, 180, rx, rx * 0.6, 0, 0, Math.PI * 2); g.fill();
  g.fillStyle = '#e8d36a'; g.beginPath(); g.ellipse(220, 170, rx * 0.35, rx * 0.2, 0, 0, Math.PI * 2); g.fill();
  return c.toDataURL('image/jpeg', 0.8);
}

const photos = [
  { src: drawn(140), captured_at: '2026-11-01T09:00:00Z', label: '12.0 cm²' },
  { src: drawn(110), captured_at: '2026-11-15T09:00:00Z', label: '8.1 cm²' },
  { src: drawn(80), captured_at: '2026-12-01T09:00:00Z', label: '4.9 cm²' },
];

createRoot(document.getElementById('harness')!).render(
  <div className="max-w-3xl mx-auto p-4 space-y-3">
    <Toaster />
    <h1 className="font-semibold">Wound photographs</h1>
    <div className="flex gap-2">{photos.map(p => <img key={p.captured_at} src={p.src} alt="" className="w-24 h-24 object-cover rounded" />)}</div>
    <ClaudeWoundReviewButton patientId={7} photos={photos} context={{ location: 'Left medial malleolus', aetiology: 'Sickle cell disease' }} />
  </div>,
);
