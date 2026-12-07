/**
 * Test-only page: the registrar duties gate as App.tsx uses it (until
 * acknowledged), then the dashboard card. The spec plays the server.
 */
import React from 'react';
import { createRoot } from 'react-dom/client';
import '../src/index.css';
import { RegistrarDutiesGate, RegistrarDutiesCard, registrarDutiesAcknowledged, acknowledgeRegistrarDuties } from '../src/components/RegistrarDuties';

localStorage.setItem('auth_token', 'test-token');
function Harness() {
  const [ack, setAck] = React.useState<boolean | null>(null);
  React.useEffect(() => { registrarDutiesAcknowledged('42').then(setAck); }, []);
  if (ack === null) return <p>checking</p>;
  if (!ack) return <RegistrarDutiesGate onAcknowledge={() => { acknowledgeRegistrarDuties('42'); setAck(true); }} />;
  const supervisor = new URLSearchParams(location.search).has('supervisor');
  return <div className="p-4"><RegistrarDutiesCard supervisor={supervisor} /><h1>Dashboard</h1></div>;
}
createRoot(document.getElementById('root')!).render(<Harness />);
