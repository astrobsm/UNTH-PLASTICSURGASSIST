/**
 * The condition reviews offered in the patient's encounter record, in the
 * order they are listed. Add a condition here and it appears in the encounter
 * record, the review picker, the engine and the saved-review list.
 */
import { DFU_DEF } from './dfu';
import { PRESSURE_DEF } from './pressure';
import { LEG_ULCER_DEF } from './legUlcer';
import { CELLULITIS_DEF } from './cellulitis';
import { LYMPHOEDEMA_DEF } from './lymphoedema';
import { BURNS_DEF } from './burns';
import { KELOID_DEF } from './keloidScar';
import { TENDON_LL_DEF, TENDON_UL_DEF } from './tendon';
import { HAND_INFECTION_DEF } from './handInfection';
import { FOURNIER_DEF } from './fournier';
import { OPEN_FRACTURE_DEF } from './openFracture';
import { SJS_DEF } from './sjs';
import { DRUG_REACTION_DEF } from './drugReaction';
import { HS_DEF } from './hidradenitis';
import { ABDO_DEF } from './abdominalWound';
import { CLEFT_DEF } from './cleft';
import { CHAND_DEF } from './congenitalHand';
import { SB_DEF } from './spinaBifida';
import { VA_DEF } from './vaginalAtresia';
import { SCALP_DEF } from './scalpTumour';
import { ALB_DEF } from './albinismSkinCancer';
import { DONOR_SITE_DEF } from './donorSite';
import { EXISTING_CHECKLISTS } from './existingChecklists';
import type { ConditionReviewDef } from './types';

/** The first five gained their differentials and treatment checklists later (28 Dec). */
const withChecklist = (d: ConditionReviewDef): ConditionReviewDef => {
  const x = EXISTING_CHECKLISTS[d.id];
  return x && !d.differentials ? { ...d, differentials: () => x.differentials, bundle: () => x.bundle } : d;
};

export const CONDITIONS: ConditionReviewDef[] = [DFU_DEF, PRESSURE_DEF, TENDON_UL_DEF, TENDON_LL_DEF, HAND_INFECTION_DEF, LEG_ULCER_DEF, CELLULITIS_DEF, LYMPHOEDEMA_DEF, BURNS_DEF, KELOID_DEF, FOURNIER_DEF, OPEN_FRACTURE_DEF, SJS_DEF, DRUG_REACTION_DEF, HS_DEF, ABDO_DEF, CLEFT_DEF, CHAND_DEF, SB_DEF, VA_DEF, SCALP_DEF, ALB_DEF, DONOR_SITE_DEF].map(withChecklist);
export const CONDITION_BY_ID: Record<string, ConditionReviewDef> = Object.fromEntries(CONDITIONS.map(c => [c.id, c]));
export type { ConditionReviewDef } from './types';
export { SIGNOFF } from './types';
