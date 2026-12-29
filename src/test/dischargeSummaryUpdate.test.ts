// @vitest-environment node
import { describe, it, expect } from 'vitest';
import fs from 'fs';
import path from 'path';
import { buildSummaryUpdate } from '../../api/_lib/dischargeSummaryUpdate.js';

describe('discharge summary edit', () => {
  it('writes the columns saving and reading use, not the old pair', () => {
    const u = buildSummaryUpdate(5, { procedures: ['Split skin graft'], conditionOnDischarge: 'Stable' })!;
    expect(u.sql).toMatch(/procedures_performed = \$1/);
    expect(u.sql).toMatch(/condition_at_discharge = \$2/);
    expect(u.sql).not.toMatch(/\bprocedures = |condition_on_discharge/);
    expect(u.params).toEqual(['["Split skin graft"]', 'Stable', 5]);
    expect(u.sql).toMatch(/WHERE id = \$3 RETURNING \*/);
  });

  it('accepts the snake_case shape the app and the device sync send', () => {
    const u = buildSummaryUpdate('9', {
      id: 9, patient_id: '7', primary_diagnosis: 'DFU', procedures_performed: ['Debridement'], condition_at_discharge: 'Stable',
      warning_symptoms: ['Fever'], follow_up_date: '2027-01-05T00:00:00Z', follow_up_clinic: 'Plastic Surgery clinic',
      wound_care_instructions: 'Daily dressing', dietary_advice: 'Diabetic diet',
    })!;
    expect(u.sql).toContain('primary_diagnosis = $1');
    expect(u.params).toContain('2027-01-05');
    expect(u.params).toContain('["Fever"]');
    expect(u.params).toContain('Daily dressing');
    expect(u.sql).not.toMatch(/patient_id|\bid = \$1/);
  });

  it('leaves missing and null fields alone, and refuses an empty edit', () => {
    const u = buildSummaryUpdate(1, { primary_diagnosis: null, hospital_course: 'Course' })!;
    expect(u.sql).not.toContain('primary_diagnosis');
    expect(u.params).toEqual(['Course', 1]);
    expect(buildSummaryUpdate(1, { summaryId: 1 })).toBeNull();
  });

  it('turns structured follow-up lines into text', () => {
    const u = buildSummaryUpdate(1, { follow_up_instructions: [{ clinic: 'PS clinic', date: '2027-01-05', doctor: '', instructions: 'Wound review' }] })!;
    expect(u.params[0]).toBe('PS clinic · 2027-01-05 · Wound review');
  });

  it('the endpoint uses it, and the device sync calls routable paths', () => {
    const api = fs.readFileSync(path.resolve(__dirname, '../../api/discharge-summaries.js'), 'utf8');
    expect(api).toContain('buildSummaryUpdate(summaryId, body)');
    expect(api).not.toMatch(/procedures = COALESCE|condition_on_discharge = COALESCE/);
    const sync = fs.readFileSync(path.resolve(__dirname, '../db/syncService.ts'), 'utf8');
    expect(sync).not.toMatch(/`\/discharge-summaries\/\$\{/);
  });
});
