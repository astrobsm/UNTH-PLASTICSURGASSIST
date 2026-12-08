/** Test-only page: ?view=multipage (MultiPageScanUploader) or ?view=transfusion (TransfusionChartUpload). */
import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { MemoryRouter } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import '../src/index.css';
import MultiPageScanUploader, { type ScannedPage } from '../src/components/MultiPageScanUploader';
import TransfusionChartUpload from '../src/components/TransfusionChartUpload';
import { startScanQueue } from '../src/services/scanQueue';

localStorage.setItem('auth_token', 'test-token');
const view = new URLSearchParams(location.search).get('view') || 'multipage';

const MultiPage = () => {
  const [pages, setPages] = useState<ScannedPage[]>([]);
  const [note, setNote] = useState('');
  return (
    <>
      <MultiPageScanUploader pages={pages} onChange={setPages} enableOCR documentType="medical_form" scanTarget="encounter_note"
        patient={{ name: 'Test Patient', hospitalNumber: 'TST/0003' }} label="Scan note pages" onOCRComplete={(t) => setNote(t)} />
      <pre data-testid="note" className="text-xs mt-4 whitespace-pre-wrap">{note}</pre>
    </>
  );
};

const App = () => {
  useEffect(() => startScanQueue(), []);
  return (
    <MemoryRouter>
      <Toaster />
      <div className="max-w-2xl mx-auto p-4">
        {view === 'transfusion'
          ? <TransfusionChartUpload transfusionId="new" hospitalNumber="TST/0004" patientName="Test Patient" />
          : <MultiPage />}
      </div>
    </MemoryRouter>
  );
};
createRoot(document.getElementById('harness')!).render(<App />);
