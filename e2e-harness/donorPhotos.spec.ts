/** Donor site Phase 4: same-body-site photos first, tick several, measured oldest first. Fictional patient. */
import { test, expect, type Page } from '@playwright/test';

async function serve(page: Page) {
  await page.goto('/e2e-harness/donor-photos.html');
  const b64 = await page.evaluate(() => {
    const c = document.createElement('canvas'); c.width = 40; c.height = 30;
    const g = c.getContext('2d')!; g.fillStyle = '#e8c4a8'; g.fillRect(0, 0, 40, 30);
    return c.toDataURL('image/jpeg', 0.9).split(',')[1];
  });
  const meta = (ref: string, captured: string, body: string | null, over: Record<string, unknown> = {}) => ({
    ref, kind: 'clinical', mime_type: 'image/jpeg', width: 40, height: 30, captured_at: captured, assessment_id: null, wound_id: null,
    patient_id: 7, remote_path: `/wound-images?ref=${ref}`, caption: null, taken_by_name: 'Dr Test House', body_site: body, ...over });
  const list = [
    meta('forearm-dec', '2026-12-20T09:00:00Z', 'Right forearm'),
    meta('thigh-nov', '2026-11-01T09:00:00Z', 'Left thigh'),
    meta('thigh-aug', '2026-08-15T09:00:00Z', 'Left thigh'),
    meta('thigh-done', '2026-09-10T09:00:00Z', 'Left thigh', { kind: 'original', wound_id: 9, assessment_id: 4 }),
  ];
  await page.route((u) => u.pathname.startsWith('/api/') && !u.pathname.startsWith('/api/_lib/'), async (route) => {
    const url = new URL(route.request().url());
    if (url.pathname === '/api/wound-images' && url.searchParams.get('ref')) {
      const ref = url.searchParams.get('ref')!;
      return route.fulfill({ json: { ...list.find((m) => m.ref === ref), data_base64: b64 } });
    }
    if (url.pathname === '/api/wound-images') return route.fulfill({ json: { images: list } });
    return route.fulfill({ json: {} });
  });
  await page.reload();
}

for (const width of [360, 1280]) {
  test(`build the history from the patient's photos (${width} px)`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await serve(page);
    const tiles = page.getByTestId('patient-photo');
    await expect(tiles).toHaveCount(4);
    // Thigh photos first (newest first among them), the forearm photo still shown after them.
    await expect(tiles.nth(0)).toContainText('Same body site');
    await expect(tiles.nth(3)).toContainText('Right forearm');
    await expect(tiles.nth(3)).not.toContainText('Same body site');
    // Already measured for this site: shown, not offered.
    const done = page.getByRole('button', { name: /Already measured/ });
    await expect(done).toBeDisabled();
    await expect(page.getByTestId('history-help')).toBeVisible();
    // Tick the November then the August photo; measured oldest first.
    await page.getByRole('button', { name: /Select: .*Nov 1, 2026/ }).click();
    await page.getByRole('button', { name: /Select: .*Aug 15, 2026/ }).click();
    await page.getByTestId('measure-selected').click();
    await expect(page.getByTestId('picked')).toHaveText(/thigh-aug 2026-08-15\s*thigh-nov 2026-11-01/);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(overflow).toBeLessThanOrEqual(0);
  });
}
