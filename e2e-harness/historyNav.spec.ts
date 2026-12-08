/** Back and Forward on every page, in the app header. */
import { test, expect, type Page } from '@playwright/test';

async function serve(page: Page) {
  await page.route((url) => url.pathname.startsWith('/api/') && !url.pathname.startsWith('/api/_lib/'),
    (route) => route.fulfill({ status: 200, contentType: 'application/json', body: '{}' }));
}

// The harness page is served at /e2e-harness/history-nav.html; the router
// then moves to app paths with pushState, as the real app does.
async function open(page: Page) {
  await serve(page);
  await page.goto('/e2e-harness/history-nav.html');
  await expect(page.getByTestId('page')).toHaveText('Other');
}

test('Back and Forward follow the pages visited', async ({ page }) => {
  await open(page);
  const back = page.getByTestId('nav-back');
  const fwd = page.getByTestId('nav-forward');

  // Opened straight onto a page: Back leads to the Dashboard, not out of the app.
  await expect(back).toBeEnabled();
  await expect(back).toHaveAttribute('aria-label', 'Back to Dashboard');
  await expect(fwd).toBeDisabled();
  await back.click();
  await expect(page.getByTestId('page')).toHaveText('Dashboard');

  await page.getByRole('link', { name: 'Open /patients' }).click();
  await page.getByRole('link', { name: 'Open /patients/7' }).click();
  await expect(page.getByTestId('page')).toHaveText('Patient 7');
  await expect(back).toHaveAttribute('aria-label', 'Back');
  await expect(fwd).toBeDisabled();

  await back.click();
  await expect(page.getByTestId('page')).toHaveText('Patients');
  await expect(fwd).toBeEnabled();
  await back.click();
  await expect(page.getByTestId('page')).toHaveText('Dashboard');

  await fwd.click();
  await expect(page.getByTestId('page')).toHaveText('Patients');
  await fwd.click();
  await expect(page.getByTestId('page')).toHaveText('Patient 7');
  await expect(fwd).toBeDisabled();

  // Going somewhere new cuts off what was ahead, as in a browser.
  await back.click();
  await back.click();
  await expect(page.getByTestId('page')).toHaveText('Dashboard');
  await page.getByRole('link', { name: 'Open /patients' }).click();
  await expect(fwd).toBeDisabled();

  // The browser's own back button keeps them in step.
  await page.goBack();
  await expect(page.getByTestId('page')).toHaveText('Dashboard');
  await expect(fwd).toBeEnabled();
});

test('on a phone the buttons are icons, both in the header', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 740 });
  await open(page);
  await expect(page.getByTestId('nav-back')).toBeVisible();
  await expect(page.getByTestId('nav-forward')).toBeVisible();
  await expect(page.getByTestId('nav-back').getByText('Back')).toBeHidden();
  // Everything in the header still fits on one row.
  const header = await page.locator('header').boundingBox();
  expect(header!.height).toBeLessThanOrEqual(64);
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
  expect(overflow).toBe(false);
  // The short title would wrap letter by letter beside the buttons: the logo alone shows.
  await expect(page.getByText('PS Assistant')).toBeHidden();
  if (process.env.SHOTS) await page.screenshot({ path: `${process.env.SHOTS}/nav-phone.png`, clip: { x: 0, y: 0, width: 375, height: 120 } });
});

test('on a wide screen they are labelled', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await open(page);
  await page.getByTestId('nav-back').click();
  await page.getByRole('link', { name: 'Open /patients' }).click();
  await page.getByTestId('nav-back').click();
  await expect(page.getByTestId('nav-back')).toContainText('Back');
  await expect(page.getByTestId('nav-forward')).toContainText('Forward');
  if (process.env.SHOTS) await page.screenshot({ path: `${process.env.SHOTS}/nav-wide.png`, clip: { x: 0, y: 0, width: 1280, height: 120 } });
});
