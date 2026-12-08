/**
 * Patients page: In-patients / Out-patients / Unit 1 / Unit 2 cards; the
 * in-patient views list patients by ward, names A–Z. Synthetic names.
 */
import { test, expect, type Page } from '@playwright/test';

const patient = (id: string, first_name: string, last_name: string) => ({
  id, first_name, last_name, hospital_number: `HN-${id}`, sex: 'female', updated_at: '2026-12-01T00:00:00Z',
});
const PATIENTS = [
  patient('1', 'Zara', 'Okon'), patient('2', 'Amaka', 'Bello'), patient('3', 'Chidi', 'Nnaji'),
  patient('4', 'Bisi', 'Adeyemi'), patient('5', 'Emeka', 'Obi'), patient('6', 'Funmi', 'Ola'),
];
const adm = (patient_id: string, ward_location: string, assigned_unit: string | null) => ({
  id: Number(patient_id) * 10, patient_id, patient_name: 'x', hospital_number: `HN-${patient_id}`,
  ward_location, assigned_unit, status: 'active', admission_date: '2026-12-01',
});
const ADMISSIONS = [
  adm('1', 'Ward 5', 'PS-UNIT-1'), adm('2', 'Ward 5', 'PS-UNIT-1'), adm('4', 'Burns Unit', 'PS-UNIT-1'),
  adm('3', 'Ward 2', 'PS-UNIT-2'), adm('6', 'Ward 9', null),
];
const UNITS = [
  { key: 'u1', name: 'Unit A', consultant_ids: ['c1'] },
  { key: 'u2', name: 'Unit B', consultant_ids: ['c2'] },
];

async function serve(page: Page) {
  await page.route((url) => url.pathname.startsWith('/api/') && !url.pathname.startsWith('/api/_lib/'), async (route) => {
    const u = new URL(route.request().url());
    const p = u.pathname.replace(/^.*\/api/, '');
    const json = (b: any) => route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(b) });
    if (p === '/sync/patients') return json(PATIENTS);
    if (p === '/admissions') return json({ admissions: ADMISSIONS });
    if (p === '/call-duty-roster' && u.searchParams.get('action') === 'unit-config') return json({ config: { units: UNITS, current_units: UNITS } });
    if (p === '/users') return json([]);
    return json({});
  });
}

const names = (page: Page, scope = page.locator('body')) => scope.locator('h3').allInnerTexts();

test('cards count in-, out- and each unit\'s patients; unit views list by ward, A–Z', async ({ page }) => {
  await serve(page);
  await page.goto('/e2e-harness/patients.html');

  await expect(page.getByTestId('view-inpatients')).toContainText('5');
  await expect(page.getByTestId('view-inpatients')).toContainText('In-patients');
  await expect(page.getByTestId('view-outpatients')).toContainText('1');
  await expect(page.getByTestId('view-unit1')).toContainText('3');
  await expect(page.getByTestId('view-unit1')).toContainText('Unit A patients');
  await expect(page.getByTestId('view-unit2')).toContainText('1');
  await expect(page.getByTestId('view-unit2')).toContainText('Unit B patients');

  await page.getByTestId('view-unit1').click();
  const groups = page.getByTestId('ward-group');
  await expect(groups).toHaveCount(2);
  await expect(groups.locator('h2 span:first-child')).toHaveText(['Burns Unit', 'Ward 5']);
  expect(await names(page, groups.nth(1))).toEqual(['Amaka Bello', 'Zara Okon']);
  expect(await names(page, groups.nth(0))).toEqual(['Bisi Adeyemi']);
  // A patient with no allergies or comorbidities showed a stray "0" under the name.
  expect(await groups.nth(1).locator('xpath=.//*[normalize-space(text())="0"]').count()).toBe(0);
  if (process.env.SHOTS) await page.screenshot({ path: `${process.env.SHOTS}/patients-unit-a.png`, fullPage: true });

  await page.getByTestId('view-unit2').click();
  await expect(page.getByTestId('ward-group')).toHaveCount(1);
  expect(await names(page, page.getByTestId('ward-groups'))).toEqual(['Chidi Nnaji']);

  await page.getByTestId('view-inpatients').click();
  await expect(page.getByTestId('ward-groups')).toContainText('1 in-patient has no unit recorded');
  await expect(page.getByTestId('ward-group').locator('h2 span:first-child')).toHaveText(['Burns Unit', 'Ward 2', 'Ward 5', 'Ward 9']);

  await page.getByTestId('view-outpatients').click();
  await expect(page.getByTestId('ward-groups')).toHaveCount(0);
  expect(await names(page)).toEqual(['Emeka Obi']);

  await page.getByTestId('view-outpatients').click(); // tap again: back to all
  await expect(page.locator('h3')).toHaveCount(6);
});
