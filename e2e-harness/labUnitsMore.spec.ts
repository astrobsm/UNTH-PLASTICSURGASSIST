/**
 * Lab unit dropdowns outside the reviews: critical care, the nutrition
 * measurements, the calculators and LRINEC. Synthetic patient only.
 */
import { test, expect, type Page } from '@playwright/test';

const RESULTS = [
  { id: 'r1', patient_id: 'p9', test_name: 'BUN', result_value: '28', unit: 'mg/dL', result_date: '2026-12-20T09:00:00Z' },
  { id: 'r2', patient_id: 'p9', test_name: 'Creatinine', result_value: '1.5', unit: 'mg/dL', result_date: '2026-12-20T09:00:00Z' },
  { id: 'r3', patient_id: 'p9', test_name: 'Sodium', result_value: '132', unit: 'mEq/L', result_date: '2026-12-20T09:00:00Z' },
  { id: 'r4', patient_id: 'p9', test_name: 'Haemoglobin', result_value: '10.5', unit: 'g/dL', result_date: '2026-12-20T09:00:00Z' },
];

async function api(page: Page, posts: any[] = []) {
  await page.route(/\/api\/(?!_lib\/)/, (r) => {
    const url = r.request().url();
    if (/\/api\/lab-results\?/.test(url)) {
      return r.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ labResults: RESULTS }) });
    }
    if (r.request().method() === 'POST' && /nutrition/.test(url)) {
      const body = r.request().postDataJSON();
      posts.push(body);
      return r.fulfill({ status: 201, contentType: 'application/json', body: JSON.stringify({ measurement: { id: posts.length, ...body } }) });
    }
    return r.fulfill({ status: 200, contentType: 'application/json', body: '{}' });
  });
  await page.setViewportSize({ width: 1280, height: 900 });
}

test('critical care: report units fill and convert', async ({ page }) => {
  await api(page);
  await page.goto('/e2e-harness/lab-units-more.html?view=critical');
  await page.getByPlaceholder('Age (years)').fill('40');
  await page.locator('select').filter({ hasText: 'Sex' }).selectOption('male');

  await page.getByLabel('Baseline creatinine unit').selectOption('mg/dL');
  await page.getByLabel('Baseline creatinine', { exact: true }).fill('1');
  await expect(page.getByText('= 88 µmol/L used in the scores')).toBeVisible();

  await page.getByTestId('lab-fill-results').click();
  await expect(page.getByTestId('lab-fill-urea')).toContainText('28 mg/dL → 10 mmol/L (urea)');
  await expect(page.getByTestId('lab-fill-creat')).toContainText('1.5 mg/dL');
  if (process.env.SHOTS) await page.getByTestId('lab-fill').screenshot({ path: `${process.env.SHOTS}/cc-lab-fill.png` });
  await page.getByTestId('lab-fill-apply').click();
  // Kept in the report's unit where this screen offers it; BUN becomes urea in mmol/L.
  await expect(page.getByText(/Urea 10 mmol\/L @ 2026-12-20/)).toBeVisible();
  await expect(page.getByText(/Creatinine 1\.5 mg\/dL @ 2026-12-20/)).toBeVisible();
  await expect(page.getByText(/Sodium 132 mEq\/L @ 2026-12-20/)).toBeVisible();
  // Filling again adds nothing.
  await page.getByTestId('lab-fill-results').click();
  await page.getByTestId('lab-fill-apply').click();
  await expect(page.getByText(/Urea 10 mmol\/L @/)).toHaveCount(1);
  // The analysis read 1.5 mg/dL as 132.6 µmol/L, and the 1 mg/dL baseline as 88 µmol/L.
  await expect(page.getByText(/Creatinine 132\.6 µmol\/L · eGFR 60/)).toBeVisible();
  await expect(page.getByText(/KDIGO stage 1 — creatinine 1\.5× baseline/)).toBeVisible();
  if (process.env.SHOTS) await page.screenshot({ path: `${process.env.SHOTS}/cc-labs.png`, fullPage: true });
});

test('nutrition: a value in another unit is recorded in the kind unit with the original kept', async ({ page }) => {
  const posts: any[] = [];
  await api(page, posts);
  await page.goto('/e2e-harness/lab-units-more.html?view=nutrition');
  await page.locator('select').first().selectOption('albumin');
  await page.getByLabel('Albumin unit').selectOption('g/dL');
  await page.getByLabel('Albumin', { exact: true }).fill('3.2');
  await expect(page.getByText('= 32 g/L will be recorded')).toBeVisible();
  await page.getByRole('button', { name: 'Record' }).click();
  await expect.poll(() => posts.length).toBe(1);
  expect(posts[0]).toMatchObject({ kind: 'albumin', value: 32, method: 'reported as 3.2 g/dL' });

  await page.getByTestId('lab-fill-results').click();
  await expect(page.getByTestId('lab-fill-hb')).toContainText('10.5 g/dL → 105 g/L');
  await expect(page.getByTestId('lab-fill-urea')).toContainText('28 mg/dL → 10 mmol/L (urea)');
  if (process.env.SHOTS) await page.getByTestId('lab-fill').screenshot({ path: `${process.env.SHOTS}/nutrition-lab-fill.png` });
  await page.getByTestId('lab-fill-apply').click();
  await expect.poll(() => posts.length).toBeGreaterThanOrEqual(4);
  const hb = posts.find(p => p.kind === 'hb');
  expect(hb).toMatchObject({ value: 105, method: 'reported as 10.5 g/dL' });
  expect(posts.find(p => p.kind === 'urea')).toMatchObject({ value: 10, method: 'reported as 28 mg/dL (BUN)' });
  expect(posts.find(p => p.kind === 'creatinine')).toMatchObject({ value: 133 });
});

test('calculators: albumin defaults to g/L and is passed on converted', async ({ page }) => {
  await api(page);
  await page.goto('/e2e-harness/lab-units-more.html?view=calc');
  const alb = page.getByLabel('Albumin unit').first();
  await expect(alb).toHaveValue('g/L');
  await page.getByLabel('Albumin', { exact: true }).first().fill('20');
  await expect(page.getByText('= 2 g/dL used in the calculation').first()).toBeVisible();
  await page.getByLabel('Sodium', { exact: true }).first().fill('140');
  await page.getByLabel('Chloride', { exact: true }).first().fill('100');
  await page.getByLabel('Bicarbonate', { exact: true }).first().fill('24');
  // AG 16, corrected for albumin 2 g/dL: 16 + 2.5 × 2 = 21.
  await expect(page.getByText(/21/).first()).toBeVisible();
  if (process.env.SHOTS) await page.screenshot({ path: `${process.env.SHOTS}/calc-acid-base.png` });
});

test('LRINEC: CRP and WBC can be typed, report units convert, and missing values block the score', async ({ page }) => {
  await api(page);
  await page.goto('/e2e-harness/lab-units-more.html?view=lrinec');
  await page.getByRole('button', { name: /LRINEC Calculator/ }).click();
  await page.getByRole('button', { name: 'Calculate LRINEC Score' }).click();
  await expect(page.getByText(/LRINEC needs all six values/)).toBeVisible();

  await page.getByLabel('CRP', { exact: true }).fill('160');
  await expect(page.getByLabel('CRP', { exact: true })).toHaveValue('160');
  await page.getByLabel('WBC', { exact: true }).fill('18');
  await page.getByLabel('Haemoglobin', { exact: true }).fill('12');
  await page.getByLabel('Sodium', { exact: true }).fill('138');
  await page.getByLabel('Creatinine unit').selectOption('mg/dL');
  await page.getByLabel('Creatinine', { exact: true }).fill('1.2');
  await page.getByLabel('Glucose unit').selectOption('mg/dL');
  await page.getByLabel('Glucose', { exact: true }).fill('110');
  await expect(page.getByText('= 106 µmol/L used in the score')).toBeVisible();
  await page.getByRole('button', { name: 'Calculate LRINEC Score' }).click();
  // CRP 4 + WBC 1 + Hb 1; creatinine 106 µmol/L and glucose 6.1 mmol/L score nothing.
  await expect(page.locator('.text-4xl').first()).toHaveText('6');
  await expect(page.getByText(/LRINEC needs all six values/)).toHaveCount(0);
  if (process.env.SHOTS) await page.screenshot({ path: `${process.env.SHOTS}/lrinec.png`, fullPage: true });
});
