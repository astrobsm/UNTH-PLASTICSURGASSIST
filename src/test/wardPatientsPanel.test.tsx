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

import WardPatientsPanel, { wardsOf, dayOfStay, ALL_WARDS } from '../components/ward/WardPatientsPanel';

const adm = (id: number, ward: string, bed: string, name: string, extra: any = {}) => ({
  id, patient_id: 100 + id, patient_name: name, hospital_number: `TST/${id}`, ward_location: ward, bed_number: bed,
  provisional_diagnosis: 'Burn', admission_date: '2026-12-15T09:00:00', status: 'active', ...extra,
});

beforeEach(() => {
  localStorage.clear();
  getActiveAdmissions.mockReset().mockResolvedValue([
    adm(1, 'Ward 5', '10', 'Test Patient A'),
    adm(2, 'ward 5 ', '2', 'Test Patient B'),
    adm(3, 'Burns Unit', '1', 'Test Patient C'),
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
