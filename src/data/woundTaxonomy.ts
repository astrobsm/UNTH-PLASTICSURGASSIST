/**
 * Where a wound is, and what caused it.
 *
 * Both were free-text boxes. That is fine for one clinician writing a note and
 * useless for everything else: "L heel", "Left heel", "left heel ulcer" and
 * "LT HEEL" are four aetiologies to a database and one wound to a person, so
 * nothing could be counted, compared between patients, or audited by site.
 *
 * These lists are therefore the vocabulary, and every one ends in an "Other"
 * that takes free text — because a list that cannot be escaped gets defeated
 * by whoever meets the case it missed, and they will type it into whichever
 * box is nearest.
 *
 * SCOPE
 *
 * The anatomy is a general surgical map, weighted towards the sites a plastic
 * and reconstructive unit actually works on: the flap and graft donor sites,
 * the pressure points, the hand in detail.
 *
 * The aetiology list is written for this unit's practice at UNTH, so it
 * carries what is common here and absent from most textbook lists — kerosene
 * and generator burns, okada injuries, Buruli and tropical phagedenic ulcers,
 * sickle cell ulcers, and the gangrene that follows traditional-medicine
 * application. A list that omits what walks through the door pushes clinicians
 * straight to "Other", and then nothing is coded at all.
 */

export interface TaxonomyGroup {
  group: string;
  options: string[];
}

/** The escape hatch, used by every selector built on these lists. */
export const OTHER_OPTION = 'Other (specify)';

// ---------------------------------------------------------------------------
// Anatomical sites
// ---------------------------------------------------------------------------

export const ANATOMICAL_SITES: TaxonomyGroup[] = [
  {
    group: 'Scalp & face',
    options: [
      'Scalp — frontal', 'Scalp — parietal', 'Scalp — temporal', 'Scalp — occipital',
      'Scalp — vertex', 'Forehead', 'Eyebrow', 'Upper eyelid', 'Lower eyelid',
      'Periorbital', 'Nose — dorsum', 'Nose — ala', 'Nose — tip', 'Nose — columella',
      'Cheek', 'Malar / zygomatic', 'Upper lip', 'Lower lip', 'Oral commissure',
      'Chin', 'Mandibular region', 'Parotid region', 'Temple',
    ],
  },
  {
    group: 'Ear & neck',
    options: [
      'Ear — helix', 'Ear — antihelix', 'Ear — lobule', 'Ear — concha',
      'Preauricular', 'Postauricular / retroauricular',
      'Neck — anterior', 'Neck — lateral', 'Neck — posterior', 'Supraclavicular',
      'Submandibular', 'Submental',
    ],
  },
  {
    group: 'Chest & abdomen',
    options: [
      'Chest wall — anterior', 'Chest wall — lateral', 'Sternum', 'Breast',
      'Inframammary fold', 'Axilla', 'Epigastrium', 'Umbilicus',
      'Abdomen — upper', 'Abdomen — lower', 'Flank', 'Groin / inguinal',
      'Suprapubic',
    ],
  },
  {
    group: 'Back, sacrum & buttock',
    options: [
      'Back — upper / scapular', 'Back — interscapular', 'Back — lumbar',
      'Sacrum', 'Coccyx', 'Buttock / gluteal', 'Ischial tuberosity',
      'Greater trochanter', 'Iliac crest',
    ],
  },
  {
    group: 'Perineum & genitalia',
    options: [
      'Perineum', 'Perianal', 'Scrotum', 'Penis', 'Vulva', 'Natal cleft',
    ],
  },
  {
    group: 'Shoulder & arm',
    options: [
      'Shoulder', 'Deltoid region', 'Upper arm — anterior', 'Upper arm — posterior',
      'Upper arm — medial', 'Upper arm — lateral', 'Elbow', 'Olecranon',
      'Antecubital fossa',
    ],
  },
  {
    group: 'Forearm, wrist & hand',
    options: [
      'Forearm — volar', 'Forearm — dorsal', 'Wrist — volar', 'Wrist — dorsal',
      'Hand — dorsum', 'Hand — palm', 'Thenar eminence', 'Hypothenar eminence',
      'First web space', 'Web space — other',
      'Thumb', 'Index finger', 'Middle finger', 'Ring finger', 'Little finger',
      'Finger — pulp', 'Nail bed', 'Amputation stump — digit',
    ],
  },
  {
    group: 'Hip, thigh & knee',
    options: [
      'Hip', 'Thigh — anterior', 'Thigh — anterolateral', 'Thigh — lateral',
      'Thigh — medial', 'Thigh — posterior', 'Knee', 'Patella', 'Popliteal fossa',
    ],
  },
  {
    group: 'Leg, ankle & foot',
    options: [
      'Leg — pretibial / anterior', 'Leg — posterior / calf', 'Leg — lateral',
      'Leg — medial', 'Ankle — medial malleolus', 'Ankle — lateral malleolus',
      'Achilles region', 'Heel', 'Foot — dorsum', 'Foot — plantar / sole',
      'Forefoot', 'Midfoot', 'Metatarsal head', 'Great toe', 'Lesser toe',
      'Amputation stump — below knee', 'Amputation stump — above knee',
    ],
  },
  {
    group: 'Generalised',
    options: [
      'Multiple sites', 'Circumferential — limb', 'Circumferential — trunk',
      'Extensive / whole body surface',
    ],
  },
];

export const BODY_SIDES = ['Left', 'Right', 'Midline', 'Bilateral', 'Not applicable'];

// ---------------------------------------------------------------------------
// Aetiology
// ---------------------------------------------------------------------------

export const WOUND_ETIOLOGIES: TaxonomyGroup[] = [
  {
    group: 'Burns',
    options: [
      'Flame burn', 'Scald — hot water', 'Scald — hot oil', 'Scald — hot food',
      'Kerosene / petrol burn', 'Gas explosion burn', 'Generator / fuel burn',
      'Contact burn', 'Chemical burn — acid', 'Chemical burn — alkali',
      'Electrical burn — high voltage', 'Electrical burn — low voltage',
      'Flash burn', 'Friction burn', 'Radiation burn',
    ],
  },
  {
    group: 'Trauma',
    options: [
      'Road traffic accident', 'Motorcycle (okada) injury', 'Fall from height',
      'Machete / cut injury', 'Gunshot injury', 'Stab injury', 'Blast injury',
      'Crush injury', 'Degloving injury', 'Avulsion injury',
      'Industrial / machinery injury', 'Assault', 'Sports injury',
    ],
  },
  {
    group: 'Bites & envenomation',
    options: [
      'Snake bite', 'Dog bite', 'Human bite', 'Insect / arthropod bite',
      'Scorpion sting', 'Other animal bite',
    ],
  },
  {
    group: 'Pressure & neuropathic',
    options: [
      'Pressure injury', 'Diabetic foot ulcer', 'Neuropathic ulcer',
      'Spinal cord injury related', 'Device-related pressure injury',
      'Plaster / cast pressure sore',
    ],
  },
  {
    group: 'Vascular',
    options: [
      'Venous leg ulcer', 'Arterial / ischaemic ulcer', 'Mixed arteriovenous ulcer',
      'Sickle cell ulcer', 'Vasculitic ulcer', 'Lymphoedema-related ulcer',
      'Compartment syndrome sequela',
    ],
  },
  {
    group: 'Infective',
    options: [
      'Necrotising fasciitis', "Fournier's gangrene", 'Abscess', 'Cellulitis',
      'Pyomyositis', 'Osteomyelitis-related', 'Buruli ulcer',
      'Tropical phagedenic ulcer', 'Tuberculous ulcer', 'Leprosy-related ulcer',
      'Injection abscess', 'Tetanus-related', 'Gas gangrene',
      'Post-measles / post-varicella', 'Noma (cancrum oris)',
    ],
  },
  {
    group: 'Surgical & iatrogenic',
    options: [
      'Surgical site infection', 'Wound dehiscence', 'Skin graft donor site',
      'Flap necrosis', 'Extravasation injury', 'Tourniquet injury',
      'Amputation stump breakdown', 'Stoma-related', 'Tracheostomy-related',
      'Post-excision defect', 'Contracture release defect',
    ],
  },
  {
    group: 'Oncological',
    options: [
      'Squamous cell carcinoma', 'Basal cell carcinoma', 'Melanoma',
      "Marjolin's ulcer", 'Kaposi sarcoma', 'Soft tissue sarcoma',
      'Fungating tumour', 'Radionecrosis',
    ],
  },
  {
    group: 'Inflammatory & immune',
    options: [
      'Pyoderma gangrenosum', 'Stevens-Johnson syndrome / TEN',
      'Hidradenitis suppurativa', 'Calciphylaxis', 'Autoimmune blistering disease',
    ],
  },
  {
    group: 'Scar & congenital',
    options: [
      'Keloid', 'Hypertrophic scar', 'Post-burn contracture',
      'Congenital anomaly', 'Vascular malformation', 'Giant naevus',
    ],
  },
  {
    group: 'Other causes',
    options: [
      'Traditional / native medicine application', 'Self-inflicted injury',
      'Neglected / untreated wound', 'Cause unknown',
    ],
  },
];

// ---------------------------------------------------------------------------

// ---------------------------------------------------------------------------
// Wound classification: acute or chronic first, then the type
// ---------------------------------------------------------------------------

/**
 * Every wound is first classed as acute or chronic, and the list of types
 * offered follows from that choice — an acute wound is a laceration, a crush
 * injury, a burn, a fresh surgical wound; a chronic wound is a diabetic foot,
 * a venous ulcer, a pressure sore, a sickle cell or neoplastic ulcer.
 *
 * Each type sits in exactly one of the two lists, so whether a stored wound is
 * acute or chronic can always be read back from its type (chronicityOf) and
 * no extra database column is needed. A wound that began acute and has failed
 * to heal is re-classed with one of the chronic "non-healing" types rather
 * than keeping an acute label.
 *
 * Keloid and hypertrophic scar are deliberately absent. They are followed in
 * the scar & keloid monitor, which measures growth, activity, treatment
 * response and recurrence — not area reduction, healing velocity and a
 * projected closure date, none of which a keloid has.
 */
export type WoundChronicity = 'acute' | 'chronic';

export const CHRONICITY_LABEL: Record<WoundChronicity, string> = {
  acute: 'Acute',
  chronic: 'Chronic',
};

export const CHRONICITY_HINT: Record<WoundChronicity, string> = {
  acute: 'Recent wound expected to heal in an orderly, timely way (trauma, burns, bites, surgery, acute infection).',
  chronic: 'Failed to progress through healing in the expected time (usually 4–12 weeks), or has an underlying cause that keeps it open.',
};

export const ACUTE_WOUND_TYPES: TaxonomyGroup[] = [
  {
    group: 'Trauma — mechanical',
    options: [
      'Traumatic wound', 'Laceration', 'Incised (cut) wound', 'Machete / cutlass wound',
      'Abrasion (graze)', 'Friction / road-rash injury', 'Skin tear', 'Puncture wound',
      'Stab wound', 'Gunshot wound', 'Blast injury', 'Crush injury', 'Avulsion injury',
      'Degloving injury', 'Open fracture wound', 'Traumatic amputation', 'Mangled extremity',
      'Fingertip / nail bed injury', 'Scalp avulsion', 'Facial soft tissue injury',
      'Contusion with skin necrosis', 'Infected haematoma',
    ],
  },
  {
    group: 'Bites & stings',
    options: [
      'Dog bite', 'Human bite', 'Snake bite with local necrosis', 'Other animal bite',
      'Insect / scorpion sting with necrosis',
    ],
  },
  {
    group: 'Burns & cold injury',
    options: [
      'Burn', 'Flame burn', 'Scald', 'Contact burn', 'Chemical burn', 'Electrical burn',
      'Friction burn', 'Radiation burn (acute)', 'Frostbite / cold injury',
    ],
  },
  {
    group: 'Surgical & iatrogenic',
    options: [
      'Surgical wound', 'Surgical wound — closed (primary intention)',
      'Surgical wound — open (secondary intention)', 'Delayed primary closure wound',
      'Surgical site infection', 'Wound dehiscence', 'Skin graft donor site',
      'Skin graft recipient site', 'Flap', 'Flap donor site', 'Fasciotomy wound',
      'Debridement wound', 'Post-excision defect', 'Amputation stump (recent)',
      'Laparostomy (open abdomen)', 'Stoma / tracheostomy site wound',
      'Drain / line site wound', 'Extravasation injury', 'Tourniquet / cuff injury',
      'Negative-pressure-dressed wound',
    ],
  },
  {
    group: 'Acute infection & gangrene',
    options: [
      'Necrotising fasciitis', "Fournier's gangrene", 'Gas gangrene', 'Drained abscess',
      'Drained pyomyositis', 'Injection abscess', 'Cellulitis with skin necrosis',
      'Infected wound / wound sepsis', 'Purpura fulminans skin necrosis', 'Noma (acute stage)',
    ],
  },
  {
    group: 'Acute skin failure & other',
    options: [
      'Stevens–Johnson syndrome / TEN', 'Staphylococcal scalded skin', 'Compartment syndrome wound',
      'Acute vascular injury wound', 'Acute self-inflicted wound',
    ],
  },
];

export const CHRONIC_WOUND_TYPES: TaxonomyGroup[] = [
  {
    group: 'Diabetic & neuropathic',
    options: [
      'Diabetic foot ulcer', 'Diabetic foot ulcer — neuropathic', 'Diabetic foot ulcer — neuro-ischaemic',
      'Diabetic foot ulcer — ischaemic', 'Diabetic foot infection / wet gangrene', 'Charcot foot ulcer',
      'Neuropathic ulcer (non-diabetic)', "Leprosy (Hansen's) neuropathic ulcer",
      'Spinal cord injury related ulcer', 'Spina bifida related ulcer',
    ],
  },
  {
    group: 'Pressure',
    options: [
      'Pressure sore', 'Device-related pressure injury', 'Plaster / cast pressure sore',
      'Mucosal pressure injury',
    ],
  },
  {
    group: 'Venous & lymphatic',
    options: [
      'Venous leg ulcer', 'Post-traumatic venous ulcer', 'Post-thrombotic (post-DVT) ulcer',
      'Mixed arteriovenous ulcer', 'Lymphoedema-related ulcer', 'Filarial lymphoedema ulcer',
    ],
  },
  {
    group: 'Arterial & ischaemic',
    options: [
      'Arterial / ischaemic ulcer', 'Peripheral arterial disease gangrene',
      "Buerger's disease ulcer", 'Hypertensive (Martorell) ulcer', 'Digital ischaemic ulcer (Raynaud)',
      'Atheroembolic ulcer', 'Calciphylaxis',
    ],
  },
  {
    group: 'Haematological',
    options: [
      'Sickle cell ulcer', 'Thalassaemia leg ulcer', 'Hereditary spherocytosis ulcer',
      'Myeloproliferative disorder ulcer', 'Cryoglobulinaemic ulcer',
    ],
  },
  {
    group: 'Neoplastic',
    options: [
      'Neoplastic (malignant) wound', "Marjolin's ulcer", 'Fungating tumour',
      'Ulcerated squamous cell carcinoma', 'Basal cell carcinoma (rodent ulcer)',
      'Ulcerated melanoma', 'Kaposi sarcoma ulcer', 'Ulcerated soft tissue sarcoma',
      'Cutaneous metastasis', 'Cutaneous lymphoma ulcer',
    ],
  },
  {
    group: 'Chronic infection',
    options: [
      'Buruli ulcer', 'Tropical phagedenic ulcer', 'Tuberculous ulcer (scrofuloderma)',
      'Chronic osteomyelitis with sinus', 'Mycetoma (Madura foot)', 'Chromoblastomycosis',
      'Cutaneous leishmaniasis', 'Yaws ulcer', 'Non-tuberculous mycobacterial ulcer',
      'Chronic fungal ulcer', 'Chronic discharging sinus', 'Pilonidal sinus',
      'Noma sequela (chronic defect)',
    ],
  },
  {
    group: 'Inflammatory & autoimmune',
    options: [
      'Pyoderma gangrenosum', 'Vasculitic ulcer', 'Rheumatoid ulcer', 'Lupus (SLE) ulcer',
      'Scleroderma digital ulcer', 'Necrobiosis lipoidica ulcer', 'Hidradenitis suppurativa',
      'Chronic autoimmune blistering disease',
    ],
  },
  {
    group: 'Non-healing after trauma, burn or surgery',
    options: [
      'Chronic non-healing traumatic wound', 'Chronic unhealed burn wound',
      'Unstable burn scar ulcer', 'Chronic non-healing surgical wound', 'Chronic dehisced wound',
      'Exposed implant / hardware wound', 'Chronic amputation stump ulcer',
      'Enterocutaneous fistula wound', 'Chronic snake-bite ulcer',
    ],
  },
  {
    group: 'Radiation, drug & other',
    options: [
      'Radiation ulcer / radionecrosis', 'Drug-induced ulcer (e.g. hydroxyurea, injection)',
      'Traditional-medicine application ulcer', 'Factitious (self-inflicted) ulcer',
      'Mixed / multifactorial ulcer', 'Neglected chronic wound',
    ],
  },
];

export const WOUND_TYPES_BY_CHRONICITY: Record<WoundChronicity, TaxonomyGroup[]> = {
  acute: ACUTE_WOUND_TYPES,
  chronic: CHRONIC_WOUND_TYPES,
};

/** Every wound type, acute then chronic. */
export const WOUND_TYPES: string[] = [
  ...ACUTE_WOUND_TYPES.flatMap((g) => g.options),
  ...CHRONIC_WOUND_TYPES.flatMap((g) => g.options),
];

/**
 * A type typed under "Other" carries its class in front, e.g.
 * "Chronic wound — post-irradiation sinus", so it can still be counted as
 * acute or chronic without a separate column.
 */
const OTHER_PREFIX: Record<WoundChronicity, string> = {
  acute: 'Acute wound — ',
  chronic: 'Chronic wound — ',
};

export function encodeOtherWoundType(chronicity: WoundChronicity, text: string): string {
  const t = text.replace(/^\s+/, '');
  return t ? OTHER_PREFIX[chronicity] + t : '';
}

/** The free text of an "Other" type, without its class prefix. */
export function otherWoundTypeText(value: string): string {
  for (const p of Object.values(OTHER_PREFIX)) if (value.startsWith(p)) return value.slice(p.length);
  return value;
}

/**
 * Names used before this classification existed — the wound care page's own
 * list, the procedure assessment's codes, and the presets the burn, pressure
 * sore, sickle cell and lymphoedema modules start a wound with.
 */
export const LEGACY_WOUND_TYPES: Record<string, string> = {
  'pressure ulcer': 'Pressure sore',
  'pressure injury': 'Pressure sore',
  pressure: 'Pressure sore',
  'venous ulcer': 'Venous leg ulcer',
  venous: 'Venous leg ulcer',
  'arterial ulcer': 'Arterial / ischaemic ulcer',
  arterial: 'Arterial / ischaemic ulcer',
  'diabetic ulcer': 'Diabetic foot ulcer',
  diabetic: 'Diabetic foot ulcer',
  surgical: 'Surgical wound',
  traumatic: 'Traumatic wound',
  'burn wound': 'Burn',
  'dehisced wound': 'Wound dehiscence',
  'necrotizing fasciitis': 'Necrotising fasciitis',
  'malignant wound': 'Neoplastic (malignant) wound',
  lymphoedema: 'Lymphoedema-related ulcer',
};

const LOOKUP: Map<string, { type: string; chronicity: WoundChronicity }> = (() => {
  const m = new Map<string, { type: string; chronicity: WoundChronicity }>();
  for (const c of ['acute', 'chronic'] as const) {
    for (const t of WOUND_TYPES_BY_CHRONICITY[c].flatMap((g) => g.options)) {
      m.set(t.toLowerCase(), { type: t, chronicity: c });
    }
  }
  for (const [legacy, t] of Object.entries(LEGACY_WOUND_TYPES)) {
    const hit = m.get(t.toLowerCase());
    if (hit) m.set(legacy, hit);
  }
  return m;
})();

/**
 * The listed type a stored value stands for — exact, case-insensitive, or a
 * legacy name — or the value unchanged when it is free text.
 */
export function canonicalWoundType(value: string | null | undefined): string {
  if (!value) return '';
  return LOOKUP.get(value.trim().toLowerCase())?.type ?? value;
}

/** Acute or chronic, read back from a stored type; null when it cannot be told. */
export function chronicityOf(value: string | null | undefined): WoundChronicity | null {
  if (!value) return null;
  const v = value.trim();
  if (v.startsWith(OTHER_PREFIX.acute)) return 'acute';
  if (v.startsWith(OTHER_PREFIX.chronic)) return 'chronic';
  return LOOKUP.get(v.toLowerCase())?.chronicity ?? null;
}

// ---------------------------------------------------------------------------
// Causes offered for an acute or a chronic wound
// ---------------------------------------------------------------------------

/**
 * The cause list follows the acute/chronic choice — but by removing what
 * cannot apply, not by hiding whole categories. A chronic wound very often
 * began as an injury (a post-traumatic venous ulcer after a road accident, an
 * unhealed flame burn), so for a chronic wound the injury causes stay, listed
 * after the chronic ones as "Original injury — …". An acute wound can follow
 * the excision of a tumour or a scar, so those stay for acute wounds.
 */
export const NOT_FOR_ACUTE = new Set<string>([
  // Pressure & neuropathic — all of them
  'Pressure injury', 'Diabetic foot ulcer', 'Neuropathic ulcer', 'Spinal cord injury related',
  'Device-related pressure injury', 'Plaster / cast pressure sore',
  // Vascular, except compartment syndrome, which is an acute event
  'Venous leg ulcer', 'Arterial / ischaemic ulcer', 'Mixed arteriovenous ulcer', 'Sickle cell ulcer',
  'Vasculitic ulcer', 'Lymphoedema-related ulcer',
  // Chronic infections
  'Osteomyelitis-related', 'Buruli ulcer', 'Tropical phagedenic ulcer', 'Tuberculous ulcer',
  'Leprosy-related ulcer',
  // Chronic inflammatory disease
  'Pyoderma gangrenosum', 'Hidradenitis suppurativa', 'Calciphylaxis',
  // Chronic iatrogenic and malignant ulceration
  'Amputation stump breakdown', "Marjolin's ulcer", 'Fungating tumour', 'Radionecrosis',
]);

export const NOT_FOR_CHRONIC = new Set<string>([
  'Stevens-Johnson syndrome / TEN', 'Abscess', 'Cellulitis', 'Gas gangrene', 'Tetanus-related',
  'Post-measles / post-varicella', 'Skin graft donor site', 'Post-excision defect',
  'Contracture release defect', 'Tourniquet injury', 'Keloid', 'Hypertrophic scar',
  'Congenital anomaly', 'Giant naevus',
]);

/** Injury groups that, for a chronic wound, describe how it began. */
const ORIGINAL_INJURY_GROUPS = new Set(['Burns', 'Trauma', 'Bites & envenomation']);

/** The causes to offer for a wound of this class; every cause when the class is not yet known. */
export function etiologiesFor(chronicity: WoundChronicity | null | undefined): TaxonomyGroup[] {
  if (!chronicity) return WOUND_ETIOLOGIES;
  const drop = chronicity === 'acute' ? NOT_FOR_ACUTE : NOT_FOR_CHRONIC;
  const kept = WOUND_ETIOLOGIES
    .map((g) => ({ group: g.group, options: g.options.filter((o) => !drop.has(o)) }))
    .filter((g) => g.options.length > 0);
  if (chronicity === 'acute') return kept;
  const injury = kept
    .filter((g) => ORIGINAL_INJURY_GROUPS.has(g.group))
    .map((g) => ({ group: `Original injury — ${g.group.toLowerCase()}`, options: g.options }));
  const rest = kept.filter((g) => !ORIGINAL_INJURY_GROUPS.has(g.group));
  const other = rest.filter((g) => g.group === 'Other causes');
  return [...rest.filter((g) => g.group !== 'Other causes'), ...injury, ...other];
}

/**
 * Whether a cause already chosen still applies after the wound is (re)classed.
 * Free text typed under "Other" always stays: it was the clinician's own words.
 */
export function etiologyStillApplies(etiology: string | null | undefined, chronicity: WoundChronicity | null | undefined): boolean {
  if (!etiology) return true;
  if (!isListed(WOUND_ETIOLOGIES, etiology)) return true;
  return isListed(etiologiesFor(chronicity), etiology);
}

/** Flat list of every option in a taxonomy, for validation and search. */
export function flatten(groups: TaxonomyGroup[]): string[] {
  return groups.flatMap((g) => g.options);
}

/**
 * True when the value is one of the listed options.
 *
 * A stored value that is not on the list is not an error — it came through
 * "Other", which is a supported answer — but a caller that wants to count by
 * site needs to know which bucket it is in.
 */
export function isListed(groups: TaxonomyGroup[], value: string | null | undefined): boolean {
  if (!value) return false;
  return flatten(groups).includes(value);
}

/** Which group an option belongs to, or null for free text. */
export function groupOf(groups: TaxonomyGroup[], value: string | null | undefined): string | null {
  if (!value) return null;
  return groups.find((g) => g.options.includes(value))?.group ?? null;
}
