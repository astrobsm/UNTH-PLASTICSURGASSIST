/**
 * Consumables and drugs cost: suggested bill lines for one patient from what
 * the app already records — the patient's saved shopping lists, the theatre
 * booking's required equipment, implants on the operation record, the
 * medicines line of the post-operative note, and prescriptions.
 *
 * There is NO price list in UNTH today (no formulary prices, no tariff table),
 * so every line starts "price missing" unless a price is supplied. Staff type
 * or correct prices and quantities on screen; nothing is saved by this module.
 * Pure: no database, no network.
 */

export type BillSource = 'Shopping list' | 'Theatre equipment' | 'Implant' | 'Post-op note medicines' | 'Prescription';

export interface RecordedItem {
  name: string;
  quantity?: number | string | null;
  unit?: string | null;
  kind: 'consumable' | 'drug';
  source: BillSource;
  /** When it was recorded (ISO), for the "from" column. */
  date?: string | null;
  /** Free-text origin (e.g. a note line): show "check" beside it. */
  fromText?: boolean;
}

export interface PriceEntry { price: number; unit?: string | null }

export interface BillLine {
  key: string;
  name: string;
  kind: 'consumable' | 'drug';
  quantity: number;
  unit: string;
  unitPrice: number | null;
  lineTotal: number | null;
  sources: BillSource[];
  fromText: boolean;
}

export interface Bill {
  lines: BillLine[];
  /** Sum of the priced lines. */
  total: number;
  /** Names of the lines with no price. */
  priceMissing: string[];
  pricedCount: number;
}

/** Name key used to merge the same item from two records and to look up a price. */
export const itemKey = (name: string) => name.toLowerCase().replace(/\(.*?\)/g, ' ').replace(/[^a-z0-9.%]+/g, ' ').trim();

const qty = (v: unknown): number => {
  const n = typeof v === 'number' ? v : Number(String(v ?? '').replace(/[^\d.]/g, ''));
  return Number.isFinite(n) && n > 0 ? n : 1;
};

/** Medicines written in the post-op note, one line per drug (newline or semicolon separated). */
export function splitMedicineText(text: string | null | undefined): string[] {
  if (!text) return [];
  return String(text)
    .split(/\r?\n|;|•/)
    .map(s => s.replace(/^\s*(\d+[.)]|[-*])\s*/, '').trim())
    .filter(s => s.length >= 3 && !/^(nil|none|n\/a)$/i.test(s));
}

/** Merge the recorded items into bill lines and price them. */
export function buildBill(items: RecordedItem[], prices: Record<string, PriceEntry> = {}, overrides: Record<string, { quantity?: number; unitPrice?: number | null }> = {}): Bill {
  const byKey = new Map<string, BillLine>();
  for (const it of items) {
    const name = (it.name || '').trim();
    if (!name) continue;
    const key = `${it.kind}:${itemKey(name)}`;
    const cur = byKey.get(key);
    if (cur) {
      // The same item on two records of the same kind (a shopping list and the
      // booking): the larger quantity, not the sum — they describe one need.
      cur.quantity = Math.max(cur.quantity, qty(it.quantity));
      if (!cur.sources.includes(it.source)) cur.sources.push(it.source);
      cur.fromText = cur.fromText && !!it.fromText;
    } else {
      byKey.set(key, {
        key, name, kind: it.kind, quantity: qty(it.quantity), unit: (it.unit || '').trim() || (it.kind === 'drug' ? 'pack' : 'piece'),
        unitPrice: null, lineTotal: null, sources: [it.source], fromText: !!it.fromText,
      });
    }
  }
  const lines = [...byKey.values()].map(l => {
    const o = overrides[l.key] || {};
    const quantity = o.quantity != null && o.quantity > 0 ? o.quantity : l.quantity;
    const listed = prices[itemKey(l.name)];
    const unitPrice = o.unitPrice !== undefined ? o.unitPrice : listed ? listed.price : null;
    const okPrice = unitPrice != null && Number.isFinite(unitPrice) && unitPrice >= 0 ? unitPrice : null;
    return { ...l, quantity, unitPrice: okPrice, lineTotal: okPrice == null ? null : Math.round(okPrice * quantity * 100) / 100 };
  }).sort((a, b) => (a.kind === b.kind ? a.name.localeCompare(b.name) : a.kind === 'consumable' ? -1 : 1));
  const priced = lines.filter(l => l.lineTotal != null);
  return {
    lines,
    total: Math.round(priced.reduce((s, l) => s + (l.lineTotal as number), 0) * 100) / 100,
    priceMissing: lines.filter(l => l.lineTotal == null).map(l => l.name),
    pricedCount: priced.length,
  };
}

export const naira = (n: number) => `₦${n.toLocaleString('en-NG', { minimumFractionDigits: 0, maximumFractionDigits: 2 })}`;
