/** Test-only page: a quick prescription pack; what it adds is printed below as JSON. */
import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import '../src/index.css';
import QuickPackPanel from '../src/components/prescribing/QuickPackPanel';
import type { PackKind, PackState } from '../src/clinical/prescribing/quickPacks';

const kind = (new URLSearchParams(location.search).get('kind') || 'analgesia') as PackKind;
const initial: PackState = {
  ageYears: 45, screen: { conditions: ['penicillin_allergy'], otherAllergies: '' }, pain: 'moderate', nilByMouth: false,
  infection: 'ssti_oral', vte: 'high', bleedingRisk: false, cancerSurgery: false,
};

const App = () => {
  const [added, setAdded] = useState<unknown>(null);
  return (
    <div className="max-w-2xl mx-auto p-4">
      <QuickPackPanel kind={kind} initial={initial} onAdd={setAdded} onClose={() => {}} />
      <pre data-testid="added" className="text-xs mt-4">{added ? JSON.stringify(added) : ''}</pre>
    </div>
  );
};
createRoot(document.getElementById('harness')!).render(<App />);
