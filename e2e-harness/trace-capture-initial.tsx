/** Test-only page: the tracer opened with a clinic photo already loaded. Synthetic image. */
import React from 'react';
import { createRoot } from 'react-dom/client';
import '../src/index.css';
import { TraceCapture } from '../src/components/wound/TraceCapture';

const c = document.createElement('canvas'); c.width = 800; c.height = 600;
const g = c.getContext('2d')!; g.fillStyle = '#e8c4a8'; g.fillRect(0, 0, 800, 600); g.fillStyle = '#b91c1c'; g.fillRect(300, 200, 200, 200);
c.toBlob(b => {
  const file = new File([b!], 'clinic.jpg', { type: 'image/jpeg' });
  (window as any).__applied = [];
  createRoot(document.getElementById('harness')!).render(
    <div className="p-4 max-w-2xl"><TraceCapture woundId={91} patientId={501} saved={null} onApplied={a => (window as any).__applied.push(a)}
      initialFile={file} initialTakenAt="2026-12-16T09:01:00.000Z" /></div>,
  );
}, 'image/jpeg', 0.9);
