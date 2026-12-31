/**
 * The per-condition translation rows, merged into the handout translator in
 * ../handoutLanguages. One file per condition so each can be edited alone.
 */
import { ROWS as pressure } from './pressure';
import { ROWS as tendon } from './tendon';
import { ROWS as handInfection } from './handInfection';
import { ROWS as lymphoedema } from './lymphoedema';
import { ROWS as keloidScar } from './keloidScar';
import { ROWS as fournier } from './fournier';
import { ROWS as openFracture } from './openFracture';
import { ROWS as sjs } from './sjs';
import { ROWS as drugReaction } from './drugReaction';
import { ROWS as hidradenitis } from './hidradenitis';
import { ROWS as abdominalWound } from './abdominalWound';
import { ROWS as cleft } from './cleft';
import { ROWS as congenitalHand } from './congenitalHand';
import { ROWS as spinaBifida } from './spinaBifida';
import { ROWS as vaginalAtresia } from './vaginalAtresia';
import { ROWS as skinTumour } from './skinTumour';
import { ROWS as donorSite } from './donorSite';

export const CONDITION_ROWS: [string, string, string][] = [
  ...pressure,
  ...tendon,
  ...handInfection,
  ...lymphoedema,
  ...keloidScar,
  ...fournier,
  ...openFracture,
  ...sjs,
  ...drugReaction,
  ...hidradenitis,
  ...abdominalWound,
  ...cleft,
  ...congenitalHand,
  ...spinaBifida,
  ...vaginalAtresia,
  ...skinTumour,
  ...donorSite,
];
