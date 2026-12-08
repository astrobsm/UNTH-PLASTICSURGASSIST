/** Test-only page: the document scanner with the background scan queue and the header tray. */
import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { MemoryRouter } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import '../src/index.css';
import DocumentScannerModal from '../src/components/DocumentScannerModal';
import ScansTray from '../src/components/scans/ScansTray';
import { startScanQueue } from '../src/services/scanQueue';

localStorage.setItem('auth_token', 'test-token');

const App = () => {
  const [open, setOpen] = useState(false);
  const [applied, setApplied] = useState<unknown>(null);
  useEffect(() => startScanQueue(), []);
  return (
    <MemoryRouter>
      <Toaster />
      <div className="bg-navy-800 p-2 flex justify-end"><ScansTray /></div>
      <div className="max-w-2xl mx-auto p-4">
        <button type="button" onClick={() => setOpen(true)}>Open scanner</button>
        <pre data-testid="applied" className="text-xs mt-4">{applied ? JSON.stringify(applied) : ''}</pre>
      </div>
      <DocumentScannerModal
        isOpen={open}
        onClose={() => setOpen(false)}
        onFieldsExtracted={setApplied}
        documentType="general"
        targetForm="progress_note"
        patientContext={{ name: 'Test Patient', hospitalNumber: 'TST/0001' }}
      />
    </MemoryRouter>
  );
};
createRoot(document.getElementById('harness')!).render(<App />);
