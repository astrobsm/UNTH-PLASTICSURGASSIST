/**
 * Test-only page: the dashboard Consults button, a stand-in Consults page, and
 * the limb salvage / lymphoedema / tumour board / shopping list sections of a
 * patient's encounter record. The spec plays the server; Dexie is seeded here.
 */
import React, { useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Link, Route, Routes, useLocation } from 'react-router-dom';
import '../src/index.css';
import ConsultsButton from '../src/components/ConsultsButton';
import { LimbSalvageSection, LymphedemaSection, TumorBoardSection, ShoppingListSection } from '../src/components/patient/ModuleRecordSections';
import { markConsultsSeen } from '../src/services/newConsultsWatch';
import { db } from '../src/db/database';
import { useAuthStore } from '../src/store/authStore';

localStorage.setItem('auth_token', 'test-token');
useAuthStore.setState({ user: { id: '1', name: 'Dr Test User', email: 'x', role: 'consultant', privileges: [] } as any, token: 't' } as any);

const patient = { id: '7', altIds: [7], hospitalNumber: 'TST/0007' };

async function seed() {
  await db.diabetic_foot_assessments.clear();
  await db.lymphedema_assessments.clear();
  await db.table('shopping_lists').clear();
  await db.diabetic_foot_assessments.bulkAdd([
    { patient_id: '7', assessment_date: '2026-12-01', total_score: 14, risk_category: 'moderate_risk_salvage_possible', status: 'completed' },
    { patient_id: '99', assessment_date: '2026-12-02', total_score: 3, risk_category: 'low_risk_limb_salvage_likely', status: 'draft' },
  ] as any);
  await db.lymphedema_assessments.bulkAdd([
    { id: 'lymph_a', patient_id: 'other-id', hospital_number: 'TST/0007', assessment_date: '2026-11-20', affected_limb: 'left_lower', isl_stage: 2, volume_difference_pct: 23.4, status: 'active' },
  ] as any);
  await db.table('shopping_lists').bulkPut([
    { id: 'sl_1', patient_id: '7', hospital_number: 'TST/0007', category: 'wound_dressing', total_items: 2, created_at: '2026-12-05T10:00:00Z',
      items: [{ name: 'Wound-care honey gauze', quantity: 4 }, { name: 'Coban (self-adherent) bandage', quantity: 2 }] },
    { id: 'sl_2', patient_id: '8', hospital_number: 'TST/0008', category: 'surgery', total_items: 9, created_at: '2026-12-06T10:00:00Z', items: [] },
  ]);
}

const Where = () => <p data-testid="where">{useLocation().pathname + useLocation().search}</p>;

const ConsultsStandIn = () => {
  useEffect(() => { markConsultsSeen(); }, []);
  return <div><h1>Consults page</h1><Link to="/">Dashboard</Link></div>;
};

seed().then(() => {
  // Not #root (see history-nav.tsx).
  createRoot(document.getElementById('harness')!).render(
    <BrowserRouter>
      <div className="max-w-3xl mx-auto p-4 space-y-6">
        <Where />
        <Routes>
          <Route path="/consults" element={<ConsultsStandIn />} />
          <Route path="*" element={
            <div className="space-y-6">
              <ConsultsButton />
              <section><h2 className="font-semibold mb-2">Limb Salvage</h2><LimbSalvageSection patient={patient} /></section>
              <section><h2 className="font-semibold mb-2">Lymphoedema</h2><LymphedemaSection patient={patient} /></section>
              <section><h2 className="font-semibold mb-2">Tumour Board</h2><TumorBoardSection patient={patient} /></section>
              <section><h2 className="font-semibold mb-2">Shopping List</h2><ShoppingListSection patient={patient} /></section>
            </div>
          } />
        </Routes>
      </div>
    </BrowserRouter>,
  );
});
