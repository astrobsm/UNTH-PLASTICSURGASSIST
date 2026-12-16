/** Test-only page: the clinic camera and the photos inbox. Synthetic patients only. */
import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Toaster } from 'react-hot-toast';
import '../src/index.css';
import { ClinicCamera, ClinicPhotosInbox } from '../src/components/wound/ClinicPhotos';

localStorage.setItem('auth_token', 'test-token');
(window as any).__measured = [];

function App() {
  const [cam, setCam] = useState(false);
  const [inbox, setInbox] = useState(false);
  return (
    <div className="p-4 space-y-2">
      <Toaster />
      <button onClick={() => setCam(true)}>Open clinic camera</button>
      <button onClick={() => setInbox(true)}>Open inbox</button>
      {cam && <ClinicCamera onClose={() => setCam(false)} />}
      {inbox && (
        <ClinicPhotosInbox onClose={() => setInbox(false)}
          onMeasure={(photo, patient, wound) => (window as any).__measured.push({ wound_no: photo.wound_no, patient: patient.id, wound: wound.id, captured_at: photo.captured_at, bytes: photo.blob.size })}
          onNewWound={async () => null} />
      )}
    </div>
  );
}
createRoot(document.getElementById('harness')!).render(<App />);
