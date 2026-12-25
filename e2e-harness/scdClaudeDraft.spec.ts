/** The "Draft with Claude" panel: sends one task, shows the reply as a draft with its tables, saves it. */
import { test, expect } from '@playwright/test';

const REPLY = [
  '1. **Red flags:** absent — no fever, ABPI 1.0 on the ulcer leg.',
  '2. **Summary:** 12 cm² left medial malleolar ulcer, 14 weeks.',
  '',
  '| Problem | Action | Who | When | Basis |',
  '| --- | --- | --- | --- | --- |',
  '| Heavy exudate | Alginate dressing | Nurse | Twice weekly | [General] |',
  '',
  'Draft for clinician review. Checked by: ________ Date: ________',
].join('\n');

test('draft with Claude: one task, rendered as a draft, saved on request', async ({ page }) => {
  const sent: any[] = [];
  await page.route(/\/api\/sickle-cell-ulcer\?action=draft/, async (r) => {
    sent.push(JSON.parse(r.request().postData() || '{}'));
    await r.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ draft: REPLY, model: 'claude-opus-5-5', prompt_version: 'scd-ulcer-1.0', deidentified: true, task: 'PLAN' }) });
  });
  const saved: any[] = [];
  await page.route(/\/api\/sickle-cell-ulcer$/, async (r) => {
    saved.push(JSON.parse(r.request().postData() || '{}'));
    await r.fulfill({ status: 201, contentType: 'application/json', body: '{"assessment":{"id":1}}' });
  });
  await page.goto('/e2e-harness/scd-claude-draft.html');
  const panel = page.getByTestId('scd-claude-draft');
  await expect(panel.getByRole('combobox').first()).toHaveValue('PLAN');
  await panel.getByRole('combobox').first().selectOption('HANDOUT');
  await expect(panel.getByText(/fluent .* speaker/)).toHaveCount(0);
  await panel.getByRole('combobox').nth(1).selectOption('Igbo');
  await expect(panel.getByText('A fluent Igbo speaker must check the translation')).toBeVisible();
  await page.getByTestId('scd-claude-run').click();

  const result = page.getByTestId('scd-claude-result');
  await expect(result.getByText(/DRAFT for clinician review/)).toBeVisible();
  await expect(result.locator('table')).toBeVisible();
  await expect(result.getByRole('cell', { name: 'Alginate dressing' })).toBeVisible();
  expect(sent[0]).toMatchObject({ patient_id: 'p1', task: 'HANDOUT', language: 'Igbo', age_years: 30 });
  expect(sent[0].app).toEqual({ area_cm2_length_x_width: 12 });

  await result.getByRole('button', { name: /Save draft to the record/ }).click();
  await expect.poll(() => saved.length).toBe(1);
  expect(saved[0]).toMatchObject({ patient_id: 'p1', readiness: 'Claude draft', notes: REPLY });
  expect(saved[0].clinical).toMatchObject({ task: 'PLAN', language: 'Igbo', prompt_version: 'scd-ulcer-1.0' });
  if (process.env.SHOTS) await page.screenshot({ path: `${process.env.SHOTS}/scd-claude-draft.png`, fullPage: true });
});
