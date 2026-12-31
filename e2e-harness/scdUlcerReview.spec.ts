/**
 * The sickle cell ulcer review in the real dialog: picked from the review
 * list, red flags first, a red flag raises the urgent banner, and the
 * WoundProgress Monitor fills the first and previous length × width.
 */
import { test, expect } from '@playwright/test';

const WOUNDS = [{ id: 7, patient_id: 'p1', label: 'Sickle cell ulcer — Left — medial malleolus', wound_type: 'Sickle cell ulcer', status: 'active', latest_area_cm2: 9, assessment_count: 2 }];
const TIMELINE = { assessments: [
  { id: 1, wound_id: 7, patient_id: 'p1', assessed_at: '2026-11-20T10:00:00Z', length_cm: 5, width_cm: 4, area_cm2: 15.7 },
  { id: 2, wound_id: 7, patient_id: 'p1', assessed_at: '2026-12-18T10:00:00Z', length_cm: 4, width_cm: 3, area_cm2: 9.4 },
] };

for (const device of [{ name: 'desktop', viewport: { width: 1280, height: 800 } }, { name: 'phone', viewport: { width: 390, height: 844 } }]) {
  test(`sickle cell ulcer review: red flags first, monitor fills the areas (${device.name})`, async ({ page }) => {
    await page.route(/\/api\/wounds/, (r) => {
      const u = r.request().url();
      r.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(/timeline/.test(u) ? TIMELINE : WOUNDS) });
    });
    await page.route(/\/api\/(?!wounds|_lib\/)/, (r) => r.fulfill({ status: 200, contentType: 'application/json', body: '{}' }));
    await page.setViewportSize(device.viewport);
    await page.goto('/e2e-harness/clinical-review.html');
    await page.getByTestId('pick-scd-ulcer').click();

    const fields = page.getByTestId('review-fields');
    await expect(page.getByRole('heading', { name: /Sickle cell ulcer review/ })).toBeVisible();
    // Red flags are the first section.
    const firstSection = fields.locator('h3, h4, button').filter({ hasText: /Red flags — check first/ }).first();
    await expect(firstSection).toBeVisible();

    // A temperature of 38.6 °C raises the urgent sepsis banner.
    await fields.locator('label', { hasText: /^Temperature/ }).locator('input').fill('38.6');
    await expect(page.locator('.bg-red-600').filter({ hasText: /sepsis/i }).first()).toBeVisible();

    // Measurements: the monitor box is there; choosing the tracked ulcer fills first/previous L × W.
    const monitor = page.getByTestId('scd-monitor-link');
    await monitor.scrollIntoViewIfNeeded();
    await expect(monitor).toBeVisible();
    await monitor.locator('select').selectOption('7');
    await expect(fields.locator('label', { hasText: 'Length × width at the first visit' }).locator('input')).toHaveValue('20');
    await expect(fields.locator('label', { hasText: 'Length × width at the previous visit' }).locator('input')).toHaveValue('12');
    await expect(monitor.getByText('40% smaller')).toBeVisible();

    // Entering today's size gives the L × W area score.
    await fields.locator('label', { hasText: /^Length/ }).first().locator('input').fill('3');
    await fields.locator('label', { hasText: /^Width \(at right angles\)/ }).locator('input').fill('3');
    await expect(page.getByText(/Ulcer size/).first()).toBeVisible();
    await expect(page.getByText('9 cm²').first()).toBeVisible();
    await expect(monitor.getByRole('button', { name: /Record today's 9 cm² on the monitor/ })).toBeEnabled();
    if (process.env.SHOTS) {
      await page.screenshot({ path: `${process.env.SHOTS}/scd-review-${device.name}.png` });
    }
  });
}
