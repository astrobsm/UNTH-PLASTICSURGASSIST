/** Finishing the discharge ("Save and send for approval", testid discharge-finish) records the discharge and closes the admission — after a confirmation. */
import { test, expect } from '@playwright/test';

test('complete discharge: confirm, record the summary, close the admission', async ({ page }) => {
  const seen: Array<{ method: string; path: string; body: any }> = [];
  // Not /api/_lib/: the app imports shared rules from there as source modules.
  await page.route(/\/api\/(?!_lib\/)/, async (route) => {
    const req = route.request();
    const u = new URL(req.url());
    const p = u.pathname.replace(/^.*\/api/, '');
    const body = req.method() === 'GET' ? null : req.postDataJSON();
    seen.push({ method: req.method(), path: p + u.search, body });
    const json = (b: any, status = 200) => route.fulfill({ status, contentType: 'application/json', body: JSON.stringify(b) });
    if (p === '/admissions' && req.method() === 'GET') return json({ admissions: [{ id: 42, patient_id: 7, admission_date: '2026-11-28', admitting_diagnosis: 'Ascending cellulitis', status: 'active' }] });
    if (p === '/discharge-summaries') return json({ discharge: { id: 5 } }, 201);
    if (p === '/admissions/42') return json({ admission: { id: 42, status: 'discharged' } });
    return json({});
  });
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(String(e)));
  await page.goto('/e2e-harness/discharge.html');
  // Wait until the plan has been built from the record, then go to the last step.
  await expect(page.getByTestId('discharge-rebuild')).toContainText('Rebuild from latest record', { timeout: 120_000 });
  await page.getByRole('button', { name: 'Step 3' }).click();
  await expect(page.getByTestId('discharge-finish')).toHaveText('Save and send for approval');
  let asked = '';
  page.once('dialog', (d) => { asked = d.message(); d.dismiss(); });
  await page.getByTestId('discharge-finish').click();
  await expect.poll(() => asked).toMatch(/closes the current admission/);
  // Declined: nothing is sent.
  expect(seen.some((s) => s.path === '/admissions/42')).toBe(false);

  page.once('dialog', (d) => d.accept());
  await page.getByTestId('discharge-finish').click();
  await page.waitForFunction(() => (window as any).__outcome);
  const summary = seen.find((s) => s.path === '/discharge-summaries')!;
  expect(summary.method).toBe('POST');
  expect(summary.body).toMatchObject({ patient_id: '7', admission_id: 42, status: 'pending_approval', patient_name: 'Onovo Ugwu' });
  const close = seen.find((s) => s.path === '/admissions/42')!;
  expect(close.method).toBe('PUT');
  expect(close.body).toMatchObject({ status: 'discharged' });
  expect(await page.evaluate(() => (window as any).__outcome)).toMatchObject({ admissionClosed: true, summaryRecorded: true, queued: false });
  expect(errors).toEqual([]);
});
