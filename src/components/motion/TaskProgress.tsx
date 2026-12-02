/**
 * Progress for long tasks (AI writing, scans, PDFs, syncs).
 *
 *   staged    "Step 2 of 3 · Reading the results", a bar filled to
 *             (stage + 0.5) / stages — never 100 % before the task ends
 *   unknown   an indeterminate sweep plus an expectation line
 *
 * Never an invented percentage.
 */
import React from 'react';

/** Fill for a 0-based stage. Always below 1: the task is not over until it ends. */
export function stageFraction(stage: number, stages: number): number {
  if (!(stages > 0)) return 0;
  const s = Math.min(Math.max(0, Math.floor(stage)), stages - 1);
  return (s + 0.5) / stages;
}

export type ProgressTone = 'indigo' | 'purple' | 'emerald' | 'white';

export interface TaskProgressProps {
  /** Stage labels, for a staged task. Omit for an unknown-length task. */
  stages?: string[];
  /** 0-based index into stages. */
  stage?: number;
  /** For an unknown-length task: e.g. "This usually takes 20–40 seconds". */
  expectation?: string;
  /** What is happening, for an unknown-length task. */
  label?: string;
  tone?: ProgressTone;
  className?: string;
}

export function TaskProgress({ stages, stage = 0, expectation, label, tone = 'indigo', className = '' }: TaskProgressProps) {
  const staged = !!stages && stages.length > 0;
  const n = stages?.length ?? 0;
  const s = Math.min(Math.max(0, stage), Math.max(0, n - 1));
  const frac = staged ? stageFraction(s, n) : 0;
  const text = staged ? `Step ${s + 1} of ${n} · ${stages![s]}` : label;
  const onDark = tone === 'white';
  return (
    <div className={`fx-progress fx-progress-${tone} ${className}`} aria-live="polite">
      {text && <p className={`text-sm font-medium mb-1.5 ${onDark ? 'text-white' : 'text-gray-700'}`}>{text}</p>}
      <div
        className="fx-progress-track"
        role="progressbar"
        aria-label={text || 'Working'}
        aria-valuemin={staged ? 0 : undefined}
        aria-valuemax={staged ? 100 : undefined}
        aria-valuenow={staged ? Math.round(frac * 100) : undefined}
        aria-valuetext={staged ? text : undefined}
      >
        {staged ? (
          <span className="fx-progress-fill" style={{ transform: `scaleX(${frac})` }} />
        ) : (
          <span className="fx-progress-sweep" />
        )}
      </div>
      {!staged && expectation && (
        <p className={`text-xs mt-1.5 ${onDark ? 'text-white/80' : 'text-gray-500'}`}>{expectation}</p>
      )}
    </div>
  );
}

export default TaskProgress;
