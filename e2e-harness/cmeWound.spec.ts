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
    for (let a = 0; a < 6; a++) {
      await page.goto(`/e2e-harness/cme-wound.html?a=${a}`);
      await page.waitForFunction(() => (window as unknown as { slideTitles?: string[] }).slideTitles);
      await page.waitForFunction(() => (window as unknown as { slideTitles?: string[] }).slideTitles);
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

test('a self-test slide turns over to show the answer and explanation', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 740 });
  await page.goto('/e2e-harness/cme-wound.html?a=2');
  await page.waitForFunction(() => (window as unknown as { slideTitles?: string[] }).slideTitles);
  const titles = await page.evaluate(() => (window as unknown as { slideTitles: string[] }).slideTitles);
  const first = titles.findIndex(t => /^Self-test 1 of/.test(t));
  expect(first).toBeGreaterThan(0);
  await page.goto(`/e2e-harness/cme-wound.html?a=2&s=${first}`);
  const card = page.getByTestId('mcq-card');
  await expect(card).toHaveAttribute('data-side', 'front');
  await expect(page.getByRole('button', { name: 'Show answer' })).toBeVisible();
  await page.getByRole('button', { name: 'Show answer' }).click();
  await expect(card).toHaveAttribute('data-side', 'back');
  // Wound Classifications, question 1: clean-contaminated is option B.
  await expect(page.getByTestId('mcq-answer')).toHaveText(/^B\. Clean-contaminated/);
  await expect(page.getByText('Explanation', { exact: true })).toBeVisible();
  if (shots) { await page.waitForTimeout(700); await page.screenshot({ path: `${shots}/flip-back-360.png` }); }
  // The next question opens on its front.
  await page.getByRole('button', { name: 'Next slide' }).click();
  await expect(page.getByTestId('mcq-card')).toHaveAttribute('data-side', 'front');
  await page.getByRole('button', { name: 'Back to the question' }).count();
});
