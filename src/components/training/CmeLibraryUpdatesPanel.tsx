// Admin: apply the CME library's lecture-depth batch scripts from the app.
//
// Each batch is a committed SQL file (database/content/library/batch-NN.sql).
// The server runs it with the app's own database connection, so nobody has to
// paste scripts into the Supabase editor. Scripts skip articles that are
// already current, so applying a batch twice changes nothing.
import React, { useCallback, useEffect, useState } from 'react';
import { apiClient } from '../../services/apiClient';

export interface CmeBatchStatus {
  batch: number;
  articles: number;
  current: number;
  missing: number;
  done: boolean;
  titles: string[];
}

interface ResultRow {
  title: string;
  sections: number | string;
  questions: number | string;
  version: number | string;
  lecture_depth: boolean;
}

interface BatchResult {
  batch: number;
  table?: ResultRow[];
  notices?: string[];
  error?: string;
}

const ENDPOINT = '/cme-library-updates';

async function applyOne(batch: number): Promise<BatchResult> {
  try {
    const r = await apiClient.request<BatchResult>(ENDPOINT, {
      method: 'POST',
      body: JSON.stringify({ batch }),
      noQueue: true,
      timeout: 70000,
    } as any);
    return { ...r, batch };
  } catch (e: any) {
    return { batch, error: e?.message || 'The update failed. Nothing was changed.' };
  }
}

export const CmeLibraryUpdatesPanel: React.FC = () => {
  const [batches, setBatches] = useState<CmeBatchStatus[] | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [running, setRunning] = useState<number | 'all' | null>(null);
  const [progress, setProgress] = useState<string | null>(null);
  const [results, setResults] = useState<BatchResult[]>([]);
  const [open, setOpen] = useState<number | null>(null);

  const load = useCallback(async () => {
    setLoadError(null);
    try {
      const r = await apiClient.request<{ batches: CmeBatchStatus[] }>(ENDPOINT, { freshRead: true } as any);
      setBatches(r.batches);
    } catch (e: any) {
      setLoadError(e?.message || 'Could not read the update list.');
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  const pending = (batches || []).filter(b => !b.done);

  const run = async (list: number[], label: number | 'all') => {
    setRunning(label);
    const out: BatchResult[] = [];
    for (let i = 0; i < list.length; i++) {
      setProgress(list.length > 1 ? `Applying batch ${list[i]} (${i + 1} of ${list.length})…` : `Applying batch ${list[i]}…`);
      const r = await applyOne(list[i]);
      out.push(r);
      setResults(prev => [r, ...prev.filter(p => p.batch !== r.batch)]);
      if (r.error) break; // stop at the first failure; later batches stay pending
    }
    setProgress(null);
    setRunning(null);
    await load();
  };

  return (
    <div className="bg-white rounded-xl border p-4 sm:p-6 space-y-4">
      <div>
        <h2 className="text-lg font-semibold text-gray-900">CME library updates</h2>
        <p className="text-sm text-gray-600 mt-1">
          Each batch replaces up to eight library articles with the full lecture and its 25 questions.
          Learners keep their reading progress, completion and scores. Their answers to the old questions are cleared.
          A batch that is already applied is left alone, so pressing Apply again is safe.
        </p>
      </div>

      {loadError && (
        <div className="rounded-lg bg-red-50 border border-red-200 p-3 text-sm text-red-700">
          {loadError} <button className="underline ml-2" onClick={load}>Try again</button>
        </div>
      )}

      {!batches && !loadError && <p className="text-sm text-gray-500">Checking which batches are applied…</p>}

      {batches && (
        <>
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-sm text-gray-700">
              {pending.length === 0
                ? `All ${batches.length} batches are applied.`
                : `${pending.length} of ${batches.length} batches waiting.`}
            </span>
            {pending.length > 0 && (
              <button
                disabled={running !== null}
                onClick={() => run(pending.map(b => b.batch), 'all')}
                className="px-4 py-2 rounded-lg text-sm font-medium bg-green-600 text-white disabled:opacity-50"
              >
                Apply all waiting
              </button>
            )}
            <button disabled={running !== null} onClick={load} className="px-3 py-2 rounded-lg text-sm border disabled:opacity-50">
              Refresh
            </button>
          </div>
          {progress && <p className="text-sm text-blue-700">{progress} Keep this page open.</p>}

          <ul className="divide-y border rounded-lg">
            {batches.map(b => (
              <li key={b.batch} className="p-3">
                <div className="flex flex-wrap items-center gap-2">
                  <button className="font-medium text-gray-900 text-left" onClick={() => setOpen(open === b.batch ? null : b.batch)}>
                    Batch {b.batch}
                  </button>
                  <span className="text-xs text-gray-500">{b.articles} article{b.articles === 1 ? '' : 's'}</span>
                  {b.done ? (
                    <span className="text-xs px-2 py-0.5 rounded-full bg-green-100 text-green-800">Applied</span>
                  ) : (
                    <span className="text-xs px-2 py-0.5 rounded-full bg-amber-100 text-amber-800">
                      Waiting ({b.current} of {b.articles} current{b.missing ? `, ${b.missing} new` : ''})
                    </span>
                  )}
                  <span className="flex-1" />
                  <button
                    disabled={running !== null}
                    onClick={() => run([b.batch], b.batch)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium disabled:opacity-50 ${
                      b.done ? 'border text-gray-600' : 'bg-green-600 text-white'
                    }`}
                  >
                    {running === b.batch ? 'Applying…' : b.done ? 'Apply again' : 'Apply'}
                  </button>
                </div>
                {open === b.batch && (
                  <ol className="mt-2 ml-5 list-decimal text-xs text-gray-600 space-y-0.5">
                    {b.titles.map(t => <li key={t}>{t}</li>)}
                  </ol>
                )}
              </li>
            ))}
          </ul>
        </>
      )}

      {results.length > 0 && (
        <div className="space-y-4">
          <h3 className="font-semibold text-gray-900">Results</h3>
          {results.map(r => (
            <div key={r.batch} className="border rounded-lg p-3">
              <div className="font-medium text-sm mb-2">Batch {r.batch}</div>
              {r.error ? (
                <p className="text-sm text-red-700">{r.error}</p>
              ) : (
                <>
                  <div className="overflow-x-auto">
                    <table className="min-w-full text-xs">
                      <thead>
                        <tr className="text-left text-gray-500">
                          <th className="pr-3 py-1">Title</th><th className="pr-3">Sections</th><th className="pr-3">Questions</th>
                          <th className="pr-3">Version</th><th>Lecture</th>
                        </tr>
                      </thead>
                      <tbody>
                        {(r.table || []).map(row => (
                          <tr key={row.title} className="border-t">
                            <td className="pr-3 py-1">{row.title}</td>
                            <td className="pr-3">{row.sections}</td>
                            <td className={`pr-3 ${Number(row.questions) === 25 ? '' : 'text-red-700 font-semibold'}`}>{row.questions}</td>
                            <td className="pr-3">{row.version}</td>
                            <td>{row.lecture_depth ? 'Yes' : <span className="text-red-700 font-semibold">No</span>}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  {r.notices && r.notices.length > 0 && (
                    <ul className="mt-2 text-xs text-gray-500 list-disc ml-5">
                      {r.notices.map((n, i) => <li key={i}>{n}</li>)}
                    </ul>
                  )}
                </>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CmeLibraryUpdatesPanel;
