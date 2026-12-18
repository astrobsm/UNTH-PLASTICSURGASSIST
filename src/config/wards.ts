/**
 * The hospital's wards: the one list every ward field in the app chooses from,
 * so the same ward is always written the same way (the Ward Rounds list groups
 * patients by it). To add a ward, add it here.
 */
export interface WardDef {
  name: string;
  /** Bed labels are `${bedPrefix}-${n}`. */
  bedPrefix: string;
  beds: number;
}

export const UNTH_WARDS: readonly WardDef[] = [
  { name: 'Ward 1', bedPrefix: 'W1', beds: 20 },
  { name: 'Ward 2', bedPrefix: 'W2', beds: 20 },
  { name: 'Ward 3', bedPrefix: 'W3', beds: 20 },
  { name: 'Ward 4', bedPrefix: 'W4', beds: 20 },
  { name: 'Ward 6A', bedPrefix: 'W6A', beds: 20 },
  { name: 'Ward 6B', bedPrefix: 'W6B', beds: 20 },
  { name: 'Ward 8', bedPrefix: 'W8', beds: 20 },
  { name: 'Ward 9', bedPrefix: 'W9', beds: 20 },
  { name: 'Ward 10', bedPrefix: 'W10', beds: 20 },
  { name: 'Oncology Ward', bedPrefix: 'ONCO', beds: 15 },
  { name: 'Male Medical Extension', bedPrefix: 'MMWE', beds: 15 },
  { name: 'Psychiatric Ward', bedPrefix: 'PSYCH', beds: 15 },
  { name: 'Male Medical Ward', bedPrefix: 'MMW', beds: 20 },
  { name: 'Female Medical Ward', bedPrefix: 'FMW', beds: 20 },
  { name: 'Private Suite - Pink Room', bedPrefix: 'PS-PK', beds: 5 },
  { name: 'Private Suite - White Room', bedPrefix: 'PS-WH', beds: 5 },
  { name: 'Private Suite - Purple Room', bedPrefix: 'PS-PR', beds: 5 },
  { name: 'Private Suite - Blue Room', bedPrefix: 'PS-BL', beds: 5 },
  { name: 'CHER', bedPrefix: 'CHER', beds: 20 },
  { name: 'New Born', bedPrefix: 'NB', beds: 15 },
  { name: 'Medical Emergency', bedPrefix: 'MED-EM', beds: 15 },
  { name: 'Surgical Emergency', bedPrefix: 'SURG-EM', beds: 15 },
  { name: 'Labour Ward', bedPrefix: 'LW', beds: 15 },
  { name: 'PICU', bedPrefix: 'PICU', beds: 10 },
  { name: 'ICU', bedPrefix: 'ICU', beds: 12 },
  { name: 'Postnatal Ward', bedPrefix: 'PNW', beds: 20 },
  { name: 'A&E', bedPrefix: 'AE', beds: 20 },
  { name: 'Special Care Ward', bedPrefix: 'SCW', beds: 15 },
];

export const WARD_NAMES: readonly string[] = UNTH_WARDS.map((w) => w.name);

const squash = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '');

// Older records: the registration form saved ward ids ('ward_2', 'private_suite_pink').
const LEGACY_IDS: Record<string, string> = {
  privatesuitepink: 'Private Suite - Pink Room',
  privatesuitewhite: 'Private Suite - White Room',
  privatesuitepurple: 'Private Suite - Purple Room',
  privatesuiteblue: 'Private Suite - Blue Room',
  malemedicalext: 'Male Medical Extension',
};

/** The list's spelling of a ward typed or stored differently; null if it is not one of the list. */
export function canonicalWard(value?: string | null): string | null {
  const v = squash(value || '');
  if (!v) return null;
  const hit = UNTH_WARDS.find((w) => squash(w.name) === v);
  if (hit) return hit.name;
  return LEGACY_IDS[v] ?? null;
}

/** Beds of a ward, e.g. W2-1 … W2-20; empty for a ward not on the list. */
export function bedsFor(ward?: string | null): string[] {
  const w = UNTH_WARDS.find((x) => x.name === canonicalWard(ward));
  return w ? Array.from({ length: w.beds }, (_, i) => `${w.bedPrefix}-${i + 1}`) : [];
}
