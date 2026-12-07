/**
 * Clinic is a unit activity: Tuesday is Unit 1's clinic, Wednesday Unit 2's,
 * and each clinic's duties go only to that unit's own team. Synthetic names.
 */
import { test, expect, type Page } from '@playwright/test';

const user = (id: string, role: string, full_name: string) => ({ id, role, full_name, is_active: true, is_approved: true });
const USERS = [
  user('c1', 'consultant', 'Prof Ada Unitone'), user('c2', 'consultant', 'Dr Bayo Unittwo'),
  user('s1', 'senior_registrar', 'Dr Sola One'), user('s2', 'senior_registrar', 'Dr Sade Two'),
  user('r1', 'registrar', 'Dr Remi One'), user('r2', 'junior_registrar', 'Dr Rita Two'),
  user('h1', 'house_officer', 'Dr Hope One'), user('h2', 'house_officer', 'Dr Hank One'), user('h3', 'house_officer', 'Dr Hera Two'),
];
const CONFIG = {
  anchor_date: '2026-11-30',
  rotation: { enabled: false, start_date: '2026-11-30', weeks: { senior_registrar: 0, registrar: 0, house_officer: 0 } },
  units: [
    { key: 'u1', name: 'Unit A', consultant_ids: ['c1'], senior_registrar_ids: ['s1'], registrar_ids: ['r1'], house_officer_ids: ['h1', 'h2'] },
    { key: 'u2', name: 'Unit B', consultant_ids: ['c2'], senior_registrar_ids: ['s2'], registrar_ids: ['r2'], house_officer_ids: ['h3'] },
  ],
};

async function serve(page: Page) {
  // Real API calls only: the page's own code loads from /api/_lib/ through Vite.
  await page.route((url) => url.pathname.startsWith('/api/') && !url.pathname.startsWith('/api/_lib/'), async (route) => {
    const u = new URL(route.request().url());
    const p = u.pathname.replace(/^.*\/api/, '');
    const json = (b: any) => route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(b) });
    if (p === '/users') return json(USERS);
    if (p === '/call-duty-roster' && u.searchParams.get('action') === 'unit-config') return json({ config: { ...CONFIG, current_units: CONFIG.units } });
    if (/absen/.test(p)) return json({ absentUserIds: [], absences: [] });
    return json({});
  });
}

test('Tuesday is Unit A\'s clinic with only its team; Wednesday is Unit B\'s', async ({ page }) => {
  await page.clock.setFixedTime(new Date('2026-12-07T10:00:00')); // a Monday
  await serve(page);
  await page.goto('/e2e-harness/clinic-duties.html');

  await expect(page.getByTestId('clinic-day-title')).toHaveText('Unit A Clinic — Tuesday, 08 December 2026');
  await expect(page.getByTestId('clinic-unit-team')).toContainText('Prof Ada Unitone');
  for (const n of ['Dr Sola One', 'Dr Remi One', 'Dr Hope One', 'Dr Hank One']) await expect(page.getByText(n).first()).toBeVisible();
  for (const n of ['Dr Sade Two', 'Dr Rita Two', 'Dr Hera Two']) await expect(page.getByText(n)).toHaveCount(0);
  await expect(page.getByTestId('unit-week')).toContainText('Unit A consultant ward round');
  await expect(page.getByTestId('unit-week')).toContainText('Unit B theatre');
  if (process.env.SHOTS) await page.screenshot({ path: `${process.env.SHOTS}/clinic-unit-a.png`, fullPage: true });

  await page.getByTitle('Next clinic day').click();
  await expect(page.getByTestId('clinic-day-title')).toHaveText('Unit B Clinic — Wednesday, 09 December 2026');
  await expect(page.getByTestId('clinic-unit-team')).toContainText('Dr Bayo Unittwo');
  for (const n of ['Dr Sade Two', 'Dr Rita Two', 'Dr Hera Two']) await expect(page.getByText(n).first()).toBeVisible();
  for (const n of ['Dr Sola One', 'Dr Remi One', 'Dr Hope One']) await expect(page.getByText(n)).toHaveCount(0);

  await page.getByTitle('Next clinic day').click();
  await expect(page.getByTestId('clinic-day-title')).toHaveText('Unit A Clinic — Tuesday, 15 December 2026');
});
