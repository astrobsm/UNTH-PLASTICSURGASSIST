/**
 * Trace the margin, in a real browser at desktop and phone width, against the
 * worked example: 200 px line = 2 cm → 100 px/cm; 200×200 px wound → 4 cm²,
 * 8 cm; two 50×50 slough + one 100×100 granulation; remainder "mostly
 * granulation" → granulation 87.5 %, slough 12.5 %.
 */
import { test, expect, type Page } from '@playwright/test';

const W = 1200, H = 900;

async function toScreen(page: Page, x: number, y: number) {
  const r = await page.getByTestId('margin-tracer-canvas').boundingBox();
  if (!r) throw new Error('no canvas');
  const fit = Math.min(r.width / W, r.height / H);
  const ox = (r.width - W * fit) / 2, oy = (r.height - H * fit) / 2;
  return { x: r.x + ox + x * fit, y: r.y + oy + y * fit };
}

async function tap(page: Page, x: number, y: number, touch: boolean) {
  const p = await toScreen(page, x, y);
  if (touch) await page.touchscreen.tap(p.x, p.y);
  else await page.mouse.click(p.x, p.y);
}

async function square(page: Page, x: number, y: number, s: number, touch: boolean) {
  for (const [px, py] of [[x, y], [x + s, y], [x + s, y + s], [x, y + s]]) await tap(page, px, py, touch);
  await page.getByRole('button', { name: 'Close shape' }).click();
}

for (const device of [
  { name: 'desktop', viewport: { width: 1280, height: 800 }, touch: false },
  { name: 'phone', viewport: { width: 390, height: 844 }, touch: true },
]) {
  test.describe(device.name, () => {
    test.use({ viewport: device.viewport, hasTouch: device.touch, isMobile: device.touch });

    test('worked example end to end', async ({ page }) => {
      await page.goto('/e2e-harness/margin-tracer.html');
      await expect(page.getByTestId('margin-tracer-canvas')).toBeVisible();

      // Scale: two taps, then the length popup.
      await expect(page.getByText('Tap one end of the reference marker.')).toBeVisible();
      await tap(page, 100, 100, device.touch);
      await expect(page.getByText('Now tap the other end.')).toBeVisible();
      await tap(page, 300, 100, device.touch);
      const len = page.getByLabel('Length of this line in cm');
      await expect(len).toBeVisible();
      await len.fill('2,0');                        // comma decimal accepted
      await page.getByRole('button', { name: 'Set scale' }).click();
      await expect(page.getByText(/Scale 100\.0 px\/cm \(two-point line, 2 cm\)/)).toBeVisible();
      await page.getByRole('button', { name: 'Continue to the wound' }).click();

      // Wound margin by click points.
      await page.getByRole('button', { name: 'Click points' }).click();
      await square(page, 500, 400, 200, device.touch);

      // Patches in any order, labelled after closing.
      await square(page, 550, 480, 100, device.touch);
      if (process.env.SHOTS) await page.screenshot({ path: `${process.env.SHOTS}/label-${device.name}.png` });
      await page.getByRole('button', { name: 'Granulation', exact: true }).click();
      await square(page, 510, 410, 50, device.touch);
      await page.getByRole('button', { name: 'Slough', exact: true }).click();
      await square(page, 640, 410, 50, device.touch);
      await page.getByRole('button', { name: 'Slough', exact: true }).click();

      const totals = page.getByTestId('trace-totals');
      await expect(totals).toContainText('Untraced');
      await expect(totals).toContainText('(62.5%)');

      await page.getByRole('button', { name: 'Continue to the remainder' }).click();
      await page.getByRole('button', { name: 'Mostly granulation' }).click();
      await page.getByRole('button', { name: 'Review the result' }).click();
      const table = page.getByTestId('trace-review-table');
      await expect(table).toContainText('87.5');
      await expect(table).toContainText('12.5');
      if (process.env.SHOTS) await page.screenshot({ path: `${process.env.SHOTS}/review-${device.name}.png` });
      await page.getByRole('button', { name: 'Done' }).click();

      const out: any = await page.waitForFunction(() => (window as any).__traceOut).then(h => h.jsonValue());
      expect(out.pixelsPerCm).toBeCloseTo(100, 0);
      expect(out.areaCm2).toBeCloseTo(4, 1);
      expect(out.perimeterCm).toBeCloseTo(8, 1);
      expect(out.granulation).toBeCloseTo(87.5, 0);
      expect(out.slough).toBeCloseTo(12.5, 0);
      expect(out.granulation + out.slough + out.necrotic + out.epithelial).toBeCloseTo(100, 5);
      expect(out.patches).toBe(3);
      expect(out.overlay).toBe(true);
      expect(out.overlayWidth).toBe(1200);
    });

    test('exposed bone and a foreign body are traced; the remainder offers the four bed tissues', async ({ page }) => {
      await page.goto('/e2e-harness/margin-tracer.html');
      await tap(page, 100, 100, device.touch);
      await tap(page, 300, 100, device.touch);
      await page.getByLabel('Length of this line in cm').fill('2');
      await page.getByRole('button', { name: 'Set scale' }).click();
      await page.getByRole('button', { name: 'Continue to the wound' }).click();
      await page.getByRole('button', { name: 'Click points' }).click();
      await square(page, 500, 400, 200, device.touch);

      // 100x100 bone (25 %), 50x50 foreign body (6.25 %).
      await square(page, 550, 480, 100, device.touch);
      await expect(page.getByRole('button', { name: 'Exposed bone', exact: true })).toBeVisible();
      await page.getByRole('button', { name: 'Exposed bone', exact: true }).click();
      await square(page, 510, 410, 50, device.touch);
      await page.getByRole('button', { name: 'Foreign body', exact: true }).click();

      await page.getByRole('button', { name: 'Continue to the remainder' }).click();
      const choices = page.getByRole('button', { name: /^Mostly / });
      await expect(choices).toHaveText([
        'Mostly granulation', 'Mostly slough', 'Mostly eschar / necrotic', 'Mostly epithelialised',
      ]);
      await page.getByRole('button', { name: 'Mostly eschar / necrotic' }).click();
      await page.getByRole('button', { name: 'Review the result' }).click();
      const table = page.getByTestId('trace-review-table');
      await expect(table).toContainText('Exposed bone');
      await expect(table).toContainText('Foreign body');
      if (process.env.SHOTS) await page.screenshot({ path: `${process.env.SHOTS}/findings-${device.name}.png` });
      await page.getByRole('button', { name: 'Done' }).click();

      const out: any = await page.waitForFunction(() => (window as any).__traceOut).then(h => h.jsonValue());
      expect(out.bone).toBeCloseTo(25, 0);
      expect(out.foreignBody).toBeCloseTo(6.25, 0);
      expect(out.necrotic).toBeCloseTo(68.75, 0);
      expect(out.granulation).toBe(0);
    });

    test('freehand is the default and the drawing method is remembered', async ({ page }) => {
      await page.goto('/e2e-harness/margin-tracer.html');
      await tap(page, 100, 100, device.touch);
      await tap(page, 300, 100, device.touch);
      await page.getByLabel('Length of this line in cm').fill('2');
      await page.getByRole('button', { name: 'Set scale' }).click();
      await page.getByRole('button', { name: 'Continue to the wound' }).click();
      await expect(page.getByRole('button', { name: 'Freehand' })).toHaveAttribute('aria-pressed', 'true');
      await page.getByRole('button', { name: 'Click points' }).click();
      await page.reload();
      await tap(page, 100, 100, device.touch);
      await tap(page, 300, 100, device.touch);
      await page.getByLabel('Length of this line in cm').fill('2');
      await page.getByRole('button', { name: 'Set scale' }).click();
      await page.getByRole('button', { name: 'Continue to the wound' }).click();
      await expect(page.getByRole('button', { name: 'Click points' })).toHaveAttribute('aria-pressed', 'true');
    });
  });
}
