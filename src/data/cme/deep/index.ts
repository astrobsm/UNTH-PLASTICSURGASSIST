/**
 * Lecture-depth rewrites of the unit-module CME articles.
 *
 * One file per article in ./articles, named after the article key, with the
 * article as its default export. Files are loaded only when the article is
 * opened, so the training page does not carry several megabytes of text.
 * An article without a rewrite opens in its original (inline) form.
 *
 * Article key: the topic id (for example "jr-7-1"). The wound care articles
 * are shared by all three levels, so "ho-wc-1", "jr-wc-1" and "sr-wc-1" all
 * use the key "wc-1".
 */
import type { CMEArticle, CMETopic } from '../../../services/medicalTrainingService';

const LOADERS = import.meta.glob<{ default: CMEArticle }>('./articles/*.ts');

export function articleKey(topicId: string): string {
  const shared = /^(?:ho|jr|sr)-(wc-\d+)$/.exec(topicId);
  return shared ? shared[1] : topicId;
}

const pathFor = (topicId: string) => `./articles/${articleKey(topicId)}.ts`;

export const hasDeepArticle = (topicId: string) => pathFor(topicId) in LOADERS;

/** Every article key with a rewrite (for tests and progress reports). */
export const deepArticleKeys = () =>
  Object.keys(LOADERS).map(p => p.replace(/^\.\/articles\/|\.ts$/g, '')).sort();

export async function loadDeepArticle(topicId: string): Promise<CMEArticle | null> {
  const load = LOADERS[pathFor(topicId)];
  if (!load) return null;
  return (await load()).default;
}

/**
 * The topic with its rewrite, if there is one. Question ids are prefixed with
 * the topic id so answers to one level's copy never mix with another's.
 */
export async function withDeepArticle(topic: CMETopic): Promise<CMETopic> {
  const deep = await loadDeepArticle(topic.id).catch(() => null);
  if (!deep) return topic;
  return {
    ...topic,
    title: deep.title || topic.title,
    article: { ...deep, selfAssessment: deep.selfAssessment.map(q => ({ ...q, id: `${topic.id}:${q.id}` })) },
  };
}
