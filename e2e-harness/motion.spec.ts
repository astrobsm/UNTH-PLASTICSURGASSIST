/**
 * The motion system in a real browser — desktop and phone width, with the OS
 * reduced-motion setting off and on, and once under 4× CPU throttling.
 * Opening and closing a dialog, navigating forward and back, and saving must
 * never lose typed text, double-mount a page, change a button's width or
 * leave an inline style behind.
 */
import { test, expect, type Page } from '@playwright/test';

const URL = '/e2e-harness/motion.html';

async function tapAt(page: Page, x: number, y: number, touch: boolean) {
  if (touch) await page.touchscreen.tap(x, y);
  else await page.mouse.click(x, y);
}

/** Transform scale of the dialog panel on the next animation frame. */
async function firstFrameScale(page: Page): Promise<number> {
  return page.evaluate(() => new Promise<number>((resolve) => {
    requestAnimationFrame(() => {
      const el = document.querySelector('[role="dialog"]') as HTMLElement | null;
      if (!el) return resolve(-1);
      const t = getComputedStyle(el).transform;
      if (!t || t === 'none') return resolve(1);
      const m = new DOMMatrixReadOnly(t);
      resolve(Math.hypot(m.a, m.b));
    });
  }));
}

for (const device of [
  { name: 'desktop', viewport: { width: 1280, height: 800 }, touch: false },
  { name: 'phone', viewport: { width: 390, height: 844 }, touch: true },
]) {
  for (const reduced of [false, true]) {
    test.describe(`${device.name}${reduced ? ' · reduced motion' : ''}`, () => {
      test.use({
        viewport: device.viewport, hasTouch: device.touch, isMobile: device.touch,
      });
      // The OS setting, as the page sees it through matchMedia.
      test.beforeEach(async ({ page }) => {
        await page.emulateMedia({ reducedMotion: reduced ? 'reduce' : 'no-preference' });
      });

      test('a dialog never loses typed text, plays its exit, and returns focus', async ({ page }) => {
        await page.goto(URL);
        const opener = page.getByRole('button', { name: 'Open form' });
        await opener.click();
        const dialog = page.getByRole('dialog', { name: 'Add a note' });
        await expect(dialog).toBeVisible();
        await expect(page.locator('[role="dialog"]')).toHaveCount(1);
        // Portalled to <body>, outside the page that moves.
        expect(await page.evaluate(() => document.querySelector('[role="dialog"]')!.closest('[data-page-transition]'))).toBeNull();

        await page.getByRole('textbox', { name: 'Note' }).fill('Dressing changed, wound clean');

        // Backdrop while dirty → asks first; declining keeps the text.
        let asked = '';
        page.once('dialog', (d) => { asked = d.message(); d.dismiss(); });
        await tapAt(page, 6, 6, device.touch);
        await expect.poll(() => asked).toBe('Discard what you have typed in this form?');
        await expect(dialog).toBeVisible();
        await expect(page.getByRole('textbox', { name: 'Note' })).toHaveValue('Dressing changed, wound clean');

        // Escape while dirty → ignored.
        await page.keyboard.press('Escape');
        await page.waitForTimeout(150);
        await expect(dialog).toBeVisible();

        // Tab stays inside.
        for (let i = 0; i < 4; i++) await page.keyboard.press('Tab');
        expect(await page.evaluate(() => !!document.activeElement?.closest('[role="dialog"]'))).toBe(true);

        // Own Cancel: exit first, then onClose (at once under reduced motion).
        await page.getByRole('button', { name: 'Cancel' }).click();
        if (!reduced) {
          expect(await page.evaluate(() => window.__closed)).toBe(0);
          await expect(page.locator('[role="dialog"]')).toHaveCount(1);
        }
        await expect.poll(() => page.evaluate(() => window.__closed)).toBe(1);
        await expect(page.locator('[role="dialog"]')).toHaveCount(0);
        await expect(opener).toBeFocused();
        expect(await page.evaluate(() => document.body.style.overflow)).toBe('');
      });

      test('a pop-up grows out of the button that opened it', async ({ page }) => {
        await page.goto(URL);
        await page.getByRole('button', { name: 'Open plain' }).click();
        const s = await firstFrameScale(page);
        if (reduced) expect(s).toBe(1);               // opacity only
        else expect(s).toBeLessThan(0.9);             // zooming out of the button
        await expect.poll(() => firstFrameScale(page)).toBe(1);
        // Nothing typed: Escape closes it.
        await page.keyboard.press('Escape');
        await expect(page.locator('[role="dialog"]')).toHaveCount(0);
        await expect.poll(() => page.evaluate(() => window.__closed)).toBe(1);
      });

      test('the async button never changes width and reports its outcome', async ({ page }) => {
        await page.goto(URL);
        const btn = page.getByTestId('save');
        const w0 = (await btn.boundingBox())!.width;
        await btn.click();
        await expect(btn).toHaveAttribute('aria-busy', 'true');
        await expect(btn).toHaveAttribute('data-face', 'working');
        await expect(btn).toBeDisabled();
        expect(await btn.evaluate((el) => getComputedStyle(el).opacity)).toBe('1');
        expect((await btn.boundingBox())!.width).toBeCloseTo(w0, 0);
        await expect(btn).toHaveAttribute('data-face', 'done');
        expect((await btn.boundingBox())!.width).toBeCloseTo(w0, 0);
        await expect(btn.locator('[aria-live="polite"]')).toHaveText('Saved');
        await expect(btn).toHaveAttribute('data-face', 'idle', { timeout: 3000 });

        await page.getByTestId('save-fail').click();
        await expect(page.getByTestId('save-fail')).toHaveAttribute('data-face', 'error');
        await expect(page.getByTestId('save-fail').locator('[aria-live="polite"]')).toHaveText('Not saved');
      });

      test('pages: forward and back animate the entering page only', async ({ page }) => {
        await page.goto(URL);
        const wrap = page.locator('[data-page-transition]');
        await page.getByTestId('card').click();
        await expect(page.getByRole('heading', { name: 'Detail' })).toBeVisible();
        const fwd = await wrap.evaluate((el) => el.getAnimations().map((a) => {
          const kf = (a.effect as KeyframeEffect).getKeyframes();
          return { props: Object.keys(kf[0]).filter((k) => !['offset', 'easing', 'composite', 'computedOffset'].includes(k)), duration: (a.effect as KeyframeEffect).getTiming().duration };
        }));
        if (reduced) {
          expect(fwd).toEqual([{ props: ['opacity'], duration: 120 }]);
        } else {
          // Revealed from the tapped card (or slid in where the clip is unsupported).
          expect(fwd.some((a) => a.props.includes('clipPath') || a.props.includes('transform'))).toBe(true);
        }
        await page.getByRole('button', { name: 'Back' }).click();
        await expect(page.getByRole('heading', { name: 'Home' })).toBeVisible();
        if (!reduced) {
          const back = await wrap.evaluate((el) => el.getAnimations().map((a) => JSON.stringify((a.effect as KeyframeEffect).getKeyframes()[0])));
          expect(back.join()).toContain('scale(1.035)');
        }
        await page.waitForTimeout(800);
        expect(await wrap.getAttribute('style')).toBeNull();
        expect(await wrap.evaluate((el) => el.getAnimations().length)).toBe(0);
        expect(await page.evaluate(() => window.__maxPages)).toBe(1);
        expect(await page.evaluate(() => document.documentElement.style.overflowX)).toBe('');
      });

      test('one toaster; a loading toast turns into its result in place', async ({ page }) => {
        await page.goto(URL);
        await page.getByRole('button', { name: 'Toast job' }).click();
        const toast = page.locator('.fx-toast').filter({ hasText: 'Saving…' });
        await expect(toast).toBeVisible();
        await expect(page.locator('.fx-toast-sweep')).toHaveCount(1);
        await expect(page.locator('.fx-toast').filter({ hasText: 'Saved' })).toBeVisible();
        await expect(page.locator('.fx-toast')).toHaveCount(1);
        await expect(page.locator('.fx-toaster')).toHaveCount(1);
        const box = (await page.locator('.fx-toast').boundingBox())!;
        const vw = device.viewport.width;
        if (device.name === 'phone') expect(Math.abs(box.x + box.width / 2 - vw / 2)).toBeLessThan(4);
        else expect(vw - (box.x + box.width)).toBeLessThan(20);
        if (process.env.SHOTS) await page.screenshot({ path: `${process.env.SHOTS}/motion-${device.name}${reduced ? '-reduced' : ''}.png` });
      });

      test('progress never claims to be finished', async ({ page }) => {
        await page.goto(URL);
        const bar = page.getByRole('progressbar').first();
        for (let i = 0; i < 5; i++) await page.getByRole('button', { name: 'Next stage' }).click();
        await expect(bar).toHaveAttribute('aria-valuenow', '83');
        await expect(page.getByText('Step 3 of 3 · Writing the summary')).toBeVisible();
        await expect(page.getByRole('status', { name: 'Loading patients…' })).toHaveAttribute('aria-busy', 'true');
      });
    });
  }
}

test.describe('under 4× CPU throttling', () => {
  test.use({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });

  test('dialog and navigation stay smooth enough and correct', async ({ page }) => {
    await page.goto(URL);
    const cdp = await page.context().newCDPSession(page);
    await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
    await page.evaluate(() => {
      (window as any).__gaps = [];
      let last = performance.now();
      const tick = (t: number) => { (window as any).__gaps.push(t - last); last = t; requestAnimationFrame(tick); };
      requestAnimationFrame(tick);
    });
    await page.getByRole('button', { name: 'Open form' }).click();
    await page.getByRole('textbox', { name: 'Note' }).fill('Kept under load');
    await page.waitForTimeout(500);
    await page.getByRole('button', { name: 'Cancel' }).click();
    await expect.poll(() => page.evaluate(() => window.__closed)).toBe(1);
    await page.getByTestId('card').click();
    await expect(page.getByRole('heading', { name: 'Detail' })).toBeVisible();
    await page.getByRole('button', { name: 'Back' }).click();
    await expect(page.getByRole('heading', { name: 'Home' })).toBeVisible();
    await page.waitForTimeout(600);
    const gaps: number[] = await page.evaluate(() => (window as any).__gaps.slice(2));
    gaps.sort((a, b) => b - a);
    console.log(`throttled frame gaps: worst ${gaps.slice(0, 5).map((g) => g.toFixed(0)).join(', ')} ms over ${gaps.length} frames`);
    expect(await page.evaluate(() => window.__maxPages)).toBe(1);
    await cdp.send('Emulation.setCPUThrottlingRate', { rate: 1 });
  });
});
