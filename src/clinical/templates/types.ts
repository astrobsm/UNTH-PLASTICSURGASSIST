/**
 * Clinical review templates — wound care review, pre-operative review,
 * post-operative review and follow-up — for every plastic surgery procedure.
 *
 * A template is DATA, composed from shared sections (the same structure for
 * every procedure, so notes read the same across the unit) and a
 * procedure-specific module (its own questions, consent risks, work-up,
 * monitoring, red flags and outcome measures). The form, the live scores, the
 * red-flag check, the completeness check, the standard orders and the
 * narrative all read the same template, so a question added here appears
 * everywhere at once.
 *
 * As in the clerking, an unanswered question is "not documented" — never
 * assumed normal — and "No" / "None" are real answers the clinician chose.
 */
import type { Question, Suggestion } from '../clerking/types';
import type { DressingPlan } from '../wound/phaseProtocol';

export type ReviewKind = 'wound_review' | 'preop_review' | 'postop_review' | 'procedure_follow_up' | 'condition_review';

export const REVIEW_KINDS: { kind: ReviewKind; label: string; short: string; description: string }[] = [
  { kind: 'wound_review', label: 'Wound care review', short: 'Wound review', description: 'Structured wound assessment (TIME / IWII), dressing plan and healing trajectory.' },
  { kind: 'preop_review', label: 'Pre-operative review', short: 'Pre-op review', description: 'Indication, fitness and optimisation, VTE risk, work-up, consent and day-of-surgery readiness.' },
  { kind: 'postop_review', label: 'Post-operative review', short: 'Post-op review', description: 'Early post-operative check: observations, analgesia, drains, wound and procedure-specific monitoring.' },
  { kind: 'procedure_follow_up', label: 'Post-operative follow-up', short: 'Follow-up', description: 'Clinic follow-up after surgery: healing, complications, function, histology and the next step.' },
  { kind: 'condition_review', label: 'Condition review', short: 'Condition review', description: 'Diabetic foot ulcer and the other condition modules: assessment with the full care plan (medicines, meals, fluids, DVT prophylaxis).' },
];

/** A question in a template. `required` items count towards completeness. */
export type TemplateQuestion = Question & { required?: boolean };

export interface TemplateSection {
  id: string;
  title: string;
  subtitle?: string;
  questions: TemplateQuestion[];
}

export type Answers = Record<string, Record<string, any>>;   // section id → question id → answer

export interface ScoreResult { value: number | string; band: string; tone: 'ok' | 'warn' | 'danger' | 'info'; detail?: string }
export interface ScoreDef {
  id: string;
  label: string;
  /** null when not enough has been answered to compute it. */
  compute: (a: Answers) => ScoreResult | null;
  reference?: string;
}

export interface FlagRule {
  /** A short, specific statement of the problem, e.g. "Flap congested — return to theatre". */
  text: string;
  severity: 'urgent' | 'warning';
  when: (a: Answers) => boolean;
}

/** Domains of the integrated treatment plan, in the order the plan is printed. */
export const PLAN_DOMAINS = [
  'Surgical / wound management',
  'Infection control and antimicrobials',
  'Investigations',
  'Comorbidity and metabolic optimisation',
  'Nutrition',
  'VTE prophylaxis',
  'Analgesia and comfort',
  'Psychological and social care',
  'Rehabilitation and function',
  'Counselling, education and consent',
  'Follow-up and safety-netting',
] as const;
export type PlanDomain = typeof PLAN_DOMAINS[number];

/** How soon another unit should see the patient. */
export type ReferralUrgency = 'emergency' | 'urgent' | 'routine';

/**
 * A plan line that asks another unit to see the patient. `unit` is the
 * canonical name from src/config/specialties.ts (a test checks every one).
 * Condition reviews turn these into consult letters when the review is signed.
 */
export interface PlanReferral {
  unit: string;
  /** Absent: urgent when the line is urgent, otherwise routine. */
  urgency?: ReferralUrgency;
}

/** A rule that proposes a plan line when its condition holds. */
export interface PlanRule {
  domain: PlanDomain;
  text: string | ((a: Answers) => string);
  kind?: 'investigation' | 'treatment';
  priority?: 'urgent' | 'routine';
  /** Why — shown beside the line and printed in the note. */
  why?: string;
  when?: (a: Answers) => boolean;
  /** The units this line refers the patient to (consult letters on signing). */
  referrals?: PlanReferral[];
  /**
   * A treatment-ladder line: proposed UNTICKED, so the clinician accepts,
   * edits or rejects it line by line (donor site review, owner's brief 6.3).
   */
  optIn?: boolean;
}

/** A plan line in the saved encounter: proposed by a rule or added by hand, editable, and kept only when included. */
export interface PlanLine {
  id: string;
  domain: PlanDomain;
  text: string;
  kind: 'investigation' | 'treatment';
  priority?: 'urgent' | 'routine';
  why?: string;
  source: 'template' | 'clinician';
  include: boolean;
  /** The clinician changed the wording — keep it even if the answers change. */
  edited?: boolean;
  /** Proposed unticked: the clinician must accept it (PlanRule.optIn). */
  accept?: boolean;
}

export interface ClinicalTemplate {
  id: string;                 // e.g. 'preop_review:stsg'
  kind: ReviewKind;
  procedureId: string | null; // null for the general wound review
  title: string;
  subtitle: string;
  sections: TemplateSection[];
  scores: ScoreDef[];
  flags: FlagRule[];
  plan: PlanRule[];
  /** Guideline basis, shown with the template and printed in the note. */
  references: string[];
}

export interface TemplateData {
  version: 1;
  templateId: string;
  kind: ReviewKind;
  procedureId: string | null;
  procedureLabel?: string;
  answers: Answers;
  /** Free-text impression and additional notes, in the clinician's words. */
  impression?: string;
  notes?: string;
  /** The integrated treatment plan as reviewed by the clinician. */
  plan: PlanLine[];
  /**
   * The patient's age in whole years when the review was written: picks the
   * child or adult sections. Absent on reviews written before age-aware
   * templates (and when the age was unknown) — those open as the adult review.
   */
  ageYears?: number | null;
  /** Linked encounter (e.g. the pre-op a post-op review follows). */
  linkedEncounterId?: number | null;
  /**
   * Fields marked "Not available" or "Requested", keyed `section.question`.
   * Kept beside the answers so a missing value is never stored as a number.
   */
  fieldStatus?: Record<string, 'na' | 'requested'>;
  /** Per section: the eGFR the app last calculated from the creatinine (a different typed eGFR is the lab's; autoEgfr.ts). */
  egfrCalculated?: Record<string, number>;
  /** Urgency chosen per requested test (by test name); routine when absent. */
  requestPriority?: Record<string, 'routine' | 'urgent'>;
  /** Lab orders created from the requested tests (test name → order id, or "queued"). */
  requestOrders?: Record<string, string | number>;
  /** Clinical note printed on the request form. */
  requestNote?: string;
  /**
   * Lab values entered in a unit other than the field's own, keyed
   * `section.question`: the unit the report used and the number as printed.
   * The answer itself always holds the value converted to the field unit, so
   * every score and plan rule reads the unit it was written for.
   */
  labUnits?: Record<string, { unit: string; entered: number; source?: string }>;
  /**
   * The review's medicines (every review): quick-pack lines, the diabetic
   * pack, and lines the reviewer added — all editable, suggestions until
   * prescribed. `prescribedAt` records when the ticked lines were sent to the
   * prescription builder and saved.
   */
  medications?: ReviewMedication[];
  prescribedAt?: string;
  /**
   * Wound reviews: the dressing protocol for the wound's phase as the reviewer
   * edited it. Exported only once approved (approvedAt); any edit clears the approval.
   */
  dressing?: DressingPlan;
  /**
   * Condition reviews: the consult letters (one per unit, the dietitian
   * always), and the 7-day meal plan, as drafted in the care plan. Nothing is
   * sent while writing: when the review is SIGNED the server turns the ticked
   * consults into delivered consults, adds those units to the patient's MDT,
   * and saves the meal plan for dietitian approval (owner, 30 Dec 2026).
   */
  referrals?: ReviewConsult[];
  /** Condition reviews: the 7-day meal plan shown in the care plan, saved for approval on signing. */
  mealPlanDraft?: ReviewMealPlanDraft | null;
}

export interface ReviewConsult {
  /** Canonical unit name (src/config/specialties.ts). */
  unit: string;
  urgency: ReferralUrgency;
  /** Why: the plan line(s) that asked for it, editable. */
  reason: string;
  /** Ticked to send on signing; absent means ticked. */
  include?: boolean;
  /** The letter as it will be sent (rebuilt from the review until edited). */
  letter: string;
  /** The reviewer changed the letter or the reason: automatic rebuilding leaves it alone. */
  edited?: boolean;
  /** The dietitian letter (always proposed). */
  dietitian?: boolean;
}

export interface ReviewMealPlanDraft {
  /** The planner's seed, so a later rebuild gives the same plan. */
  seed: string;
  config_version: string;
  food_data_version?: string | null;
  targets: any;
  plan: any;
  solver: any;
}


export interface ReviewMedication {
  /** Where the line came from: a quick pack, the diabetic pack, or typed in by the reviewer. */
  pack: 'antibiotics' | 'analgesia' | 'vte' | 'diabetic' | 'added';
  /** Stable id (diabetic pack lines: `diabetic:<key>`). Older lines have none and are matched by name. */
  id?: string;
  /** Ticked to prescribe; absent means ticked. */
  include?: boolean;
  /** Why an automatic line starts unticked (e.g. iron in sickle cell disease). */
  hold?: string;
  /** The reviewer changed the line — automatic syncing leaves it alone. */
  edited?: boolean;
  name: string;
  dosage: string;
  route: string;
  frequency: string;
  duration: string;
  notes: string;
}

export type { Suggestion };
export type { DressingPlan };
