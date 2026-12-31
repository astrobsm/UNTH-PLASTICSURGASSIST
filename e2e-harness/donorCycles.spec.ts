/** Donor site Phase 3: closed spells and lettered events on the curve, the review schedule, at 360 px and desktop. */
import { test, expect, type Page } from '@playwright/test';

async function open(page: Page) {
  await page.route((url) => url.pathname.startsWith('/api/') && !url.pathname.startsWith('/api/_lib/'),
    (route) => route.fulfill({ status: 200, contentType: 'application/json', body: '{}' }));
  await page.goto('/e2e-harness/donor-cycles.html');
  await expect(page.getByTestId('donor-cycle-summary')).toBeVisible();
}

for (const width of [360, 1280]) {
  test(`cycling donor site at ${width} px: closed spells, markers, schedule`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await open(page);
    await expect(page.getByTestId('donor-cycle-summary')).toContainText('Recurrent breakdown (cycling): 4 breakdowns');
    await expect(page.getByTestId('closed-period')).toHaveCount(4);
    await expect(page.getByTestId('marker-breakdown')).toHaveCount(4);
    await expect(page.getByTestId('marker-treatment')).toHaveCount(2);
    await expect(page.getByTestId('marker-biopsy')).toHaveCount(1);
    await expect(page.getByTestId('marker-result')).toHaveCount(1);
    const events = page.getByTestId('curve-events');
    await expect(events).toContainText('Hatched band = closed');
    await expect(events).toContainText('B4 POD 175');
    await expect(events).toContainText('Bx POD 127');
    await expect(page.getByTestId('donor-schedule')).toContainText('Review OVERDUE by 8 days');
    await expect(page.getByTestId('donor-schedule')).toContainText('weekly while open');
    // Side by side at the same scale: the 20 cm photo is twice as wide on screen as the 10 cm one.
    const sbs = page.getByTestId('photo-side-by-side');
    await expect(page.getByTestId('compare-scale-note')).toHaveText(/Same scale/);
    const wl = (await sbs.getByTestId('compare-left').locator('img').boundingBox())!.width;
    const wr = (await sbs.getByTestId('compare-right').locator('img').boundingBox())!.width;
    expect(Math.abs(wl / wr - 2)).toBeLessThan(0.05);
    // No projected completion while cycling.
    await expect(page.getByText(/Projected complete/)).toHaveCount(0);
    // The page itself does not scroll sideways (the chart scrolls inside its own box).
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(overflow).toBeLessThanOrEqual(0);
  });
}

test('outputs: one-page case note, dermatology letter with photographs, biopsy asks first (360 px)', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 900 });
  await open(page);
  const out = page.getByTestId('donor-outputs');
  await expect(out).toBeVisible();
  const [note] = await Promise.all([page.waitForEvent('download'), page.getByTestId('donor-case-note').click()]);
  expect(note.suggestedFilename()).toMatch(/^Donor_site_case_note_TEST_0001_\d{4}-\d{2}-\d{2}\.pdf$/);

  await page.getByTestId('donor-letter-toggle').click();
  const letter = page.getByLabel('Letter to dermatology');
  await expect(letter).toHaveValue(/Our question: is there a dermatological cause/);
  await expect(letter).toHaveValue(/has closed and broken down again 4 times/);
  await expect(letter).toHaveValue(/Photographs enclosed:/);
  const [pdf] = await Promise.all([page.waitForEvent('download'), page.getByTestId('donor-letter-pdf').click()]);
  expect(pdf.suggestedFilename()).toMatch(/^Referral_Dermatology_TEST_0001/);

  // Nothing is requested until the clinician confirms.
  await page.getByTestId('donor-biopsy').click();
  await expect(page.getByTestId('donor-biopsy-confirm')).toContainText('Send a biopsy request to the lab and print the form?');
  await page.getByRole('button', { name: 'Cancel' }).click();
  await expect(page.getByTestId('donor-biopsy')).toBeVisible();
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  expect(overflow).toBeLessThanOrEqual(0);
});
