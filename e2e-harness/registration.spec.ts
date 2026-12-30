/**
 * Registering a patient with no phone number and an age instead of a date of
 * birth: the form submits, and the server receives an estimated date of birth
 * marked as estimated.
 */
import { test, expect } from '@playwright/test';

test('register with no phone and an age (estimated date of birth)', async ({ page }) => {
  let created: any = null;
  await page.route(/\/api\/(?!_lib\/)/, async (route) => {
    const req = route.request();
    const u = new URL(req.url());
    const p = u.pathname.replace(/^.*\/api/, '');
    const json = (b: any, status = 200) => route.fulfill({ status, contentType: 'application/json', body: JSON.stringify(b) });
    if (p === '/patients' && req.method() === 'GET') return json({ patients: [] });
    if (p === '/patients' && req.method() === 'POST') { created = req.postDataJSON(); return json({ patient: { id: 99, ...created } }, 201); }
    return json({});
  });
  await page.goto('/e2e-harness/registration.html');

  await page.locator('#reg-hospital-number').fill('PT-55501');
  await expect(page.locator('#reg-hospital-number')).toHaveClass(/border-green-500/);
  await page.getByText('First Name *').locator('..').locator('input').fill('Chinedu');
  await page.getByText('Last Name *').locator('..').locator('input').fill('Okafor');

  // Age instead of date of birth.
  await page.getByRole('radio', { name: 'Age (date of birth not known)' }).click();
  await page.getByLabel('Age in years').fill('34');
  await expect(page.getByText(/Age: about 34 years/)).toBeVisible();
  await expect(page.getByText(/estimated date of birth/)).toBeVisible();

  // Phone left blank: allowed.
  await expect(page.getByLabel('Phone number (optional)')).toHaveValue('');
  await expect(page.getByText(/add it later from the patient’s record/)).toBeVisible();
  if (process.env.SHOTS) await page.screenshot({ path: `${process.env.SHOTS}/registration.png`, fullPage: true });

  page.on('dialog', (d) => d.accept());
  await page.getByRole('button', { name: /Register Patient/ }).click();
  await expect.poll(() => created).not.toBeNull();
  const today = new Date();
  const expected = new Date(today.getFullYear() - 34, today.getMonth(), today.getDate());
  const iso = `${expected.getFullYear()}-${String(expected.getMonth() + 1).padStart(2, '0')}-${String(expected.getDate()).padStart(2, '0')}`;
  expect(created).toMatchObject({ first_name: 'Chinedu', last_name: 'Okafor', date_of_birth: iso, dob_estimated: true });
  expect(created.phone || '').toBe('');
});

test('an in-patient is admitted under the unit chosen, with no phone', async ({ page }) => {
  let created: any = null;
  let admission: any = null;
  await page.route(/\/api\/(?!_lib\/)/, async (route) => {
    const req = route.request();
    const u = new URL(req.url());
    const p = u.pathname.replace(/^.*\/api/, '');
    const json = (b: any, status = 200) => route.fulfill({ status, contentType: 'application/json', body: JSON.stringify(b) });
    if (p === '/call-duty-roster' && u.searchParams.get('action') === 'unit-config') {
      return json({ config: { current_units: [{ key: 'u1', name: 'Unit A' }, { key: 'u2', name: 'Unit B' }] } });
    }
    if (p === '/call-duty-roster' && u.searchParams.get('action') === 'on-call') return json({ shift: { unit_key: 'u1', unit_name: 'Unit A' } });
    if (p === '/patients' && req.method() === 'GET') return json({ patients: [] });
    if (p === '/patients' && req.method() === 'POST') { created = req.postDataJSON(); return json({ patient: { id: 99, ...created } }, 201); }
    if (p === '/admissions' && req.method() === 'POST') { admission = req.postDataJSON(); return json({ admission: { id: 5 } }, 201); }
    return json({});
  });
  await page.goto('/e2e-harness/registration.html');

  await page.locator('#reg-hospital-number').fill('PT-55502');
  await expect(page.locator('#reg-hospital-number')).toHaveClass(/border-green-500/);
  await page.getByText('First Name *').locator('..').locator('input').fill('Ngozi');
  await page.getByText('Last Name *').locator('..').locator('input').fill('Eze');
  await page.getByRole('radio', { name: 'Age (date of birth not known)' }).click();
  await page.getByLabel('Age in years').fill('40');

  await page.getByRole('button', { name: /In-Patient/ }).click();
  const unit = page.getByLabel('Unit *');
  await expect(unit).toHaveValue('PS-UNIT-1'); // the unit on call, pre-selected
  await expect(unit.locator('option', { hasText: 'Unit A — on call now' })).toHaveCount(1);
  await unit.selectOption('PS-UNIT-2');
  await page.getByText('Ward *').locator('..').locator('select').selectOption({ index: 1 });
  await page.getByText('Bed Number *').locator('..').locator('input').fill('7');
  if (process.env.SHOTS) await page.screenshot({ path: `${process.env.SHOTS}/registration-unit.png`, fullPage: true });

  page.on('dialog', (d) => d.accept());
  await page.getByRole('button', { name: /Register & Admit/ }).click();
  await expect.poll(() => admission).not.toBeNull();
  expect(admission.assignedUnit).toBe('PS-UNIT-2');
  expect(created.phone || '').toBe('');
});
