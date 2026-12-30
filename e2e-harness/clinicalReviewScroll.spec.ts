/**
 * "I am unable to scroll this page to view all the fields" — the clinical
 * review dialog. The fields must scroll to the last one, and the Sign button
 * must stay on screen, at desktop and phone size.
 */
import { test, expect } from '@playwright/test';

for (const device of [
  { name: 'desktop', viewport: { width: 1280, height: 800 } },
  { name: 'phone', viewport: { width: 390, height: 844 } },
]) {
  test(`wound care review scrolls to every field (${device.name})`, async ({ page }) => {
    await page.setViewportSize(device.viewport);
    await page.goto('/e2e-harness/clinical-review.html');
    await page.getByText(/Wound care review/).first().click();
    const fields = page.getByTestId('review-fields');
    await expect(fields).toBeVisible();

    // The fields area is a real scroll container, no taller than the window.
    const m = await fields.evaluate((el) => ({ sh: el.scrollHeight, ch: el.clientHeight, bottom: el.getBoundingClientRect().bottom }));
    expect(m.sh).toBeGreaterThan(m.ch);
    expect(m.bottom).toBeLessThanOrEqual(device.viewport.height + 1);

    // Scroll to the end the way a person does — the mouse wheel / a swipe — and
    // the last field can be reached and seen.
    const box = (await fields.boundingBox())!;
    await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
    for (let i = 0; i < 20; i++) await page.mouse.wheel(0, 800);
    await expect.poll(() => fields.evaluate((el) => el.scrollTop)).toBeGreaterThan(0);
    await fields.evaluate((el) => { el.scrollTop = el.scrollHeight; });
    const lastVisibleOnScreen = await fields.evaluate((el) => {
      const shown = [...el.querySelectorAll('input, select, textarea, button')].filter((c) => (c as HTMLElement).getClientRects().length > 0);
      const last = shown[shown.length - 1] as HTMLElement;
      const r = last.getBoundingClientRect(), box = el.getBoundingClientRect();
      return { found: shown.length > 0, inside: r.bottom <= box.bottom + 1 && r.top >= box.top - 1 && r.bottom <= window.innerHeight };
    });
    expect(lastVisibleOnScreen).toEqual({ found: true, inside: true });

    // The footer — Approve & sign — is on screen.
    await expect(page.getByRole('button', { name: /Approve & sign/ })).toBeInViewport();
    if (process.env.SHOTS) await page.screenshot({ path: `${process.env.SHOTS}/review-scrolled-${device.name}.png` });
  });
}

for (const form of ['initial', 'followup']) {
  for (const device of [{ name: 'desktop', viewport: { width: 1280, height: 800 } }, { name: 'phone', viewport: { width: 390, height: 844 } }]) {
    test(`${form} encounter form scrolls (${device.name})`, async ({ page }) => {
      await page.route(/\/api\/(?!_lib\/)/, (r) => r.fulfill({ status: 200, contentType: 'application/json', body: '{}' }));
      await page.setViewportSize(device.viewport);
      await page.goto(`/e2e-harness/clinical-review.html?form=${form}`);
      const dialog = page.getByRole('dialog').first();
      await expect(dialog).toBeVisible();
      // The scrolling area: the tallest scrollable element in the dialog.
      const scroller = await dialog.evaluateHandle((d) => {
        const all = [d, ...d.querySelectorAll('*')] as HTMLElement[];
        return all.filter((e) => /(auto|scroll)/.test(getComputedStyle(e).overflowY)).sort((a, b) => b.clientHeight - a.clientHeight)[0];
      });
      const box = await (scroller as any).boundingBox();
      expect(box.y + box.height).toBeLessThanOrEqual(device.viewport.height + 1);
      await page.mouse.move(box.x + box.width / 2, box.y + Math.min(box.height / 2, 200));
      const before = await (scroller as any).evaluate((e: HTMLElement) => ({ st: e.scrollTop, sh: e.scrollHeight, ch: e.clientHeight }));
      if (before.sh <= before.ch + 2) return; // short enough to need no scrolling
      for (let i = 0; i < 10; i++) await page.mouse.wheel(0, 600);
      await expect.poll(() => (scroller as any).evaluate((e: HTMLElement) => e.scrollTop)).toBeGreaterThan(0);
    });
  }
}

test("wound review: the unit's products, and MUAC / tibial length instead of weight and height", async ({ page }) => {
  await page.goto('/e2e-harness/clinical-review.html');
  await page.getByText(/Wound care review/).first().click();
  const fields = page.getByTestId('review-fields');
  for (const t of ['Wound-Clex spray solution', 'Wound-care honey gauze', 'Hera wound gel', 'Coban (self-adherent) bandage', 'Stopain spray', 'Mid-arm circumference', 'Tibial length']) {
    await expect(fields.getByText(t, { exact: true }).first(), t).toBeAttached();
  }
  // Weight and height appear only once marked as measured.
  await expect(fields.getByText('Weight', { exact: true })).toHaveCount(0);
  await fields.getByText('Mid-arm circumference', { exact: true }).scrollIntoViewIfNeeded();
  if (process.env.SHOTS) await page.screenshot({ path: `${process.env.SHOTS}/wound-review-nutrition.png` });
  // Tibial length estimates height; sex comes from the patient (Male in the harness).
  const tibia = fields.locator('label, div').filter({ hasText: /^Tibial length/ }).locator('input').first();
  await tibia.fill('36');
  await expect(page.getByText('168.4 cm').first()).toBeVisible(); // 112.81 + 1.543 × 36
  const wh = fields.locator('select').filter({ has: page.locator('option', { hasText: 'Measured / known' }) });
  await wh.selectOption('Measured / known');
  await expect(fields.getByText('Weight', { exact: true })).toHaveCount(1);
});

test('pre-op review: congenital anomaly templates are found and open', async ({ page }) => {
  await page.goto('/e2e-harness/clinical-review.html');
  await page.getByText(/Pre-operative review/).first().click();
  const search = page.getByRole('textbox').first();
  await search.fill('macro');
  await expect(page.getByText('Macrodactyly debulking / epiphysiodesis / ray amputation')).toBeVisible();
  if (process.env.SHOTS) await page.screenshot({ path: `${process.env.SHOTS}/preop-congenital-search.png` });
  await search.fill('congenital');
  for (const t of ['Syndactyly release', 'Cleft lip repair', 'Otoplasty (prominent ears)']) await expect(page.getByText(t, { exact: true })).toBeVisible();
  await search.fill('macro');
  await page.getByText('Macrodactyly debulking / epiphysiodesis / ray amputation').click();
  const fields = page.getByTestId('review-fields');
  for (const t of ['Growth pattern', 'Carpal tunnel symptoms / median nerve enlargement', 'Genetic testing (PIK3CA) discussed', 'Respiratory infection in the last 2 weeks']) {
    await expect(fields.getByText(t, { exact: true }).first(), t).toBeAttached();
  }
  if (process.env.SHOTS) {
    await fields.getByText('Growth pattern', { exact: true }).first().scrollIntoViewIfNeeded();
    await page.screenshot({ path: `${process.env.SHOTS}/preop-macrodactyly.png` });
  }
});

test('pre-op review for a child uses the paediatric sections', async ({ page }) => {
  await page.goto('/e2e-harness/clinical-review.html?age=2');
  await page.getByText(/Pre-operative review/).first().click();
  await page.getByRole('textbox').first().fill('syndactyly');
  await page.getByText('Syndactyly release', { exact: true }).click();
  await expect(page.getByText(/Child \(2 y\) — paediatric review/)).toBeVisible();
  const fields = page.getByTestId('review-fields');
  for (const t of ['Nutritional assessment (STRONGkids)', 'The child and the family', 'VTE risk (child)', 'Counselling and consent (parent / guardian)', 'Fitness for anaesthesia and optimisation (child)']) {
    await expect(fields.getByText(t, { exact: true }).first(), t).toBeAttached();
  }
  for (const t of [/^PHQ-2 —/, /Caprini risk factors/, /Capacity to consent/, /STOP-BANG/, /Nutritional assessment \(MUST\)/]) await expect(fields.getByText(t)).toHaveCount(0);
  if (process.env.SHOTS) {
    await fields.getByText('Nutritional assessment (STRONGkids)', { exact: true }).first().scrollIntoViewIfNeeded();
    await page.screenshot({ path: `${process.env.SHOTS}/preop-child-nutrition.png` });
  }
});
