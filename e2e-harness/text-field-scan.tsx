/** Test-only page: the two dictation/scan text fields on the device scan queue. */
import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { MemoryRouter } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import '../src/index.css';
import { MedicalTextInput } from '../src/components/MedicalTextInput';
import { SpeechToTextInput } from '../src/components/SpeechToTextInput';
import ScansTray from '../src/components/scans/ScansTray';
import { startScanQueue } from '../src/services/scanQueue';

localStorage.setItem('auth_token', 'test-token');
const patient = { name: 'Test Patient', hospitalNumber: 'TST/0001' };

const App = () => {
  const [findings, setFindings] = useState('');
  const [other, setOther] = useState('');
  const [history, setHistory] = useState('');
  useEffect(() => startScanQueue(), []);
  return (
    <MemoryRouter>
      <Toaster />
      <div className="bg-navy-800 p-2 flex justify-end"><ScansTray /></div>
      <div className="max-w-2xl mx-auto p-4 space-y-6">
        <div data-testid="findings">
          <MedicalTextInput scanScope="procedure" scanPatient={patient} label="Intraoperative Findings" value={findings} onChange={setFindings} documentType="clinical_note" />
        </div>
        <div data-testid="other">
          <MedicalTextInput scanScope="procedure" scanPatient={patient} label="Complications" value={other} onChange={setOther} documentType="clinical_note" />
        </div>
        <div data-testid="history">
          <SpeechToTextInput enableScan scanScope="paperwork" scanPatient={patient} label="Relevant History" value={history} onChange={setHistory} />
        </div>
      </div>
    </MemoryRouter>
  );
};
createRoot(document.getElementById('harness')!).render(<App />);
