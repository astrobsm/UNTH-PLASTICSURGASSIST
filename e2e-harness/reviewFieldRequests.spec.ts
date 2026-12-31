/**
 * "Not available" / "Request" beside value fields in the templated reviews,
 * and the request form built from them at the end of the review.
 */
import { test, expect } from '@playwright/test';

test('request tests from the review fields, create them and print the request form', async ({ page }) => {
  const posted: any[] = [];
  await page.route(/\/api\/lab-orders/, async (r) => {
    if (r.request().method() === 'POST') {
      const body = r.request().postDataJSON();
      posted.push(body);
      return r.fulfill({ status: 201, contentType: 'application/json', body: JSON.stringify({ labOrder: { id: 100 + posted.length, ...body } }) });
    }
    return r.fulfill({ status: 200, contentType: 'application/json', body: '{}' });
  });
  await page.route(/\/api\/(?!lab-orders|_lib\/)/, (r) => r.fulfill({ status: 200, contentType: 'application/json', body: '{}' }));
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto('/e2e-harness/clinical-review.html?age=30');
  await page.getByTestId('pick-scd-ulcer').click();

  // A bedside measure: Not available only. A lab: both chips.
  await page.getByRole('button', { name: 'Temperature: not available' }).click();
  await expect(page.getByRole('button', { name: /^Temperature: request/ })).toHaveCount(0);
  // The Tests section opens collapsed when it has nothing required.
  const hbChip = page.getByRole('button', { name: 'Haemoglobin: request Full blood count (FBC)' });
  if (!(await hbChip.isVisible())) await page.getByRole('button', { name: /^Tests Leave blank/ }).click();
  await hbChip.click();
  await page.getByRole('button', { name: 'Creatinine: request Urea, electrolytes and creatinine' }).click();
  await page.getByRole('button', { name: 'eGFR: request Urea, electrolytes and creatinine' }).click();
  await page.getByRole('button', { name: 'X-ray of the limb: request X-ray of the affected limb' }).click();

  const panel = page.getByTestId('requested-tests');
  await expect(panel).toContainText('Tests requested (3)');
  await expect(panel).toContainText('For: Creatinine, eGFR');
  await panel.getByRole('button', { name: 'Routine' }).nth(1).click(); // creatinine → urgent
  await panel.getByPlaceholder(/Clinical note/).fill('Leg ulcer 6 weeks, not healing');
  if (process.env.SHOTS) await panel.screenshot({ path: `${process.env.SHOTS}/requests-panel.png` });

  const download = page.waitForEvent('download');
  await page.getByTestId('create-requests').click();
  const file = await download;
  expect(file.suggestedFilename()).toMatch(/^Investigation_Request_.*\.pdf$/);
  if (process.env.SHOTS) {
    await file.saveAs(`${process.env.SHOTS}/request-form.pdf`);
    await hbChip.locator('xpath=ancestor::div[contains(@class,"grid")][1]').screenshot({ path: `${process.env.SHOTS}/request-chips.png` });
  }
  await expect(panel).toContainText('All requests created');
  expect(posted.map(p => [p.test_name, p.test_type, p.priority])).toEqual([
    ['Full blood count (FBC)', 'hematology', 'routine'],
    ['Urea, electrolytes and creatinine', 'kidney_function', 'urgent'],
    ['X-ray of the affected limb', 'imaging', 'routine'],
  ]);
  expect(posted[1].clinical_notes).toBe('Sickle cell ulcer review: Creatinine, eGFR — Leg ulcer 6 weeks, not healing');

  // A result typed in later replaces the request on that field.
  const hb = page.getByRole('button', { name: 'Haemoglobin: request Full blood count (FBC)' });
  await expect(hb).toHaveAttribute('aria-pressed', 'true');
  await hb.locator('xpath=ancestor::label').locator('input[type=number]').fill('7.4');
  await expect(panel).toContainText('Tests requested (2)');

  // The note records what was not available and what is awaited.
  await page.getByText(/Care plan summary/).click();
  const note = page.getByTestId('summary-preview');
  await expect(note).toContainText('Creatinine, eGFR requested, result awaited');
  await expect(note).toContainText('X-ray of the limb — requested, result awaited');
  await expect(note).toContainText(/Not available at this review: Temperature/);
  if (process.env.SHOTS) await page.screenshot({ path: `${process.env.SHOTS}/requests-review.png`, fullPage: false });
});
