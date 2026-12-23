/**
 * Privacy filters, applied before a deck leaves a signed-in staff device.
 *
 * - withoutPhotos: photographs are for signed-in staff only; a shared copy
 *   keeps a line saying how many there are.
 * - withoutSensitive: removes every line, row, chart and photo that mentions a
 *   sensitive condition (a block whose heading mentions one goes whole). WHICH
 *   conditions count is the consultant's decision: SENSITIVE_TERMS in
 *   api/_lib/briefingSensitive.js is a DRAFT (HIV only, as in the sister app)
 *   until they confirm it.
 */
import type { Briefing, Slide, SlideBlock } from './types';
import { SENSITIVE_TERMS, mentionsSensitive as sharedMentions } from '../../../api/_lib/briefingSensitive.js';

// The list lives with the server so the device's filter and the server's check
// can never disagree (DRAFT until the consultant confirms it).
export { SENSITIVE_TERMS };
export const mentionsSensitive = (text: string, terms: RegExp[] = SENSITIVE_TERMS) => sharedMentions(text, terms);

export function withoutPhotos(b: Briefing): Briefing {
  if (!b.slides.some((s) => s.blocks.some((x) => x.kind === 'photos'))) return b;
  return {
    ...b,
    slides: b.slides.map((s) => ({
      ...s,
      blocks: s.blocks.map((x): SlideBlock => (x.kind === 'photos'
        ? { kind: 'callout', tone: 'info', text: `${x.photos.length} photograph${x.photos.length === 1 ? '' : 's'}: shown only to signed-in staff.` }
        : x)),
    })),
  };
}

export function withoutSensitive(b: Briefing, terms: RegExp[] = SENSITIVE_TERMS): Briefing {
  const keep = (s: string) => !mentionsSensitive(s, terms);
  const slides: Slide[] = [];
  for (const s of b.slides) {
    const blocks = s.blocks.map((x): SlideBlock | null => {
      if ('heading' in x && x.heading && !keep(x.heading)) return null;
      if (x.kind === 'table' && !keep(x.head.join(' '))) return null;
      switch (x.kind) {
        case 'bullets': case 'steps': { const items = x.items.filter(keep); return items.length ? { ...x, items } : null; }
        case 'kv': { const rows = x.rows.filter((r) => keep(r.join(' '))); return rows.length ? { ...x, rows } : null; }
        case 'table': { const rows = x.rows.filter((r) => keep(r.join(' '))); return rows.length ? { ...x, rows } : null; }
        case 'callout': return keep(x.text) ? x : null;
        case 'chart': return keep(`${x.heading ?? ''} ${x.series.map((v) => v.name).join(' ')}`) ? x : null;
        case 'photos': { const photos = x.photos.filter((p) => keep(p.caption)); return photos.length ? { ...x, photos } : null; }
      }
      return null;
    }).filter((x): x is SlideBlock => !!x);
    const notes = s.notes.filter(keep);
    if (blocks.length || s.section === 'title') {
      slides.push({ ...s, title: keep(s.title) ? s.title : 'Care plan', subtitle: s.subtitle && keep(s.subtitle) ? s.subtitle : undefined, blocks, notes });
    }
  }
  return { ...b, slides };
}
