/** The acute/chronic wound picker in a real browser. */
import { test, expect } from '@playwright/test';

const URL = '/e2e-harness/wound-classification.html';

test('acute first, then an acute type; switching to chronic clears it and changes the list', async ({ page }) => {
  await page.goto(URL);
  await expect(page.getByText('Choose acute or chronic first')).toBeVisible();
  await page.getByRole('radio', { name: 'Acute wound' }).click();
  const select = page.locator('select').first();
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
  const select = page.locator('select').first();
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
  await expect(page.locator('select').first()).toHaveValue('Pressure sore');
});

test('the cause list follows the class; a cause that no longer applies is cleared', async ({ page }) => {
  await page.goto(URL);
  const type = page.locator('select').first();
  const cause = page.locator('#cause');
  await page.getByRole('radio', { name: 'Acute wound' }).click();
  await type.selectOption('Crush injury');
  await expect(cause.locator('option', { hasText: 'Diabetic foot ulcer' })).toHaveCount(0);
  await cause.selectOption('Road traffic accident');

  // A chronic wound keeps the injury it began as.
  await page.getByRole('radio', { name: 'Chronic wound' }).click();
  await expect(page.getByTestId('cause')).toHaveText('Road traffic accident');
  await expect(cause.locator('optgroup[label="Original injury — trauma"]')).toHaveCount(1);
  await expect(cause.locator('option', { hasText: 'Diabetic foot ulcer' })).toHaveCount(1);
  await type.selectOption('Post-traumatic venous ulcer');

  // An acute-only cause does not survive a switch to chronic.
  await page.getByRole('radio', { name: 'Acute wound' }).click();
  await type.selectOption('Drained abscess');
  await cause.selectOption('Abscess');
  await page.getByRole('radio', { name: 'Chronic wound' }).click();
  await expect(page.getByTestId('cause')).toHaveText('');
});
