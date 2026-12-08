/**
 * The unit's preferred wound-care products. Every module that suggests or
 * records a dressing names these first, so the wording is the same everywhere
 * (wound review template, Wound Monitor protocol, wound-care and sickle-cell
 * ulcer pages, pressure-sore and soft-tissue-infection protocols).
 *
 * Roles follow the unit's own use of each product (as on the Sickle Cell Ulcer
 * page). Change a name or role here and every module follows.
 */
export const UNIT_PRODUCTS = {
  cleanser: { name: 'Wound-Clex spray solution', role: 'Antiseptic cleansing / irrigation at every dressing change' },
  honeyGauze: { name: 'Wound-care honey gauze', role: 'Medical honey gauze: antibacterial, deodorising, autolytic debridement' },
  heraGel: { name: 'Hera wound gel', role: 'Hydrogel: keeps the bed moist, rehydrates dry slough / eschar' },
  analgesicSpray: { name: 'Stopain spray', role: 'Analgesic spray for dressing changes' },
  coban: { name: 'Coban (self-adherent) bandage', role: 'Secures dressings; compressive when stretched' },
} as const;

export const CLEANSER = UNIT_PRODUCTS.cleanser.name;
export const HONEY_GAUZE = UNIT_PRODUCTS.honeyGauze.name;
export const HERA_GEL = UNIT_PRODUCTS.heraGel.name;
export const STOPAIN = UNIT_PRODUCTS.analgesicSpray.name;
export const COBAN = UNIT_PRODUCTS.coban.name;
