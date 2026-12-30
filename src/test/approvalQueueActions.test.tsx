/**
 * Approvals extras (owner, 30 Dec 2026): approve nutrition and scribe plans from
 * the queue, the turnaround tab, approving a pending discharge summary on the
 * patient's Discharge section, and the count badge on the menu. Synthetic data only.
 */
import 'fake-indexeddb/auto';
import { describe, expect, it, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, waitFor, fireEvent, renderHook, act } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';

const pending = vi.fn();
const nutritionPending = vi.fn();
const nutritionApprove = vi.fn();
const scribePending = vi.fn();
const scribeApprove = vi.fn();
const scribeReject = vi.fn();
const apiGet = vi.fn();
const apiPut = vi.fn();

vi.mock('../services/clinicalEncounterService', async (orig) => ({
  ...(await orig<any>()),
  clinicalEncounterService: { pending: () => pending(), submit: vi.fn(), returnToAuthor: vi.fn() },
}));
vi.mock('../services/nutritionService', async (orig) => ({
  ...(await orig<any>()),
  nutritionService: { pending: () => nutritionPending(), approve: (...a: any[]) => nutritionApprove(...a) },
}));
vi.mock('../services/scribe/scribePlanService', async (orig) => ({
  ...(await orig<any>()),
  scribePlanService: { pending: () => scribePending(), approve: (...a: any[]) => scribeApprove(...a), reject: (...a: any[]) => scribeReject(...a) },
}));
vi.mock('../services/apiClient', async (orig) => {
  const real = await orig<any>();
  return { ...real, apiClient: { ...real.apiClient, get: (...a: any[]) => apiGet(...a), put: (...a: any[]) => apiPut(...a) } };
});
let role = 'consultant';
vi.mock('../store/authStore', () => ({ useAuthStore: () => ({ user: { id: 2, role, full_name: 'Dr Test Consultant' } }) }));

import ApprovalsPage from '../pages/ApprovalsPage';
import PendingDischargeApproval from '../components/PendingDischargeApproval';
import { MenuTree } from '../components/MenuTree';
import { visibleHubs } from '../config/menu';
import { useApprovalCount, APPROVALS_CHANGED_EVENT, badgeText } from '../services/approvalCount';
import { durationLabel } from '../services/approvalsService';

const hoursAgo = (h: number) => new Date(Date.now() - h * 3600000).toISOString();
const turnaround = (days: number) => ({
  days, sources: ['review', 'discharge_summary'],
  all: { n: 4, median_secs: 7200, max_secs: 180000 },
  by_type: [{ kind: 'review', n: 3, median_secs: 3600, max_secs: 7200 }, { kind: 'discharge_summary', n: 1, median_secs: 180000, max_secs: 180000 }],
  by_approver: [{ approver_id: '2', approver_name: 'Dr Test Consultant', n: 4, median_secs: 7200, max_secs: 180000 }],
});
const dischargeRows = [
  { id: 31, patient_id: 'p-4', status: 'pending_approval', primary_diagnosis: 'Healed burn', hospital_course: 'Grafted on day 5; graft take complete.',
    discharge_medications: JSON.stringify([{ name: 'Paracetamol', dose: '1 g', frequency: '8 hourly' }]), prepared_by_name: 'Dr Test Registrar',
    created_at: hoursAgo(26), updated_at: hoursAgo(26) },
  { id: 30, patient_id: 'p-4', status: 'approved', primary_diagnosis: 'Older admission' },
];

beforeEach(() => {
  role = 'consultant';
  for (const f of [pending, nutritionPending, nutritionApprove, scribePending, scribeApprove, scribeReject, apiGet, apiPut]) f.mockReset();
  pending.mockResolvedValue({ can_sign: true, reviews: [] });
  nutritionPending.mockResolvedValue({
    can_approve: true,
    assessments: [{ kind: 'assessment', id: 11, version: 4, patient_id: 'p-2', created_by_name: 'Test Dietitian', created_at: hoursAgo(30), updated_at: hoursAgo(30), first_name: 'Bayo', last_name: 'Sample' }],
    plans: [{ kind: 'plan', id: 12, version: 2, patient_id: 'p-2', created_by_name: 'Test Dietitian', created_at: hoursAgo(20), updated_at: hoursAgo(20), first_name: 'Bayo', last_name: 'Sample' }],
  });
  scribePending.mockResolvedValue({ can_approve: true, plans: [{ id: 21, version: 2, patient_id: 'p-3', generated_by_name: 'Test Scribe', generated_at: hoursAgo(5), first_name: 'Chi', last_name: 'Example' }] });
  apiGet.mockImplementation(async (url: string) => {
    if (url.startsWith('/clinical-encounters?approval_turnaround=1')) return turnaround(Number(/days=(\d+)/.exec(url)![1]));
    if (url.startsWith('/clinical-encounters?approval_counts=1')) return { counts: {}, total: 5 };
    if (url.startsWith('/discharge-summaries?action=by-patient')) return { summaries: dischargeRows };
    return { summaries: [] };
  });
  apiPut.mockResolvedValue({ success: true });
  nutritionApprove.mockResolvedValue({ id: 11, status: 'approved' });
  scribeApprove.mockResolvedValue({ plan: { id: 21, status: 'approved' }, treatment_plan_id: 9 });
  scribeReject.mockResolvedValue({ plan: { id: 21, status: 'rejected' } });
});
afterEach(() => { vi.restoreAllMocks(); });

const renderPage = () => render(<MemoryRouter><ApprovalsPage /></MemoryRouter>);

describe('/approvals — nutrition and scribe plans', () => {
  it('approves a nutrition assessment with its version, only after a confirm', async () => {
    renderPage();
    await waitFor(() => expect(screen.getByTestId('approve-nutrition-assessment-11')).toBeTruthy());
    expect(screen.getByTestId('approve-nutrition-plan-12')).toBeTruthy();
    const confirm = vi.spyOn(window, 'confirm').mockReturnValue(false);
    fireEvent.click(screen.getByTestId('approve-nutrition-assessment-11'));
    expect(confirm.mock.calls[0][0]).toMatch(/^Approve without opening it\?/);
    expect(nutritionApprove).not.toHaveBeenCalled();
    confirm.mockReturnValue(true);
    fireEvent.click(screen.getByTestId('approve-nutrition-assessment-11'));
    await waitFor(() => expect(nutritionApprove).toHaveBeenCalledWith('assessment', 11, 4));
    await waitFor(() => expect(screen.queryByTestId('approval-nutrition_assessment:11')).toBeNull());
    expect(screen.getByTestId('approval-meal_plan:12')).toBeTruthy();
  });

  it('shows nutrition to an admin without the approve button (they oversee, the server refuses)', async () => {
    role = 'admin';
    nutritionPending.mockResolvedValue({ can_approve: false, assessments: [{ kind: 'assessment', id: 11, version: 4, patient_id: 'p-2', created_at: hoursAgo(3), updated_at: hoursAgo(3) }], plans: [] });
    renderPage();
    await waitFor(() => expect(screen.getByTestId('approval-nutrition_assessment:11')).toBeTruthy());
    expect(screen.queryByTestId('approve-nutrition-assessment-11')).toBeNull();
  });

  it('approves a scribe plan unchanged (no plan body) after a confirm that says so', async () => {
    renderPage();
    await waitFor(() => expect(screen.getByTestId('approve-scribe-21')).toBeTruthy());
    const confirm = vi.spyOn(window, 'confirm').mockReturnValue(true);
    fireEvent.click(screen.getByTestId('approve-scribe-21'));
    expect(confirm.mock.calls[0][0]).toMatch(/exactly as submitted/);
    await waitFor(() => expect(scribeApprove).toHaveBeenCalledWith(21));
    await waitFor(() => expect(screen.queryByTestId('approval-scribe_plan:21')).toBeNull());
  });

  it('rejects a scribe plan only with a reason', async () => {
    renderPage();
    await waitFor(() => expect(screen.getByTestId('reject-scribe-21')).toBeTruthy());
    fireEvent.click(screen.getByTestId('reject-scribe-21'));
    const send = screen.getByTestId('send-scribe-reject-21') as HTMLButtonElement;
    expect(send.disabled).toBe(true);
    fireEvent.change(screen.getByTestId('scribe-reject-note-21'), { target: { value: 'Wrong side recorded' } });
    fireEvent.click(send);
    await waitFor(() => expect(scribeReject).toHaveBeenCalledWith(21, 'Wrong side recorded'));
    await waitFor(() => expect(screen.queryByTestId('approval-scribe_plan:21')).toBeNull());
  });

  it('tells the menu badge to refresh after an approval', async () => {
    const heard = vi.fn();
    window.addEventListener(APPROVALS_CHANGED_EVENT, heard);
    renderPage();
    await waitFor(() => expect(screen.getByTestId('approve-scribe-21')).toBeTruthy());
    vi.spyOn(window, 'confirm').mockReturnValue(true);
    fireEvent.click(screen.getByTestId('approve-scribe-21'));
    await waitFor(() => expect(heard).toHaveBeenCalled());
    window.removeEventListener(APPROVALS_CHANGED_EVENT, heard);
  });
});

describe('/approvals — turnaround tab', () => {
  it('shows median and longest by type and approver for 30, then 90 days', async () => {
    renderPage();
    await waitFor(() => expect(screen.getByTestId('approvals-tab-turnaround')).toBeTruthy());
    fireEvent.click(screen.getByTestId('approvals-tab-turnaround'));
    await waitFor(() => expect(screen.getByTestId('turnaround-overall').textContent).toMatch(/4 approved · median wait 2 h · longest 2 d 2 h/));
    expect(apiGet).toHaveBeenCalledWith('/clinical-encounters?approval_turnaround=1&days=30', { freshRead: true });
    expect(screen.getByTestId('turnaround-type-review').textContent).toMatch(/Clinical review.*3.*1 h.*2 h/);
    expect(screen.getByTestId('turnaround-type-discharge_summary').textContent).toMatch(/Discharge summary/);
    expect(screen.getByTestId('turnaround-approver-2').textContent).toMatch(/Dr Test Consultant/);
    fireEvent.click(screen.getByTestId('turnaround-90'));
    await waitFor(() => expect(apiGet).toHaveBeenCalledWith('/clinical-encounters?approval_turnaround=1&days=90', { freshRead: true }));
  });

  it('is not offered to registrars or dietitians', async () => {
    for (const r of ['registrar', 'dietitian']) {
      role = r;
      const { unmount } = renderPage();
      await waitFor(() => expect(screen.getByTestId('approvals-page')).toBeTruthy());
      expect(screen.queryByTestId('approvals-tab-turnaround')).toBeNull();
      unmount();
    }
  });

  it('formats durations', () => {
    expect(durationLabel(45 * 60)).toBe('45 min');
    expect(durationLabel(26 * 3600)).toBe('1 d 2 h');
    expect(durationLabel(null)).toBe('—');
  });
});

describe('patient Discharge section — pending summary', () => {
  it('shows only the pending summary, readable, with Approve for a consultant', async () => {
    render(<PendingDischargeApproval patientId="p-4" patientName="Dayo Fictional" canApprove />);
    await waitFor(() => expect(screen.getByTestId('pending-discharge-31')).toBeTruthy());
    expect(apiGet).toHaveBeenCalledWith('/discharge-summaries?action=by-patient&patientId=p-4', { freshRead: true });
    expect(screen.queryByTestId('pending-discharge-30')).toBeNull();
    expect(screen.getByText(/By Dr Test Registrar/)).toBeTruthy();
    fireEvent.click(screen.getByTestId('pending-discharge-read-31'));
    expect(screen.getByTestId('pending-discharge-detail-31').textContent).toMatch(/Grafted on day 5.*Paracetamol 1 g 8 hourly/);

    const confirm = vi.spyOn(window, 'confirm').mockReturnValue(true);
    fireEvent.click(screen.getByTestId('approve-discharge-31'));
    expect(confirm.mock.calls[0][0]).toMatch(/^Approve this discharge summary\? Your name/);
    await waitFor(() => expect(apiPut).toHaveBeenCalledWith('/discharge-summaries?action=approve', { summaryId: 31, fromQueue: true }));
    apiGet.mockResolvedValue({ summaries: [{ ...dischargeRows[0], status: 'approved' }] });
    await waitFor(() => expect(screen.queryByTestId('pending-discharge-31')).toBeNull());
  });

  it('can request changes with a reason', async () => {
    render(<PendingDischargeApproval patientId="p-4" canApprove />);
    await waitFor(() => expect(screen.getByTestId('return-discharge-31')).toBeTruthy());
    fireEvent.click(screen.getByTestId('return-discharge-31'));
    fireEvent.change(screen.getByTestId('discharge-reason-31'), { target: { value: 'Add the follow-up date' } });
    fireEvent.click(screen.getByTestId('send-discharge-return-31'));
    await waitFor(() => expect(apiPut).toHaveBeenCalledWith('/discharge-summaries?action=reject', { summaryId: 31, reason: 'Add the follow-up date', fromQueue: true }));
  });

  it('others see that it waits, without the buttons; nothing when none is pending or offline', async () => {
    const { unmount } = render(<PendingDischargeApproval patientId="p-4" canApprove={false} />);
    await waitFor(() => expect(screen.getByTestId('pending-discharge-31')).toBeTruthy());
    expect(screen.queryByTestId('approve-discharge-31')).toBeNull();
    unmount();
    apiGet.mockRejectedValue(new Error('offline'));
    const { container } = render(<PendingDischargeApproval patientId="p-4" canApprove />);
    await waitFor(() => expect(apiGet).toHaveBeenCalled());
    expect(container.innerHTML).toBe('');
  });
});

describe('menu badge', () => {
  const hubs = visibleHubs('consultant');
  const tree = (badges: Record<string, number>, open: boolean) => (
    <MemoryRouter>
      <MenuTree hubs={hubs} footer={[]} activeHub={open ? 'today' : null} openHubs={new Set()} onToggle={() => {}} onPickHub={() => {}}
        pathname="/x" variant="desktop" badges={badges} />
    </MemoryRouter>
  );

  it('shows the count on Approvals when its group is open, on the group when closed, nothing when 0', () => {
    const { rerender } = render(tree({ '/approvals': 3 }, true));
    expect(screen.getByTestId('menu-badge-approvals').textContent).toBe('3');
    expect(screen.queryByTestId('menu-badge-hub-today')).toBeNull();
    rerender(tree({ '/approvals': 3 }, false));
    expect(screen.getByTestId('menu-badge-hub-today').textContent).toBe('3');
    rerender(tree({ '/approvals': 0 }, true));
    expect(screen.queryByTestId('menu-badge-approvals')).toBeNull();
    expect(badgeText(250)).toBe('99+');
  });

  it('the hook loads the count, refreshes on a change, and never runs for those who cannot approve', async () => {
    const off = renderHook(() => useApprovalCount(false));
    expect(off.result.current).toBe(0);
    expect(apiGet).not.toHaveBeenCalled();
    off.unmount();

    const on = renderHook(() => useApprovalCount(true));
    await waitFor(() => expect(on.result.current).toBe(5));
    expect(apiGet).toHaveBeenCalledWith('/clinical-encounters?approval_counts=1', { freshRead: true });
    apiGet.mockResolvedValue({ counts: {}, total: 2 });
    act(() => { window.dispatchEvent(new Event(APPROVALS_CHANGED_EVENT)); });
    await waitFor(() => expect(on.result.current).toBe(2));
    apiGet.mockRejectedValue(new Error('offline'));
    act(() => { window.dispatchEvent(new Event(APPROVALS_CHANGED_EVENT)); });
    await new Promise(r => setTimeout(r, 10));
    expect(on.result.current).toBe(2); // keeps the last count when offline
    on.unmount();
  });
});
