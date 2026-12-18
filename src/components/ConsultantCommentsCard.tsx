import React, { useCallback, useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import { MessageSquare, ChevronRight, Loader2, CheckCircle2, Send, ExternalLink } from 'lucide-react';
import { Sheet } from './motion';
import {
  getCommentInbox, getComment, markCommentSeen, replyToComment, closeComment, followUpComment,
  commentStatus, sentToLabel, type CommentInbox, type CommentDetail,
} from '../services/commentInboxService';
import { photoUrl } from '../services/clinicalPhotoService';
import type { ConsultantComment } from '../utils/clinicalUtils';

const fmt = (d?: string | null) => (d ? new Date(d).toLocaleString([], { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }) : '');

const SECTIONS: { key: keyof CommentInbox; title: string; hint: string; tone: string }[] = [
  { key: 'toAct', title: 'For your action', hint: 'A consultant commented on something you submitted', tone: 'text-red-700' },
  { key: 'replies', title: 'Replies to your comments', hint: 'Read the reply, then close it or follow up', tone: 'text-emerald-700' },
  { key: 'awaiting', title: 'Waiting for a reply', hint: 'Your comments not yet answered', tone: 'text-gray-600' },
];

/**
 * Consultant comments on the dashboard, so none goes unnoticed: what I must
 * answer, replies to my comments, and my comments still unanswered. Opening
 * one shows the submitted item (encounter, investigation, photograph, vitals),
 * the whole comment thread and the actions. Renders nothing when empty.
 * A push notification opens it through /?comment=<id>.
 */
const ConsultantCommentsCard: React.FC = () => {
  const [inbox, setInbox] = useState<CommentInbox | null>(null);
  const [openId, setOpenId] = useState<string | null>(null);
  const [params, setParams] = useSearchParams();

  const load = useCallback(async () => {
    try { setInbox(await getCommentInbox()); } catch { /* offline: keep what was shown */ }
  }, []);

  useEffect(() => {
    load();
    const timer = setInterval(load, 60000);
    return () => clearInterval(timer);
  }, [load]);

  // Opened from a push notification.
  useEffect(() => {
    const id = params.get('comment');
    if (id) {
      setOpenId(id);
      const next = new URLSearchParams(params); next.delete('comment'); setParams(next, { replace: true });
    }
  }, [params, setParams]);

  const total = inbox ? inbox.toAct.length + inbox.replies.length + inbox.awaiting.length : 0;
  const urgent = inbox ? inbox.toAct.length + inbox.replies.length : 0;

  return (
    <>
      {inbox && total > 0 && (
        <div className={`card p-4 sm:p-6 border-2 ${urgent ? 'border-red-300' : 'border-gray-200'}`} data-testid="consultant-comments-card">
          <h3 className="text-base sm:text-lg font-semibold text-clinical-dark flex items-center gap-2 mb-2">
            <MessageSquare className={`h-5 w-5 ${urgent ? 'text-red-600' : 'text-gray-500'}`} />
            Consultant comments
            {urgent > 0 && <span className="ml-1 px-2 py-0.5 rounded-full bg-red-600 text-white text-xs font-bold">{urgent} need you</span>}
          </h3>
          {SECTIONS.map(({ key, title, hint, tone }) => inbox[key].length > 0 && (
            <div key={key} className="mt-2">
              <p className={`text-xs font-semibold uppercase tracking-wide ${tone}`}>{title} ({inbox[key].length})</p>
              <p className="text-[11px] text-gray-500">{hint}</p>
              <ul className="divide-y divide-gray-100">
                {inbox[key].slice(0, 15).map(c => <CommentRow key={c.id} c={c} onOpen={() => setOpenId(c.id)} />)}
              </ul>
              {inbox[key].length > 15 && <p className="text-[11px] text-gray-500 mt-1">and {inbox[key].length - 15} more</p>}
            </div>
          ))}
        </div>
      )}
      {openId && <CommentDrawer id={openId} onClose={() => setOpenId(null)} onChanged={load} />}
    </>
  );
};

const CommentRow: React.FC<{ c: ConsultantComment; onOpen: () => void }> = ({ c, onOpen }) => {
  const st = commentStatus(c);
  return (
    <li>
      <button onClick={onOpen} className="w-full text-left py-2 px-1 flex items-center gap-2 hover:bg-primary-50/50 rounded">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="font-medium text-clinical-dark">{c.patient_name || 'Patient'}</span>
            <span className="text-xs text-gray-500">{c.item_label || c.entity_type.replace('_', ' ')}</span>
            <span className={`px-2 py-0.5 rounded-full text-[11px] font-medium ${st.tone}`}>{st.label}</span>
          </div>
          <p className="text-sm text-gray-700 truncate">“{c.comment}” — {c.author_name}</p>
          <p className="text-[11px] text-gray-400">{fmt(c.created_at)}</p>
        </div>
        <ChevronRight className="h-4 w-4 text-gray-400 flex-shrink-0" />
      </button>
    </li>
  );
};

const PhotoView: React.FC<{ photoRef: string }> = ({ photoRef }) => {
  const [url, setUrl] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    let live = true; let made: string | null = null;
    photoUrl(photoRef).then(u => { if (!live) { if (u?.startsWith('blob:')) URL.revokeObjectURL(u); return; } made = u; if (u) setUrl(u); else setFailed(true); });
    return () => { live = false; if (made?.startsWith('blob:')) URL.revokeObjectURL(made); };
  }, [photoRef]);
  if (url) return <img src={url} alt="Clinical photograph" className="w-full max-h-80 object-contain rounded bg-black/5" />;
  return <div className="h-32 flex items-center justify-center bg-gray-100 text-xs text-gray-500 rounded">{failed ? 'Photograph not available on this device' : 'Loading photograph…'}</div>;
};

export const CommentDrawer: React.FC<{ id: string; onClose: () => void; onChanged: () => void }> = ({ id, onClose, onChanged }) => {
  const [detail, setDetail] = useState<CommentDetail | null>(null);
  const [error, setError] = useState('');
  const [text, setText] = useState('');
  const [busy, setBusy] = useState(false);

  const load = useCallback(async () => {
    try {
      const d = await getComment(id);
      setDetail(d);
      if (d.permissions?.isRecipient && !d.comment.seen_at) { await markCommentSeen(id); onChanged(); }
    } catch (e: any) { setError(e?.message || 'Could not load this comment.'); }
  }, [id, onChanged]);
  useEffect(() => { load(); }, [load]);

  const act = async (fn: () => Promise<unknown>, done: string, closeAfter = false) => {
    setBusy(true);
    try {
      await fn(); toast.success(done); setText(''); onChanged();
      if (closeAfter) onClose(); else await load();
    } catch (e: any) { toast.error(e?.message || 'That did not save — try again.'); }
    finally { setBusy(false); }
  };

  const c = detail?.comment;
  const snap = c?.item_snapshot;
  const perm = detail?.permissions;

  return (
    <Sheet open onClose={onClose} size="2xl" hasUnsavedInput={!!text.trim()}
      title={<span className="flex items-center gap-2"><MessageSquare className="w-5 h-5 text-red-600" /> Consultant comment</span>}>
      <div className="p-4 space-y-4" data-testid="comment-drawer">
        {error && <div className="bg-red-50 text-red-700 px-3 py-2 rounded text-sm">{error}</div>}
        {!detail && !error && <div className="py-8 text-center"><Loader2 className="w-6 h-6 animate-spin mx-auto text-gray-400" /></div>}
        {c && (
          <>
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="font-semibold text-clinical-dark">{c.patient_name || 'Patient'}{c.hospital_number ? ` · ${c.hospital_number}` : ''}</p>
                <p className="text-xs text-gray-500">{sentToLabel(c)}</p>
              </div>
              {c.patient_id && (
                <Link to={`/patients/${c.patient_id}`} onClick={onClose} className="text-xs text-primary-700 hover:underline flex items-center gap-1 flex-shrink-0">
                  Open patient record <ExternalLink className="w-3 h-3" />
                </Link>
              )}
            </div>

            <section className="border border-gray-200 rounded-lg p-3 bg-gray-50" aria-label="What was submitted">
              <p className="text-xs font-semibold uppercase tracking-wide text-gray-600">
                {snap?.kind || c.item_label || 'Submitted item'}
                {snap?.at && <span className="font-normal normal-case"> · {fmt(snap.at)}</span>}
                {snap?.by && <span className="font-normal normal-case"> · by {snap.by}</span>}
              </p>
              {!snap && <p className="text-sm text-gray-500 mt-1">No copy of the item was kept with this comment — open the patient record to see it.</p>}
              {snap?.photo_ref && <div className="mt-2"><PhotoView photoRef={snap.photo_ref} /></div>}
              {snap?.text && <p className="mt-2 text-sm text-gray-800 whitespace-pre-wrap max-h-72 overflow-auto">{snap.text}</p>}
              {snap?.fields && snap.fields.length > 0 && (
                <table className="mt-2 w-full text-sm">
                  <tbody>
                    {snap.fields.map(([k, v], i) => (
                      <tr key={i} className="border-t border-gray-200"><td className="py-1 pr-3 text-gray-500 align-top">{k}</td><td className="py-1 text-gray-900">{v}</td></tr>
                    ))}
                  </tbody>
                </table>
              )}
            </section>

            <section aria-label="Comments" className="space-y-2">
              {(detail!.thread.length ? detail!.thread : [c]).map(t => (
                <div key={t.id} className={`rounded-lg p-3 border ${t.id === c.id ? 'border-purple-300 bg-purple-50' : 'border-gray-200 bg-white'}`}>
                  <p className="text-sm text-gray-900">{t.comment}</p>
                  <p className="text-[11px] text-gray-500 mt-1">
                    {t.author_name}{t.author_role ? ` (${String(t.author_role).replace('_', ' ')})` : ''} · {fmt(t.created_at)}
                    {t.recipients_source && <> · <span className={`px-1.5 py-0.5 rounded-full ${commentStatus(t).tone}`}>{commentStatus(t).label}</span></>}
                  </p>
                  {t.reply && (
                    <div className="mt-2 ml-3 pl-2 border-l-2 border-emerald-400">
                      <p className="text-sm text-gray-900">{t.reply}</p>
                      <p className="text-[11px] text-gray-500">Reply — {t.replied_by_name} · {fmt(t.replied_at)}</p>
                    </div>
                  )}
                </div>
              ))}
            </section>

            {perm?.canReply && !c.replied_at && (
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700" htmlFor="comment-reply">Your reply — what you have done</label>
                <textarea id="comment-reply" value={text} onChange={e => setText(e.target.value)} rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm" placeholder="e.g. Repeat FBC sent; dressing changed to silver alginate." />
                <button disabled={busy || !text.trim()} onClick={() => act(() => replyToComment(c.id, text.trim()), 'Reply sent to the consultant', true)}
                  className="btn btn-primary flex items-center gap-1 disabled:opacity-50"><Send className="w-4 h-4" /> Send reply</button>
              </div>
            )}

            {perm?.canClose && (
              <div className="space-y-2 border-t border-gray-200 pt-3">
                <div className="flex flex-wrap gap-2">
                  <button disabled={busy} onClick={() => act(() => closeComment(c.id), 'Comment closed', true)}
                    className="btn btn-secondary flex items-center gap-1 disabled:opacity-50">
                    <CheckCircle2 className="w-4 h-4" /> {c.replied_at ? 'Satisfied — close' : 'Close without a reply'}
                  </button>
                </div>
                <label className="text-sm font-medium text-gray-700" htmlFor="comment-follow-up">Or follow up (sent to the same people)</label>
                <textarea id="comment-follow-up" value={text} onChange={e => setText(e.target.value)} rows={2}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm" placeholder="Further instruction…" />
                <button disabled={busy || !text.trim()} onClick={() => act(() => followUpComment(c.id, text.trim()), 'Follow-up sent', true)}
                  className="btn btn-primary flex items-center gap-1 disabled:opacity-50"><Send className="w-4 h-4" /> Send follow-up</button>
              </div>
            )}
          </>
        )}
      </div>
    </Sheet>
  );
};

export default ConsultantCommentsCard;
