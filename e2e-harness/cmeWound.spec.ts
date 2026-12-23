import { test, expect } from '@playwright/test';

/**
 * Every slide of the five wound care articles renders, and nothing pushes the
 * page wider than the phone (tables scroll inside their own box).
 * CME_SHOTS=<dir> saves a screenshot of each table slide.
 */
const shots = process.env.CME_SHOTS;

for (const width of [1280, 360]) {
  test(`wound care CME slides render (${width} px)`, async ({ page }) => {
    test.setTimeout(180_000);
    await page.setViewportSize({ width, height: width > 400 ? 800 : 740 });
    for (let a = 0; a < 5; a++) {
      await page.goto(`/e2e-harness/cme-wound.html?a=${a}`);
      const titles = await page.evaluate(() => (window as unknown as { slideTitles: string[] }).slideTitles);
      expect(titles.length).toBeGreaterThan(8);
      for (let s = 0; s < titles.length; s++) {
        const slide = page.getByRole('region', { name: new RegExp(`^Slide ${s + 1} of ${titles.length}:`) });
        await expect(slide).toBeVisible();
        expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1)).toBe(true);
        if (shots && (await slide.locator('table').count())) {
          await page.screenshot({ path: `${shots}/a${a}-s${s}-${width}.png` });
        }
        if (s < titles.length - 1) await page.getByRole('button', { name: 'Next slide' }).click();
      }
    }
  });
}
