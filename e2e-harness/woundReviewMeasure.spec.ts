/**
 * Wound care review → Measurements: measure from a photograph with the Wound
 * Monitor's tracer. Synthetic photograph of known geometry (as in
 * marginTracer.spec): 200 px scale line = 2 cm; 200×200 px wound = 2 × 2 cm,
 * 4 cm²; two 50×50 slough + one 100×100 granulation, remainder granulation →
 * granulation 87.5 %, slough 12.5 %.
 */
import { test, expect, type Page } from '@playwright/test';

const W = 1200, H = 900;

async function photo(page: Page): Promise<Buffer> {
  const dataUrl = await page.evaluate(([w, h]) => {
    const c = document.createElement('canvas'); c.width = w; c.height = h;
    const g = c.getContext('2d')!;
    g.fillStyle = '#e8c4a8'; g.fillRect(0, 0, w, h);
    g.strokeStyle = '#000'; g.lineWidth = 4; g.beginPath(); g.moveTo(100, 100); g.lineTo(300, 100); g.stroke();
    g.fillStyle = '#b91c1c'; g.fillRect(500, 400, 200, 200);
    g.fillStyle = '#eab308'; g.fillRect(510, 410, 50, 50); g.fillRect(640, 410, 50, 50);
    g.fillStyle = '#7f1d1d'; g.fillRect(550, 480, 100, 100);
    return c.toDataURL('image/png');
  }, [W, H]);
  return Buffer.from(dataUrl.split(',')[1], 'base64');
}

async function tap(page: Page, x: number, y: number) {
  const r = await page.getByTestId('margin-tracer-canvas').boundingBox();
  if (!r) throw new Error('no canvas');
  const fit = Math.min(r.width / W, r.height / H);
  await page.mouse.click(r.x + (r.width - W * fit) / 2 + x * fit, r.y + (r.height - H * fit) / 2 + y * fit);
}
async function square(page: Page, x: number, y: number, s: number) {
  for (const [px, py] of [[x, y], [x + s, y], [x + s, y + s], [x, y + s]]) await tap(page, px, py);
  await page.getByRole('button', { name: 'Close shape' }).click();
}

test('measure the wound from a photograph with the Wound Monitor tracer', async ({ page }) => {
  test.setTimeout(120_000);
  await page.route((u) => u.pathname.startsWith('/api/') && !u.pathname.startsWith('/api/_lib/'), (r) => r.fulfill({ json: {} }));
  await page.goto('/e2e-harness/clinical-review.html?pid=7');
  await page.getByText(/Wound care review/).first().click();

  const panel = page.getByTestId('wound-photo-measure');
  await panel.scrollIntoViewIfNeeded();
  if (process.env.SHOTS) await page.screenshot({ path: `${process.env.SHOTS}/wound-review-measure-button.png` });
  await panel.getByRole('button', { name: 'Measure from a photograph' }).click();
  // Where the photograph is taken (saved with it), and the patient's own photographs as an alternative.
  await expect(panel.getByTestId('photo-location-fields')).toBeVisible();
  await panel.getByLabel('Body site of the photograph').fill('Left heel');
  await panel.getByLabel('Where the photograph is taken').fill('Ward 6A');
  await expect(panel.getByTestId('choose-patient-photo')).toBeVisible();
  await panel.getByTestId('choose-patient-photo').click();
  await expect(page.getByRole('dialog', { name: "The patient's photographs" })).toBeVisible();
  if (process.env.SHOTS) await page.screenshot({ path: `${process.env.SHOTS}/wound-review-photo-picker.png` });
  await page.getByRole('button', { name: 'Close the photographs' }).click();
  await panel.locator('input[type="file"]:not([capture])').setInputFiles({ name: 'wound.png', mimeType: 'image/png', buffer: await photo(page) });
  // The tracer opens on the photograph as soon as it is loaded.
  await expect(page.getByTestId('margin-tracer-canvas')).toBeVisible({ timeout: 60_000 });

  await tap(page, 100, 100);
  await tap(page, 300, 100);
  await page.getByLabel('Length of this line in cm').fill('2');
  await page.getByRole('button', { name: 'Set scale' }).click();
  await page.getByRole('button', { name: 'Continue to the wound' }).click();
  await page.getByRole('button', { name: 'Click points' }).click();
  await square(page, 500, 400, 200);
  await square(page, 550, 480, 100);
  await page.getByRole('button', { name: 'Granulation', exact: true }).click();
  await square(page, 510, 410, 50);
  await page.getByRole('button', { name: 'Slough', exact: true }).click();
  await square(page, 640, 410, 50);
  await page.getByRole('button', { name: 'Slough', exact: true }).click();
  await page.getByRole('button', { name: 'Continue to the remainder' }).click();
  await page.getByRole('button', { name: 'Mostly granulation' }).click();
  await page.getByRole('button', { name: 'Review the result' }).click();
  await page.getByRole('dialog', { name: 'Trace the margin' }).getByRole('button', { name: 'Done', exact: true }).click();

  // Filled in for the clinician to check.
  await expect(page.getByTestId('wound-trace-summary')).toContainText('area 4 cm²', { timeout: 15_000 });
  const fields = page.getByTestId('review-fields');
  const num = (label: string) => fields.getByRole('spinbutton', { name: new RegExp(`^${label.replace(/[()]/g, '.')} (cm|%)`) }).first();
  // As in the Wound Monitor: length is the longest dimension (the square's
  // diagonal, 2.83 cm) and width the extent at right angles to it (the other
  // diagonal, also 2.83 cm). The area is exact.
  await expect(num('Length')).toHaveValue('2.8');
  await expect(num('Width')).toHaveValue('2.8');
  await expect(num('Area (traced)')).toHaveValue('4');
  await expect(num('Depth')).toHaveValue('');
  await expect(num('Granulation')).toHaveValue('87.5');
  await expect(num('Slough')).toHaveValue('12.5');
  await expect(page.getByText(/4 cm² · Baseline/).first()).toBeVisible(); // area score uses the traced area
  await page.getByTestId('wound-trace-summary').scrollIntoViewIfNeeded();
  if (process.env.SHOTS) await page.screenshot({ path: `${process.env.SHOTS}/wound-review-measured.png` });
});
