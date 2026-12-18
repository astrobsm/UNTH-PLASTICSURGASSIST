/**
 * Consultant comments on the dashboard: what I must answer, replies to my
 * comments, and comments still waiting for an answer. Server: api/consultant-comments.js.
 * Replies and closing are decisions made now, so they are not queued offline.
 */
import { apiClient } from './apiClient';
import type { ConsultantComment, CommentItemSnapshot } from '../utils/clinicalUtils';

export interface CommentInbox {
  toAct: ConsultantComment[];
  replies: ConsultantComment[];
  awaiting: ConsultantComment[];
}

export interface CommentDetail {
  comment: ConsultantComment & { item_snapshot?: CommentItemSnapshot | null };
  thread: ConsultantComment[];
  permissions: { canReply: boolean; canClose: boolean; isRecipient: boolean };
}

const base = '/consultant-comments';
const q = (id: string) => encodeURIComponent(id);

export async function getCommentInbox(): Promise<CommentInbox> {
  const r = await apiClient.get<CommentInbox>(`${base}?inbox=1`);
  return { toAct: r?.toAct || [], replies: r?.replies || [], awaiting: r?.awaiting || [] };
}

export const getComment = (id: string) => apiClient.get<CommentDetail>(`${base}?id=${q(id)}`);

export const markCommentSeen = (id: string) =>
  apiClient.post(`${base}?action=seen&id=${q(id)}`, {}).catch(() => undefined);

export const replyToComment = (id: string, reply: string) =>
  apiClient.post<ConsultantComment>(`${base}?action=reply&id=${q(id)}`, { reply });

export const closeComment = (id: string) =>
  apiClient.post<ConsultantComment>(`${base}?action=close&id=${q(id)}`, {});

export const followUpComment = (id: string, comment: string) =>
  apiClient.post<ConsultantComment>(`${base}?action=follow-up&id=${q(id)}`, { comment });

/** Where the comment stands, in words. */
export function commentStatus(c: ConsultantComment): { label: string; tone: string } {
  if (c.closed_at) return { label: 'Closed', tone: 'bg-gray-100 text-gray-600' };
  if (c.replied_at) return { label: `Replied by ${c.replied_by_name || 'the team'}`, tone: 'bg-emerald-100 text-emerald-800' };
  if (c.seen_at) return { label: `Seen by ${c.seen_by_name || 'the team'}`, tone: 'bg-sky-100 text-sky-800' };
  return { label: 'Not yet seen', tone: 'bg-amber-100 text-amber-800' };
}

/** Who the comment went to, in words. */
export function sentToLabel(c: ConsultantComment): string {
  if (c.recipients_source === 'submitter') return `Sent to ${c.submitter_name || 'the person who submitted it'}`;
  if (c.recipients_source === 'team') return "Sent to the patient's team (submitter not identified)";
  if (c.recipients_source === 'none') return 'Nobody to send it to: no submitter identified and no team assigned';
  return '';
}
