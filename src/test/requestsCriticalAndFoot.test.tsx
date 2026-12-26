/**
 * "Request" / "Not available" in the critical care review and the diabetic
 * foot (limb salvage) assessment: requested tests become lab orders and print
 * on the request form; the diabetic foot results step says which scores still
 * use starting values.
 */
import React from 'react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { render, screen, fireEvent, waitFor, within } from '@testing-library/react';

const saveOrQueue = vi.fn();
vi.mock('../services/apiClient', () => ({ apiClient: { saveOrQueue: (...a: any[]) => saveOrQueue(...a), get: vi.fn(async () => ({})) }, default: {} }));
const pdf = vi.fn(async (_d: any) => {});
vi.mock('../services/investigationPdfService', () => ({ investigationPdfService: { generateInvestigationRequestPDF: (d: any) => pdf(d) } }));
const save = vi.fn(async (..._a: any[]) => ({ id: 5, version: 1 }));
vi.mock('../services/criticalCareService', () => ({ criticalCareService: { aiReview: vi.fn(), save: (...a: any[]) => save(...a), prefillFromRecord: vi.fn() } }));
vi.mock('../services/patientService', () => ({
  patientService: { getAllPatients: vi.fn(async () => [{ id: 9, first_name: 'Test', last_name: 'Patient', hospital_number: 'PT-000009', gender: 'male' }]) },
}));
vi.mock('../components/nutrition/NutritionSummaryCard', () => ({ NutritionSummaryCard: () => null }));
vi.mock('../store/authStore', () => ({ useAuthStore: () => ({ user: { name: 'Dr Test' } }) }));
vi.mock('react-hot-toast', () => ({ default: Object.assign(vi.fn(), { success: vi.fn(), error: vi.fn() }) }));

import { CriticalCareReview } from '../components/critical/CriticalCareReview';
import { DiabeticFootAssessmentForm } from '../components/limbSalvage/DiabeticFootAssessmentForm';

beforeEach(() => {
  saveOrQueue.mockReset();
  saveOrQueue.mockImplementation(async (_e: string, b: any) => ({ labOrder: { id: 200 + saveOrQueue.mock.calls.length, ...b } }));
  pdf.mockClear();
  localStorage.clear();
});

describe('critical care review', () => {
  it('requests the chosen test and an imaging study, marks one not available, creates and prints', async () => {
    render(<CriticalCareReview patientId="7" patientInfo={{ name: 'Test Patient', hospitalNumber: 'PT-000007' }} />);
    const [panelSel, testSel] = screen.getAllByRole('combobox').filter(s => within(s).queryByText('Haematology') || within(s).queryByText('— test —'));
    fireEvent.change(panelSel, { target: { value: 'Electrolytes and renal' } });
    fireEvent.change(screen.getAllByRole('combobox').find(s => within(s).queryByText('— test —'))!, { target: { value: 'Creatinine' } });
    fireEvent.click(screen.getByLabelText('Request the chosen test'));
    fireEvent.change(screen.getAllByRole('combobox').find(s => within(s).queryByText('— test —'))!, { target: { value: 'Potassium' } });
    fireEvent.click(screen.getByLabelText('Mark the chosen test not available'));
    expect(testSel).toBeTruthy();
    (document.getElementById('cc-img-type') as HTMLInputElement).value = 'Chest X-ray';
    fireEvent.click(screen.getByLabelText('Request this imaging / ECG'));

    const panel = screen.getByTestId('requested-tests');
    expect(panel.textContent).toContain('Tests requested (2)');
    expect(screen.getByText(/Not available:/).textContent).toContain('Potassium');

    fireEvent.click(screen.getByTestId('create-requests'));
    await waitFor(() => expect(pdf).toHaveBeenCalled());
    expect(saveOrQueue.mock.calls.map(c => [c[1].test_name, c[1].test_type])).toEqual([['Creatinine', 'kidney_function'], ['Chest X-ray', 'imaging']]);
    expect(saveOrQueue.mock.calls[0][1].clinical_notes).toBe('Critical care review: Laboratory');
    const form = (pdf.mock.calls[0] as any[])[0];
    expect(form.patientName).toBe('Test Patient');
    expect(form.requestRows.map((r: any) => r.name)).toEqual(['Creatinine', 'Chest X-ray']);
    await waitFor(() => expect(panel.textContent).toContain('All requests created'));

    // The orders, the requests and "not available" are saved with the review.
    fireEvent.click(screen.getByText('Save to record'));
    await waitFor(() => expect(save).toHaveBeenCalled());
    const saved = (save.mock.calls[0] as any[])[1];
    expect(saved.not_available).toEqual(['Potassium']);
    expect(saved.requested_tests.map((r: any) => r.test)).toEqual(['Creatinine', 'Chest X-ray']);
    expect(Object.keys(saved.request_orders)).toEqual(['Creatinine', 'Chest X-ray']);
  });
});

describe('diabetic foot assessment', () => {
  it('requests labs and imaging from the steps; the results step warns and creates one request per test', async () => {
    render(<DiabeticFootAssessmentForm patientId="9" onSave={() => {}} onCancel={() => {}} />);
    await waitFor(() => expect(screen.getAllByText(/PT-000009|Test Patient/).length).toBeGreaterThan(0));

    fireEvent.click(screen.getByText('Renal Status'));
    fireEvent.click(screen.getByLabelText('Creatinine: request Urea, electrolytes and creatinine'));
    fireEvent.click(screen.getByLabelText('BUN: request Urea, electrolytes and creatinine'));
    fireEvent.click(screen.getByText('Sepsis'));
    fireEvent.click(screen.getByLabelText('CRP: request C-reactive protein (CRP)'));
    fireEvent.click(screen.getByLabelText('Lactate: not available'));
    fireEvent.click(screen.getByText('Osteomyelitis'));
    fireEvent.click(screen.getByLabelText('X-ray findings: request Foot X-ray'));
    expect(screen.getAllByText(/Not counted in the score/).length).toBeGreaterThan(0);

    fireEvent.click(screen.getByText('Results'));
    const warn = screen.getByTestId('df-placeholder-warning').textContent!;
    expect(warn).toContain('Creatinine (requested), BUN (requested)');
    expect(warn).toContain('CRP (requested)');
    expect(warn).toContain('Lactate (not available)');
    expect(warn).toContain('WBC,');
    const panel = screen.getByTestId('requested-tests');
    expect(panel.textContent).toContain('Tests requested (3)');
    expect(panel.textContent).toContain('For: Creatinine, BUN');

    fireEvent.click(screen.getByTestId('create-requests'));
    await waitFor(() => expect(pdf).toHaveBeenCalled());
    expect(saveOrQueue.mock.calls.map(c => [c[1].patient_id, c[1].test_name])).toEqual([
      ['9', 'Urea, electrolytes and creatinine'], ['9', 'C-reactive protein (CRP)'], ['9', 'Foot X-ray'],
    ]);
    expect(((pdf.mock.calls[0] as any[])[0]).hospitalNumber).toBe('PT-000009');
  });

  it('lab fields start blank, and Save Assessment hands the whole assessment to the page', async () => {
    const onSave = vi.fn();
    render(<DiabeticFootAssessmentForm patientId="9" onSave={onSave} onCancel={() => {}} />);
    await waitFor(() => expect(screen.getAllByText(/PT-000009|Test Patient/).length).toBeGreaterThan(0));
    fireEvent.click(screen.getByText('Sepsis'));
    const crp = screen.getByLabelText('CRP: request C-reactive protein (CRP)').closest('div')!.querySelector('input[type=number]') as HTMLInputElement;
    expect(crp.value).toBe('');
    fireEvent.change(crp, { target: { value: '140' } });
    fireEvent.click(screen.getByText('Results'));
    expect(screen.getByTestId('df-placeholder-warning').textContent).not.toContain('CRP');
    // Wagner grade and affected side are required: Save refuses and goes to the first one missing.
    expect(screen.getByTestId('df-required-missing').textContent).toMatch(/Wagner grade \(step 2\), Affected side \(step 6\)/);
    const alertSpy = vi.spyOn(window, 'alert').mockImplementation(() => {});
    fireEvent.click(screen.getByText('Save Assessment'));
    expect(alertSpy).toHaveBeenCalledWith(expect.stringMatching(/Wagner grade.*Affected side/));
    expect(onSave).not.toHaveBeenCalled();
    const wagner = screen.getByText(/^Wagner Classification/).parentElement!.querySelector('select') as HTMLSelectElement;
    fireEvent.change(wagner, { target: { value: '2' } });
    fireEvent.click(screen.getByText('Vascular'));
    fireEvent.change(screen.getByText(/^Affected Side/, { selector: 'label' }).parentElement!.querySelector('select')!, { target: { value: 'left' } });
    fireEvent.click(screen.getByText('Results'));
    expect(screen.queryByTestId('df-required-missing')).toBeNull();
    fireEvent.click(screen.getByText('Save Assessment'));
    await waitFor(() => expect(onSave).toHaveBeenCalled());
    alertSpy.mockRestore();
    const a = onSave.mock.calls[0][0];
    expect(a.patientId).toBe('9');
    expect(a.wagnerGrade.grade).toBe(2);
    expect(a.arterialDoppler.affectedSide ?? a.assessmentData.form.affectedSide).toBe('left');
    expect(a.assessedBy).toBe('Dr Test');
    expect(a.sepsisAssessment.crp).toBe(140);
    expect(a.sepsisAssessment.wbc).toBeNull();
    expect(a.renalStatus.egfr).toBeNull();
    expect(a.assessmentData.notProvided).toContain('WBC');
    expect(a.status).toBe('completed');
  });

  it('vitals and ABI start blank, and the ABI box says it is not entered', async () => {
    render(<DiabeticFootAssessmentForm patientId="9" onSave={() => {}} onCancel={() => {}} />);
    fireEvent.click(screen.getByText('Sepsis'));
    const field = (label: string) => screen.getByText(label).parentElement!.querySelector('input') as HTMLInputElement;
    for (const l of ['Temperature (°C)', 'Heart Rate (bpm)', 'Respiratory Rate (/min)', 'Systolic BP (mmHg)']) expect(field(l).value).toBe('');
    expect(screen.getByText(/SIRS Score: 0\/4/)).toBeTruthy();
    fireEvent.change(field('Heart Rate (bpm)'), { target: { value: '120' } });
    fireEvent.change(field('Temperature (°C)'), { target: { value: '39.2' } });
    expect(screen.getByText(/SIRS Score: 2\/4/)).toBeTruthy();
    fireEvent.change(field('Heart Rate (bpm)'), { target: { value: '' } });
    expect(field('Heart Rate (bpm)').value).toBe('');
    expect(screen.getByText(/SIRS Score: 1\/4/)).toBeTruthy();
    fireEvent.click(screen.getByText('Vascular'));
    for (const l of ['ABI - Right', 'ABI - Left', 'Toe Pressure (mmHg)']) expect(field(l).value).toBe('');
    expect(screen.getByText(/Affected Side ABI: not entered/)).toBeTruthy();
    expect(screen.queryByText(/Critical Limb Ischemia Detected/)).toBeNull();
    fireEvent.click(screen.getByText('Results'));
    expect(screen.getByTestId('df-placeholder-warning').textContent).toMatch(/Heart rate, Respiratory rate, Systolic BP, ABI \(affected side not chosen\)/); // temperature was entered above
  });

  it('every dropdown can be left on not assessed, and the Doppler ones start there', async () => {
    const { container } = render(<DiabeticFootAssessmentForm patientId="9" onSave={() => {}} onCancel={() => {}} />);
    fireEvent.click(screen.getByText('Vascular'));
    const field = (label: string) => screen.getByText(new RegExp('^' + label), { selector: 'label' }).parentElement!.querySelector('select') as HTMLSelectElement;
    for (const l of ['Waveform Type', 'Dorsalis Pedis', 'Posterior Tibial', 'Peroneal', 'Affected Side']) {
      expect(field(l).value).toBe('');
      expect(field(l).options[0].textContent).toMatch(/not (assessed|recorded)/);
    }
    fireEvent.change(field('Waveform Type'), { target: { value: 'absent' } });
    expect(screen.getByText(/Critical Limb Ischemia Detected/)).toBeTruthy();
    fireEvent.change(field('Waveform Type'), { target: { value: '' } });
    expect(screen.queryByText(/Critical Limb Ischemia Detected/)).toBeNull();
    fireEvent.click(screen.getByText('Wound Grade'));
    for (const s of Array.from(container.querySelectorAll('select'))) expect(s.value).toBe('');
  });

  it('a result entered clears the request on that field', async () => {
    render(<DiabeticFootAssessmentForm patientId="9" onSave={() => {}} onCancel={() => {}} />);
    fireEvent.click(screen.getByText('Sepsis'));
    const chip = screen.getByLabelText('CRP: request C-reactive protein (CRP)');
    fireEvent.click(chip);
    expect(chip.getAttribute('aria-pressed')).toBe('true');
    const crpInput = chip.closest('div')!.querySelector('input[type=number]') as HTMLInputElement;
    fireEvent.change(crpInput, { target: { value: '140' } });
    await waitFor(() => expect(screen.getByLabelText('CRP: request C-reactive protein (CRP)').getAttribute('aria-pressed')).toBe('false'));
  });
});
