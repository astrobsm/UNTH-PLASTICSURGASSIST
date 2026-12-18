import 'fake-indexeddb/auto';
/**
 * Ward Rounds page: choose a ward, see its patients, open one, or discharge.
 */
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';

const { getActiveAdmissions } = vi.hoisted(() => ({ getActiveAdmissions: vi.fn() }));
vi.mock('../services/admissionDischargeService', () => ({
  admissionDischargeService: { getActiveAdmissions, clearCache: () => {} },
}));
const { auth, moveWard, expressDischarge } = vi.hoisted(() => ({
  auth: { user: { role: 'registrar', full_name: 'Dr Test' } as any },
  moveWard: vi.fn(), expressDischarge: vi.fn(),
}));
vi.mock('../store/authStore', () => ({ useAuthStore: (sel: any) => sel(auth) }));
vi.mock('../services/wardMoves', async (orig) => ({ ...(await orig<any>()), moveWard, expressDischarge }));

import WardPatientsPanel, { wardsOf, dayOfStay, ALL_WARDS, consultantKey, unitsOf, consultantsOf } from '../components/ward/WardPatientsPanel';

const adm = (id: number, ward: string, bed: string, name: string, extra: any = {}) => ({
  id, patient_id: 100 + id, patient_name: name, hospital_number: `TST/${id}`, ward_location: ward, bed_number: bed,
  provisional_diagnosis: 'Burn', admission_date: '2026-12-15T09:00:00', status: 'active', ...extra,
});

beforeEach(() => {
  localStorage.clear();
  auth.user = { role: 'registrar', full_name: 'Dr Test' };
  moveWard.mockReset().mockResolvedValue({ queued: false });
  expressDischarge.mockReset().mockResolvedValue({ queued: false });
  getActiveAdmissions.mockReset().mockResolvedValue([
    adm(1, 'Ward 5', '10', 'Test Patient A', { assigned_unit: 'PS-UNIT-1', team_consultant_name: 'Dr Test One' }),
    adm(2, 'ward 5 ', '2', 'Test Patient B', { assigned_unit: 'PS-UNIT-2', admitting_consultant: 'Dr. Test Two' }),
    adm(3, 'Burns Unit', '1', 'Test Patient C', { assigned_unit: 'PS-UNIT-1', team_consultant_name: 'dr test one' }),
    adm(4, 'Ward 5', '3', 'Test Patient D', { status: 'discharged' }),
  ]);
});

const open = () => render(<MemoryRouter><WardPatientsPanel /></MemoryRouter>);

describe('ward list helpers', () => {
  it('groups wards typed differently, with counts, by name', () => {
    expect(wardsOf([adm(1, 'Ward 5', '', ''), adm(2, ' ward  5', '', ''), adm(3, '', '', '')])).toEqual([
      { key: 'unassigned', name: 'No ward recorded', count: 1 },
      { key: 'ward 5', name: 'Ward 5', count: 2 },
    ]);
  });
  it('counts the day of admission as day 1', () => {
    expect(dayOfStay('2026-12-18T23:00:00', new Date('2026-12-18T23:30:00'))).toBe(1);
    expect(dayOfStay('2026-12-15T09:00:00', new Date('2026-12-18T08:00:00'))).toBe(4);
    expect(dayOfStay(undefined)).toBeNull();
  });
});

describe('patients on the ward', () => {
  it('lists the chosen ward by bed, with links to the record, the ward round and discharge', async () => {
    open();
    const select = await screen.findByLabelText('Choose a ward');
    await screen.findByRole('option', { name: 'Ward 5 (2)' });
    expect(screen.getByRole('option', { name: 'All wards (3)' })).toBeInTheDocument(); // the discharged one is not counted
    fireEvent.change(select, { target: { value: 'ward 5' } });

    const rows = screen.getAllByTestId('ward-patient');
    expect(rows.map(r => within(r).getAllByRole('link')[0].textContent?.trim())).toEqual(['Test Patient B', 'Test Patient A']);
    const a = rows[1];
    expect(within(a).getByRole('link', { name: /Test Patient A/ })).toHaveAttribute('href', '/patients/101');
    expect(within(a).getByRole('link', { name: /Ward round note/ })).toHaveAttribute('href', '/ward-rounds?patientId=101');
    expect(within(a).getByRole('link', { name: /Discharge/ })).toHaveAttribute('href', '/admission-discharge?tab=discharge&admission=1');
    expect(a).toHaveTextContent('Bed 10');
    expect(localStorage.getItem('ward_panel_ward')).toBe('ward 5');
  });

  it('remembers the ward chosen last time', async () => {
    localStorage.setItem('ward_panel_ward', 'burns unit');
    open();
    expect(await screen.findByText('Test Patient C')).toBeInTheDocument();
    expect(screen.queryByText('Test Patient A')).toBeNull();
  });

  it('all wards shows every admitted patient with their ward', async () => {
    localStorage.setItem('ward_panel_ward', ALL_WARDS);
    open();
    await screen.findByText('Test Patient C');
    expect(screen.getAllByTestId('ward-patient')).toHaveLength(3);
  });
});

describe('by unit and consultant', () => {
  it('consultant names typed differently are one consultant', () => {
    expect(consultantKey('Dr. Test  One')).toBe(consultantKey('dr test one'));
    expect(consultantKey('Dr.Test One')).toBe('test one');
    expect(consultantKey('Drew Test')).toBe('drew test');
  });

  it('unit and consultant lists come with counts; not recorded goes last', () => {
    const list = [adm(1, 'W', '', '', { assigned_unit: 'PS-UNIT-2' }), adm(2, 'W', '', ''), adm(3, 'W', '', '', { assigned_unit: 'PS-UNIT-1', team_consultant_name: 'Dr Test One' })];
    expect(unitsOf(list).map(u => `${u.name}:${u.count}`)).toEqual(['PS-UNIT 1:1', 'PS-UNIT 2:1', 'No unit recorded:1']);
    expect(consultantsOf(list).map(c => `${c.name}:${c.count}`)).toEqual(['Dr Test One:1', 'No consultant recorded:2']);
  });

  it('a unit alone lists its patients on every ward; a consultant narrows it further', async () => {
    open();
    const unit = await screen.findByLabelText('Choose a unit');
    await screen.findByRole('option', { name: 'PS-UNIT 1 (2)' });
    fireEvent.change(unit, { target: { value: 'PS-UNIT-1' } });
    let rows = screen.getAllByTestId('ward-patient');
    expect(rows.map(r => within(r).getAllByRole('link')[0].textContent?.trim())).toEqual(['Test Patient C', 'Test Patient A']);
    expect(rows[1]).toHaveTextContent('Ward 5'); // the ward is shown when no ward is chosen
    expect(rows[1]).toHaveTextContent('Dr Test One');

    fireEvent.change(screen.getByLabelText('Choose a unit'), { target: { value: '' } });
    fireEvent.change(screen.getByLabelText('Choose a consultant'), { target: { value: 'test two' } });
    rows = screen.getAllByTestId('ward-patient');
    expect(rows).toHaveLength(1);
    expect(rows[0]).toHaveTextContent('Test Patient B');
    expect(rows[0]).toHaveTextContent('PS-UNIT 2');
    expect(localStorage.getItem('ward_panel_consultant')).toBe('test two');
  });

  it('the unit list counts only the chosen ward', async () => {
    localStorage.setItem('ward_panel_ward', 'ward 5');
    open();
    await screen.findByText('Test Patient A');
    expect(screen.getByRole('option', { name: 'PS-UNIT 1 (1)' })).toBeInTheDocument();
    expect(screen.getByRole('option', { name: 'PS-UNIT 2 (1)' })).toBeInTheDocument();
  });
});

describe('change ward and express discharge from the list', () => {
  it('students see the list but not the actions', async () => {
    auth.user = { role: 'student' };
    localStorage.setItem('ward_panel_ward', 'burns unit');
    open();
    await screen.findByText('Test Patient C');
    expect(screen.queryByRole('button', { name: /Change ward/ })).toBeNull();
    expect(screen.queryByRole('button', { name: /Express discharge/ })).toBeNull();
    expect(screen.queryByRole('link', { name: /Discharge/ })).toBeNull();
  });

  it('change ward moves the patient to the new ward in the list', async () => {
    localStorage.setItem('ward_panel_ward', 'burns unit');
    open();
    await screen.findByText('Test Patient C');
    fireEvent.click(screen.getByRole('button', { name: /Change ward/ }));
    fireEvent.change(await screen.findByLabelText('New ward'), { target: { value: 'Ward 9' } });
    fireEvent.change(screen.getByLabelText('New bed'), { target: { value: 'W9-2' } });
    fireEvent.click(within(screen.getByTestId('change-ward-dialog')).getByRole('button', { name: 'Change ward' }));
    await vi.waitFor(() => expect(moveWard).toHaveBeenCalledTimes(1));
    expect(moveWard.mock.calls[0][1]).toEqual({ ward: 'Ward 9', bed: 'W9-2', reason: '' });
    expect(moveWard.mock.calls[0][2]).toBe('Dr Test');
    // Gone from Burns Unit; Ward 9 is now offered with this patient.
    await vi.waitFor(() => expect(screen.queryByText('Test Patient C')).toBeNull());
    expect(screen.getByRole('option', { name: 'Ward 9 (1)' })).toBeInTheDocument();
  });

  it('express discharge needs a reason and the confirmation, then removes the patient', async () => {
    localStorage.setItem('ward_panel_ward', 'burns unit');
    open();
    await screen.findByText('Test Patient C');
    fireEvent.click(screen.getByRole('button', { name: /Express discharge/ }));
    const dialog = await screen.findByTestId('express-discharge-dialog');
    const save = within(dialog).getByRole('button', { name: 'Discharge' });
    expect(save).toBeDisabled();
    fireEvent.click(within(dialog).getByLabelText('Absconded'));
    expect(save).toBeDisabled();
    fireEvent.click(within(dialog).getByRole('checkbox'));
    expect(save).not.toBeDisabled();
    fireEvent.click(save);
    await vi.waitFor(() => expect(expressDischarge).toHaveBeenCalledTimes(1));
    expect(expressDischarge.mock.calls[0][1]).toMatchObject({ reason: 'absconded', note: '' });
    await vi.waitFor(() => expect(screen.queryByText('Test Patient C')).toBeNull());
  });
});
