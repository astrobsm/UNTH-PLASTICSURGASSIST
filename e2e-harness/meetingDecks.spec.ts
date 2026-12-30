/**
 * Mortality review and VTE audit: Claude writes each as a senior West African
 * plastic surgeon and WACS trainer, one idea per slide with speaker notes, from
 * de-identified material only; the documented record / audit tables follow as
 * an appendix. Synthetic patients; the server is played here.
 */
import { test, expect, type Page } from '@playwright/test';

const PATIENTS = [
  { id: 1, full_name: 'Synthetic Decedent', first_name: 'Synthetic', last_name: 'Decedent', hospital_number: 'PS-TEST-1', gender: 'male', date_of_birth: '1980-06-01', updated_at: '2026-12-01T00:00:00Z' },
  { id: 2, full_name: 'Synthetic Second', first_name: 'Synthetic', last_name: 'Second', hospital_number: 'PS-TEST-2', gender: 'female', date_of_birth: '1995-02-01', updated_at: '2026-12-01T00:00:00Z' },
];
const ADMISSIONS = [
  { id: 10, patient_id: 1, patient_name: 'Synthetic Decedent', hospital_number: 'PS-TEST-1', status: 'active', admission_date: '2026-12-01T08:00:00Z', provisional_diagnosis: 'Flame burns 40% TBSA', route_of_admission: 'Emergency', ward_location: 'Burns Unit' },
  { id: 11, patient_id: 2, patient_name: 'Synthetic Second', hospital_number: 'PS-TEST-2', status: 'active', admission_date: '2026-12-10T08:00:00Z', provisional_diagnosis: 'Hand injury', route_of_admission: 'Clinic', ward_location: 'Ward 6' },
];
const ROUNDS = [
  { id: 'r1', patient_id: 1, round_date: '2026-12-01T10:00:00Z', findings: JSON.stringify({ chief_complaint: 'Pain and thirst', examination_findings: 'Mixed-depth burns' }), vital_signs: JSON.stringify({ pulse: 110, bp_systolic: 110, bp_diastolic: 70, spo2: 95 }) },
  { id: 'r2', patient_id: 1, round_date: '2026-12-03T09:00:00Z', findings: JSON.stringify({ chief_complaint: 'Breathless', examination_findings: 'Crackles bilaterally', clinical_notes: 'Probable inhalation injury' }), vital_signs: JSON.stringify({ pulse: 128, bp_systolic: 90, bp_diastolic: 50, spo2: 86 }) },
];

function reply(deck: string, id: string) {
  return {
    slides: [
      { title: `${deck}/${id}: the one idea of this slide`, points: ['A fact from the material', 'Why it matters'], pearl: 'What the examiner wants', evidence: 'Guideline', refs: [1], question: 'A viva question', notes: `Notes for ${id}.` },
    ],
    references: ['World Health Organization. A shared guideline. Geneva: WHO; 2020.'],
  };
}

async function serve(page: Page) {
  const asked: any[] = [];
  await page.route(/\/api\/(?!_lib\/)/, async (route) => {
    const u = new URL(route.request().url());
    const json = (b: any) => route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(b) });
    if (u.pathname.endsWith('/clinical-conference')) {
      const body = route.request().postDataJSON();
      asked.push(body);
      return json(reply(body.deck, body.section));
    }
    if (u.pathname.endsWith('/sync/patients')) return json(PATIENTS);
    if (u.pathname.endsWith('/admissions')) return json({ admissions: ADMISSIONS });
    if (u.pathname.endsWith('/ward-rounds')) return json({ wardRounds: u.searchParams.get('patientId') === '1' ? ROUNDS : [] });
    if (u.pathname.endsWith('/risk-assessments')) {
      const dvt = u.searchParams.get('type') === 'dvt' && u.searchParams.get('patientId') === '1';
      return json({ assessments: dvt ? [{ id: 'd1', patient_id: '1', assessment_type: 'dvt', risk_factors: { age_41_60: true, major_surgery_45min: true, patient_confined_bed: true }, prevention_measures: { pharmacological_prophylaxis: true, early_mobilization: true } }] : [] });
    }
    return json([]);
  });
  return asked;
}

const slideTitles = async (page: Page) => {
  await page.getByTitle('Slide manager panel').click();
  const panel = page.locator('.absolute.left-0').filter({ hasText: /^Slides \(/ });
  const titles = await panel.locator('p.font-medium').allTextContents();
  await panel.locator('.sticky button').click(); // the panel's own close button
  return titles;
};

test('mortality review: Claude reviews the death from the de-identified record; the record is the appendix', async ({ page }) => {
  const asked = await serve(page);
  await page.goto('/e2e-harness/meeting-decks.html?kind=mortality');
  await page.getByPlaceholder('Search patients by name or hospital number...').fill('Decedent');
  await page.getByRole('button', { name: /Synthetic Decedent/ }).click();
  await page.getByRole('button', { name: /Professor-level mortality review/ }).click();

  await expect(page.getByTestId('ai-deck-banner')).toContainText('systems, not blame');
  expect(asked.map((a) => a.section)).toEqual(expect.arrayContaining(['mr-summary', 'mr-course', 'mr-death', 'mr-analysis', 'mr-factors', 'mr-condition', 'mr-preventability', 'mr-actions', 'mr-close']));
  expect(asked.every((a) => a.deck === 'mortality' && a.patient_id === '1')).toBe(true);
  const sent = asked[0];
  expect(sent.topic).toBe('Death of a patient admitted with Flame burns 40% TBSA');
  expect(sent.case_text).toContain('Day 0: complaint: Pain and thirst');
  expect(sent.case_text).toContain('Day 2: complaint: Breathless');
  expect(sent.case_text).toContain('Vitals: BP 90/50, PR 128, SpO2 86%');
  expect(sent.case_text).not.toMatch(/Synthetic|Decedent|PS-TEST-1|2026-12/);

  const titles = await slideTitles(page);
  expect(titles[0]).toBe('MORTALITY REVIEW');
  expect(titles).toContain('mortality/mr-death: the one idea of this slide');
  const app = titles.indexOf('Appendix: the documented record');
  expect(app).toBeGreaterThan(titles.indexOf('mortality/mr-close: the one idea of this slide'));
  // the appendix is the documented record — with the vital signs the review used to miss
  expect(titles.slice(app)).toEqual(expect.arrayContaining(['Patient Summary', 'Vital Signs — Chronological Record', 'Events Preceding Death']));
  expect(titles[titles.length - 1]).toBe('Thank You');
  if (process.env.SHOTS) await page.screenshot({ path: `${process.env.SHOTS}/mortality-ai.png`, fullPage: true });
});

test('the plain mortality review now places ward rounds by day and shows the vital signs', async ({ page }) => {
  await serve(page);
  await page.goto('/e2e-harness/meeting-decks.html?kind=mortality');
  await page.getByPlaceholder('Search patients by name or hospital number...').fill('Decedent');
  await page.getByRole('button', { name: /Synthetic Decedent/ }).click();
  await page.getByRole('button', { name: /^Generate Mortality Review/ }).click();
  const titles = await slideTitles(page);
  expect(titles).toEqual(expect.arrayContaining(['Day 0 — 1 Dec 2026', 'Day 2 — 3 Dec 2026', 'Vital Signs — Chronological Record']));
  await expect(page.getByTestId('ai-deck-banner')).toHaveCount(0);
});

test('VTE audit: Claude presents the audit from anonymous figures; the audit tables are the appendix', async ({ page }) => {
  const asked = await serve(page);
  await page.goto('/e2e-harness/meeting-decks.html?kind=vte');
  const go = page.getByRole('button', { name: /Professor-level VTE audit/ });
  await expect(go).toBeEnabled({ timeout: 20000 });
  await go.click();

  await expect(page.getByTestId('ai-deck-banner')).toContainText('only the audit figures');
  expect(asked.map((a) => a.section)).toEqual(expect.arrayContaining(['vte-why', 'vte-standard', 'vte-results', 'vte-gaps', 'vte-science', 'vte-setting', 'vte-actions', 'vte-close']));
  const sent = asked[0];
  expect(sent.deck).toBe('vte');
  expect(sent.patient_id ?? null).toBeNull();
  expect(sent.case_text).toContain('Risk-assessed with the Caprini score: 1 of 2 (50%). Not assessed: 1.');
  expect(sent.case_text).toMatch(/P\d: .*Flame burns 40% TBSA; Caprini \d+ \(.+\); prophylaxis: Pharmacological Prophylaxis, Early Mobilization/);
  expect(sent.case_text).toContain('Hand injury; not assessed');
  expect(sent.case_text).not.toMatch(/Synthetic|Decedent|PS-TEST/);

  const titles = await slideTitles(page);
  expect(titles[0]).toBe('VTE PROPHYLAXIS AUDIT');
  expect(titles).toContain('vte/vte-results: the one idea of this slide');
  const app = titles.indexOf('Appendix: the audit data');
  expect(app).toBeGreaterThan(0);
  expect(titles.slice(app)).toEqual(expect.arrayContaining(['Audit Summary']));
  // no per-patient name slides in Claude's deck
  expect(titles.some((t) => /Synthetic/.test(t))).toBe(false);
  if (process.env.SHOTS) await page.screenshot({ path: `${process.env.SHOTS}/vte-ai.png`, fullPage: true });
});
