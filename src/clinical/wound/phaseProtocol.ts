/**
 * Wound-phase dressing protocol for every wound review (wound care review,
 * sickle cell ulcer, diabetic foot ulcer, pressure injury).
 *
 * The four clinical phases of an ulcer follow the unit's CME (wc-4, "Clinical
 * phases of an ulcer"): extension, transition, repair and indolent. The
 * extension / transition / repair rules and their change frequencies are the
 * unit's own Wound Care page protocol (granulation 0% / 1–40% / >40%; daily /
 * alternate days / alternate days) and its layered dressing (clean with
 * Wound-Clex, Hera gel or honey gauze, gauze, cotton wool, secure).
 *
 * The INDOLENT protocol is a draft written from wc-4 ("dressings only support;
 * re-examine the diagnosis, biopsy, treat the cause, excise the callous edge and
 * fibrotic base, and close with graft or flap") and is marked for consultant
 * sign-off — see INDOLENT_DRAFT.
 *
 * Material quantities are suggestions for the reviewer to edit before export.
 */
import { ans, n } from '../templates/common';
import type { Answers } from '../templates/types';
import { CLEANSER, COBAN, HERA_GEL, HONEY_GAUZE, STOPAIN } from './unitFormulary';

export type WoundPhase = 'extension' | 'transition' | 'repair' | 'indolent';

export const PHASES: Record<WoundPhase, { name: string; description: string; frequency: string; changesPerWeek: number }> = {
  extension: { name: 'Extension phase', description: 'Spreading or necrotic; no granulation; destruction outpaces repair', frequency: 'Daily', changesPerWeek: 7 },
  transition: { name: 'Transition phase', description: 'Stopped spreading; slough separating; granulation up to 40%', frequency: 'Alternate days', changesPerWeek: 4 },
  repair: { name: 'Repair phase', description: 'Healthy granulation over 40% and epithelialising; little exudate', frequency: 'Alternate days', changesPerWeek: 4 },
  indolent: { name: 'Indolent phase', description: 'Static for weeks; pale flat floor; callused or rolled edge', frequency: 'Alternate days', changesPerWeek: 4 },
};

/** The indolent protocol was drafted from the unit CME; confirmed by the owner 30 Dec 2026. */
export const INDOLENT_DRAFT = false;

/** True when the review has a wound bed to dress (wound care, SCD ulcer, DFU, pressure injury). */
export function isWoundReview(sectionIds: string[]): boolean {
  return sectionIds.includes('bed');
}

export interface PhaseCall { phase: WoundPhase | null; reasons: string[] }

const DURATION_SECTIONS = ['wound_hx', 'dfu_ulcer', 'pi_ulcer'];

/**
 * The phase the answers point to, with the reasons. Order: a wound that is
 * getting worse is in extension whatever else it shows; a callused/rolled edge
 * or a static wound of 4+ weeks is indolent; otherwise granulation decides
 * (0% extension, 1–40% transition, >40% repair). Null until the bed is scored.
 */
export function detectPhase(a: Answers): PhaseCall {
  const gr = n(a, 'bed', 'granulation');
  const sl = n(a, 'bed', 'slough') ?? 0;
  const nec = n(a, 'bed', 'necrosis') ?? 0;
  const edge = String(ans(a, 'bed', 'edge') ?? '');
  const trajectory = String(ans(a, 'wound_hx', 'trajectory') ?? '');
  const area = n(a, 'measure', 'area');
  const prev = n(a, 'measure', 'prev_area');
  let weeks: number | null = null;
  for (const s of DURATION_SECTIONS) { const w = n(a, s, 'duration_wk'); if (w != null) { weeks = w; break; } }
  const list = (s: string, q: string): string[] => { const v = ans(a, s, q); return Array.isArray(v) ? v.map(String) : v ? [String(v)] : []; };
  // Spreading infection, in whichever section the review records it: the wound
  // review's IWII continuum, the diabetic foot's IWGDF section, or the red flags.
  const spreading = list('infection', 'spreading').some(x => x !== 'None')
    || ans(a, 'dfu_inf', 'erythema') === 'More than 2 cm from the edge'
    || list('dfu_inf', 'deep').some(x => /abscess|fasciitis|lymphangitis/i.test(x))
    || ['dfu_red', 'pi_red'].some(s => list(s, 'emergency').some(x => /crepitus|spreading|gangrene|abscess|necrosis|sepsis/i.test(x)));
  const grew = area != null && prev != null && prev > 0 && area > prev * 1.1;
  const stalled = area != null && prev != null && prev > 0 && Math.abs(area - prev) <= prev * 0.1;

  const reasons: string[] = [];
  if (trajectory === 'Deteriorating') reasons.push('getting worse since the last review');
  if (grew) reasons.push(`area up from ${prev} to ${area} cm²`);
  if (spreading) reasons.push('spreading infection');
  if (reasons.length) return { phase: 'extension', reasons };

  if (gr == null) return { phase: null, reasons: ['score granulation, slough and necrosis to work out the phase'] };

  const chronic = weeks != null && weeks >= 4;
  if (['Callused', 'Rolled (epibole)'].includes(edge)) reasons.push(`${edge.toLowerCase()} edge`);
  if (chronic && (trajectory === 'Static' || stalled)) reasons.push(`static at ${weeks} weeks`);
  if (reasons.length && sl + nec < 50) return { phase: 'indolent', reasons };
  reasons.length = 0;

  if (gr <= 0) return { phase: 'extension', reasons: [`no granulation${nec + sl > 0 ? `; necrosis ${nec}%, slough ${sl}%` : ''}`] };
  if (gr <= 40) return { phase: 'transition', reasons: [`granulation ${gr}% (1–40%)`] };
  return { phase: 'repair', reasons: [`granulation ${gr}% (over 40%)`] };
}

export interface ProtocolContext {
  painful: boolean;
  necroticOrSlough: boolean;
  heavyExudate: boolean;
  /** Sickle cell ulcer with a violaceous undermined edge, or an ischaemic wound: no sharp debridement. */
  noSharpDebridement: boolean;
}

export function protocolContext(a: Answers): ProtocolContext {
  const sl = n(a, 'bed', 'slough') ?? 0, nec = n(a, 'bed', 'necrosis') ?? 0;
  const pain = n(a, 'perfusion', 'pain_wound') ?? n(a, 'perfusion', 'pain_dressing') ?? n(a, 'pi_care', 'pain') ?? n(a, 'dfu_off', 'pain');
  const edge = String(ans(a, 'bed', 'edge') ?? '');
  const abi = n(a, 'dfu_perf', 'abi');
  const ischaemic = (ans(a, 'dfu_perf', 'dp') === 'Absent' && ans(a, 'dfu_perf', 'pt') === 'Absent') || (abi != null && abi > 0 && abi < 0.5);
  return {
    painful: pain != null ? pain >= 4 : false,
    necroticOrSlough: sl + nec > 0,
    heavyExudate: ['Moderate', 'Heavy'].includes(String(ans(a, 'bed', 'exudate_amt') ?? '')),
    noSharpDebridement: /violaceous|pyoderma/i.test(edge) || ischaemic,
  };
}

/** The layered dressing for a phase, in the order the nurse does it. */
export function protocolSteps(phase: WoundPhase, c: ProtocolContext): string[] {
  const s: string[] = [];
  const pre = `Before the change: ${STOPAIN} on the wound (or oral analgesia 30–60 minutes before)`;
  const clean = `Clean / irrigate with ${CLEANSER}`;
  const secure = `Secure with a crepe bandage, ${COBAN} or plaster, as suits the site`;
  const debride = c.noSharpDebridement
    ? 'Do NOT sharp-debride (ischaemic wound or possible pyoderma) — autolytic debridement under the gel only'
    : 'Remove loose slough and necrotic tissue at each change; plan sharp / theatre debridement of extensive necrosis';
  switch (phase) {
    case 'extension':
      s.push(pre);   // daily changes with debridement: always cover the pain
      s.push(clean);
      s.push(debride);
      s.push(`First layer: ${HERA_GEL} on the slough / necrosis`);
      s.push(`Second layer: ${HONEY_GAUZE}${c.heavyExudate ? ' (absorbent; reduces bacterial load)' : ' (reduces bacterial load)'}`);
      s.push('Capillary layer: sterile gauze');
      s.push('Absorbent layer: cotton wool');
      s.push(secure);
      s.push('Inspect at every change: spreading redness, new necrosis, smell, fever → tell the team the same day');
      break;
    case 'transition':
      if (c.painful) s.push(pre);
      s.push(clean);
      if (c.necroticOrSlough) s.push(`First layer: ${HERA_GEL} on the remaining slough`);
      s.push(`${c.necroticOrSlough ? 'Second' : 'First'} layer: ${HONEY_GAUZE}`);
      s.push('Capillary layer: sterile gauze');
      s.push('Absorbent layer: cotton wool');
      s.push(secure);
      break;
    case 'repair':
      if (c.painful) s.push(pre);
      s.push(`Clean gently with ${CLEANSER} — do not scrub the granulation`);
      s.push(`First layer: ${HONEY_GAUZE} (keeps the bed moist; lift it off gently)`);
      s.push('Capillary layer: sterile gauze');
      s.push('Absorbent layer: cotton wool');
      s.push(secure);
      s.push('Protect the new tissue from pressure and friction; plan skin grafting for a large or functionally important wound once the bed is ready');
      break;
    case 'indolent':
      if (c.painful) s.push(pre);
      s.push(clean);
      s.push(c.noSharpDebridement ? 'Do NOT sharp-debride the edge (ischaemic wound or possible pyoderma)' : 'Refresh the callused / rolled edge (sharp debridement) at the bedside or in theatre');
      if (c.necroticOrSlough) s.push(`First layer: ${HERA_GEL} on any adherent slough`);
      s.push(`${c.necroticOrSlough ? 'Second' : 'First'} layer: ${HONEY_GAUZE}`);
      s.push('Capillary layer: sterile gauze');
      s.push('Absorbent layer: cotton wool');
      s.push(secure);
      s.push('Dressings only support an indolent ulcer: biopsy the edge, find and treat the cause, then excise the callous edge and fibrotic base and close with graft or flap');
      break;
  }
  return s;
}

export interface DressingMaterial { name: string; qty: number; unit: string; include: boolean; note?: string; /** Added by the reviewer. */ custom?: boolean }

/**
 * Materials for `days` days of dressings. One-per-change items scale with the
 * number of changes; tubes, cans and bandages are a weekly supply.
 */
export function protocolMaterials(phase: WoundPhase, c: ProtocolContext, days = 7): DressingMaterial[] {
  const changes = Math.max(1, Math.ceil(PHASES[phase].changesPerWeek * days / 7));
  const weeks = Math.max(1, Math.ceil(days / 7));
  const usesGel = phase === 'extension' || c.necroticOrSlough;
  const sharp = (phase === 'extension' || phase === 'indolent') && !c.noSharpDebridement;
  const m: DressingMaterial[] = [
    { name: CLEANSER, qty: weeks, unit: 'bottle', include: true },
    { name: HERA_GEL, qty: weeks, unit: 'tube', include: usesGel },
    { name: HONEY_GAUZE, qty: changes, unit: 'pieces', include: true, note: 'one per change' },
    { name: 'Sterile gauze', qty: changes, unit: 'packs', include: true, note: 'one per change' },
    { name: 'Cotton wool', qty: 1, unit: 'roll', include: true },
    { name: 'Crepe bandage 6 inches', qty: 2, unit: 'pcs', include: true, note: 'washable — two to alternate' },
    { name: COBAN, qty: 1, unit: 'roll', include: false, note: 'if a crepe bandage will not hold' },
    { name: 'Plaster (medium)', qty: 1, unit: 'roll', include: true },
    { name: 'Dressing pack (without instruments)', qty: changes, unit: 'packs', include: true, note: 'one per change' },
    { name: 'Dressing pack (with instruments)', qty: 1, unit: 'pack', include: sharp },
    { name: 'Surgical blade', qty: changes, unit: 'pcs', include: sharp, note: 'for edge / slough debridement' },
    { name: 'Surgical gloves size 8.0', qty: changes, unit: 'pairs', include: true, note: 'one pair per change' },
    { name: STOPAIN, qty: 1, unit: 'can', include: c.painful || phase === 'extension' },
  ];
  return m;
}

/** What the reviewer approves and exports; kept on the review (TemplateData.dressing). */
export interface DressingPlan {
  /** The phase the answers pointed to when the plan was built. */
  phaseAuto: WoundPhase | null;
  /** The phase the reviewer chose (defaults to the detected one). */
  phase: WoundPhase;
  frequency: string;
  days: number;
  steps: string[];
  materials: DressingMaterial[];
  /** Set when the reviewer approves; cleared by any later edit. */
  approvedAt?: string;
  approvedBy?: string;
  /** The reviewer edited steps or materials — rebuilding the plan would lose their wording. */
  edited?: boolean;
  /** The reviewer chose a phase other than the one the answers point to. */
  overridden?: boolean;
}

export function buildDressingPlan(a: Answers, phase?: WoundPhase | null, days = 7): DressingPlan | null {
  const call = detectPhase(a);
  const p = phase ?? call.phase;
  if (!p) return null;
  const c = protocolContext(a);
  return {
    phaseAuto: call.phase,
    phase: p,
    frequency: PHASES[p].frequency,
    days,
    steps: protocolSteps(p, c),
    materials: protocolMaterials(p, c, days),
  };
}

/** Plain-text protocol for the note and the summary. */
export function dressingPlanText(plan: DressingPlan): string[] {
  const lines = [`${PHASES[plan.phase].name} — change ${plan.frequency.toLowerCase()}${plan.phase === 'indolent' && INDOLENT_DRAFT ? ' (indolent protocol: draft, awaiting consultant sign-off)' : ''}`];
  plan.steps.forEach((s, i) => lines.push(`${i + 1}. ${s}`));
  const mats = plan.materials.filter(m => m.include);
  if (mats.length) lines.push(`Materials for ${plan.days} days: ${mats.map(m => `${m.name} × ${m.qty} ${m.unit}`).join('; ')}`);
  return lines;
}
