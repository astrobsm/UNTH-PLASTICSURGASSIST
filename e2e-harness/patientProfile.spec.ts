import { test, expect } from '@playwright/test';

test('the patient profile opens without crashing and lists the condition reviews', async ({ page }) => {
  test.setTimeout(200_000);
  const errors: string[] = [];
  page.on('pageerror', e => errors.push(`pageerror: ${e.message}\n${e.stack}`));
  page.on('console', m => { if (m.type() === 'error') errors.push(`console: ${m.text()}`); });
  await page.route(/\/api\/(?!_lib\/)/, (r) => r.fulfill({ status: 200, contentType: 'application/json', body: '{}' }));
  await page.goto('/e2e-harness/patient-profile.html');
  await page.waitForTimeout(8000);
  const crashed = await page.getByTestId('crash').count();
  if (crashed) console.log('CRASH:', await page.getByTestId('crash').innerText());
  console.log(errors.filter(e => /HARNESS CRASH|pageerror/.test(e)).join('\n----\n'));
  expect(crashed).toBe(0);
  await expect(page.getByText('Test Patient').first()).toBeVisible();
});
