/**
 * Plastic Surgery Academic Meeting: the dashboard reminder appears from Monday
 * morning with Join, WhatsApp share and calendar; the schedule page lets a
 * planner draw up and edit the rota. Synthetic names.
 */
import { test, expect, type Page } from '@playwright/test';

const SESSIONS = [
  { id: 1, meeting_date: '2026-12-10', slot: 'main', grade: 'senior_registrar', topic_id: 'p2-cleft', topic_title: 'Cleft lip and palate care in West Africa', topic_source: 'WACS Part II Fellowship — Plastic & Reconstructive Surgery', topic_section: 'Congenital — Cleft lip and palate', topic_focus: 'Late presentation, outreach', presenter_id: 's1', presenter_name: 'Dr Ada Senior', presenter_role: 'senior_registrar', status: 'scheduled', notes: null, moderator_id: 'c1', moderator_name: 'Prof Ada Consultant' },
  { id: 2, meeting_date: '2026-12-10', slot: 'ho', grade: 'house_officer', topic_id: 'p1-burns', topic_title: 'Burns resuscitation in the first 24 hours', topic_source: 'WACS Part I / Membership in Surgery', topic_section: 'Burns', topic_focus: 'Parkland in practice', presenter_id: 'h1', presenter_name: 'Dr Obi House', presenter_role: 'house_officer', status: 'scheduled', notes: null, moderator_id: 'c1', moderator_name: 'Prof Ada Consultant' },
];
const CONFIG = { title: 'Plastic Surgery Academic Meeting', meet_link: 'https://meet.google.com/emk-veyg-jbx', start_time: '20:00', end_time: '21:00', timezone: 'Africa/Lagos', first_date: '2026-12-10' };

const PAST = [
  { ...SESSIONS[0], id: 11, meeting_date: '2026-12-03', topic_title: 'Pressure injury reconstruction', presenter_name: 'Dr Bayo Senior', status: 'presented', notes: 'Slides shared on the group' },
  { ...SESSIONS[1], id: 12, meeting_date: '2026-12-03', topic_title: 'Hand infections', presenter_id: 'h9', presenter_name: 'Dr Former House', status: 'scheduled' },
  { ...SESSIONS[0], id: 13, meeting_date: '2026-11-26', topic_title: 'Keloid management', presenter_name: 'Dr Ada Senior', status: 'presented' },
  { ...SESSIONS[1], id: 14, meeting_date: '2026-11-26', topic_title: 'Scalp lacerations', presenter_name: 'Dr Obi House', status: 'cancelled' },
  { ...SESSIONS[0], id: 15, meeting_date: '2026-11-19', topic_title: 'Lymphoedema surgery', presenter_name: 'Dr Ada Senior', status: 'presented' },
  { ...SESSIONS[1], id: 16, meeting_date: '2026-11-19', topic_title: 'Wound dressings', presenter_name: 'Dr Obi House', status: 'presented' },
];

async function serve(page: Page, opts: { canEdit?: boolean; onPost?: (action: string, body: any) => any } = {}) {
  await page.route(/\/api\/academic-meetings/, async (route) => {
    const u = new URL(route.request().url());
    const action = u.searchParams.get('action');
    const json = (b: any, status = 200) => route.fulfill({ status, contentType: 'application/json', body: JSON.stringify(b) });
    if (route.request().method() === 'POST') return json(opts.onPost?.(action!, route.request().postDataJSON()) ?? {});
    if (action === 'week') return json({ config: CONFIG, date: u.searchParams.get('date'), sessions: u.searchParams.get('date') === '2026-12-10' ? SESSIONS : [] });
    if (action === 'past') {
      const before = u.searchParams.get('before');
      const all = PAST.filter((x) => !before || x.meeting_date < before);
      const dates = [...new Set(all.map((x) => x.meeting_date))].slice(0, 2);
      return json({ sessions: all.filter((x) => dates.includes(x.meeting_date)), more: !before, canEdit: !!opts.canEdit });
    }
    if (action === 'topics') return json({ topics: [{ id: 'p2-cleft', source: SESSIONS[0].topic_source, section: 'Congenital', item: 'Cleft lip and palate', grade: 'senior_registrar', title: SESSIONS[0].topic_title, focus: 'x' }, { id: 'p2-hand', source: SESSIONS[0].topic_source, section: 'Hand', item: 'Flexor tendon injuries', grade: 'senior_registrar', title: 'Flexor tendon repair', focus: 'y' }], used: [{ topic_id: 'p2-cleft', last: '2026-12-10' }] });
    return json({
      config: CONFIG, sessions: SESSIONS, canEdit: !!opts.canEdit,
      staff: opts.canEdit ? { consultant: [{ id: 'c1', name: 'Prof Ada Consultant', role: 'consultant' }, { id: 'c2', name: 'Dr Bayo Consultant', role: 'consultant' }], senior_registrar: [{ id: 's1', name: 'Dr Ada Senior', role: 'senior_registrar' }, { id: 's2', name: 'Dr Bayo Senior', role: 'senior_registrar' }], registrar: [], house_officer: [{ id: 'h1', name: 'Dr Obi House', role: 'house_officer' }] } : null,
    });
  });
}

test('the reminder is hidden on Saturday and shows on Monday morning', async ({ page }) => {
  await serve(page);
  await page.goto('/e2e-harness/academic-meeting.html?page=0&now=2026-12-05T10:00:00Z');
  await page.waitForTimeout(500);
  await expect(page.getByTestId('academic-meeting-reminder')).toHaveCount(0);

  await page.goto('/e2e-harness/academic-meeting.html?page=0&now=2026-12-07T05:30:00Z'); // Mon 06:30 WAT
  const card = page.getByTestId('academic-meeting-reminder');
  await expect(card).toContainText('This Thursday');
  await expect(card).toContainText('Thursday, 10 December 2026 · 8:00pm – 9:00pm (WAT)');
  await expect(card).toContainText('Cleft lip and palate care in West Africa');
  await expect(card).toContainText('Dr Obi House (House Officer)');
  await expect(card.getByTestId('academic-moderator')).toContainText('Moderator: Prof Ada Consultant (Consultant)');
  await expect(card.getByTestId('academic-moderator')).toContainText('presenters prepare with the moderator');
  await expect(card.getByRole('link', { name: /Join Google Meet/ })).toHaveAttribute('href', 'https://meet.google.com/emk-veyg-jbx');

  const share = await card.getByRole('link', { name: /Share reminder on WhatsApp/ }).getAttribute('href');
  expect(share!.startsWith('https://wa.me/?text=')).toBe(true);
  const text = decodeURIComponent(share!.slice('https://wa.me/?text='.length));
  expect(text).toContain('PLASTIC SURGERY ACADEMIC MEETING');
  expect(text).toContain('https://meet.google.com/emk-veyg-jbx');
  expect(text).toContain('Dr Ada Senior (Senior Registrar)');
  expect(text).toContain('Moderator: Prof Ada Consultant (Consultant)');

  const download = page.waitForEvent('download');
  await card.getByRole('button', { name: /Add to calendar/ }).click();
  expect((await download).suggestedFilename()).toBe('academic-meeting-2026-12-10.ics');
  if (process.env.SHOTS) await page.screenshot({ path: `${process.env.SHOTS}/academic-reminder.png` });
});

test('during the hour it says happening now', async ({ page }) => {
  await serve(page);
  await page.goto('/e2e-harness/academic-meeting.html?page=0&now=2026-12-10T19:15:00Z');
  await expect(page.getByTestId('academic-meeting-reminder')).toContainText('Happening now');
});

test('a reader sees the schedule but no planning controls', async ({ page }) => {
  await serve(page);
  await page.goto('/e2e-harness/academic-meeting.html?page=1&now=2026-12-05T10:00:00Z');
  const day = page.getByTestId('meeting-2026-12-10');
  await expect(day).toContainText('Thursday, 10 December 2026');
  await expect(day).toContainText('Main presentation · Senior Registrar');
  await expect(day.getByTestId('moderator-2026-12-10')).toContainText('Moderator: Prof Ada Consultant (Consultant)');
  await expect(day.getByTestId('moderator-2026-12-10').getByRole('combobox')).toHaveCount(0);
  await expect(day.getByRole('link', { name: /WhatsApp reminder/ })).toBeVisible();
  await expect(page.getByRole('button', { name: /Plan schedule/ })).toHaveCount(0);
  await expect(day.getByRole('button', { name: 'Edit' })).toHaveCount(0);
});

test('a planner plans the rota and changes a presenter', async ({ page }) => {
  const posts: Array<{ action: string; body: any }> = [];
  await serve(page, {
    canEdit: true,
    onPost: (action, body) => {
      posts.push({ action, body });
      if (action === 'generate') return { created: 8 };
      if (action === 'moderator') return { sessions: SESSIONS.map((s) => ({ ...s, moderator_id: 'c2', moderator_name: 'Dr Bayo Consultant' })) };
      if (action === 'update') return { session: { ...SESSIONS[0], presenter_id: 's2', presenter_name: 'Dr Bayo Senior' } };
      return {};
    },
  });
  await page.goto('/e2e-harness/academic-meeting.html?page=1&now=2026-12-05T10:00:00Z');
  await page.getByLabel('Weeks to plan').selectOption('4');
  await page.getByRole('button', { name: /Plan schedule/ }).click();
  await expect(page.getByText('Planned 4 Thursdays')).toBeVisible();
  expect(posts[0]).toEqual({ action: 'generate', body: { weeks: 4 } });

  const day = page.getByTestId('meeting-2026-12-10');
  await day.getByRole('button', { name: 'Edit' }).first().click();
  await day.getByLabel('Presenter').selectOption('s2');
  await expect(day).toContainText('Presenter: Dr Bayo Senior');
  expect(posts[1]).toEqual({ action: 'update', body: { id: 1, presenter_id: 's2' } });

  await day.getByLabel('Moderator for Thursday, 10 December 2026').selectOption('c2');
  await expect(page.getByText('Moderator saved')).toBeVisible();
  expect(posts[2]).toEqual({ action: 'moderator', body: { date: '2026-12-10', moderator_id: 'c2' } });
  await expect(day.getByLabel('Moderator for Thursday, 10 December 2026')).toHaveValue('c2');

  await page.getByRole('button', { name: /Topic bank/ }).click();
  await expect(page.getByText('Flexor tendon repair')).toBeVisible();
  await expect(page.getByText('Scheduled Thursday, 10 December 2026')).toBeVisible();
  if (process.env.SHOTS) await page.screenshot({ path: `${process.env.SHOTS}/academic-topics.png`, fullPage: true });
});

test('anyone can look back at previous presentations, newest first, and page further back', async ({ page }) => {
  await serve(page);
  await page.goto('/e2e-harness/academic-meeting.html?page=1&now=2026-12-12T10:00:00Z');
  await page.getByRole('button', { name: 'Previous presentations' }).click();
  const past = page.getByTestId('academic-past');
  const first = past.getByTestId('meeting-2026-12-03');
  await expect(first).toContainText('Pressure injury reconstruction');
  await expect(first).toContainText('Dr Bayo Senior');
  await expect(first).toContainText('Presented');
  await expect(first).toContainText('Note: Slides shared on the group');
  await expect(first).toContainText('Not marked');
  await expect(first.getByRole('link', { name: /WhatsApp reminder/ })).toHaveCount(0);
  await expect(first.getByRole('button', { name: 'Mark presented' })).toHaveCount(0);
  await expect(past.getByTestId('meeting-2026-11-26')).toContainText('Cancelled');
  const order = await past.locator('article').evaluateAll((xs) => xs.map((x) => x.getAttribute('data-testid')));
  expect(order).toEqual(['meeting-2026-12-03', 'meeting-2026-11-26']);
  await expect(past.getByTestId('academic-past-summary')).toContainText('2 Thursdays shown · 2 presentations marked presented · more earlier');

  await past.getByRole('button', { name: 'Show earlier meetings' }).click();
  await expect(past.getByTestId('meeting-2026-11-19')).toContainText('Lymphoedema surgery');
  await expect(past.getByRole('button', { name: 'Show earlier meetings' })).toHaveCount(0);

  await past.getByLabel('Search previous presentations').fill('keloid');
  await expect(past.locator('article')).toHaveCount(1);
  await expect(past.getByTestId('meeting-2026-11-26')).toBeVisible();
  await past.getByLabel('Search previous presentations').fill('');
  if (process.env.SHOTS) await page.screenshot({ path: `${process.env.SHOTS}/academic-past.png`, fullPage: true });
});

test('a planner marks a past presentation as presented', async ({ page }) => {
  const posts: any[] = [];
  await serve(page, { canEdit: true, onPost: (action, body) => { posts.push({ action, body }); return { session: { ...PAST[1], status: 'presented' } }; } });
  await page.goto('/e2e-harness/academic-meeting.html?page=1&now=2026-12-12T10:00:00Z');
  await page.getByRole('button', { name: 'Previous presentations' }).click();
  const day = page.getByTestId('academic-past').getByTestId('meeting-2026-12-03');
  await expect(day.getByRole('combobox')).toHaveCount(0); // the moderator of a past meeting is a record
  await day.getByRole('button', { name: 'Mark presented' }).click();
  await expect.poll(() => posts).toEqual([{ action: 'update', body: { id: 12, status: 'presented' } }]);
  await expect(day.getByText('Not marked')).toHaveCount(0);
  // a presenter who has left still shows in the editor
  await day.getByRole('button', { name: 'Edit' }).nth(1).click();
  await expect(day.locator('select').first()).toHaveValue('h9');
  await expect(day.locator('select').first().locator('option:checked')).toHaveText('Dr Former House (no longer in the unit)');
});

test('a planner swaps this Thursday with last week, presented early', async ({ page }) => {
  const posts: any[] = [];
  await serve(page, {
    canEdit: true,
    onPost: (action, body) => {
      posts.push({ action, body });
      return { sessions: [
        { ...SESSIONS[1], topic_title: PAST[1].topic_title, presenter_name: PAST[1].presenter_name },
        { ...PAST[1], topic_title: SESSIONS[1].topic_title, presenter_name: SESSIONS[1].presenter_name },
      ] };
    },
  });
  await page.goto('/e2e-harness/academic-meeting.html?page=1&now=2026-12-05T10:00:00Z');
  const day = page.getByTestId('meeting-2026-12-10');
  await day.getByRole('button', { name: 'Edit' }).nth(1).click();
  const box = day.getByTestId('swap-2');
  const pick = box.getByLabel('Swap with');
  // only house officer sessions on other Thursdays, last week included
  await expect(pick.locator('option')).toHaveText(['— choose a Thursday —', 'Thursday, 3 December 2026 — Hand infections (Dr Former House)', 'Thursday, 26 November 2026 — Scalp lacerations (Dr Obi House)']);
  await expect(box.getByRole('button', { name: 'Swap' })).toBeDisabled();
  await pick.selectOption({ label: 'Thursday, 3 December 2026 — Hand infections (Dr Former House)' });
  if (process.env.SHOTS) await page.screenshot({ path: `${process.env.SHOTS}/academic-swap.png`, fullPage: true });
  await box.getByRole('button', { name: 'Swap' }).click();
  await expect.poll(() => posts).toEqual([{ action: 'swap', body: { a: 2, b: 12, presenters: true } }]);
  await expect(day).toContainText('Hand infections');
  await page.getByRole('button', { name: 'Previous presentations' }).click();
  await expect(page.getByTestId('academic-past').getByTestId('meeting-2026-12-03')).toContainText('Burns resuscitation in the first 24 hours');
});
