/**
 * Busy clinic: photograph several wounds on several patients with the live
 * camera, then identify each patient and pick each wound to measure later.
 */
import { test, expect } from '@playwright/test';

test.use({
  permissions: ['camera'],
  launchOptions: { args: ['--use-fake-device-for-media-stream', '--use-fake-ui-for-media-stream'] },
});

test('two wounds on patient 1 and one on patient 2, then identified and sent to measure', async ({ page }) => {
  await page.route((u) => u.pathname.startsWith('/api/'), async (route) => {
    const u = new URL(route.request().url());
    if (u.pathname.startsWith('/api/sync/patients')) {
      return route.fulfill({ json: { patients: [{ id: 501, full_name: 'Test Clinicpatient', hospital_number: 'PT-501' }, { id: 502, full_name: 'Other Testperson', hospital_number: 'PT-502' }] } });
    }
    if (u.pathname.startsWith('/api/wounds')) {
      return route.fulfill({ json: { wounds: [{ id: 91, patient_id: 501, label: 'Left heel pressure ulcer' }, { id: 92, patient_id: 501, label: 'Sacral pressure ulcer' }] } });
    }
    return route.fulfill({ json: {} });
  });
  await page.goto('/e2e-harness/clinic-photos.html');
  await page.getByRole('button', { name: 'Open clinic camera' }).click();
  const pos = page.getByTestId('clinic-position');
  await expect(pos).toHaveText('Patient 1 · Wound 1');
  // Wait for the fake camera to stream.
  await page.waitForFunction(() => (document.querySelector('video') as HTMLVideoElement)?.videoWidth > 0);

  await page.getByPlaceholder(/Optional: name, bed/).fill('Bed 4');
  await page.getByRole('button', { name: 'ID photo' }).click();
  await expect(page.getByText('Patient 1: ID photo saved')).toBeVisible();
  await page.getByRole('button', { name: 'Photograph wound 1' }).click();
  await expect(page.getByText('Patient 1 · Wound 1 saved')).toBeVisible();
  await page.getByRole('button', { name: 'Next wound' }).click();
  await expect(pos).toHaveText('Patient 1 · Wound 2');
  await page.getByRole('button', { name: 'Photograph wound 2' }).click();
  await expect(page.getByText('Patient 1 · Wound 2 saved')).toBeVisible();

  // The app is reloaded mid-clinic (Android closing the browser): it resumes.
  await page.reload();
  await page.getByRole('button', { name: 'Open clinic camera' }).click();
  await expect(pos).toHaveText('Patient 1 · Wound 2');
  await page.waitForFunction(() => (document.querySelector('video') as HTMLVideoElement)?.videoWidth > 0);
  await page.getByRole('button', { name: 'Next patient' }).click();
  await expect(pos).toHaveText('Patient 2 · Wound 1');
  await expect(page.getByPlaceholder(/Optional: name, bed/)).toHaveValue('');
  await page.getByRole('button', { name: 'Photograph wound 1' }).click();
  await expect(page.getByText('Patient 2 · Wound 1 saved')).toBeVisible();
  await page.getByRole('button', { name: 'End clinic' }).click();

  // Back in the consulting room.
  await page.getByRole('button', { name: 'Open inbox' }).click();
  const groups = page.getByTestId('clinic-groups').locator('li');
  await expect(groups).toHaveCount(2);
  await expect(groups.nth(0)).toContainText('Patient 1 — “Bed 4”');
  await expect(groups.nth(0)).toContainText('2 wounds, 2 photos · ID photo');
  await expect(groups.nth(0)).toContainText('Not identified yet');
  await expect(groups.nth(1)).toContainText('Patient 2');

  await groups.nth(0).click();
  await expect(page.getByTestId('clinic-photo')).toHaveCount(2);
  await expect(page.getByText('Identify the patient first.').first()).toBeVisible();
  await page.getByRole('button', { name: 'Identify patient' }).click();
  await page.getByText('Test Clinicpatient').click();
  await expect(page.getByText('Test Clinicpatient (PT-501)')).toBeVisible();

  await page.getByLabel('Which wound is wound 2').selectOption('92');
  const measure = page.getByTestId('clinic-photo').nth(1).getByRole('button', { name: 'Measure' });
  await expect(measure).toBeEnabled();
  await measure.click();
  const measured = await page.evaluate(() => (window as any).__measured);
  expect(measured).toHaveLength(1);
  expect(measured[0]).toMatchObject({ wound_no: 2, patient: 501, wound: 92 });
  expect(measured[0].bytes).toBeGreaterThan(1000);
  // Wound 1 not chosen yet: nothing to measure.
  await expect(page.getByTestId('clinic-photo').nth(0).getByRole('button', { name: 'Measure' })).toBeDisabled();
});
