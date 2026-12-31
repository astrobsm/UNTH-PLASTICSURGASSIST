/**
 * Honesty sweep (31 Dec 2026): made-up outputs a clinician or administrator
 * could take for real. These source scans keep them gone.
 */
import { describe, it, expect } from 'vitest';
import { existsSync, readFileSync } from 'fs';
import { resolve } from 'path';
import { labFlagText } from '../utils/labFlagText';
import { reportedConfidence } from '../services/ocrService';

const path = (p: string) => resolve(__dirname, '..', p);
const read = (p: string) => readFileSync(path(p), 'utf8');
/** Source without comments, so explanatory comments may mention the old behaviour. */
const code = (p: string) => read(p).replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|[^:])\/\/.*$/gm, '$1');

/** Services that produce clinical values: no randomness, ever. */
const CLINICAL_FILES = [
  'services/burnExpertAIService.ts',
  'services/burnCareService.ts',
  'services/aiWoundMeasurement.ts',
  'services/scarColourAnalysis.ts',
  'services/trendAnalytics.ts',
  'services/labService.ts',
  'services/ocrService.ts',
  'services/skinGraftService.ts',
  'services/woundAiReviewService.ts',
  'services/unthPatientService.ts',
  'utils/burnChartReview.ts',
  'components/burnCare/AIBurnExpert.tsx',
  'components/burnCare/BurnAdmissionForm.tsx',
  'components/burnCare/BurnFollowUpAssessment.tsx',
  'components/burnCare/BurnMonitoringDashboard.tsx',
];

describe('no random numbers in clinical code', () => {
  for (const f of CLINICAL_FILES) {
    it(f, () => {
      if (!existsSync(path(f))) return;
      // IDs built with Math.random().toString(36) are not clinical values.
      const src = code(f).replace(/Math\.random\(\)\.toString\(36\)/g, '');
      expect(src).not.toMatch(/Math\.random/);
    });
  }
});

describe('Admin: no fake metrics, backups or restores', () => {
  const admin = code('pages/Admin.tsx');
  it('has no invented numbers', () => {
    for (const fake of ['15 days, 3 hours', '45.2 MB', 'performanceScore', 'errorCount: 3', '1,247', '245ms', '99.8%', '0.12%']) {
      expect(admin).not.toContain(fake);
    }
  });
  it('has no simulated backup/restore or their success messages', () => {
    expect(admin).not.toMatch(/backup completed successfully/i);
    expect(admin).not.toMatch(/restored successfully/i);
    expect(admin).not.toContain('BackupModal');
    expect(admin).not.toContain('handleDatabaseRestore');
    expect(admin).toContain('Supabase dashboard');
  });
  it('the fake admin service (random CPU, demo credential check) is gone', () => {
    expect(existsSync(path('services/adminService.ts'))).toBe(false);
  });
});

describe('other made-up outputs stay gone', () => {
  it('no invented transfer history', () => {
    expect(code('components/PatientTransfer.tsx')).not.toContain('Acute appendicitis');
  });
  it('no fake "sign-out request submitted"', () => {
    expect(code('components/performance/PerformanceDashboard.tsx')).not.toMatch(/submitted successfully/);
  });
  it('OCR does not invent a confidence', () => {
    const ocr = code('services/ocrService.ts');
    expect(ocr).not.toMatch(/confidence \|\| 0\.8/);
    expect(ocr).not.toMatch(/aiConfidence = 0\.5/);
    expect(reportedConfidence(undefined)).toBe(0);
    expect(reportedConfidence(0.9)).toBe(0.9);
    expect(reportedConfidence(85)).toBe(0.85);
  });
  it('lab AI interpretation does not invent a risk level or confidence', () => {
    const lab = code('services/labService.ts');
    expect(lab).not.toMatch(/risk_level: parsed\.risk_level \|\| 'moderate'/);
    expect(lab).not.toMatch(/confidence_score: 0\.\d/);
    expect(lab).not.toContain("'AI analysis completed'");
  });
  it('summary confidence is not invented', () => {
    const s = code('services/unthPatientService.ts');
    expect(s).not.toMatch(/confidence: (50|40)\b/);
    expect(s).not.toMatch(/\|\| 75/);
  });
  it('lab flags are read, not guessed', () => {
    expect(code('pages/PatientSummariesPage.tsx')).not.toContain('Within normal limits');
    expect(labFlagText(undefined)).toBe('Flag not recorded');
    expect(labFlagText('normal')).toBe('Flagged normal');
    expect(labFlagText('critical_high')).toBe('ABNORMAL (critical high)');
  });
  it('SCORTEN assumes no normal labs', () => {
    const dash = code('components/burnCare/BurnMonitoringDashboard.tsx');
    expect(dash).not.toMatch(/serumBicarbonate: 22/);
    expect(dash).not.toMatch(/serumGlucose: 5\b/);
    expect(dash).toContain('BurnChartRandomBanner');
  });
});
