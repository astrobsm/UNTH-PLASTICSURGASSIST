/**
 * Test-only page: the team briefing slideshow for a FICTIONAL patient. The
 * "record" lives on window.__record; the spec changes it to check the deck
 * rebuilds live and stays on the same slide. Refreshes every 400 ms here.
 */
import React from 'react';
import { createRoot } from 'react-dom/client';
import '../src/index.css';
import { BriefingDeck, DECK_BUTTON } from '../src/components/briefing/BriefingDeck';
import { PptxButton } from '../src/components/briefing/PptxButton';
import { TeamLinkButton } from '../src/components/briefing/TeamLinkButton';
import { useLiveBriefing } from '../src/components/briefing/useLiveBriefing';
import { drugFacts, woundHealing } from '../src/services/briefing/sources';
import type { BriefingData } from '../src/services/briefing/data';

const PNG = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAAAoCAIAAADBrGu+AAAA0UlEQVR4nOWYsRUCMQxDhV7Gck3NJNSMRU2dCZiIHrgC20ks8tu7KNKz7zmX0/N2hTKEOIQ4hDiEOIQ4hDiEOG2EaL8/jh7Z5Vw3QD/2/flOVpI2zfrXJRaO0eZbz43B+PZxekCHy90H1VjBfUSTRdy7leUHGbFbgD6sf3z6+1WgGoQ4xG4BLPs8HNTfrwL/EMCGdZH9ruyswIgM5tL0t1BuBvOqhb6BrAwW0Gkpe7sPSLb8n9gdo9atxJsn1XuhadMauw+yUhDiEOIQ4nC1gSgvcrQ+6nHyy10AAAAASUVORK5CYII=';
const LONG = 'Patient reviewed at the bedside with the family present. '.repeat(14).trim();
const day = (d: number, h = 9) => new Date(Date.UTC(2026, 11, 10 + d, h - 1)).toISOString();

const record: BriefingData = {
  patient: {
    id: 7, hospital_number: 'TST/0007', first_name: 'Ada', last_name: 'Testcase', dob: '1990-03-15', gender: 'Female',
    blood_group: 'O+', genotype: 'AA', allergies: ['Penicillin'], comorbidities: 'Type 2 diabetes', primary_diagnosis: 'Burn wound, left thigh',
  },
  admission: {
    id: 31, admission_date: '2026-12-10', admission_time: '14:30', ward_location: 'Ward 2', bed_number: 'W2-4',
    reasons_for_admission: 'Deep partial thickness burn needing excision and grafting', provisional_diagnosis: '12% TBSA flame burn',
    admitting_doctor: 'Dr Test House', admitting_consultant: 'Dr Test Consultant', status: 'active',
    initial_management_plan: 'Dressings, analgesia, theatre on Monday',
  },
  team: [{ name: 'Dr Test Consultant', roleLabel: 'Consultant' }, { name: 'Dr Test Registrar', roleLabel: 'Registrar' }],
  problems: [{ id: 1, label: 'Left thigh burn', status: 'active', created_at: '2026-12-10' }, { id: 2, label: 'Hyperglycaemia', status: 'active', dangerous: true, created_at: '2026-12-11' }],
  prescriptions: [
    { id: 1, medication_name: 'Ceftriaxone 1g', dosage: '1 g', route: 'IV', frequency: 'daily', status: 'active', prescribed_by: 'Dr Test House', prescribed_at: day(0, 15) },
    { id: 2, medication_name: 'Paracetamol', dosage: '1 g', route: 'oral', frequency: '8 hourly', status: 'active', prescribed_by: 'Dr Test House', prescribed_at: day(1) },
  ],
  drugFacts,
  vitals: Array.from({ length: 40 }, (_, i) => ({ date: new Date(Date.parse(day(0, 16)) + i * 4 * 3600_000).toISOString(), temperature: 36.5 + (i % 5) * 0.3, pulse: 80 + (i % 7) * 3, bp_systolic: 118 + (i % 4) * 4, bp_diastolic: 75, respiratory_rate: 16, spo2: 98 })),
  labResults: [
    { id: 'r1', test_name: 'Haemoglobin', result_value: '9.1', unit: 'g/dL', reference_range: '12-16', abnormal_flag: 'low', result_date: '2026-12-12' },
    { id: 'r2', test_name: 'Haemoglobin', result_value: '10.2', unit: 'g/dL', reference_range: '12-16', abnormal_flag: 'low', result_date: '2026-12-16' },
  ],
  surgeries: [{ id: 1, procedure_name: 'Tangential excision and STSG', scheduled_date: '2026-12-14', actual_end_time: day(4, 13), status: 'completed', primary_surgeon: 'Dr Test Consultant', post_op_notes: 'Graft secured with staples' }],
  wounds: [{ id: 'w1', label: 'Left thigh burn', wound_type: 'burn', anatomical_location: 'thigh', body_side: 'left', status: 'active', date_first_seen: '2026-12-10' }],
  woundAssessments: [
    { id: 'a1', wound_id: 'w1', assessed_at: day(0, 17), area_cm2: 120, granulation_pct: 20, slough_pct: 50, necrotic_pct: 30, dressing_type: 'Silver sulfadiazine', assessed_by: 'Dr Test House', photoSrc: PNG },
    { id: 'a2', wound_id: 'w1', assessed_at: day(8, 10), area_cm2: 80, granulation_pct: 80, epithelial_pct: 20, dressing_type: 'Paraffin gauze', assessed_by: 'Dr Test Registrar', photoSrc: PNG },
  ],
  woundHealing,
  photos: [{ ref: 'p1', src: PNG, caption: 'Donor site day 4', takenBy: 'Dr Test House', capturedAt: day(8, 11) }],
  wardRounds: [
    { id: 9, round_date: '2026-12-18', round_time: '08:30', reviewing_doctor: 'Dr Test Consultant', clinical_notes: LONG, follow_up_plan: 'Continue dressings' },
    { id: 10, round_date: '2026-12-19', round_time: '08:30', reviewing_doctor: 'Dr Test Registrar', clinical_notes: 'Wound edges pink, no pus.' },
  ],
  risks: [{ id: 1, assessment_type: 'dvt', total_score: 5, risk_level: 'high', assessed_at: day(0, 18), assessed_by: 'Dr Test House' }],
};

declare global { interface Window { __record: BriefingData; __loads: number } }
window.__record = record;
window.__loads = 0;

function Harness() {
  const live = useLiveBriefing('7', async () => { window.__loads++; return { data: window.__record, missing: [] }; }, 400);
  if (!live.briefing) return <div>Loading</div>;
  return <BriefingDeck briefing={live.briefing} onClose={() => { document.body.dataset.closed = '1'; }} onRefresh={live.refresh} refreshing={live.refreshing}
    actions={<>
      <TeamLinkButton patientId="7" briefing={live.briefing} className={DECK_BUTTON} />
      <PptxButton briefing={live.briefing} className={DECK_BUTTON} />
    </>} />;
}

createRoot(document.getElementById('root')!).render(<React.StrictMode><Harness /></React.StrictMode>);
