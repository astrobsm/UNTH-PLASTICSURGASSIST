/** Stage 2 scan hosts: several pages, and transfusion charts. */
import { test, expect, type Page } from '@playwright/test';

const PNG = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8/x8AAwMCAO+ip1sAAAAASUVORK5CYII=', 'base64');

async function mockApi(page: Page, reader: () => Promise<{ ok: boolean; text?: string }>) {
  await page.route((u) => u.pathname.startsWith('/api/') && !u.pathname.startsWith('/api/_lib/'), async (route) => {
    const path = new URL(route.request().url()).pathname;
    if (path === '/api/ocr/scan') {
      const r = await reader();
      return r.ok ? route.fulfill({ json: { success: true, raw_text: r.text, confidence: 0.9 } }) : route.abort('timedout');
    }
    return route.fulfill({ json: {} });
  });
}

test('several pages: the network drops after page 1; page 2 is read later and the note filled from both', async ({ page }) => {
  let calls = 0;
  let networkGood = true;
  await mockApi(page, async () => {
    calls += 1;
    if (calls === 1) return { ok: true, text: 'Seen on ward round. Wound clean.' };
    return networkGood ? { ok: true, text: 'Plan: continue dressings.' } : { ok: false };
  });
  await page.goto('/e2e-harness/stage2-scans.html?view=multipage');
  await page.locator('input[type="file"][accept*="pdf"]').setInputFiles([
    { name: 'p1.png', mimeType: 'image/png', buffer: PNG },
    { name: 'p2.png', mimeType: 'image/png', buffer: PNG },
  ]);
  networkGood = false;
  await page.getByRole('button', { name: /OCR 2 pages/ }).click();
  await expect(page.getByTestId('ready-scans-encounter_note')).toContainText('waiting for the network', { timeout: 45_000 });
  await expect(page.getByTestId('note')).toHaveText('');

  networkGood = true;
  await page.evaluate(() => window.dispatchEvent(new Event('online')));
  await expect(page.getByTestId('ready-scans-encounter_note')).toContainText('ready to confirm', { timeout: 20_000 });
  await page.getByTestId('ready-scans-encounter_note').getByRole('button', { name: /Review/ }).click({ timeout: 20_000 });
  await expect(page.getByTestId('note')).toHaveText('--- Page 1 ---\nSeen on ward round. Wound clean.\n\n--- Page 2 ---\nPlan: continue dressings.');
  expect(calls).toBe(3); // page 1 once, page 2 twice — page 1 was not read again
  await expect(page.getByTestId('ready-scans-encounter_note')).toHaveCount(0);
});

test('transfusion chart: saved and read for real (no invented observations), then confirmed', async ({ page }) => {
  await mockApi(page, async () => ({ ok: true, text: 'Pre: T 36.9 P 92 BP 110/70' }));
  await page.goto('/e2e-harness/stage2-scans.html?view=transfusion');
  await page.locator('input[type="file"][accept="image/*,application/pdf"]').setInputFiles({ name: 'chart.png', mimeType: 'image/png', buffer: PNG });
  const row = page.getByTestId('transfusion-chart');
  await expect(row).toContainText('Ready to confirm', { timeout: 45_000 });
  await row.getByRole('button', { name: 'View' }).click();
  const viewer = page.getByTestId('scan-viewer');
  await viewer.getByText(/text/i).first().click().catch(() => {});
  await expect(page.getByText('Pre: T 36.9 P 92 BP 110/70')).toBeVisible();
  await expect(page.getByText(/Transfusion completed successfully|\[Extracted Name\]/)).toHaveCount(0);
  if (process.env.SHOTS) await page.screenshot({ path: `${process.env.SHOTS}/transfusion-chart-viewer.png` });
  await page.getByRole('button', { name: /The text matches the chart/ }).click();
  await expect(row).toContainText('Confirmed');
});
