/**
 * The hospital's managing units and specialties, in one place. Every "unit" or
 * "specialty" dropdown in the app (managing unit, co-managing units, referring
 * specialty, prescribing specialty) reads this list, so a unit is never spelt
 * two ways.
 *
 * To add a unit, add it to the right group below. Old spellings that were
 * saved before this list existed are mapped in ALIASES so they still show as
 * the matching entry.
 */

export interface SpecialtyGroup {
  group: string;
  units: string[];
}

export const SPECIALTY_GROUPS: SpecialtyGroup[] = [
  {
    group: 'Surgery',
    units: [
      'Burns, Plastic and Reconstructive Surgery',
      'General Surgery',
      'Orthopaedics and Trauma',
      'Neurosurgery',
      'Cardiothoracic Surgery',
      'Urology',
      'Paediatric Surgery',
      'ENT (Ear, Nose and Throat)',
      'Ophthalmology',
      'Oral and Maxillofacial Surgery',
      'Vascular Surgery',
      'Colorectal Surgery',
      'Hepatobiliary Surgery',
      'Breast and Endocrine Surgery',
      'Surgical Oncology',
      'Trauma and Emergency Surgery',
      'Spine Surgery',
    ],
  },
  {
    group: 'Medicine',
    units: [
      'Internal Medicine',
      'Cardiology',
      'Endocrinology',
      'Respiratory Medicine',
      'Nephrology',
      'Gastroenterology and Hepatology',
      'Haematology',
      'Neurology',
      'Dermatology',
      'Rheumatology',
      'Infectious Diseases',
      'Geriatric Medicine',
      'Medical Oncology',
      'Clinical Oncology (Radiotherapy)',
      'Clinical Genetics',
      'Psychiatry',
      'Emergency Medicine',
      'Family Medicine',
      'Community Medicine and Public Health',
      'Pain and Palliative Care',
      'Physical Medicine and Rehabilitation',
    ],
  },
  {
    group: 'Paediatrics',
    units: [
      'General Paediatrics',
      'Neonatology',
      'Paediatric Cardiology',
      'Paediatric Nephrology',
      'Paediatric Neurology',
      'Paediatric Haematology and Oncology',
      'Paediatric Endocrinology',
      'Paediatric Gastroenterology',
      'Paediatric Infectious Diseases',
      'Paediatric Respiratory Medicine',
      'Paediatric Emergency',
    ],
  },
  {
    group: 'Obstetrics and Gynaecology',
    units: [
      'Obstetrics and Gynaecology',
      'Maternal-Fetal Medicine',
      'Gynaecological Oncology',
      'Reproductive Medicine and Fertility',
      'Urogynaecology',
    ],
  },
  {
    group: 'Anaesthesia and Critical Care',
    units: [
      'Anaesthesia',
      'Intensive Care Unit (ICU)',
      'Paediatric ICU (PICU)',
      'Neonatal ICU (NICU)',
    ],
  },
  {
    group: 'Dentistry',
    units: [
      'Restorative Dentistry',
      'Orthodontics',
      'Paediatric Dentistry',
      'Oral Medicine and Periodontology',
    ],
  },
  {
    group: 'Laboratory and Imaging',
    units: [
      'Radiology',
      'Interventional Radiology',
      'Nuclear Medicine',
      'Chemical Pathology',
      'Haematology and Blood Transfusion',
      'Medical Microbiology',
      'Histopathology',
      'Immunology',
    ],
  },
  {
    group: 'Allied Health and Paramedical',
    units: [
      'Physiotherapy',
      'Occupational Therapy',
      'Speech and Language Therapy',
      'Dietetics and Nutrition',
      'Pharmacy',
      'Nursing',
      'Wound Care and Stoma Nursing',
      'Medical Social Work',
      'Clinical Psychology',
      'Optometry',
      'Audiology',
      'Prosthetics and Orthotics',
      'Medical Laboratory Science',
      'Radiography',
      'Dental Therapy',
    ],
  },
];

/** Every unit, in group order. */
export const SPECIALTY_NAMES: string[] = SPECIALTY_GROUPS.flatMap((g) => g.units);

const squash = (s: string) => s.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]/g, '');

/** Spellings used before the shared list existed. */
const ALIASES: Record<string, string> = {
  plasticsurgery: 'Burns, Plastic and Reconstructive Surgery',
  burnsunit: 'Burns, Plastic and Reconstructive Surgery',
  burnsplasticandreconstructivesurgery: 'Burns, Plastic and Reconstructive Surgery',
  pediatrics: 'General Paediatrics',
  paediatrics: 'General Paediatrics',
  orthopaedic: 'Orthopaedics and Trauma',
  orthopaedics: 'Orthopaedics and Trauma',
  orthopedics: 'Orthopaedics and Trauma',
  orthopedic: 'Orthopaedics and Trauma',
  maxillofacial: 'Oral and Maxillofacial Surgery',
  ent: 'ENT (Ear, Nose and Throat)',
  respiratory: 'Respiratory Medicine',
  radiooncology: 'Clinical Oncology (Radiotherapy)',
  icu: 'Intensive Care Unit (ICU)',
  cardiothoracic: 'Cardiothoracic Surgery',
  gastroenterology: 'Gastroenterology and Hepatology',
  infectiousdisease: 'Infectious Diseases',
  painandpalliativeunit: 'Pain and Palliative Care',
  painmanagement: 'Pain and Palliative Care',
  dietetics: 'Dietetics and Nutrition',
  genetics: 'Clinical Genetics',
  medicalgenetics: 'Clinical Genetics',
};

const BY_SQUASH = new Map<string, string>(SPECIALTY_NAMES.map((n) => [squash(n), n]));

/** The list's spelling of a unit name, or null when it is not on the list. */
export function canonicalSpecialty(value: string | null | undefined): string | null {
  const key = squash(value || '');
  if (!key) return null;
  return BY_SQUASH.get(key) ?? ALIASES[key] ?? null;
}
