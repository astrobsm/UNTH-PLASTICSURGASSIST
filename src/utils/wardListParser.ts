/**
 * Reads a ward round list as the units write it on WhatsApp:
 *
 *   *WARD 9*
 *   1. Eze Chinenye – B5
 *   3. Madu Blessing – B17- Unit 2
 *   4. Esomchi Rachael discharged
 *
 * into one entry per patient: ward (from the heading), bed, unit, whether the
 * list says they have left (discharged / DAMA), and any bracketed note. Names
 * are written surname first, so the first word is taken as the surname — the
 * reconciliation screen lets it be swapped.
 */

export type ListStatus = 'admitted' | 'discharged' | 'dama' | 'name_unknown';

export interface WardListEntry {
  index: number;
  ward: string;
  bed: string;
  /** 1 or 2 when the list names the unit; null otherwise. */
  unit: 1 | 2 | null;
  /** The name as written, without bed/unit/status/notes. */
  name: string;
  surname: string;
  firstName: string;
  title: string;
  status: ListStatus;
  notes: string[];
  raw: string;
}

const TITLE = /^(rev\.?|dr\.?|mr\.?|mrs\.?|miss|ms\.?|chief|prof\.?|pastor|sir|engr\.?|barr\.?)\s+/i;

/** The heading as written ("SCW", "MMW EXT.", "A&E Surg."), with "WARD 9" as "Ward 9". */
function niceWard(h: string): string {
  return h.replace(/\*/g, '').trim().replace(/^WARD\b/, 'Ward');
}

export function parseWardList(text: string): WardListEntry[] {
  const out: WardListEntry[] = [];
  let ward = '';
  for (const rawLine of text.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line) continue;
    // A heading: *WARD 10*, *SCW*, *A&E Surg.* — not a numbered patient line.
    if (/^\*[^*]+\*$/.test(line) && !/^\*\s*\d+[.)]/.test(line)) {
      if (/\blist\b/i.test(line)) continue; // the title, "PLASTIC SURGERY WARD ROUND LIST"
      ward = niceWard(line);
      continue;
    }
    const m = /^\d+\s*[.)]\s*(.+)$/.exec(line);
    if (!m) continue;
    let rest = m[1];
    const notes: string[] = [];

    rest = rest.replace(/\(([^)]*)\)/g, (_, n) => { if (n.trim()) notes.push(n.trim()); return ' '; });

    let unit: 1 | 2 | null = null;
    rest = rest.replace(/\bunit\s*([12])\b/gi, (_, u) => { unit = Number(u) as 1 | 2; return ' '; });

    let bed = '';
    rest = rest.replace(/\b(?:bed\s*|b)(\d{1,3}[a-z]?)\b/gi, (_, b) => { bed = b.toUpperCase(); return ' '; });

    rest = rest.replace(/\bward\s*\d+[a-z]?\b/gi, ' ');

    let status: ListStatus = 'admitted';
    if (/\bdama\w*\b/i.test(rest)) { status = 'dama'; rest = rest.replace(/\bdama\w*\b/gi, ' '); }
    if (/\bdischarged\b/i.test(rest)) { status = 'discharged'; rest = rest.replace(/\bdischarged\b/gi, ' '); }

    let name = rest.replace(/[–—,]/g, ' ').replace(/\.(?=\s|$)/g, ' ').replace(/\s-\s|\s-$|-\s|^-|-$/g, ' ').replace(/\s+/g, ' ').trim();
    let title = '';
    const t = TITLE.exec(name);
    if (t) { title = t[1].replace(/\.$/, ''); name = name.slice(t[0].length).trim(); }

    if (/name not recalled|not recalled|unknown patient|name unknown/i.test(name) || !name) {
      out.push({ index: out.length, ward, bed, unit, name: name || '(no name)', surname: '', firstName: '', title, status: 'name_unknown', notes, raw: line });
      continue;
    }
    const words = name.split(' ');
    const surname = words[0];
    const firstName = words.slice(1).join(' ');
    out.push({ index: out.length, ward, bed, unit, name, surname, firstName, title, status, notes, raw: line });
  }
  return out;
}

/**
 * Units for the entries the list does not place: shared equally between the
 * two units (half each, Unit 1 taking the odd one). A patient already in a unit
 * (`current`) stays there while that unit's half has room, so the share moves
 * as few patients — and consultants — as possible; the rest fill the remaining
 * places in list order. Entries that will not be admitted (discharged, DAMA,
 * name unknown) are left out of the share.
 */
export function shareUnits(
  entries: Array<{ unit: 1 | 2 | null; status: ListStatus }>,
  current: Array<1 | 2 | null> = [],
): Array<1 | 2 | null> {
  const out: Array<1 | 2 | null> = entries.map((e) => (e.unit ? e.unit : null));
  const open = entries.map((e, i) => i).filter((i) => !entries[i].unit && entries[i].status === 'admitted');
  const room = { 1: Math.ceil(open.length / 2), 2: Math.floor(open.length / 2) } as Record<1 | 2, number>;
  const rest: number[] = [];
  for (const i of open) {
    const c = current[i];
    if ((c === 1 || c === 2) && room[c] > 0) { out[i] = c; room[c]--; } else rest.push(i);
  }
  for (const i of rest) {
    const u: 1 | 2 = room[1] >= room[2] ? 1 : 2;
    out[i] = u;
    room[u]--;
  }
  return out;
}
