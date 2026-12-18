/**
 * Discharge history (Admission & Discharge → History): View opens the
 * discharge under its row with the consultant comments box, which routes to
 * the doctor who prepared it. PDF makes the discharge PDF.
 * (The separate /discharges screen this lived on now redirects here.)
 */
import React from 'react';
import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';

const discharge: any = {
  id: 4, admission_id: 9, patient_id: 31, patient_name: 'Test Patient', hospital_number: 'PT-100',
  admission_date: '2026-12-01', discharge_date: '2026-12-18', discharge_time: '10:00', admitting_diagnosis: 'Leg ulcer',
  final_diagnosis: 'Healed STSG left leg', length_of_stay_days: 17, discharge_status: 'improved', discharge_destination: 'home',
  discharge_type: 'normal', discharging_doctor: 'Dr Test HO', prepared_by: 12, created_by: 'Dr Test HO',
};
const { generateDischargePDF } = vi.hoisted(() => ({ generateDischargePDF: vi.fn(async (..._a: any[]) => undefined) }));
vi.mock('../services/dischargeService', () => ({ dischargeService: { generateDischargePDF } }));
const sections: any[] = [];
vi.mock('../components/ClinicalInteractionComponents', () => ({
  ConsultantCommentSection: (p: any) => { sections.push(p); return <div>Consultant Comments box</div>; },
}));

import { DischargeHistoryTab } from '../pages/AdmissionDischargePage';

describe('Discharge history comments', () => {
  it('View shows the discharge and the comments box for the doctor who prepared it', async () => {
    render(<DischargeHistoryTab discharges={[discharge]} onRefresh={() => undefined} />);
    expect(screen.queryByText('Consultant Comments box')).toBeNull();
    fireEvent.click(screen.getByText('View'));
    expect(screen.getByText('Consultant Comments box')).toBeTruthy();
    expect(screen.getByText(/Final diagnosis: Healed STSG left leg/)).toBeTruthy();
    const p = sections[sections.length - 1];
    expect(p.entityType).toBe('discharge');
    expect(p.entityId).toBe('4');
    expect(p.context).toMatchObject({ patientId: '31', hospitalNumber: 'PT-100', submitterId: '12', submitterName: 'Dr Test HO' });
    fireEvent.click(screen.getByText('Hide'));
    expect(screen.queryByText('Consultant Comments box')).toBeNull();
  });

  it('PDF makes the discharge PDF; Share hands it to the share sheet', async () => {
    render(<DischargeHistoryTab discharges={[discharge]} onRefresh={() => undefined} />);
    fireEvent.click(screen.getByText('PDF'));
    await waitFor(() => expect(generateDischargePDF).toHaveBeenCalledWith(discharge, undefined, false));
    await waitFor(() => expect((screen.getByText('Share') as HTMLButtonElement).disabled).toBe(false));
    fireEvent.click(screen.getByText('Share'));
    await waitFor(() => expect(generateDischargePDF).toHaveBeenCalledWith(discharge, undefined, true));
  });
});
