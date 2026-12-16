/**
 * "Claude review" on wound photographs: the earliest and latest are chosen,
 * Claude's draft opens fully editable, and approval saves it as a clinical
 * encounter that a non-signer submits and a signer signs.
 */
import { test, expect, type Page } from '@playwright/test';

const DRAFT = {
  image_quality: { adequate: true, issues: [] },
  summary: 'Shallow ulcer with a red bed and a slough patch, smaller than before.',
  characteristics: { location: 'Medial malleolus', size: 'Cannot be measured from the photograph', wound_bed: 'Granulating with slough', tissue: { granulation_pct: 70, slough_pct: 30, necrotic_pct: 0, epithelial_pct: null }, edges: 'Flat, attached', exudate: 'Low', periwound: 'Intact', infection_signs: 'None visible', other: '' },
  classification: 'TIME: tissue — slough',
  progress: 'Smaller and cleaner than the first photograph: improving.',
  differential_diagnosis: [
    { diagnosis: 'Sickle cell leg ulcer', likelihood: 'Most likely', for: 'Medial malleolus; known sickle cell disease', against: '' },
    { diagnosis: 'Marjolin ulcer', likelihood: 'Must exclude', for: '', against: 'Healing, flat edges' },
  ],
  red_flags: [],
  cannot_assess: ['Depth and undermining', 'Odour'],
  investigations: ['FBC and reticulocytes'],
  plan: [
    { domain: 'Surgical / wound management', text: 'Sharp debridement of slough; alginate and compression once ABPI confirmed' },
    { domain: 'Nutrition', text: 'Dietitian review; zinc and folate' },
  ],
  follow_up: 'Weekly dressing clinic; repeat photographs in 2 weeks',
};

async function mockApi(page: Page, canSign: boolean) {
  const calls: { action: string; body: any }[] = [];
  await page.route((u) => u.pathname.startsWith('/api/') && !u.pathname.startsWith('/api/_lib/'), async (route) => {
    const url = new URL(route.request().url());
    const action = url.searchParams.get('action') || '';
    const body = route.request().postDataJSON?.() ?? null;
    if (url.pathname.startsWith('/api/clinical-encounters')) {
      calls.push({ action, body });
      if (route.request().method() === 'GET') return route.fulfill({ json: { encounters: [], problems: [], plan_items: [], can_sign: canSign } });
      if (action === 'wound_ai_review') return route.fulfill({ json: { review: DRAFT, model: 'claude-opus-5-5', prompt_version: 'wound-ai-review-v1', generated_at: '2026-12-14T10:00:00Z' } });
      if (action === 'save') return route.fulfill({ status: 201, json: { encounter: { id: 11, version: 1, status: 'draft', patient_id: '7', encounter_type: 'wound_ai_review', data: body.data, created_at: '', updated_at: '' } } });
      if (action === 'submit') return route.fulfill({ json: { encounter: { id: 11, version: 2, status: canSign ? 'signed' : 'pending_review', patient_id: '7', encounter_type: 'wound_ai_review', created_at: '', updated_at: '' }, encounters: [], problems: [], plan_items: [], can_sign: canSign } });
    }
    return route.fulfill({ json: {} });
  });
  return calls;
}

for (const canSign of [false, true]) {
  test(`Claude reviews the earliest and latest photographs; the clinician edits and ${canSign ? 'signs' : 'submits'} it`, async ({ page }) => {
    const calls = await mockApi(page, canSign);
    await page.goto('/e2e-harness/claude-wound-review.html');
    await page.getByTestId('claude-review-button').click();
    const dialog = page.getByTestId('claude-review-dialog');
    await expect(dialog).toBeVisible();
    // Earliest and latest are chosen; the middle one is not.
    await expect(dialog.getByTestId('claude-review-photo')).toHaveCount(3);
    await dialog.getByTestId('claude-review-notes').fill('8 weeks; probes to bone? not checked');
    if (process.env.SHOTS && !canSign) await page.screenshot({ path: `${process.env.SHOTS}/claude-review-pick.png` });
    await dialog.getByTestId('claude-review-generate').click();

    await expect(dialog.getByTestId('claude-review-editor')).toBeVisible();
    const sent = calls.find(c => c.action === 'wound_ai_review')!.body;
    expect(sent.patient_id).toBe('7');
    expect(sent.images).toHaveLength(2);
    expect(sent.images.map((i: any) => i.captured_at)).toEqual(['2026-11-01T09:00:00Z', '2026-12-01T09:00:00Z']);
    expect(sent.images[0].data_url).toMatch(/^data:image\/jpeg;base64,/);
    expect(sent.context).toMatchObject({ location: 'Left medial malleolus', aetiology: 'Sickle cell disease', clinician_notes: '8 weeks; probes to bone? not checked' });

    // Everything is editable: change the summary, a plan line, add a diagnosis.
    await expect(dialog.getByTestId('claude-review-ddx')).toHaveCount(2);
    await dialog.getByTestId('claude-review-summary').fill('Healing sickle cell ulcer; slough persists.');
    await dialog.getByTestId('claude-review-plan-line').first().fill('Sharp debridement at the bedside today');
    await dialog.getByRole('button', { name: 'Add a diagnosis' }).click();
    await expect(dialog.getByTestId('claude-review-ddx')).toHaveCount(3);
    await dialog.getByLabel('Diagnosis', { exact: true }).last().fill('Venous ulcer');
    // The draft (an older-shape answer, no foreign body) still edits: record one by hand.
    await dialog.getByLabel('Foreign body', { exact: true }).fill('Gravel in the lower third');
    await dialog.getByLabel('Foreign body %').fill('5');
    await dialog.getByLabel('Exposed bone', { exact: true }).fill('Bare cortex at the base');
    await dialog.getByLabel('Exposed bone %').fill('10');
    await expect(dialog.getByText(/You have edited the draft/)).toBeVisible();
    if (process.env.SHOTS && !canSign) await page.screenshot({ path: `${process.env.SHOTS}/claude-review-draft.png` });

    const submit = dialog.getByTestId('claude-review-submit');
    await expect(submit).toHaveText(canSign ? 'Approve & sign' : 'Submit for consultant approval');
    await submit.click();
    await expect(dialog).toBeHidden();

    const saved = calls.find(c => c.action === 'save')!.body;
    expect(saved.encounter_type).toBe('wound_ai_review');
    expect(saved.data.review.summary).toBe('Healing sickle cell ulcer; slough persists.');
    expect(saved.data.ai.review.summary).toBe(DRAFT.summary); // Claude's original kept
    expect(saved.data.review.differential_diagnosis.map((d: any) => d.diagnosis)).toEqual(['Sickle cell leg ulcer', 'Marjolin ulcer', 'Venous ulcer']);
    expect(saved.data.photos).toHaveLength(2);
    expect(saved.data.photos[0].src).toBeNull(); // device-only data URL not stored…
    expect(saved.data.photos[0].thumb).toMatch(/^data:image\/jpeg/); // …a small thumbnail is
    expect(saved.summary).toMatchObject({ title: 'Wound review from photographs (Claude)', edited: true });
    expect(saved.narrative).toMatch(/edited by the clinician; not valid until approved/);
    expect(saved.narrative).toMatch(/Sharp debridement at the bedside today/);
    expect(saved.narrative).toMatch(/Foreign body: Gravel in the lower third/);
    expect(saved.data.review.characteristics.tissue.foreign_body_pct).toBe(5);
    expect(saved.narrative).toMatch(/Exposed bone: Bare cortex at the base/);
    expect(saved.data.review.characteristics.tissue.bone_pct).toBe(10);
    expect(calls.some(c => c.action === 'submit')).toBe(true);
    await expect(page.getByText(canSign ? 'Review approved and signed' : 'Sent to the consultant for approval')).toBeVisible();
  });
}

test('offline: the clinician is told, and nothing is sent', async ({ page, context }) => {
  const calls = await mockApi(page, false);
  await page.goto('/e2e-harness/claude-wound-review.html');
  await page.getByTestId('claude-review-button').click();
  await context.setOffline(true);
  await page.getByTestId('claude-review-generate').click();
  await expect(page.getByRole('alert')).toHaveText(/offline/i);
  expect(calls.some(c => c.action === 'wound_ai_review')).toBe(false);
  await context.setOffline(false);
});
