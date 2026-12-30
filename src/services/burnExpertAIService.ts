/**
 * Burn Expert AI Service
 * 
 * Burn assessment helpers built on guidelines and evidence-based burn care
 * protocols.
 *
 * TBSA comes ONLY from the clinician's Lund-Browder chart. Follow-up healing
 * and infection come ONLY from what the clinician records.
 *
 * History (30 Dec 2026): this file used to fabricate clinical results with
 * random numbers behind fake "processing" delays: burned body regions, % per
 * region, depth and "confidence" from a single photo; and at follow-up a
 * healing trajectory, infection risk, TBSA reduction, overall progress and
 * "AI confidence" that were dice rolls. All of that is gone. Records saved
 * before the fix may still hold those values; see src/utils/burnAIPlaceholder.ts.
 */

import { aiService } from './aiService';
import { 
  BurnDepth, 
  TBSARegion, 
  AnatomicalRegion, 
  LUND_BROWDER_CHART,
  burnCareService 
} from './burnCareService';

// ================== TYPES ==================

export type BurnDepthType = 'superficial' | 'superficial_partial' | 'deep_partial' | 'full_thickness';
export type SeverityLevel = 'minor' | 'moderate' | 'major' | 'critical';
export type AgeGroup = '0-1' | '1-4' | '5-9' | '10-14' | '15+';

export interface BodyRegionAssessment {
  regionId: AnatomicalRegion;
  regionName: string;
  percentBurned: number;
  depth: BurnDepth;
  /** Always false: every region comes from the clinician's chart. */
  aiSuggested: boolean;
  maxPercent: number;
  isCircumferential: boolean;
}

export interface BurnExpertAnalysis {
  regions: BodyRegionAssessment[];
  totalTBSA: number;
  partialThicknessTBSA: number;
  fullThicknessTBSA: number;
  dominantDepth: BurnDepth;
  severityLevel: SeverityLevel;
  recommendations: string[];
  warnings: string[];
  calculationMethod: 'rule_of_9s' | 'lund_browder';
  analyzedAt: Date;
  processingTimeMs: number;
}

/** What the app says about a burn photo: nothing clinical. */
export const PHOTO_CANNOT_MAP_TBSA =
  'A photo cannot map burned body regions or TBSA. Chart the burn on the Lund–Browder chart.';

export interface AIImageAnalysisResult {
  /** Always empty: a photo cannot say which body regions are burned. */
  regionEstimates: never[];
  /** Always 0. */
  affectedRegions: 0;
  /** Always null: TBSA comes only from the Lund-Browder chart. */
  estimatedTBSA: null;
  notice: string;
}

export interface BurnWoundAnalysis {
  woundArea: number; // in cm²
  estimatedDepth: BurnDepth;
  colorAnalysis: {
    red: number;
    pink: number;
    white: number;
    charred: number;
  };
  edemaPresent: boolean;
  blistersPresent: boolean;
  recommendations: string[];
}

export interface FluidResuscitationRecommendation {
  formula: 'parkland' | 'modified_brooke';
  totalVolume24h: number;
  firstHalfRate: number;
  secondHalfRate: number;
  crystalloidType: string;
  urineOutputTarget: string;
  adjustmentGuidance: string[];
}

export interface NutritionRecommendation {
  caloricTarget: number;
  proteinTarget: number;
  carbTarget: number;
  fatTarget: number;
  vitaminC: number;
  vitaminE: number;
  zinc: number;
  selenium: number;
  feedingRoute: string;
  specialConsiderations: string[];
}

// ================== FOLLOW-UP ASSESSMENT TYPES ==================

export type WoundHealingStatus = 'improving' | 'static' | 'deteriorating' | 'healed' | 'grafted';
export type GraftStatus = 'not_applicable' | 'pending' | 'taken' | 'partial_take' | 'failed';
export type InfectionStatus = 'none' | 'suspected' | 'confirmed' | 'resolving';
export type ScarAssessment = 'none' | 'hypertrophic' | 'keloid' | 'contracture' | 'normal_healing';

export interface FollowUpAssessment {
  id: string;
  burnPatientId: string;
  assessmentNumber: number;
  assessmentDate: Date;
  daysSinceInjury: number;
  assessedBy: string;
  
  // Wound Status
  woundStatus: WoundRegionStatus[];
  overallHealingStatus: WoundHealingStatus;
  percentEpithelialized: number;
  
  // Comparison to Previous
  tbsaChange: number;
  depthChange: 'improved' | 'same' | 'worsened' | 'mixed';
  healingRate: number; // % per week
  
  // Infection Assessment
  infectionStatus: InfectionStatus;
  infectionSigns: {
    increasedPain: boolean;
    erythema: boolean;
    purulentDischarge: boolean;
    malodor: boolean;
    fever: boolean;
    elevatedWBC: boolean;
    positiveWoundCulture: boolean;
  };
  cultureResults?: string;
  
  // Graft Assessment (if applicable)
  graftStatus?: GraftStatus;
  graftTakePercentage?: number;
  donorSiteStatus?: string;
  
  // Scar Assessment
  scarAssessment: ScarAssessment;
  vancouverScarScore?: VancouverScarScale;
  
  // Functional Assessment
  functionalStatus: {
    rangeOfMotion: 'full' | 'mild_limitation' | 'moderate_limitation' | 'severe_limitation';
    painLevel: number; // 0-10
    abilityToPerformADL: 'independent' | 'needs_assistance' | 'dependent';
  };
  
  // Images
  images: FollowUpImage[];
  
  /** The clinician's healing/infection assessment and what was derived from it. */
  clinicianSummary?: FollowUpClinicalSummary;
  /**
   * LEGACY: the old random "AI analysis". Never written now; old records may
   * hold it. Read through src/utils/burnAIPlaceholder.ts only.
   */
  aiAnalysis?: FollowUpAIAnalysis;
  
  // Recommendations
  recommendations: FollowUpRecommendation[];
  treatmentPlan: string;
  nextFollowUpDate?: Date;
  
  // Metadata
  createdAt: Date;
  updatedAt: Date;
}

export interface WoundRegionStatus {
  region: AnatomicalRegion;
  previousPercentBurned: number;
  currentPercentOpen: number;
  healingStatus: WoundHealingStatus;
  currentDepth: BurnDepth | 'healed';
  granulationQuality: 'good' | 'moderate' | 'poor' | 'not_applicable';
  epithelialization: 'complete' | 'progressing' | 'minimal' | 'none';
  requiresGrafting: boolean;
  infectionPresent: boolean;
  notes?: string;
}

export interface FollowUpImage {
  id: string;
  regionId?: AnatomicalRegion;
  imageUrl: string;
  capturedAt: Date;
  caption?: string;
  aiProcessed: boolean;
}

export interface VancouverScarScale {
  vascularity: 0 | 1 | 2 | 3; // Normal, Pink, Red, Purple
  pigmentation: 0 | 1 | 2; // Normal, Hypo, Hyper
  pliability: 0 | 1 | 2 | 3 | 4 | 5; // Normal to Contracture
  height: 0 | 1 | 2 | 3; // Flat to >5mm
  totalScore: number;
  interpretation: string;
}

/**
 * LEGACY ONLY. The shape of the old random "AI analysis" saved on follow-up
 * assessments before 30 Dec 2026. Nothing writes it any more; every value in
 * it was random. Show it only through src/utils/burnAIPlaceholder.ts.
 */
export interface FollowUpAIAnalysis {
  healingTrajectory: 'ahead_of_schedule' | 'on_track' | 'delayed' | 'stalled';
  estimatedHealingDate?: Date;
  graftRecommendation?: string;
  infectionRisk: 'low' | 'moderate' | 'high';
  complicationRisk: 'low' | 'moderate' | 'high';
  comparisonToBaseline: {
    tbsaReduction: number;
    depthImprovement: boolean;
    overallProgress: number; // 0-100%
  };
  aiConfidence: number;
  recommendations: string[];
  warnings: string[];
  analysisTimestamp: Date;
}

export type HealingTrajectory = 'ahead_of_schedule' | 'on_track' | 'delayed' | 'stalled';
export type ClinicianInfectionGrade = 'none' | 'local' | 'spreading' | 'systemic';
export type GraftNeeded = 'yes' | 'no' | 'maybe';

/** What the clinician recorded at this follow-up. Every field may be left blank. */
export interface FollowUpClinicianInput {
  healingTrajectory: HealingTrajectory | null;
  infectionGrade: ClinicianInfectionGrade | null;
  /** The signs the clinician saw (free text). */
  infectionSignsNoted?: string;
  /** % of the burn healed, if measured. */
  percentHealed?: number | null;
  /** Remaining open area (% TBSA), if measured. */
  remainingOpenAreaPercent?: number | null;
  graftNeeded: GraftNeeded | null;
  note?: string;
}

/**
 * The follow-up result. Everything in it is the clinician's entry or is
 * derived, with no randomness, from the clinician's entries and the recorded
 * TBSA; each derived part says what it came from.
 */
export interface FollowUpClinicalSummary {
  source: 'clinician';
  input: FollowUpClinicianInput;
  /** From the recorded TBSA / full-thickness TBSA; null when none is recorded. */
  complicationRisk: 'low' | 'moderate' | 'high' | null;
  complicationRiskBasis: string;
  /** From the clinician's trajectory and infection entries; null when neither is entered. */
  nextReviewInDays: number | null;
  nextReviewDate: Date | null;
  nextReviewBasis: string;
  /** From the clinician's trajectory, infection and graft entries. */
  recommendations: string[];
  /** From the clinician's entries and the recorded TBSA. */
  warnings: string[];
  photosStored: number;
  recordedAt: Date;
}

export const FOLLOW_UP_PHOTO_NOTICE =
  'Photos are stored for comparison; the app does not read healing or infection from photos — record your assessment.';

export interface FollowUpRecommendation {
  category: 'wound_care' | 'surgery' | 'rehabilitation' | 'infection' | 'nutrition' | 'psychology' | 'follow_up';
  priority: 'urgent' | 'high' | 'medium' | 'low';
  recommendation: string;
  rationale: string;
  actionRequired: boolean;
}

export interface HealingProgressReport {
  patientId: string;
  assessments: FollowUpAssessment[];
  initialTBSA: number;
  currentOpenWoundArea: number;
  totalHealingPercentage: number;
  averageHealingRatePerWeek: number;
  estimatedCompleteHealingDate?: Date;
  complicationsEncountered: string[];
  surgicalInterventions: string[];
  overallPrognosis: string;
}

// ================== CONSTANTS ==================

const REGION_NAMES: Record<AnatomicalRegion, string> = {
  'head_anterior': 'Head (Anterior)',
  'head_posterior': 'Head (Posterior)',
  'neck_anterior': 'Neck (Anterior)',
  'neck_posterior': 'Neck (Posterior)',
  'trunk_anterior': 'Trunk (Anterior)',
  'trunk_posterior': 'Trunk (Posterior)',
  'right_arm_anterior': 'Right Arm (Anterior)',
  'right_arm_posterior': 'Right Arm (Posterior)',
  'left_arm_anterior': 'Left Arm (Anterior)',
  'left_arm_posterior': 'Left Arm (Posterior)',
  'right_hand': 'Right Hand',
  'left_hand': 'Left Hand',
  'genitalia': 'Genitalia/Perineum',
  'right_thigh_anterior': 'Right Thigh (Anterior)',
  'right_thigh_posterior': 'Right Thigh (Posterior)',
  'left_thigh_anterior': 'Left Thigh (Anterior)',
  'left_thigh_posterior': 'Left Thigh (Posterior)',
  'right_leg_anterior': 'Right Lower Leg (Anterior)',
  'right_leg_posterior': 'Right Lower Leg (Posterior)',
  'left_leg_anterior': 'Left Lower Leg (Anterior)',
  'left_leg_posterior': 'Left Lower Leg (Posterior)',
  'right_foot': 'Right Foot',
  'left_foot': 'Left Foot',
};

const DEPTH_COLORS: Record<BurnDepth, { name: string; rgb: string; indicators: string[] }> = {
  'superficial': {
    name: '1° Superficial (Epidermal)',
    rgb: 'rgb(255, 182, 193)', // Light pink
    indicators: ['Erythema only', 'Painful to touch', 'No blisters', 'Blanches with pressure']
  },
  'superficial_partial': {
    name: '2° Superficial Partial',
    rgb: 'rgb(255, 99, 71)', // Red
    indicators: ['Moist, pink/red', 'Painful', 'Intact blisters', 'Blanches with pressure']
  },
  'deep_partial': {
    name: '2° Deep Partial',
    rgb: 'rgb(255, 215, 0)', // Yellow/waxy
    indicators: ['Dry, waxy appearance', 'Less painful', 'May have ruptured blisters', 'Sluggish capillary refill']
  },
  'full_thickness': {
    name: '3° Full Thickness',
    rgb: 'rgb(139, 69, 19)', // Brown/charred
    indicators: ['Leathery, dry', 'Painless', 'White, brown, or charred', 'No blanching']
  },
};

// ================== AI BURN EXPERT SERVICE ==================

class BurnExpertAIService {
  private isProcessing: boolean = false;

  /**
   * A photo cannot tell which body regions are burned, how much of each, or
   * TBSA, so this returns no estimate at all, only the notice to chart the burn
   * on the Lund-Browder chart. (It used to roll dice for every one of those.)
   */
  analyzeImageForBurns(
    _imageData?: unknown,
    _ageGroup: AgeGroup = '15+'
  ): AIImageAnalysisResult {
    return {
      regionEstimates: [],
      affectedRegions: 0,
      estimatedTBSA: null,
      notice: PHOTO_CANNOT_MAP_TBSA,
    };
  }

  /**
   * Generate comprehensive burn analysis with AI assistance
   */
  async generateBurnAnalysis(
    regions: TBSARegion[],
    patientAge: number,
    patientWeight: number,
    mechanism: string,
    hasInhalationInjury: boolean
  ): Promise<BurnExpertAnalysis> {
    const startTime = Date.now();
    const ageGroup = burnCareService.getAgeGroup(patientAge);
    
    // Calculate TBSA totals
    const totalTBSA = burnCareService.calculateTBSALundBrowder(regions, patientAge);
    
    const partialThicknessTBSA = this.calculateDepthSpecificTBSA(
      regions.filter(r => r.depth === 'superficial_partial' || r.depth === 'deep_partial'),
      patientAge
    );
    
    const fullThicknessTBSA = this.calculateDepthSpecificTBSA(
      regions.filter(r => r.depth === 'full_thickness'),
      patientAge
    );
    
    // Determine dominant depth
    const dominantDepth = this.getDominantDepthFromRegions(regions);
    
    // Calculate severity level
    const severityLevel = this.calculateSeverityLevel(
      totalTBSA,
      fullThicknessTBSA,
      hasInhalationInjury,
      patientAge,
      mechanism
    );
    
    // Generate recommendations
    const recommendations = this.generateRecommendations(
      totalTBSA,
      regions,
      patientAge,
      patientWeight,
      mechanism,
      hasInhalationInjury,
      severityLevel
    );
    
    // Generate warnings
    const warnings = this.generateWarnings(
      totalTBSA,
      regions,
      mechanism,
      hasInhalationInjury,
      patientAge
    );
    
    // Convert TBSARegion to BodyRegionAssessment. These are the clinician's
    // charted regions, so there is no "confidence" to report.
    const bodyRegions: BodyRegionAssessment[] = regions.map(r => ({
      regionId: r.region,
      regionName: REGION_NAMES[r.region] || r.region,
      percentBurned: r.percentBurned,
      depth: r.depth,
      aiSuggested: false,
      maxPercent: LUND_BROWDER_CHART[r.region]?.[ageGroup] || 0,
      isCircumferential: r.isCircumferential
    }));
    
    return {
      regions: bodyRegions,
      totalTBSA,
      partialThicknessTBSA,
      fullThicknessTBSA,
      dominantDepth,
      severityLevel,
      recommendations,
      warnings,
      calculationMethod: 'lund_browder',
      analyzedAt: new Date(),
      processingTimeMs: Date.now() - startTime
    };
  }

  /**
   * Get AI-powered clinical recommendations using Claude
   */
  async getAIClinicalRecommendations(
    totalTBSA: number,
    burnDepths: BurnDepth[],
    mechanism: string,
    patientAge: number,
    patientWeight: number,
    hasInhalationInjury: boolean,
    affectedAreas: string[]
  ): Promise<string[]> {
    const isAIReady = await aiService.isReady();
    
    if (!isAIReady) {
      // Return rule-based recommendations if AI is not available
      return this.generateRuleBasedRecommendations(
        totalTBSA,
        burnDepths,
        mechanism,
        patientAge,
        hasInhalationInjury
      );
    }
    
    try {
      const prompt = `
As a burn care expert, provide specific clinical recommendations for this burn patient:

Patient Details:
- Age: ${patientAge} years
- Weight: ${patientWeight} kg
- TBSA: ${totalTBSA}%
- Burn Mechanism: ${mechanism}
- Burn Depths: ${burnDepths.join(', ')}
- Affected Areas: ${affectedAreas.join(', ')}
- Inhalation Injury: ${hasInhalationInjury ? 'Yes' : 'No'}

Unit protocol (do not contradict): resuscitation fluid is ATLS 10th — 2 mL/kg/%TBSA in adults, 3 mL/kg/%TBSA in children under 14, 4 mL/kg/%TBSA for high-voltage electrical injury — half in the first 8 hours from the time of the burn, titrated hourly to urine output (adult 0.5-1, child 1-1.5, pigmented urine 1-1.5 mL/kg/hr). Formal IV resuscitation for 15% TBSA or more in adults, 10% or more in children. Do not quote the 4 mL/kg/%TBSA Parkland volume for thermal burns.

Provide 5-8 specific, actionable clinical recommendations focusing on:
1. Immediate resuscitation needs
2. Wound care approach
3. Pain management
4. Monitoring priorities
5. Special considerations based on mechanism/location

Format as a JSON array of recommendation strings.
`;

      const response = await aiService.generateResponse(prompt);
      
      if (response) {
        try {
          const parsed = JSON.parse(response);
          if (Array.isArray(parsed)) {
            return parsed.slice(0, 8);
          }
        } catch {
          // If JSON parsing fails, split by newlines
          return response.split('\n').filter(line => line.trim().length > 0).slice(0, 8);
        }
      }
    } catch (error) {
      console.error('AI recommendations error:', error);
    }
    
    // Fallback to rule-based recommendations
    return this.generateRuleBasedRecommendations(
      totalTBSA,
      burnDepths,
      mechanism,
      patientAge,
      hasInhalationInjury
    );
  }

  /**
   * Calculate fluid resuscitation requirements
   */
  calculateFluidResuscitation(
    weight: number,
    tbsa: number,
    timeOfBurn: Date,
    ageYears?: number | null,
    highVoltage = false
  ): FluidResuscitationRecommendation {
    // ATLS 10th (owner decision, 30 Dec 2026): 2 mL/kg/%TBSA adults, 3 mL children
    // under 14, 4 mL high-voltage electrical — the burn care service's plan, so
    // this matches the admission form, the monitoring screen and the burns review.
    const plan = burnCareService.calculateParklandFormula(weight, tbsa, timeOfBurn, new Date(), ageYears ?? null, { highVoltage });
    const hoursFromBurn = (Date.now() - timeOfBurn.getTime()) / (1000 * 60 * 60);
    const secondHalfRate = plan.secondHalfVolume / 16;
    const firstHalfRate = hoursFromBurn < 8 ? plan.currentRate : secondHalfRate;
    const uo = plan.urineOutputTarget;

    return {
      formula: 'parkland',
      totalVolume24h: plan.totalVolume24h,
      firstHalfRate: Math.round(firstHalfRate),
      secondHalfRate: Math.round(secondHalfRate),
      crystalloidType: 'Lactated Ringer\'s Solution',
      urineOutputTarget: `${Math.round(weight * uo.min)}-${Math.round(weight * uo.max)} mL/hr (${uo.min}-${uo.max} mL/kg/hr)`,
      adjustmentGuidance: [
        `${burnCareService.atlsMlPerKg(weight, ageYears, highVoltage)} mL/kg/%TBSA is a starting estimate (ATLS 10th) — urine output sets the actual rate`,
        `Increase rate by 20% if urine output < ${uo.min} mL/kg/hr (30% if under ${Math.round(uo.min * 0.6 * 100) / 100})`,
        `Decrease rate by 10-20% if urine output > ${uo.max} mL/kg/hr`,
        'Monitor for fluid overload signs',
        'Consider albumin after 24 hours if needed',
        'Reassess hourly during active resuscitation'
      ]
    };
  }

  /**
   * Check burn center referral criteria
   */
  checkBurnCenterCriteria(
    tbsa: number,
    fullThicknessTBSA: number,
    hasInhalationInjury: boolean,
    age: number,
    burnLocations: string[],
    mechanism: string,
    hasCircumferential: boolean
  ): { meetsCriteria: boolean; reasons: string[] } {
    const reasons: string[] = [];
    
    // ABA Burn Center Referral Criteria
    if (age < 10 && tbsa > 10) {
      reasons.push(`Pediatric patient (${age} years) with >10% TBSA`);
    } else if (age > 50 && tbsa > 10) {
      reasons.push(`Elderly patient (${age} years) with >10% TBSA`);
    } else if (tbsa > 20) {
      reasons.push(`TBSA >20% (${tbsa.toFixed(1)}%)`);
    }
    
    if (fullThicknessTBSA > 5) {
      reasons.push(`Full thickness burns >5% TBSA (${fullThicknessTBSA.toFixed(1)}%)`);
    }
    
    const specialAreas = ['head_anterior', 'head_posterior', 'right_hand', 'left_hand', 
      'right_foot', 'left_foot', 'genitalia'];
    const hasSpecialArea = burnLocations.some(loc => 
      specialAreas.some(special => loc.includes(special.replace('_anterior', '').replace('_posterior', '')))
    );
    
    if (hasSpecialArea) {
      reasons.push('Burns involving face, hands, feet, or genitalia');
    }
    
    if (hasInhalationInjury) {
      reasons.push('Inhalation injury suspected or confirmed');
    }
    
    if (mechanism === 'electrical' || mechanism === 'chemical') {
      reasons.push(`${mechanism.charAt(0).toUpperCase() + mechanism.slice(1)} burn`);
    }
    
    if (hasCircumferential) {
      reasons.push('Circumferential burn present');
    }
    
    return {
      meetsCriteria: reasons.length > 0,
      reasons
    };
  }

  // ================== PRIVATE HELPER METHODS ==================

  private calculateDepthSpecificTBSA(regions: TBSARegion[], age: number): number {
    const ageGroup = burnCareService.getAgeGroup(age);
    let total = 0;
    
    for (const region of regions) {
      const maxPercent = LUND_BROWDER_CHART[region.region]?.[ageGroup] || 0;
      total += (region.percentBurned / 100) * maxPercent;
    }
    
    return Math.round(total * 10) / 10;
  }

  private getDominantDepthFromRegions(regions: TBSARegion[]): BurnDepth {
    if (regions.length === 0) return 'superficial';
    
    const depthCounts: Record<BurnDepth, number> = {
      'superficial': 0,
      'superficial_partial': 0,
      'deep_partial': 0,
      'full_thickness': 0
    };
    
    regions.forEach(r => {
      depthCounts[r.depth]++;
    });
    
    const maxCount = Math.max(...Object.values(depthCounts));
    const dominant = Object.entries(depthCounts).find(([_, count]) => count === maxCount);
    
    return (dominant?.[0] as BurnDepth) || 'superficial_partial';
  }

  private calculateSeverityLevel(
    tbsa: number,
    fullThicknessTBSA: number,
    hasInhalation: boolean,
    age: number,
    mechanism: string
  ): SeverityLevel {
    // Critical
    if (tbsa > 40 || (hasInhalation && tbsa > 20) || mechanism === 'electrical' && tbsa > 10) {
      return 'critical';
    }
    
    // Major
    if (tbsa > 20 || fullThicknessTBSA > 10 || hasInhalation || 
        (age < 10 && tbsa > 10) || (age > 50 && tbsa > 10)) {
      return 'major';
    }
    
    // Moderate
    if (tbsa > 10 || fullThicknessTBSA > 5) {
      return 'moderate';
    }
    
    return 'minor';
  }

  private generateRecommendations(
    tbsa: number,
    regions: TBSARegion[],
    age: number,
    weight: number,
    mechanism: string,
    hasInhalation: boolean,
    _severity: SeverityLevel
  ): string[] {
    const recommendations: string[] = [];
    
    // Fluid resuscitation
    if (tbsa >= burnCareService.majorBurnThreshold(weight, age)) {
      const plan = burnCareService.calculateParklandFormula(weight, tbsa, new Date(), new Date(), age);
      recommendations.push(
        `Initiate fluid resuscitation: ${plan.totalVolume24h}mL LR over 24 hours from the time of the burn (ATLS 10th, ${burnCareService.atlsMlPerKg(weight, age)} mL/kg/%TBSA; 4 mL if high-voltage electrical)`
      );
      recommendations.push(`Insert Foley catheter and monitor urine output hourly (target: ${plan.urineOutputTarget.min}-${plan.urineOutputTarget.max} mL/kg/hr)`);
    }
    
    // Pain management
    if (tbsa < 15) {
      recommendations.push('Pain management: Consider oral/IV analgesics as appropriate');
    } else {
      recommendations.push('Pain management: IV opioids may be required for adequate analgesia');
    }
    
    // Wound care
    const hasDeepBurns = regions.some(r => r.depth === 'deep_partial' || r.depth === 'full_thickness');
    if (hasDeepBurns) {
      recommendations.push('Consider early surgical consultation for debridement and grafting assessment');
    }
    recommendations.push('Apply a topical antimicrobial dressing to burn wounds (silver sulfadiazine 1% only for deep areas, not the face; not with a sulfonamide allergy, not under 2 months of age, not near term in pregnancy — otherwise a silver dressing or medical honey)');
    
    // Inhalation injury
    if (hasInhalation) {
      recommendations.push('Secure airway early - consider prophylactic intubation if progressive edema expected');
      recommendations.push('Obtain carboxyhemoglobin levels and arterial blood gas');
    }
    
    // Special mechanisms
    if (mechanism === 'electrical') {
      recommendations.push('Continuous cardiac monitoring for at least 24 hours');
      recommendations.push('Check CK levels and monitor for myoglobinuria');
      recommendations.push('Assess for occult deep tissue injury at entry/exit points');
    }
    
    if (mechanism === 'chemical') {
      recommendations.push('Copious irrigation (at least 30 minutes for alkali burns)');
      recommendations.push('Identify caustic agent and contact Poison Control if needed');
    }
    
    // Circumferential burns
    if (regions.some(r => r.isCircumferential)) {
      recommendations.push('Monitor distal pulses and capillary refill hourly');
      recommendations.push('Prepare for possible escharotomy if compartment syndrome develops');
    }
    
    // Age-specific
    if (age < 10 || age > 50) {
      recommendations.push('Increased monitoring due to age-related vulnerability');
    }
    
    // Tetanus
    recommendations.push('Verify tetanus immunization status and update if needed');
    
    // Nutrition
    if (tbsa >= 20) {
      recommendations.push('Initiate early enteral nutrition within 24 hours');
    }
    
    return recommendations;
  }

  private generateWarnings(
    tbsa: number,
    regions: TBSARegion[],
    mechanism: string,
    hasInhalation: boolean,
    age: number
  ): string[] {
    const warnings: string[] = [];
    
    if (tbsa >= 30) {
      warnings.push('⚠️ Critical burn: High risk of burn shock - aggressive resuscitation required');
    }
    
    if (hasInhalation) {
      warnings.push('⚠️ Inhalation injury: Airway may deteriorate rapidly - prepare for intubation');
    }
    
    if (regions.some(r => r.isCircumferential && (
      r.region.includes('trunk') || r.region.includes('arm') || r.region.includes('leg')
    ))) {
      warnings.push('⚠️ Circumferential burn: Risk of compartment syndrome - monitor hourly');
    }
    
    if (mechanism === 'electrical') {
      warnings.push('⚠️ Electrical burn: Internal injuries may be extensive despite small surface involvement');
      warnings.push('⚠️ Cardiac arrhythmia risk - continuous monitoring required');
    }
    
    if (mechanism === 'chemical') {
      warnings.push('⚠️ Chemical burn: Systemic toxicity possible - monitor for organ dysfunction');
    }
    
    const hasHandOrFoot = regions.some(r => 
      r.region.includes('hand') || r.region.includes('foot')
    );
    if (hasHandOrFoot) {
      warnings.push('⚠️ Hand/foot involvement: Early ROM exercises critical to prevent contractures');
    }
    
    const hasGenitalBurn = regions.some(r => r.region === 'genitalia');
    if (hasGenitalBurn) {
      warnings.push('⚠️ Perineal burns: Insert Foley catheter before edema develops');
    }
    
    if (age < 2) {
      warnings.push('⚠️ Infant patient: Consider non-accidental injury if history inconsistent');
    }
    
    return warnings;
  }

  private generateRuleBasedRecommendations(
    tbsa: number,
    burnDepths: BurnDepth[],
    mechanism: string,
    age: number,
    hasInhalation: boolean
  ): string[] {
    const recommendations: string[] = [];
    
    if (tbsa >= burnCareService.majorBurnThreshold(null, age)) {
      recommendations.push(`Initiate IV fluid resuscitation timed from the burn: ATLS 10th ${burnCareService.isBurnChild(null, age) ? 3 : 2} mL/kg/%TBSA (2 mL adults, 3 mL children under 14, 4 mL high-voltage electrical), titrated to urine output`);
    }
    
    if (hasInhalation) {
      recommendations.push('Secure airway and monitor for progressive edema');
    }
    
    if (burnDepths.includes('full_thickness')) {
      recommendations.push('Early surgical consultation for debridement assessment');
    }
    
    recommendations.push('Apply appropriate antimicrobial dressings');
    recommendations.push('Ensure tetanus prophylaxis is current');
    recommendations.push('Provide adequate analgesia');
    
    if (mechanism === 'electrical') {
      recommendations.push('Continuous cardiac monitoring for 24 hours');
    }
    
    if (tbsa >= 20) {
      recommendations.push('Consider early enteral nutrition');
    }
    
    return recommendations;
  }

  private getNutritionConsiderations(tbsa: number, age?: number): string[] {
    const considerations: string[] = [];
    
    if (tbsa > 40) {
      considerations.push('Consider immune-enhancing formulas with arginine and glutamine');
    }
    
    if (age && age < 10) {
      considerations.push('Adjust caloric calculations for pediatric metabolism');
    }
    
    if (tbsa > 20) {
      considerations.push('Monitor for feeding intolerance and ileus');
      considerations.push('Consider prokinetic agents if delayed gastric emptying');
    }
    
    considerations.push('Weekly indirect calorimetry to adjust caloric targets');
    considerations.push('Monitor prealbumin and transferrin as nutritional markers');
    
    return considerations;
  }

  /**
   * Get depth classification information
   */
  getDepthInfo(depth: BurnDepth): typeof DEPTH_COLORS[BurnDepth] {
    return DEPTH_COLORS[depth];
  }

  /**
   * Get region display name
   */
  getRegionName(regionId: AnatomicalRegion): string {
    return REGION_NAMES[regionId] || regionId;
  }

  // ================== FOLLOW-UP ASSESSMENT METHODS ==================

  /**
   * Create a new follow-up assessment
   */
  async createFollowUpAssessment(
    burnPatientId: string,
    previousAssessments: FollowUpAssessment[],
    currentWoundStatus: WoundRegionStatus[],
    assessedBy: string,
    injuryDate: Date
  ): Promise<FollowUpAssessment> {
    const now = new Date();
    const daysSinceInjury = Math.floor((now.getTime() - injuryDate.getTime()) / (1000 * 60 * 60 * 24));
    const assessmentNumber = previousAssessments.length + 1;

    // Calculate changes from previous assessment
    const lastAssessment = previousAssessments[previousAssessments.length - 1];
    const tbsaChange = this.calculateTBSAChange(currentWoundStatus, lastAssessment);
    const depthChange = this.determineDepthChange(currentWoundStatus, lastAssessment);
    const healingRate = this.calculateHealingRate(currentWoundStatus, lastAssessment, daysSinceInjury);

    // Determine overall status
    const overallHealingStatus = this.determineOverallHealingStatus(currentWoundStatus);
    const percentEpithelialized = this.calculateEpithelializationPercent(currentWoundStatus);

    // Detect infection signs
    const infectionStatus = this.detectInfectionStatus(currentWoundStatus);

    // Generate AI recommendations
    const recommendations = this.generateFollowUpRecommendations(
      currentWoundStatus,
      daysSinceInjury,
      tbsaChange,
      healingRate,
      infectionStatus
    );

    const assessment: FollowUpAssessment = {
      id: `followup_${newId()}`,
      burnPatientId,
      assessmentNumber,
      assessmentDate: now,
      daysSinceInjury,
      assessedBy,
      woundStatus: currentWoundStatus,
      overallHealingStatus,
      percentEpithelialized,
      tbsaChange,
      depthChange,
      healingRate,
      infectionStatus,
      infectionSigns: {
        increasedPain: false,
        erythema: false,
        purulentDischarge: false,
        malodor: false,
        fever: false,
        elevatedWBC: false,
        positiveWoundCulture: false
      },
      scarAssessment: daysSinceInjury > 21 ? 'normal_healing' : 'none',
      functionalStatus: {
        rangeOfMotion: 'full',
        painLevel: 3,
        abilityToPerformADL: 'independent'
      },
      images: [],
      recommendations,
      treatmentPlan: this.generateTreatmentPlan(currentWoundStatus, recommendations),
      nextFollowUpDate: this.calculateNextFollowUpDate(overallHealingStatus, daysSinceInjury),
      createdAt: now,
      updatedAt: now
    };

    return assessment;
  }

  /**
   * The follow-up result, built ONLY from what the clinician recorded (and the
   * recorded TBSA). Photos are not read: they are only counted as stored.
   * Same inputs give the same output; pass `now` to fix the dates.
   *
   * This replaces analyzeFollowUpImages(), which waited 2 s and then returned a
   * random healing trajectory, infection risk, progress % and "AI confidence".
   */
  summariseFollowUp(
    input: FollowUpClinicianInput,
    recorded: { totalTBSA?: number | null; fullThicknessTBSA?: number | null },
    photosStored: number,
    now: Date = new Date()
  ): FollowUpClinicalSummary {
    const finite = (n: unknown): number | null =>
      typeof n === 'number' && Number.isFinite(n) ? n : null;
    const clean: FollowUpClinicianInput = {
      healingTrajectory: input.healingTrajectory ?? null,
      infectionGrade: input.infectionGrade ?? null,
      infectionSignsNoted: input.infectionSignsNoted?.trim() || undefined,
      percentHealed: finite(input.percentHealed),
      remainingOpenAreaPercent: finite(input.remainingOpenAreaPercent),
      graftNeeded: input.graftNeeded ?? null,
      note: input.note?.trim() || undefined,
    };

    const totalTBSA = finite(recorded.totalTBSA);
    const ftTBSA = finite(recorded.fullThicknessTBSA);
    const complicationRisk = this.complicationRiskFromRecordedTBSA(totalTBSA, ftTBSA);
    const complicationRiskBasis = complicationRisk === null
      ? 'No TBSA recorded, so no complication risk is given.'
      : `From the recorded TBSA ${totalTBSA}%${ftTBSA !== null ? `, full thickness ${ftTBSA}%` : ''}.`;

    const nextReviewInDays = this.nextReviewDaysFromClinician(clean.healingTrajectory, clean.infectionGrade);
    const nextReviewDate = nextReviewInDays === null
      ? null
      : new Date(now.getTime() + nextReviewInDays * 24 * 60 * 60 * 1000);
    const nextReviewBasis = nextReviewInDays === null
      ? 'Enter a healing trajectory or infection grade to suggest the next review.'
      : 'Suggested from your healing trajectory and infection entries.';

    // The clinician's infection grade, on the scale the old wording used.
    const infectionLevel: 'low' | 'moderate' | 'high' | null =
      clean.infectionGrade === null ? null
        : clean.infectionGrade === 'none' ? 'low'
        : clean.infectionGrade === 'local' ? 'moderate'
        : 'high';

    const recommendations: string[] = clean.healingTrajectory
      ? this.generateAIFollowUpRecommendations(clean.healingTrajectory, infectionLevel ?? 'low')
      : infectionLevel === 'high'
        ? this.infectionRecommendations()
        : [];
    if (clean.graftNeeded === 'yes') recommendations.push('Grafting needed (your entry): plan excision and grafting.');
    if (clean.graftNeeded === 'maybe') recommendations.push('Grafting possibly needed (your entry): reassess the wound bed at the next review.');

    const warnings = this.generateFollowUpWarnings(
      clean.healingTrajectory, infectionLevel, complicationRisk
    );
    if (clean.infectionGrade === 'systemic') {
      warnings.unshift('⚠️ Systemic signs of infection recorded: assess now for burn sepsis (cultures, senior review).');
    }

    return {
      source: 'clinician',
      input: clean,
      complicationRisk,
      complicationRiskBasis,
      nextReviewInDays,
      nextReviewDate,
      nextReviewBasis,
      recommendations,
      warnings,
      photosStored: Math.max(0, Math.floor(photosStored) || 0),
      recordedAt: now,
    };
  }

  /**
   * Calculate Vancouver Scar Scale score
   */
  calculateVancouverScarScore(
    vascularity: 0 | 1 | 2 | 3,
    pigmentation: 0 | 1 | 2,
    pliability: 0 | 1 | 2 | 3 | 4 | 5,
    height: 0 | 1 | 2 | 3
  ): VancouverScarScale {
    const totalScore = vascularity + pigmentation + pliability + height;
    
    let interpretation: string;
    if (totalScore <= 3) {
      interpretation = 'Excellent scar quality - minimal intervention needed';
    } else if (totalScore <= 6) {
      interpretation = 'Good scar quality - consider pressure therapy and moisturization';
    } else if (totalScore <= 9) {
      interpretation = 'Moderate scarring - recommend silicone therapy and physiotherapy';
    } else {
      interpretation = 'Significant scarring - consider surgical revision or laser therapy';
    }

    return {
      vascularity,
      pigmentation,
      pliability,
      height,
      totalScore,
      interpretation
    };
  }

  /**
   * Generate healing progress report
   */
  generateHealingProgressReport(
    patientId: string,
    assessments: FollowUpAssessment[],
    initialTBSA: number
  ): HealingProgressReport {
    if (assessments.length === 0) {
      return {
        patientId,
        assessments: [],
        initialTBSA,
        currentOpenWoundArea: initialTBSA,
        totalHealingPercentage: 0,
        averageHealingRatePerWeek: 0,
        complicationsEncountered: [],
        surgicalInterventions: [],
        overallPrognosis: 'Assessment pending - no follow-up data available'
      };
    }

    const latestAssessment = assessments[assessments.length - 1];
    const currentOpenArea = latestAssessment.woundStatus
      .reduce((sum, w) => sum + w.currentPercentOpen, 0);
    
    const totalHealingPercentage = ((initialTBSA - currentOpenArea) / initialTBSA) * 100;
    const weeksSinceInjury = latestAssessment.daysSinceInjury / 7;
    const averageHealingRatePerWeek = weeksSinceInjury > 0 
      ? totalHealingPercentage / weeksSinceInjury 
      : 0;

    // Collect complications
    const complications: string[] = [];
    assessments.forEach(a => {
      if (a.infectionStatus === 'confirmed') complications.push('Wound infection');
      if (a.graftStatus === 'failed') complications.push('Graft failure');
      if (a.scarAssessment === 'hypertrophic') complications.push('Hypertrophic scarring');
      if (a.scarAssessment === 'contracture') complications.push('Contracture formation');
    });

    // Generate prognosis
    let prognosis: string;
    if (totalHealingPercentage >= 90) {
      prognosis = 'Excellent - wound nearly healed. Continue scar management.';
    } else if (averageHealingRatePerWeek >= 5) {
      prognosis = 'Good - healing progressing well. Expected complete healing within normal timeframe.';
    } else if (averageHealingRatePerWeek >= 2) {
      prognosis = 'Fair - healing slower than expected. May require surgical intervention.';
    } else {
      prognosis = 'Poor - healing stalled. Urgent surgical consultation recommended.';
    }

    const estimatedHealingDate = averageHealingRatePerWeek > 0
      ? new Date(Date.now() + ((100 - totalHealingPercentage) / averageHealingRatePerWeek) * 7 * 24 * 60 * 60 * 1000)
      : undefined;

    return {
      patientId,
      assessments,
      initialTBSA,
      currentOpenWoundArea: currentOpenArea,
      totalHealingPercentage: Math.round(totalHealingPercentage * 10) / 10,
      averageHealingRatePerWeek: Math.round(averageHealingRatePerWeek * 10) / 10,
      estimatedCompleteHealingDate: estimatedHealingDate,
      complicationsEncountered: [...new Set(complications)],
      surgicalInterventions: assessments
        .filter(a => a.graftStatus && a.graftStatus !== 'not_applicable')
        .map(a => `Skin grafting - Day ${a.daysSinceInjury}`),
      overallPrognosis: prognosis
    };
  }

  // ================== PRIVATE FOLLOW-UP HELPER METHODS ==================

  private calculateTBSAChange(
    current: WoundRegionStatus[],
    previous?: FollowUpAssessment
  ): number {
    const currentTotal = current.reduce((sum, w) => sum + w.currentPercentOpen, 0);
    if (!previous) return 0;
    const previousTotal = previous.woundStatus.reduce((sum, w) => sum + w.currentPercentOpen, 0);
    return currentTotal - previousTotal;
  }

  private determineDepthChange(
    current: WoundRegionStatus[],
    previous?: FollowUpAssessment
  ): 'improved' | 'same' | 'worsened' | 'mixed' {
    if (!previous) return 'same';
    
    let improved = 0, worsened = 0, same = 0;
    
    current.forEach(cw => {
      const pw = previous.woundStatus.find(w => w.region === cw.region);
      if (!pw) return;
      
      const depthRank = { 'healed': 0, 'superficial': 1, 'superficial_partial': 2, 'deep_partial': 3, 'full_thickness': 4 };
      const currentRank = depthRank[cw.currentDepth] ?? 2;
      const prevRank = depthRank[pw.currentDepth] ?? 2;
      
      if (currentRank < prevRank) improved++;
      else if (currentRank > prevRank) worsened++;
      else same++;
    });

    if (worsened > improved) return 'worsened';
    if (improved > worsened && worsened === 0) return 'improved';
    if (improved > 0 && worsened > 0) return 'mixed';
    return 'same';
  }

  private calculateHealingRate(
    current: WoundRegionStatus[],
    previous: FollowUpAssessment | undefined,
    daysSinceInjury: number
  ): number {
    if (!previous) return 0;
    
    const currentOpen = current.reduce((sum, w) => sum + w.currentPercentOpen, 0);
    const previousOpen = previous.woundStatus.reduce((sum, w) => sum + w.currentPercentOpen, 0);
    const daysBetween = daysSinceInjury - previous.daysSinceInjury;
    
    if (daysBetween <= 0 || previousOpen <= 0) return 0;
    
    const healingPercent = ((previousOpen - currentOpen) / previousOpen) * 100;
    const weeksBetween = daysBetween / 7;
    
    return Math.round((healingPercent / weeksBetween) * 10) / 10;
  }

  private determineOverallHealingStatus(wounds: WoundRegionStatus[]): WoundHealingStatus {
    const statuses = wounds.map(w => w.healingStatus);
    
    if (statuses.every(s => s === 'healed')) return 'healed';
    if (statuses.some(s => s === 'deteriorating')) return 'deteriorating';
    if (statuses.every(s => s === 'static')) return 'static';
    if (statuses.some(s => s === 'grafted')) return 'grafted';
    return 'improving';
  }

  private calculateEpithelializationPercent(wounds: WoundRegionStatus[]): number {
    const total = wounds.length;
    if (total === 0) return 0;
    
    const weights = { 'complete': 1, 'progressing': 0.5, 'minimal': 0.2, 'none': 0 };
    const score = wounds.reduce((sum, w) => sum + (weights[w.epithelialization] || 0), 0);
    
    return Math.round((score / total) * 100);
  }

  private detectInfectionStatus(wounds: WoundRegionStatus[]): InfectionStatus {
    const infectedCount = wounds.filter(w => w.infectionPresent).length;
    
    if (infectedCount === 0) return 'none';
    if (infectedCount < wounds.length / 3) return 'suspected';
    return 'confirmed';
  }

  private generateFollowUpRecommendations(
    wounds: WoundRegionStatus[],
    daysSinceInjury: number,
    tbsaChange: number,
    healingRate: number,
    infectionStatus: InfectionStatus
  ): FollowUpRecommendation[] {
    const recommendations: FollowUpRecommendation[] = [];

    // Wound care recommendations
    if (wounds.some(w => w.granulationQuality === 'poor')) {
      recommendations.push({
        category: 'wound_care',
        priority: 'high',
        recommendation: 'Optimize wound bed with negative pressure wound therapy or collagen dressings',
        rationale: 'Poor granulation tissue quality indicates suboptimal wound healing environment',
        actionRequired: true
      });
    }

    // Surgery recommendations
    if (daysSinceInjury > 21 && wounds.some(w => w.currentPercentOpen > 5 && !w.requiresGrafting)) {
      recommendations.push({
        category: 'surgery',
        priority: 'high',
        recommendation: 'Consider skin grafting for wounds not healing by 3 weeks',
        rationale: 'Wounds that do not show significant healing by 21 days have higher risk of hypertrophic scarring',
        actionRequired: true
      });
    }

    // Infection control
    if (infectionStatus === 'suspected' || infectionStatus === 'confirmed') {
      recommendations.push({
        category: 'infection',
        priority: 'urgent',
        recommendation: 'Obtain wound culture and consider topical/systemic antimicrobials',
        rationale: 'Signs of wound infection detected - early intervention prevents sepsis',
        actionRequired: true
      });
    }

    // Rehabilitation
    if (wounds.some(w => ['right_hand', 'left_hand'].includes(w.region))) {
      recommendations.push({
        category: 'rehabilitation',
        priority: 'high',
        recommendation: 'Initiate occupational therapy for hand burns',
        rationale: 'Early mobilization prevents contractures in hand burns',
        actionRequired: true
      });
    }

    // Nutrition
    if (healingRate < 3) {
      recommendations.push({
        category: 'nutrition',
        priority: 'medium',
        recommendation: 'Review nutritional status and optimize protein intake',
        rationale: 'Slow healing rate may indicate inadequate nutritional support',
        actionRequired: false
      });
    }

    // Follow-up timing
    recommendations.push({
      category: 'follow_up',
      priority: 'medium',
      recommendation: tbsaChange < -5 
        ? 'Weekly follow-up - healing well' 
        : 'Twice weekly follow-up - close monitoring needed',
      rationale: 'Regular assessment ensures timely intervention for complications',
      actionRequired: false
    });

    return recommendations;
  }

  private generateTreatmentPlan(
    wounds: WoundRegionStatus[],
    recommendations: FollowUpRecommendation[]
  ): string {
    const plan: string[] = [];

    // Wound care
    wounds.forEach(w => {
      if (w.currentPercentOpen > 0) {
        if (w.granulationQuality === 'good') {
          plan.push(`${REGION_NAMES[w.region]}: Continue current dressing regimen`);
        } else {
          plan.push(`${REGION_NAMES[w.region]}: Change to antimicrobial/collagen dressings`);
        }
      }
    });

    // Add priority recommendations
    recommendations
      .filter(r => r.priority === 'urgent' || r.priority === 'high')
      .forEach(r => plan.push(`⚠️ ${r.recommendation}`));

    return plan.join('\n');
  }

  private calculateNextFollowUpDate(status: WoundHealingStatus, daysSinceInjury: number): Date {
    let daysUntilNext: number;
    
    switch (status) {
      case 'deteriorating':
        daysUntilNext = 2;
        break;
      case 'static':
        daysUntilNext = 3;
        break;
      case 'improving':
        daysUntilNext = daysSinceInjury < 14 ? 3 : 7;
        break;
      case 'grafted':
        daysUntilNext = 5;
        break;
      case 'healed':
        daysUntilNext = 14;
        break;
      default:
        daysUntilNext = 7;
    }

    return new Date(Date.now() + daysUntilNext * 24 * 60 * 60 * 1000);
  }

  /** Thresholds unchanged from the old code; now fed only by the recorded TBSA. */
  private complicationRiskFromRecordedTBSA(
    totalTBSA: number | null,
    fullThicknessTBSA: number | null
  ): 'low' | 'moderate' | 'high' | null {
    if (totalTBSA === null) return null;
    if (totalTBSA > 30) return 'high';
    if (fullThicknessTBSA !== null && fullThicknessTBSA > 10) return 'high';
    if (totalTBSA > 15) return 'moderate';
    return 'low';
  }

  /** Days to the next review from the clinician's trajectory and infection grade. */
  private nextReviewDaysFromClinician(
    trajectory: HealingTrajectory | null,
    infection: ClinicianInfectionGrade | null
  ): number | null {
    const byTrajectory: Record<HealingTrajectory, number> = {
      ahead_of_schedule: 7,
      on_track: 7,
      delayed: 3,
      stalled: 2,
    };
    const byInfection: Record<ClinicianInfectionGrade, number | null> = {
      none: null,
      local: 2,
      spreading: 1,
      systemic: 0,
    };
    const days = [
      trajectory ? byTrajectory[trajectory] : null,
      infection ? byInfection[infection] : null,
    ].filter((d): d is number => d !== null);
    if (days.length > 0) return Math.min(...days);
    return trajectory || infection ? 7 : null;
  }

  private infectionRecommendations(): string[] {
    return [
      'Increase dressing change frequency',
      'Consider topical antimicrobial therapy (silver sulfadiazine 1% only for deep areas, not the face; not with a sulfonamide allergy, not under 2 months of age, not near term in pregnancy — otherwise a silver dressing or medical honey)',
    ];
  }

  private generateAIFollowUpRecommendations(
    trajectory: 'ahead_of_schedule' | 'on_track' | 'delayed' | 'stalled',
    infectionRisk: 'low' | 'moderate' | 'high'
  ): string[] {
    const recommendations: string[] = [];

    if (trajectory === 'ahead_of_schedule') {
      recommendations.push('Continue current wound care regimen');
      recommendations.push('Consider transitioning to scar management phase');
    } else if (trajectory === 'on_track') {
      recommendations.push('Maintain current treatment approach');
      recommendations.push('Continue twice-weekly wound assessments');
    } else if (trajectory === 'delayed') {
      recommendations.push('Evaluate for underlying causes of delayed healing');
      recommendations.push('Consider wound debridement if necrotic tissue present');
      recommendations.push('Optimize nutrition with high-protein supplements');
    } else {
      recommendations.push('Urgent surgical consultation for excision and grafting');
      recommendations.push('Rule out wound infection with cultures');
      recommendations.push('Consider advanced wound therapies (NPWT, biologics)');
    }

    if (infectionRisk === 'high') {
      recommendations.push(...this.infectionRecommendations());
    }

    return recommendations;
  }

  private generateFollowUpWarnings(
    trajectory: HealingTrajectory | null,
    infectionRisk: 'low' | 'moderate' | 'high' | null,
    complicationRisk: 'low' | 'moderate' | 'high' | null
  ): string[] {
    const warnings: string[] = [];

    if (trajectory === 'stalled') {
      warnings.push('⚠️ CRITICAL: Wound healing recorded as stalled - immediate intervention required');
    }
    if (infectionRisk === 'high') {
      warnings.push('⚠️ Spreading or systemic infection recorded: monitor closely for systemic signs');
    }
    if (complicationRisk === 'high') {
      warnings.push('⚠️ High risk for complications (recorded TBSA) - ensure adequate monitoring');
    }
    if (trajectory === 'delayed' && (complicationRisk === 'moderate' || complicationRisk === 'high')) {
      warnings.push('⚠️ Delayed healing combined with complication risk - consider escalation');
    }

    return warnings;
  }
}

/** A record id; crypto.randomUUID where available. Not a clinical value. */
function newId(): string {
  const c = (globalThis as { crypto?: { randomUUID?: () => string } }).crypto;
  if (c?.randomUUID) return c.randomUUID();
  return `${Date.now().toString(36)}_${Math.floor(performance.now() * 1000).toString(36)}`;
}

// Export singleton instance
export const burnExpertAIService = new BurnExpertAIService();
export default burnExpertAIService;
