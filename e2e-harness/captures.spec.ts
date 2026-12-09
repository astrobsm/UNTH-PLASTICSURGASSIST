/** Wound, graft and scar assessments: kept on the device, sent step by step when the network returns. */
import { test, expect } from '@playwright/test';

const SHOTS = process.env.SHOTS;

test('a scar assessment with its side view waits on the device and completes when the network returns', async ({ page }) => {
  let networkGood = false;
  const hits: string[] = [];
  await page.route((u) => u.pathname.startsWith('/api/') && !u.pathname.startsWith('/api/_lib/'), async (route) => {
    const req = route.request();
    const url = new URL(req.url());
    const key = `${req.method()} ${url.pathname}${url.search}`;
    if (!networkGood) { hits.push(`x ${key}`); return route.abort('internetdisconnected'); }
    hits.push(key);
    if (url.pathname === '/api/wounds') return route.fulfill({ json: { assessment: { id: 501 } } });
    if (url.pathname === '/api/scars/assessment') return route.fulfill({ json: { assessment: { id: 77 } } });
    return route.fulfill({ json: { ok: true } });
  });
  await page.goto('/e2e-harness/captures.html');

  await page.getByRole('button', { name: 'Save scar assessment' }).click();
  await expect(page.getByText('Saved on this device').first()).toBeVisible({ timeout: 20_000 });
  const banner = page.getByTestId('pending-captures');
  await expect(banner).toContainText('1 assessment is saved on this device');
  await expect(banner).toContainText('Waiting to send the assessment');
  if (SHOTS) await page.screenshot({ path: `${SHOTS}/capture-pending.png` });
  expect(hits.some((h) => h.includes('/api/wounds'))).toBe(true); // tried, failed on the network

  networkGood = true;
  await page.evaluate(() => window.dispatchEvent(new Event('online')));
  await expect(page.getByText('saved to the server')).toBeVisible({ timeout: 20_000 });
  await expect(banner).toHaveCount(0);
  await expect(page.getByTestId('refreshed')).toHaveText('1');
  if (SHOTS) await page.screenshot({ path: `${SHOTS}/capture-sent.png` });

  const ok = hits.filter((h) => !h.startsWith('x ') && !h.includes('wound-images') && !h.includes('/api/scan'));
  expect(ok).toEqual(['POST /api/wounds?action=assess', 'POST /api/scars/assessment', 'PUT /api/scars/elevation']);

  // The photographs are linked to the saved assessment on the device.
  const linked = await page.evaluate(() => new Promise<number[]>((resolve) => {
    const r = indexedDB.open('PlasticSurgeonDB');
    r.onsuccess = () => {
      const q = r.result.transaction('wound_images', 'readonly').objectStore('wound_images').getAll();
      q.onsuccess = () => resolve(q.result.map((x: any) => x.assessment_id));
    };
  }));
  expect(linked).toEqual([501, 501]);
});
