/**
 * Registrar duties: at sign-in the registrar must read to the end and tick
 * before the app opens; afterwards the duties are first on the dashboard.
 */
import { test, expect } from '@playwright/test';

test('a registrar reads and acknowledges the duties, then sees them first on the dashboard', async ({ page }) => {
  let posted: any = null;
  await page.route(/\/api\/users\/ho-acknowledgment/, async (route) => {
    if (route.request().method() === 'POST') { posted = route.request().postDataJSON(); return route.fulfill({ status: 200, contentType: 'application/json', body: '{"success":true}' }); }
    return route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ acknowledged: !!posted }) });
  });
  await page.setViewportSize({ width: 1000, height: 700 });
  await page.goto('/e2e-harness/registrar-duties.html');

  await expect(page.getByRole('heading', { name: 'Registrar Duties' })).toBeVisible();
  await page.getByRole('button', { name: 'Expand All' }).click();
  await expect(page.getByText('Process all new admissions and ensure bed allocation.')).toBeVisible();
  await expect(page.getByText('Write operative notes immediately after procedures.')).toBeVisible();
  const confirm = page.getByRole('button', { name: /I Acknowledge/ });
  await expect(confirm).toBeDisabled();

  // Must reach the end first.
  await page.getByText('Questions about these duties?').scrollIntoViewIfNeeded();
  await page.getByRole('checkbox').check();
  if (process.env.SHOTS) await page.screenshot({ path: `${process.env.SHOTS}/registrar-gate.png` });
  await confirm.click();
  expect(posted).toMatchObject({ kind: 'registrar' });
  expect(posted.version).toMatch(/^\d{4}-\d{2}-\d{2}$/);

  const card = page.getByTestId('registrar-duties-card');
  await expect(card).toContainText('Your duties as a Registrar');
  await expect(card).toContainText('Wound Care & Dressings');
  // First on the dashboard.
  const cardY = (await card.boundingBox())!.y;
  const headY = (await page.getByRole('heading', { name: 'Dashboard' }).boundingBox())!.y;
  expect(cardY).toBeLessThan(headY);
  if (process.env.SHOTS) await page.screenshot({ path: `${process.env.SHOTS}/registrar-card.png` });

  // Already acknowledged on this device and the server: no gate next time.
  await page.reload();
  await expect(page.getByTestId('registrar-duties-card')).toBeVisible();
});

test('consultants and administrators see the registrar duties card and can open the guide', async ({ page }) => {
  await page.route(/\/api\/users\/ho-acknowledgment/, (route) => route.fulfill({ status: 200, contentType: 'application/json', body: '{"acknowledged":true}' }));
  await page.goto('/e2e-harness/registrar-duties.html?supervisor=1');
  const card = page.getByTestId('registrar-duties-card');
  await expect(card).toContainText('Registrar Duties & App Guide');
  await card.getByRole('button', { name: 'Read duties' }).click();
  await expect(page.getByRole('heading', { name: 'Registrar Duties & App Guide' })).toHaveCount(2); // the card and the open guide
  await page.getByRole('button', { name: 'Expand All' }).click();
  await expect(page.getByText('Process all new admissions and ensure bed allocation.')).toBeVisible();
  await page.getByRole('button', { name: 'Close' }).last().click();
  await expect(page.getByRole('heading', { name: 'Registrar Duties & App Guide' })).toHaveCount(1);
});
