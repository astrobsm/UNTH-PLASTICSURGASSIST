/**
 * Ward round list screen: exact names are pre-ticked, similar names wait for a
 * decision, unknown names are skipped, consult and recent admissions are kept,
 * and Apply sends exactly what is on screen. Synthetic names.
 */
import { test, expect } from '@playwright/test';

const LIST = `*WARD 1*
1. Mbah Jacinta-B8
2. Mba Benjamin - B21, unit 2
3. Okafor Ifeoma – B7
4. Patient's name not recalled – B14
*WARD 9*
1. Eze Joy discharged`;

test('reconcile a ward round list', async ({ page }) => {
  let applied: any = null;
  await page.route(/\/api\/(?!_lib\/)/, async (route) => {
    const u = new URL(route.request().url());
    const json = (b: any) => route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(b) });
    if (u.searchParams.get('action') === 'preview') {
      return json({
        entries: [
          { index: 0, candidates: [{ patientId: 7, name: 'Jacinta Mbah', hospitalNumber: 'PT-1', score: 100, admitted: true, admissionId: 70, ward: 'Ward 1', bed: '8', unit: 1, admittedOn: '2026-10-01' }] },
          { index: 1, candidates: [{ patientId: 8, name: 'Benjamin Mbah', hospitalNumber: 'PT-2', score: 72, admitted: true, admissionId: 80, ward: 'Ward 1', bed: '', unit: null, admittedOn: '2026-09-15' }] },
          { index: 2, candidates: [] },
          { index: 3, candidates: [] },
          { index: 4, candidates: [{ patientId: 18, name: 'Joy Eze', hospitalNumber: 'PT-18', score: 100, admitted: true, admissionId: 81, ward: 'Ward 9', bed: '', unit: 2, admittedOn: '2026-10-10' }] },
        ],
        admitted: [
          { admissionId: 70, patientId: 7, name: 'Jacinta Mbah', hospitalNumber: 'PT-1', ward: 'Ward 1', bed: '8', unit: 1, admittedOn: '2026-10-01', consult: false },
          { admissionId: 80, patientId: 8, name: 'Benjamin Mbah', hospitalNumber: 'PT-2', ward: 'Ward 1', bed: '', unit: null, admittedOn: '2026-09-15', consult: false },
          { admissionId: 81, patientId: 18, name: 'Joy Eze', hospitalNumber: 'PT-18', ward: 'Ward 9', bed: '', unit: 2, admittedOn: '2026-10-10', consult: false },
          { admissionId: 90, patientId: 90, name: 'Consult Patient', hospitalNumber: 'CONSULT-CR-5', ward: 'Ward 4', bed: '', unit: 2, admittedOn: '2026-10-20', consult: true },
          { admissionId: 91, patientId: 91, name: 'Recent Patient', hospitalNumber: 'PT-91', ward: 'Ward 2', bed: '', unit: 1, admittedOn: '2026-11-20', consult: false },
          { admissionId: 92, patientId: 92, name: 'Old Patient', hospitalNumber: 'PT-92', ward: 'Ward 3', bed: '', unit: 1, admittedOn: '2026-08-01', consult: false },
        ],
      });
    }
    if (u.searchParams.get('action') === 'apply') {
      applied = route.request().postDataJSON();
      return json({ report: { registered: 1, admitted: 1, updated: 2, discharged: 2, skipped: 1, rows: [], errors: [] } });
    }
    return json({});
  });
  await page.goto('/e2e-harness/ward-list.html');
  await page.getByLabel('Ward round list').fill(LIST);
  await page.getByRole('button', { name: /Read the list/ }).click();

  const rows = page.getByTestId('list-row');
  await expect(rows).toHaveCount(5);
  // Exact name: pre-ticked. Similar name: waits. No match: register new. Unknown: skipped.
  await expect(rows.nth(0).getByRole('radio', { name: /Jacinta Mbah/ })).toBeChecked();
  await expect(page.getByText('1 to decide — tick the patient, or register as new')).toBeVisible();
  await expect(rows.nth(2).getByRole('radio', { name: 'Register as a new patient' })).toBeChecked();
  await expect(rows.nth(3)).toContainText('name not recalled — cannot register');
  const applyBtn = page.getByRole('button', { name: /Apply the ward round list/ });
  await expect(applyBtn).toBeDisabled();

  // Others: consult and recent kept; old one ticked for discharge.
  const others = page.getByTestId('other-row');
  await expect(others.filter({ hasText: 'Consult Patient' })).toContainText('Admitted under a consult — kept');
  await expect(others.filter({ hasText: 'Recent Patient' })).toContainText('kept');
  await expect(page.getByLabel('Discharge Old Patient')).toBeChecked();
  await expect(page.getByLabel('Discharge Recent Patient')).not.toBeChecked();
  await expect(page.getByLabel('Discharge Benjamin Mbah')).toBeChecked(); // undecided row's candidate is not yet "kept"

  // Decide the similar name: it is the same person.
  await rows.nth(1).getByRole('radio', { name: /Benjamin Mbah/ }).check();
  await expect(others.filter({ hasText: 'Benjamin Mbah' })).toHaveCount(0);
  if (process.env.SHOTS) await page.screenshot({ path: `${process.env.SHOTS}/ward-list.png`, fullPage: true });
  await expect(applyBtn).toBeEnabled();

  page.once('dialog', (d) => d.accept());
  await applyBtn.click();
  await expect(page.getByText('Ward round list applied')).toBeVisible();
  expect(applied.cutoff).toBe('2026-11-06');
  expect(applied.discharge).toEqual([92]);
  const byIdx = (i: number) => applied.entries.find((e: any) => e.index === i);
  expect(byIdx(0)).toMatchObject({ action: 'match', patientId: 7, unit: 1 });
  expect(byIdx(1)).toMatchObject({ action: 'match', patientId: 8, unit: 2 });
  expect(byIdx(2)).toMatchObject({ action: 'new', surname: 'Okafor', firstName: 'Ifeoma' });
  expect(byIdx(3).action).toBe('skip');
  expect(byIdx(4)).toMatchObject({ action: 'match', patientId: 18, status: 'discharged' });
});
