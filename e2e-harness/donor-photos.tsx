/** Test-only page: the patient photo picker for a donor site, in "Build the history" mode. Fictional data. */
import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import '../src/index.css';
import { PatientPhotoPicker, type PickedPhoto } from '../src/components/wound/PatientPhotoPicker';

localStorage.setItem('auth_token', 'test-token');

function Page() {
  const [picked, setPicked] = useState<PickedPhoto[] | null>(null);
  return (
    <div className="p-2 max-w-2xl mx-auto">
      <PatientPhotoPicker patientId={7} woundId={9} preferBodySite="Left thigh donor site" multiple
        onPick={() => {}} onClose={() => {}} onPickMany={setPicked} />
      {picked && <ol data-testid="picked">{picked.map((p) => <li key={p.ref}>{p.ref} {p.capturedAt.slice(0, 10)}</li>)}</ol>}
    </div>
  );
}
createRoot(document.getElementById('harness')!).render(<Page />);
