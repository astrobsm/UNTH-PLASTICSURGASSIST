/**
 * Team links (phase 4), fictional patient, the server faked with page.route:
 *  - a doctor makes a link from the slideshow; the copy that leaves the device
 *    has no photographs and no sensitive condition;
 *  - that same copy, opened by a link holder: wrong PIN explained, right PIN
 *    shows the read-only deck (no download, no share), a newer copy arrives
 *    while it is open, and nothing runs off the screen at 1280 or 360 px.
 * The real server rules are tested on Postgres (src/test/briefingLinksDb.test.ts).
 */
import { test, expect, type Page } from '@playwright/test';

const SHOTS = process.env.BRIEFING_SHOTS;
const TOKEN = 'tokE2E' + 'b'.repeat(40);

/** The deck harness with an HIV line added to the record, and a fake list/create/publish server. */
async function staffDeck(page: Page, width: number, height: number) {
  const calls: { url: string; body: any }[] = [];
  let links: any[] = [];
  await page.route('**/briefing-links**', async (route) => {
    const req = route.request();
    const body = req.postDataJSON?.() ?? null;
    calls.push({ url: req.url(), body });
    if (req.method() === 'GET') return route.fulfill({ json: { links, published_at: null } });
    if (req.url().includes('action=create')) {
      links = [{ id: 1, label: body.label, created_by_name: 'Dr Test Registrar', created_at: new Date().toISOString(), expires_at: new Date(Date.now() + 7 * 864e5).toISOString(), failed_total: 0, locked_until: null, revoked_at: null, revoked_by_name: null, revoke_reason: null, open_count: 0, last_opened_at: null, status: 'active' }];
      return route.fulfill({ status: 201, json: { ok: true, id: 1, token: TOKEN, expires_at: links[0].expires_at, ends_at_discharge: true } });
    }
    return route.fulfill({ json: { ok: true, stored: true } });
  });
  // The API client refuses to send without a sign-in token; the fake server ignores it.
  await page.addInitScript(() => localStorage.setItem('auth_token', 'harness-token'));
  await page.setViewportSize({ width, height });
  await page.goto('/e2e-harness/briefing-deck.html');
  await expect(page.getByTestId('briefing-deck')).toBeVisible();
  await page.evaluate(() => {
    const r = (window as any).__record;
    (window as any).__record = { ...r, patient: { ...r.patient, comorbidities: 'Type 2 diabetes, HIV on TLD' } };
  });
  // The overview shows every slide: the staff deck has the HIV line.
  await page.keyboard.press('g');
  await expect(page.getByTestId('briefing-deck')).toContainText('HIV on TLD');
  await page.keyboard.press('Escape');
  await expect(page.getByTestId('overview-slide')).toHaveCount(0);
  return { calls, setLinks: (l: any[]) => { links = l; } };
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
  test(`a doctor makes a link and the link holder opens it (${w} px)`, async ({ page, context }) => {
    const server = await staffDeck(page, w, h);
    await page.getByTestId('team-link-open').click();
    await expect(page.getByTestId('team-link-form')).toBeVisible();
    await page.getByTestId('team-link-label').fill('Ward 2 nurses');
    await page.getByTestId('team-link-pin-input').fill('4821');
    if (SHOTS) await page.screenshot({ path: `${SHOTS}/share-form-${w}.png` });
    await noSideways(page);
    await page.getByTestId('team-link-create').click();
    await expect(page.getByTestId('team-link-made')).toBeVisible();
    await expect(page.getByTestId('team-link-pin')).toHaveText('4821');
    await expect(page.getByTestId('team-link-url')).toContainText(`/team-briefing/${TOKEN}`);
    const wa = decodeURIComponent((await page.getByTestId('team-link-whatsapp').getAttribute('href'))!);
    expect(wa).toContain(TOKEN); expect(wa).not.toContain('4821');
    await expect(page.getByTestId('team-link-list')).toContainText('Ward 2 nurses');
    if (SHOTS) await page.screenshot({ path: `${SHOTS}/share-made-${w}.png` });
    await noSideways(page);

    const created = server.calls.find((c) => c.url.includes('action=create'))!;
    const copy = created.body.copy;
    const text = JSON.stringify(copy);
    expect(text).not.toMatch(/data:image|HIV|TLD/);
    expect(text).toMatch(/shown only to signed-in staff/);

    // A record change while the link is live is published (filtered too).
    await page.keyboard.press('Escape');
    await page.evaluate(() => {
      const r = (window as any).__record;
      (window as any).__record = { ...r, wardRounds: [...r.wardRounds, { id: 11, round_date: '2026-12-20', reviewing_doctor: 'Dr Test Consultant', clinical_notes: 'Graft take about 95 percent.' }] };
    });
    await expect.poll(() => server.calls.filter((c) => c.url.includes('action=publish')).length).toBeGreaterThanOrEqual(1);
    const published = server.calls.filter((c) => c.url.includes('action=publish')).at(-1)!.body.copy;
    expect(JSON.stringify(published)).toContain('Graft take about 95 percent.');
    expect(JSON.stringify(published)).not.toMatch(/data:image|HIV/);
    const before = server.calls.filter((c) => c.url.includes('action=publish')).length;
    await page.waitForTimeout(1500); // several rebuilds, nothing new to send
    expect(server.calls.filter((c) => c.url.includes('action=publish')).length).toBe(before);

    // ── The link holder, on another page, gets that same copy. ──
    const holder = await context.newPage();
    let served = copy; let publishedAt = '2026-12-20T09:05:00.000Z'; const opens: any[] = [];
    await holder.route('**/briefing-links**', async (route) => {
      const body = route.request().postDataJSON();
      opens.push(body);
      if (body.pin !== '4821') return route.fulfill({ json: { ok: false, error: 'wrong_pin', tries_left: 5 - opens.filter((o) => o.pin !== '4821').length } });
      if (body.since === publishedAt) return route.fulfill({ json: { ok: true, unchanged: true, published_at: publishedAt } });
      return route.fulfill({ json: { ok: true, briefing: served, published_at: publishedAt } });
    });
    await holder.setViewportSize({ width: w, height: h });
    await holder.goto('/e2e-harness/team-briefing.html?refresh=400');
    await holder.getByTestId('team-briefing-pin').fill('1111');
    await holder.getByTestId('team-briefing-open').click();
    await expect(holder.getByTestId('team-briefing-message')).toHaveText(/4 more tries/);
    if (SHOTS) await holder.screenshot({ path: `${SHOTS}/holder-gate-${w}.png` });
    await noSideways(holder);
    await holder.getByTestId('team-briefing-pin').fill('4821');
    await holder.getByTestId('team-briefing-open').click();
    await expect(holder.getByTestId('briefing-deck')).toBeVisible();
    await expect(holder.getByTestId('briefing-updated')).toContainText(/Published .* read-only/);
    await expect(holder.getByTestId('deck-download')).toHaveCount(0);
    await expect(holder.getByTestId('team-link-open')).toHaveCount(0);
    await expect(holder.locator('img')).toHaveCount(0);

    // Every slide fits; screenshots of each.
    const n = Number((await holder.getByTestId('slide-counter').innerText()).split('/')[1]);
    expect(n).toBe(copy.slides.length);
    for (let i = 1; i <= n; i++) {
      await expect(holder.getByTestId('slide-counter')).toHaveText(`${i} / ${n}`);
      const body = holder.getByTestId('briefing-stage').getByTestId('slide-body');
      await expect.poll(async () => body.evaluate((el) => el.scrollHeight - el.clientHeight), { message: `slide ${i} overflows` }).toBeLessThanOrEqual(1);
      if (SHOTS && (i <= 3 || i === n)) { await holder.waitForTimeout(300); await holder.screenshot({ path: `${SHOTS}/holder-${w}-${String(i).padStart(2, '0')}.png` }); }
      if (i < n) await holder.keyboard.press('ArrowRight');
    }
    await noSideways(holder);

    // A newer copy arrives while it is open; the viewer stays on the same slide.
    await holder.keyboard.press('Home'); await holder.keyboard.press('ArrowRight');
    const at = await holder.getByTestId('briefing-stage').getByTestId('briefing-slide').getAttribute('data-slide-id');
    served = published; publishedAt = '2026-12-20T09:20:00.000Z';
    await expect.poll(() => opens.filter((o) => o.since === '2026-12-20T09:20:00.000Z').length, { timeout: 10_000 }).toBeGreaterThanOrEqual(1);
    await expect(holder.getByTestId('briefing-stage').getByTestId('briefing-slide')).toHaveAttribute('data-slide-id', at!);
    await expect(holder.getByTestId('slide-counter')).toHaveText(new RegExp(`/ ${published.slides.length}$`));
    await holder.keyboard.press('g');
    await expect(holder.getByTestId('briefing-deck')).toContainText('Graft take about 95 percent.');
  });
}
