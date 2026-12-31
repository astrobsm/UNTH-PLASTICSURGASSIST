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
  await expect(meds.getByLabel('Ceftriaxone dose')).toHaveValue('2 g');
  await expect(meds.getByLabel('Ceftriaxone route')).toHaveValue('IV');
  await expect(meds.getByLabel('Metronidazole dose')).toHaveValue('500 mg');
  await expect(meds.getByLabel('Paracetamol route')).toHaveValue('oral');
  // A DFU patient is diabetic: the unit's diabetic wound-healing pack is on the list, ticked.
  for (const d of ['Vitamin A', 'Vitamin C', 'Astyfer', 'Pentoxifylline', 'Neurovite Forte']) await expect(meds.getByLabel(`Prescribe ${d}`)).toBeChecked();
  await expect(meds.getByLabel('Pentoxifylline frequency')).toHaveValue('TDS');
  // Every field is editable, and the reviewer adds a medicine of their own.
  await meds.getByLabel('Paracetamol duration').fill('5 days');
  await meds.getByTestId('med-add').click();
  await meds.getByLabel('Medicine', { exact: true }).last().fill('Omeprazole');
  await meds.getByLabel('Omeprazole dose').fill('20 mg');
  await meds.getByLabel('Omeprazole frequency').fill('Daily');
  await meds.getByLabel('Omeprazole duration').fill('2 weeks');
  if (process.env.SHOTS) await meds.screenshot({ path: `${process.env.SHOTS}/dfu-medicines.png` });

  // The integrated plan carries the same suggestions (grade 4 = the severe diabetic foot pack, owner 30 Dec 2026).
  await expect(page.getByText(/Suggested antibiotics \(diabetic foot infection — severe/).first()).toBeAttached();

  // Prescribe: the builder opens with the three medicines on the sheet.
  await care.getByTestId('prescribe-medicines').click();
  const dialog = page.getByRole('dialog', { name: 'Prescribe' });
  for (const d of ['Vitamin A', 'Astyfer', 'Pentoxifylline', 'Neurovite Forte', 'Ceftriaxone', 'Metronidazole', 'Paracetamol', 'Omeprazole']) await expect(dialog).toContainText(d);
  await expect(dialog).toContainText('9. Omeprazole');
  if (process.env.SHOTS) await dialog.screenshot({ path: `${process.env.SHOTS}/dfu-prescribe.png` });
  await dialog.getByRole('button', { name: 'Close' }).first().click();

  // 7-day meal plan built to the same targets — shown without a click (owner, 30 Dec 2026).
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

test('lab fields take the report unit from a dropdown, and saved results fill with their unit converted', async ({ page }) => {
  await page.route(/\/api\/(?!_lib\/)/, (r) => {
    const url = r.request().url();
    if (/\/api\/lab-results\?/.test(url)) {
      return r.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ labResults: [
        { id: 'r1', patient_id: 'p1', test_name: 'HbA1c', result_value: '75', unit: 'mmol/mol', result_date: '2026-12-20T09:00:00Z' },
        { id: 'r2', patient_id: 'p1', test_name: 'White blood cell count', result_value: '15000', unit: 'cells/mm3', result_date: '2026-12-20T09:00:00Z' },
        { id: 'r3', patient_id: 'p1', test_name: 'CRP', result_value: '80', unit: 'mg/xyz', result_date: '2026-12-20T09:00:00Z' },
      ] }) });
    }
    return r.fulfill({ status: 200, contentType: 'application/json', body: '{}' });
  });
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto('/e2e-harness/condition-review.html');
  await expect(page.getByRole('heading', { name: /Diabetic foot ulcer review/ })).toBeVisible();

  // Creatinine typed in mg/dL: the field keeps 1.2 and the calculations get µmol/L.
  const creatUnit = page.getByLabel('Creatinine unit');
  await creatUnit.scrollIntoViewIfNeeded();
  await expect(creatUnit).toHaveValue('µmol/L');
  const creatField = page.locator('label', { has: creatUnit });
  await creatField.locator('input[type=number]').fill('');
  await creatUnit.selectOption('mg/dL');
  await creatField.locator('input[type=number]').fill('1.2');
  await expect(creatField).toContainText('= 106 µmol/L used in the calculations');
  await expect(creatUnit).toHaveValue('mg/dL');

  // Fill from lab results: shown first, the unrecognised unit is left unticked.
  await page.getByTestId('lab-fill-results').click();
  const fill = page.getByTestId('lab-fill');
  await expect(fill.getByTestId('lab-fill-hba1c')).toContainText('75 mmol/mol → 9 %');
  await expect(fill.getByTestId('lab-fill-wbc')).toContainText('15000 cells/mm3 → 15 ×10⁹/L');
  await expect(fill.getByTestId('lab-fill-crp')).toContainText('not recognised');
  await expect(fill.getByTestId('lab-fill-crp').getByRole('checkbox')).not.toBeChecked();
  if (process.env.SHOTS) await fill.screenshot({ path: `${process.env.SHOTS}/lab-fill.png` });
  await fill.getByTestId('lab-fill-apply').click();

  const a1cUnit = page.getByLabel('HbA1c unit');
  await expect(a1cUnit).toHaveValue('mmol/mol');
  const a1cField = page.locator('label', { has: a1cUnit });
  await expect(a1cField.locator('input[type=number]')).toHaveValue('75');
  await expect(a1cField).toContainText('= 9 % used in the calculations');
  await expect(a1cField).toContainText('From Lab result');
  if (process.env.SHOTS) await a1cField.screenshot({ path: `${process.env.SHOTS}/lab-unit-field.png` });
});

test('a wound care review builds medicines too: diabetes adds the pack, sickle cell holds Astyfer', async ({ page }) => {
  await page.route(/\/api\/(?!_lib\/)/, (r) => r.fulfill({ status: 200, contentType: 'application/json', body: '{}' }));
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto('/e2e-harness/condition-review.html?new');
  await page.getByRole('button', { name: /Wound care review/ }).first().click();
  const healing = page.getByRole('button', { name: /Factors affecting healing/ });
  if (await healing.count()) await healing.first().click().catch(() => {});
  await page.getByRole('button', { name: 'Diabetes mellitus', exact: true }).first().click();
  await page.getByRole('button', { name: 'Sickle cell disease', exact: true }).first().click();
  const meds = page.getByTestId('review-medicines');
  await meds.scrollIntoViewIfNeeded();
  await expect(meds.getByLabel('Prescribe Pentoxifylline')).toBeChecked();
  await expect(meds.getByLabel('Prescribe Astyfer')).not.toBeChecked();
  await expect(meds.getByTestId('med-hold')).toContainText('Astyfer contains iron');
  await meds.getByTestId('med-add').click();
  await meds.getByLabel('Medicine', { exact: true }).last().fill('Paracetamol');
  await meds.getByLabel('Paracetamol dose').fill('1 g');
  await expect(meds.getByTestId('prescribe-medicines')).toHaveText(/Prescribe 5 medicines/);
  if (process.env.SHOTS) await meds.screenshot({ path: `${process.env.SHOTS}/wound-medicines.png` });
});

test('wound reviews: the dressing protocol follows the phase, is approved before export, and the summary prints', async ({ page }) => {
  await page.route(/\/api\/(?!_lib\/)/, (r) => r.fulfill({ status: 200, contentType: 'application/json', body: '{}' }));
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(String(e)));
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto('/e2e-harness/condition-review.html');
  const panel = page.getByTestId('dressing-protocol');
  await panel.scrollIntoViewIfNeeded();
  // One phase is chosen from the answers, and the unit's products are in the steps.
  await expect(panel.locator('[aria-pressed="true"]')).toHaveCount(1);
  await expect(panel.getByLabel('Dressing step 1')).toBeVisible();
  await expect(panel).toContainText('Dressing materials to be provided for');
  const export1 = panel.getByTestId('dressing-export');
  await expect(export1).toBeDisabled();
  // Choose the indolent phase: confirmed (no draft notice), edge biopsy step.
  await panel.getByTestId('dressing-phase-indolent').click();
  await expect(panel).not.toContainText('awaiting consultant sign-off');
  const steps = await panel.locator('textarea').evaluateAll(els => els.map(e => (e as HTMLTextAreaElement).value).join('\n'));
  expect(steps).toMatch(/biopsy the edge/);
  // Edit a material, add one, approve, export.
  await panel.getByLabel('Crepe bandage 6 inches quantity').fill('3');
  await panel.getByTestId('dressing-add-material').click();
  await panel.getByLabel('Material').last().fill('Sofratulle');
  await panel.getByTestId('dressing-approve').click();
  await expect(panel.getByTestId('dressing-approved')).toBeVisible();
  await expect(export1).toBeEnabled();
  const dl = page.waitForEvent('download');
  await export1.click();
  expect((await dl).suggestedFilename()).toMatch(/dressing_protocol/);
  if (process.env.SHOTS) await (await dl).saveAs(`${process.env.SHOTS}/dressing.pdf`);
  // Editing after approval clears it.
  await panel.getByLabel('Sofratulle quantity').fill('2');
  await expect(panel.getByTestId('dressing-approve')).toBeVisible();
  await expect(export1).toBeDisabled();
  await panel.getByTestId('dressing-approve').click();
  if (process.env.SHOTS) await panel.screenshot({ path: `${process.env.SHOTS}/dressing-protocol.png` });

  // The structured summary: the owner's sections, no references.
  await page.getByRole('button', { name: /Care plan summary/ }).click();
  const preview = page.getByTestId('summary-preview');
  for (const h of ['PRESENTING COMPLAINT', 'SUMMARY OF CLINICAL FINDINGS', 'DIAGNOSIS', 'INVESTIGATIONS', 'MEDICINES', 'NUTRITION AND 7-DAY MEAL PLAN', 'DVT PROPHYLAXIS', 'PRESSURE INJURY CARE PLAN', 'DRESSING PROTOCOL']) {
    await expect(preview).toContainText(h);
  }
  await expect(preview).toContainText('Sofratulle × 2 pcs');
  await expect(preview).not.toContainText('Basis:');
  if (process.env.SHOTS) await preview.screenshot({ path: `${process.env.SHOTS}/summary-preview.png` });
  const dl2 = page.waitForEvent('download');
  await page.getByTestId('summary-pdf').click();
  expect((await dl2).suggestedFilename()).toMatch(/summary/);
  if (process.env.SHOTS) await (await dl2).saveAs(`${process.env.SHOTS}/summary.pdf`);
  const dl3 = page.waitForEvent('download');
  await page.getByTestId('full-pdf').click();
  await dl3;
  expect(errors).toEqual([]);
});

test('an open fracture review: Gustilo from the findings, the complete assessment and the treatment checklist leave nothing missed', async ({ page }) => {
  test.setTimeout(150_000);
  await page.route(/\/api\/(?!_lib\/)/, (r) => r.fulfill({ status: 200, contentType: 'application/json', body: '{}' }));
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto('/e2e-harness/condition-review.html?new');
  await page.getByTestId('pick-condition-open_fracture').click();
  await expect(page.getByRole('heading', { name: /Open fracture review/ })).toBeVisible();
  await page.getByLabel(/^First antibiotic dose/).selectOption('Not yet');
  await expect(page.getByText('No antibiotic yet', { exact: false }).first()).toBeVisible();
  const chip = (t: string) => page.locator('button', { hasText: new RegExp(`^${t.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&')}$`) }).first();
  await chip('Tibia / fibula').click();
  // "All normal" is one tap, and exclusive of the abnormal answers.
  await chip('None — general examination normal').click();
  await expect(chip('None — general examination normal')).toHaveAttribute('aria-pressed', 'true');
  await chip('Pallor').click();
  await expect(chip('None — general examination normal')).toHaveAttribute('aria-pressed', 'false');
  await page.getByLabel(/^Side/).first().selectOption('Left');
  await page.getByRole('spinbutton', { name: /^Wound length/ }).fill('8');
  await page.getByLabel(/^Soft-tissue cover/).selectOption('Bone exposed — will need a flap');
  await expect(page.getByTestId('working-diagnosis')).toContainText('Gustilo–Anderson IIIB');
  // The shared head-to-toe screen and differentials.
  await expect(page.getByText('Complete assessment — nothing missed').first()).toBeVisible();
  await page.getByLabel(/^Differential: Compartment syndrome/).selectOption('Still possible — work up');
  if (process.env.SHOTS) { await page.getByLabel(/^Differential: Compartment syndrome/).scrollIntoViewIfNeeded(); await page.screenshot({ path: `${process.env.SHOTS}/open-fracture-complete.png` }); }
  await expect(page.getByText('Not yet excluded: Compartment syndrome', { exact: false }).first()).toBeVisible();
  await expect(page.getByText('Treatment checklist — nothing missed').first()).toBeVisible();
  await page.getByLabel(/^Tetanus status checked/).selectOption('Not yet');
  await expect(page.getByText('Not yet done: Tetanus status checked', { exact: false }).first()).toBeVisible();
  if (process.env.SHOTS) await page.screenshot({ path: `${process.env.SHOTS}/open-fracture-review.png`, fullPage: false });
});

test('SJS / TEN and drug reaction reviews: detachment classifies, the culprit must be stopped, anaphylaxis is first', async ({ page }) => {
  test.setTimeout(150_000);
  await page.route(/\/api\/(?!_lib\/)/, (r) => r.fulfill({ status: 200, contentType: 'application/json', body: '{}' }));
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto('/e2e-harness/condition-review.html?new');
  await page.getByTestId('pick-condition-sjs_ten').click();
  await expect(page.getByRole('heading', { name: /Stevens–Johnson syndrome/ })).toBeVisible();
  await page.getByLabel(/^All suspect and non-essential drugs stopped/).selectOption('Not yet');
  await expect(page.getByText('Suspect drugs not yet stopped', { exact: false }).first()).toBeVisible();
  await page.getByRole('spinbutton', { name: /^Body surface area detached/ }).fill('35');
  await expect(page.getByTestId('working-diagnosis')).toContainText('Toxic epidermal necrolysis (35% BSA detached)');
  await expect(page.getByText('manage in a burns unit or ICU', { exact: false }).first()).toBeVisible();
  if (process.env.SHOTS) await page.screenshot({ path: `${process.env.SHOTS}/sjs-review.png` });

  await page.goto('/e2e-harness/condition-review.html?new');
  await page.getByTestId('pick-condition-drug_reaction').click();
  await expect(page.getByRole('heading', { name: /Drug reaction and wound care review/ })).toBeVisible();
  const chip = (t: string) => page.locator('button', { hasText: new RegExp(`^${t.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&')}$`) }).first();
  await chip('Anaphylaxis (airway, breathing or circulation problem)').click();
  await expect(page.getByText('adrenaline 0.5 mg IM', { exact: false }).first()).toBeVisible();
  await page.getByLabel(/^Type of reaction/).selectOption('Fixed drug eruption');
  await expect(page.getByTestId('working-diagnosis')).toContainText('Fixed drug eruption');
  if (process.env.SHOTS) await page.screenshot({ path: `${process.env.SHOTS}/drug-reaction-review.png` });
});

test('hidradenitis and abdominal wound reviews: the HS category drives the ladder; a burst abdomen is an emergency', async ({ page }) => {
  test.setTimeout(150_000);
  await page.route(/\/api\/(?!_lib\/)/, (r) => r.fulfill({ status: 200, contentType: 'application/json', body: '{}' }));
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto('/e2e-harness/condition-review.html?new');
  await page.getByTestId('pick-condition-hidradenitis').click();
  await expect(page.getByRole('heading', { name: /Hidradenitis suppurativa review/ })).toBeVisible();
  const chip = (t: string) => page.locator('button', { hasText: new RegExp(`^${t.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&')}$`) }).first();
  await chip('Left armpit').click();
  await page.getByRole('spinbutton', { name: /^Inflammatory nodules/ }).fill('3');
  await page.getByRole('spinbutton', { name: /^Abscesses/ }).fill('1');
  await page.getByRole('spinbutton', { name: /^Draining tunnels/ }).fill('1');
  await page.getByLabel(/^Hurley stage/).selectOption('II — tunnels and scarring, lesions widely separated');
  await expect(page.getByTestId('working-diagnosis')).toContainText('IHS4 9 (moderate); plan category moderate');
  if (process.env.SHOTS) await page.screenshot({ path: `${process.env.SHOTS}/hs-review.png` });

  await page.goto('/e2e-harness/condition-review.html?new');
  await page.getByTestId('pick-condition-abdominal_wound').click();
  await expect(page.getByRole('heading', { name: /Abdominal wound breakdown review/ })).toBeVisible();
  await page.getByLabel(/^How deep the breakdown goes/).selectOption('Fascia open — bowel / omentum visible or out (burst abdomen)');
  await expect(page.getByText('Burst abdomen — cover the bowel', { exact: false }).first()).toBeVisible();
  if (process.env.SHOTS) await page.screenshot({ path: `${process.env.SHOTS}/abdominal-wound-review.png` });
});

test('the last six reviews open from the picker and build a working diagnosis', async ({ page }) => {
  test.setTimeout(200_000);
  await page.route(/\/api\/(?!_lib\/)/, (r) => r.fulfill({ status: 200, contentType: 'application/json', body: '{}' }));
  await page.setViewportSize({ width: 1280, height: 900 });
  const cases: Array<[string, RegExp, (p: typeof page) => Promise<void>, string]> = [
    ['cleft', /Cleft lip and palate review/, async (p) => { await p.getByLabel(/^Lip\b/).first().selectOption('Unilateral complete'); await p.getByLabel(/^Palate\b/).first().selectOption('Soft palate only'); }, 'Unilateral complete cleft lip'],
    ['congenital_hand', /Congenital hand anomaly review/, async (p) => { await p.getByLabel(/^Main diagnosis/).first().selectOption('Syndactyly — simple (skin only)'); await p.getByLabel(/^Side\b/).first().selectOption('Left'); }, 'Syndactyly — simple (skin only) — left'],
    ['spina_bifida', /Open spina bifida review/, async (p) => { await p.getByLabel(/^Type\b/).first().selectOption('Myelomeningocele (open, neural placode)'); await p.getByLabel(/^Level of the defect/).first().selectOption('Sacral'); }, 'Myelomeningocele — sacral'],
    ['vaginal_atresia', /Vaginal atresia \/ stenosis review/, async (p) => { await p.getByLabel(/^Likely cause/).first().selectOption('Congenital — imperforate hymen'); }, 'imperforate hymen (congenital)'],
    ['scalp_tumour', /Scalp tumour review/, async (p) => { await p.getByLabel(/^Histology/).first().selectOption('Basal cell carcinoma'); }, 'Basal cell carcinoma of the scalp'],
    ['albinism_skin_cancer', /Skin cancer in albinism review/, async (p) => { await p.getByLabel(/^Histology/).first().selectOption('Squamous cell carcinoma'); }, 'in oculocutaneous albinism'],
  ];
  for (const [id, heading, fill, dx] of cases) {
    await page.goto('/e2e-harness/condition-review.html?new');
    await page.getByTestId(`pick-condition-${id}`).click();
    await expect(page.getByRole('heading', { name: heading })).toBeVisible();
    await fill(page);
    await expect(page.getByTestId('working-diagnosis')).toContainText(dx);
    await expect(page.getByText('Complete assessment — nothing missed').first()).toBeVisible();
    await expect(page.getByText('Treatment checklist — nothing missed').first()).toBeVisible();
    if (process.env.SHOTS) await page.screenshot({ path: `${process.env.SHOTS}/review-${id}.png` });
  }
});

test('a chronic leg ulcer review: no compression until the ABPI is in, then full compression for a venous ulcer', async ({ page }) => {
  await page.route(/\/api\/(?!_lib\/)/, (r) => r.fulfill({ status: 200, contentType: 'application/json', body: '{}' }));
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.route(/\/api\/wounds\?/, (r) => {
    const u = r.request().url();
    const body = /action=timeline/.test(u)
      ? [{ id: 1, wound_id: 1, patient_id: 1, assessed_at: '2026-11-01T09:00:00Z', area_cm2: '20.00' }, { id: 2, wound_id: 1, patient_id: 1, assessed_at: '2026-11-15T09:00:00Z', area_cm2: '17.5' }, { id: 3, wound_id: 1, patient_id: 1, assessed_at: '2026-11-29T09:00:00Z', area_cm2: '15.0' }]
      : [{ id: 1, patient_id: 1, label: 'Right leg ulcer', anatomical_location: 'Medial gaiter', status: 'active' }];
    return r.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(body) });
  });
  await page.goto('/e2e-harness/condition-review.html?new');
  await page.getByTestId('pick-condition-leg_ulcer').click();
  await expect(page.getByRole('heading', { name: /Chronic leg ulcer review/ })).toBeVisible();
  await page.getByLabel(/^Leg\b/).first().selectOption('Right');
  await page.getByLabel(/^Ulcer site/).first().selectOption('Gaiter area — medial (above the inner ankle)');
  await page.getByLabel(/^Most likely cause/).first().selectOption('Venous');
  await expect(page.getByTestId('working-diagnosis')).toContainText('Right medial gaiter venous leg ulcer');
  const care = page.getByTestId('condition-care-plan');
  await expect(page.getByText('No compression until the ABPI is measured', { exact: false }).first()).toBeVisible();
  await page.getByLabel(/^ABPI of the ulcer leg/).first().fill('0.92');
  await expect(page.getByTestId('working-diagnosis')).toContainText('ABPI 0.92');
  await expect(page.getByText('Full compression, about 40 mmHg', { exact: false }).first()).toBeVisible();
  await expect(page.getByText('Complete assessment — nothing missed').first()).toBeVisible();
  await expect(page.getByText('Treatment checklist — nothing missed').first()).toBeVisible();
  await care.scrollIntoViewIfNeeded();
  await expect(care.getByTestId('care-diagnosis')).toContainText('venous leg ulcer');
  // The Wound Monitor chart: 25% smaller at 4 weeks — not on track.
  await expect(care.getByTestId('healing-verdict')).toContainText('Only 25% smaller at about 4 weeks');
  await expect(care.getByTestId('care-handout').getByRole('button', { name: 'Print the handout' })).toBeVisible();
  if (process.env.SHOTS) await care.getByTestId('care-healing').screenshot({ path: `${process.env.SHOTS}/leg-ulcer-healing.png` });
  if (process.env.SHOTS) await page.screenshot({ path: `${process.env.SHOTS}/review-leg_ulcer.png`, fullPage: false });
});

test('burns, cellulitis, lymphoedema and keloid reviews open from the picker with the complete assessment', async ({ page }) => {
  test.setTimeout(200_000);
  await page.route(/\/api\/(?!_lib\/)/, (r) => r.fulfill({ status: 200, contentType: 'application/json', body: '{}' }));
  await page.setViewportSize({ width: 1280, height: 900 });
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(String(e)));
  const cases: Array<[string, RegExp]> = [
    ['burns', /Burns review/], ['cellulitis', /Cellulitis \/ abscess \/ necrotising infection review/],
    ['lymphoedema', /Lymphoedema review/], ['keloid_scar', /Keloid \/ hypertrophic scar review/],
  ];
  for (const [id, heading] of cases) {
    await page.goto('/e2e-harness/condition-review.html?new');
    await page.getByTestId(`pick-condition-${id}`).click();
    await expect(page.getByRole('heading', { name: heading })).toBeVisible();
    await expect(page.getByText('Complete assessment — nothing missed').first()).toBeVisible();
    await expect(page.getByText('Treatment checklist — nothing missed').first()).toBeVisible();
    await expect(page.getByTestId('condition-care-plan')).toBeVisible();
    if (process.env.SHOTS) await page.screenshot({ path: `${process.env.SHOTS}/review-${id}.png` });
  }
  expect(errors).toEqual([]);
});

test('donor site review (360 px): a nodule at day 40 asks for an urgent biopsy; the steroid stays blocked until every exclusion and both dates are recorded', async ({ page }) => {
  await page.route(/\/api\/(?!_lib\/)/, (r) => r.fulfill({ status: 200, contentType: 'application/json', body: '{}' }));
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(String(e)));
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto('/e2e-harness/condition-review.html?new');
  await page.getByTestId('pick-condition-donor_site').click();
  await expect(page.getByRole('heading', { name: /Donor site review/ })).toBeVisible();
  const chip = (t: string) => page.locator('button', { hasText: new RegExp(`^${t.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&')}$`) }).first();

  // Day 40, a nodule: the urgent biopsy prompt, with the three specimens.
  await page.getByRole('spinbutton', { name: /^Days since the harvest/ }).fill('40');
  await chip('Nodule or rolled edge').click();
  const biopsy = page.getByTestId('donor-biopsy-prompt');
  await expect(biopsy).toContainText('URGENT biopsy');
  await expect(biopsy).toContainText('NEVER formalin');
  await expect(page.getByText(/Nodule or rolled edge on the donor site: URGENT biopsy/).first()).toBeAttached();
  await expect(page.getByTestId('donor-differential')).not.toContainText('%');

  // Hypergranulation: the steroid is blocked until all five exclusions and both dates.
  await chip('Raised, moist, red overgrown granulation').click();
  const gate = page.getByTestId('donor-steroid-gate');
  await expect(gate).toContainText('BLOCKED');
  const exclusions = [/^Bacterial infection/, /^Mycobacterial infection/, /^Fungal infection/, /^Herpes/, /^Malignancy \(SCC/];
  for (const [i, re] of exclusions.entries()) {
    await page.getByLabel(re).selectOption('Excluded');
    await expect(gate).toContainText('BLOCKED');
    if (i < exclusions.length - 1) await expect(gate).toContainText('not recorded as excluded');
  }
  await expect(gate).not.toContainText('not recorded as excluded');
  await expect(gate).toContainText('No stop date');
  await page.getByLabel(/^Topical steroid: stop date/).fill('2027-01-07');
  await expect(gate).toContainText('BLOCKED');
  await page.getByLabel(/^Topical steroid: review date/).fill('2027-01-05');
  await expect(gate).toContainText('allowed');
  await expect(gate).toContainText('skin thinning');

  // The steroid line is proposed unticked: the clinician accepts it.
  const lines = page.locator('li:has(textarea)');
  const idx = await lines.evaluateAll(ls => ls.findIndex(li => /course of topical corticosteroid —/.test((li.querySelector('textarea') as HTMLTextAreaElement).value)));
  expect(idx).toBeGreaterThanOrEqual(0);
  const line = lines.nth(idx);
  await line.scrollIntoViewIfNeeded();
  const accept = line.getByRole('checkbox', { name: 'Accept this line' });
  await expect(accept).not.toBeChecked();
  await accept.check();
  await expect(accept).toBeChecked();

  // Draft until the owner signs it off, and nothing spills sideways at 360 px.
  await expect(page.getByTestId('donor-site-panel')).toContainText('Draft: awaiting consultant approval');
  const overflow = await page.getByTestId('review-fields').evaluate(el => el.scrollWidth - el.clientWidth);
  expect(overflow).toBeLessThanOrEqual(1);
  if (process.env.SHOTS) await page.getByTestId('donor-site-panel').screenshot({ path: `${process.env.SHOTS}/donor-site-panel-360.png` });
  expect(errors).toEqual([]);
});
