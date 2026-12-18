/**
 * Export consults for review: choose a unit, then a consultant, untick a
 * patient, and the PDF is made from exactly the ticked consults.
 */
import React from 'react';
import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';

const team = (id: string, name: string, unit: string) => ({ unit_name: unit, consultant: { id, name } });
const mk = (id: number, o: any) => ({
  id, consult_ref: `RC-${id}`, patient_name: `Test Patient ${id}`, referring_unit: 'Test Unit', urgency: 'urgent',
  status: 'received', created_at: `2026-12-1${id}T09:00:00Z`, ...o,
});
const consults = [
  mk(1, { oncall_team: team('10', 'Dr Cons A', 'PS-UNIT 1') }),
  mk(2, { oncall_team: team('10', 'Dr Cons A', 'PS-UNIT 1'), urgency: 'emergency' }),
  mk(3, { oncall_team: team('20', 'Dr Cons B', 'PS-UNIT 2') }),
  mk(4, { oncall_team: team('30', 'Dr Cons C', 'PS-UNIT 2') }),
];
const listReceived = vi.fn(async (_o: any) => ({ consults, total: consults.length }));
vi.mock('../services/consultsModuleService', async (orig) => ({ ...(await orig() as any), listReceived: (o: any) => listReceived(o) }));
const build = vi.fn(async (..._a: any[]) => new Blob(['%PDF'], { type: 'application/pdf' }));
vi.mock('../services/consultExportPdf', async (orig) => ({ ...(await orig() as any), buildConsultListPdf: (...a: any[]) => build(...a) }));
vi.mock('react-hot-toast', () => ({ default: Object.assign(vi.fn(), { success: vi.fn(), error: vi.fn() }) }));
vi.mock('../store/authStore', () => ({ useAuthStore: (sel: any) => sel({ user: { full_name: 'Dr Test Consultant' } }) }));

import ConsultExportModal from '../components/ConsultExportModal';

describe('ConsultExportModal', () => {
  it('exports the ticked consults of the chosen unit and consultant', async () => {
    (URL as any).createObjectURL = vi.fn(() => 'blob:x'); (URL as any).revokeObjectURL = vi.fn();
    render(<ConsultExportModal onClose={() => {}} />);
    await waitFor(() => expect(screen.getByText('4 of 4 selected')).toBeTruthy());
    expect(listReceived).toHaveBeenCalledWith(expect.objectContaining({ open: true, per_page: 100 }));

    fireEvent.change(screen.getByLabelText('Unit'), { target: { value: 'PS-UNIT 2' } });
    expect(screen.getByText('2 of 2 selected')).toBeTruthy();
    const consultant = screen.getByLabelText('Consultant') as HTMLSelectElement;
    expect([...consultant.options].map(o => o.text)).toEqual(['All consultants in this unit', 'Dr Cons B (1)', 'Dr Cons C (1)']);

    fireEvent.change(screen.getByLabelText('Unit'), { target: { value: 'PS-UNIT 1' } });
    fireEvent.change(screen.getByLabelText('Consultant'), { target: { value: '10' } });
    expect(screen.getByText('2 of 2 selected')).toBeTruthy();
    fireEvent.click(screen.getByLabelText('Include Test Patient 1'));
    fireEvent.click(screen.getByText(/Download PDF \(1\)/));
    await waitFor(() => expect(build).toHaveBeenCalled());
    const [chosen, meta] = build.mock.calls[0];
    expect(chosen.map((c: any) => c.id)).toEqual([2]);
    expect(meta).toEqual({ filterLabel: 'PS-UNIT 1 - Dr Cons A - all urgencies - open consults', preparedBy: 'Dr Test Consultant' });
  });

  it('narrows by the days received, and the range goes on the PDF', async () => {
    build.mockClear();
    render(<ConsultExportModal onClose={() => {}} />);
    await waitFor(() => expect(screen.getByText('4 of 4 selected')).toBeTruthy());
    // received 11, 12, 13, 14 Dec 09:00 UTC
    fireEvent.change(screen.getByLabelText('Received from'), { target: { value: '2026-12-12' } });
    fireEvent.change(screen.getByLabelText('Received to'), { target: { value: '2026-12-13' } });
    expect(screen.getByText('2 of 2 selected')).toBeTruthy();
    expect([...(screen.getByLabelText('Unit') as HTMLSelectElement).options].map(o => o.text))
      .toEqual(['All units', 'PS-UNIT 1 (1)', 'PS-UNIT 2 (1)']);
    fireEvent.click(screen.getByText(/Download PDF \(2\)/));
    await waitFor(() => expect(build).toHaveBeenCalled());
    const [chosen, meta] = build.mock.calls[0];
    expect(chosen.map((c: any) => c.id).sort()).toEqual([2, 3]);
    expect(meta.filterLabel).toBe('All units - all consultants - all urgencies - open consults - received 12 Dec 2026 to 13 Dec 2026');
    fireEvent.change(screen.getByLabelText('Received from'), { target: { value: '2026-12-14' } });
    expect(screen.getByText('The start date is after the end date.')).toBeTruthy();
    fireEvent.click(screen.getByText('Any date'));
    expect(screen.getByText('4 of 4 selected')).toBeTruthy();
  });
});
