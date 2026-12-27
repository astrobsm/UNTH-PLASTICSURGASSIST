/**
 * The condition reviews offered in the patient's encounter record, in the
 * order they are listed. Add a condition here and it appears in the encounter
 * record, the review picker, the engine and the saved-review list.
 */
import { DFU_DEF } from './dfu';
import { PRESSURE_DEF } from './pressure';
import { TENDON_LL_DEF, TENDON_UL_DEF } from './tendon';
import { HAND_INFECTION_DEF } from './handInfection';
import type { ConditionReviewDef } from './types';

export const CONDITIONS: ConditionReviewDef[] = [DFU_DEF, PRESSURE_DEF, TENDON_UL_DEF, TENDON_LL_DEF, HAND_INFECTION_DEF];
export const CONDITION_BY_ID: Record<string, ConditionReviewDef> = Object.fromEntries(CONDITIONS.map(c => [c.id, c]));
export type { ConditionReviewDef } from './types';
export { SIGNOFF } from './types';
