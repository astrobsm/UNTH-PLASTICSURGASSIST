/** The acute/chronic wound picker in a real browser. */
import { test, expect } from '@playwright/test';

const URL = '/e2e-harness/wound-classification.html';

test('acute first, then an acute type; switching to chronic clears it and changes the list', async ({ page }) => {
  await page.goto(URL);
  await expect(page.getByText('Choose acute or chronic first')).toBeVisible();
  await page.getByRole('radio', { name: 'Acute wound' }).click();
  const select = page.locator('select');
  await expect(select.locator('option', { hasText: 'Crush injury' })).toHaveCount(1);
  await expect(select.locator('option', { hasText: 'Sickle cell ulcer' })).toHaveCount(0);
  await select.selectOption('Crush injury');
  await expect(page.getByTestId('out')).toHaveText('Crush injury');

  await page.getByRole('radio', { name: 'Chronic wound' }).click();
  await expect(page.getByTestId('out')).toHaveText('');
  await expect(select.locator('option', { hasText: 'Crush injury' })).toHaveCount(0);
  await select.selectOption('Post-traumatic venous ulcer');
  await expect(page.getByTestId('out')).toHaveText('Post-traumatic venous ulcer');
});

test('Other keeps its class, even after a listed type was chosen', async ({ page }) => {
  await page.goto(URL);
  await page.getByRole('radio', { name: 'Chronic wound' }).click();
  const select = page.locator('select');
  await select.selectOption('Pressure sore');
  await select.selectOption('Other (specify)');
  const box = page.getByLabel('Describe the wound type');
  await expect(box).toBeVisible();
  await box.fill('Post-irradiation sinus');
  await expect(page.getByTestId('out')).toHaveText('Chronic wound — Post-irradiation sinus');
  await expect(box).toHaveValue('Post-irradiation sinus');
});

test('a legacy value opens on its class and new name', async ({ page }) => {
  await page.goto(URL + '?v=Pressure%20Ulcer');
  await expect(page.getByRole('radio', { name: 'Chronic wound' })).toHaveAttribute('aria-checked', 'true');
  await expect(page.locator('select')).toHaveValue('Pressure sore');
});
