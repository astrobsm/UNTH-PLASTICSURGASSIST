/** The dashboard Consults button, and module records in the encounter record. */
import { test, expect, type Page } from '@playwright/test';

const SHOTS = process.env.SHOTS;

async function serve(page: Page, consults: { current: Array<{ id: number }> }) {
  await page.route((url) => url.pathname.startsWith('/api/') && !url.pathname.startsWith('/api/_lib/'), (route) => {
    const url = new URL(route.request().url());
    if (url.pathname.includes('/consults-module/received')) {
      const list = consults.current;
      return route.fulfill({ status: 200, contentType: 'application/json',
        body: JSON.stringify({ total: list.length, page: 1, per_page: 100, consults: list }) });
    }
    if (url.pathname.includes('/tumor-board')) {
      return route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({
        cases: [
          { id: 31, patient_id: 7, patient_hospital_number: 'TST/0007', diagnosis: 'Dermatofibrosarcoma protuberans, back', current_stage_formatted: 'Stage IB', status: 'awaiting_histology', date_of_diagnosis: '2026-10-02' },
          { id: 32, patient_id: 8, patient_hospital_number: 'TST/0008', diagnosis: 'Melanoma, heel' },
        ],
        summary: { total: 2, awaitingHistology: 1, overdueSurveillance: 0 } }) });
    }
    return route.fulfill({ status: 200, contentType: 'application/json', body: '{}' });
  });
}

test('the Consults button blinks amber for new consults and stops once they are seen', async ({ page }) => {
  const consults = { current: [{ id: 40 }, { id: 41 }] };
  await serve(page, consults);
  await page.goto('/e2e-harness/consults-sections.html');
  const btn = page.getByTestId('consults-button');
  await expect(btn).toHaveAttribute('data-state', 'new');
  await expect(btn).toHaveClass(/animate-consult-blink/);
  await expect(page.getByTestId('consults-count')).toHaveText('2');
  await expect(btn).toContainText('2 new consults');
  if (SHOTS) await btn.screenshot({ path: `${SHOTS}/consults-new.png` });

  await btn.click();
  await expect(page.getByTestId('where')).toHaveText('/consults');
  await page.getByRole('link', { name: 'Dashboard' }).click();
  // Seen, but still waiting to be acknowledged: amber, not blinking.
  await expect(btn).toHaveAttribute('data-state', 'waiting');
  await expect(btn).not.toHaveClass(/animate-consult-blink/);
  await expect(btn).toContainText('2 waiting to be acknowledged');
  if (SHOTS) await btn.screenshot({ path: `${SHOTS}/consults-waiting.png` });

  // A third consult arrives: blinking again, for that one.
  consults.current = [{ id: 40 }, { id: 41 }, { id: 42 }];
  await page.evaluate(() => document.dispatchEvent(new Event('visibilitychange')));
  await expect(btn).toHaveAttribute('data-state', 'new');
  await expect(btn).toContainText('1 new consult');
  await expect(page.getByTestId('consults-count')).toHaveText('3');

  // All acknowledged: plain.
  consults.current = [];
  await page.evaluate(() => window.dispatchEvent(new Event('online')));
  await expect(btn).toHaveAttribute('data-state', 'none');
  await expect(page.getByTestId('consults-count')).toHaveCount(0);
});

test('each section lists only this patient\'s records and opens the module for them', async ({ page }) => {
  await serve(page, { current: [] });
  await page.goto('/e2e-harness/consults-sections.html');

  const limb = page.getByTestId('section-limb-salvage');
  await expect(limb.getByRole('listitem')).toHaveCount(1);
  await expect(limb).toContainText('Score 14');

  // Matched on hospital number when the stored id differs.
  const lymph = page.getByTestId('section-lymphedema');
  await expect(lymph.getByRole('listitem')).toHaveCount(1);
  await expect(lymph).toContainText('left lower · ISL stage 2');
  await expect(lymph).toContainText('Volume difference 23%');

  const tumour = page.getByTestId('section-tumor-board');
  await expect(tumour.getByRole('listitem')).toHaveCount(1);
  await expect(tumour).toContainText('Dermatofibrosarcoma protuberans');
  await expect(tumour).toContainText('Stage IB · awaiting histology');

  const shop = page.getByTestId('section-shopping-list');
  await expect(shop.getByRole('listitem')).toHaveCount(1);
  await expect(shop).toContainText('Wound dressing · 2 items');
  await expect(shop).toContainText('Wound-care honey gauze ×4');
  if (SHOTS) await page.screenshot({ path: `${SHOTS}/module-sections.png`, fullPage: true });

  await limb.getByRole('button', { name: 'New limb salvage assessment' }).click();
  await expect(page.getByTestId('where')).toHaveText('/limb-salvage?patientId=7');
  await page.goBack();
  await tumour.getByRole('button', { name: /Dermatofibrosarcoma/ }).click();
  await expect(page.getByTestId('where')).toHaveText('/tumor-board?case=31');
  await page.goBack();
  await shop.getByRole('button', { name: 'New shopping list' }).click();
  await expect(page.getByTestId('where')).toHaveText('/shopping-list?patientId=7');
});
