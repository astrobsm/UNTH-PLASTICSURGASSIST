/**
 * The Claude-written deck, shared by the clinical conference, the mortality
 * review and the VTE audit: one idea per slide, speaker notes, merged
 * references, written a section at a time with progress and a retry for the
 * sections that failed.
 */
import { useState } from 'react';
import { RefreshCw, Sparkles } from 'lucide-react';
import type { SlideData } from './PresentationSlide';
import { conferenceService } from '../../services/conferenceService';
import {
  type AiSection, type AiSlide, type DeckId, mergeReferences, runSections, slideNotes, slideText,
} from '../../utils/conferenceDeck';

/** One idea: the supporting lines, a pearl, and the evidence behind it. */
export function AiSlideBody({ s, numbered }: { s: AiSlide; numbered?: boolean }) {
  return (
    <div className="flex h-full flex-col" data-testid="ai-slide-body">
      <ul className="space-y-4">
        {s.points.map((p, i) => (
          <li key={i} className="flex items-start gap-3">
            {numbered ? (
              <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-green-600 font-bold text-white" style={{ fontSize: '15px' }}>{i + 1}</span>
            ) : (
              <span className="mt-3 h-2.5 w-2.5 shrink-0 rounded-full bg-green-600" />
            )}
            <span style={{ fontSize: '24px', lineHeight: 1.4 }}>{p}</span>
          </li>
        ))}
      </ul>
      {s.pearl && (
        <div className="mt-6 rounded-r-lg border-l-4 border-amber-500 bg-amber-50 px-4 py-3" style={{ fontSize: '19px' }}>
          <span className="font-bold text-amber-800">Pearl · </span>{s.pearl}
        </div>
      )}
      {(s.evidence || s.refs.length > 0) && (
        <div className="mt-auto flex flex-wrap items-center gap-3 pt-4 text-gray-500" style={{ fontSize: '14px' }}>
          {s.evidence && <span className="rounded-full border border-green-300 bg-green-50 px-2.5 py-0.5 text-green-800">Evidence: {s.evidence}</span>}
          {s.refs.length > 0 && <span>References [{s.refs.join(', ')}]</span>}
        </div>
      )}
    </div>
  );
}

/**
 * The deck: the caller's opening slides, an outline, each section (a divider,
 * then one slide per idea), the caller's appendix, the references and a close.
 */
export function buildAiDeckSlides({
  plan, sections, lead, appendix = [], presenterOf, closing = 'Questions & Discussion',
}: {
  plan: Array<{ id: string; label: string }>;
  sections: Record<string, AiSection>;
  lead: SlideData[];
  appendix?: SlideData[];
  presenterOf?: (sectionId: string) => string;
  closing?: string;
}): SlideData[] {
  const shown = plan.filter((x) => sections[x.id]);
  const merged = mergeReferences(shown.map((x) => ({ id: x.id, section: sections[x.id] })));
  const lastId = shown[shown.length - 1]?.id;
  const out: SlideData[] = [...lead, {
    id: 'outline', title: 'Outline', type: 'content',
    plainText: shown.map((x, i) => `${i + 1}. ${x.label}`).join('\n'),
    content: (
      <div className="grid gap-x-8 gap-y-1.5 sm:grid-cols-2">
        {shown.map((x, i) => (
          <div key={x.id} className="flex items-center gap-3 border-b border-gray-100 py-1">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-green-100 font-bold text-green-700" style={{ fontSize: '13px' }}>{i + 1}</span>
            <span className="flex-1 font-medium" style={{ fontSize: '19px' }}>{x.label}</span>
            {presenterOf?.(x.id) && <span className="italic text-green-600" style={{ fontSize: '14px' }}>{presenterOf(x.id)}</span>}
          </div>
        ))}
      </div>
    ),
  }];
  merged.sections.forEach(({ id, section }, si) => {
    const label = shown.find((x) => x.id === id)!.label;
    const who = presenterOf?.(id) || '';
    out.push({ id: `div-${id}`, title: label, subtitle: who ? `Presented by ${who}` : '', type: 'divider', content: <></> });
    section.slides.forEach((sl, i) => {
      // The learning objectives (first slide of the deck) and the closing section are numbered lists.
      const numbered = id === lastId || (si === 0 && i === 0);
      out.push({
        id: `${id}-${i + 1}`, title: sl.title, subtitle: label,
        type: id === lastId && i === 0 ? 'summary' : 'content',
        content: <AiSlideBody s={sl} numbered={numbered} />,
        plainText: slideText(sl), notes: slideNotes(sl),
      });
    });
  });
  out.push(...appendix);
  const PER = 8;
  for (let i = 0; i < merged.references.length; i += PER) {
    const page = merged.references.slice(i, i + PER);
    const pages = Math.ceil(merged.references.length / PER);
    out.push({
      id: `references-${i / PER + 1}`, title: 'References', subtitle: pages > 1 ? `${i / PER + 1} of ${pages}` : '', type: 'content',
      notes: 'Claude drafted these references. Check every one against the source (PubMed or the book) before presenting.',
      plainText: page.map((r, j) => `${i + j + 1}. ${r}`).join('\n'),
      content: (
        <ol className="space-y-2.5">
          {page.map((r, j) => (
            <li key={j} className="flex items-start gap-3">
              <span className="shrink-0 font-bold text-green-600" style={{ fontSize: '15px' }}>[{i + j + 1}]</span>
              <span className="text-gray-700" style={{ fontSize: '15px' }}>{r}</span>
            </li>
          ))}
        </ol>
      ),
    });
  }
  out.push({ id: 'thankyou', title: 'Thank You', subtitle: closing, type: 'divider', content: <></> });
  return out;
}

/**
 * Writes a deck a section at a time. `run` returns the sections written so
 * far (kept ones plus new ones) and the ids that failed, or null if nothing
 * could be written (the error is returned for the caller to show).
 */
export function useAiDeck(deck: DeckId) {
  const [progress, setProgress] = useState<{ done: number; total: number } | null>(null);
  const [sections, setSections] = useState<Record<string, AiSection>>({});
  const [failed, setFailed] = useState<string[]>([]);

  const run = async (
    ids: string[],
    input: { topic: string; patient_id?: string | null; case_text?: string },
    { keep = false } = {},
  ): Promise<{ sections: Record<string, AiSection>; failed: string[] } | { error: string }> => {
    let n = 0;
    setProgress({ done: 0, total: ids.length });
    try {
      const r = await runSections(ids, (id) => conferenceService.section({ ...input, deck, section: id }), {
        concurrency: 4, onDone: () => setProgress({ done: ++n, total: ids.length }),
      });
      const all = { ...(keep ? sections : {}), ...r.done };
      if (!Object.keys(all).length) return { error: Object.values(r.failed)[0] || 'Claude could not write the presentation' };
      const failedIds = Object.keys(r.failed);
      setSections(all);
      setFailed(failedIds);
      return { sections: all, failed: failedIds };
    } finally {
      setProgress(null);
    }
  };
  const reset = () => { setSections({}); setFailed([]); };
  return { progress, sections, failed, run, reset };
}

/** The purple button that asks Claude for the deck, with its progress. */
export function AiDeckButton({ onClick, disabled, progress, label, detail }: {
  onClick: () => void; disabled?: boolean; progress: { done: number; total: number } | null; label: string; detail: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled || !!progress}
      className="flex-1 py-4 bg-purple-600 hover:bg-purple-700 text-white rounded-xl font-bold text-lg transition disabled:opacity-50 disabled:cursor-not-allowed flex flex-col items-center justify-center shadow-lg px-3"
      style={{ fontFamily: 'Georgia, serif' }}
    >
      {progress ? (
        <span className="flex items-center gap-3">
          <RefreshCw className="w-5 h-5 animate-spin" />
          Writing… {progress.done} of {progress.total} sections
        </span>
      ) : (
        <>
          <span className="flex items-center gap-3"><Sparkles className="w-5 h-5" /> {label}</span>
          <span className="text-xs font-normal text-purple-100" style={{ fontFamily: 'system-ui, sans-serif' }}>{detail}</span>
        </>
      )}
    </button>
  );
}

export function AiDeckProgress({ progress }: { progress: { done: number; total: number } | null }) {
  if (!progress) return null;
  return (
    <div className="rounded-xl border border-purple-200 bg-purple-50 p-4" data-testid="deck-progress">
      <div className="mb-2 flex justify-between text-sm text-purple-900">
        <span>Claude is writing the presentation section by section.</span>
        <span>{progress.done} of {progress.total}</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-purple-100">
        <div className="h-full bg-purple-600 transition-all" style={{ width: `${Math.round((progress.done / Math.max(1, progress.total)) * 100)}%` }} />
      </div>
      <p className="mt-2 text-xs text-purple-800">A full deck takes about two to four minutes. Keep this page open.</p>
    </div>
  );
}

/** Above the slides: who wrote them, what to check, and the sections that failed. */
export function AiDeckBanner({ text, failed, labelOf, onRetry, progress }: {
  text: string; failed: string[]; labelOf: (id: string) => string; onRetry: () => void;
  progress: { done: number; total: number } | null;
}) {
  return (
    <>
      <div className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-2 text-sm text-amber-900" data-testid="ai-deck-banner">
        {text} Check the facts, doses and every reference before you present.
      </div>
      {failed.length > 0 && (
        <div className="flex flex-wrap items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-2 text-sm text-red-800" data-testid="ai-deck-failed">
          <span>Not written: {failed.map(labelOf).join(', ')}.</span>
          <button type="button" disabled={!!progress} onClick={onRetry}
            className="rounded bg-red-600 px-3 py-1 text-xs font-medium text-white hover:bg-red-700 disabled:opacity-50">
            {progress ? `Writing… ${progress.done}/${progress.total}` : 'Retry these sections'}
          </button>
          <span className="text-xs">Retrying rebuilds the deck, so do it before you edit slides.</span>
        </div>
      )}
    </>
  );
}
