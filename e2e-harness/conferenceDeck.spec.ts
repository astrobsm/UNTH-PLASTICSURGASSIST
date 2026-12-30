/**
 * Clinical Conference: Claude writes a professor-level deck section by
 * section — one idea per slide, speaker notes — a failed section can be
 * retried, images can be added and edited, and the deck exports to
 * PowerPoint and PDF. The server is played here; no patient is used.
 */
import { test, expect, type Page } from '@playwright/test';
import { readFileSync } from 'node:fs';
import JSZip from 'jszip';

// A 40 × 20 PNG (wider than tall), to check rotation.
const PNG = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAACgAAAAUCAIAAABwJOjsAAAAKUlEQVR42mNkYPjPQAvAREYYNTiqxNgBo9KjSoxKjyoxKj2qxKj0oBIDABtMAyfVvQjQAAAAAElFTkSuQmCC', 'base64');

function sectionReply(id: string) {
  return {
    slides: [
      {
        title: id === 'evaluation' ? 'Depth, not size, decides whether a burn needs excision' : `The ${id} idea that matters most`,
        points: ['A mechanism stated precisely', 'A number the room should remember', 'What changes in practice'],
        pearl: 'Reassess depth at 48–72 hours', evidence: 'Cohort studies', refs: [1], question: 'When would you excise?',
        notes: `Speaker notes for ${id}: the professor explains the mechanism, the evidence and the West African reality.`,
      },
      { title: `A second, separate idea in ${id}`, points: ['Supporting line'], pearl: null, evidence: null, refs: [2], question: null, notes: 'More notes.' },
    ],
    references: ['Herndon DN. Total Burn Care. 5th ed. Elsevier; 2018.', `Author A. A paper on ${id}. Burns. 2021.`],
  };
}

async function serve(page: Page, failSetting = { count: 2 }) {
  const asked: string[] = [];
  await page.route(/\/api\/(?!_lib\/)/, async (route) => {
    const url = route.request().url();
    if (url.includes('/api/clinical-conference')) {
      const body = route.request().postDataJSON();
      asked.push(body.section);
      if (body.section === 'setting' && failSetting.count > 0) {
        failSetting.count -= 1;
        return route.fulfill({ status: 502, contentType: 'application/json', body: JSON.stringify({ error: 'Claude could not write this section' }) });
      }
      return route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(sectionReply(body.section)) });
    }
    return route.fulfill({ status: 200, contentType: 'application/json', body: '[]' });
  });
  return asked;
}

const slideCount = async (page: Page) => Number((await page.getByText(/^Slide \d+ of \d+$/).textContent())!.match(/of (\d+)/)![1]);
/** Jump to the first slide whose title matches, using the slide picker (decks over 20 slides). */
async function goTo(page: Page, title: RegExp) {
  const sel = page.locator('select').filter({ hasText: 'Thank You' });
  const opt = await sel.locator('option').filter({ hasText: title }).first().getAttribute('value');
  await sel.selectOption(opt!);
}

test('Claude writes a professor-level deck, one idea per slide, with speaker notes', async ({ page }) => {
  const asked = await serve(page);
  await page.goto('/e2e-harness/conference-deck.html');
  await page.getByPlaceholder(/Enter topic/).fill('Burns in children');
  await page.getByRole('button', { name: /Professor-level presentation/ }).click();

  await expect(page.getByTestId('ai-deck-banner')).toContainText('senior West African plastic surgeon and WACS trainer');
  // No patient chosen, so no index-case section; every other section asked for.
  expect([...new Set(asked)].sort()).toEqual(['anatomy', 'complications', 'evaluation', 'evidence', 'intro', 'investigations', 'management', 'pathology', 'pathophysiology', 'setting', 'summary', 'surgery'].sort());
  await expect(page.getByTestId('ai-deck-failed')).toContainText('Not written: Practice in our setting');

  await page.getByRole('button', { name: 'Retry these sections' }).click();
  await expect(page.getByTestId('ai-deck-failed')).toHaveCount(0);

  // 12 sections × (divider + 2 ideas) + title + outline + 2 reference pages + thank-you
  // (13 distinct references: Herndon, cited by every section, merged into one)
  expect(await slideCount(page)).toBe(12 * 3 + 5);

  await goTo(page, /Depth, not size/);
  await expect(page.locator('h2').filter({ hasText: 'Depth, not size, decides whether a burn needs excision' })).toBeVisible();
  await expect(page.getByText('Clinical evaluation', { exact: true })).toBeVisible(); // section as subtitle
  await expect(page.getByText('Pearl ·')).toBeVisible();
  await expect(page.getByText('Evidence: Cohort studies')).toBeVisible();
  const notes = page.getByTestId('speaker-notes');
  await expect(notes).toContainText('Speaker notes for evaluation');
  await expect(notes).toContainText('Ask the room: When would you excise?');
  if (process.env.SHOTS) await page.screenshot({ path: `${process.env.SHOTS}/conference-idea-slide.png`, fullPage: true });

  // references merged: Herndon cited by every section appears once
  await goTo(page, /\. References$/);
  await expect(page.getByText('Herndon DN. Total Burn Care. 5th ed. Elsevier; 2018.')).toHaveCount(1);
});

test('images can be added, rotated, captioned, made full width and inserted as a slide', async ({ page }) => {
  await serve(page, { count: 0 });
  await page.goto('/e2e-harness/conference-deck.html');
  await page.getByPlaceholder(/Enter topic/).fill('Burns in children');
  await page.getByRole('button', { name: /Professor-level presentation/ }).click();
  await expect(page.getByTestId('ai-deck-banner')).toBeVisible();
  await goTo(page, /Depth, not size/);
  await page.getByTitle('Edit slides').click();

  const chooser = page.waitForEvent('filechooser');
  await page.getByRole('button', { name: 'Add image', exact: true }).click();
  await (await chooser).setFiles({ name: 'wound.png', mimeType: 'image/png', buffer: PNG });
  const img = page.getByTestId('slide-image').locator('img');
  await expect(img).toBeVisible();
  const size = () => img.evaluate((el: HTMLImageElement) => [el.naturalWidth, el.naturalHeight]);
  await expect.poll(size).toEqual([40, 20]);

  await page.getByRole('button', { name: 'Rotate' }).click();
  await expect.poll(size).toEqual([20, 40]);

  await page.getByRole('button', { name: 'Caption' }).click();
  await page.getByPlaceholder('Enter caption...').fill('Day 3 scald, left chest');
  await page.getByRole('button', { name: 'Save' }).click();
  await expect(page.getByTestId('slide-image')).toContainText('Day 3 scald, left chest');

  await page.getByRole('button', { name: 'Full width' }).click();
  await expect(page.getByTestId('ai-slide-body')).toBeHidden();
  await page.getByRole('button', { name: 'Beside text' }).click();
  await expect(page.getByTestId('ai-slide-body')).toBeVisible();
  if (process.env.SHOTS) await page.screenshot({ path: `${process.env.SHOTS}/conference-image-edit.png`, fullPage: true });

  const before = await slideCount(page);
  const chooser2 = page.waitForEvent('filechooser');
  await page.getByRole('button', { name: 'Image slide' }).click();
  await (await chooser2).setFiles({ name: 'graft.png', mimeType: 'image/png', buffer: PNG });
  await expect.poll(() => slideCount(page)).toBe(before + 1);
  await expect(page.locator('h2').filter({ hasText: 'Clinical image' })).toBeVisible();

  await page.getByRole('button', { name: 'Remove image' }).click();
  await expect(page.getByTestId('slide-image')).toHaveCount(0);
});

test('the deck exports to PowerPoint with notes, and to PDF with and without notes', async ({ page }) => {
  await serve(page, { count: 0 });
  await page.goto('/e2e-harness/conference-deck.html');
  await page.getByPlaceholder(/Enter topic/).fill('Burns in children');
  await page.getByRole('button', { name: /Professor-level presentation/ }).click();
  await expect(page.getByTestId('ai-deck-banner')).toBeVisible();
  const n = await slideCount(page);

  // an image on one slide must travel into both files
  await goTo(page, /Depth, not size/);
  await page.getByTitle('Edit slides').click();
  const chooser = page.waitForEvent('filechooser');
  await page.getByRole('button', { name: 'Add image', exact: true }).click();
  await (await chooser).setFiles({ name: 'wound.png', mimeType: 'image/png', buffer: PNG });
  await expect(page.getByTestId('slide-image').locator('img')).toBeVisible();

  const exportAs = async (item: RegExp) => {
    const dl = page.waitForEvent('download', { timeout: 45000 });
    await page.getByRole('button', { name: 'Export slides' }).click();
    await page.getByRole('menuitem', { name: item }).click();
    const d = await dl;
    return { name: d.suggestedFilename(), buf: readFileSync((await d.path())!) };
  };

  const pptx = await exportAs(/PowerPoint/);
  expect(pptx.name).toBe('BURNS-IN-CHILDREN.pptx');
  const zip = await JSZip.loadAsync(pptx.buf);
  const files = Object.keys(zip.files);
  expect(files.filter((f) => /^ppt\/slides\/slide\d+\.xml$/.test(f))).toHaveLength(n);
  expect(files.some((f) => /^ppt\/media\//.test(f))).toBe(true);
  const all = (await Promise.all(files.filter((f) => /^ppt\/(slides|notesSlides)\/.*\.xml$/.test(f)).map((f) => zip.file(f)!.async('string')))).join('\n');
  expect(all).toContain('Depth, not size, decides whether a burn needs excision');
  expect(all).toContain('Speaker notes for evaluation');
  expect(all).toContain('Reassess depth at 48');

  const pages = (b: Buffer) => (b.toString('latin1').match(/\/Type\s*\/Page[^s]/g) || []).length;
  const pdf = await exportAs(/PDF — slides/);
  expect(pdf.name).toBe('BURNS-IN-CHILDREN.pdf');
  expect(pdf.buf.subarray(0, 5).toString()).toBe('%PDF-');
  expect(pages(pdf.buf)).toBe(n);

  const notesPdf = await exportAs(/PDF — with speaker notes/);
  expect(notesPdf.name).toBe('BURNS-IN-CHILDREN-with-notes.pdf');
  expect(pages(notesPdf.buf)).toBeGreaterThan(n + 20); // a notes page after each idea slide
});
