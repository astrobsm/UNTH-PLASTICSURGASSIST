/** One analysis, shown like statistical output: tables, the plain-English finding, caveats. */
import { AlertTriangle, Plus, Check } from 'lucide-react';
import type { AnalysisResult } from '../../research/analysis';

export function ResultView({ result, onAdd, added }: { result: AnalysisResult; onAdd?: () => void; added?: boolean }) {
  const chart = result.chart && result.chart.values.length > 1 && result.chart.values.length <= 40 ? result.chart : null;
  const max = chart ? Math.max(...chart.values, 1) : 1;
  return (
    <div className="space-y-3" data-testid="analysis-result">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <h3 className="font-semibold text-gray-900">{result.title}</h3>
          <p className="text-xs text-gray-500">{result.testLabel} · n = {result.n}</p>
          {result.why && <p className="mt-1 text-xs text-indigo-700">Why this test: {result.why}</p>}
        </div>
        {onAdd && (
          <button type="button" onClick={onAdd} disabled={added}
            className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-medium ${added ? 'bg-green-100 text-green-800' : 'bg-indigo-600 text-white hover:bg-indigo-700'}`}>
            {added ? <><Check className="h-3.5 w-3.5" /> In the paper</> : <><Plus className="h-3.5 w-3.5" /> Add to paper</>}
          </button>
        )}
      </div>

      {chart && (
        <div className="space-y-0.5" aria-hidden>
          {chart.labels.map((l, i) => (
            <div key={l} className="flex items-center gap-2 text-xs">
              <span className="w-40 shrink-0 truncate text-right text-gray-600" title={l}>{l}</span>
              <span className="h-3 rounded bg-indigo-400" style={{ width: `${Math.max(1, (chart.values[i] / max) * 60)}%` }} />
              <span className="text-gray-700">{chart.values[i]}</span>
            </div>
          ))}
        </div>
      )}

      {result.tables.map((t, i) => (
        <div key={i} className="overflow-x-auto">
          <p className="mb-1 text-xs font-semibold text-gray-700">{t.title}</p>
          <table className="min-w-full border-t-2 border-b-2 border-gray-700 text-xs">
            <thead>
              <tr className="border-b border-gray-400">{t.columns.map((c) => <th key={c} className="px-2 py-1 text-left font-semibold text-gray-800">{c}</th>)}</tr>
            </thead>
            <tbody>
              {t.rows.map((r, j) => (
                <tr key={j} className={String(r[0]) === 'Total' ? 'border-t border-gray-400 font-medium' : ''}>
                  {r.map((c, k) => <td key={k} className="whitespace-nowrap px-2 py-0.5 text-gray-800">{c == null ? '' : String(c)}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
          {t.note && <p className="mt-1 text-xs italic text-gray-600">{t.note}</p>}
        </div>
      ))}

      <p className="rounded bg-gray-50 p-2 text-sm text-gray-800">{result.text}</p>
      {result.warnings.map((w) => (
        <p key={w} className="flex items-start gap-1.5 text-xs text-amber-800"><AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" /> {w}</p>
      ))}
    </div>
  );
}
