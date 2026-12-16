/** A clinic photo opens straight into the tracer at the scale step, without asking for a photo again. */
import { test, expect } from '@playwright/test';

test('clinic photo opens straight into the tracer', async ({ page }) => {
  await page.route((u) => u.pathname.startsWith('/api/'), (r) => r.fulfill({ json: {} }));
  await page.goto('/e2e-harness/trace-capture-initial.html');
  const tracer = page.getByRole('dialog', { name: 'Trace the margin' });
  await expect(tracer).toBeVisible({ timeout: 30_000 });
  await expect(tracer.getByText('Tap one end of the reference marker.')).toBeVisible();
  await expect(page.getByTestId('margin-tracer-canvas')).toBeVisible();
});
