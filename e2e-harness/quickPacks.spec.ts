/** Quick prescription packs: tick, alternatives, edit the dose, add. */
import { test, expect } from '@playwright/test';

const SHOTS = process.env.SHOTS;

test('analgesics: tick, one NSAID at a time, change the dose, add', async ({ page }) => {
  await page.goto('/e2e-harness/quick-packs.html?kind=analgesia');
  const add = page.getByRole('button', { name: /Add .*selected/ });
  await expect(add).toBeDisabled(); // nothing ticked until the clinician ticks

  await page.getByLabel('Select Paracetamol').check();
  await page.getByLabel('Select Diclofenac').check();
  await page.getByLabel('Select Ibuprofen').check();
  await expect(page.getByLabel('Select Diclofenac')).not.toBeChecked(); // alternatives

  await page.getByLabel('Select Tramadol').check();
  await page.getByLabel('Tramadol dosage').fill('50 mg');
  if (SHOTS) await page.getByTestId('quick-pack-analgesia').screenshot({ path: `${SHOTS}/pack-analgesia.png` });
  await add.click();
  const added = JSON.parse(await page.getByTestId('added').textContent() || '[]');
  expect(added.map((m: any) => m.name)).toEqual(['Paracetamol', 'Ibuprofen', 'Tramadol']);
  expect(added[2]).toMatchObject({ dosage: '50 mg', route: 'oral', frequency: 'TDS (8-hourly) PRN', duration: '5 days' });
});

test('antibiotics with a penicillin allergy: co-amoxiclav cannot be ticked', async ({ page }) => {
  await page.goto('/e2e-harness/quick-packs.html?kind=antibiotics');
  await expect(page.getByLabel(/Select Amoxicillin-clavulanate/)).toBeDisabled();
  await expect(page.getByTestId('pack-item-coamox')).toContainText('Avoid');
  await expect(page.getByTestId('pack-item-clindamycin_po')).toContainText('Suggested');
  await page.getByLabel('Indication').selectOption('necrotising');
  await expect(page.getByTestId('pack-item-meropenem')).toContainText('Penicillin allergy');
  if (SHOTS) await page.getByTestId('quick-pack-antibiotics').screenshot({ path: `${SHOTS}/pack-antibiotics.png` });
});

test('DVT prophylaxis: a bleeding risk takes the anticoagulants away', async ({ page }) => {
  await page.goto('/e2e-harness/quick-packs.html?kind=vte');
  await page.getByLabel('Select Enoxaparin').check();
  await page.getByLabel('Bleeding risk').check();
  await expect(page.getByLabel('Select Enoxaparin')).toBeDisabled();
  await expect(page.getByLabel('Select Enoxaparin')).not.toBeChecked();
  if (SHOTS) await page.getByTestId('quick-pack-vte').screenshot({ path: `${SHOTS}/pack-vte.png` });
});
