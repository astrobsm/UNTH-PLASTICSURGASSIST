import { test, expect } from '@playwright/test';

const SHOTS = process.env.SHOTS || 'test-results';

// A saved blood count and electrolytes result (synthetic patient, values from a real-format report).
const row = (test_name: string, result_value: string, unit: string, reference_range: string) => ({ test_name, result_value, unit, reference_range, flag: 'normal' });
const FAKE: Record<string, unknown> = {
  '/lab-orders': { labOrders: [] },
  '/investigation-uploads': { uploads: [
    { id: 1, patient_id: '7', upload_type: 'result', status: 'completed', test_name: 'FBC', created_at: new Date().toISOString(),
      results: [row('HGB', '7.4', 'g/dL', '11—16'), row('MCV', '74.1', 'fL', '80—100'), row('MCH', '25.3', 'pg', '27—34'), row('RDW-CV', '32.8', '%', '11—16'),
        row('RBC', '2.88', '10^12/L', '3.5—5.5'), row('WBC', '16.92', '10^9/L', '4—10'), row('NEU%', '78.2', '%', '50—70'), row('LYM%', '15.9', '%', '20—40'), row('PLT', '264', '10^9/L', '100—300')] },
    { id: 2, patient_id: '7', upload_type: 'result', status: 'completed', test_name: 'Electrolytes, urea, creatinine', created_at: new Date().toISOString(),
      results: [row('Sodium', '110', 'mmol/l', '135—145'), row('Potassium', '2.7', 'mmol/l', '3.5—5'), row('Chloride', '87', 'mmol/l', '96—110'), row('Bicarbonate', '24', 'mmol/l', '22—30'), row('Urea', '12', 'mg/dl', '< 40'), row('Creatinine', '-0.9', 'mg/dl', '< 1.6')] },
    { id: 3, patient_id: '7', upload_type: 'result', status: 'completed', test_name: 'LFT, clotting, blood gas', created_at: new Date().toISOString(),
      results: [row('T. BIL', '45', 'umol/L', '3 - 17'), row('D. BIL', '32', 'umol/L', '0 - 5'), row('ALT', '180', 'U/L', '0 - 40'), row('ALP', '120', 'U/L', '40 - 130'),
        row('T. PROTEIN', '82', 'g/L', '60 - 80'), row('ALBUMIN', '24', 'g/L', '35 - 50'), row('Calcium', '1.85', 'mmol/L', '2.20 - 2.60'),
        row('INR', '2.1', '', '0.8 - 1.2'), row('KCCT', '48', 'sec', '25 - 35'), row('Fibrinogen', '0.9', 'g/L', '2 - 4'),
        row('pH', '7.21', '', ''), row('pCO2', '28', 'mmHg', ''), row('HCO3', '11', 'mmol/L', ''), row('BE', '-15', 'mmol/L', ''), row('Lactate', '5.2', 'mmol/L', ''),
        row('HbA1c', '75', 'mmol/mol', ''), row('CRP', '180', 'mg/L', '< 6')] },
  ] },
  '/vital-signs': { vitals: [{ patient_id: '7', weight: 60, date: new Date().toISOString() }] },
};

test('a blood count and electrolytes result get a midpoint review and correction plan', async ({ page }) => {
  test.setTimeout(200_000);
  const errors: string[] = [];
  page.on('pageerror', e => errors.push(`pageerror: ${e.message}`));
  await page.route(/\/api\/(?!_lib\/)/, (r) => {
    const path = new URL(r.request().url()).pathname.replace(/^\/api/, '');
    const hit = Object.keys(FAKE).find((k) => path === k || path.startsWith(`${k}?`));
    r.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(hit ? FAKE[hit] : {}) });
  });
  await page.goto('/e2e-harness/patient-profile.html');
  await expect(page.getByText('Test Patient').first()).toBeVisible({ timeout: 60_000 });
  await page.getByRole('button', { name: /Investigations/ }).first().click();
  await page.getByRole('button', { name: /Available Results \(3\)/ }).click();
  const open = page.getByTestId('lab-review-open');
  await expect(open).toHaveCount(3, { timeout: 60_000 });

  // Electrolytes: the weight comes from the latest vitals; deficits to the midpoint.
  await open.nth(1).click();
  const sheet = page.getByTestId('lab-review');
  await expect(sheet.getByLabel('Weight (kg)')).toHaveValue('60');
  await expect(page.getByTestId('lab-review-alerts')).toContainText('Sodium 110');
  await expect(page.getByTestId('correction-na')).toContainText('= 900 mmol');
  await expect(page.getByTestId('correction-k')).toContainText('520 mmol');
  await expect(sheet).toContainText('Anion gap');
  await expect(sheet).toContainText(/Creatinine.*physically possible/);
  await page.screenshot({ path: `${SHOTS}/lab-review-eucr.png`, fullPage: true });
  // Changing the weight recalculates.
  await sheet.getByLabel('Weight (kg)').fill('70');
  await expect(page.getByTestId('correction-na')).toContainText('1050 mmol');
  await page.getByRole('button', { name: /close/i }).first().click();
  await expect(sheet).toHaveCount(0);

  // Blood count: interpretation and the Hb deficit.
  await open.nth(0).click();
  await expect(page.getByTestId('fbc-interpretation')).toContainText('Severe microcytic hypochromic anaemia');
  await expect(page.getByTestId('fbc-interpretation')).toContainText('Mentzer');
  await expect(page.getByTestId('correction-hb')).toContainText('Ganzoni');
  await page.screenshot({ path: `${SHOTS}/lab-review-fbc.png`, fullPage: true });
  await page.getByRole('button', { name: /close/i }).first().click();
  await expect(sheet).toHaveCount(0);

  // Liver, proteins, calcium, clotting, gas, HbA1c, CRP in one result.
  await open.nth(2).click();
  await expect(sheet.getByTestId('lab-review-table')).toContainText('Clotting profile');
  await expect(sheet.getByTestId('lab-review-table')).toContainText('Calcium (albumin-corrected)');
  await expect(page.getByTestId('correction-albumin')).toContainText('≈ 111 g');
  await expect(page.getByTestId('correction-calcium')).toContainText('10% calcium gluconate');
  await expect(page.getByTestId('correction-inr')).toContainText('FFP 15 mL/kg = 900 mL');
  await expect(page.getByTestId('correction-fibrinogen')).toContainText('cryoprecipitate');
  await expect(page.getByTestId('correction-ph')).toContainText('270 mmol');
  await expect(page.getByTestId('correction-hba1c')).toContainText('mmol/mol');
  await expect(page.getByTestId('panel-liver')).toContainText('R ratio');
  await expect(page.getByTestId('panel-gas')).toContainText('Metabolic acidosis');
  await expect(page.getByTestId('panel-clotting')).toContainText('Surgery readiness');
  await page.screenshot({ path: `${SHOTS}/lab-review-panels.png`, fullPage: true });
  expect(await page.getByTestId('crash').count()).toBe(0);
  expect(errors).toEqual([]);
});
