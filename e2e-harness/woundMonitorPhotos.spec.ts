/**
 * Wound Monitor → New assessment → "Use one of the patient's photos": pick a
 * clinical photo already on the record (fictional patient), trace it, save.
 * The assessment is dated when the photo was taken, not now; a photo already
 * measured for this wound cannot be picked. Synthetic photograph of known
 * geometry: 200 px scale line = 2 cm, 200×200 px wound = 4 cm².
 */
import { test, expect, type Page } from '@playwright/test';

const W = 1200, H = 900;
const TAKEN = '2026-12-15T09:30:00.000Z';

async function photoBase64(page: Page): Promise<string> {
  return page.evaluate(([w, h]) => {
    const c = document.createElement('canvas'); c.width = w; c.height = h;
    const g = c.getContext('2d')!;
    g.fillStyle = '#e8c4a8'; g.fillRect(0, 0, w, h);
    g.strokeStyle = '#000'; g.lineWidth = 4; g.beginPath(); g.moveTo(100, 100); g.lineTo(300, 100); g.stroke();
    g.fillStyle = '#b91c1c'; g.fillRect(500, 400, 200, 200);
    return c.toDataURL('image/jpeg', 0.9).split(',')[1];
  }, [W, H]);
}
async function tap(page: Page, x: number, y: number) {
  const r = await page.getByTestId('margin-tracer-canvas').boundingBox();
  if (!r) throw new Error('no canvas');
  const fit = Math.min(r.width / W, r.height / H);
  await page.mouse.click(r.x + (r.width - W * fit) / 2 + x * fit, r.y + (r.height - H * fit) / 2 + y * fit);
}

for (const [w, h] of [[1280, 900], [360, 740]] as const) {
  test(`measure one of the patient's existing photos (${w} px)`, async ({ page }) => {
    test.setTimeout(120_000);
    await page.setViewportSize({ width: w, height: h });
    await page.goto('/e2e-harness/wound-monitor-photos.html'); // same origin first, so the canvas can draw
    const b64 = await photoBase64(page);
    const posts: { url: string; body: any }[] = [];
    const meta = (ref: string, over: Record<string, unknown> = {}) => ({ ref, kind: 'clinical', mime_type: 'image/jpeg', width: W, height: H, captured_at: TAKEN,
      assessment_id: null, wound_id: null, patient_id: 7, remote_path: `/wound-images?ref=${ref}`, caption: null, taken_by_name: 'Dr Test House', ...over });
    await page.route((u) => u.pathname.startsWith('/api/') && !u.pathname.startsWith('/api/_lib/'), async (route) => {
      const req = route.request(); const url = new URL(req.url());
      if (req.method() !== 'GET') { posts.push({ url: req.url(), body: req.postDataJSON?.() ?? null }); return route.fulfill({ json: { id: 501, success: true } }); }
      if (url.pathname === '/api/wound-images' && url.searchParams.get('ref')) {
        const ref = url.searchParams.get('ref')!;
        return route.fulfill({ json: { ...meta(ref, ref === 'already-used' ? { kind: 'original', wound_id: null } : {}), data_base64: b64 } });
      }
      if (url.pathname === '/api/wound-images' && url.searchParams.get('patient_id') === '7') {
        return route.fulfill({ json: { images: [
          meta('clinic-sacrum', { caption: 'Leg ulcer on admission' }),
          meta('already-used', { kind: 'original', captured_at: '2026-12-10T08:00:00.000Z' }),
          meta('an-overlay', { kind: 'overlay' }),
        ] } });
      }
      return route.fulfill({ json: {} });
    });
    await page.reload();

    await page.getByTestId('use-patient-photo').click();
    await expect(page.getByTestId('patient-photo')).toHaveCount(2); // the overlay is not offered
    const [clin, used] = await page.getByTestId('patient-photo').all();
    await expect(clin).toContainText('Clinical photo');
    await expect(clin).toContainText('Leg ulcer on admission');
    await expect(used).toBeDisabled();
    await expect(used).toContainText('Already measured for this wound');
    if (process.env.BRIEFING_SHOTS) await page.screenshot({ path: `${process.env.BRIEFING_SHOTS}/wound-photos-${w}.png` });
    const vw = page.viewportSize()!.width;
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(vw);

    await clin.click();
    await expect(page.getByTestId('chosen-photo-note')).toContainText('the assessment keeps that date');
    // The tracer opens on the chosen photograph.
    await expect(page.getByTestId('margin-tracer-canvas')).toBeVisible({ timeout: 60_000 });
    await tap(page, 100, 100); await tap(page, 300, 100);
    await page.getByLabel('Length of this line in cm').fill('2');
    await page.getByRole('button', { name: 'Set scale' }).click();
    await page.getByRole('button', { name: 'Continue to the wound' }).click();
    await page.getByRole('button', { name: 'Click points' }).click();
    for (const [x, y] of [[500, 400], [700, 400], [700, 600], [500, 600]]) await tap(page, x, y);
    await page.getByRole('button', { name: 'Close shape' }).click();
    await page.getByRole('button', { name: 'Continue to the remainder' }).click();
    await page.getByRole('button', { name: 'Mostly granulation' }).click();
    await page.getByRole('button', { name: 'Review the result' }).click();
    await page.getByRole('dialog', { name: 'Trace the margin' }).getByRole('button', { name: 'Done', exact: true }).click();

    await page.getByRole('button', { name: /Save assessment/ }).click();
    await expect.poll(() => page.evaluate(() => document.body.dataset.saved), { timeout: 20_000 }).toBe('1');
    const sent = JSON.stringify(posts.map((p) => p.body));
    expect(sent).toContain(`"assessed_at":"${TAKEN}"`);
    expect(sent).toMatch(/"area_cm2":4\b/);
  });
}
