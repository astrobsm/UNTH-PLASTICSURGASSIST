/**
 * The condition reviews offered in the patient's encounter record, in the
 * order they are listed. Add a condition here and it appears in the encounter
 * record, the review picker, the engine and the saved-review list.
 */
import { DFU_DEF } from './dfu';
import { PRESSURE_DEF } from './pressure';
import type { ConditionReviewDef } from './types';

export const CONDITIONS: ConditionReviewDef[] = [DFU_DEF, PRESSURE_DEF];
export const CONDITION_BY_ID: Record<string, ConditionReviewDef> = Object.fromEntries(CONDITIONS.map(c => [c.id, c]));
export type { ConditionReviewDef } from './types';
export { SIGNOFF } from './types';
