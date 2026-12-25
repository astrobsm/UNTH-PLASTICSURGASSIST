/** Age-band cards on the nutrition result: SAM feeds, infant foods, pregnancy, older adult. */
import { test, expect } from '@playwright/test';

const shot = async (page: any, name: string) => { if (process.env.SHOTS) await page.screenshot({ path: `${process.env.SHOTS}/${name}.png`, fullPage: true }); };

test('SAM: therapeutic feed volumes with the consultant-review notice, no targets', async ({ page }) => {
  await page.goto('/e2e-harness/nutrition-age-bands.html?case=sam');
  const card = page.getByTestId('sam-card');
  await expect(card).toContainText('Severe acute malnutrition');
  await expect(card).toContainText('910 mL/day');
  await expect(card).toContainText('consultant/paediatric dietitian must review');
  await expect(page.getByTestId('signoff')).toContainText('paediatric');
  await shot(page, 'age-sam');
});

test('infant, child, pregnancy and older adult', async ({ page }) => {
  await page.goto('/e2e-harness/nutrition-age-bands.html?case=infant');
  await expect(page.getByTestId('complementary-card')).toContainText('200 kcal');
  await shot(page, 'age-infant');
  await page.goto('/e2e-harness/nutrition-age-bands.html?case=child');
  await expect(page.getByText('Child 1–9 years.')).toBeVisible();
  await expect(page.getByText('1407 kcal/day')).toBeVisible();
  await shot(page, 'age-child');
  await page.goto('/e2e-harness/nutrition-age-bands.html?case=pregnant');
  await expect(page.getByTestId('maternal-card')).toContainText('+285 kcal');
  await expect(page.getByTestId('signoff')).toContainText('obstetric');
  await shot(page, 'age-pregnant');
  await page.goto('/e2e-harness/nutrition-age-bands.html?case=older');
  await expect(page.getByText('Older adult guiding value (ESPEN)').first()).toBeVisible();
  await expect(page.getByTestId('age-band-cards')).toContainText('Older adult');
  await shot(page, 'age-older');
});
