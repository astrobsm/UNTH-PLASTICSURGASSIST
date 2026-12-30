/**
 * The Medical Scribe in a real browser, desktop and phone: gather the record,
 * analyse with the app, read the analysis, export the summary, save it, write
 * an addressed report — and the Claude path, including Claude failing.
 */
import { test, expect, type Page, type Route } from '@playwright/test';

const PAGE = '/e2e-harness/clinical-scribe.html';
const NARRATIVE = 'Spreading redness up the left leg since yesterday, pain out of proportion to the skin changes. No crepitus. Had rigors overnight. Denies chest pain.';

const vitals = [
  ['2026-11-29T08:00:00Z', 37.4, 92, 124, 78, 18, 98], ['2026-11-30T08:00:00Z', 38.1, 104, 112, 70, 20, 97],
  ['2026-12-01T08:00:00Z', 38.6, 112, 102, 64, 22, 95], ['2026-12-02T08:00:00Z', 38.9, 118, 95, 60, 24, 94],
].map(([date, temperature, pulse, bp_systolic, bp_diastolic, respiratory_rate, spo2]) => ({ date, temperature, pulse, bp_systolic, bp_diastolic, respiratory_rate, spo2 }));

async function api(page: Page, opts: { claude?: 'ok' | 'fail' } = {}) {
  const saved: any[] = [];
  await page.addInitScript(() => localStorage.setItem('auth_token', 'test-token'));
  await page.route(/\/api\/(?!_lib\/)/, async (route: Route) => {
    const u = new URL(route.request().url());
    const p = u.pathname.replace(/^.*\/api/, '');
    const json = (body: any, status = 200) => route.fulfill({ status, contentType: 'application/json', body: JSON.stringify(body) });
    if (p.startsWith('/vital-signs')) return json({ vitals });
    if (p.startsWith('/prescriptions')) return json({ prescriptions: [{ medication_name: 'Ceftriaxone', dosage: '1 g', route: 'IV', frequency: 'daily', status: 'active' }] });
    if (p.startsWith('/admissions')) return json({ admissions: [{ admission_date: '2026-11-28', ward_location: 'Ward 2', admitting_diagnosis: 'Ascending cellulitis of the left leg' }] });
    if (p.startsWith('/progress-notes')) {
      if (route.request().method() === 'POST') { saved.push(route.request().postDataJSON()); return json({ note: { id: 1 } }, 201); }
      return json({ notes: [] });
    }
    if (p.startsWith('/clinical-encounters')) return json({ encounters: [], problems: [], plan_items: [] });
    if (p.startsWith('/ai/clinical-scribe')) {
      if (opts.claude === 'fail') return json({ error: 'Claude did not finish in time. The app analysis is still available.' }, 502);
      const action = u.searchParams.get('action');
      if (action === 'letter') return json({ letter: { subject: 'Re: [PATIENT] ([HOSPITAL-NO]) — Referral', salutation: 'Dear Dr Obi,', paragraphs: ['Thank you for seeing [PATIENT], who has necrotising soft-tissue infection.', 'I would value your advice on glycaemic control.'], lists: [], closing: 'Yours sincerely,' }, model: 'claude-opus-5-5', prompt_version: 'v', deidentified: true });
      return json({
        review: {
          urgency: 'emergency', headline: 'Necrotising fasciitis until proven otherwise — theatre today.',
          analysis: 'Claude: pain out of proportion with spreading erythema and a rising shock index is necrotising fasciitis until excluded.',
          critical_findings: [{ text: 'Probable necrotising fasciitis', urgency: 'emergency', action: 'Senior surgical review and theatre', timeframe: 'Within 1 hour' }],
          signs: [], vitals_summary: 'Deteriorating: shock index 1.24.', lab_headline: [], lab_findings: [], problems: ['Necrotising fasciitis'],
          differentials: [{ diagnosis: 'Necrotising fasciitis', likelihood: 'high', cant_miss: true, supporting: ['pain out of proportion'], against: [], next_step: 'Exploration' }],
          recommendations: { immediate: ['Theatre for exploration'], investigations: [], treatment: [], monitoring: [], escalation: [], to_document: [] },
          data_gaps: [], disagreements_with_app: [],
        },
        urgency: 'emergency',
        discrepancies: ["The AI did not address the app's finding: \"Rigors: Bacteraemia — a source (wound, line, urine, chest) must be found.\""],
        unaddressed: ['Rigors: Bacteraemia — a source (wound, line, urine, chest) must be found.'], model: 'claude-opus-5-5', prompt_version: 'clinical-scribe-test', deidentified: true,
      });
    }
    return json({});
  });
  return saved;
}

for (const device of [
  { name: 'desktop', viewport: { width: 1280, height: 900 } },
  { name: 'phone', viewport: { width: 390, height: 844 } },
]) {
  test.describe(device.name, () => {
    test.use({ viewport: device.viewport });

    test('app analysis → summary → saved → addressed report', async ({ page }) => {
      const saved = await api(page);
      await page.goto(PAGE);
      await expect(page.getByText('4 vital-sign sets for trends')).toBeVisible();
      await page.getByRole('radio', { name: 'App' }).click();
      await page.getByLabel('Signs and symptoms, in your own words').fill(NARRATIVE);
      await page.getByRole('button', { name: /Analyse with the app/ }).click();

      // Analysis
      await expect(page.getByText('Emergency', { exact: true })).toBeVisible();
      await expect(page.getByText(/Shock index 1\.24/).first()).toBeVisible();
      await expect(page.getByText('Needs action')).toBeVisible();
      await expect(page.getByRole('cell', { name: /Necrotising soft-tissue infection/ })).toBeVisible();
      await expect(page.getByText('Chest pain or breathlessness')).toHaveCount(0);   // denied
      if (process.env.SHOTS) await page.screenshot({ path: `${process.env.SHOTS}/scribe-analysis-${device.name}.png`, fullPage: true });

      // Summary: exports and save
      await page.getByRole('tab', { name: 'Clinical summary' }).click();
      await expect(page.getByRole('heading', { name: 'Clinical Summary' })).toBeVisible();
      const [pdf] = await Promise.all([page.waitForEvent('download'), page.getByRole('button', { name: 'PDF' }).click()]);
      expect(pdf.suggestedFilename()).toBe('Clinical_Summary_Onovo_Ugwu__PT-23456.pdf'.replace('__', '_'));
      const [doc] = await Promise.all([page.waitForEvent('download'), page.getByRole('button', { name: 'Word' }).click()]);
      expect(doc.suggestedFilename()).toMatch(/\.doc$/);
      await page.getByRole('button', { name: /Save to record/ }).click();
      await expect.poll(() => saved.length).toBe(1);
      expect(saved[0]).toMatchObject({ patient_id: '7', type: 'clinical_scribe' });
      expect(saved[0].soap.note).toMatch(/^\*\*MEDICAL SCRIBE ANALYSIS\*\*/);

      // Report to a named person and address
      await page.getByRole('tab', { name: 'Medical report' }).click();
      await page.getByLabel('Recipient title').fill('Dr');
      await page.getByLabel('Recipient name').fill('Ada Obi');
      await page.getByLabel('Institution').fill('Department of Medicine, UNTH');
      await page.getByLabel('Address').fill('Ituku-Ozalla\nEnugu');
      await page.getByLabel('Email').fill('ada@example.com');
      await page.getByRole('button', { name: /Write the report/ }).click();
      await expect(page.getByText('Dear Dr Ada Obi,')).toBeVisible();
      await expect(page.getByLabel('Letter body')).toHaveValue(/I would be grateful for your opinion on Onovo Ugwu/);
      await expect(page.getByRole('link', { name: 'Email' })).toHaveAttribute('href', /^mailto:ada%40example\.com/);
      const [lp] = await Promise.all([page.waitForEvent('download'), page.getByRole('button', { name: 'PDF' }).click()]);
      expect(lp.suggestedFilename()).toBe('Medical_Report_Onovo_Ugwu.pdf');
      if (process.env.SHOTS) await page.screenshot({ path: `${process.env.SHOTS}/scribe-report-${device.name}.png`, fullPage: true });
    });
  });
}

test('Claude: its analysis, the app finding it left out kept, and the names put back in the letter', async ({ page }) => {
  await api(page, { claude: 'ok' });
  await page.goto(PAGE);
  await expect(page.getByText('4 vital-sign sets for trends')).toBeVisible();
  await page.getByRole('radio', { name: 'Claude' }).click();
  await page.getByLabel('Signs and symptoms, in your own words').fill(NARRATIVE);
  await page.getByRole('button', { name: /Analyse with Claude/ }).click();
  await expect(page.getByText('Probable necrotising fasciitis')).toBeVisible();
  await expect(page.getByText('Where Claude and the app disagree')).toBeVisible();
  await expect(page.getByText(/app — not addressed by Claude/)).toBeVisible();
  await expect(page.getByText(/Claude \(claude-opus-5-5\), de-identified/)).toBeVisible();
  await page.getByRole('tab', { name: 'Medical report' }).click();
  await page.getByLabel('Recipient name').fill('Ada Obi');
  await page.getByRole('button', { name: /Write the report with Claude/ }).click();
  await expect(page.getByLabel('Letter body')).toHaveValue(/Thank you for seeing Onovo Ugwu, who has/);
  await expect(page.getByText('Re: Onovo Ugwu (PT-23456) — Referral')).toBeVisible();
});

test('Claude failing falls back to the app analysis, and says so', async ({ page }) => {
  await api(page, { claude: 'fail' });
  await page.goto(PAGE);
  await expect(page.getByText('4 vital-sign sets for trends')).toBeVisible();
  await page.getByRole('radio', { name: 'Claude' }).click();
  await page.getByLabel('Signs and symptoms, in your own words').fill(NARRATIVE);
  await page.getByRole('button', { name: /Analyse with Claude/ }).click();
  await expect(page.getByText(/Showing the app analysis instead/)).toBeVisible();
  await expect(page.getByText('Emergency', { exact: true })).toBeVisible();
  await expect(page.getByText(/App analysis \(rule-based\)/)).toBeVisible();
});
