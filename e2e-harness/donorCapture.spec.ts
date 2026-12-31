/** Donor site Phase 4: the capture flow offers three equal choices and Build the history. */
import { test, expect } from '@playwright/test';

for (const width of [360, 1280]) {
  test(`three equal photo choices (${width} px)`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.route((u) => u.pathname.startsWith('/api/') && !u.pathname.startsWith('/api/_lib/'),
      (r) => r.fulfill({ json: { images: [] } }));
    await page.goto('/e2e-harness/donor-capture.html');
    const take = page.getByTestId('choice-take');
    const upload = page.getByTestId('choice-upload');
    const mine = page.getByTestId('choice-patient-photo');
    await expect(take).toBeVisible();
    await expect(upload).toBeVisible();
    await expect(mine).toBeVisible();
    await expect(page.getByTestId('choice-build-history')).toBeVisible();
    const [a, b, c] = [await take.boundingBox(), await upload.boundingBox(), await mine.boundingBox()];
    // Equal: same width (stacked on a phone, side by side on a desktop).
    expect(Math.abs(a!.width - b!.width)).toBeLessThan(2);
    expect(Math.abs(a!.width - c!.width)).toBeLessThan(2);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(overflow).toBeLessThanOrEqual(0);
  });
}
