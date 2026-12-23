/**
 * Team briefing slideshow (phase 2), fictional patient: keyboard, zoom,
 * overview, notes, a live update while the deck is open (stays on the same
 * slide), and nothing running off the screen or off a slide at 1280 and 360 px.
 */
import { test, expect, type Page } from '@playwright/test';
import { readFileSync } from 'node:fs';
import JSZip from 'jszip';

const SHOTS = process.env.BRIEFING_SHOTS;

async function open(page: Page, width: number, height: number) {
  await page.setViewportSize({ width, height });
  await page.goto('/e2e-harness/briefing-deck.html');
  await expect(page.getByTestId('briefing-deck')).toBeVisible();
  await expect(page.getByTestId('slide-counter')).toHaveText(/^1 \/ \d+$/);
}
const total = async (page: Page) => Number((await page.getByTestId('slide-counter').innerText()).split('/')[1]);
const slideId = (page: Page) => page.getByTestId('briefing-stage').getByTestId('briefing-slide').getAttribute('data-slide-id');

/** Every slide: its body fits; the toolbar buttons are on screen and at least 44 px. */
async function checkNoOverflow(page: Page, label: string) {
  const n = await total(page);
  await page.keyboard.press('Home');
  for (let i = 1; i <= n; i++) {
    await expect(page.getByTestId('slide-counter')).toHaveText(`${i} / ${n}`);
    const body = page.getByTestId('briefing-stage').getByTestId('slide-body');
    // The font steps down until the content fits; give it a moment to settle.
    await expect.poll(async () => body.evaluate((el) => el.scrollHeight - el.clientHeight), { message: `slide ${i} body overflows (${label})` }).toBeLessThanOrEqual(1);
    if (SHOTS) { await page.waitForTimeout(300); await page.screenshot({ path: `${SHOTS}/${label}-${String(i).padStart(2, '0')}.png` }); }
    if (i < n) await page.keyboard.press('ArrowRight');
  }
  const vw = page.viewportSize()!.width;
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(vw);
  const boxes = await page.getByTestId('briefing-deck').locator('button:visible').evaluateAll((els) => els.map((e) => {
    const r = e.getBoundingClientRect(); return { l: r.left, r: r.right, w: r.width, h: r.height, name: e.getAttribute('aria-label') };
  }));
  for (const b of boxes) {
    expect(b.r, `${b.name} off screen`).toBeLessThanOrEqual(vw + 0.5);
    expect(b.l).toBeGreaterThanOrEqual(-0.5);
    expect(Math.min(b.w, b.h), `${b.name} smaller than 44 px`).toBeGreaterThanOrEqual(44);
  }
}

test('keyboard: next, previous, first and last', async ({ page }) => {
  await open(page, 1280, 800);
  const n = await total(page);
  expect(n).toBeGreaterThan(10);
  await page.keyboard.press('ArrowRight');
  await expect(page.getByTestId('slide-counter')).toHaveText(`2 / ${n}`);
  await page.keyboard.press('PageDown');
  await page.keyboard.press('Space');
  await expect(page.getByTestId('slide-counter')).toHaveText(`4 / ${n}`);
  await page.keyboard.press('Backspace');
  await page.keyboard.press('ArrowLeft');
  await expect(page.getByTestId('slide-counter')).toHaveText(`2 / ${n}`);
  await page.keyboard.press('End');
  await expect(page.getByTestId('slide-counter')).toHaveText(`${n} / ${n}`);
  await expect(page.getByTestId('slide-next')).toBeDisabled();
  await page.keyboard.press('Home');
  await expect(page.getByTestId('slide-counter')).toHaveText(`1 / ${n}`);
  await page.getByTestId('slide-next').click();
  await expect(page.getByTestId('slide-counter')).toHaveText(`2 / ${n}`);
});

test('zoom with keys and buttons, and panning when zoomed', async ({ page }) => {
  await open(page, 1280, 800);
  const level = page.getByTestId('zoom-level');
  await expect(level).toHaveText('100%');
  await page.keyboard.press('+');
  await expect(level).toHaveText('125%');
  await page.getByTestId('zoom-in').click();
  await page.getByTestId('zoom-in').click();
  await expect(level).toHaveText('200%');
  const stage = page.getByTestId('briefing-stage');
  expect(await stage.evaluate((el) => getComputedStyle(el).overflow)).toBe('auto');
  expect(await stage.evaluate((el) => el.scrollWidth > el.clientWidth)).toBe(true);
  await page.keyboard.press('0');
  await expect(level).toHaveText('100%');
  await page.keyboard.press('-');
  await page.keyboard.press('-');
  await page.keyboard.press('-');
  await expect(level).toHaveText('50%');
  await expect(page.getByTestId('zoom-out')).toBeDisabled();
});

test('overview grid, presenter notes, and Esc closes the overview then the deck', async ({ page }) => {
  await open(page, 1280, 800);
  const n = await total(page);
  await page.keyboard.press('g');
  await expect(page.getByTestId('briefing-overview')).toBeVisible();
  await expect(page.getByTestId('overview-slide')).toHaveCount(n);
  if (SHOTS) await page.screenshot({ path: `${SHOTS}/overview.png` });
  await page.getByTestId('overview-slide').nth(4).click();
  await expect(page.getByTestId('briefing-overview')).toHaveCount(0);
  await expect(page.getByTestId('slide-counter')).toHaveText(`5 / ${n}`);

  await page.keyboard.press('n');
  await expect(page.getByTestId('briefing-notes')).toBeVisible();
  await expect(page.getByTestId('briefing-notes')).toContainText('Presenter notes');
  await page.keyboard.press('n');
  await expect(page.getByTestId('briefing-notes')).toHaveCount(0);

  await page.keyboard.press('g');
  await page.keyboard.press('Escape');
  await expect(page.getByTestId('briefing-overview')).toHaveCount(0);
  expect(await page.evaluate(() => document.body.dataset.closed)).toBeUndefined();
  await page.keyboard.press('Escape');
  expect(await page.evaluate(() => document.body.dataset.closed)).toBe('1');
});

test('a record change while open rebuilds the deck and keeps the same slide', async ({ page }) => {
  await open(page, 1280, 800);
  const before = await total(page);
  // Go to the medicines slide.
  await page.keyboard.press('g');
  await page.getByRole('button', { name: /^Slide \d+: Medicines/ }).first().click();
  const id = await slideId(page);
  expect(id).toBe('medicines');
  const at = Number((await page.getByTestId('slide-counter').innerText()).split('/')[0]);

  // A new problem and a new ward round arrive (both add slides before this one or after it).
  await page.evaluate(() => {
    const r = window.__record;
    window.__record = {
      ...r,
      problems: [...(r.problems ?? []), { id: 3, label: 'Anaemia', status: 'active', created_at: '2026-12-20' }],
      wardRounds: [...(r.wardRounds ?? []), { id: 11, round_date: '2026-12-21', round_time: '08:00', reviewing_doctor: 'Dr Test Consultant', clinical_notes: 'New note added while the deck was open.' }],
    };
  });
  await expect.poll(() => total(page)).toBeGreaterThan(before);
  expect(await slideId(page)).toBe('medicines');
  await expect(page.getByTestId('briefing-updated')).toContainText(/Updated \d\d:\d\d/);
  const now = Number((await page.getByTestId('slide-counter').innerText()).split('/')[0]);
  expect(now).toBeGreaterThanOrEqual(at);
  await page.keyboard.press('End');
  await page.keyboard.press('g');
  await expect(page.getByTestId('briefing-overview')).toContainText('21 Dec');
});

test('no overflow at 1280 px', async ({ page }) => {
  await open(page, 1280, 800);
  await checkNoOverflow(page, 'w1280');
});

test('no overflow at 360 px', async ({ page }) => {
  await open(page, 360, 740);
  await checkNoOverflow(page, 'w360');
});

test('PowerPoint download: library loads only on demand; one slide per deck slide, with notes', async ({ page }) => {
  const pptxRequests: string[] = [];
  page.on('request', (r) => { if (/pptxgen/i.test(r.url())) pptxRequests.push(r.url()); });
  await open(page, 1280, 800);
  const n = await total(page);
  expect(pptxRequests, 'pptxgenjs fetched before Download was pressed').toEqual([]);
  const [download] = await Promise.all([page.waitForEvent('download'), page.getByTestId('deck-download').click()]);
  expect(pptxRequests.length).toBeGreaterThan(0);
  expect(download.suggestedFilename()).toMatch(/^briefing-TST-0007-\d{4}-\d{2}-\d{2}\.pptx$/);
  const file = await download.path();
  if (SHOTS) await download.saveAs(`${SHOTS}/briefing.pptx`);
  const zip = await JSZip.loadAsync(readFileSync(file!));
  const slides = Object.keys(zip.files).filter((f) => /^ppt\/slides\/slide\d+\.xml$/.test(f));
  // The long ward round may continue on a second page; never fewer pages than slides.
  expect(slides.length).toBeGreaterThanOrEqual(n);
  expect(Object.keys(zip.files).filter((f) => /^ppt\/notesSlides\//.test(f)).length).toBeGreaterThan(0);
  await expect(page.getByTestId('deck-download')).toBeEnabled();
});
