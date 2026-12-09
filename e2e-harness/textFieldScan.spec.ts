/** Text fields with a Scan button: saved on the device, read when the network allows, offered back in the same field. */
import { test, expect } from '@playwright/test';

const SHOTS = process.env.SHOTS;
const PNG = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8/x8AAwMCAO+ip1sAAAAASUVORK5CYII=', 'base64');

test('a scan in a text field waits for the network and is offered back in that field only', async ({ page }) => {
  let networkGood = false;
  let reads = 0;
  await page.route((u) => u.pathname.startsWith('/api/') && !u.pathname.startsWith('/api/_lib/'), async (route) => {
    const path = new URL(route.request().url()).pathname;
    if (path === '/api/ocr/scan') {
      reads += 1;
      return networkGood ? route.fulfill({ json: { success: true, raw_text: 'Flexor tendon intact. Digital nerve divided.', confidence: 0.93 } }) : route.abort('timedout');
    }
    return route.fulfill({ json: {} });
  });
  await page.goto('/e2e-harness/text-field-scan.html');

  const findings = page.getByTestId('findings');
  await findings.locator('input[type="file"]:not([capture])').setInputFiles({ name: 'note.png', mimeType: 'image/png', buffer: PNG });
  await expect(page.getByText('Saved on this device').first()).toBeVisible({ timeout: 45_000 });
  expect(reads).toBeGreaterThan(0);
  await expect(findings.locator('textarea')).toHaveValue('');
  await expect(findings.getByTestId(/ready-scans-/)).toContainText('waiting for the network');
  await expect(page.getByTestId('other').getByTestId(/ready-scans-/)).toHaveCount(0);
  if (SHOTS) await page.screenshot({ path: `${SHOTS}/textfield-scan-waiting.png` });

  networkGood = true;
  await page.evaluate(() => window.dispatchEvent(new Event('online')));
  await expect(findings.getByTestId(/ready-scans-/)).toContainText('ready to confirm', { timeout: 20_000 });
  await findings.getByRole('button', { name: /^Review/ }).click();
  await expect(findings.locator('textarea')).toHaveValue(/Digital nerve divided/);
  await expect(findings.getByTestId(/ready-scans-/)).toHaveCount(0);
  await expect(page.getByTestId('other').locator('textarea')).toHaveValue('');
  if (SHOTS) await page.screenshot({ path: `${SHOTS}/textfield-scan-applied.png` });

  // Online: the dictation field reads at once and fills.
  const history = page.getByTestId('history');
  await history.locator('input[type="file"]:not([capture])').setInputFiles({ name: 'h.png', mimeType: 'image/png', buffer: PNG });
  await expect(history.locator('textarea')).toHaveValue(/Flexor tendon intact/, { timeout: 30_000 });
});
