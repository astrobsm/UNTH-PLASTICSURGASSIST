/** Fluid chart scan: saved on the device, read when the network returns, entries confirmed before saving. */
import { test, expect } from '@playwright/test';

const PNG = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8/x8AAwMCAO+ip1sAAAAASUVORK5CYII=', 'base64');

test('fluid chart: nothing is saved until the entries read from the chart are confirmed', async ({ page }) => {
  let networkGood = false;
  const posted: any[] = [];
  await page.route((u) => u.pathname.startsWith('/api/') && !u.pathname.startsWith('/api/_lib/'), async (route) => {
    const req = route.request();
    const path = new URL(req.url()).pathname;
    if (path === '/api/ocr/scan') return networkGood
      ? route.fulfill({ json: { success: true, raw_text: '08:00 Normal saline 500 ml\n10:00 Urine 300 ml\n12:00 Oral water 200 ml', confidence: 0.9 } })
      : route.abort('timedout');
    if (path === '/api/fluid-balance' && req.method() === 'POST') { posted.push(req.postDataJSON()); return route.fulfill({ json: { id: posted.length } }); }
    if (path === '/api/fluid-balance') return route.fulfill({ json: { entries: [] } });
    return route.fulfill({ json: {} });
  });
  await page.goto('/e2e-harness/fluid-scan.html');

  await page.getByRole('button', { name: /Scan Chart/ }).click();
  await page.getByLabel('Upload fluid chart image').setInputFiles({ name: 'chart.png', mimeType: 'image/png', buffer: PNG });
  await expect(page.getByText(/Saved on this device/).first()).toBeVisible({ timeout: 45_000 });
  await expect(page.getByTestId('ready-scans-fluid_chart')).toContainText('waiting for the network');
  expect(posted).toHaveLength(0);

  networkGood = true;
  await page.evaluate(() => window.dispatchEvent(new Event('online')));
  await expect(page.getByTestId('ready-scans-fluid_chart')).toContainText('ready to confirm', { timeout: 20_000 });
  expect(posted).toHaveLength(0); // read, but not saved

  await page.getByTestId('ready-scans-fluid_chart').getByRole('button', { name: /Review/ }).click();
  const review = page.getByTestId('fluid-scan-review');
  await expect(review.locator('li')).toHaveCount(3);
  if (process.env.SHOTS) await review.screenshot({ path: `${process.env.SHOTS}/fluid-scan-review.png` });
  await review.getByLabel('Keep entry 3').uncheck();
  await review.getByLabel('Volume of entry 2').fill('350');
  await review.getByRole('button', { name: 'Save 2 entries' }).click();

  await expect.poll(() => posted.length).toBe(2);
  expect(posted.map((p) => [p.entry_type, p.volume_ml])).toEqual([['input', 500], ['output', 350]]);
  expect(posted[0]).toMatchObject({ hospital_number: 'TST/0002', recorded_by: 'Dr Test (scanned chart)' });
  await expect(review).toHaveCount(0);
  await expect(page.getByTestId('ready-scans-fluid_chart')).toHaveCount(0);
});
