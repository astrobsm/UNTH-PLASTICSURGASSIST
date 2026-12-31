/** /approvals and Approve / Return on the queue. Synthetic data only. */
import 'fake-indexeddb/auto';
import { describe, expect, it, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, waitFor, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';

const pending = vi.fn();
const submit = vi.fn();
const returnToAuthor = vi.fn();
const nutritionPending = vi.fn();
const scribePending = vi.fn();
const nutritionReturn = vi.fn();
const scribeApprove = vi.fn();
const apiGet = vi.fn();
const apiPut = vi.fn();

vi.mock('../services/clinicalEncounterService', async (orig) => ({
  ...(await orig<any>()),
  clinicalEncounterService: { pending: () => pending(), submit: (...a: any[]) => submit(...a), returnToAuthor: (...a: any[]) => returnToAuthor(...a) },
}));
vi.mock('../services/nutritionService', async (orig) => ({ ...(await orig<any>()), nutritionService: { pending: () => nutritionPending(), returnForChanges: (...a: any[]) => nutritionReturn(...a) } }));
vi.mock('../services/scribe/scribePlanService', async (orig) => ({ ...(await orig<any>()), scribePlanService: { pending: () => scribePending(), approve: (...a: any[]) => scribeApprove(...a) } }));
vi.mock('../services/apiClient', async (orig) => {
  const real = await orig<any>();
  return { ...real, apiClient: { ...real.apiClient, get: (...a: any[]) => apiGet(...a), put: (...a: any[]) => apiPut(...a) } };
});
let role = 'consultant';
vi.mock('../store/authStore', () => ({ useAuthStore: () => ({ user: { id: 2, role, full_name: 'Dr Test Consultant' } }) }));

import ApprovalsPage from '../pages/ApprovalsPage';
import PendingReviewsCard from '../components/PendingReviewsCard';
import { waitingLabel } from '../services/approvalsService';
import { canAccess } from '../config/routeAccess';
import { MENU_HUBS } from '../config/menu';

const hoursAgo = (h: number) => new Date(Date.now() - h * 3600000).toISOString();
const review = (x: any = {}) => ({
  id: 7, version: 3, patient_id: 'p-1', encounter_type: 'condition_review', procedure_id: 'leg_ulcer',
  created_by: 5, created_by_name: 'Dr Test House', created_by_role: 'house_officer', submitted_at: hoursAgo(2),
  first_name: 'Ada', last_name: 'Testpatient', hospital_number: 'TST-001', ...x,
});

beforeEach(() => {
  role = 'consultant';
  for (const f of [pending, submit, returnToAuthor, nutritionPending, scribePending, nutritionReturn, scribeApprove, apiGet, apiPut]) f.mockReset();
  nutritionReturn.mockResolvedValue({ id: 11, status: 'draft' });
  scribeApprove.mockResolvedValue({ plan: { id: 21, status: 'approved' }, treatment_plan_id: 9 });
  apiPut.mockResolvedValue({ success: true });
  pending.mockResolvedValue({ can_sign: true, reviews: [review()] });
  nutritionPending.mockResolvedValue({ can_approve: true, assessments: [{ kind: 'assessment', id: 11, version: 1, patient_id: 'p-2', created_by_name: 'Test Dietitian', created_at: hoursAgo(30), updated_at: hoursAgo(30), first_name: 'Bayo', last_name: 'Sample' }], plans: [] });
  scribePending.mockResolvedValue({ can_approve: true, plans: [{ id: 21, version: 2, patient_id: 'p-3', generated_by_name: 'Test Scribe', generated_at: hoursAgo(5), first_name: 'Chi', last_name: 'Example' }] });
  apiGet.mockResolvedValue({ summaries: [{ id: 31, patient_id: 'p-4', patient_name: 'Dayo Fictional', primary_diagnosis: 'Healed burn', prepared_by_name: 'Dr Test Registrar', created_at: hoursAgo(50), updated_at: hoursAgo(50) }] });
  submit.mockResolvedValue({ encounter: { id: 7, status: 'signed' } });
  returnToAuthor.mockResolvedValue({ encounter: { id: 7, status: 'draft' }, comment_id: 'cc_1' });
});
afterEach(() => { vi.restoreAllMocks(); });

const renderPage = () => render(<MemoryRouter><ApprovalsPage /></MemoryRouter>);

describe('/approvals', () => {
  it('lists every queue in one list, oldest first, each with an Open link', async () => {
    renderPage();
    await waitFor(() => expect(screen.getByTestId('approval-review:7')).toBeTruthy());
    const keys = [...document.querySelectorAll('[data-testid^="approval-"]')].map(e => e.getAttribute('data-testid'))
      .filter(k => k !== 'approvals-page');
    expect(keys).toEqual(['approval-discharge_summary:31', 'approval-nutrition_assessment:11', 'approval-scribe_plan:21', 'approval-review:7']);
    expect(screen.getByTestId('open-review:7').getAttribute('href')).toBe('/patients/p-1?section=condition%3Aleg_ulcer&review=7');
    expect(screen.getByTestId('open-nutrition_assessment:11').getAttribute('href')).toBe('/patients/p-2?section=nutrition');
    expect(screen.getByTestId('open-scribe_plan:21').getAttribute('href')).toBe('/patients/p-3?tab=summary');
    expect(screen.getByTestId('open-discharge_summary:31').getAttribute('href')).toBe('/patients/p-4?section=discharge');
    expect(screen.getByText('Chronic leg ulcer review')).toBeTruthy();
    expect(screen.getByText(/By Dr Test House \(house officer\)/)).toBeTruthy();
    expect(apiGet).toHaveBeenCalledWith('/discharge-summaries?action=pending-approval', { freshRead: true });
  });

  it('hides queues the user cannot approve, and says which queues failed to load', async () => {
    role = 'registrar';
    nutritionPending.mockRejectedValue(new Error('offline'));
    scribePending.mockResolvedValue({ can_approve: false, plans: [{ id: 21, patient_id: 'p-3', generated_at: hoursAgo(1) }] });
    renderPage();
    await waitFor(() => expect(screen.getByTestId('approval-review:7')).toBeTruthy());
    expect(screen.queryByTestId('approval-scribe_plan:21')).toBeNull();
    expect(screen.queryByTestId('approval-discharge_summary:31')).toBeNull();
    expect(apiGet).not.toHaveBeenCalled();
    expect(screen.getByTestId('approvals-failed').textContent).toMatch(/Nutrition/);
  });

  it('approves only after a confirm that says it signs unread, with the version', async () => {
    renderPage();
    await waitFor(() => expect(screen.getByTestId('approve-review-7')).toBeTruthy());
    const confirm = vi.spyOn(window, 'confirm').mockReturnValue(false);
    fireEvent.click(screen.getByTestId('approve-review-7'));
    expect(confirm.mock.calls[0][0]).toMatch(/^Approve and sign without opening it\?/);
    expect(submit).not.toHaveBeenCalled();
    confirm.mockReturnValue(true);
    fireEvent.click(screen.getByTestId('approve-review-7'));
    await waitFor(() => expect(submit).toHaveBeenCalledWith(7, 3, true));
    await waitFor(() => expect(screen.queryByTestId('approval-review:7')).toBeNull());
  });

  it('returns a review only with a comment', async () => {
    renderPage();
    await waitFor(() => expect(screen.getByTestId('return-review-7')).toBeTruthy());
    fireEvent.click(screen.getByTestId('return-review-7'));
    const send = screen.getByTestId('send-return-7') as HTMLButtonElement;
    expect(send.disabled).toBe(true);
    fireEvent.change(screen.getByTestId('return-comment-7'), { target: { value: 'Add the ABPI result' } });
    expect(send.disabled).toBe(false);
    fireEvent.click(send);
    await waitFor(() => expect(returnToAuthor).toHaveBeenCalledWith(7, 3, 'Add the ABPI result'));
    await waitFor(() => expect(screen.queryByTestId('approval-review:7')).toBeNull());
  });

  it('approves a pending discharge summary from the queue after a confirm', async () => {
    renderPage();
    await waitFor(() => expect(screen.getByTestId('approve-discharge-31')).toBeTruthy());
    const confirm = vi.spyOn(window, 'confirm').mockReturnValue(false);
    fireEvent.click(screen.getByTestId('approve-discharge-31'));
    expect(confirm.mock.calls[0][0]).toMatch(/admission is marked discharged/);
    expect(apiPut).not.toHaveBeenCalled();
    confirm.mockReturnValue(true);
    fireEvent.click(screen.getByTestId('approve-discharge-31'));
    await waitFor(() => expect(apiPut).toHaveBeenCalledWith('/discharge-summaries?action=approve', { summaryId: 31, fromQueue: true }));
    await waitFor(() => expect(screen.queryByTestId('approval-discharge_summary:31')).toBeNull());
  });

  it('sends a discharge summary back only with a reason', async () => {
    renderPage();
    await waitFor(() => expect(screen.getByTestId('return-discharge-31')).toBeTruthy());
    fireEvent.click(screen.getByTestId('return-discharge-31'));
    const send = screen.getByTestId('send-discharge-return-31') as HTMLButtonElement;
    expect(send.disabled).toBe(true);
    fireEvent.change(screen.getByTestId('discharge-reason-31'), { target: { value: 'Add the follow-up date' } });
    fireEvent.click(send);
    await waitFor(() => expect(apiPut).toHaveBeenCalledWith('/discharge-summaries?action=reject', { summaryId: 31, reason: 'Add the follow-up date', fromQueue: true }));
    await waitFor(() => expect(screen.queryByTestId('approval-discharge_summary:31')).toBeNull());
  });

  it('shows discharge summaries to an admin without the approve buttons (the server refuses admins)', async () => {
    role = 'admin';
    renderPage();
    await waitFor(() => expect(screen.getByTestId('approval-discharge_summary:31')).toBeTruthy());
    expect(screen.queryByTestId('approve-discharge-31')).toBeNull();
  });

  it('sends a nutrition record back only with a reason of 3+ characters', async () => {
    renderPage();
    await waitFor(() => expect(screen.getByTestId('return-nutrition-assessment-11')).toBeTruthy());
    fireEvent.click(screen.getByTestId('return-nutrition-assessment-11'));
    const send = screen.getByTestId('send-nutrition-return-assessment-11') as HTMLButtonElement;
    expect(send.disabled).toBe(true);
    fireEvent.change(screen.getByTestId('nutrition-reason-assessment-11'), { target: { value: 'ab' } });
    expect(send.disabled).toBe(true);
    fireEvent.change(screen.getByTestId('nutrition-reason-assessment-11'), { target: { value: 'Recheck the weight' } });
    expect(send.disabled).toBe(false);
    fireEvent.click(send);
    await waitFor(() => expect(nutritionReturn).toHaveBeenCalledWith('assessment', 11, 1, 'Recheck the weight'));
    await waitFor(() => expect(screen.queryByTestId('approval-nutrition_assessment:11')).toBeNull());
  });

  it('edits a scribe plan in the queue, then approves the edited plan', async () => {
    const line = (text: string) => ({ text });
    scribePending.mockResolvedValue({ can_approve: true, plans: [{
      id: 21, version: 2, patient_id: 'p-3', generated_by_name: 'Test Scribe', generated_at: hoursAgo(5), first_name: 'Chi', last_name: 'Example',
      plan: { problems: [{ problem: 'Test ulcer', source: 'clerking', goals: [line('Clean wound')], investigations: [line('FBC'), line('Wound swab')], treatment: [line('Dressings')], monitoring: [], referrals: [] }],
        comorbidities: [], general: [], carriedOver: [], dischargeCriteria: ['Healed'], followUp: ['Clinic 2 weeks'], cautions: [] },
    }] });
    renderPage();
    await waitFor(() => expect(screen.getByTestId('edit-scribe-21')).toBeTruthy());
    fireEvent.click(screen.getByTestId('edit-scribe-21'));
    expect(screen.getByText('Wound swab')).toBeTruthy();
    // untick the second investigation, add an instruction
    const boxes = screen.getByTestId('scribe-editor-21').querySelectorAll('input[type="checkbox"]');
    fireEvent.click(boxes[2]);
    fireEvent.change(screen.getByTestId('scribe-additions-21'), { target: { value: 'Book flap next week' } });
    const confirm = vi.spyOn(window, 'confirm').mockReturnValue(true);
    fireEvent.click(screen.getByTestId('approve-edited-scribe-21'));
    expect(confirm.mock.calls[0][0]).toMatch(/as edited here/);
    await waitFor(() => expect(scribeApprove).toHaveBeenCalled());
    const [id, sent] = scribeApprove.mock.calls[0];
    expect(id).toBe(21);
    expect(sent.problems[0].investigations.map((l: any) => l.text)).toEqual(['FBC']);
    expect(sent.general.at(-1)).toEqual({ heading: 'Consultant instructions', items: [{ text: 'Book flap next week', why: 'Consultant instruction' }] });
    await waitFor(() => expect(screen.queryByTestId('approval-scribe_plan:21')).toBeNull());
  });

  it('offers no in-queue editor when the queue row carries no plan', async () => {
    renderPage();
    await waitFor(() => expect(screen.getByTestId('approve-scribe-21')).toBeTruthy());
    expect(screen.queryByTestId('edit-scribe-21')).toBeNull();
  });

  it('formats the wait', () => {
    const now = Date.parse('2026-12-30T12:00:00Z');
    expect(waitingLabel('2026-12-30T11:30:00Z', now)).toBe('30 min');
    expect(waitingLabel('2026-12-30T07:00:00Z', now)).toBe('5 h');
    expect(waitingLabel('2026-12-28T08:00:00Z', now)).toBe('2 d 4 h');
  });

  it('is in the menu for approvers only', () => {
    const today = MENU_HUBS.find(h => h.id === 'today')!;
    expect(today.sections.flatMap(s => s.items.map(i => i.href))).toContain('/approvals');
    for (const r of ['consultant', 'registrar', 'senior_registrar', 'admin', 'super_admin', 'dietitian']) expect(canAccess('/approvals', r), r).toBe(true);
    for (const r of ['house_officer', 'nursing', 'student']) expect(canAccess('/approvals', r), r).toBe(false);
  });
});

describe('dashboard card actions', () => {
  it('shows Approve / Return and a link to all approvals', async () => {
    render(<MemoryRouter><PendingReviewsCard /></MemoryRouter>);
    await waitFor(() => expect(screen.getByTestId('approve-review-7')).toBeTruthy());
    expect(screen.getByTestId('return-review-7')).toBeTruthy();
    expect(screen.getByTestId('all-approvals-link').getAttribute('href')).toBe('/approvals');
    vi.spyOn(window, 'confirm').mockReturnValue(true);
    fireEvent.click(screen.getByTestId('approve-review-7'));
    await waitFor(() => expect(submit).toHaveBeenCalledWith(7, 3, true));
    await waitFor(() => expect(screen.queryByTestId('pending-reviews-card')).toBeNull());
  });

  it('hides the actions when the row carries no version (older server)', async () => {
    pending.mockResolvedValue({ can_sign: true, reviews: [review({ version: undefined })] });
    render(<MemoryRouter><PendingReviewsCard /></MemoryRouter>);
    await waitFor(() => expect(screen.getByTestId('pending-review-7')).toBeTruthy());
    expect(screen.queryByTestId('approve-review-7')).toBeNull();
  });
});
