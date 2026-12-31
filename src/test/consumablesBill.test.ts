// @vitest-environment node
/** Consumables cost: bill lines, price missing, totals, staff edits. */
import { describe, it, expect } from 'vitest';
import { buildBill, itemKey, splitMedicineText, type RecordedItem } from '../clinical/trackers/consumablesBill';

const items: RecordedItem[] = [
  { name: 'Crepe bandage 6"', quantity: 4, unit: 'roll', kind: 'consumable', source: 'Shopping list' },
  { name: 'crepe bandage 6"', quantity: 2, kind: 'consumable', source: 'Theatre equipment' },
  { name: 'Vicryl 2/0', quantity: 3, kind: 'consumable', source: 'Shopping list' },
  { name: 'Ceftriaxone 1 g', kind: 'drug', source: 'Prescription' },
];

describe('consumables bill', () => {
  it('with no price list every line is "price missing" and the total is 0', () => {
    const b = buildBill(items);
    expect(b.lines).toHaveLength(3); // the bandage from two records is one line
    expect(b.priceMissing).toHaveLength(3);
    expect(b.total).toBe(0);
    expect(b.pricedCount).toBe(0);
    const bandage = b.lines.find(l => /crepe/i.test(l.name))!;
    expect(bandage.quantity).toBe(4);
    expect(bandage.sources).toEqual(['Shopping list', 'Theatre equipment']);
  });

  it('prices from a list, and staff edits override them', () => {
    const prices = { [itemKey('Vicryl 2/0')]: { price: 2500 } };
    const b = buildBill(items, prices);
    expect(b.lines.find(l => l.name === 'Vicryl 2/0')!.lineTotal).toBe(7500);
    expect(b.total).toBe(7500);
    expect(b.priceMissing.sort()).toEqual(['Ceftriaxone 1 g', 'Crepe bandage 6"']);

    const key = b.lines.find(l => /crepe/i.test(l.name))!.key;
    const edited = buildBill(items, prices, { [key]: { quantity: 5, unitPrice: 800 } });
    expect(edited.total).toBe(7500 + 4000);
    expect(edited.priceMissing).toEqual(['Ceftriaxone 1 g']);
  });

  it('splits the post-op note medicines into lines', () => {
    expect(splitMedicineText('1. IV Ceftriaxone 1g daily\n2) IV Metronidazole 500mg 8 hourly; Paracetamol 1g\nnil')).toEqual([
      'IV Ceftriaxone 1g daily', 'IV Metronidazole 500mg 8 hourly', 'Paracetamol 1g',
    ]);
    expect(splitMedicineText('')).toEqual([]);
  });
});
