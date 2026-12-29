import { test, expect } from '@playwright/test';

const SHOTS = process.env.SHOTS || 'test-results';

// A synthetic record: one admission, a signed condition review, prescriptions, an operation and vitals.
const today = new Date();
const daysAgo = (n: number) => new Date(today.getTime() - n * 86400000).toISOString();
const FAKE: Record<string, unknown> = {
  '/admissions': { admissions: [{ id: 11, patient_id: '7', status: 'active', admission_date: daysAgo(10), route_of_admission: 'Emergency', reasons_for_admission: 'right foot ulcer', provisional_diagnosis: 'Diabetic foot ulcer', team_consultant_name: 'Dr Consultant A' }] },
  '/clinical-encounters': { encounters: [{ id: 2, patient_id: '7', encounter_type: 'condition_review', status: 'signed', created_at: daysAgo(2), signed_at: daysAgo(2),
    summary: { template: 'condition_review:dfu', title: 'Diabetic foot ulcer review', diagnosis: 'Right diabetic foot ulcer, Wagner 2', impression: 'Granulating' },
    data: { procedureId: 'dfu', medications: [{ pack: 'diabetic', name: 'Tabs Vitamin C', dosage: '500 mg', route: 'Oral', frequency: 'daily', duration: '3 weeks', notes: '' }] } }], problems: [], plan_items: [] },
  '/prescriptions': { prescriptions: [{ id: 1, patient_id: '7', status: 'active', prescribed_at: daysAgo(5), prescriptions: [
    { medication_name: 'Paracetamol', dosage: '1 g', route: 'Oral', frequency: '8 hourly' }, { medication_name: 'Ceftriaxone', dosage: '1 g', route: 'IV', frequency: 'daily' }] }] },
  '/surgeries': { surgeries: [{ id: 1, patient_id: '7', procedure_name: 'Split skin graft', status: 'completed', scheduled_date: daysAgo(6) }] },
  '/vital-signs': { vitals: [{ patient_id: '7', temperature: 36.8, pulse: 82, bp_systolic: 128, bp_diastolic: 78, spo2: 98, date: daysAgo(0) }] },
};

test('the discharge tab builds an editable plan from the latest record', async ({ page }) => {
  test.setTimeout(200_000);
  const errors: string[] = [];
  page.on('pageerror', e => errors.push(`pageerror: ${e.message}`));
  await page.route(/\/api\/(?!_lib\/)/, (r) => {
    const path = new URL(r.request().url()).pathname.replace(/^\/api/, '');
    const hit = Object.keys(FAKE).find((k) => path === k || path.startsWith(`${k}?`));
    r.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(hit ? FAKE[hit] : {}) });
  });
  await page.goto('/e2e-harness/patient-profile.html');
  await expect(page.getByText('Test Patient').first()).toBeVisible({ timeout: 60_000 });
  await page.getByRole('button', { name: /Discharge/ }).first().click();
  await expect(page.getByTestId('discharge-sources')).toBeVisible({ timeout: 60_000 });
  await expect(page.getByTestId('discharge-sources')).toContainText('Diabetic foot ulcer review');
  // Step 1: diagnosis and operation from the record, editable.
  await expect(page.getByLabel('dx 1')).toHaveValue('Right diabetic foot ulcer, Wagner 2');
  await expect(page.getByTestId('list-proc')).toContainText('');
  await expect(page.getByLabel('proc 1')).toHaveValue(/Split skin graft/);
  await page.screenshot({ path: `${SHOTS}/discharge-step1.png`, fullPage: true });
  await page.getByLabel('dx 1').fill('Right diabetic foot ulcer, Wagner 2 — healing');
  await page.getByRole('button', { name: 'Next' }).click();
  // Step 2: medicines (IV unticked), next visit, restrictions, warnings.
  const meds = page.getByTestId('discharge-meds');
  await expect(meds.getByLabel('Medicine').nth(0)).toHaveValue('Paracetamol');
  await expect(meds.getByLabel('Include Ceftriaxone')).not.toBeChecked();
  await expect(meds.getByLabel('Include Paracetamol')).toBeChecked();
  await expect(meds).toContainText('change to a tablet form');
  await expect(page.getByLabel('Visit date')).not.toHaveValue('');
  await expect(page.getByLabel('Visit instructions')).toHaveValue(/Graft and donor-site check/);
  await expect(page.getByTestId('list-restrictions')).toBeVisible();
  await expect(page.getByLabel('warnings 1')).toHaveValue(/Fever/);
  await page.screenshot({ path: `${SHOTS}/discharge-step2.png`, fullPage: true });
  await page.getByRole('button', { name: 'Next' }).click();
  await expect(page.getByTestId('discharge-finish')).toHaveText('Save and approve discharge');
  // Edits survive leaving and returning (kept on the device).
  await page.getByRole('button', { name: 'Step 1' }).click();
  await expect(page.getByLabel('dx 1')).toHaveValue(/healing/);
  expect(await page.getByTestId('crash').count()).toBe(0);
  expect(errors).toEqual([]);
});
