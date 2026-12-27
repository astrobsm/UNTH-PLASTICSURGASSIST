/**
 * Limb Salvage: creatinine is held in mg/dL for the eGFR; a report in µmol/L
 * is picked from the dropdown and converted, and saved results fill with
 * their units recognised (urea mmol/L → BUN mg/dL).
 */
import { test, expect } from '@playwright/test';

test('Limb Salvage lab fields convert the report unit, and saved results fill', async ({ page }) => {
  await page.route(/\/api\/(?!_lib\/)/, (r) => {
    if (/\/api\/lab-results\?/.test(r.request().url())) {
      return r.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ labResults: [
        { id: 'r1', patient_id: 'p9', test_name: 'Urea', result_value: '7.1', unit: 'mmol/L', result_date: '2026-12-20T09:00:00Z' },
        { id: 'r2', patient_id: 'p9', test_name: 'CRP', result_value: '9.6', unit: 'mg/dL', result_date: '2026-12-20T09:00:00Z' },
      ] }) });
    }
    return r.fulfill({ status: 200, contentType: 'application/json', body: '{}' });
  });
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto('/e2e-harness/limb-salvage.html');
  await expect(page.getByRole('heading', { name: 'Limb Salvage Assessment' })).toBeVisible();
  await page.getByRole('button', { name: /Renal Status/ }).first().click();

  const unit = page.getByLabel('Serum creatinine unit');
  await expect(unit).toHaveValue('mg/dL');
  await unit.selectOption('µmol/L');
  await page.getByLabel('Serum creatinine', { exact: true }).fill('133');
  await expect(page.getByText('= 1.5 mg/dL used in the scores')).toBeVisible();
  // The eGFR is computed from the converted value.
  await expect(page.getByText(/eGFR: \d+ mL\/min/)).toBeVisible();

  await page.getByTestId('lab-fill-results').click();
  await expect(page.getByTestId('lab-fill-bun')).toContainText('7.1 mmol/L → 20 mg/dL (BUN)');
  await expect(page.getByTestId('lab-fill-crp')).toContainText('9.6 mg/dL → 96 mg/L');
  if (process.env.SHOTS) await page.getByTestId('lab-fill').screenshot({ path: `${process.env.SHOTS}/limb-lab-fill.png` });
  await page.getByTestId('lab-fill-apply').click();
  await expect(page.getByLabel('BUN unit')).toHaveValue('mmol/L (urea)');
  await expect(page.getByLabel('BUN', { exact: true })).toHaveValue('7.1');
  await expect(page.getByText('= 20 mg/dL (BUN) used in the scores')).toBeVisible();
  if (process.env.SHOTS) await page.screenshot({ path: `${process.env.SHOTS}/limb-renal.png`, fullPage: true });
});
