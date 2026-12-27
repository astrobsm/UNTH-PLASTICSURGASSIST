/**
 * Diabetic foot ulcer review (condition review): the care plan builds from the
 * answers — working diagnosis, medicines from the quick packs into the
 * prescription builder, the 7-day meal plan, hydration and DVT prophylaxis.
 */
import { test, expect } from '@playwright/test';

test('the DFU review builds its care plan and hands the ticked medicines to the prescription builder', async ({ page }) => {
  await page.route(/\/api\/(?!_lib\/)/, (r) => r.fulfill({ status: 200, contentType: 'application/json', body: '{}' }));
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(String(e)));
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto('/e2e-harness/condition-review.html');

  await expect(page.getByRole('heading', { name: /Diabetic foot ulcer review/ })).toBeVisible();
  await expect(page.getByTestId('working-diagnosis')).toContainText('Left forefoot — plantar (metatarsal heads) neuro-ischaemic diabetic foot ulcer; Wagner 3; IWGDF infection grade 4 (severe) with osteomyelitis; peripheral arterial disease; type 2 diabetes');
  await expect(page.getByText('Severe diabetic foot infection (SIRS)', { exact: false }).first()).toBeVisible();

  const care = page.getByTestId('condition-care-plan');
  await care.scrollIntoViewIfNeeded();
  await expect(care.getByTestId('care-nutrition')).toContainText(/Energy [\d,]+ kcal · protein \d+ g a day/);
  await expect(care.getByTestId('care-hydration')).toContainText(/mL a day/);
  // Limb salvage or amputation: the Limb Salvage pathway's scorer, run on these answers.
  const decision = care.getByTestId('care-decision');
  await expect(decision).toContainText(/Limb salvage or amputation/);
  await expect(decision).toContainText(/score \d+ · salvage ≈ \d+%/);
  await expect(decision).toContainText('Leading option:');
  await decision.getByRole('button', { name: /pathway's recommendations/ }).click();
  await expect(decision.locator('li').first()).toBeVisible();
  if (process.env.SHOTS) await decision.screenshot({ path: `${process.env.SHOTS}/dfu-limb-salvage.png` });
  await expect(care.getByTestId('care-vte')).toContainText('Caprini 3');
  if (process.env.SHOTS) await care.screenshot({ path: `${process.env.SHOTS}/dfu-care-plan.png` });

  // Antibiotics: the pack opens on the diabetic foot regimen; tick and add.
  await care.getByRole('button', { name: 'Antibiotics' }).click();
  const pack = care.getByTestId('quick-pack-antibiotics');
  await pack.getByLabel('Select Ceftriaxone').check();
  await pack.getByLabel('Select Metronidazole').check();
  if (process.env.SHOTS) await pack.screenshot({ path: `${process.env.SHOTS}/dfu-antibiotic-pack.png` });
  await pack.getByRole('button', { name: /Add 2 selected/ }).click();
  await care.getByRole('button', { name: 'Analgesia' }).click();
  await care.getByTestId('quick-pack-analgesia').getByLabel('Select Paracetamol').check();
  await care.getByTestId('quick-pack-analgesia').getByRole('button', { name: /Add 1 selected/ }).click();
  const meds = care.getByTestId('care-medicines');
  await expect(meds).toContainText('Ceftriaxone 2 g IV OD (once daily)');
  await expect(meds).toContainText('Metronidazole 500 mg IV');
  await expect(meds).toContainText('Paracetamol 1 g oral');

  // The integrated plan carries the same suggestions.
  await expect(page.getByText(/Suggested antibiotics \(diabetic foot infection\)/).first()).toBeAttached();

  // Prescribe: the builder opens with the three medicines on the sheet.
  await care.getByTestId('prescribe-medicines').click();
  const dialog = page.getByRole('dialog', { name: 'Prescribe' });
  await expect(dialog).toContainText('1. Ceftriaxone');
  await expect(dialog).toContainText('2. Metronidazole');
  await expect(dialog).toContainText('3. Paracetamol');
  if (process.env.SHOTS) await dialog.screenshot({ path: `${process.env.SHOTS}/dfu-prescribe.png` });
  await dialog.getByRole('button', { name: 'Close' }).first().click();

  // 7-day meal plan built to the same targets.
  await care.getByRole('button', { name: /Show the 7-day meal plan/ }).click();
  const meals = care.getByTestId('care-meal-plan');
  await expect(meals).toContainText(/days within targets/, { timeout: 30_000 });
  await expect(meals.getByText(/^Day 1/).first()).toBeVisible();
  if (process.env.SHOTS) await care.getByTestId('care-nutrition').screenshot({ path: `${process.env.SHOTS}/dfu-meal-plan.png` });
  // First tap must work: the PDF library is awaited, not "tap again".
  const download = page.waitForEvent('download', { timeout: 20000 }).catch(() => { throw new Error('no download; errors: ' + errors.join(' | ')); });
  await care.getByRole('button', { name: /Print for the patient/ }).click();
  expect((await download).suggestedFilename()).toMatch(/meal_plan.*\.pdf$/);
});

test('a new pressure sore review is picked from the list and builds its plan as it is answered', async ({ page }) => {
  await page.route(/\/api\/(?!_lib\/)/, (r) => r.fulfill({ status: 200, contentType: 'application/json', body: '{}' }));
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto('/e2e-harness/condition-review.html?new');
  await page.getByTestId('pick-condition-pressure_injury').click();
  await expect(page.getByRole('heading', { name: /Pressure sore review/ })).toBeVisible();
  // Stage and site: the working diagnosis appears.
  await page.getByLabel(/^Site \(the worst injury\)/).selectOption('Sacrum / coccyx');
  await page.getByLabel(/^Side/).first().selectOption('Midline');
  await page.getByLabel(/^Stage \(NPIAP\)/).selectOption({ label: 'Stage 4 — full-thickness tissue loss (fascia, muscle, tendon, cartilage or bone)' });
  await expect(page.getByTestId('working-diagnosis')).toContainText('Stage 4 sacrum/coccyx pressure injury');
  await page.getByLabel(/^Probe-to-bone test/).selectOption('Positive — bone felt');
  await expect(page.getByText('Osteomyelitis likely', { exact: false }).first()).toBeVisible();
  const care = page.getByTestId('condition-care-plan');
  await care.scrollIntoViewIfNeeded();
  await expect(care.getByTestId('care-diagnosis')).toContainText('? underlying osteomyelitis');
  await expect(care.getByTestId('care-medicines')).toContainText(/Severe cellulitis \/ abscess — IV/);
  if (process.env.SHOTS) await care.screenshot({ path: `${process.env.SHOTS}/pressure-care-plan.png` });
});

test('a lower-limb tendon review: Achilles in a boot raises DVT prophylaxis to LMWH (NICE NG89)', async ({ page }) => {
  await page.route(/\/api\/(?!_lib\/)/, (r) => r.fulfill({ status: 200, contentType: 'application/json', body: '{}' }));
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto('/e2e-harness/condition-review.html?new');
  await expect(page.getByTestId('pick-condition-tendon_ul')).toBeVisible();
  await page.getByTestId('pick-condition-tendon_ll').click();
  await expect(page.getByRole('heading', { name: /Tendon injury review — lower limb/ })).toBeVisible();
  await page.getByLabel(/^Side/).first().selectOption('Left');
  await page.getByLabel(/^Open or closed/).selectOption('Closed injury');
  await page.getByLabel(/^Closed injury type/).selectOption('Achilles tendon rupture');
  await page.getByLabel(/^Immobilisation now/).selectOption('Boot with heel wedges (equinus)');
  await expect(page.getByTestId('working-diagnosis')).toContainText('Left Achilles tendon rupture (closed)');
  const care = page.getByTestId('condition-care-plan');
  await care.scrollIntoViewIfNeeded();
  await expect(care.getByTestId('care-vte-floor')).toContainText('At least high risk: lower-limb immobilisation (NICE NG89)');
  await expect(care.getByTestId('care-vte')).toContainText('Enoxaparin 40 mg');
  if (process.env.SHOTS) await care.getByTestId('care-vte').screenshot({ path: `${process.env.SHOTS}/tendon-ll-vte.png` });
});

test('a hand infection review: Kanavel signs make it flexor tenosynovitis and pick the IV pack', async ({ page }) => {
  await page.route(/\/api\/(?!_lib\/)/, (r) => r.fulfill({ status: 200, contentType: 'application/json', body: '{}' }));
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto('/e2e-harness/condition-review.html?new');
  await page.getByTestId('pick-condition-hand_infection').click();
  await expect(page.getByRole('heading', { name: /Hand infection review/ })).toBeVisible();
  await page.getByLabel(/^Side/).first().selectOption('Right');
  await page.getByLabel(/^Working diagnosis/).selectOption('Flexor tenosynovitis');
  await expect(page.getByTestId('working-diagnosis')).toContainText('flexor tenosynovitis');
  await expect(page.getByText('sheath irrigation in theatre', { exact: false }).first()).toBeVisible();
  const care = page.getByTestId('condition-care-plan');
  await care.scrollIntoViewIfNeeded();
  await expect(care.getByTestId('care-medicines')).toContainText(/Severe cellulitis \/ abscess — IV/);
  if (process.env.SHOTS) await care.screenshot({ path: `${process.env.SHOTS}/hand-infection-care.png` });
});
