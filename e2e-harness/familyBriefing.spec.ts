/**
 * Family link (phase 5), fictional patient, the server faked with page.route:
 *  - a doctor ticks consent and makes a family link from the slideshow; the
 *    frozen copy has no photographs, no sensitive condition and no notes;
 *  - the REAL family page (family-briefing.html) opens it: openings left,
 *    wrong PIN, right PIN, read-only deck with no notes and no download, the
 *    second opening works and the third is refused; it never loads the EMR;
 *    nothing runs off the screen at 1280 or 360 px.
 * The real two-openings rule is tested on Postgres (briefingFamilyDb.test.ts).
 */
import { test, expect, type Page } from '@playwright/test';

const SHOTS = process.env.BRIEFING_SHOTS;
const TOKEN = 'famE2E' + 'd'.repeat(40);

async function makeFamilyCopy(page: Page, w: number, h: number) {
  const calls: { url: string; body: any }[] = [];
  await page.route('**/briefing-links**', async (route) => {
    const req = route.request();
    const body = req.postDataJSON?.() ?? null;
    calls.push({ url: req.url(), body });
    if (req.method() === 'GET') return route.fulfill({ json: { links: [], published_at: null } });
    if (req.url().includes('action=family-create')) {
      return route.fulfill({ status: 201, json: { ok: true, id: 1, token: TOKEN, expires_at: new Date(Date.now() + 7 * 864e5).toISOString(), max_views: 2 } });
    }
    return route.fulfill({ json: { ok: true, stored: false } });
  });
  await page.addInitScript(() => localStorage.setItem('auth_token', 'harness-token'));
  await page.setViewportSize({ width: w, height: h });
  await page.goto('/e2e-harness/briefing-deck.html');
  await expect(page.getByTestId('briefing-deck')).toBeVisible();
  await page.evaluate(() => {
    const r = (window as any).__record;
    (window as any).__record = { ...r, patient: { ...r.patient, comorbidities: 'Type 2 diabetes, HIV on TLD' } };
  });
  await page.keyboard.press('g');
  await expect(page.getByTestId('briefing-deck')).toContainText('HIV on TLD');
  await page.keyboard.press('Escape');

  await page.getByTestId('team-link-open').click();
  await page.getByTestId('share-tab-family').click();
  await expect(page.getByTestId('family-link-form')).toBeVisible();
  await page.getByTestId('family-link-label').fill("Patient's sister");
  await page.getByTestId('family-link-pin-input').fill('2580');
  await expect(page.getByTestId('family-link-create')).toBeDisabled();
  await page.getByTestId('family-link-consent').check();
  if (SHOTS) await page.screenshot({ path: `${SHOTS}/family-form-${w}.png` });
  await page.getByTestId('family-link-create').click();
  await expect(page.getByTestId('family-link-made')).toBeVisible();
  await expect(page.getByTestId('family-link-pin')).toHaveText('2580');
  if (SHOTS) await page.screenshot({ path: `${SHOTS}/family-made-${w}.png` });
  await noSideways(page);
  return calls.find((c) => c.url.includes('action=family-create'))!.body;
}

async function noSideways(page: Page) {
  const vw = page.viewportSize()!.width;
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(vw);
  const boxes = await page.locator('button:visible, a:visible').evaluateAll((els) => els.map((e) => {
    const r = e.getBoundingClientRect(); return { l: r.left, r: r.right, h: r.height, name: e.getAttribute('aria-label') || (e as HTMLElement).innerText };
  }));
  for (const b of boxes) {
    expect(b.r, `${b.name} off screen`).toBeLessThanOrEqual(vw + 0.5);
    expect(b.l, `${b.name} off screen`).toBeGreaterThanOrEqual(-0.5);
    expect(b.h, `${b.name} smaller than 44 px`).toBeGreaterThanOrEqual(43.5);
  }
}

for (const [w, h] of [[1280, 800], [360, 740]] as const) {
  test(`a doctor makes a family link and the family opens it twice, not three times (${w} px)`, async ({ page, context }) => {
    const sent = await makeFamilyCopy(page, w, h);
    expect(sent).toMatchObject({ label: "Patient's sister", pin: '2580', consent: true, days: 7 });
    const copy = sent.copy;
    expect(copy.audience).toBe('family');
    expect(JSON.stringify(copy)).not.toMatch(/data:image|HIV|TLD/);
    expect(copy.slides.every((s: any) => s.notes.length === 0)).toBe(true);

    // ── The family, on the real family page. A tiny fake of the server's rules. ──
    const fam = await context.newPage();
    let used = 0; const log: string[] = [];
    await fam.route('**/briefing-links**', async (route) => {
      const url = route.request().url(); const body = route.request().postDataJSON();
      if (url.includes('family-status')) return route.fulfill({ json: used >= 2 ? { ok: false, error: 'used_up' } : { ok: true, needs_pin: true, views_left: 2 - used, expires_at: '2026-12-30T00:00:00Z' } });
      if (used >= 2) { log.push('used_up'); return route.fulfill({ json: { ok: false, error: 'used_up' } }); }
      if (body.pin !== '2580') { log.push('wrong_pin'); return route.fulfill({ json: { ok: false, error: 'wrong_pin', tries_left: 4 } }); }
      used++; log.push('opened');
      return route.fulfill({ json: { ok: true, briefing: copy, views_left: 2 - used, shared_at: '2026-12-20T09:00:00Z' } });
    });
    const loaded: string[] = [];
    fam.on('request', (r) => loaded.push(r.url()));
    await fam.setViewportSize({ width: w, height: h });
    await fam.goto(`/family-briefing.html?t=${TOKEN}`);
    await expect(fam.getByTestId('family-views-left')).toContainText('2 more times');
    await fam.getByTestId('family-pin').fill('1111');
    await fam.getByTestId('family-open').click();
    await expect(fam.getByTestId('family-message')).toContainText('4 more tries');
    if (SHOTS) await fam.screenshot({ path: `${SHOTS}/family-gate-${w}.png` });
    await noSideways(fam);
    await fam.getByTestId('family-pin').fill('2580');
    await fam.getByTestId('family-open').click();
    await expect(fam.getByTestId('briefing-deck')).toBeVisible();
    await expect(fam.getByTestId('briefing-updated')).toContainText(/Shared .* read-only/);
    await expect(fam.getByTestId('notes-toggle')).toHaveCount(0);
    await expect(fam.getByTestId('deck-download')).toHaveCount(0);
    await expect(fam.getByTestId('team-link-open')).toHaveCount(0);
    await expect(fam.locator('img')).toHaveCount(0);
    await fam.keyboard.press('n');
    await expect(fam.getByTestId('briefing-notes')).toHaveCount(0);

    const n = Number((await fam.getByTestId('slide-counter').innerText()).split('/')[1]);
    expect(n).toBe(copy.slides.length);
    for (let i = 1; i <= n; i++) {
      await expect(fam.getByTestId('slide-counter')).toHaveText(`${i} / ${n}`);
      const body = fam.getByTestId('briefing-stage').getByTestId('slide-body');
      await expect.poll(async () => body.evaluate((el) => el.scrollHeight - el.clientHeight), { message: `slide ${i} overflows` }).toBeLessThanOrEqual(1);
      if (SHOTS && (i <= 2 || i === n)) { await fam.waitForTimeout(300); await fam.screenshot({ path: `${SHOTS}/family-${w}-${String(i).padStart(2, '0')}.png` }); }
      if (i < n) await fam.keyboard.press('ArrowRight');
    }
    await noSideways(fam);

    // The family page loaded none of the EMR.
    const appModules = loaded.filter((u) => /\/src\/(App\.tsx|main\.tsx|services\/apiClient|db\/|services\/offlineManager|services\/briefing\/(share|load|buildBriefing))/.test(u) || /dexie|pptxgenjs/.test(u));
    expect(loaded.some((u) => u.includes('/src/family/main.tsx'))).toBe(true); // the check saw real module loads
    expect(appModules).toEqual([]);

    // Close: one opening left. Second visit opens; the third is refused before any PIN.
    await fam.getByTestId('briefing-close').click();
    await expect(fam.getByTestId('family-closed')).toContainText('1 more time.');
    await fam.reload();
    await expect(fam.getByTestId('family-views-left')).toContainText('1 more time;');
    await fam.getByTestId('family-pin').fill('2580');
    await fam.getByTestId('family-open').click();
    await expect(fam.getByTestId('briefing-deck')).toBeVisible();
    await fam.reload();
    await expect(fam.getByTestId('family-refused')).toContainText('opened twice');
    await expect(fam.getByTestId('family-pin')).toHaveCount(0);
    if (SHOTS) await fam.screenshot({ path: `${SHOTS}/family-used-up-${w}.png` });
    expect(log).toEqual(['wrong_pin', 'opened', 'opened']);
  });
}
