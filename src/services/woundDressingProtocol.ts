/**
 * A suggested dressing protocol from the latest assessment — wound phase (by
 * the dominant tissue), exudate, infection signs and malodour. Pure, so the
 * rules are unit-tested; the PDF only lays them out. These are suggestions for
 * the clinician to confirm against the patient, not orders. The unit's own
 * products (clinical/wound/unitFormulary.ts) come first.
 */
import type { WoundAssessment } from './woundMonitorService';
import { CLEANSER, COBAN, HERA_GEL, HONEY_GAUZE, STOPAIN } from '../clinical/wound/unitFormulary';

export type WoundPhase = 'necrotic' | 'sloughy' | 'granulating' | 'epithelialising' | 'unknown';

export interface DressingProtocol {
  phase: WoundPhase;
  phaseLabel: string;
  aim: string;
  cleansing: string;
  primary: string[];
  secondary: string;
  frequency: string;
  infection: { suspected: boolean; signs: string[]; actions: string[] };
  /**
   * Bone showing in the wound bed. Recorded as a traced %, typed %, or the
   * "exposed bone" chip. The dressing over it, and what must happen beyond
   * the dressing — bone will not take a graft and may be infected.
   */
  exposedBone: { present: boolean; pct: number | null; dressing: string[]; actions: string[] };
  /**
   * Foreign material in the wound bed. Loose debris comes out at the
   * dressing change; anything embedded, or surgical (metalwork, mesh,
   * implant), is for the surgeon and is never pulled out on the ward.
   */
  foreignBody: { present: boolean; pct: number | null; dressing: string[]; actions: string[] };
  odour: string[];
  cautions: string[];
}

const n = (v: unknown) => (Number.isFinite(Number(v)) ? Number(v) : 0);

export function woundPhase(a: Partial<WoundAssessment>): WoundPhase {
  const types = (a.tissue_types || []) as string[];
  const nec = n(a.necrotic_pct), slo = n(a.slough_pct), gra = n(a.granulation_pct), epi = n(a.epithelial_pct);
  if (nec >= 20 || types.includes('necrotic') || types.includes('eschar')) return 'necrotic';
  if (slo >= 30 || (slo > 0 && slo >= gra) || (!nec && !gra && !epi && types.includes('slough'))) return 'sloughy';
  if (gra > 0 || types.includes('granulation')) return gra >= epi || !epi ? 'granulating' : 'epithelialising';
  if (epi > 0 || types.includes('epithelial')) return 'epithelialising';
  return 'unknown';
}

const PHASE: Record<WoundPhase, { label: string; aim: string; primaryDry: string[]; primaryWet: string[] }> = {
  necrotic: {
    label: 'Necrotic / eschar', aim: 'Remove devitalised tissue (debridement) unless the limb is ischaemic.',
    primaryDry: [`${HERA_GEL} (hydrogel) to rehydrate eschar — autolytic debridement`, 'Consider sharp/surgical debridement by a senior'],
    primaryWet: [`${HONEY_GAUZE} (autolytic, antibacterial)`, 'Alginate or hydrofibre if exudate is heavy', 'Consider sharp/surgical debridement by a senior'],
  },
  sloughy: {
    label: 'Sloughy', aim: 'Deslough and manage exudate.',
    primaryDry: [`${HERA_GEL} (hydrogel — autolytic desloughing)`, HONEY_GAUZE],
    primaryWet: [`${HONEY_GAUZE} (desloughing, antibacterial)`, 'Hydrofibre or alginate if exudate is heavy'],
  },
  granulating: {
    label: 'Granulating', aim: 'Protect the granulation bed and keep it moist, not wet.',
    primaryDry: [HONEY_GAUZE, `${HERA_GEL} to keep the bed moist`, 'Non-adherent contact layer (silicone or paraffin gauze)'],
    primaryWet: [`${HONEY_GAUZE} under an absorbent pad`, 'Foam dressing, or alginate under foam if exudate is heavy'],
  },
  epithelialising: {
    label: 'Epithelialising', aim: 'Protect new epithelium; minimise disturbance.',
    primaryDry: ['Thin hydrocolloid or film', 'Non-adherent silicone contact layer'],
    primaryWet: ['Thin foam dressing'],
  },
  unknown: {
    label: 'Not determined', aim: 'Record the tissue type to tailor the dressing.',
    primaryDry: ['Non-adherent contact layer'], primaryWet: ['Foam or alginate according to exudate'],
  },
};

const MAJOR_SIGNS = ['Purulent discharge', 'Increasing pain', 'Warmth', 'Swelling', 'Erythema'];

/** A finding as % of the bed, from its column or the saved trace; present with no % when only ticked. */
function findingOf(a: Partial<WoundAssessment>, column: number | null | undefined, traced: number | undefined, chip: string) {
  const raw = column ?? traced ?? null;
  const pct = raw == null || !Number.isFinite(Number(raw)) ? null : Number(raw);
  const ticked = ((a.tissue_types || []) as string[]).includes(chip);
  return { present: (pct != null && pct > 0) || ticked, pct: pct != null && pct > 0 ? pct : null };
}

export function exposedBoneOf(a: Partial<WoundAssessment>): { present: boolean; pct: number | null } {
  return findingOf(a, a.bone_pct, (a as WoundAssessment).trace_px?.composition?.bone, 'exposed bone');
}

export function foreignBodyOf(a: Partial<WoundAssessment>): { present: boolean; pct: number | null } {
  return findingOf(a, a.foreign_body_pct, (a as WoundAssessment).trace_px?.composition?.foreign_body, 'foreign body');
}

export function dressingProtocol(a: Partial<WoundAssessment>): DressingProtocol {
  const phase = woundPhase(a);
  const p = PHASE[phase];
  const exudate = String(a.exudate_amount || '').toLowerCase();
  const wet = exudate === 'moderate' || exudate === 'heavy';
  const signs = (Array.isArray(a.signs_of_infection) ? a.signs_of_infection : []).map(String);
  const malodour = a.malodour === true || signs.includes('Malodour');
  const purulent = signs.includes('Purulent discharge') || String(a.exudate_type || '').toLowerCase() === 'purulent';
  const major = signs.filter(s => MAJOR_SIGNS.includes(s)).length;
  const suspected = purulent || major >= 2 || signs.length >= 3;

  const primary = [...(wet ? p.primaryWet : p.primaryDry)];
  if (suspected) primary.unshift(`Antimicrobial dressing — ${HONEY_GAUZE} (or silver / iodine / PHMB) — for two weeks, then review`);

  const bone = exposedBoneOf(a);
  const exposedBone = {
    ...bone,
    dressing: bone.present ? [
      `Over the exposed bone: keep it moist at all times — ${HERA_GEL} (hydrogel) or ${HONEY_GAUZE}, under a non-adherent contact layer (paraffin gauze or silicone)`,
      'Never dry gauze directly on bone: bone left to dry out dies and separates (sequestrum)',
      'The rest of the wound bed is dressed as below',
    ] : [],
    actions: bone.present ? [
      'Treat exposed bone as possible osteomyelitis until excluded: probe the bone, plain X-ray (MRI if available), and bone biopsy for culture and histology when suspected',
      'Senior / plastic surgery review for cover: bone without periosteum will not take a skin graft — plan flap cover, or negative pressure wound therapy to granulate over it first',
      'Negative pressure wound therapy can be considered once the wound is debrided and infection is controlled',
      'Dead or exposed cortex that does not granulate may need debridement or burring of the outer cortex to bleeding bone (theatre, senior decision)',
    ] : [],
  };
  // After the antimicrobial line when infection is suspected; otherwise first.
  if (bone.present) primary.splice(suspected ? 1 : 0, 0, exposedBone.dressing[0]);

  const fb = foreignBodyOf(a);
  const foreignBody = {
    ...fb,
    dressing: fb.present ? [
      `Foreign material: after cleansing, remove loose debris (dirt, grit, gauze or cotton fibres, old dressing, loose sutures) by irrigation with ${CLEANSER} and forceps before dressing`,
      'Do not dress over retained foreign material: it keeps the wound open and infected until it is removed',
    ] : [],
    actions: fb.present ? [
      'Anything embedded, deep, or not fully seen: senior review for exploration and removal (theatre if needed); X-ray for radio-opaque material, ultrasound for wood, thorn or plastic',
      'Surgical material in the wound (exposed plate, screw, wire, mesh or implant): do not remove on the ward; inform the operating surgeon, as exposed hardware usually means deep infection',
      'Check tetanus immunisation status for a traumatic or contaminated wound, and give prophylaxis per guideline',
      'Expect healing to stall and infection to persist until the foreign body is out; record when it has been removed',
    ] : [],
  };
  // After the antimicrobial and exposed-bone lines.
  if (fb.present) primary.splice((suspected ? 1 : 0) + (bone.present ? 1 : 0), 0, foreignBody.dressing[0]);

  const frequency = exudate === 'heavy' || suspected ? 'Daily, or when strike-through occurs'
    : bone.present ? 'Daily, so the exposed bone never dries out'
    : exudate === 'moderate' ? 'Every 1–2 days'
    : phase === 'epithelialising' ? 'Every 3–7 days (leave undisturbed)'
    : 'Every 2–3 days';

  const secure = `secured with ${COBAN} (no stretch unless compression is intended) or a retention bandage`;
  const secondary = exudate === 'heavy' ? `Super-absorbent pad, ${secure}`
    : wet ? `Absorbent pad or bordered foam, ${secure}` : `Light gauze pad or bordered film, ${secure}`;

  const odour = malodour ? [
    'Charcoal (odour-absorbing) secondary dressing',
    'Consider topical metronidazole gel to the wound bed',
    'Look for necrotic tissue or infection as the cause of the odour',
  ] : [];

  const cautions: string[] = [];
  if (phase === 'necrotic') cautions.push('Do not debride dry eschar on an ischaemic limb (check pulses / ABPI first).');
  if (exudate === 'heavy') cautions.push('Protect the periwound skin with a barrier film to prevent maceration.');
  if (n(a.pain_score) >= 4) cautions.push(`Painful dressing changes: ${STOPAIN} or oral analgesia 30–60 min before.`);
  if (n(a.pain_score) >= 7) cautions.push('Severe pain: review the cause (infection, ischaemia).');
  if (bone.present) cautions.push('Exposed bone: do not let it dry out between dressings, and do not apply dry gauze directly to it.');
  if (fb.present) cautions.push('Foreign body: never pull out embedded or surgical material (plates, screws, wires, mesh) at a dressing change.');
  if (phase === 'necrotic' || exudate === 'heavy') cautions.push(`Apply ${COBAN} without stretch over a limb with absent pulses or ABPI < 0.8.`);

  return {
    phase, phaseLabel: p.label, aim: p.aim,
    cleansing: suspected
      ? `Cleanse and irrigate with ${CLEANSER} at every change (antiseptic); warm normal saline if it is not available.`
      : `Cleanse with ${CLEANSER}; warm normal saline or potable water if it is not available.`,
    primary, secondary, frequency,
    infection: {
      suspected, signs,
      actions: suspected ? [
        'Take a wound swab (after cleansing) for culture and sensitivity',
        'Assess for spreading or systemic infection; start antibiotics per local guideline if present',
        'Senior review of the wound',
      ] : [],
    },
    exposedBone, foreignBody,
    odour, cautions,
  };
}
