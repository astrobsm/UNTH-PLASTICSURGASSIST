/**
 * Test-only page: a scar assessment (top view + side view) saved the way
 * ScarCaptureFlow saves it, with the pending banner, the header tray and the
 * background capture queue.
 */
import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { MemoryRouter } from 'react-router-dom';
import toast, { Toaster } from 'react-hot-toast';
import '../src/index.css';
import ScansTray from '../src/components/scans/ScansTray';
import { PendingCapturesBanner, CAPTURE_WAITING_MESSAGE } from '../src/components/captures/PendingCapturesBanner';
import { startCaptureQueue, submitCapture } from '../src/services/captureQueue';
import { putLocalImage } from '../src/services/woundImageStore';

localStorage.setItem('auth_token', 'test-token');

const App = () => {
  const [refreshed, setRefreshed] = useState(0);
  useEffect(() => startCaptureQueue(), []);
  const save = async () => {
    const blob = new Blob([new Uint8Array(32)], { type: 'image/jpeg' });
    const top = await putLocalImage({ blob, kind: 'original', width: 10, height: 10, woundId: 3, patientId: 7 });
    const side = await putLocalImage({ blob, kind: 'original', width: 10, height: 10, woundId: 3, patientId: 7 });
    const { sent } = await submitCapture({
      kind: 'scar', label: 'Scar assessment — Test forearm', patientId: 7,
      assessment: { wound_id: 3, patient_id: 7, assessed_at: new Date().toISOString(), area_cm2: 4 },
      imageRefs: [top, side], woundId: 3,
      scar: { scarId: 11, measurementMethod: 'clinician_traced', qualityFlag: 'ok',
        elevation: { profilePx: [[0, 0], [5, 3]], baselinePx: [[0, 0], [5, 0]], pixelsPerCm: 40, areaCm2: 4 } } as any,
    });
    if (!sent) toast(CAPTURE_WAITING_MESSAGE);
  };
  return (
    <MemoryRouter>
      <Toaster />
      <div className="bg-navy-800 p-2 flex justify-end"><ScansTray /></div>
      <div className="max-w-2xl mx-auto p-4 space-y-3">
        <PendingCapturesBanner patientId={7} onSent={() => setRefreshed((n) => n + 1)} />
        <button type="button" onClick={() => { void save(); }}>Save scar assessment</button>
        <div data-testid="refreshed">{refreshed}</div>
      </div>
    </MemoryRouter>
  );
};
createRoot(document.getElementById('harness')!).render(<App />);
