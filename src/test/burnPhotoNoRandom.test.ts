/**
 * The burns "AI" used to fabricate clinical results with random numbers behind
 * fake processing delays: region-by-region TBSA and depth from one photo, and a
 * random healing trajectory / infection risk / progress % / "AI confidence" at
 * follow-up. These tests keep it gone.
 */
import { describe, it, expect } from 'vitest';
import { readFileSync } from 'fs';
import { resolve } from 'path';
import {
  burnExpertAIService,
  PHOTO_CANNOT_MAP_TBSA,
  FOLLOW_UP_PHOTO_NOTICE,
  type FollowUpClinicianInput,
} from '../services/burnExpertAIService';
import { hasLegacyRandomBurnAnalysis, OLD_BURN_AI_PLACEHOLDER_LABEL } from '../utils/burnAIPlaceholder';

const read = (p: string) => readFileSync(resolve(__dirname, '..', p), 'utf8');
/** Source without comments, so explanatory comments may mention the old behaviour. */
const code = (p: string) => read(p).replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|[^:])\/\/.*$/gm, '$1');

describe('no fabricated burn results in the source', () => {
  const service = code('services/burnExpertAIService.ts');

  it('burnExpertAIService has no Math.random and no fake delays', () => {
    expect(service).not.toMatch(/Math\.random/);
    expect(service).not.toMatch(/setTimeout/);
  });

  it('the removed random helpers stay removed', () => {
    for (const name of ['analyzeFollowUpImages', 'determineHealingTrajectory', 'assessInfectionRiskFromImages', 'generateRegionEstimates', 'estimateHealingDate']) {
      expect(service).not.toContain(name);
    }
    // aiConfidence survives only as a field TYPE on the legacy interface, never as a value.
    expect(service).not.toMatch(/aiConfidence\s*:(?!\s*number;)/);
  });

  it('the burns screens no longer call the photo/follow-up "AI" or apply photo regions to the chart', () => {
    const expert = code('components/burnCare/AIBurnExpert.tsx');
    const followUp = code('components/burnCare/BurnFollowUpAssessment.tsx');
    const admission = code('components/burnCare/BurnAdmissionForm.tsx');
    expect(expert).not.toMatch(/analyzeImageForBurns|regionEstimates|onApplyAIResults|confidence/);
    expect(followUp).not.toMatch(/analyzeFollowUpImages|aiConfidence|aiAnalysis\s*=/);
    expect(admission).not.toMatch(/onApplyAIResults/);
    for (const src of [expert, followUp]) expect(src).not.toMatch(/Math\.random|setTimeout/);
  });
});

describe('analyzeImageForBurns', () => {
  it('returns no region estimates and no TBSA, only the chart notice', () => {
    const r = burnExpertAIService.analyzeImageForBurns({ data: new Uint8ClampedArray(400).fill(200), width: 10, height: 10 });
    expect(r.regionEstimates).toEqual([]);
    expect(r.affectedRegions).toBe(0);
    expect(r.estimatedTBSA).toBeNull();
    expect(r.notice).toBe(PHOTO_CANNOT_MAP_TBSA);
    expect(r).not.toHaveProperty('dominantDepth');
  });
});

describe('generateBurnAnalysis', () => {
  it('reports clinician-charted regions with no confidence figure, same result every time', async () => {
    const regions = [
      { region: 'trunk_anterior' as const, percentBurned: 50, depth: 'deep_partial' as const, isCircumferential: false },
      { region: 'right_hand' as const, percentBurned: 100, depth: 'full_thickness' as const, isCircumferential: false },
    ];
    const a = await burnExpertAIService.generateBurnAnalysis(regions, 30, 70, 'thermal', false);
    const b = await burnExpertAIService.generateBurnAnalysis(regions, 30, 70, 'thermal', false);
    expect(a).not.toHaveProperty('confidence');
    for (const r of a.regions) {
      expect(r).not.toHaveProperty('confidence');
      expect(r.aiSuggested).toBe(false);
    }
    const strip = (x: typeof a) => ({ ...x, analyzedAt: null, processingTimeMs: null });
    expect(strip(a)).toEqual(strip(b));
  });
});

describe('summariseFollowUp (clinician inputs only)', () => {
  const now = new Date('2026-12-30T09:00:00Z');
  const input: FollowUpClinicianInput = {
    healingTrajectory: 'delayed',
    infectionGrade: 'spreading',
    infectionSignsNoted: 'erythema 3 cm beyond edge',
    percentHealed: 40,
    remainingOpenAreaPercent: 12,
    graftNeeded: 'maybe',
    note: 'slough on the flank',
  };

  it('same inputs give the same output', () => {
    const a = burnExpertAIService.summariseFollowUp(input, { totalTBSA: 20, fullThicknessTBSA: 4 }, 3, now);
    const b = burnExpertAIService.summariseFollowUp({ ...input }, { totalTBSA: 20, fullThicknessTBSA: 4 }, 3, now);
    expect(a).toEqual(b);
    expect(a.source).toBe('clinician');
    expect(a.input).toEqual(input);
  });

  it('holds no photo-derived values', () => {
    const a = burnExpertAIService.summariseFollowUp(input, { totalTBSA: 20 }, 3, now) as unknown as Record<string, unknown>;
    for (const k of ['healingTrajectory', 'infectionRisk', 'comparisonToBaseline', 'aiConfidence', 'estimatedHealingDate']) {
      expect(a).not.toHaveProperty(k);
    }
    expect(a.photosStored).toBe(3);
  });

  it('photos do not change the result (other than the count)', () => {
    const a = burnExpertAIService.summariseFollowUp(input, { totalTBSA: 20 }, 0, now);
    const b = burnExpertAIService.summariseFollowUp(input, { totalTBSA: 20 }, 9, now);
    expect({ ...a, photosStored: 0 }).toEqual({ ...b, photosStored: 0 });
  });

  it('nothing entered gives nothing derived', () => {
    const a = burnExpertAIService.summariseFollowUp(
      { healingTrajectory: null, infectionGrade: null, graftNeeded: null },
      {},
      2,
      now,
    );
    expect(a.complicationRisk).toBeNull();
    expect(a.nextReviewInDays).toBeNull();
    expect(a.nextReviewDate).toBeNull();
    expect(a.recommendations).toEqual([]);
    expect(a.warnings).toEqual([]);
  });

  it('derives risk from recorded TBSA and review timing from the clinician entries', () => {
    const a = burnExpertAIService.summariseFollowUp(input, { totalTBSA: 35 }, 0, now);
    expect(a.complicationRisk).toBe('high');
    expect(a.complicationRiskBasis).toMatch(/recorded TBSA 35%/);
    expect(a.nextReviewInDays).toBe(1); // spreading infection beats delayed (3)
    expect(a.nextReviewDate?.toISOString()).toBe('2026-12-31T09:00:00.000Z');
    expect(a.warnings.join(' ')).toMatch(/Spreading or systemic infection recorded/);
    expect(a.recommendations.join(' ')).toMatch(/possibly needed \(your entry\)/);

    const systemic = burnExpertAIService.summariseFollowUp({ ...input, infectionGrade: 'systemic' }, { totalTBSA: 10 }, 0, now);
    expect(systemic.nextReviewInDays).toBe(0);
    expect(systemic.warnings[0]).toMatch(/Systemic signs of infection recorded/);
    expect(systemic.complicationRisk).toBe('low');
  });

  it('the photo notice says photos are not read', () => {
    expect(FOLLOW_UP_PHOTO_NOTICE).toMatch(/does not read healing or infection from photos/);
  });
});

describe('old saved random analyses', () => {
  it('any saved aiAnalysis is flagged as the old placeholder', () => {
    const old = { aiAnalysis: { healingTrajectory: 'on_track', infectionRisk: 'high', aiConfidence: 0.83 } };
    expect(hasLegacyRandomBurnAnalysis(old)).toBe(true);
    expect(hasLegacyRandomBurnAnalysis({})).toBe(false);
    expect(hasLegacyRandomBurnAnalysis(null)).toBe(false);
    expect(OLD_BURN_AI_PLACEHOLDER_LABEL).toBe('Generated by an old placeholder — not a real assessment');
  });

  it('the dashboard labels them and does not show their values', () => {
    const dash = code('components/burnCare/BurnMonitoringDashboard.tsx');
    expect(dash).toContain('hasLegacyRandomBurnAnalysis(assessment)');
    expect(dash).not.toMatch(/aiAnalysis\.(healingTrajectory|infectionRisk|comparisonToBaseline|aiConfidence)/);
  });
});
