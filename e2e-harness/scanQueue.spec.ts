/** Offline-first scanning: saved on the device, read when the network returns, confirmed before use. */
import { test, expect } from '@playwright/test';

const SHOTS = process.env.SHOTS;
// 1x1 white PNG
const PNG = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8/x8AAwMCAO+ip1sAAAAASUVORK5CYII=', 'base64');
const READ = {
  success: true,
  raw_text: 'Progress note. Wound clean, granulating. Plan: daily dressing.',
  structured: { assessment: 'Wound clean, granulating', plan: 'Daily dressing', confidence: 0.9 },
  confidence: 0.92,
};

test('a scan that cannot be read now waits on the device, is read when the network returns, and is confirmed', async ({ page }) => {
  let networkGood = false;
  const mirrored: any[] = [];
  let reads = 0;
  await page.route((u) => u.pathname.startsWith('/api/') && !u.pathname.startsWith('/api/_lib/'), async (route) => {
    const path = new URL(route.request().url()).pathname;
    if (path === '/api/ocr/scan') { reads += 1; } if (path === '/api/ocr/scan') return networkGood ? route.fulfill({ json: READ }) : route.abort('timedout');
    if (path === '/api/scan-documents') { mirrored.push(route.request().postDataJSON()); return route.fulfill({ json: { document: {} } }); }
    return route.fulfill({ json: {} });
  });
  await page.goto('/e2e-harness/scan-queue.html');

  await page.getByRole('button', { name: 'Open scanner' }).click();
  await page.locator('input[type="file"][accept="image/*,.pdf"]').setInputFiles({ name: 'note.png', mimeType: 'image/png', buffer: PNG });
  // Documents wait in the tray until the user asks for them to be read.
  await expect(page.getByTestId('scan-tray-page')).toHaveCount(1);
  await page.getByRole('button', { name: /^Read 1 document$/ }).click();

  // Saved first; the read could not complete.
  await expect(page.getByTestId('scan-queued')).toContainText('Saved on this device', { timeout: 45_000 });
  if (SHOTS) await page.screenshot({ path: `${SHOTS}/scan-queued.png` });
  const stored = await page.evaluate(() => new Promise<number>((resolve) => {
    const req = indexedDB.open('PlasticSurgeonDB');
    req.onsuccess = () => {
      const tx = req.result.transaction('scan_jobs', 'readonly').objectStore('scan_jobs').count();
      tx.onsuccess = () => resolve(tx.result);
    };
  }));
  expect(stored).toBe(1);
  expect(reads).toBeGreaterThan(0); // the read was tried and failed on the network
  expect(mirrored[0]).toMatchObject({ status: 'queued', hospital_number: 'TST/0001' });
  await page.getByRole('button', { name: 'Close' }).click();
  await expect(page.getByTestId('scans-tray')).toBeVisible();

  // The network comes back: read in the background, announced.
  networkGood = true;
  await page.evaluate(() => window.dispatchEvent(new Event('online')));
  await expect(page.getByTestId('scan-ready-toast')).toBeVisible({ timeout: 20_000 });
  if (SHOTS) await page.screenshot({ path: `${SHOTS}/scan-ready-toast.png` });
  expect(mirrored.at(-1)).toMatchObject({ status: 'ready', fields: { plan: 'Daily dressing' } });
  await expect(page.getByTestId('applied')).toHaveText(''); // nothing applied without confirmation

  await page.getByTestId('scans-tray').click();
  await expect(page.getByTestId('scans-tray-panel')).toContainText('Ready to confirm');
  if (SHOTS) await page.getByTestId('scans-tray-panel').screenshot({ path: `${SHOTS}/scan-tray.png` });
  await page.keyboard.press('Escape');
  await page.mouse.click(5, 300);

  // Back in the form: review and confirm.
  await page.getByRole('button', { name: 'Open scanner' }).click();
  await expect(page.getByTestId('earlier-scan')).toContainText('Ready to confirm');
  if (SHOTS) await page.screenshot({ path: `${SHOTS}/scan-earlier.png` });
  await page.getByRole('button', { name: 'Review and confirm' }).click();
  await page.getByRole('button', { name: /Apply to Form/ }).click();
  await expect(page.getByTestId('applied')).toContainText('Daily dressing');
  await expect.poll(() => mirrored.at(-1)?.status).toBe('applied');
  await expect(page.getByTestId('scans-tray')).toHaveCount(0);
});
