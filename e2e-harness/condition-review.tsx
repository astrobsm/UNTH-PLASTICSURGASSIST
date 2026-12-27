/**
 * Test-only page: a diabetic foot ulcer review (condition review) opened as a
 * saved draft with synthetic answers, so the care plan can be exercised.
 * The food catalogue comes from the bundled test seed; no server is needed
 * until prescribing (which the spec intercepts).
 */
import React from 'react';
import { createRoot } from 'react-dom/client';
import '../src/index.css';
import { TemplatedReviewForm } from '../src/components/clinical/templates/TemplatedReviewForm';
import { nutritionService } from '../src/services/nutritionService';
import { seedCatalog } from '../src/test/nutritionCatalog';
import { useAuthStore } from '../src/store/authStore';

localStorage.setItem('auth_token', 'test-token');
(nutritionService as any).catalog = async () => ({ ...seedCatalog(), food_data_version: 'test' });
try { (useAuthStore as any).setState({ user: { id: 1, name: 'Dr Test Registrar', role: 'registrar' } }); } catch { /* store shape */ }

const answers = {
  dfu_red: { temp: 38.4, hr: 96, rr: 18, wbc: 13.2, emergency: ['None'] },
  dfu_dm: { dm_type: 'Type 2', dm_tx: ['Metformin', 'Sulphonylurea'], hba1c: 10.4, rbs: 16.8, creat: 98, egfr: 72, kidney: 'None known', hf: 'No', smoking: 'Current smoker', allergies: 'None known', meds: 'Metformin 1 g BD, glibenclamide 5 mg OD' },
  dfu_ulcer: { side: 'Left', site: 'Forefoot — plantar (metatarsal heads)', duration_wk: 6, cause: 'Neuro-ischaemic', depth: 'Deep — bone or joint', gangrene: 'None', probe: 'Positive — bone felt', wagner: '3 — deep ulcer with abscess, osteomyelitis or septic arthritis', trajectory: 'Deteriorating' },
  measure: { length: 3.2, width: 2.4, depth: 1.1 },
  bed: { granulation: 40, slough: 50, necrosis: 10, exudate_amt: 'Moderate', edge: 'Callused', periwound: ['Erythema', 'Callus'] },
  dfu_perf: { dp: 'Reduced', pt: 'Palpable', abi: 0.78, doppler: 'Not done' },
  dfu_neuro: { monofilament: 'Not felt at one or more sites — protective sensation lost', deformity: ['Claw / hammer toes'], callus: 'Around / over the ulcer', footwear: 'Ill-fitting / rubbing' },
  dfu_inf: { local: ['Swelling or induration', 'Erythema > 0.5 cm around the ulcer', 'Local warmth', 'Purulent discharge'], erythema: 'More than 2 cm from the edge', deep: ['Osteomyelitis'], xray: 'Not done', culture: 'Not done' },
  dfu_off: { offload: 'Own footwear', adherence: 'Not applicable', pain: 6 },
  nutrition: { sex: 'Male', wh_measured: 'Measured / known', weight: 74, height: 170, muac: 27, wt_loss: '5–10%', acute: 'No', intake: 'Reduced (< 75% of needs)' },
  vte: { caprini: ['Age 41–60', 'Bed rest / medical patient at bed rest', 'Sepsis (< 1 month)'], bleeding_risk: 'No' },
};
const existing = {
  id: 41, version: 1, patient_id: 'p1', encounter_type: 'condition_review', status: 'draft', parent_encounter_id: null,
  created_at: new Date().toISOString(), created_by: 1, created_by_name: 'Dr Test Registrar',
  data: { version: 1, templateId: 'condition_review:dfu', kind: 'condition_review', procedureId: 'dfu', procedureLabel: 'Diabetic foot ulcer review', ageYears: 56, answers, plan: [] },
  summary: {}, suggestions: [],
};

// ?new: a fresh review from the picker (the encounter record's "New" path).
const fresh = new URLSearchParams(location.search).has('new');
createRoot(document.getElementById('root')!).render(
  <TemplatedReviewForm patientId="p1" patientLabel="TEST PATIENT ONE · PT-000041" ctx={{ ageYears: 56, sex: 'Male' }} userName="Dr Test Registrar" canSign={false}
    encounters={[]} existing={fresh ? undefined : existing as any} onClose={() => {}} onSaved={() => {}} />,
);
