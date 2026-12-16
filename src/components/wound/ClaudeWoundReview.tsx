/**
 * "Claude review" on any wound photograph.
 *
 * The button opens a dialog where the clinician picks up to three photographs
 * (oldest first — the earliest and the latest are chosen for them, so Claude
 * can judge progress), adds what a photograph cannot show, and asks Claude for
 * a draft: the wound's characteristics, a ranked differential diagnosis, red
 * flags, what must be checked at the bedside, and a holistic treatment plan.
 *
 * Every word of the draft is editable. It is saved as a clinical encounter
 * (wound_ai_review): a consultant / signer approves and signs it, anyone else
 * submits it for approval. Claude's original text is kept beside the edited
 * version. Nothing is sent to anyone and nothing enters the plan on its own.
 */
import React, { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import toast from 'react-hot-toast';
import { AlertTriangle, Check, Loader2, Plus, Sparkles, Trash2, X } from 'lucide-react';
import { useAuthStore } from '../../store/authStore';
import { clinicalEncounterService, type ClinicalEncounter } from '../../services/clinicalEncounterService';
import {
  LIKELIHOODS, MAX_REVIEW_PHOTOS, PLAN_DOMAINS, defaultSelection, emptyReview, orderPhotos, persistableSrc, photoToDataUrl,
  wasEdited, woundAiReviewService, type ReviewPhoto, type WoundAiReview, type WoundAiReviewData, type WoundReviewContext,
} from '../../services/woundAiReviewService';
import { StoredWoundImage } from './StoredWoundImage';

const errText = (e: any) => String(e?.message || e || 'Something went wrong').replace(/^\[HTTP \d+\]\s*/, '');
const clone = <T,>(x: T): T => (x === undefined ? x : JSON.parse(JSON.stringify(x)));

// ── button ────────────────────────────────────────────────────────────────

export function ClaudeWoundReviewButton({ patientId, photos, context, label = 'Claude review', className = '', title }: {
  patientId?: string | number | null;
  photos: ReviewPhoto[];
  context?: WoundReviewContext;
  label?: string;
  className?: string;
  title?: string;
}) {
  const [open, setOpen] = useState(false);
  const usable = photos.filter(p => p?.src);
  if (patientId === null || patientId === undefined || patientId === '' || !usable.length) return null;
  return (
    <>
      <button type="button" data-testid="claude-review-button"
        onClick={(e) => { e.stopPropagation(); setOpen(true); }}
        title={title || 'Claude reviews the photograph: characteristics, differential diagnosis and a holistic plan, for you to edit and approve'}
        className={className || 'inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium bg-violet-600 hover:bg-violet-700 text-white'}>
        <Sparkles className="w-4 h-4" /> {label}
      </button>
      {open && <ClaudeWoundReviewDialog patientId={patientId} photos={usable} context={context} onClose={() => setOpen(false)} />}
    </>
  );
}

// ── dialog ────────────────────────────────────────────────────────────────

export function ClaudeWoundReviewDialog({ patientId, photos = [], context = {}, existing = null, onClose, onSaved }: {
  patientId: string | number;
  photos?: ReviewPhoto[];
  context?: WoundReviewContext;
  existing?: ClinicalEncounter | null;
  onClose: () => void;
  onSaved?: (e: ClinicalEncounter) => void;
}) {
  const { user } = useAuthStore();
  const author = (user as any)?.full_name || (user as any)?.name || (user as any)?.username || 'unknown';
  const ordered = useMemo(() => orderPhotos(photos), [photos]);
  const [selected, setSelected] = useState<number[]>(() => defaultSelection(ordered));
  const [notes, setNotes] = useState('');
  const [data, setData] = useState<WoundAiReviewData | null>(() => (existing?.data?.version === 1 ? clone(existing.data) : null));
  const [enc, setEnc] = useState<ClinicalEncounter | null>(existing);
  const [busy, setBusy] = useState<null | 'review' | 'save' | 'submit'>(null);
  const [error, setError] = useState<string | null>(null);
  const [canSign, setCanSign] = useState(false);
  const readOnly = !!enc && ['signed', 'entered_in_error'].includes(enc.status);

  useEffect(() => {
    let live = true;
    clinicalEncounterService.list(String(patientId)).then(r => { if (live) setCanSign(r.can_sign); }).catch(() => {});
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape' && !busy) onClose(); };
    window.addEventListener('keydown', onKey);
    return () => { live = false; window.removeEventListener('keydown', onKey); };
  }, [patientId]); // eslint-disable-line react-hooks/exhaustive-deps

  const toggle = (i: number) => setSelected(cur => (cur.includes(i) ? cur.filter(x => x !== i)
    : cur.length >= MAX_REVIEW_PHOTOS ? cur : [...cur, i].sort((a, b) => a - b)));

  const ask = async () => {
    if (!navigator.onLine) { setError('You are offline. Claude needs a connection — try again when you have signal.'); return; }
    const picks = selected.map(i => ordered[i]).filter(Boolean);
    if (!picks.length) { setError('Choose at least one photograph.'); return; }
    setBusy('review'); setError(null);
    try {
      const [images, thumbs] = await Promise.all([
        Promise.all(picks.map(p => photoToDataUrl(p.src))),
        Promise.all(picks.map(p => photoToDataUrl(p.src, 320, 0.7).catch(() => null))),
      ]);
      const ctx: WoundReviewContext = { ...context, ...(notes.trim() ? { clinician_notes: notes.trim() } : {}) };
      const result = await woundAiReviewService.review(patientId,
        picks.map((p, i) => ({ data_url: images[i], captured_at: p.captured_at || null, label: p.label || null })), ctx);
      // A reply with no review in it (a dropped connection) must not reach clone().
      if (!result || typeof result !== 'object' || !result.review) throw new Error('No review came back from the server — the connection may have dropped. Try again.');
      setData({
        version: 1,
        photos: picks.map((p, i) => ({ src: persistableSrc(p.src), captured_at: p.captured_at || null, label: p.label || null, thumb: thumbs[i] })),
        context: ctx, ai: result, review: clone(result.review), clinician_note: '',
      });
    } catch (e) {
      setError(errText(e));
    } finally {
      setBusy(null);
    }
  };

  const setReview = (fn: (r: WoundAiReview) => void) => setData(d => {
    if (!d) return d;
    const r = clone(d.review || emptyReview());
    fn(r);
    return { ...d, review: r };
  });

  const save = async (): Promise<ClinicalEncounter | null> => {
    if (!data) return null;
    // The note keeps its first author; a consultant editing it before signing is recorded as the signer.
    const saved = await woundAiReviewService.save(patientId, data, enc?.created_by_name || author, enc && !readOnly ? { id: enc.id, version: enc.version } : null);
    setEnc(saved);
    return saved;
  };

  const saveDraft = async () => {
    setBusy('save'); setError(null);
    try { const s = await save(); if (s) { toast.success('Draft saved to the patient’s clinical encounters'); onSaved?.(s); } }
    catch (e) { setError(errText(e)); }
    finally { setBusy(null); }
  };

  const submit = async () => {
    setBusy('submit'); setError(null);
    try {
      const s = await save();
      if (!s) return;
      const r = await woundAiReviewService.submit(s);
      setEnc(r.encounter);
      toast.success(r.encounter.status === 'signed' ? 'Review approved and signed' : 'Sent to the consultant for approval');
      onSaved?.(r.encounter);
      onClose();
    } catch (e) {
      setError(errText(e));
    } finally {
      setBusy(null);
    }
  };

  const r = data?.review;
  const edited = wasEdited(data?.ai?.review, data?.review);

  return createPortal(
    <div className="fixed inset-0 z-[70] bg-black/50 flex items-end sm:items-center justify-center p-0 sm:p-4" role="dialog" aria-modal="true" aria-label="Claude wound review" data-testid="claude-review-dialog"
      onClick={(e) => e.stopPropagation()}>
      <div className="bg-white w-full sm:max-w-4xl sm:rounded-xl rounded-t-xl flex flex-col max-h-[100dvh] sm:max-h-[92vh]">
        <div className="shrink-0 flex items-start justify-between gap-3 px-4 py-3 border-b">
          <div>
            <h2 className="font-bold text-gray-900 flex items-center gap-2"><Sparkles className="w-5 h-5 text-violet-600" /> Wound review from photographs</h2>
            <p className="text-xs text-gray-500">
              Drafted by Claude · edited by you · approved by a consultant
              {enc && <> · <span className="font-medium capitalize">{enc.status.replace('_', ' ')}</span>{enc.signed_by_name ? ` by ${enc.signed_by_name}` : ''}</>}
            </p>
          </div>
          <button type="button" onClick={onClose} disabled={!!busy} className="p-2 rounded-full hover:bg-gray-100" aria-label="Close"><X className="w-5 h-5" /></button>
        </div>

        <div className="flex-1 min-h-0 overflow-y-auto px-4 py-3 space-y-4" data-testid="claude-review-body">
          {!data && (
            <>
              <div>
                <p className="text-sm font-medium text-gray-800 mb-2">Photographs to review <span className="text-xs font-normal text-gray-500">(up to {MAX_REVIEW_PHOTOS}, oldest first — the earliest and latest let Claude judge progress)</span></p>
                <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                  {ordered.map((p, i) => (
                    <button type="button" key={`${p.src}-${i}`} onClick={() => toggle(i)} data-testid="claude-review-photo"
                      className={`relative aspect-square rounded-lg overflow-hidden border-2 ${selected.includes(i) ? 'border-violet-600' : 'border-gray-200 opacity-60'}`}>
                      <StoredWoundImage src={p.src} alt="Wound photograph" className="w-full h-full object-cover" />
                      {selected.includes(i) && <span className="absolute top-1 left-1 bg-violet-600 text-white rounded-full p-0.5"><Check className="w-3 h-3" /></span>}
                      <span className="absolute bottom-0 inset-x-0 bg-black/60 text-white text-[10px] truncate px-1">{p.captured_at ? new Date(p.captured_at).toLocaleDateString() : (p.label || 'undated')}</span>
                    </button>
                  ))}
                </div>
              </div>
              {Object.entries(context).some(([, v]) => v !== null && v !== undefined && v !== '') && (
                <div className="text-xs text-gray-600 bg-gray-50 border rounded-lg p-2">
                  <p className="font-medium text-gray-700 mb-1">Sent with the photographs</p>
                  {Object.entries(context).filter(([, v]) => v !== null && v !== undefined && v !== '').map(([k, v]) => (
                    <p key={k}><span className="capitalize">{k.replace(/_/g, ' ')}</span>: {String(v)}</p>
                  ))}
                </div>
              )}
              <label className="block">
                <span className="text-sm font-medium text-gray-800">What the photograph cannot show</span>
                <textarea value={notes} onChange={e => setNotes(e.target.value)} rows={3} data-testid="claude-review-notes"
                  placeholder="e.g. 6 weeks, after a fall; sickle cell disease; probes to bone; offensive smell; pain 7/10; current dressing; herbal applications"
                  className="mt-1 w-full border rounded-lg p-2 text-sm" />
              </label>
              <p className="text-[11px] text-gray-500">
                The photographs and these notes go to Claude (Anthropic) without the patient’s name or hospital number; only age and sex are added.
                Crop out the face and anything else that identifies the patient before photographing. External AI must be switched on by the unit (Clinical Governance, D5).
              </p>
            </>
          )}

          {data && r && (
            <ReviewEditor data={data} r={r} readOnly={readOnly} setReview={setReview}
              setNote={(v) => setData(d => (d ? { ...d, clinician_note: v } : d))} edited={edited} />
          )}

          {error && <p className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg p-2" role="alert">{error}</p>}
        </div>

        <div className="shrink-0 border-t px-4 py-3 flex flex-wrap items-center justify-end gap-2">
          {!data && (
            <button type="button" onClick={ask} disabled={!!busy || !selected.length} data-testid="claude-review-generate"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-violet-600 hover:bg-violet-700 text-white text-sm font-medium disabled:opacity-50">
              {busy === 'review' ? <><Loader2 className="w-4 h-4 animate-spin" /> Claude is reviewing… (up to a minute)</> : <><Sparkles className="w-4 h-4" /> Ask Claude to review</>}
            </button>
          )}
          {data && !readOnly && (
            <>
              {!enc && <button type="button" onClick={() => setData(null)} disabled={!!busy} className="px-3 py-2 text-sm rounded-lg border">Start again</button>}
              <button type="button" onClick={saveDraft} disabled={!!busy} data-testid="claude-review-save" className="px-3 py-2 text-sm rounded-lg border">
                {busy === 'save' ? 'Saving…' : 'Save draft'}
              </button>
              <button type="button" onClick={submit} disabled={!!busy} data-testid="claude-review-submit"
                className="px-4 py-2 text-sm rounded-lg bg-green-600 hover:bg-green-700 text-white font-medium disabled:opacity-50">
                {busy === 'submit' ? 'Saving…' : canSign ? 'Approve & sign' : 'Submit for consultant approval'}
              </button>
            </>
          )}
          {readOnly && <button type="button" onClick={onClose} className="px-3 py-2 text-sm rounded-lg border">Close</button>}
        </div>
      </div>
    </div>,
    document.body,
  );
}

// ── editor ────────────────────────────────────────────────────────────────

const TA: React.FC<{ label: string; value: string; onChange: (v: string) => void; readOnly: boolean; rows?: number; testId?: string }> = ({ label, value, onChange, readOnly, rows = 2, testId }) => (
  <label className="block">
    <span className="text-xs font-medium text-gray-600">{label}</span>
    {readOnly
      ? <p className="text-sm text-gray-800 whitespace-pre-wrap">{value || '—'}</p>
      : <textarea value={value} onChange={e => onChange(e.target.value)} rows={rows} data-testid={testId} className="mt-0.5 w-full border rounded-lg p-2 text-sm" />}
  </label>
);

const lines = (s: string) => s.split('\n').map(x => x.trim()).filter(Boolean);

const ListField: React.FC<{ label: string; items: string[]; onChange: (v: string[]) => void; readOnly: boolean; tone?: string }> = ({ label, items, onChange, readOnly, tone }) => {
  const [text, setText] = useState(items.join('\n'));
  useEffect(() => { if (lines(text).join('\n') !== items.join('\n')) setText(items.join('\n')); }, [items.join('\n')]); // eslint-disable-line react-hooks/exhaustive-deps
  if (readOnly) return (
    <div><span className="text-xs font-medium text-gray-600">{label}</span>
      {items.length ? <ul className={`list-disc pl-5 text-sm ${tone || 'text-gray-800'}`}>{items.map((x, i) => <li key={i}>{x}</li>)}</ul> : <p className="text-sm text-gray-400">—</p>}
    </div>
  );
  return (
    <label className="block">
      <span className="text-xs font-medium text-gray-600">{label} <span className="font-normal text-gray-400">(one per line)</span></span>
      <textarea value={text} rows={Math.max(2, items.length + 1)} className="mt-0.5 w-full border rounded-lg p-2 text-sm"
        onChange={e => { setText(e.target.value); onChange(lines(e.target.value)); }} />
    </label>
  );
};

const Card: React.FC<{ title: string; children: React.ReactNode; tone?: string }> = ({ title, children, tone }) => (
  <section className={`rounded-lg border p-3 space-y-2 ${tone || ''}`}>
    <h3 className="text-sm font-semibold text-gray-800">{title}</h3>
    {children}
  </section>
);

function ReviewEditor({ data, r, readOnly, setReview, setNote, edited }: {
  data: WoundAiReviewData; r: WoundAiReview; readOnly: boolean; edited: boolean;
  setReview: (fn: (r: WoundAiReview) => void) => void; setNote: (v: string) => void;
}) {
  const c = r.characteristics;
  const [newDomain, setNewDomain] = useState<string>(PLAN_DOMAINS[0]);
  const domains = [...PLAN_DOMAINS, ...new Set(r.plan.map(p => p.domain).filter(d => !(PLAN_DOMAINS as readonly string[]).includes(d)))];
  const tissue: [keyof typeof c.tissue, string][] = [['granulation_pct', 'Granulation'], ['slough_pct', 'Slough'], ['necrotic_pct', 'Necrotic'], ['epithelial_pct', 'Epithelial'], ['bone_pct', 'Exposed bone'], ['foreign_body_pct', 'Foreign body']];

  return (
    <div className="space-y-3" data-testid="claude-review-editor">
      <div className="flex gap-2 overflow-x-auto">
        {data.photos.map((p, i) => (
          <figure key={i} className="shrink-0 w-24">
            {p.thumb ? <img src={p.thumb} alt="Reviewed wound photograph" className="w-24 h-24 object-cover rounded border" />
              : p.src ? <StoredWoundImage src={p.src} alt="Reviewed wound photograph" className="w-24 h-24 object-cover rounded border" />
                : <div className="w-24 h-24 rounded border bg-gray-50" />}
            <figcaption className="text-[10px] text-gray-500 truncate">{p.captured_at ? new Date(p.captured_at).toLocaleDateString() : 'undated'}</figcaption>
          </figure>
        ))}
      </div>

      <div className="text-xs rounded-lg bg-violet-50 border border-violet-200 text-violet-900 p-2">
        A draft by Claude{data.ai?.model ? ` (${data.ai.model})` : ''} from photographs alone — check it at the bedside, correct anything wrong, and it becomes part of the record only when approved.
        {edited && <span className="block font-medium mt-0.5">You have edited the draft; Claude’s original is kept with the record.</span>}
      </div>

      {(!r.image_quality.adequate || r.image_quality.issues.length > 0) && (
        <p className="text-xs text-amber-800 bg-amber-50 border border-amber-200 rounded-lg p-2">
          Image quality {r.image_quality.adequate ? '' : 'limited'}{r.image_quality.issues.length ? `: ${r.image_quality.issues.join('; ')}` : ''}
        </p>
      )}

      {r.red_flags.length > 0 && readOnly && (
        <div className="rounded-lg border border-red-300 bg-red-50 p-2 text-sm text-red-800">
          <p className="font-semibold flex items-center gap-1"><AlertTriangle className="w-4 h-4" /> Red flags</p>
          <ul className="list-disc pl-5">{r.red_flags.map((x, i) => <li key={i}>{x}</li>)}</ul>
        </div>
      )}

      <TA label="Summary" value={r.summary} readOnly={readOnly} rows={3} testId="claude-review-summary" onChange={v => setReview(x => { x.summary = v; })} />

      <Card title="Characteristics">
        <div className="grid sm:grid-cols-2 gap-2">
          {([['location', 'Location'], ['size', 'Size'], ['wound_bed', 'Wound bed'], ['exposed_bone', 'Exposed bone'], ['foreign_body', 'Foreign body'], ['edges', 'Edges'], ['exudate', 'Exudate'], ['periwound', 'Periwound skin'], ['infection_signs', 'Signs of infection'], ['other', 'Other']] as const).map(([k, l]) => (
            <TA key={k} label={l} value={c[k] ?? ''} readOnly={readOnly} onChange={v => setReview(x => { x.characteristics[k] = v; })} />
          ))}
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          {tissue.map(([k, l]) => (
            <label key={k} className="block">
              <span className="text-xs font-medium text-gray-600">{l} %</span>
              {readOnly ? <p className="text-sm">{c.tissue[k] ?? '—'}</p> : (
                <input type="number" min={0} max={100} value={c.tissue[k] ?? ''} className="mt-0.5 w-full border rounded-lg p-1.5 text-sm"
                  onChange={e => setReview(x => { x.characteristics.tissue[k] = e.target.value === '' ? null : Math.max(0, Math.min(100, Number(e.target.value))); })} />
              )}
            </label>
          ))}
        </div>
        <TA label="Classification / staging" value={r.classification} readOnly={readOnly} onChange={v => setReview(x => { x.classification = v; })} />
        {(r.progress !== null || !readOnly) && data.photos.length > 1 && (
          <TA label="Progress (earliest → latest photograph)" value={r.progress || ''} readOnly={readOnly} rows={3} onChange={v => setReview(x => { x.progress = v || null; })} />
        )}
      </Card>

      <Card title="Differential diagnosis">
        {r.differential_diagnosis.map((d, i) => (
          <div key={i} className="rounded-lg border bg-gray-50 p-2 space-y-1.5" data-testid="claude-review-ddx">
            {readOnly ? (
              <p className="text-sm"><span className="font-medium">{i + 1}. {d.diagnosis}</span> <span className={`text-xs px-1.5 py-0.5 rounded ${d.likelihood === 'Must exclude' ? 'bg-red-100 text-red-800' : 'bg-gray-200 text-gray-700'}`}>{d.likelihood}</span></p>
            ) : (
              <div className="flex gap-2">
                <input value={d.diagnosis} onChange={e => setReview(x => { x.differential_diagnosis[i].diagnosis = e.target.value; })} className="flex-1 border rounded-lg p-1.5 text-sm font-medium" aria-label="Diagnosis" />
                <select value={d.likelihood} onChange={e => setReview(x => { x.differential_diagnosis[i].likelihood = e.target.value; })} className="border rounded-lg p-1.5 text-sm" aria-label="Likelihood">
                  {LIKELIHOODS.map(l => <option key={l}>{l}</option>)}
                </select>
                <button type="button" onClick={() => setReview(x => { x.differential_diagnosis.splice(i, 1); })} className="p-1.5 text-red-600" aria-label="Remove diagnosis"><Trash2 className="w-4 h-4" /></button>
              </div>
            )}
            <div className="grid sm:grid-cols-2 gap-2">
              <TA label="For" value={d.for} readOnly={readOnly} onChange={v => setReview(x => { x.differential_diagnosis[i].for = v; })} />
              <TA label="Against" value={d.against} readOnly={readOnly} onChange={v => setReview(x => { x.differential_diagnosis[i].against = v; })} />
            </div>
          </div>
        ))}
        {!readOnly && (
          <button type="button" onClick={() => setReview(x => { x.differential_diagnosis.push({ diagnosis: '', likelihood: 'Possible', for: '', against: '' }); })}
            className="inline-flex items-center gap-1 text-sm text-violet-700"><Plus className="w-4 h-4" /> Add a diagnosis</button>
        )}
      </Card>

      {!readOnly && <ListField label="Red flags" items={r.red_flags} readOnly={readOnly} tone="text-red-800" onChange={v => setReview(x => { x.red_flags = v; })} />}
      <ListField label="Check at the bedside (cannot be assessed from a photograph)" items={r.cannot_assess} readOnly={readOnly} onChange={v => setReview(x => { x.cannot_assess = v; })} />
      <ListField label="Investigations" items={r.investigations} readOnly={readOnly} onChange={v => setReview(x => { x.investigations = v; })} />

      <Card title="Integrated treatment plan">
        {domains.map(dom => {
          const idx = r.plan.map((p, i) => (p.domain === dom ? i : -1)).filter(i => i >= 0);
          if (!idx.length) return null;
          return (
            <div key={dom}>
              <p className="text-xs font-semibold text-gray-600">{dom}</p>
              {idx.map(i => (readOnly ? <p key={i} className="text-sm pl-3">• {r.plan[i].text}</p> : (
                <div key={i} className="flex gap-2 mt-1">
                  <textarea value={r.plan[i].text} rows={1} onChange={e => setReview(x => { x.plan[i].text = e.target.value; })} className="flex-1 border rounded-lg p-1.5 text-sm" aria-label={`${dom} plan line`} data-testid="claude-review-plan-line" />
                  <button type="button" onClick={() => setReview(x => { x.plan.splice(i, 1); })} className="p-1.5 text-red-600" aria-label="Remove plan line"><Trash2 className="w-4 h-4" /></button>
                </div>
              )))}
            </div>
          );
        })}
        {!r.plan.length && readOnly && <p className="text-sm text-gray-400">—</p>}
        {!readOnly && (
          <div className="flex flex-wrap gap-2 items-center pt-1">
            <select value={newDomain} onChange={e => setNewDomain(e.target.value)} className="border rounded-lg p-1.5 text-sm" aria-label="Plan domain">
              {PLAN_DOMAINS.map(d => <option key={d}>{d}</option>)}
            </select>
            <button type="button" onClick={() => setReview(x => { x.plan.push({ domain: newDomain, text: '' }); })} className="inline-flex items-center gap-1 text-sm text-violet-700">
              <Plus className="w-4 h-4" /> Add a plan line
            </button>
          </div>
        )}
      </Card>

      <TA label="Follow-up" value={r.follow_up} readOnly={readOnly} onChange={v => setReview(x => { x.follow_up = v; })} />
      <TA label="Clinician’s note (your own findings and decisions)" value={data.clinician_note} readOnly={readOnly} rows={3} onChange={setNote} />
    </div>
  );
}

export default ClaudeWoundReviewButton;
