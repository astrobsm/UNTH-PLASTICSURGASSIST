/** "Complete Discharge" records the discharge and closes the admission — after a confirmation. */
import { test, expect } from '@playwright/test';

test('complete discharge: confirm, record the summary, close the admission', async ({ page }) => {
  const seen: Array<{ method: string; path: string; body: any }> = [];
  await page.route(/\/api\//, async (route) => {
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
  await page.goto('/e2e-harness/discharge.html');
  for (let i = 0; i < 3; i++) {
    const next = page.getByRole('button', { name: 'Next' });
    if (await next.isVisible()) await next.click();
  }
  let asked = '';
  page.once('dialog', (d) => { asked = d.message(); d.dismiss(); });
  await page.getByRole('button', { name: 'Complete Discharge' }).click();
  await expect.poll(() => asked).toMatch(/closes the current admission/);
  // Declined: nothing is sent.
  expect(seen.some((s) => s.path === '/admissions/42')).toBe(false);

  page.once('dialog', (d) => d.accept());
  await page.getByRole('button', { name: 'Complete Discharge' }).click();
  await page.waitForFunction(() => (window as any).__outcome);
  const summary = seen.find((s) => s.path === '/discharge-summaries')!;
  expect(summary.method).toBe('POST');
  expect(summary.body).toMatchObject({ patient_id: '7', admission_id: 42, status: 'pending_approval', patient_name: 'Onovo Ugwu' });
  const close = seen.find((s) => s.path === '/admissions/42')!;
  expect(close.method).toBe('PUT');
  expect(close.body).toMatchObject({ status: 'discharged' });
  expect(await page.evaluate(() => (window as any).__outcome)).toMatchObject({ admissionClosed: true, summaryRecorded: true, queued: false });
});
