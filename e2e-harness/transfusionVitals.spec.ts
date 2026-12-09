/** Manual transfusion vitals start blank: a reading not taken is never recorded as a normal value. */
import { test, expect } from '@playwright/test';

test('vitals start blank, a cleared box stays blank, and the chart skips readings not taken', async ({ page }) => {
  await page.route((u) => u.pathname.startsWith('/api/') && !u.pathname.startsWith('/api/_lib/'), (route) => route.fulfill({ json: {} }));
  await page.goto('/e2e-harness/transfusion-vitals.html');
  await page.getByRole('button', { name: /New Transfusion Record/ }).click();

  const boxes = page.locator('label', { hasText: /^(Temp °C|Pulse|BP Sys|BP Dia|RR|SpO₂ %)/ }).locator('input[type="number"]');
  await expect(boxes).toHaveCount(18); // pre, one during, post × 6
  for (const v of await boxes.evaluateAll((els) => els.map((e) => (e as HTMLInputElement).value))) expect(v).toBe('');

  // Typed then cleared: blank, not 0.
  const preTemp = page.getByText('Pre-transfusion', { exact: true }).locator('xpath=../..').getByLabel('Temp °C');
  await preTemp.fill('37.9');
  await expect(preTemp).toHaveValue('37.9');
  await page.getByText('Pre-transfusion', { exact: true }).locator('xpath=../..').getByLabel('Temp °C').fill('');
  await expect(page.getByText('Pre-transfusion', { exact: true }).locator('xpath=../..').getByLabel('Temp °C')).toHaveValue('');

  // Two during readings with only the pulse taken: the chart draws the pulse and no temperature point.
  await page.getByRole('button', { name: '+ Add another reading' }).click();
  const during = (n: number) => page.getByText(`During (reading ${n})`, { exact: true }).locator('xpath=../..');
  await during(1).getByLabel('Pulse').fill('92');
  await during(2).getByLabel('Pulse').fill('96');
  const chart = page.getByText('Vitals Trend Chart').locator('xpath=..').locator('svg').first();
  await expect(chart).toBeVisible();
  await expect(chart.locator('circle[fill="#F59E0B"]')).toHaveCount(2);
  await expect(chart.locator('path[stroke="#DC2626"]')).toHaveAttribute('d', '');
  if (process.env.SHOTS) await page.screenshot({ path: `${process.env.SHOTS}/transfusion-vitals-blank.png`, fullPage: true });
});
