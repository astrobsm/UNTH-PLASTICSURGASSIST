/**
 * Paging and text helpers for the briefing builder. Nothing here reads a
 * database, the network or the clock.
 */
import type { ChartSeries, Slide, SlideBlock } from './types';

/** Bullets on one slide before the rest move to a "(continued)" slide. */
export const PER_SLIDE = 7;
/** Table rows on one slide. */
export const ROWS_PER_SLIDE = 6;
/** Points per chart series (downsampled beyond this). */
export const MAX_POINTS = 60;

export const DAY = 86_400_000;

export const clean = (s?: unknown) => (s == null ? '' : String(s)).replace(/\s+/g, ' ').trim();

export const uniq = (xs: unknown[]) => {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const x of xs) {
    const v = clean(x);
    if (v && !seen.has(v.toLowerCase())) { seen.add(v.toLowerCase()); out.push(v); }
  }
  return out;
};

export const toDate = (v: unknown): Date | null => {
  if (v == null || v === '') return null;
  if (v instanceof Date) return Number.isNaN(v.getTime()) ? null : v;
  // A bare date ("2026-12-11") is that calendar day here, not midnight UTC.
  const m = typeof v === 'string' ? /^(\d{4})-(\d{2})-(\d{2})$/.exec(v.trim()) : null;
  const d = m ? new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3])) : new Date(v as string);
  return Number.isNaN(d.getTime()) ? null : d;
};

export const fmtDate = (v: unknown) => {
  const d = toDate(v);
  return d ? d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) : '';
};

export const fmtDateTime = (v: unknown) => {
  const d = toDate(v);
  if (!d) return '';
  // A date with no time part ("2026-12-01") shows as a date only.
  if (typeof v === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(v)) return fmtDate(d);
  return `${fmtDate(d)}, ${d.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}`;
};

export const titleCase = (s: string) => clean(s).replace(/_/g, ' ').replace(/^\w/, (c) => c.toUpperCase());

export function ageText(dob: unknown, now: Date): string {
  const d = toDate(dob);
  if (!d) return '';
  let years = now.getFullYear() - d.getFullYear();
  const m = now.getMonth() - d.getMonth();
  if (m < 0 || (m === 0 && now.getDate() < d.getDate())) years--;
  if (years >= 2) return `${years} years`;
  const months = Math.max(0, Math.floor((now.getTime() - d.getTime()) / (30.44 * DAY)));
  return months >= 1 ? `${months} months` : `${Math.max(0, Math.floor((now.getTime() - d.getTime()) / DAY))} days`;
}

type Base = Omit<Slide, 'blocks'>;

const pageTitle = (title: string, i: number, n: number) => (n > 1 ? `${title} (${i + 1} of ${n})` : title);
const pageId = (id: string, i: number) => (i ? `${id}-${i + 1}` : id);

/** Splits a list over as many slides as it needs ("Problems (2 of 3)", id `problems-2`). */
export function paged(base: Base, items: string[], toBlocks: (part: string[]) => SlideBlock[], per = PER_SLIDE): Slide[] {
  if (!items.length) return [];
  const parts: string[][] = [];
  for (let i = 0; i < items.length; i += per) parts.push(items.slice(i, i + per));
  return parts.map((part, i) => ({
    ...base, id: pageId(base.id, i), title: pageTitle(base.title, i, parts.length),
    blocks: toBlocks(part), notes: i ? [] : base.notes,
  }));
}

export function pagedRows(base: Base, head: string[], rows: string[][], heading?: string, before: SlideBlock[] = []): Slide[] {
  if (!rows.length) return [];
  const n = Math.ceil(rows.length / ROWS_PER_SLIDE);
  return Array.from({ length: n }, (_, i) => ({
    ...base, id: pageId(base.id, i), title: pageTitle(base.title, i, n),
    blocks: [...(i ? [] : before), { kind: 'table' as const, heading, head, rows: rows.slice(i * ROWS_PER_SLIDE, (i + 1) * ROWS_PER_SLIDE) }],
    notes: i ? [] : base.notes,
  }));
}

/** Keeps at most MAX_POINTS evenly spread points (always the first and the latest). */
export function downsample(points: { t: number; v: number }[], max = MAX_POINTS) {
  const sorted = [...points].filter((p) => Number.isFinite(p.t) && Number.isFinite(p.v)).sort((a, b) => a.t - b.t);
  if (sorted.length <= max) return sorted;
  const out: { t: number; v: number }[] = [];
  const step = (sorted.length - 1) / (max - 1);
  for (let i = 0; i < max; i++) out.push(sorted[Math.round(i * step)]);
  return out;
}

export const series = (name: string, points: { t: number; v: number }[]): ChartSeries => ({ name, points: downsample(points) });

/** Splits a quoted note into slide-sized pieces without changing its words. */
export function quoteChunks(text: string, max = 600): string[] {
  const t = clean(text);
  if (t.length <= max) return t ? [t] : [];
  const out: string[] = [];
  let rest = t;
  while (rest.length > max) {
    let cut = rest.lastIndexOf('. ', max);
    if (cut < max * 0.5) cut = rest.lastIndexOf(' ', max);
    if (cut <= 0) cut = max;
    out.push(rest.slice(0, cut + 1).trim());
    rest = rest.slice(cut + 1).trim();
  }
  if (rest) out.push(rest);
  return out;
}
