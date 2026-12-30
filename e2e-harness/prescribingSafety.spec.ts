/**
 * The prescribing safety screen in a real browser: nothing can be saved or
 * printed until the screen is ticked and saved; a medicine to avoid needs a
 * reason; the reason travels with that medicine; and the screen, once saved,
 * is the patient's on any device.
 */
import { test, expect, type Page } from '@playwright/test';

const PAGE = '/e2e-harness/prescribing-safety.html';

async function serve(page: Page, store: { screen: any }) {
  await page.addInitScript(() => localStorage.setItem('auth_token', 'test-token'));
  await page.route(/\/api\/(?!_lib\/)/, async (route) => {
    const req = route.request();
    const json = (b: any, status = 200) => route.fulfill({ status, contentType: 'application/json', body: JSON.stringify(b) });
    if (!/prescribing-screen/.test(req.url())) return json({});
    if (req.method() === 'POST') {
      const b = req.postDataJSON();
      store.screen = { conditions: b.conditions, otherAllergies: b.other_allergies, screenedBy: 'Dr Douglas', screenedAt: '2026-12-02T10:00:00Z' };
      return json({ screen: store.screen }, 201);
    }
    return json({ screen: store.screen, history: [] });
  });
}

async function addDrug(page: Page, search: string, resultName: RegExp) {
  await page.getByPlaceholder('Search any medicine by generic or brand name…').fill(search);
  await page.getByRole('button', { name: resultName }).first().click();
  await page.getByRole('button', { name: 'Add to prescription' }).click();
}

test('screen first, then an avoid needs a reason, and the reason is kept with the medicine', async ({ page }) => {
  const store = { screen: null as any };
  await serve(page, store);
  await page.goto(PAGE);

  // The screen is required, and pre-filled from the recorded allergy (Septrin).
  await expect(page.getByText('Prescribing safety screen — required before prescribing')).toBeVisible();
  await expect(page.getByLabel(/Sulfonamide \(sulfa\) allergy/)).toBeChecked();
  await page.getByLabel(/^Peptic ulcer disease/).check();
  await page.getByLabel(/^G6PD status not known/).check();
  const save = page.getByRole('button', { name: 'Save safety screen' });
  await expect(save).toBeDisabled();                       // until confirmed
  await page.getByLabel(/I have asked about each of these conditions/).check();
  await save.click();
  await expect(page.getByText('Safety screen', { exact: true })).toBeVisible();
  expect(store.screen.conditions).toEqual(expect.arrayContaining(['sulfa_allergy', 'peptic_ulcer', 'g6pd_unknown']));

  // Diclofenac in peptic ulcer disease: AVOID, and Save stays disabled until a reason is given.
  await addDrug(page, 'diclofenac', /Diclofenac/);
  await expect(page.getByText(/Diclofenac Sodium — Peptic ulcer disease/)).toBeVisible();
  const saveRx = page.getByRole('button', { name: 'Save', exact: true });
  await expect(saveRx).toBeDisabled();
  await expect(page.getByRole('button', { name: /PDF/ })).toBeDisabled();
  await page.getByLabel(/Reason to prescribe Diclofenac Sodium despite Peptic ulcer disease/).fill('Short course with omeprazole cover; opioid not tolerated');
  await expect(saveRx).toBeEnabled();
  await saveRx.click();
  const saved: any = await page.waitForFunction(() => window.__saved).then((h) => h.jsonValue());
  expect(saved.items[0].notes).toContain('SAFETY OVERRIDE — prescribed despite Peptic ulcer disease / previous GI bleed: Short course with omeprazole');
  expect(saved.notes).toMatch(/Safety screen: .*Peptic ulcer disease/);
  if (process.env.SHOTS) await page.screenshot({ path: `${process.env.SHOTS}/prescribing-safety.png`, fullPage: true });
});

test('a screen already saved (on any device) is used as it is', async ({ page }) => {
  const store = { screen: { conditions: ['g6pd_deficient'], otherAllergies: '', screenedBy: 'Dr Obi', screenedAt: '2026-12-01T09:00:00Z' } };
  await serve(page, store);
  await page.goto(PAGE);
  await expect(page.getByText('G6PD deficiency', { exact: true })).toBeVisible();
  await expect(page.getByText(/Screened by Dr Obi/)).toBeVisible();
  await addDrug(page, 'co-trimoxazole', /Co-trimoxazole/);
  await expect(page.getByText(/avoid/i).first()).toBeVisible();
  await expect(page.getByText(/Oxidant drug — causes haemolysis in G6PD deficiency/)).toBeVisible();
  await expect(page.getByRole('button', { name: 'Save', exact: true })).toBeDisabled();
});
