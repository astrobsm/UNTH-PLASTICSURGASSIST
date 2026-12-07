/**
 * The two Plastic Surgery units a patient can be admitted under, for the
 * registration forms. Stored on the admission as 'PS-UNIT-1' / 'PS-UNIT-2'
 * (the first / second unit on Call Duty → Unit call pattern), which decides
 * the patient's team (api/_lib/teamAssignment.js).
 */
export type PsUnitId = 'PS-UNIT-1' | 'PS-UNIT-2';
export interface UnitChoice { id: PsUnitId; name: string }

export const UNIT_CHOICE_IDS: PsUnitId[] = ['PS-UNIT-1', 'PS-UNIT-2'];

interface UnitLike { key?: string; name?: string }
interface ConfigLike { units?: UnitLike[]; current_units?: UnitLike[] }

/** The two units, named as on the call-duty setup when it has names. */
export function unitChoices(cfg: ConfigLike | null | undefined): UnitChoice[] {
  const units = cfg?.current_units || cfg?.units || [];
  return UNIT_CHOICE_IDS.map((id, i) => ({ id, name: (units[i]?.name || '').trim() || `PS-UNIT ${i + 1}` }));
}

/** 'PS-UNIT-1' / 'PS-UNIT-2' for whatever names a unit (key, name, "Unit 2"), or ''. */
export function unitIdFrom(value: string | null | undefined, cfg?: ConfigLike | null): PsUnitId | '' {
  const v = String(value ?? '').trim();
  if (!v) return '';
  const units = cfg?.current_units || cfg?.units || [];
  const i = units.findIndex((u) => u.key === v || (u.name || '').toLowerCase() === v.toLowerCase());
  if (i === 0 || i === 1) return UNIT_CHOICE_IDS[i];
  const m = /unit[\s_-]*([12])\b/i.exec(v);
  return m ? UNIT_CHOICE_IDS[Number(m[1]) - 1] : '';
}

/** The unit on call in a roster shift, or ''. */
export function onCallUnitId(shift: { unit_key?: string | null; unit_name?: string | null } | null | undefined, cfg?: ConfigLike | null): PsUnitId | '' {
  if (!shift) return '';
  return unitIdFrom(shift.unit_key, cfg) || unitIdFrom(shift.unit_name, cfg);
}
