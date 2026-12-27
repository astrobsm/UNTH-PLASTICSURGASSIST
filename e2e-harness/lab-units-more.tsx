/**
 * Test-only page: the lab unit dropdowns outside the reviews — critical care,
 * the nutrition measurements, the bedside calculators and LRINEC — for a
 * synthetic patient. ?view=critical | nutrition | calc | lrinec
 */
import React from 'react';
import { createRoot } from 'react-dom/client';
import { MemoryRouter } from 'react-router-dom';
import '../src/index.css';
import { useAuthStore } from '../src/store/authStore';
import { CriticalCareReview } from '../src/components/critical/CriticalCareReview';
import { MeasurementsPanel } from '../src/components/nutrition/MeasurementsPanel';
import { AcidBasePanel, WoundMealPlanPanel } from '../src/components/clinicianAssistant/CalculatorPanels';
import BedsideCalculators from '../src/components/clinicianAssistant/BedsideCalculators';
import SoftTissueInfectionPage from '../src/pages/SoftTissueInfectionPage';

localStorage.setItem('auth_token', 'test-token');
try { (useAuthStore as any).setState({ user: { id: 1, name: 'Dr Test Registrar', role: 'registrar' } }); } catch { /* store shape */ }

const view = new URLSearchParams(location.search).get('view');
const label = 'TEST PATIENT NINE · PT-000009';

function App() {
  if (view === 'critical') return <CriticalCareReview patientId="p9" patientInfo={{ name: 'TEST PATIENT NINE', hospitalNumber: 'PT-000009' }} />;
  if (view === 'nutrition') return <MeasurementsPanel patientId="p9" patientLabel={label} measurements={[]} onChanged={() => {}} />;
  if (view === 'calc') return <div className="space-y-8"><AcidBasePanel /><WoundMealPlanPanel weightKg={70} /><BedsideCalculators /></div>;
  if (view === 'lrinec') return <SoftTissueInfectionPage />;
  return <p>Pick a view</p>;
}

createRoot(document.getElementById('root')!).render(<MemoryRouter><div className="p-4"><App /></div></MemoryRouter>);
