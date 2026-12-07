/**
 * Research & Analytics end to end, with the server played by the spec:
 * the consult review, an analysis the app chooses, a suggested topic, PubMed
 * references, the drafted paper, and the Word and PDF exports. Synthetic data.
 */
import { test, expect } from '@playwright/test';
import { readFileSync } from 'fs';
// @ts-ignore plain JS server module
import { VARIABLES } from '../api/_lib/consultResearch.js';

let seed = 11;
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const CATS = ['Burns', 'Diabetic foot disease', 'Trauma / acute soft tissue injury', 'Pressure injury'];
const ROWS = Array.from({ length: 160 }, (_, i) => {
  const ooh = rnd() < 0.5; const cat = CATS[i % 4]; const surgery = cat === 'Burns' ? rnd() < 0.8 : rnd() < 0.3;
  const review = Math.round((ooh ? 15 + rnd() * 30 : 2 + rnd() * 10) * 10) / 10;
  return {
    study_id: `C${String(i + 1).padStart(4, '0')}`, age: 10 + Math.round(rnd() * 60), sex: rnd() < 0.5 ? 'Male' : 'Female',
    referring_department: ['Accident & Emergency', 'Internal medicine', 'Orthopaedics'][i % 3], urgency: ['emergency', 'urgent', 'routine'][i % 3],
    category_label: cat, out_of_hours: ooh, weekend: rnd() < 0.3, hours_to_review: review, reviewed_within_24h: review <= 24,
    surgery_performed: surgery, length_of_stay_days: surgery ? 12 + Math.round(rnd() * 15) : 4 + Math.round(rnd() * 6), month: `2026-${String(1 + (i % 10)).padStart(2, '0')}`,
    season: rnd() < 0.5 ? 'Rainy (Apr–Oct)' : 'Dry (Nov–Mar)', outcome: 'Discharged home', died: false,
  };
});
const REF = { pmid: '31234567', title: 'Pattern of plastic surgery consultations in a Nigerian teaching hospital', authors: ['Okoro AB', 'Eze C'], journal: 'Niger J Clin Pract', year: '2019', volume: '22', issue: '4', pages: '500-505', doi: '10.4103/x', abstract: 'Burns and chronic wounds dominated.' };

test('review, analyse, choose a topic, cite PubMed, draft and export the paper', async ({ page }) => {
  test.setTimeout(180_000);
  const writes: Array<{ section: string; context: any }> = [];
  await page.route(/\/api\/research/, async (route) => {
    const u = new URL(route.request().url());
    const a = u.searchParams.get('action');
    const json = (b: any) => route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(b) });
    if (a === 'dataset') return json({ variables: VARIABLES, rows: ROWS, meta: { n: ROWS.length, from: '2026-01-02', to: '2026-10-30', ethics_reference: 'UNTH/HREC/2026/12/001', generated_at: '2026-12-07', deidentified: true } });
    if (a === 'references') return json({ references: [REF] });
    if (a === 'write') {
      const b = route.request().postDataJSON(); writes.push(b);
      if (b.section === 'title') return json({ title: 'Plastic surgery consultations in Enugu: a review', running_title: 'Plastic surgery consults', keywords: ['Referral', 'Plastic surgery', 'Nigeria'] });
      return json({ text: `${b.section} text citing [1].`, unsupported: b.section === 'results' ? ['999'] : [] });
    }
    return json({});
  });
  await page.goto('/e2e-harness/research.html');

  // Consult review: headline and ready answers.
  await expect(page.getByText(/160 consults, 2026-01-02 to 2026-10-30/)).toBeVisible();
  await expect(page.getByText(/Ethics approval: UNTH\/HREC\/2026\/12\/001/)).toBeVisible();
  await page.getByRole('button', { name: /Are out-of-hours consults reviewed more slowly\?/ }).click();
  const result = page.getByTestId('analysis-result').first();
  await expect(result).toContainText('Mann–Whitney U test');
  await expect(result).toContainText('Why this test');
  await result.getByRole('button', { name: /Add to paper/ }).click();
  await expect(result.getByRole('button', { name: /In the paper/ })).toBeVisible();

  // Analyse: crosstab of surgery by condition.
  await page.getByRole('button', { name: 'Analyse' }).click();
  await page.getByLabel('Test').selectOption('crosstab');
  await page.getByLabel('Variable / outcome').selectOption('surgery_performed');
  await page.getByLabel('Grouping variable (optional for auto)').selectOption('category_label');
  await page.getByRole('button', { name: /Run analysis/ }).click();
  await expect(page.getByTestId('analysis-result').first()).toContainText('Pearson chi-square');
  if (process.env.SHOTS) await page.screenshot({ path: `${process.env.SHOTS}/research-analyse.png`, fullPage: true });
  await page.getByTestId('analysis-result').first().getByRole('button', { name: /Add to paper/ }).click();

  // Topics from the data.
  await page.getByRole('button', { name: 'Suggested topics' }).click();
  await expect(page.getByTestId('topic').first()).toBeVisible();
  await page.getByTestId('topic').filter({ hasText: 'Timeliness' }).getByRole('button', { name: /Use this topic/ }).click();

  // Paper: details filled from the topic and the ethics reference.
  await expect(page.getByLabel('Title')).toHaveValue(/Timeliness of plastic surgery consult responses/);
  await expect(page.getByLabel('Ethical approval statement')).toHaveValue(/UNTH\/HREC\/2026\/12\/001/);
  await page.getByLabel('Search PubMed').fill('plastic surgery consultations Nigeria');
  await page.getByRole('button', { name: 'Search' }).click();
  await page.getByLabel(`Cite ${REF.title}`).check();
  await expect(page.getByText(/^Okoro AB, Eze C\. Pattern of plastic surgery consultations/).last()).toBeVisible();

  await page.getByRole('button', { name: /Write the full draft/ }).click();
  await expect(page.getByLabel('Discussion')).toHaveValue('discussion text citing [1].', { timeout: 15000 });
  await expect(page.getByLabel('Abstract')).toHaveValue('abstract text citing [1].');
  await expect(page.getByText('Check these numbers — they are not in the results tables: 999')).toBeVisible();
  await expect(page.getByText(/Keywords:.*Referral; Plastic surgery; Nigeria/)).toBeVisible();
  expect(writes.map((w) => w.section)).toEqual(['introduction', 'methods', 'results', 'discussion', 'conclusion', 'abstract', 'title']);
  // The writer gets aggregate results and the chosen references — never a patient row.
  const ctx = JSON.stringify(writes[3].context);
  expect(ctx).toContain('Table 1.');
  expect(ctx).toContain(REF.title);
  expect(ctx).not.toContain('C0001');
  expect(writes[3].context.sections.introduction).toBe('introduction text citing [1].');
  if (process.env.SHOTS) await page.screenshot({ path: `${process.env.SHOTS}/research-paper.png`, fullPage: true });

  // Exports.
  const [docx] = await Promise.all([page.waitForEvent('download'), page.getByRole('button', { name: 'Word' }).last().click()]);
  expect(docx.suggestedFilename()).toBe('plastic-surgery-consultations-in-enugu-a-review.docx');
  const bytes = readFileSync(await docx.path());
  expect(bytes.subarray(0, 2).toString()).toBe('PK');
  const [pdf] = await Promise.all([page.waitForEvent('download'), page.getByRole('button', { name: 'PDF' }).last().click()]);
  expect(readFileSync(await pdf.path()).subarray(0, 4).toString()).toBe('%PDF');
});
