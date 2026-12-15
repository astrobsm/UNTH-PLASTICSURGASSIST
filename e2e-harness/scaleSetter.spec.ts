/**
 * The graft and donor site scale: drag along the ruler, pick or type its
 * length, and the scale handed back is the line's pixels over that length.
 */
import { test, expect } from '@playwright/test';

for (const device of [
  { name: 'desktop', viewport: { width: 1280, height: 800 } },
  { name: 'phone', viewport: { width: 390, height: 844 } },
]) {
  test(`set the scale against a ruler (${device.name})`, async ({ page }) => {
    await page.setViewportSize(device.viewport);
    await page.goto('/e2e-harness/scale-setter.html');
    await expect(page.getByRole('heading', { name: 'Set the scale' })).toBeVisible();
    // No tracing tools in this mode: only the scale.
    await expect(page.getByText('Whole site')).toHaveCount(0);
    const use = page.getByRole('button', { name: 'Use this scale' });
    await expect(use).toBeDisabled();

    const box = (await page.locator('canvas').boundingBox())!;
    const y = box.y + box.height * 0.6;
    await page.mouse.move(box.x + box.width * 0.2, y);
    await page.mouse.down();
    await page.mouse.move(box.x + box.width * 0.5, y, { steps: 8 });
    await page.mouse.move(box.x + box.width * 0.8, y, { steps: 8 });
    await page.mouse.up();

    const linePx = Number((await page.getByTestId('cal-line-px').innerText()).match(/(\d+)/)![1]);
    expect(linePx).toBeGreaterThan(100);

    await page.getByRole('button', { name: 'Printed marker 10 cm' }).click();
    await expect(page.getByLabel('Marker length in centimetres')).toHaveValue('10');
    await page.getByLabel('Marker length in centimetres').fill('7,5');      // comma decimal accepted
    if (process.env.SHOTS) await page.screenshot({ path: `${process.env.SHOTS}/scale-${device.name}.png` });
    await use.click();

    const out: any = await page.waitForFunction(() => (window as any).__scaleOut).then(h => h.jsonValue());
    expect(out.cm).toBe(7.5);
    expect(out.s).toBeCloseTo(linePx / 7.5, 0);
  });
}
