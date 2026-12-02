/**
 * "When I saved clinical photos on one device, I can't view them on other
 * devices." Two browser contexts are two phones (separate storage); one fake
 * server stands between them.
 */
import { test, expect, type BrowserContext, type Page } from '@playwright/test';

const PAGE = '/e2e-harness/clinical-photos.html';
// A real 2×2 PNG.
const PNG = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAIAAAACCAIAAAD91JpzAAAAFklEQVR4nGP8z8DAwMDAxMDAwMDAAAANHQEDK+mmyAAAAABJRU5ErkJggg==', 'base64');

interface Photo { ref: string; patient_id: number | null; kind: string; caption: string | null; taken_by_name: string | null; captured_at: string | null; data_base64: string; mime_type: string; deleted: boolean }

function server() {
  const photos = new Map<string, Photo>();
  let down = false;
  const attach = async (ctx: BrowserContext) => {
    await ctx.addInitScript(() => localStorage.setItem('auth_token', 'test-token'));
    await ctx.route(/\/api\//, async (route) => {
      const req = route.request();
      const u = new URL(req.url());
      const path = u.pathname.replace(/^.*\/api/, '');
      const json = (b: any, status = 200) => route.fulfill({ status, contentType: 'application/json', body: JSON.stringify(b) });
      if (!path.startsWith('/wound-images')) return json({});
      if (down) return json({ error: 'Service unavailable' }, 503);
      const ref = u.searchParams.get('ref');
      const m = req.method();
      if (m === 'POST') {
        const b = req.postDataJSON();
        photos.set(b.ref, { ref: b.ref, patient_id: b.patient_id, kind: b.kind, caption: b.caption ?? null, taken_by_name: b.taken_by_name ?? null, captured_at: b.captured_at, data_base64: b.data_base64, mime_type: b.mime_type, deleted: false });
        return json({ ref: b.ref, remote_path: `/wound-images?ref=${b.ref}` }, 201);
      }
      if (m === 'PATCH' || m === 'DELETE') {
        const p = ref && photos.get(ref);
        if (!p || p.kind !== 'clinical') return json({ error: 'No such clinical photograph' }, 404);
        if (m === 'DELETE') p.deleted = true; else p.caption = req.postDataJSON().caption;
        return json({ ok: true, ref });
      }
      if (ref) {
        const p = photos.get(ref);
        return p ? json({ ...p, remote_path: `/wound-images?ref=${ref}` }) : json({ error: 'No such image' }, 404);
      }
      const pid = Number(u.searchParams.get('patient_id'));
      const kind = u.searchParams.get('kind');
      return json({ images: [...photos.values()].filter(p => !p.deleted && p.patient_id === pid && (!kind || p.kind === kind)).map(({ data_base64, ...meta }) => ({ ...meta, remote_path: `/wound-images?ref=${meta.ref}` })) });
    });
  };
  return { photos, attach, setDown: (v: boolean) => { down = v; } };
}

async function phone(browser: any, srv: ReturnType<typeof server>, user = 'Dr Douglas', legacy?: any[]) {
  const ctx: BrowserContext = await browser.newContext({ viewport: { width: 390, height: 844 } });
  await srv.attach(ctx);
  if (legacy) await ctx.addInitScript((l: any) => { if (!localStorage.getItem('migrated-once')) { localStorage.setItem('clinical_photos_7', JSON.stringify(l)); localStorage.setItem('migrated-once', '1'); } }, legacy);
  const page: Page = await ctx.newPage();
  page.on('dialog', (d) => d.type() === 'prompt' ? d.accept('Left leg, day 3') : d.accept());
  await page.goto(`${PAGE}?user=${encodeURIComponent(user)}`);
  return { ctx, page };
}

async function takePhoto(page: Page) {
  await page.getByLabel('Upload photos').setInputFiles({ name: 'leg.png', mimeType: 'image/png', buffer: PNG });
}

test('a photo taken on one device is seen, with its caption, on another', async ({ browser }) => {
  const srv = server();
  const a = await phone(browser, srv, 'Dr Douglas');
  await expect(a.page.getByText('No clinical photographs yet')).toBeVisible();
  await takePhoto(a.page);
  await expect(a.page.getByTestId('clinical-photo')).toHaveCount(1);
  await expect.poll(() => srv.photos.size).toBe(1);
  const stored = [...srv.photos.values()][0];
  expect(stored).toMatchObject({ kind: 'clinical', patient_id: 7, caption: 'Left leg, day 3', taken_by_name: 'Dr Douglas' });

  const b = await phone(browser, srv, 'Dr Obi');
  const photo = b.page.getByTestId('clinical-photo');
  await expect(photo).toHaveCount(1);
  await expect(photo).toContainText('Left leg, day 3');
  await expect(photo).toContainText('On all devices');
  // The picture itself arrives, not just the caption.
  await expect(photo.locator('img')).toHaveAttribute('src', /^blob:/);
  expect(await photo.locator('img').evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);

  // Deleted on B → gone on A.
  await photo.getByRole('button', { name: 'Delete photo' }).click();
  await expect(b.page.getByText('No clinical photographs yet')).toBeVisible();
  await a.page.reload();
  await expect(a.page.getByText('No clinical photographs yet')).toBeVisible();
  await a.ctx.close(); await b.ctx.close();
});

test('with the server down, the photo is kept on the device and shared once it is back', async ({ browser }) => {
  const srv = server();
  srv.setDown(true);
  const a = await phone(browser, srv);
  await takePhoto(a.page);
  await expect(a.page.getByTestId('clinical-photo')).toContainText('This device only');
  await expect(a.page.getByText(/on this device only so far/)).toBeVisible();
  expect(srv.photos.size).toBe(0);

  srv.setDown(false);
  await a.page.reload();
  await expect(a.page.getByTestId('clinical-photo')).toContainText('On all devices');
  const b = await phone(browser, srv, 'Dr Obi');
  await expect(b.page.getByTestId('clinical-photo')).toHaveCount(1);
  await a.ctx.close(); await b.ctx.close();
});

test('photos saved the old way (this device only) are rescued and shared', async ({ browser }) => {
  const srv = server();
  const legacy = [{ id: 'photo_1733100000000_ab12', dataUrl: `data:image/png;base64,${PNG.toString('base64')}`, caption: 'Pre-op', date: '2026-11-30T09:00:00.000Z', taken_by: 'Dr Douglas' }];
  const old = await phone(browser, srv, 'Dr Douglas', legacy);
  await expect(old.page.getByTestId('clinical-photo')).toContainText('Pre-op');
  await expect.poll(() => srv.photos.has('photo_1733100000000_ab12')).toBe(true);  // same id: comments stay attached
  expect(await old.page.evaluate(() => localStorage.getItem('clinical_photos_7'))).toBeNull();

  const other = await phone(browser, srv, 'Dr Obi');
  await expect(other.page.getByTestId('clinical-photo')).toContainText('Pre-op');
  await old.ctx.close(); await other.ctx.close();
});
