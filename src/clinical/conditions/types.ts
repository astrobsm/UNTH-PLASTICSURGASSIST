/**
 * Condition reviews — diabetic foot ulcer, pressure injury, tendon injuries
 * and hand infection — opened from the patient's encounter record.
 *
 * Each is a templated review (kind 'condition_review', procedureId = the
 * condition id), so it saves, signs, prints, requests tests and feeds the
 * tracked plan exactly as the other reviews do. What a condition adds is its
 * own sections, scores, alerts and plan rules, plus the answers the shared
 * care plan (./carePlan) reads: the working diagnosis, the infection and pain
 * state for the medicine packs, and the clinical facts the nutrition and
 * hydration targets need.
 *
 * Content drafted from international guidelines (owner's choice, 27 Dec 2026)
 * and marked for consultant sign-off until confirmed — see SIGNOFF below.
 */
import type { NutritionInputs } from '../nutrition/types';
import type { InfectionKind, PainSeverity, VteBand } from '../prescribing/quickPacks';
import type { AgeProfile } from '../templates/paediatric';
import type { Answers, FlagRule, PlanReferral, PlanRule, ScoreDef, TemplateSection } from '../templates/types';

export interface ConditionReviewDef {
  /** Stored as the review's procedureId. */
  id: string;
  title: string;
  /** Short name for buttons and lists. */
  short: string;
  icon: string;
  /** One line under the title. */
  subtitle: string;
  /** What the review covers, shown on the picker. */
  description: string;
  /** The condition's own sections; the engine adds nutrition, psychological, counselling, VTE and consent. */
  sections: (age: AgeProfile) => TemplateSection[];
  scores: (age: AgeProfile) => ScoreDef[];
  flags: (age: AgeProfile) => FlagRule[];
  plan: (age: AgeProfile) => PlanRule[];
  references: string[];
  /** Counselling topics offered in the counselling section. */
  counselling: string[];
  /** Working diagnosis built from the answers so far, or null before there is enough. */
  diagnosis: (a: Answers) => string | null;
  /** Which antibiotic pack fits, or null when no antibiotic is indicated. */
  infection: (a: Answers) => InfectionKind | null;
  pain: (a: Answers) => PainSeverity | null;
  /** Allergy text as recorded in the review (feeds the prescribing safety screen). */
  allergies: (a: Answers) => string;
  /** Comorbidity words for the prescribing safety screen (e.g. "CKD diabetes"). */
  comorbidityText: (a: Answers) => string;
  /** Clinical facts the nutrition engine uses for energy, protein and fluid. */
  nutrition: (a: Answers) => Partial<NutritionInputs>;
  /** Nil by mouth or fasting for theatre: parenteral routes and IV fluids. */
  nilByMouth: (a: Answers) => boolean;
  /** A bleeding risk that rules out an anticoagulant. */
  bleedingRisk: (a: Answers) => boolean;
  /**
   * A floor under the Caprini band, with the reason — e.g. a lower-limb cast or
   * boot (NICE NG89). The higher of the two is used.
   */
  vteFloor?: (a: Answers) => { band: VteBand; why: string } | null;
  /** An optional decision aid shown in the care plan (DFU: limb salvage or amputation). */
  decision?: (a: Answers, age: AgeProfile) => ConditionDecision | null;
  /**
   * Conditions this one can be confused with, each marked excluded / still
   * possible / confirmed in the shared "Complete assessment" section
   * (./completeAssessment). An open one becomes an alert and a plan line.
   */
  differentials?: (age: AgeProfile) => Differential[];
  /** The treatment steps most often missed for this condition ("Treatment checklist"). */
  bundle?: (age: AgeProfile) => BundleItem[];
  /**
   * A printable patient handout built from the answers (plain words). English
   * by default; defs listing `handoutLangs` also build it in those languages.
   */
  handout?: (a: Answers, age: AgeProfile, lang?: HandoutLang) => ConditionHandout | null;
  /** Languages the handout can be printed in ('en' first). Absent = English only. */
  handoutLangs?: HandoutLang[];
  /** Show the Wound Monitor healing chart (the 4-week check) in the care plan. */
  healingChart?: boolean;
  /** Set when the owner / consultant has confirmed the content: shown instead of the draft banner. */
  confirmed?: string;
}

export interface Differential {
  id: string;
  label: string;
  /** When to think of it. */
  clue: string;
  /** The test or finding that settles it. */
  test: string;
  /** Must be actively excluded: required, and an urgent alert while open. */
  mustExclude?: boolean;
  /** The unit(s) the work-up asks to see the patient (consult letters on signing). */
  referrals?: PlanReferral[];
}

export interface BundleItem {
  id: string;
  label: string;
  why?: string;
  /** Applies only when this is true (default: always). */
  when?: (a: Answers) => boolean;
  urgent?: boolean;
}

/** Handout languages: English, Igbo, Nigerian Pidgin. */
export type HandoutLang = 'en' | 'ig' | 'pcm';

export interface ConditionHandout {
  title: string;
  sections: { title: string; lines: string[] }[];
  /** Set when not English. */
  lang?: HandoutLang;
  /**
   * Printed at the top of a translated handout: the draft notice in English and
   * in the handout's language (translations await a native speaker's check).
   */
  draftNotice?: string[];
}

export interface ConditionDecision {
  title: string;
  headline: string;
  tone: 'ok' | 'warn' | 'danger';
  /** The leading option the aid points to. */
  option: string;
  components: { label: string; value: string; detail: string }[];
  recommendations: string[];
  /** Parts not yet assessed. */
  missing: string[];
  provisional: boolean;
  note: string;
}

/** Shown with every condition review until a consultant confirms the content. */
export const SIGNOFF = 'Draft: awaiting consultant approval. Drafted from published evidence and the owner\'s brief, not yet confirmed. Suggestions only: the clinician examines, decides and signs.';
